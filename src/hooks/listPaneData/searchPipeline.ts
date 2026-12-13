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

import { useEffect, useMemo, useRef, useState } from 'react';
import { parseFrontMatterAliases, TFile, TFolder } from 'obsidian';
import type { App, FrontMatterCache } from 'obsidian';
import type { NotebookNavigatorSettings, SortOption } from '../../settings/types';
import type { FilterSearchMatchOptions, FilterSearchTokens } from '../../utils/filterSearch';
import {
    fileMatchesDateFilterTokens,
    filterSearchHasActiveCriteria,
    filterSearchNeedsPropertyLookup,
    filterSearchNeedsTagLookup,
    filterSearchRequiresTagsForEveryMatch,
    getFileFilterSearchMatch,
    parseFilterSearchTokens
} from '../../utils/filterSearch';
import { resolveDefaultDateField } from '../../utils/sortUtils';
import { PreviewTextUtils } from '../../utils/previewTextUtils';
import { getCachedFileTags } from '../../utils/tagUtils';
import { createOmnisearchHighlightQueryTokenContext, sanitizeOmnisearchHighlightTokens } from '../../utils/omnisearchHighlight';
import { foldSearchText } from '../../utils/recordUtils';
import { resolvePropertyDisplayText } from '../../utils/propertyUtils';
import { propertyTokenMatches } from '../../utils/filterSearchExpression';
import {
    createFrontmatterPropertyExclusionMatcher,
    createHiddenFileNameMatcher,
    isFolderInExcludedFolder,
    shouldExcludeFileWithMatcher
} from '../../utils/fileFilters';
import { createHiddenTagVisibility, normalizeTagPathValue } from '../../utils/tagPrefixMatcher';
import { runAsyncAction } from '../../utils/async';
import type { AliasSearchMatch, PropertySearchMatch, SearchResultMeta } from '../../types/search';
import type { OmnisearchService } from '../../services/OmnisearchService';
import type { IndexedDBStorage, FileData } from '../../storage/IndexedDBStorage';
import { shouldHideDrawingCompanionImageFile } from '../../utils/drawingFeatureImages';

const TAG_PRESENCE_SENTINEL = ['__nn_tag_present__'];
const EMPTY_HIDDEN_STATE = new Map<string, boolean>();
const EMPTY_MATCHED_ALIASES = new Map<string, readonly AliasSearchMatch[]>();
const EMPTY_MATCHED_PROPERTIES = new Map<string, readonly PropertySearchMatch[]>();
const EMPTY_SEARCHABLE_NAMES: ReadonlyMap<string, SearchableNameData> = new Map();

export interface OmnisearchListResult {
    files: TFile[];
    meta: Map<string, SearchResultMeta>;
}

interface UseOmnisearchListResultArgs {
    basePathSet: ReadonlySet<string>;
    omnisearchPathScope?: string;
    omnisearchService: OmnisearchService | null;
    trimmedQuery: string;
    useOmnisearch: boolean;
}

interface UseSearchableNamesArgs {
    app: App;
    baseFiles: TFile[];
    /** True when the filter search has name tokens, the only tokens that read names and aliases. */
    enabled: boolean;
    getFileDisplayName: (file: TFile) => string;
}

export interface SearchableNameData {
    foldedDisplayName: string;
    /** Original and folded aliases share frontmatter order so a match index resolves to the displayed alias. */
    aliases: readonly string[];
    foldedAliases: readonly string[];
}

export interface FilterListPaneFilesResult {
    files: TFile[];
    /** Contains the aliases that were required to satisfy each included file's internal-search name tokens. */
    matchedAliases: ReadonlyMap<string, readonly AliasSearchMatch[]>;
    /** Contains positive property clauses satisfied by each result; concrete values are resolved only for rendered rows. */
    matchedProperties: ReadonlyMap<string, readonly PropertySearchMatch[]>;
}

interface FilterListPaneFilesArgs {
    app: App;
    baseFiles: TFile[];
    getDB: () => IndexedDBStorage;
    getFileTimestamps: (file: TFile) => { created: number; modified: number };
    omnisearchResult: OmnisearchListResult | null;
    searchTokens?: FilterSearchTokens;
    searchableNames: ReadonlyMap<string, SearchableNameData>;
    settings: Pick<NotebookNavigatorSettings, 'alphabeticalDateMode'>;
    sortOption: SortOption;
    trimmedQuery: string;
    useOmnisearch: boolean;
}

interface BuildHiddenFileStateArgs {
    app: App;
    files: TFile[];
    getDB: () => IndexedDBStorage;
    hiddenFileNames: string[];
    hiddenFilePropertyMatcher: ReturnType<typeof createFrontmatterPropertyExclusionMatcher>;
    hiddenFileTags: string[];
    hiddenFolders: string[];
    hideDrawingPreviewImages: boolean;
    showHiddenItems: boolean;
}

function normalizeTagsForFilterSearch(rawTags: readonly string[]): string[] {
    return rawTags.map(tag => foldSearchText(normalizeTagPathValue(tag))).filter((value): value is string => value.length > 0);
}

interface FilterSearchPropertyCriteria {
    keyPrefixes: readonly string[];
    exactKeys: ReadonlySet<string>;
}

const EMPTY_FILTER_SEARCH_PROPERTIES = new Map<string, string[]>();
const EMPTY_FILTER_SEARCH_PROPERTY_CRITERIA: FilterSearchPropertyCriteria = {
    keyPrefixes: [],
    exactKeys: new Set()
};

function buildFilterSearchPropertyCriteria(tokens: FilterSearchTokens): FilterSearchPropertyCriteria {
    const allClauses = [...tokens.propertyTokens, ...tokens.excludePropertyTokens];
    if (allClauses.length === 0) {
        return EMPTY_FILTER_SEARCH_PROPERTY_CRITERIA;
    }

    // Empty-value clauses need exact keys so the projection includes their values; a prefix-only key
    // projects an empty list, which the empty-value clause would read as a key with no value.
    return {
        keyPrefixes: allClauses.filter(clause => clause.match === 'key').map(clause => clause.key),
        exactKeys: new Set(allClauses.filter(clause => clause.match !== 'key').map(clause => clause.key))
    };
}

/**
 * Builds the property projection required by the active clauses. Values for unrelated keys are not
 * normalized because a vault record now contains every supported frontmatter property.
 */
function buildPropertiesForFilterSearch(
    properties: FileData['properties'] | null,
    criteria: FilterSearchPropertyCriteria
): Map<string, string[]> {
    if (!properties || properties.length === 0) {
        return EMPTY_FILTER_SEARCH_PROPERTIES;
    }

    if (criteria.keyPrefixes.length === 0 && criteria.exactKeys.size === 0) {
        return EMPTY_FILTER_SEARCH_PROPERTIES;
    }

    const normalizedValues = new Map<string, Set<string>>();

    properties.forEach(entry => {
        const normalizedKey = foldSearchText(entry.fieldKey.trim());
        if (
            !normalizedKey ||
            (!criteria.exactKeys.has(normalizedKey) && !criteria.keyPrefixes.some(prefix => normalizedKey.startsWith(prefix)))
        ) {
            return;
        }

        let values = normalizedValues.get(normalizedKey);
        if (!values) {
            values = new Set<string>();
            normalizedValues.set(normalizedKey, values);
        }

        if (!criteria.exactKeys.has(normalizedKey)) {
            // Key-only clauses need presence but do not inspect values. Concrete evidence is resolved
            // only when a virtualized row renders, so result-wide searches retain no value copies.
            return;
        }

        // Search follows the text users see in property pills, so link targets and serialized markup do not
        // create matches that cannot be represented in result evidence.
        const displayValue = resolvePropertyDisplayText(entry.value);
        const foldedDisplayValue = foldSearchText(displayValue);
        if (foldedDisplayValue) {
            values.add(foldedDisplayValue);
        }
    });

    const valuesByKey = new Map<string, string[]>();
    normalizedValues.forEach((values, key) => {
        valuesByKey.set(key, Array.from(values));
    });

    return valuesByKey;
}

function collectMatchedProperties(propertiesByKey: Map<string, string[]>, tokens: FilterSearchTokens): readonly PropertySearchMatch[] {
    if (propertiesByKey.size === 0 || tokens.propertyTokens.length === 0) {
        return [];
    }

    return tokens.propertyTokens.filter(clause => propertyTokenMatches(propertiesByKey, clause)).map(clause => ({ clause }));
}

/**
 * Turns an Omnisearch excerpt into the plain text shown as a result's preview.
 *
 * Omnisearch escapes the note text of an excerpt and then marks each line break with a literal `<br>`, the only
 * real markup in it. The tag becomes a space before the entities are decoded, so a `<br>` typed in a note, which
 * arrives as `&lt;br&gt;`, still shows. General HTML stripping stays off, because every result's excerpt is
 * normalized again on each search update.
 *
 * @returns the preview text, or undefined when nothing is left after the clean-up
 */
export function normalizeOmnisearchExcerpt(excerpt: string): string | undefined {
    return PreviewTextUtils.normalizeExcerpt(excerpt.replace(/<br>/g, ' '), { stripHtml: false });
}

export function useOmnisearchListResult({
    basePathSet,
    omnisearchPathScope,
    omnisearchService,
    trimmedQuery,
    useOmnisearch
}: UseOmnisearchListResultArgs): OmnisearchListResult | null {
    const [omnisearchResult, setOmnisearchResult] = useState<OmnisearchListResult | null>(null);
    const searchTokenRef = useRef(0);

    useEffect(() => {
        if (!useOmnisearch) {
            setOmnisearchResult(null);
        }
    }, [useOmnisearch]);

    useEffect(() => {
        if (!useOmnisearch) {
            return;
        }
        if (!omnisearchService) {
            setOmnisearchResult(null);
            return;
        }

        const token = ++searchTokenRef.current;
        let disposed = false;

        runAsyncAction(async () => {
            try {
                const hits = await omnisearchService.search(trimmedQuery, {
                    pathScope: omnisearchPathScope
                });
                if (disposed || searchTokenRef.current !== token) {
                    return;
                }

                const meta = new Map<string, SearchResultMeta>();
                const files: TFile[] = [];
                const queryTokenContext = createOmnisearchHighlightQueryTokenContext(trimmedQuery);

                hits.forEach(hit => {
                    if (!basePathSet.has(hit.path)) {
                        return;
                    }

                    files.push(hit.file);
                    const { matches, terms } = sanitizeOmnisearchHighlightTokens(hit.matches, hit.foundWords, queryTokenContext);
                    const excerpt = typeof hit.excerpt === 'string' ? normalizeOmnisearchExcerpt(hit.excerpt) : undefined;

                    meta.set(hit.path, {
                        score: hit.score,
                        terms,
                        matches,
                        excerpt
                    });
                });

                setOmnisearchResult({ files, meta });
            } catch {
                if (searchTokenRef.current === token) {
                    setOmnisearchResult({ files: [], meta: new Map() });
                }
            }
        });

        return () => {
            disposed = true;
        };
    }, [basePathSet, omnisearchPathScope, omnisearchService, trimmedQuery, useOmnisearch]);

    return omnisearchResult;
}

export function buildSearchableNameData(displayName: string, frontmatter: FrontMatterCache | null): SearchableNameData {
    const aliases: string[] = [];
    const foldedAliases: string[] = [];

    for (const alias of parseFrontMatterAliases(frontmatter) ?? []) {
        const foldedAlias = foldSearchText(alias);
        if (!foldedAlias) {
            continue;
        }

        aliases.push(alias);
        foldedAliases.push(foldedAlias);
    }

    return {
        foldedDisplayName: foldSearchText(displayName),
        aliases,
        foldedAliases
    };
}

function searchableNameDataEqual(left: SearchableNameData | undefined, right: SearchableNameData): boolean {
    if (!left || left.foldedDisplayName !== right.foldedDisplayName || left.aliases.length !== right.aliases.length) {
        return false;
    }

    return left.aliases.every((alias, index) => alias === right.aliases[index] && left.foldedAliases[index] === right.foldedAliases[index]);
}

/**
 * Returns the display names and aliases that filter search name tokens match against, for the files of
 * the current selection. Returns an empty map while `enabled` is false.
 */
export function useSearchableNames({
    app,
    baseFiles,
    enabled,
    getFileDisplayName
}: UseSearchableNamesArgs): ReadonlyMap<string, SearchableNameData> {
    // Built during render, so the render after a selection change filters the new files by their own
    // names. Built in an effect, that render filtered with the previous selection's names, showed no
    // matches, and Auto-select first note found an empty list.
    const baseNames = useMemo(() => {
        if (!enabled) {
            return EMPTY_SEARCHABLE_NAMES;
        }

        const names = new Map<string, SearchableNameData>();
        baseFiles.forEach(file => {
            const frontmatter = file.extension === 'md' ? (app.metadataCache.getFileCache(file)?.frontmatter ?? null) : null;
            names.set(file.path, buildSearchableNameData(getFileDisplayName(file), frontmatter));
        });
        return names;
    }, [app.metadataCache, baseFiles, enabled, getFileDisplayName]);
    // Frontmatter edits replace single entries. Each update records the map it was applied to, so a new
    // selection's map drops the updates made for the previous one.
    const [updatedNames, setUpdatedNames] = useState<{
        source: ReadonlyMap<string, SearchableNameData>;
        names: ReadonlyMap<string, SearchableNameData>;
    } | null>(null);

    useEffect(() => {
        if (!enabled) {
            return;
        }

        const offref = app.metadataCache.on('changed', (changedFile, _data, cache) => {
            if (!changedFile || !baseNames.has(changedFile.path)) {
                return;
            }

            const frontmatter = changedFile.extension === 'md' ? (cache.frontmatter ?? null) : null;
            const nextName = buildSearchableNameData(getFileDisplayName(changedFile), frontmatter);
            setUpdatedNames(previous => {
                const current = previous?.source === baseNames ? previous.names : baseNames;
                if (searchableNameDataEqual(current.get(changedFile.path), nextName)) {
                    return previous;
                }

                const next = new Map(current);
                next.set(changedFile.path, nextName);
                return { source: baseNames, names: next };
            });
        });

        return () => {
            app.metadataCache.offref(offref);
        };
    }, [app.metadataCache, baseNames, enabled, getFileDisplayName]);

    return updatedNames?.source === baseNames ? updatedNames.names : baseNames;
}

export function filterListPaneFiles({
    app,
    baseFiles,
    getDB,
    getFileTimestamps,
    omnisearchResult,
    searchTokens,
    searchableNames,
    settings,
    sortOption,
    trimmedQuery,
    useOmnisearch
}: FilterListPaneFilesArgs): FilterListPaneFilesResult {
    if (!trimmedQuery) {
        return { files: baseFiles, matchedAliases: EMPTY_MATCHED_ALIASES, matchedProperties: EMPTY_MATCHED_PROPERTIES };
    }

    if (useOmnisearch) {
        // Omnisearch responses arrive asynchronously. While the response for the current
        // query is in flight, the previous response keeps filtering the list, because
        // returning an empty list here would flash the "No notes" empty state on every
        // keystroke. Before the first response there is no previous result, so the
        // unfiltered list stays visible, matching what the empty query already showed.
        if (!omnisearchResult) {
            return { files: baseFiles, matchedAliases: EMPTY_MATCHED_ALIASES, matchedProperties: EMPTY_MATCHED_PROPERTIES };
        }

        const omnisearchPaths = new Set(omnisearchResult.files.map(file => file.path));
        if (omnisearchPaths.size === 0) {
            return { files: [], matchedAliases: EMPTY_MATCHED_ALIASES, matchedProperties: EMPTY_MATCHED_PROPERTIES };
        }

        return {
            files: baseFiles.filter(file => omnisearchPaths.has(file.path)),
            matchedAliases: EMPTY_MATCHED_ALIASES,
            matchedProperties: EMPTY_MATCHED_PROPERTIES
        };
    }

    const tokens = searchTokens ?? parseFilterSearchTokens(trimmedQuery);
    if (!filterSearchHasActiveCriteria(tokens)) {
        return { files: baseFiles, matchedAliases: EMPTY_MATCHED_ALIASES, matchedProperties: EMPTY_MATCHED_PROPERTIES };
    }

    const hasDateFilters = tokens.dateRanges.length > 0 || tokens.excludeDateRanges.length > 0;
    const hasTaskFilters = tokens.requireUnfinishedTasks || tokens.excludeUnfinishedTasks;
    const hasFolderFilters = tokens.folderTokens.length > 0 || tokens.excludeFolderTokens.length > 0;
    const hasExtensionFilters = tokens.extensionTokens.length > 0 || tokens.excludeExtensionTokens.length > 0;
    const defaultDateField = resolveDefaultDateField(sortOption, settings.alphabeticalDateMode ?? 'modified');
    const needsTagLookup = filterSearchNeedsTagLookup(tokens);
    const needsPropertyLookup = filterSearchNeedsPropertyLookup(tokens);
    const requireTaggedMatches = filterSearchRequiresTagsForEveryMatch(tokens);
    const requiresNormalizedTagValues = tokens.mode === 'tag' || tokens.tagTokens.length > 0 || tokens.excludeTagTokens.length > 0;
    const db = getDB();
    const emptyTags: string[] = [];
    const matchedAliases = new Map<string, readonly AliasSearchMatch[]>();
    const matchedProperties = new Map<string, readonly PropertySearchMatch[]>();
    const propertyCriteria = needsPropertyLookup ? buildFilterSearchPropertyCriteria(tokens) : EMPTY_FILTER_SEARCH_PROPERTY_CRITERIA;

    const files = baseFiles.filter(file => {
        const searchableName = searchableNames.get(file.path);
        const foldedName = searchableName?.foldedDisplayName ?? '';
        const foldedAliases = searchableName?.foldedAliases ?? emptyTags;
        const fileData = hasTaskFilters || needsTagLookup || needsPropertyLookup ? db.getFile(file.path) : null;
        const hasUnfinishedTasks = hasTaskFilters && typeof fileData?.taskUnfinished === 'number' && fileData.taskUnfinished > 0;
        const matchOptions: FilterSearchMatchOptions = { hasUnfinishedTasks, foldedAliases };

        if (hasFolderFilters) {
            matchOptions.foldedFolderPath = foldSearchText(file.parent?.path ?? '');
        }

        if (hasExtensionFilters) {
            matchOptions.foldedExtension = foldSearchText(file.extension);
        }

        const propertyProjection = needsPropertyLookup
            ? buildPropertiesForFilterSearch(fileData?.properties ?? null, propertyCriteria)
            : EMPTY_FILTER_SEARCH_PROPERTIES;
        if (needsPropertyLookup) {
            matchOptions.propertyValuesByKey = propertyProjection;
        }

        let foldedTags = emptyTags;
        if (needsTagLookup) {
            const rawTags = getCachedFileTags({ app, file, db, fileData });
            const hasTags = rawTags.length > 0;
            if (requireTaggedMatches && !hasTags) {
                return false;
            }

            if (hasTags) {
                foldedTags = requiresNormalizedTagValues ? normalizeTagsForFilterSearch(rawTags) : TAG_PRESENCE_SENTINEL;
            }
        }

        const filterMatch = getFileFilterSearchMatch(foldedName, foldedTags, tokens, matchOptions);
        if (!filterMatch.matches) {
            return false;
        }

        if (hasDateFilters) {
            const timestamps = getFileTimestamps(file);
            if (
                !fileMatchesDateFilterTokens(
                    { created: timestamps.created, modified: timestamps.modified, defaultField: defaultDateField },
                    tokens
                )
            ) {
                return false;
            }
        }

        if (searchableName && filterMatch.nameMatch && filterMatch.nameMatch.aliasIndexes.length > 0) {
            const aliasMatches = filterMatch.nameMatch.aliasIndexes.flatMap(aliasIndex => {
                const alias = searchableName.aliases[aliasIndex];
                return alias === undefined
                    ? []
                    : [
                          {
                              value: alias,
                              foldedTerms: tokens.nameTokens
                          }
                      ];
            });
            if (aliasMatches.length > 0) {
                matchedAliases.set(file.path, aliasMatches);
            }
        }

        if (fileData && tokens.propertyTokens.length > 0) {
            const propertyMatches = collectMatchedProperties(propertyProjection, tokens);
            if (propertyMatches.length > 0) {
                matchedProperties.set(file.path, propertyMatches);
            }
        }

        return true;
    });

    return { files, matchedAliases, matchedProperties };
}

export function buildHiddenFileState({
    app,
    files,
    getDB,
    hiddenFileNames,
    hiddenFilePropertyMatcher,
    hiddenFileTags,
    hiddenFolders,
    hideDrawingPreviewImages,
    showHiddenItems
}: BuildHiddenFileStateArgs): ReadonlyMap<string, boolean> {
    if (!showHiddenItems || files.length === 0) {
        return EMPTY_HIDDEN_STATE;
    }

    const db = getDB();
    const records = db.getFiles(files.map(file => file.path));
    const shouldCheckFolders = hiddenFolders.length > 0;
    const shouldCheckFrontmatter = hiddenFilePropertyMatcher.hasCriteria;
    const shouldCheckFileNames = hiddenFileNames.length > 0;
    const shouldCheckFileTags = hiddenFileTags.length > 0;
    const fileNameMatcher = shouldCheckFileNames ? createHiddenFileNameMatcher(hiddenFileNames) : null;
    const hiddenFileTagVisibility = shouldCheckFileTags ? createHiddenTagVisibility(hiddenFileTags, false) : null;
    const folderHiddenCache = shouldCheckFolders ? new Map<string, boolean>() : null;
    const result = new Map<string, boolean>();

    const resolveFolderHidden = (folder: TFolder | null): boolean => {
        if (!folderHiddenCache || !folder) {
            return false;
        }
        if (folderHiddenCache.has(folder.path)) {
            return folderHiddenCache.get(folder.path) ?? false;
        }

        const hidden = isFolderInExcludedFolder(folder, hiddenFolders);
        folderHiddenCache.set(folder.path, hidden);
        return hidden;
    };

    files.forEach(file => {
        const record = records.get(file.path);
        let hiddenByFrontmatter = false;
        if (shouldCheckFrontmatter && file.extension === 'md') {
            hiddenByFrontmatter =
                record?.metadata?.hidden === undefined
                    ? shouldExcludeFileWithMatcher(file, hiddenFilePropertyMatcher, app)
                    : Boolean(record.metadata?.hidden);
        }

        const hiddenByFileName = fileNameMatcher ? fileNameMatcher.matches(file) : false;
        const hiddenByFolder = shouldCheckFolders ? resolveFolderHidden(file.parent ?? null) : false;
        const hiddenByDrawingCompanion = shouldHideDrawingCompanionImageFile(app, file, { hideDrawingPreviewImages });
        const hiddenByTags =
            hiddenFileTagVisibility !== null &&
            hiddenFileTagVisibility.hasHiddenRules &&
            file.extension === 'md' &&
            getCachedFileTags({ app, file, db, fileData: record ?? null }).some(
                tagValue => !hiddenFileTagVisibility.isTagVisible(tagValue)
            );

        if (hiddenByFrontmatter || hiddenByFileName || hiddenByFolder || hiddenByDrawingCompanion || hiddenByTags) {
            result.set(file.path, true);
        }
    });

    return result;
}
