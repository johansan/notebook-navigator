/*
 * Notebook Navigator - Plugin for Obsidian
 * Copyright (c) 2025-2026 Johan Sanneblad
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program.  If not, see <https://www.gnu.org/licenses/>.
 */

import { TFile, TFolder, normalizePath } from 'obsidian';
import type { App } from 'obsidian';
import type { ListNoteGroupingOption, NotebookNavigatorSettings, SortOption } from '../../settings/types';
import { ListPaneItemType, ItemType, PINNED_SECTION_HEADER_KEY } from '../../types';
import type { ListPaneItem } from '../../types/virtualization';
import { strings } from '../../i18n';
import { FILE_VISIBILITY, type FileVisibility } from '../../utils/fileTypeUtils';
import {
    compareByAlphaSortOrder,
    getDateField,
    getPropertyGroupingValueFromRecord,
    isDateSortOption,
    isPropertySortOption
} from '../../utils/sortUtils';
import { getPropertyGroupingKey } from '../../settings/types';
import { resolvePropertyGroupingDirection } from '../../utils/listGrouping';
import { partitionPinnedFiles } from '../../utils/fileFinder';
import { resolvePropertyDisplayText } from '../../utils/propertyUtils';
import {
    formatManualSortGroupHeaderLabel,
    getCachedManualSortGroupHeader,
    getCachedManualSortRank,
    normalizeManualSortGroupHeaderWordCount,
    shouldShowManualSortGroupHeaderWordCount,
    type ManualSortGroupHeaderData
} from '../../utils/manualSort';
import { getCachedWordCountTargetFromFrontmatter, getWordCountTargetFromProperties } from '../../utils/wordCountUtils';
import { createHiddenTagVisibility } from '../../utils/tagPrefixMatcher';
import { getCachedFileTags } from '../../utils/tagUtils';
import { DateUtils } from '../../utils/dateUtils';
import { buildListGroupCollapseKey } from '../../utils/listGroupCollapse';
import { sortFolderSiblings, type FolderSiblingOrderOptions } from '../../utils/treeFlattener';
import type { AliasSearchMatch, PropertySearchMatch, SearchResultMeta } from '../../types/search';
import type { IndexedDBStorage } from '../../storage/IndexedDBStorage';
import type { PropertySelectionNodeId } from '../../utils/propertyTree';
import type { ListPaneFolderPathSegment } from '../../types/virtualization';

export interface ListPaneConfig {
    filterPinnedByFolder: boolean;
    /** Subfolder order of the navigation pane, which folder groups follow. */
    folderSiblingOrder: FolderSiblingOrderOptions;
    groupBy: ListNoteGroupingOption;
    pinnedGroupExpanded: boolean;
    pinnedNotes: NotebookNavigatorSettings['pinnedNotes'];
    showCurrentFolderFilesAtBottom: boolean;
    showFolderGroupPaths: boolean;
    /** Effective tag visibility for the active list selection. */
    showFileTags: boolean;
}

interface BuildListItemsArgs {
    app: App;
    dayKey: string;
    fileVisibility: FileVisibility;
    files: TFile[];
    getDB: () => IndexedDBStorage;
    getFileTimestamps: (file: TFile) => { created: number; modified: number };
    hiddenFileState: ReadonlyMap<string, boolean>;
    hiddenTags: string[];
    listConfig: ListPaneConfig;
    collapsedListGroups?: ReadonlySet<string>;
    matchedAliases?: ReadonlyMap<string, readonly AliasSearchMatch[]>;
    matchedProperties?: ReadonlyMap<string, readonly PropertySearchMatch[]>;
    searchMetaMap: ReadonlyMap<string, SearchResultMeta>;
    selectedFolder: TFolder | null;
    selectedTag?: string | null;
    selectedProperty?: PropertySelectionNodeId | null;
    selectionType: ItemType | null;
    showHiddenItems: boolean;
    sortOption: SortOption;
    propertySortKey?: string;
    isManualSortActive?: boolean;
    manualSortGroupHeaderPropertyKey?: string | null;
    wordCountTargetProperty?: string;
    groupItemCountData?: ListGroupItemCountData;
}

export type CollapsedListGroupRevealTarget = { type: 'pinned' } | { type: 'list-group'; collapseKey: string };

export interface ListGroupExpansionToggleState {
    /** Collapse keys affected by the toggle, including persisted descendants hidden by collapsed parents when expanding. */
    collapseKeys: string[];
    /** Whether the current list renders the separately persisted pinned header. */
    hasPinnedGroup: boolean;
    /** False when the current list has no collapsible headers. */
    canToggle: boolean;
    /** True when at least one rendered collapsible header is expanded. */
    shouldCollapse: boolean;
}

/**
 * Search-independent group data built from the unfiltered file sequence.
 * The member-to-header map preserves custom group boundaries when search excludes the note that owns a header.
 */
interface ListGroupItemCountData {
    groupItemCountByKey: ReadonlyMap<string, number>;
    manualSortGroupHeaderFileByMemberPath: ReadonlyMap<string, TFile>;
}

interface BuildListItemsResult extends ListGroupItemCountData {
    items: ListPaneItem[];
}

const EMPTY_GROUP_ITEM_COUNT_BY_KEY = new Map<string, number>();
const EMPTY_MANUAL_SORT_GROUP_HEADER_FILE_BY_MEMBER_PATH = new Map<string, TFile>();

function splitFolderPath(path: string): string[] {
    return path.split('/').filter(Boolean);
}

/** Folder group key of notes stored directly in the vault root when the vault root is not the selected folder. */
const VAULT_ROOT_FOLDER_GROUP_KEY = 'folder:/';

/** Extensions whose file type groups lead the list, in the order the Show file types setting names them. */
const FILE_TYPE_GROUP_LEADING_EXTENSIONS = ['md', 'canvas', 'base'];

function getLastFolderPathSegment(path: string, fallback: string): string {
    const segments = splitFolderPath(path);
    return segments.length > 0 ? segments[segments.length - 1] : fallback;
}

function buildFolderGroupHeaderSegments(folderPath: string, visiblePath: string): ListPaneFolderPathSegment[] {
    const folderSegments = splitFolderPath(folderPath);
    const visibleSegments = splitFolderPath(visiblePath);
    if (folderSegments.length === 0 || visibleSegments.length === 0) {
        return [];
    }

    const firstVisibleFolderSegmentIndex = Math.max(0, folderSegments.length - visibleSegments.length);
    return visibleSegments.map((label, index) => ({
        label,
        path: folderSegments.slice(0, firstVisibleFolderSegmentIndex + index + 1).join('/')
    }));
}

/**
 * Returns a folder's position in the navigation tree: its index among the sorted subfolders of each parent,
 * from the vault root down. Sorted sibling indices are cached per parent path in `siblingIndexCache`.
 */
function getFolderTreePosition(
    folder: TFolder,
    siblingOrder: FolderSiblingOrderOptions,
    siblingIndexCache: Map<string, Map<string, number>>
): number[] {
    const position: number[] = [];
    let current = folder;
    while (current.parent) {
        const parent = current.parent;
        let indexByPath = siblingIndexCache.get(parent.path);
        if (!indexByPath) {
            const siblings = sortFolderSiblings(
                parent.children.filter((child): child is TFolder => child instanceof TFolder),
                parent.path,
                siblingOrder
            );
            indexByPath = new Map(siblings.map((sibling, index) => [sibling.path, index]));
            siblingIndexCache.set(parent.path, indexByPath);
        }
        position.push(indexByPath.get(current.path) ?? 0);
        current = parent;
    }
    return position.reverse();
}

/** Compares navigation tree positions. A folder's position is a prefix of its subfolders' positions, so it sorts first. */
function compareFolderTreePositions(left: readonly number[], right: readonly number[]): number {
    const sharedLength = Math.min(left.length, right.length);
    for (let index = 0; index < sharedLength; index += 1) {
        if (left[index] !== right[index]) {
            return left[index] - right[index];
        }
    }
    return left.length - right.length;
}

export function buildListItems(args: BuildListItemsArgs): ListPaneItem[] {
    return buildListItemsInternal(args, true, false).items;
}

/**
 * Counts each group without creating file rows or resolving row-only metadata.
 * The caller can retain this data across search query changes because it depends on the unfiltered file set.
 */
export function buildListGroupItemCountData(args: BuildListItemsArgs): ListGroupItemCountData {
    const { groupItemCountByKey, manualSortGroupHeaderFileByMemberPath } = buildListItemsInternal(args, false, true);
    return { groupItemCountByKey, manualSortGroupHeaderFileByMemberPath };
}

function buildListItemsInternal(
    {
        app,
        dayKey,
        fileVisibility,
        files,
        getDB,
        getFileTimestamps,
        hiddenFileState,
        hiddenTags,
        listConfig,
        collapsedListGroups,
        matchedAliases,
        matchedProperties,
        searchMetaMap,
        selectedFolder,
        selectedTag = null,
        selectedProperty = null,
        selectionType,
        showHiddenItems,
        sortOption,
        propertySortKey = '',
        isManualSortActive = false,
        manualSortGroupHeaderPropertyKey = null,
        wordCountTargetProperty = '',
        groupItemCountData
    }: BuildListItemsArgs,
    includeFileItems: boolean,
    collectGroupItemCounts: boolean
): BuildListItemsResult {
    const items: ListPaneItem[] = [
        {
            type: ListPaneItemType.TOP_SPACER,
            data: '',
            key: 'top-spacer'
        }
    ];
    const groupItemCountByKey = collectGroupItemCounts ? new Map<string, number>() : null;
    const manualSortGroupHeaderFileByMemberPath = collectGroupItemCounts ? new Map<string, TFile>() : null;

    const contextFilter =
        selectionType === ItemType.TAG
            ? ItemType.TAG
            : selectionType === ItemType.FOLDER
              ? ItemType.FOLDER
              : selectionType === ItemType.PROPERTY
                ? ItemType.PROPERTY
                : undefined;
    const db = getDB();
    const pinnedDisplayScope =
        listConfig.filterPinnedByFolder && selectionType === ItemType.FOLDER && selectedFolder
            ? { restrictToFolderPath: selectedFolder.path }
            : undefined;
    const { pinnedFiles, unpinnedFiles } = partitionPinnedFiles(files, listConfig.pinnedNotes, contextFilter, pinnedDisplayScope);
    const shouldDetectTags = includeFileItems && listConfig.showFileTags;
    const hiddenTagVisibility = shouldDetectTags ? createHiddenTagVisibility(hiddenTags, showHiddenItems) : null;
    const fileHasTags = shouldDetectTags
        ? (file: TFile) => {
              const tags = getCachedFileTags({ app, file, db });
              if (!hiddenTagVisibility) {
                  return tags.length > 0;
              }
              return hiddenTagVisibility.hasVisibleTags(tags);
          }
        : () => false;

    const groupingMode = listConfig.groupBy;
    const selectedFolderPath = selectedFolder?.path ?? null;
    const createCollapseKey = (groupId: string): string =>
        buildListGroupCollapseKey({
            selectionType,
            selectedFolderPath,
            selectedTag,
            selectedProperty,
            groupingMode,
            groupId
        });

    let activeListGroupCollapsed = false;
    let activeCollapsedHeaderKind: ListPaneItem['headerKind'] | null = null;
    let activeGroupHeaderItem: ListPaneItem | null = null;
    let activeGroupHeaderKey: string | null = null;
    let activeManualSortGroupHeaderFile: TFile | null = null;
    let fileIndexCounter = 0;
    const getFileWordCount = (file: TFile): number => {
        return normalizeManualSortGroupHeaderWordCount(db.getFile(file.path)?.wordCount);
    };
    const getFileWordCountTarget = (file: TFile): number | null => {
        return (
            getWordCountTargetFromProperties(db.getFile(file.path)?.properties, wordCountTargetProperty) ??
            getCachedWordCountTargetFromFrontmatter(app, file, wordCountTargetProperty)
        );
    };
    const manualSortCustomHeaderByPath = new Map<string, ManualSortGroupHeaderData | null>();
    const getManualSortCustomHeaderValue = (file: TFile): ManualSortGroupHeaderData | null => {
        if (groupingMode !== 'custom' || !manualSortGroupHeaderPropertyKey || file.extension !== 'md') {
            return null;
        }

        if (manualSortCustomHeaderByPath.has(file.path)) {
            return manualSortCustomHeaderByPath.get(file.path) ?? null;
        }

        const header = getCachedManualSortGroupHeader(app, file, manualSortGroupHeaderPropertyKey);
        manualSortCustomHeaderByPath.set(file.path, header);
        return header;
    };
    let activeManualSortHeader: {
        item: ListPaneItem;
        header: ManualSortGroupHeaderData;
        wordCount: number;
        targetWordCount: number | null;
    } | null = null;
    const updateActiveManualSortHeaderLabel = (): void => {
        if (!activeManualSortHeader) {
            return;
        }

        activeManualSortHeader.item.data = formatManualSortGroupHeaderLabel(
            activeManualSortHeader.header,
            activeManualSortHeader.wordCount,
            activeManualSortHeader.targetWordCount
        );
        activeManualSortHeader.item.manualSortHeaderWordCount = activeManualSortHeader.wordCount;
        activeManualSortHeader.item.manualSortHeaderTargetWordCount = activeManualSortHeader.targetWordCount;
    };
    type FileItemOverrides = Partial<
        Omit<
            ListPaneItem,
            'type' | 'data' | 'fileIndex' | 'hasTags' | 'isHidden' | 'key' | 'matchedAliases' | 'matchedProperties' | 'searchMeta'
        >
    >;
    const pushFileItem = (file: TFile, overrides: FileItemOverrides = {}) => {
        activeGroupHeaderItem?.groupFilePaths?.push(file.path);
        if (activeGroupHeaderKey && groupItemCountByKey) {
            groupItemCountByKey.set(activeGroupHeaderKey, (groupItemCountByKey.get(activeGroupHeaderKey) ?? 0) + 1);
        }
        if (activeManualSortGroupHeaderFile && manualSortGroupHeaderFileByMemberPath) {
            manualSortGroupHeaderFileByMemberPath.set(file.path, activeManualSortGroupHeaderFile);
        }

        if (
            includeFileItems &&
            activeManualSortHeader &&
            shouldShowManualSortGroupHeaderWordCount(activeManualSortHeader.header) &&
            file.extension === 'md'
        ) {
            activeManualSortHeader.wordCount += getFileWordCount(file);
            if (activeManualSortHeader.header.targetWordCount === null) {
                const fileTargetWordCount = getFileWordCountTarget(file);
                if (fileTargetWordCount !== null) {
                    activeManualSortHeader.targetWordCount = (activeManualSortHeader.targetWordCount ?? 0) + fileTargetWordCount;
                }
            }
            updateActiveManualSortHeaderLabel();
        }

        if (activeListGroupCollapsed || !includeFileItems) {
            return;
        }

        const baseItem: ListPaneItem = {
            type: ListPaneItemType.FILE,
            data: file,
            parentFolder: selectedFolder?.path,
            key: file.path,
            fileIndex: fileIndexCounter++,
            matchedAliases: matchedAliases?.get(file.path),
            matchedProperties: matchedProperties?.get(file.path),
            searchMeta: searchMetaMap.get(file.path),
            hasTags: fileHasTags(file),
            isHidden: hiddenFileState.get(file.path) ?? false
        };
        items.push({ ...baseItem, ...overrides });
    };

    const pushHeaderItem = ({
        data,
        key,
        headerFolderPath,
        headerFolderSegments,
        headerKind,
        collapseKey,
        manualSortHeader,
        manualSortHeaderFilePath,
        groupFiles
    }: Pick<
        ListPaneItem,
        'data' | 'key' | 'headerFolderPath' | 'headerFolderSegments' | 'headerKind' | 'collapseKey' | 'manualSortHeaderFilePath'
    > & {
        manualSortHeader?: ManualSortGroupHeaderData;
        groupFiles?: readonly TFile[];
    }) => {
        if (headerKind !== 'manual-sort-custom') {
            activeManualSortGroupHeaderFile = null;
        }
        if (activeListGroupCollapsed && activeCollapsedHeaderKind !== 'manual-sort-custom' && headerKind === 'manual-sort-custom') {
            return;
        }

        const isCollapsed = collapseKey ? collapsedListGroups?.has(collapseKey) === true : false;
        activeListGroupCollapsed = isCollapsed;
        activeCollapsedHeaderKind = isCollapsed ? (headerKind ?? null) : null;
        const useHeaderSpacers = items.length > 1;
        if (useHeaderSpacers) {
            items.push({
                type: ListPaneItemType.HEADER_SPACER,
                data: '',
                key: `${key}-spacer-before`
            });
        }

        const headerItem: ListPaneItem = {
            type: ListPaneItemType.HEADER,
            data,
            headerFolderPath,
            headerFolderSegments,
            manualSortHeaderFilePath,
            groupFilePaths: collectGroupItemCounts ? undefined : groupFiles ? groupFiles.map(file => file.path) : [],
            groupTotalItemCount: groupItemCountData?.groupItemCountByKey.get(key),
            manualSortHeaderShowsWordCount: manualSortHeader ? shouldShowManualSortGroupHeaderWordCount(manualSortHeader) : undefined,
            manualSortHeader,
            manualSortHeaderWordCount: manualSortHeader ? 0 : undefined,
            manualSortHeaderTargetWordCount: manualSortHeader ? manualSortHeader.targetWordCount : undefined,
            headerKind,
            collapseKey,
            isCollapsed,
            key
        };
        items.push(headerItem);
        activeGroupHeaderItem = groupFiles || collectGroupItemCounts ? null : headerItem;
        if (groupItemCountByKey) {
            groupItemCountByKey.set(key, groupFiles?.length ?? 0);
        }
        activeGroupHeaderKey = groupFiles || !groupItemCountByKey ? null : key;
        activeManualSortHeader = null;
        if (includeFileItems && headerKind === 'manual-sort-custom' && manualSortHeader) {
            activeManualSortHeader = {
                item: headerItem,
                header: manualSortHeader,
                wordCount: 0,
                targetWordCount: manualSortHeader.targetWordCount
            };
            updateActiveManualSortHeaderLabel();
        }
    };
    const getManualSortGroupHeaderFile = (file: TFile): TFile | null => {
        if (groupItemCountData) {
            return groupItemCountData.manualSortGroupHeaderFileByMemberPath.get(file.path) ?? null;
        }
        return getManualSortCustomHeaderValue(file) ? file : null;
    };
    const maybePushManualSortCustomHeader = (file: TFile) => {
        // Search can omit the header-owning note while retaining later members, so the cached owner
        // determines boundaries instead of the filtered file sequence.
        const headerFile = getManualSortGroupHeaderFile(file);
        if (!headerFile || activeManualSortGroupHeaderFile?.path === headerFile.path) {
            return;
        }
        const header = getManualSortCustomHeaderValue(headerFile);
        if (!header) {
            return;
        }

        pushHeaderItem({
            data: header.title,
            manualSortHeader: header,
            manualSortHeaderFilePath: headerFile.path,
            headerKind: 'manual-sort-custom',
            collapseKey: createCollapseKey(`manual-sort-custom:${headerFile.path}`),
            key: `manual-sort-custom-header-${headerFile.path}`
        });
        activeManualSortGroupHeaderFile = headerFile;
    };
    const pushManualSortAwareFileItem = (file: TFile, overrides: FileItemOverrides = {}) => {
        maybePushManualSortCustomHeader(file);
        pushFileItem(file, overrides);
    };

    if (pinnedFiles.length > 0) {
        pushHeaderItem({
            data: strings.listPane.pinnedSection,
            key: PINNED_SECTION_HEADER_KEY,
            headerKind: 'pinned',
            groupFiles: pinnedFiles
        });

        if (listConfig.pinnedGroupExpanded) {
            pinnedFiles.forEach(file => {
                pushManualSortAwareFileItem(file, { isPinned: true });
            });
        }
    }

    const shouldGroupByDate = groupingMode === 'date' && isDateSortOption(sortOption);
    const shouldGroupByFolder = groupingMode === 'folder';
    const shouldGroupByFileType = groupingMode === 'file-type';
    const propertyGroupingKey = getPropertyGroupingKey(groupingMode);
    const shouldShowUnsortedSection = isPropertySortOption(sortOption) && isManualSortActive && propertySortKey.trim().length > 0;

    if (!shouldGroupByDate && !shouldGroupByFolder && !shouldGroupByFileType && propertyGroupingKey === null) {
        const sortedFiles: TFile[] = [];
        const unsortedFiles: TFile[] = [];
        if (shouldShowUnsortedSection) {
            unpinnedFiles.forEach(file => {
                if (file.extension === 'md' && getCachedManualSortRank(app, file, propertySortKey) === null) {
                    unsortedFiles.push(file);
                    return;
                }
                sortedFiles.push(file);
            });
        } else {
            sortedFiles.push(...unpinnedFiles);
        }

        const firstSortedFile = sortedFiles[0] ?? null;
        const firstSortedFileHasManualSortCustomHeader =
            groupingMode === 'custom' && firstSortedFile !== null && getManualSortGroupHeaderFile(firstSortedFile) !== null;
        if (pinnedFiles.length > 0 && sortedFiles.length > 0 && !firstSortedFileHasManualSortCustomHeader) {
            const label = fileVisibility === FILE_VISIBILITY.DOCUMENTS ? strings.listPane.notesSection : strings.listPane.filesSection;
            pushHeaderItem({
                data: label,
                key: `header-${label}`,
                headerKind: 'section',
                groupFiles: sortedFiles
            });
        }

        sortedFiles.forEach(file => {
            pushManualSortAwareFileItem(file);
        });

        if (unsortedFiles.length > 0) {
            pushHeaderItem({
                data: strings.listPane.unsortedSection,
                collapseKey: createCollapseKey('section:unsorted'),
                key: 'header-unsorted',
                headerKind: 'section',
                groupFiles: unsortedFiles
            });
            unsortedFiles.forEach(file => {
                pushManualSortAwareFileItem(file);
            });
        }
    } else if (shouldGroupByDate) {
        const now = DateUtils.parseLocalDayKey(dayKey) ?? new Date();
        const dateField = getDateField(sortOption);
        let currentGroupKey: string | null = null;

        unpinnedFiles.forEach(file => {
            const timestamps = getFileTimestamps(file);
            const timestamp = dateField === 'ctime' ? timestamps.created : timestamps.modified;
            const group = DateUtils.getDateGroupInfo(timestamp, now);
            const groupKey = group.key;
            if (groupKey !== currentGroupKey) {
                currentGroupKey = groupKey;
                pushHeaderItem({
                    data: group.label,
                    collapseKey: createCollapseKey(`date:${dateField}:${groupKey}`),
                    // Key by group key rather than label so two distinct groups can never share a
                    // list item key; duplicate keys break virtualizer and React row reconciliation.
                    key: `header-${groupKey}`,
                    headerKind: 'date'
                });
            }

            pushFileItem(file);
        });
    } else if (propertyGroupingKey !== null) {
        // Buckets match the extracted value parts element-wise and groups sort in the configured
        // direction: number-keyed groups first in numeric order, then text groups in natural string
        // order, following how Obsidian Bases groups by property. Files inside each group keep
        // the active sort order. The bucket key joins parts with a separator that cannot appear in
        // trimmed part values, so lists with different element boundaries such as ["a b", "c"] and
        // ["a", "b c"] stay in separate groups. The label shows link display text instead of the raw
        // markup so "[[Note]]" reads as "Note", matching the property pills on file rows, while the
        // bucket key keeps the raw value so "[[Note]]" and "Note" stay separate groups.
        const propertyGroupingDirection = resolvePropertyGroupingDirection(groupingMode, sortOption);
        const propertyGroups = new Map<string, { label: string; numericValue: number | null; files: TFile[] }>();
        const ungroupedFiles: TFile[] = [];

        unpinnedFiles.forEach(file => {
            const groupingValue =
                file.extension === 'md'
                    ? getPropertyGroupingValueFromRecord(app.metadataCache.getFileCache(file)?.frontmatter, propertyGroupingKey)
                    : null;
            if (groupingValue === null) {
                ungroupedFiles.push(file);
                return;
            }

            const bucketKey = groupingValue.parts.join('\u0000');
            const group = propertyGroups.get(bucketKey);
            if (group) {
                group.files.push(file);
                return;
            }

            // The first file to create a bucket decides whether the group carries a numeric key,
            // matching how the first encountered value becomes the group key in Obsidian Bases.
            propertyGroups.set(bucketKey, {
                label: groupingValue.parts.map(part => resolvePropertyDisplayText(part)).join(', '),
                numericValue: groupingValue.numericValue,
                files: [file]
            });
        });

        const directionMultiplier = propertyGroupingDirection === 'desc' ? -1 : 1;
        const alphaOrder = propertyGroupingDirection === 'desc' ? 'alpha-desc' : 'alpha-asc';
        const orderedPropertyGroups = Array.from(propertyGroups.entries())
            .map(([bucketKey, group]) => ({ bucketKey, ...group }))
            .sort((left, right) => {
                // The comparator must be a total order or the group order depends on file encounter
                // order. Bases compares mixed numeric/text pairs by label, which turns intransitive
                // once text labels mix with negative or decimal numbers (numerically -10 < -2 while
                // the collator places "-2" before "-10") and leaves its result unspecified, so there
                // is no defined Bases order to match; number-keyed groups sort before text groups.
                if (left.numericValue !== null && right.numericValue !== null) {
                    if (left.numericValue !== right.numericValue) {
                        return directionMultiplier * (left.numericValue < right.numericValue ? -1 : 1);
                    }
                } else if (left.numericValue !== null || right.numericValue !== null) {
                    return directionMultiplier * (left.numericValue !== null ? -1 : 1);
                } else {
                    const labelCompare = compareByAlphaSortOrder(left.label, right.label, alphaOrder);
                    if (labelCompare !== 0) {
                        return labelCompare;
                    }
                }
                // Labels of distinct buckets can compare equal because the collator ignores case and
                // accent differences, and some locales also ignore punctuation; the bucket key breaks
                // the tie so such groups keep one stable order. Bucket keys are unique map keys, so
                // equal keys never reach this comparison and no zero branch is needed.
                return directionMultiplier * (left.bucketKey < right.bucketKey ? -1 : 1);
            });

        const renderPropertyGroup = (label: string, groupFiles: TFile[], groupId: string): void => {
            pushHeaderItem({
                data: label,
                collapseKey: createCollapseKey(groupId),
                key: `header-${groupId}`,
                headerKind: 'property',
                groupFiles
            });
            groupFiles.forEach(file => {
                pushFileItem(file);
            });
        };

        // Group ids use the bucket key rather than the display label so collapse state and item
        // counts stay stable if the label formatting changes.
        orderedPropertyGroups.forEach(group => {
            renderPropertyGroup(group.label, group.files, `property-value:${group.bucketKey}`);
        });

        // Files without the property collect into one trailing group, matching the Bases "None" group placement.
        if (ungroupedFiles.length > 0) {
            renderPropertyGroup(strings.listPane.propertyGroupNoValue, ungroupedFiles, 'property-none');
        }
    } else if (shouldGroupByFileType) {
        // Files group by lowercase extension, so photo.PNG and photo.png share a group. Note types
        // lead and the other extensions follow alphabetically, independent of the sort direction,
        // so notes stay above attachments. Files inside each group keep the active sort order.
        const fileTypeGroups = new Map<string, TFile[]>();
        unpinnedFiles.forEach(file => {
            const extension = file.extension.toLowerCase();
            const groupFiles = fileTypeGroups.get(extension);
            if (groupFiles) {
                groupFiles.push(file);
                return;
            }
            fileTypeGroups.set(extension, [file]);
        });

        const getLeadingRank = (extension: string): number => {
            const rank = FILE_TYPE_GROUP_LEADING_EXTENSIONS.indexOf(extension);
            return rank === -1 ? FILE_TYPE_GROUP_LEADING_EXTENSIONS.length : rank;
        };
        Array.from(fileTypeGroups.entries())
            // Extensions are unique map keys, so two entries never compare equal.
            .sort(([left], [right]) => getLeadingRank(left) - getLeadingRank(right) || (left < right ? -1 : 1))
            .forEach(([extension, groupFiles]) => {
                const groupId = `file-type:${extension}`;
                pushHeaderItem({
                    data: `.${extension}`,
                    collapseKey: createCollapseKey(groupId),
                    key: `header-${groupId}`,
                    headerKind: 'file-type',
                    groupFiles
                });
                groupFiles.forEach(file => {
                    pushFileItem(file);
                });
            });
    } else {
        const baseFolderPath = selectedFolder?.path ?? null;
        const baseFolderName = selectedFolder?.name ?? null;
        const basePrefix = baseFolderPath && baseFolderPath !== '/' ? `${baseFolderPath}/` : null;
        const vaultRootLabel = strings.navigationPane.vaultRootLabel;
        const showFolderGroupPaths = listConfig.showFolderGroupPaths;

        const folderGroups = new Map<
            string,
            {
                label: string;
                treePosition: number[];
                files: TFile[];
                isCurrentFolder: boolean;
                folderPath: string | null;
                folderSegments?: ListPaneFolderPathSegment[];
            }
        >();
        const siblingIndexCache = new Map<string, Map<string, number>>();

        const createFolderGroupHeader = (
            folderPath: string,
            visiblePath: string,
            fallbackName: string
        ): { label: string; folderPath: string; folderSegments?: ListPaneFolderPathSegment[] } => {
            const normalizedFolderPath = normalizePath(folderPath);
            const label = showFolderGroupPaths ? visiblePath : getLastFolderPathSegment(visiblePath, fallbackName);
            return {
                label,
                folderPath: normalizedFolderPath,
                folderSegments: showFolderGroupPaths ? buildFolderGroupHeaderSegments(normalizedFolderPath, visiblePath) : undefined
            };
        };

        const resolveFolderGroup = (
            file: TFile
        ): {
            key: string;
            label: string;
            folder: TFolder | null;
            isCurrentFolder: boolean;
            folderPath: string | null;
            folderSegments?: ListPaneFolderPathSegment[];
        } => {
            const parent = file.parent;
            if (!(parent instanceof TFolder)) {
                return {
                    key: VAULT_ROOT_FOLDER_GROUP_KEY,
                    label: vaultRootLabel,
                    folder: null,
                    isCurrentFolder: false,
                    folderPath: null
                };
            }

            if (selectionType === ItemType.FOLDER && baseFolderPath) {
                if (parent.path === baseFolderPath) {
                    const label = baseFolderName ?? parent.name;
                    return {
                        key: `folder:${baseFolderPath}`,
                        label,
                        folder: parent,
                        isCurrentFolder: true,
                        folderPath: baseFolderPath === '/' ? null : baseFolderPath
                    };
                }

                if (basePrefix && parent.path.startsWith(basePrefix)) {
                    const relativePath = parent.path.slice(basePrefix.length);
                    if (relativePath.length > 0) {
                        const header = createFolderGroupHeader(parent.path, relativePath, parent.name);
                        return {
                            key: `folder:${parent.path}`,
                            label: header.label,
                            folder: parent,
                            isCurrentFolder: false,
                            folderPath: header.folderPath,
                            folderSegments: header.folderSegments
                        };
                    }
                }
            }

            // The vault root selection and tag and property views list notes from the whole vault, so
            // each note groups under its parent folder labeled with the path from the vault root.
            // Grouping by top-level folder instead would merge sibling folders such as Projects/A and
            // Projects/B into one group.
            if (parent.path === '/') {
                return {
                    key: VAULT_ROOT_FOLDER_GROUP_KEY,
                    label: vaultRootLabel,
                    folder: parent,
                    isCurrentFolder: false,
                    folderPath: null
                };
            }

            const header = createFolderGroupHeader(parent.path, parent.path, parent.name);
            return {
                key: `folder:/${parent.path}`,
                label: header.label,
                folder: parent,
                isCurrentFolder: false,
                folderPath: header.folderPath,
                folderSegments: header.folderSegments
            };
        };

        unpinnedFiles.forEach(file => {
            const groupInfo = resolveFolderGroup(file);
            const group = folderGroups.get(groupInfo.key);
            if (group) {
                group.files.push(file);
                return;
            }

            folderGroups.set(groupInfo.key, {
                label: groupInfo.label,
                // The vault root has an empty position, so its group sorts first, matching the vault root at the
                // top of the navigation tree.
                treePosition: groupInfo.folder
                    ? getFolderTreePosition(groupInfo.folder, listConfig.folderSiblingOrder, siblingIndexCache)
                    : [],
                files: [file],
                isCurrentFolder: groupInfo.isCurrentFolder,
                folderPath: groupInfo.folderPath,
                folderSegments: groupInfo.folderSegments
            });
        });

        // Folder groups follow the navigation pane order: the manual subfolder order, alphabetical order
        // overrides and folder display names of every parent, with each folder's group before its subfolders.
        const orderedGroups = Array.from(folderGroups.entries())
            .map(([key, group]) => ({ key, ...group }))
            .sort((left, right) => compareFolderTreePositions(left.treePosition, right.treePosition));

        const currentFolderGroup = orderedGroups.find(group => group.isCurrentFolder) ?? null;
        const childFolderGroups = orderedGroups.filter(group => !group.isCurrentFolder);
        const shouldAddCurrentFolderBoundary =
            currentFolderGroup !== null &&
            ((listConfig.showCurrentFolderFilesAtBottom && (pinnedFiles.length > 0 || childFolderGroups.length > 0)) ||
                (!listConfig.showCurrentFolderFilesAtBottom && pinnedFiles.length > 0));
        const renderFolderGroup = (group: (typeof orderedGroups)[number]): void => {
            if (group.files.length === 0) {
                return;
            }

            if (!group.isCurrentFolder) {
                pushHeaderItem({
                    data: group.label,
                    collapseKey: createCollapseKey(group.key),
                    headerFolderPath: group.folderPath,
                    headerFolderSegments: group.folderSegments,
                    key: `header-${group.key}`,
                    headerKind: 'folder',
                    groupFiles: group.files
                });
            } else if (shouldAddCurrentFolderBoundary) {
                pushHeaderItem({
                    data: strings.listPane.filesSection,
                    key: `header-${group.key}-current-folder-boundary`,
                    headerKind: 'section',
                    groupFiles: group.files
                });
            }

            group.files.forEach(file => {
                pushFileItem(file);
            });
        };

        if (currentFolderGroup && !listConfig.showCurrentFolderFilesAtBottom) {
            renderFolderGroup(currentFolderGroup);
        }

        childFolderGroups.forEach(renderFolderGroup);

        if (currentFolderGroup && listConfig.showCurrentFolderFilesAtBottom) {
            renderFolderGroup(currentFolderGroup);
        }
    }

    items.push({
        type: ListPaneItemType.BOTTOM_SPACER,
        data: '',
        key: 'bottom-spacer'
    });

    return {
        items,
        groupItemCountByKey: groupItemCountByKey ?? EMPTY_GROUP_ITEM_COUNT_BY_KEY,
        manualSortGroupHeaderFileByMemberPath: manualSortGroupHeaderFileByMemberPath ?? EMPTY_MANUAL_SORT_GROUP_HEADER_FILE_BY_MEMBER_PATH
    };
}

export function buildFilePathToIndexMap(listItems: ListPaneItem[]): Map<string, number> {
    const filePathToIndex = new Map<string, number>();
    listItems.forEach((item, index) => {
        if (item.type === ListPaneItemType.FILE && item.data instanceof TFile) {
            filePathToIndex.set(item.data.path, index);
        }
    });
    return filePathToIndex;
}

export function buildFileIndexMap(files: TFile[]): Map<string, number> {
    const fileIndexMap = new Map<string, number>();
    files.forEach((file, index) => {
        fileIndexMap.set(file.path, index);
    });
    return fileIndexMap;
}

export function buildOrderedFiles(listItems: ListPaneItem[]): {
    orderedFiles: TFile[];
    orderedFileIndexMap: Map<string, number>;
} {
    const orderedFiles: TFile[] = [];
    const orderedFileIndexMap = new Map<string, number>();

    listItems.forEach(item => {
        if (item.type === ListPaneItemType.FILE && item.data instanceof TFile) {
            orderedFileIndexMap.set(item.data.path, orderedFiles.length);
            orderedFiles.push(item.data);
        }
    });

    return { orderedFiles, orderedFileIndexMap };
}

export function findCollapsedListGroupRevealTarget(
    listItems: readonly ListPaneItem[],
    filePath: string,
    pinnedGroupExpanded: boolean
): CollapsedListGroupRevealTarget | null {
    for (const item of listItems) {
        if (item.type !== ListPaneItemType.HEADER || !item.groupFilePaths?.includes(filePath)) {
            continue;
        }

        if (item.key === PINNED_SECTION_HEADER_KEY) {
            if (!pinnedGroupExpanded) {
                return { type: 'pinned' };
            }
            continue;
        }

        if (item.collapseKey && item.isCollapsed === true) {
            return { type: 'list-group', collapseKey: item.collapseKey };
        }
    }

    return null;
}

/**
 * Resolves the bulk toggle from the collapsible headers rendered in the current list.
 * Zero expanded groups expands every persisted key in the current scope, including descendants
 * hidden by collapsed parents; any expanded group collapses the rendered headers.
 */
export function resolveListGroupExpansionToggleState(
    listItems: readonly ListPaneItem[],
    pinnedGroupExpanded: boolean,
    collapsedListGroups: ReadonlySet<string>,
    collapseKeyPrefix: string
): ListGroupExpansionToggleState {
    const collapseKeys = new Set<string>();
    let hasPinnedGroup = false;
    let hasExpandedGroup = false;

    listItems.forEach(item => {
        if (item.type !== ListPaneItemType.HEADER) {
            return;
        }

        if (item.key === PINNED_SECTION_HEADER_KEY) {
            hasPinnedGroup = true;
            hasExpandedGroup ||= pinnedGroupExpanded;
            return;
        }

        if (!item.collapseKey) {
            return;
        }

        collapseKeys.add(item.collapseKey);
        hasExpandedGroup ||= item.isCollapsed !== true;
    });

    const canToggle = hasPinnedGroup || collapseKeys.size > 0;
    if (canToggle && !hasExpandedGroup) {
        // Collapsed parents omit manual-sort descendant headers from listItems, so expanding must also
        // clear persisted keys in the same selection and grouping scope that are currently hidden.
        collapsedListGroups.forEach(collapseKey => {
            if (collapseKey.startsWith(collapseKeyPrefix)) {
                collapseKeys.add(collapseKey);
            }
        });
    }

    return {
        collapseKeys: Array.from(collapseKeys),
        hasPinnedGroup,
        canToggle,
        shouldCollapse: hasExpandedGroup
    };
}
