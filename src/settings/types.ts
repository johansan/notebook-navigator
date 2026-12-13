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

import type { FileVisibility } from '../utils/fileTypeUtils';
import type { BackgroundMode, DualPaneOrientation, PinnedNotes } from '../types';
import type { FolderNoteCreationPreference } from '../types/folderNote';
import type { KeyboardShortcutConfig } from '../utils/keyboardShortcuts';
import type { ShortcutEntry } from '../types/shortcuts';
import type { SearchProvider } from '../types/search';
import type { FileTypeIconPreset } from '../utils/fileTypeIconPresets';

export type SettingSyncMode = 'local' | 'synced';

export function isSettingSyncMode(value: unknown): value is SettingSyncMode {
    return value === 'local' || value === 'synced';
}

export type DeleteAttachmentsSetting = 'ask' | 'always' | 'never';

function isDeleteAttachmentsSetting(value: unknown): value is DeleteAttachmentsSetting {
    return value === 'ask' || value === 'always' || value === 'never';
}

export function resolveDeleteAttachmentsSetting(value: unknown, fallback: DeleteAttachmentsSetting): DeleteAttachmentsSetting {
    return isDeleteAttachmentsSetting(value) ? value : fallback;
}

export type MoveFileConflictsSetting = 'ask' | 'rename';

function isMoveFileConflictsSetting(value: unknown): value is MoveFileConflictsSetting {
    return value === 'ask' || value === 'rename';
}

export function resolveMoveFileConflictsSetting(value: unknown, fallback: MoveFileConflictsSetting): MoveFileConflictsSetting {
    return isMoveFileConflictsSetting(value) ? value : fallback;
}

const FEATURE_IMAGE_DISPLAY_SIZE_OPTIONS = ['64', '96', '128'] as const;

const FEATURE_IMAGE_PIXEL_SIZE_OPTIONS = ['256', '384', '512'] as const;

export type FeatureImageSizeSetting = (typeof FEATURE_IMAGE_DISPLAY_SIZE_OPTIONS)[number];

export type FeatureImagePixelSizeSetting = (typeof FEATURE_IMAGE_PIXEL_SIZE_OPTIONS)[number];

export function isFeatureImageSizeSetting(value: unknown): value is FeatureImageSizeSetting {
    return typeof value === 'string' && FEATURE_IMAGE_DISPLAY_SIZE_OPTIONS.includes(value as FeatureImageSizeSetting);
}

export function isFeatureImagePixelSizeSetting(value: unknown): value is FeatureImagePixelSizeSetting {
    return typeof value === 'string' && FEATURE_IMAGE_PIXEL_SIZE_OPTIONS.includes(value as FeatureImagePixelSizeSetting);
}

const PERIODIC_HOMEPAGE_SOURCES = ['daily-note', 'weekly-note', 'monthly-note', 'quarterly-note', 'yearly-note'] as const;
const HOMEPAGE_SOURCES = ['none', 'file', ...PERIODIC_HOMEPAGE_SOURCES] as const;

export type HomepageSource = (typeof HOMEPAGE_SOURCES)[number];
export type PeriodicHomepageSource = (typeof PERIODIC_HOMEPAGE_SOURCES)[number];

export function isHomepageSource(value: unknown): value is HomepageSource {
    return typeof value === 'string' && HOMEPAGE_SOURCES.includes(value as HomepageSource);
}

export function isPeriodicHomepageSource(value: unknown): value is PeriodicHomepageSource {
    return typeof value === 'string' && PERIODIC_HOMEPAGE_SOURCES.includes(value as PeriodicHomepageSource);
}

export interface HomepageSetting {
    source: HomepageSource;
    file: string | null;
    createMissingPeriodicNote: boolean;
}

/** Identifiers for settings that can be switched between synced and local storage. */
export const SYNC_MODE_SETTING_IDS = [
    'vaultProfile',
    'homepage',
    'folderSortOrder',
    'tagSortOrder',
    'propertySortOrder',
    'includeDescendantNotes',
    'useFloatingToolbars',
    'dualPane',
    'dualPaneOrientation',
    'narrowSidebarLayout',
    'narrowSidebarTriggerMode',
    'narrowSidebarCustomWidth',
    'paneTransitionDuration',
    'toolbarVisibility',
    'pinNavigationBanner',
    'navIndent',
    'navItemHeight',
    'navItemHeightScaleText',
    'calendarPlacement',
    'calendarLeftPlacement',
    'calendarWeeksToShow',
    'defaultListMode',
    'compactItemHeight',
    'compactItemHeightScaleText',
    'featureImageSize',
    'featureImagePixelSize',
    'uiScale'
] as const;

export type SyncModeSettingId = (typeof SYNC_MODE_SETTING_IDS)[number];

/** Available sort options for file listing */
export type SortOption =
    | 'modified-desc'
    | 'modified-asc'
    | 'created-desc'
    | 'created-asc'
    | 'title-asc'
    | 'title-desc'
    | 'filename-asc'
    | 'filename-desc'
    | 'property-asc'
    | 'property-desc';

/** Ordered list of sort options for validation */
const SORT_OPTIONS: SortOption[] = [
    'modified-desc',
    'modified-asc',
    'created-desc',
    'created-asc',
    'title-asc',
    'title-desc',
    'filename-asc',
    'filename-desc',
    'property-asc',
    'property-desc'
];

/** Type guard for validating sort option values */
export function isSortOption(value: unknown): value is SortOption {
    return typeof value === 'string' && SORT_OPTIONS.includes(value as SortOption);
}

export interface ListSortOverride {
    option: SortOption;
    propertyKey?: string;
}

export type ListSortOverrideValue = SortOption | ListSortOverride;

function isPropertySortOptionValue(value: SortOption): boolean {
    return value === 'property-asc' || value === 'property-desc';
}

export function normalizeListSortOverride(value: unknown): ListSortOverrideValue | undefined {
    if (isSortOption(value)) {
        return value;
    }

    if (typeof value !== 'object' || value === null || Array.isArray(value)) {
        return undefined;
    }

    const record = value as Record<string, unknown>;
    if (!isSortOption(record.option)) {
        return undefined;
    }

    const option = record.option;
    if (!isPropertySortOptionValue(option)) {
        return option;
    }

    if (typeof record.propertyKey !== 'string') {
        return option;
    }

    const propertyKey = record.propertyKey.trim();
    if (propertyKey.length === 0) {
        return option;
    }

    return { option, propertyKey };
}

/** Available secondary sort options used when sorting by frontmatter property values. */
export type PropertySortSecondaryOption = 'title' | 'filename' | 'created' | 'modified';

export const PROPERTY_SORT_SECONDARY_OPTIONS: PropertySortSecondaryOption[] = ['title', 'filename', 'created', 'modified'];

export function isPropertySortSecondaryOption(value: unknown): value is PropertySortSecondaryOption {
    return value === 'title' || value === 'filename' || value === 'created' || value === 'modified';
}

export type ManualSortNewNotePlacement = 'top' | 'bottom' | 'below-selected-note' | 'unsorted';

export const MANUAL_SORT_NEW_NOTE_PLACEMENT_OPTIONS: ManualSortNewNotePlacement[] = ['top', 'bottom', 'below-selected-note', 'unsorted'];

export function isManualSortNewNotePlacement(value: unknown): value is ManualSortNewNotePlacement {
    return value === 'top' || value === 'bottom' || value === 'below-selected-note' || value === 'unsorted';
}

/** Alphabetical ordering options used by navigation trees. */
export type AlphaSortOrder = 'alpha-asc' | 'alpha-desc';

export function isAlphaSortOrder(value: unknown): value is AlphaSortOrder {
    return value === 'alpha-asc' || value === 'alpha-desc';
}

/** Available orderings for tags in the navigation pane */
export type TagSortOrder = 'alpha-asc' | 'alpha-desc' | 'frequency-asc' | 'frequency-desc';

/** Type guard for validating tag sort order values */
export function isTagSortOrder(value: string): value is TagSortOrder {
    return value === 'alpha-asc' || value === 'alpha-desc' || value === 'frequency-asc' || value === 'frequency-desc';
}

/**
 * Where note tags come from: `all` reads frontmatter tags and inline #tags in the note body, `frontmatter` reads only
 * frontmatter tags. The tag cache, the tag tree and the tag operations follow it.
 */
export type TagSourceSetting = 'all' | 'frontmatter';

export function isTagSourceSetting(value: unknown): value is TagSourceSetting {
    return value === 'all' || value === 'frontmatter';
}

/** Scope of items that button actions affect */
export type ItemScope = 'all' | 'folders-only' | 'tags-only' | 'properties-only';

export type NavRainbowColorMode = 'none' | 'foreground' | 'background';

export function isNavRainbowColorMode(value: unknown): value is NavRainbowColorMode {
    return value === 'none' || value === 'foreground' || value === 'background';
}

export type NavRainbowScope = 'root' | 'child' | 'all';

export function isNavRainbowScope(value: unknown): value is NavRainbowScope {
    return value === 'root' || value === 'child' || value === 'all';
}

export type NavRainbowTransitionStyle = 'hue' | 'rgb';

export function isNavRainbowTransitionStyle(value: unknown): value is NavRainbowTransitionStyle {
    return value === 'hue' || value === 'rgb';
}

export interface NavRainbowColorStop {
    color: string;
    /** Percent along the gradient, 0-100. */
    position: number;
}

export interface NavRainbowTheme {
    id: string;
    name: string;
    /** Light mode stops, also used in dark mode when `separateDarkStops` is off. Sorted by position, at least two. */
    stops: NavRainbowColorStop[];
    /** Dark mode stops, used only when `separateDarkStops` is on. Sorted by position, at least two. */
    darkStops: NavRainbowColorStop[];
    separateDarkStops: boolean;
    transitionStyle: NavRainbowTransitionStyle;
    /** Keeps brightness interpolating evenly between stops; applies only to `hue` transitions. */
    consistentBrightness: boolean;
}

/** Section theme value that turns rainbow colors off for the section. */
export const NAV_RAINBOW_NO_THEME = 'none';

export interface NavRainbowSectionSettings {
    /** A built-in or custom theme id, or `NAV_RAINBOW_NO_THEME`. */
    theme: string;
}

export interface NavRainbowSettings {
    mode: NavRainbowColorMode;
    /** 0-100: background opacity in background mode, share of rainbow color mixed into the text color in text mode. */
    intensity: number;
    shortcuts: NavRainbowSectionSettings;
    recent: NavRainbowSectionSettings;
    folders: NavRainbowSectionSettings & { scope: NavRainbowScope };
    tags: NavRainbowSectionSettings & { scope: NavRainbowScope };
    properties: NavRainbowSectionSettings & { scope: NavRainbowScope };
}

export type NavRainbowSectionId = 'shortcuts' | 'recent' | 'folders' | 'tags' | 'properties';

/** Modifier key used for multi-select operations */
export type MultiSelectModifier = 'cmdCtrl' | 'optionAlt';

/** Workspace context used when opening a file in a new leaf. */
export type FileOpenContext = 'tab' | 'split' | 'window';

function isFileOpenContext(value: unknown): value is FileOpenContext {
    return value === 'tab' || value === 'split' || value === 'window';
}

/** Action used by Enter modifier key settings in the file list. */
export type EnterKeyAction = FileOpenContext | 'rename';

export function isEnterKeyAction(value: unknown): value is EnterKeyAction {
    return isFileOpenContext(value) || value === 'rename';
}

/** Action triggered by mouse back and forward buttons. */
export type MouseBackForwardAction = 'none' | 'singlePaneSwitch' | 'history';

export function isMouseBackForwardAction(value: unknown): value is MouseBackForwardAction {
    return value === 'none' || value === 'singlePaneSwitch' || value === 'history';
}

export const NARROW_SIDEBAR_CUSTOM_WIDTH_MIN = 240;
export const NARROW_SIDEBAR_CUSTOM_WIDTH_MAX = 900;
export const NARROW_SIDEBAR_CUSTOM_WIDTH_STEP = 10;
export const NARROW_SIDEBAR_CUSTOM_WIDTH_DEFAULT = 350;

/** Layout used when horizontal dual pane does not fit in the sidebar. */
export type NarrowSidebarLayout = 'none' | 'singlePane' | 'vertical';

function isNarrowSidebarLayout(value: unknown): value is NarrowSidebarLayout {
    return value === 'none' || value === 'singlePane' || value === 'vertical';
}

export function normalizeNarrowSidebarLayout(value: unknown): NarrowSidebarLayout | null {
    if (value === 'dualPane') {
        return 'vertical';
    }

    return isNarrowSidebarLayout(value) ? value : null;
}

/** How the narrow sidebar switch threshold is calculated. */
export type NarrowSidebarTriggerMode = 'fitPanes' | 'customWidth';

export function isNarrowSidebarTriggerMode(value: unknown): value is NarrowSidebarTriggerMode {
    return value === 'fitPanes' || value === 'customWidth';
}

/** Display options for vault title */
export type VaultTitleOption = 'header' | 'navigation';

export function isVaultTitleOption(value: unknown): value is VaultTitleOption {
    return value === 'header' || value === 'navigation';
}

/** Display options for list pane title */
export type ListPaneTitleOption = 'header' | 'list' | 'hidden';

/** Display options for shortcut row badges in the navigation pane */
type ShortcutBadgeDisplayMode = 'index' | 'count' | 'none';

/** Leader marks shown between navigation item names and note counts */
export type NavCountLeaderStyle = 'none' | 'dots' | 'dashes' | 'line';

export function isNavCountLeaderStyle(value: unknown): value is NavCountLeaderStyle {
    return value === 'none' || value === 'dots' || value === 'dashes' || value === 'line';
}

/** Filter options for hidden items in the recent notes section */
export type RecentNotesHideMode = 'none' | 'folder-notes';

export function isRecentNotesHideMode(value: unknown): value is RecentNotesHideMode {
    return value === 'none' || value === 'folder-notes';
}

/** Where folder notes open when folder-note links are activated. */
export type FolderNoteOpenLocation = 'current-tab' | 'new-tab' | 'right-sidebar';

export function isFolderNoteOpenLocation(value: unknown): value is FolderNoteOpenLocation {
    return value === 'current-tab' || value === 'new-tab' || value === 'right-sidebar';
}

/** Number of calendar week rows shown in the navigation pane */
export type CalendarWeeksToShow = 1 | 2 | 3 | 4 | 5 | 6;

/** Where the calendar is shown in the navigator UI. */
export type CalendarPlacement = 'left-sidebar' | 'right-sidebar';

export function isCalendarPlacement(value: unknown): value is CalendarPlacement {
    return value === 'left-sidebar' || value === 'right-sidebar';
}

/** Where the left-sidebar calendar is shown in single-pane mode. */
export type CalendarLeftPlacement = 'navigation' | 'below';

export function isCalendarLeftPlacement(value: unknown): value is CalendarLeftPlacement {
    return value === 'navigation' || value === 'below';
}

/** Which days are highlighted as weekend days in the calendar UI. */
export type CalendarWeekendDays = 'none' | 'sat-sun' | 'fri-sat' | 'thu-fri';

export function isCalendarWeekendDays(value: unknown): value is CalendarWeekendDays {
    return value === 'none' || value === 'sat-sun' || value === 'fri-sat' || value === 'thu-fri';
}

/** How the calendar month heading is formatted. */
export type CalendarMonthHeadingFormat = 'full' | 'short';

export function isCalendarMonthHeadingFormat(value: unknown): value is CalendarMonthHeadingFormat {
    return value === 'full' || value === 'short';
}

/** Source used for calendar notes in the navigation pane */
export type CalendarIntegrationMode = 'daily-notes' | 'notebook-navigator';

/** Locale source used when Notebook Navigator formats periodic note paths */
export type CalendarPeriodicNotesLocaleSource = 'calendar' | 'obsidian';

/**
 * Engine that processes template files when Notebook Navigator creates notes.
 * - `automatic`: Templater when it is installed and the template contains Templater commands, otherwise the built-in engine.
 * - `builtin`: the built-in `{{token}}` engine.
 * - `templater`: the Templater plugin. Note creation stops with a notice when Templater is not installed.
 */
export type TemplateEngineSetting = 'automatic' | 'builtin' | 'templater';

function isTemplateEngineSetting(value: unknown): value is TemplateEngineSetting {
    return value === 'automatic' || value === 'builtin' || value === 'templater';
}

export function resolveTemplateEngineSetting(value: unknown, fallback: TemplateEngineSetting): TemplateEngineSetting {
    return isTemplateEngineSetting(value) ? value : fallback;
}

/** Template assigned to a folder from the folder context menu. */
export interface FolderTemplateMapping {
    /** Vault path of the template file. */
    template: string;
    /** Whether notes created in subfolders use this template too, unless a closer folder has its own applicable mapping. */
    includeSubfolders: boolean;
}

/** Where a template command creates its note. */
export type TemplateCommandLocation = 'current' | 'folder';

/** Where a template command shows a button besides the command palette. */
export type TemplateCommandPlacement = 'none' | 'ribbon' | 'tabBar';

export const DEFAULT_TEMPLATE_COMMAND_ICON = 'lucide-file-plus';

/** A user-defined command that creates a note from a template with a generated file name. */
export interface TemplateCommand {
    /** Stable id used in the Obsidian command id, so hotkeys survive renames. */
    id: string;
    name: string;
    /** Vault path of the template file. */
    template: string;
    /** File name without extension; template tokens are replaced when the command runs. */
    fileNameFormat: string;
    location: TemplateCommandLocation;
    /** Target folder path when `location` is `folder`. */
    folder: string;
    /** Icon id shown on the ribbon or tab bar button. */
    icon: string;
    placement: TemplateCommandPlacement;
}

export function isTemplateCommandLocation(value: unknown): value is TemplateCommandLocation {
    return value === 'current' || value === 'folder';
}

export function isTemplateCommandPlacement(value: unknown): value is TemplateCommandPlacement {
    return value === 'none' || value === 'ribbon' || value === 'tabBar';
}

/** Drops malformed entries and duplicate ids from persisted template commands. */
export function sanitizeTemplateCommands(value: unknown): TemplateCommand[] {
    if (!Array.isArray(value)) {
        return [];
    }
    const seenIds = new Set<string>();
    const commands: TemplateCommand[] = [];
    value.forEach((entry: unknown) => {
        if (typeof entry !== 'object' || entry === null) {
            return;
        }
        const record = entry as Record<string, unknown>;
        if (typeof record.id !== 'string' || !record.id || seenIds.has(record.id) || typeof record.name !== 'string') {
            return;
        }
        seenIds.add(record.id);
        commands.push({
            id: record.id,
            name: record.name,
            template: typeof record.template === 'string' ? record.template : '',
            fileNameFormat: typeof record.fileNameFormat === 'string' ? record.fileNameFormat : '',
            location: isTemplateCommandLocation(record.location) ? record.location : 'current',
            folder: typeof record.folder === 'string' ? record.folder : '',
            icon: typeof record.icon === 'string' && record.icon ? record.icon : DEFAULT_TEMPLATE_COMMAND_ICON,
            placement: isTemplateCommandPlacement(record.placement) ? record.placement : 'none'
        });
    });
    return commands;
}

export function isFolderTemplateMapping(value: unknown): value is FolderTemplateMapping {
    if (typeof value !== 'object' || value === null) {
        return false;
    }
    const record = value as Record<string, unknown>;
    return typeof record.template === 'string' && typeof record.includeSubfolders === 'boolean';
}

export function isCalendarPeriodicNotesLocaleSource(value: unknown): value is CalendarPeriodicNotesLocaleSource {
    return value === 'calendar' || value === 'obsidian';
}

/** Default display modes for list items */
export type ListDisplayMode = 'standard' | 'compact';

export function isListDisplayMode(value: unknown): value is ListDisplayMode {
    return value === 'standard' || value === 'compact';
}

/** List modes where unfinished tasks replace the file icon. */
export type UnfinishedTaskIconMode = 'none' | 'compact' | 'all';

export function isUnfinishedTaskIconMode(value: unknown): value is UnfinishedTaskIconMode {
    return value === 'none' || value === 'compact' || value === 'all';
}

/** Built-in grouping modes for list pane notes */
export type ListNoteGroupingBaseOption = 'none' | 'custom' | 'date' | 'folder' | 'file-type';

/** Resolved direction applied when arranging property groups */
export type PropertyGroupingDirection = 'asc' | 'desc';

/**
 * Stored group order of a property grouping. `follow` borrows the direction from the effective
 * sort order at render time; `asc` and `desc` are fixed value orders.
 */
export type PropertyGroupingOrder = PropertyGroupingDirection | 'follow';

/**
 * Grouping options for list pane notes.
 * Property grouping is stored as `property:<frontmatter key>` (ascending group order),
 * `property-desc:<frontmatter key>` (descending group order), or `property-follow:<frontmatter key>`
 * (group order follows the sort direction) so appearance records keep a single scalar `groupBy`
 * value across settings sync. The order lives in the prefix because keys may themselves contain
 * separator characters such as `:`.
 */
export type ListNoteGroupingOption =
    ListNoteGroupingBaseOption | `property:${string}` | `property-desc:${string}` | `property-follow:${string}`;

export interface ListPaneAppearance {
    mode?: ListDisplayMode;
    titleRows?: number;
    /** Zero hides preview text for this selection; undefined inherits the global row count. */
    previewRows?: number;
    groupBy?: ListNoteGroupingOption;
    showTags?: boolean;
    showProperties?: boolean;
    showTaskProgress?: boolean;
    showDate?: boolean;
    showParentFolder?: boolean;
    /** Undefined inherits the global count type; `none` explicitly hides counts for this selection. */
    textCount?: TextCountDisplay;
}

const PROPERTY_GROUPING_PREFIX = 'property:';
const PROPERTY_GROUPING_DESC_PREFIX = 'property-desc:';
const PROPERTY_GROUPING_FOLLOW_PREFIX = 'property-follow:';

function isListNoteGroupingBaseOption(value: unknown): value is ListNoteGroupingBaseOption {
    return value === 'none' || value === 'custom' || value === 'date' || value === 'folder' || value === 'file-type';
}

function parsePropertyGroupingOption(value: unknown): { propertyKey: string; order: PropertyGroupingOrder } | null {
    if (typeof value !== 'string') {
        return null;
    }

    // The order-specific prefixes must be tested before the generic one because all prefixes
    // start with `property`.
    const order: PropertyGroupingOrder = value.startsWith(PROPERTY_GROUPING_FOLLOW_PREFIX)
        ? 'follow'
        : value.startsWith(PROPERTY_GROUPING_DESC_PREFIX)
          ? 'desc'
          : 'asc';
    const prefix =
        order === 'follow' ? PROPERTY_GROUPING_FOLLOW_PREFIX : order === 'desc' ? PROPERTY_GROUPING_DESC_PREFIX : PROPERTY_GROUPING_PREFIX;
    if (!value.startsWith(prefix)) {
        return null;
    }

    const propertyKey = value.slice(prefix.length).trim();
    return propertyKey.length > 0 ? { propertyKey, order } : null;
}

/** Returns the frontmatter key encoded in a property grouping option, or null for base grouping modes. */
export function getPropertyGroupingKey(value: unknown): string | null {
    return parsePropertyGroupingOption(value)?.propertyKey ?? null;
}

/** Returns the stored group order of a property grouping option, or null for base grouping modes. */
export function getPropertyGroupingOrder(value: unknown): PropertyGroupingOrder | null {
    return parsePropertyGroupingOption(value)?.order ?? null;
}

export function createPropertyGroupingOption(propertyKey: string, order: PropertyGroupingOrder): ListNoteGroupingOption {
    const prefix =
        order === 'follow' ? PROPERTY_GROUPING_FOLLOW_PREFIX : order === 'desc' ? PROPERTY_GROUPING_DESC_PREFIX : PROPERTY_GROUPING_PREFIX;
    return `${prefix}${propertyKey.trim()}`;
}

function normalizeListNoteGroupingBaseOption(value: unknown): ListNoteGroupingBaseOption | null {
    return isListNoteGroupingBaseOption(value) ? value : null;
}

export function normalizeListNoteGroupingOption(value: unknown): ListNoteGroupingOption | null {
    const baseOption = normalizeListNoteGroupingBaseOption(value);
    if (baseOption) {
        return baseOption;
    }

    // Re-encode property groupings so stored values always carry a trimmed key.
    const parsed = parsePropertyGroupingOption(value);
    return parsed ? createPropertyGroupingOption(parsed.propertyKey, parsed.order) : null;
}

export interface AppearanceGroupingValue {
    groupBy?: ListNoteGroupingOption;
}

export function normalizeAppearanceGroupBy<T extends AppearanceGroupingValue>(appearance: T): void {
    const appearanceRecord = appearance as unknown as Record<string, unknown>;
    const groupBy = normalizeListNoteGroupingOption(appearanceRecord.groupBy);
    if (groupBy) {
        appearance.groupBy = groupBy;
        return;
    }

    delete appearance.groupBy;
}

/** Date source to display when alphabetical sorting is active */
export type AlphabeticalDateMode = 'created' | 'modified';

/** Placement options for note text counts */
export type TextCountPlacement = 'title' | 'property';

/** Type guard for validating text count placement values */
export function isTextCountPlacement(value: unknown): value is TextCountPlacement {
    return value === 'title' || value === 'property';
}

/** Display modes for note word and character counts */
export type TextCountDisplay = 'none' | 'words' | 'characters' | 'both';

/** Type guard for validating word and character count display modes */
export function isTextCountDisplay(value: unknown): value is TextCountDisplay {
    return value === 'none' || value === 'words' || value === 'characters' || value === 'both';
}

/** Whether spaces are included in note character counts */
export type CharacterCountSpaces = 'include' | 'exclude';

/** Type guard for validating character count space handling */
export function isCharacterCountSpaces(value: unknown): value is CharacterCountSpaces {
    return value === 'include' || value === 'exclude';
}

export function showsWordCount(display: TextCountDisplay): boolean {
    return display === 'words' || display === 'both';
}

export function showsCharacterCount(display: TextCountDisplay): boolean {
    return display === 'characters' || display === 'both';
}

/** Buttons available in the navigation toolbar */
export type NavigationToolbarButtonId = 'toggleDualPane' | 'expandCollapse' | 'calendar' | 'hiddenItems' | 'rootReorder' | 'newFolder';

/** Buttons available in the list toolbar */
export type ListToolbarButtonId = 'back' | 'search' | 'reveal' | 'descendants' | 'groupExpansion' | 'sort' | 'appearance' | 'newNote';

/** Visibility toggles for toolbar buttons */
export interface ToolbarVisibilitySettings {
    navigation: Record<NavigationToolbarButtonId, boolean>;
    list: Record<ListToolbarButtonId, boolean>;
}

/** Per-property visibility configuration stored in a vault profile. */
export interface VaultProfilePropertyKey {
    key: string;
    showInNavigation: boolean;
    showInList: boolean;
    showInFileMenu: boolean;
}

/** Vault profile storing per-profile filtering and layout preferences */
export interface VaultProfile {
    id: string;
    name: string;
    fileVisibility: FileVisibility;
    propertyKeys: VaultProfilePropertyKey[];
    hiddenFolders: string[];
    descendantExcludedFolders: string[];
    hiddenTags: string[];
    hiddenFileNames: string[];
    hiddenFileTags: string[];
    hiddenFileProperties: string[];
    navigationBanner: string | null;
    periodicNotesFolder: string;
    shortcuts: ShortcutEntry[];
    navRainbow: NavRainbowSettings;
}

/**
 * Plugin settings interface defining all configurable options
 * Settings are organized by tab for easier maintenance
 */
export interface NotebookNavigatorSettings {
    vaultProfiles: VaultProfile[];
    vaultProfile: string;
    /** Custom rainbow themes shared by every vault profile; built-in themes live in code. */
    navRainbowThemes: NavRainbowTheme[];
    vaultTitle: VaultTitleOption;
    syncModes: Record<SyncModeSettingId, SettingSyncMode>;

    // General tab - Behavior
    createNewNotesInNewTab: boolean;
    enableInlineRename: boolean;
    autoRevealActiveFile: boolean;
    autoRevealShortestPath: boolean;
    autoRevealIgnoreRightSidebar: boolean;
    autoRevealIgnoreOtherWindows: boolean;
    paneTransitionDuration: number;

    // General tab - Keyboard navigation
    enterToOpenFiles: boolean;
    shiftEnterOpenContext: EnterKeyAction;
    cmdCtrlEnterOpenContext: EnterKeyAction;

    // General tab - Multi-selection
    multiSelectModifier: MultiSelectModifier;
    openFilesOnMultiSelect: boolean;

    // General tab - Mouse buttons
    mouseBackForwardAction: MouseBackForwardAction;

    // General tab - View
    startView: 'navigation' | 'files';
    showInfoButtons: boolean;

    // General tab - Homepage
    homepage: HomepageSetting;

    // General tab - Dual pane
    dualPane: boolean;
    dualPaneOrientation: DualPaneOrientation;
    narrowSidebarLayout: NarrowSidebarLayout;
    narrowSidebarTriggerMode: NarrowSidebarTriggerMode;
    narrowSidebarCustomWidth: number;

    // General tab - Desktop appearance
    showTooltips: boolean;
    showTooltipPath: boolean;
    showTooltipTags: boolean;
    showTooltipWordCount: boolean;
    desktopBackground: BackgroundMode;
    desktopScale: number;
    mobileScale: number;

    // General tab - Mobile appearance
    useFloatingToolbars: boolean;

    // General tab - Toolbar buttons
    toolbarVisibility: ToolbarVisibilitySettings;

    // General tab - Icons
    interfaceIcons: Record<string, string>;
    colorIconOnly: boolean;

    // General tab - Formatting
    dateFormat: string;
    timeFormat: string;
    calendarTemplateFolder: string;
    templateEngine: TemplateEngineSetting;
    /** Folder path (root is `/`) to template mapping. New notes use the closest applicable mapping in their folder ancestry. */
    folderTemplates: Record<string, FolderTemplateMapping>;
    /** Marks folders that have their own folder template with an icon in the navigation pane. */
    showFolderTemplateIcons: boolean;
    /** User-defined commands that create a note from a template. */
    templateCommands: TemplateCommand[];

    // Files tab
    confirmBeforeDelete: boolean;
    deleteAttachments: DeleteAttachmentsSetting;
    moveFileConflicts: MoveFileConflictsSetting;

    // Icon packs tab
    externalIconProviders: Record<string, boolean>;

    // About
    showReleaseNotes: boolean;

    // Advanced tab
    checkForUpdatesOnStart: boolean;
    showMarkdownPointBannerAtTop: boolean;

    // Navigation pane tab - Appearance
    pinNavigationBanner: boolean;
    showNoteCount: boolean;
    separateNoteCounts: boolean;
    showIndentGuides: boolean;
    navCountLeaderStyle: NavCountLeaderStyle;
    rootLevelSpacing: number;
    navIndent: number;
    navItemHeight: number;
    navItemHeightScaleText: boolean;

    // Navigation pane tab - Behavior
    collapseBehavior: ItemScope;
    smartCollapse: boolean;
    excludeVaultRootFromCollapse: boolean;
    collapseOtherBranchesOnExpand: boolean;
    autoSelectFirstFileOnFocusChange: boolean;
    autoExpandNavItems: boolean;
    springLoadedFolders: boolean;
    springLoadedFoldersInitialDelay: number;
    springLoadedFoldersSubsequentDelay: number;

    // Shortcuts tab
    showSectionIcons: boolean;
    showShortcuts: boolean;
    shortcutBadgeDisplay: ShortcutBadgeDisplayMode;
    showRecentNotes: boolean;
    hideRecentNotes: RecentNotesHideMode;
    pinRecentNotesWithShortcuts: boolean;
    recentNotesCount: number;

    // Folders tab
    showFolderIcons: boolean;
    showRootFolder: boolean;
    inheritFolderColors: boolean;
    folderSortOrder: AlphaSortOrder;
    enableFolderNotes: boolean;
    folderNoteType: FolderNoteCreationPreference;
    folderNoteNamePattern: string;
    folderNoteTemplate: string | null;
    enableFolderNoteLinks: boolean;
    hideFolderNoteInList: boolean;
    pinCreatedFolderNote: boolean;
    folderNoteOpenLocation: FolderNoteOpenLocation;
    showNearestFolderNoteInSidebar: boolean;

    // Tags tab
    showTags: boolean;
    tagSource: TagSourceSetting;
    showTagIcons: boolean;
    showAllTagsFolder: boolean;
    showUntagged: boolean;
    scopeTagsToCurrentContext: boolean;
    tagSortOrder: TagSortOrder;
    inheritTagColors: boolean;
    keepEmptyTagsProperty: boolean;

    // Properties tab
    showProperties: boolean;
    showPropertyIcons: boolean;
    inheritPropertyColors: boolean;
    propertySortOrder: TagSortOrder;
    showAllPropertiesFolder: boolean;
    scopePropertiesToCurrentContext: boolean;

    // List pane tab
    defaultListMode: ListDisplayMode;
    includeDescendantNotes: boolean;
    defaultFolderSort: SortOption;
    /**
     * Frontmatter key used when defaultFolderSort is a property sort. Stored separately because
     * defaultFolderSort stays a scalar string for native settings controls and settings transfer.
     * Empty for built-in sorts. Must match an entry in propertySortKey; reconciliation resets both
     * fields to defaults when the key is removed from the configured list.
     */
    defaultFolderSortPropertyKey: string;
    /** Comma-separated frontmatter keys offered as sort choices (settings dropdown and sort menu). */
    propertySortKey: string;
    /**
     * Comma-separated frontmatter keys offered as grouping choices. Seeded from propertySortKey
     * when absent from stored data so pre-split configurations keep both behaviors.
     */
    propertyGroupKey: string;
    propertySortSecondary: PropertySortSecondaryOption;
    manualSortPropertyKey: string;
    manualSortGroupHeaderProperty: string;
    manualSortNewNotePlacement: ManualSortNewNotePlacement;
    confirmBeforeManualSort: boolean;
    revealFileOnListChanges: boolean;
    listPaneTitle: ListPaneTitleOption;
    // Applies the selected folder, tag, or property color to the list pane title text and icon.
    colorListPaneTitle: boolean;
    // Supports base modes and property grouping encoded as `property:<key>`, `property-desc:<key>`,
    // or `property-follow:<key>`. Property keys must match an entry in propertyGroupKey;
    // reconciliation resets to the default grouping when the key is removed from the configured list.
    noteGrouping: ListNoteGroupingOption;
    showSelectedNavigationPills: boolean;
    stickyGroupHeaders: boolean;
    showFolderGroupPaths: boolean;
    showGroupHeaderItemCounts: boolean;
    showCurrentFolderFilesAtBottom: boolean;
    filterPinnedByFolder: boolean;
    compactItemHeight: number;
    compactItemHeightScaleText: boolean;
    showQuickActions: boolean;
    quickActionRevealInFolder: boolean;
    quickActionAddTag: boolean;
    quickActionAddToShortcuts: boolean;
    quickActionPinNote: boolean;
    quickActionOpenInNewTab: boolean;
    hideDrawingPreviewImages: boolean;

    // Frontmatter tab
    useFrontmatterMetadata: boolean;
    frontmatterIconField: string;
    frontmatterColorField: string;
    frontmatterBackgroundField: string;
    frontmatterNameField: string;
    /** Name shown for notes that have a frontmatter name; see `getNoteDisplayName` for the tokens. */
    frontmatterNameFormat: string;
    frontmatterCreatedField: string;
    frontmatterModifiedField: string;
    frontmatterDateFormat: string;

    // Notes tab
    showFileTaskProgress: boolean;
    showFileTaskProgressBar: boolean;
    showFileTaskProgressCount: boolean;
    hideFileTaskProgressWhenComplete: boolean;
    showFileBackgroundUnfinishedTask: boolean;
    unfinishedTaskBackgroundColor: string;
    unfinishedTaskBackgroundColorDark: string;
    showFileIcons: boolean;
    unfinishedTaskIcon: UnfinishedTaskIconMode;
    useFolderIconForFiles: boolean;
    showFilenameMatchIcons: boolean;
    fileNameIconMap: Record<string, string>;
    showCategoryIcons: boolean;
    fileTypeIconMap: Record<string, string>;
    fileTypeIconPreset: FileTypeIconPreset;
    fileNameRows: number;
    useFolderColorForTitles: boolean;
    showFilePreview: boolean;
    skipHeadingsInPreview: boolean;
    skipCodeBlocksInPreview: boolean;
    skipCalloutsInPreview: boolean;
    stripHtmlInPreview: boolean;
    stripLatexInPreview: boolean;
    previewRows: number;
    previewProperties: string[];
    previewPropertiesFallback: boolean;
    showFeatureImage: boolean;
    featureImageProperties: string[];
    featureImageExcludeProperties: string[];
    featureImageSize: FeatureImageSizeSetting;
    featureImagePixelSize: FeatureImagePixelSizeSetting;
    forceSquareFeatureImage: boolean;
    downloadExternalFeatureImages: boolean;
    showFileTags: boolean;
    colorFileTags: boolean;
    prioritizeColoredFileTags: boolean;
    showFileTagAncestors: boolean;
    showFileTagsInCompactMode: boolean;
    fileTagClickSelectsTag: boolean;
    showFileProperties: boolean;
    colorFileProperties: boolean;
    prioritizeColoredFileProperties: boolean;
    showFilePropertiesInCompactMode: boolean;
    showPropertiesOnSeparateRows: boolean;
    filePropertyClickSelectsProperty: boolean;
    enablePropertyInternalLinks: boolean;
    enablePropertyExternalLinks: boolean;
    textCountDisplay: TextCountDisplay;
    textCountPlacement: TextCountPlacement;
    characterCountSpaces: CharacterCountSpaces;
    wordCountTargetProperty: string;
    showWordCountPercentage: boolean;
    showFileDate: boolean;
    alphabeticalDateMode: AlphabeticalDateMode;
    showParentFolder: boolean;
    showParentFolderFullPath: boolean;
    parentFolderClickRevealsFile: boolean;
    showParentFolderColor: boolean;
    showParentFolderIcon: boolean;

    // Calendar tab - Calendar
    calendarEnabled: boolean;
    calendarPlacement: CalendarPlacement;
    calendarConfirmBeforeCreate: boolean;
    calendarShowHiddenItems: boolean;
    calendarLocale: string;
    calendarWeekendDays: CalendarWeekendDays;
    calendarMonthHeadingFormat: CalendarMonthHeadingFormat;
    calendarHighlightToday: boolean;
    calendarShowFeatureImage: boolean;
    calendarShowTasks: boolean;
    calendarMonthHighlights: Record<string, string>;
    calendarShowWeekNumber: boolean;
    calendarShowQuarter: boolean;
    calendarShowOutsideMonthDays: boolean;
    calendarShowYearCalendar: boolean;
    calendarLeftPlacement: CalendarLeftPlacement;
    calendarWeeksToShow: CalendarWeeksToShow;

    // Calendar tab - Calendar integration
    calendarIntegrationMode: CalendarIntegrationMode;
    calendarPeriodicNotesLocaleSource: CalendarPeriodicNotesLocaleSource;
    calendarCustomFilePattern: string;
    calendarCustomWeekPattern: string;
    calendarCustomMonthPattern: string;
    calendarCustomQuarterPattern: string;
    calendarCustomYearPattern: string;
    calendarCustomFileTemplate: string | null;
    calendarCustomWeekTemplate: string | null;
    calendarCustomMonthTemplate: string | null;
    calendarCustomQuarterTemplate: string | null;
    calendarCustomYearTemplate: string | null;

    // Search settings and hotkeys
    searchProvider: SearchProvider | null;
    keyboardShortcuts: KeyboardShortcutConfig;

    // Runtime state and cached data
    customVaultName: string;
    pinnedNotes: PinnedNotes;
    fileIcons: Record<string, string>;
    fileColors: Record<string, string>;
    fileBackgroundColors: Record<string, string>;
    folderIcons: Record<string, string>;
    folderColors: Record<string, string>;
    folderBackgroundColors: Record<string, string>;
    folderSortOverrides: Record<string, ListSortOverrideValue>;
    folderTreeSortOverrides: Record<string, AlphaSortOrder>;
    /**
     * Manual subfolder order keyed by parent folder path ('/' for the vault root). Values are child
     * folder names, so renaming an ancestor only rekeys entries. New and moved-in subfolders are
     * appended; children the list does not hold sort after the listed ones alphabetically. Names of
     * folders that do not exist (yet) keep their positions because settings can sync before the
     * folders arrive.
     */
    folderChildOrder: Record<string, string[]>;
    folderAppearances: Record<string, ListPaneAppearance>;
    tagIcons: Record<string, string>;
    tagColors: Record<string, string>;
    tagBackgroundColors: Record<string, string>;
    tagSortOverrides: Record<string, ListSortOverrideValue>;
    tagTreeSortOverrides: Record<string, AlphaSortOrder>;
    /**
     * Manual child order of nested tags, keyed by lowercase parent tag path; values are lowercase child segments.
     * Root tags use rootTagOrder. Works like folderChildOrder: new children of a listed parent are appended once
     * tag indexing is complete, and names of tags that are missing keep their positions.
     */
    tagChildOrder: Record<string, string[]>;
    tagAppearances: Record<string, ListPaneAppearance>;
    propertyIcons: Record<string, string>;
    propertyColors: Record<string, string>;
    propertyBackgroundColors: Record<string, string>;
    propertySortOverrides: Record<string, ListSortOverrideValue>;
    propertyTreeSortOverrides: Record<string, AlphaSortOrder>;
    /**
     * Manual order of property values, keyed by property key node id ("key:status"); values are canonical value paths.
     * Property keys use rootPropertyOrder. Works like tagChildOrder.
     */
    propertyChildOrder: Record<string, string[]>;
    propertyAppearances: Record<string, ListPaneAppearance>;
    virtualFolderColors: Record<string, string>;
    virtualFolderBackgroundColors: Record<string, string>;
    navigationSeparators: Record<string, boolean>;
    userColors: string[];
    lastShownVersion: string;
    rootTagOrder: string[];
    rootPropertyOrder: string[];
}
