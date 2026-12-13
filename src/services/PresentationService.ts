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

import { getFrontMatterInfo, parseYaml, TFile, TFolder } from 'obsidian';
import type { App, EventRef, TAbstractFile } from 'obsidian';

/**
 * A MarkdownPoint presentation is a folder holding `slides.md` (the writing) and `presentation.mdpoint`
 * (the presentation data), plus the embedded theme under `themes/<key>/`. Navigator reads from these files only
 * what a row shows: the slide count, the theme's name, the slide size and the cover's colors and alignment. It
 * does not validate them as MarkdownPoint does when it opens a presentation, because that takes MarkdownPoint's
 * whole format. So a pair MarkdownPoint refuses for a reason inside its files, such as a slide one file holds and
 * the other lacks, is still listed as a presentation.
 */

/** Which file of a recognized presentation pair a path is. */
export type PresentationFileRole = 'slides' | 'companion';

/** Cover colors resolved from one color scheme of the presentation's theme. */
export interface PresentationCoverColors {
    background: string;
    text: string;
    muted: string;
}

/**
 * How the cover row draws the presentation, taken from the theme's Title layout.
 * `dark` is null when the Title layout names its own scheme, because that scheme applies in both appearances.
 */
export interface PresentationCover {
    align: 'start' | 'center';
    light: PresentationCoverColors;
    dark: PresentationCoverColors | null;
}

export interface PresentationSummary {
    folderPath: string;
    slidesPath: string;
    companionPath: string;
    slideCount: number;
    /** The name the theme's master states, or the theme's key humanized when it states none or isn't read */
    themeName: string;
    /** Slide size in canvas units, or null when the theme's master isn't read or its size isn't a width and a height */
    size: { width: number; height: number } | null;
    /** Null when the theme's master isn't read or its schemes give no colors; the cover then uses Obsidian colors */
    cover: PresentationCover | null;
}

const SLIDES_FILE_NAME = 'slides.md';
// What the name of `slides.md` and of each copy a sync service makes of it begins with
const SLIDES_FILE_STEM = 'slides';
const COMPANION_FILE_NAME = 'presentation.mdpoint';
// The folder beside a presentation's two files that holds its saved versions
const VERSIONS_FOLDER = 'versions';
// A saved version's folder name: its save time in UTC to the second, then four characters
const VERSION_ID_PATTERN = /^\d{4}-\d{2}-\d{2}T\d{2}\.\d{2}\.\d{2}Z-[a-z0-9]{4}$/;
// Format major 1 with any minor, such as "1.0" or "1.10". A later minor only adds what a reader may pass over, while
// another major can change the keys read here, so its files are left as ordinary files.
const FORMAT_VERSION_PATTERN = /^1\.\d+$/;
// The theme's two files a row is drawn from
const MASTER_FILE_NAME = 'master.json';
const TITLE_LAYOUT_FILE_NAME = 'title.json';
// Matches `<presentation folder>/themes/<theme key>/master.json` and `title.json`; group 1 is the presentation folder
// (absent at the vault root)
const THEME_FILE_PATH_PATTERN = /^(?:(.*)\/)?themes\/[^/]+\/(?:master|title)\.json$/i;
// The slide size of a master that states none
const DEFAULT_SLIDE_SIZE = { width: 1920, height: 1080 };
// A hex color as the format writes one: three, four, six or eight digits
const HEX_COLOR_PATTERN = /^#(?:[0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
// A scheme color taken from the theme's brand colors, written as its path in the master: `{brand.colors.<name>}`
const BRAND_COLOR_REFERENCE_PATTERN = /^\{brand\.colors\.([^{}]+)\}$/;
// A letter in any script, or a mark that accents the letter before it, as a name stored decomposed holds one
const WORD_CONTINUES_PATTERN = /^[\p{L}\p{M}]/u;
// Collapses the vault event burst of a save, move or sync into one read per folder
const FOLDER_REFRESH_DELAY_MS = 100;

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function getParentPath(path: string): string {
    const slash = path.lastIndexOf('/');
    return slash < 0 ? '/' : path.slice(0, slash);
}

function getFileName(path: string): string {
    return path.slice(path.lastIndexOf('/') + 1);
}

function joinPath(folderPath: string, name: string): string {
    return folderPath === '/' ? name : `${folderPath}/${name}`;
}

function isPathInFolder(path: string, folderPath: string): boolean {
    return folderPath === '/' || path === folderPath || path.startsWith(`${folderPath}/`);
}

/**
 * Classifies a file name as a candidate member of a presentation pair, which decides the folders to read and
 * whether a folder holds one pair. Candidates include sync conflict copies (`slides 2.md`,
 * `presentation (1).mdpoint`), because MarkdownPoint opens no pair with a copy of either file beside it. A name
 * where a letter follows `slides`, such as `slideshow.md` or `slidesöversikt.md`, is the author's own file and no
 * candidate. AppleDouble files (`._*`) are ignored.
 */
function getPresentationMemberKind(name: string): 'markdown' | 'companion' | null {
    const lower = name.toLowerCase();
    if (!name.startsWith('._') && name.length > 8 && lower.endsWith('.mdpoint')) {
        return 'companion';
    }
    const isSlidesName =
        lower.startsWith(SLIDES_FILE_STEM) && lower.endsWith('.md') && !WORD_CONTINUES_PATTERN.test(lower.slice(SLIDES_FILE_STEM.length));
    return isSlidesName ? 'markdown' : null;
}

/**
 * The folder's pair: its one `slides.md` and its one `presentation.mdpoint`, each named so in any case. Null where
 * either is missing or named otherwise, and where a second candidate of either kind stands beside them.
 */
function findPresentationPair(folder: TFolder): { slides: TFile; companion: TFile } | null {
    const files = folder.children.filter((entry): entry is TFile => entry instanceof TFile);
    const markdown = files.filter(file => getPresentationMemberKind(file.name) === 'markdown');
    const companions = files.filter(file => getPresentationMemberKind(file.name) === 'companion');
    if (markdown.length !== 1 || companions.length !== 1) {
        return null;
    }
    const [slides] = markdown;
    const [companion] = companions;
    return slides.name.toLowerCase() === SLIDES_FILE_NAME && companion.name.toLowerCase() === COMPANION_FILE_NAME
        ? { slides, companion }
        : null;
}

/** Whether a name is one of a pair's two file names in any case. */
function isPairName(name: string): boolean {
    const lower = name.toLowerCase();
    return lower === SLIDES_FILE_NAME || lower === COMPANION_FILE_NAME;
}

/**
 * Whether a folder lies under a presentation's `versions/`, whose pairs MarkdownPoint never opens as presentations of
 * their own: in a folder there named by a save time, or anywhere below it where the folder around `versions/` holds a
 * presentation file, as it does around a copy of a version's folder. `holdsPresentation` says whether the vault's folder
 * at a path holds one. `ignoresCase` says the vault's volume finds a name in another case, so `Versions/` there is the
 * folder MarkdownPoint reads as `versions/`. Mirrors `inSavedVersions` in markdownpoint-obsidian `src/format/recognition.ts`.
 */
export function isInSavedVersions(folderPath: string, holdsPresentation: (folderPath: string) => boolean, ignoresCase: boolean): boolean {
    const folders = folderPath === '/' ? [] : folderPath.split('/');
    return folders.some(
        (name, at) =>
            (name === VERSIONS_FOLDER || (ignoresCase && name.toLowerCase() === VERSIONS_FOLDER)) &&
            (VERSION_ID_PATTERN.test(folders[at + 1] ?? '') || holdsPresentation(folders.slice(0, at).join('/') || '/'))
    );
}

function holdsPresentationFile(app: App, folderPath: string): boolean {
    const folder = app.vault.getAbstractFileByPath(folderPath);
    return (
        folder instanceof TFolder &&
        folder.children.some(child => child instanceof TFile && getPresentationMemberKind(child.name) === 'companion')
    );
}

/** Whether a folder above `folder` holds both of a pair's files, which keeps every presentation inside it from opening. */
function isInsidePresentation(folder: TFolder): boolean {
    for (let at = folder.parent; at; at = at.parent) {
        const names = at.children.filter(child => child instanceof TFile).map(child => child.name.toLowerCase());
        if (names.includes(SLIDES_FILE_NAME) && names.includes(COMPANION_FILE_NAME)) {
            return true;
        }
    }
    return false;
}

/** The text without the byte order mark a file may start with, which the format allows and `JSON.parse` refuses. */
function withoutByteOrderMark(text: string): string {
    return text.charCodeAt(0) === 0xfeff ? text.slice(1) : text;
}

/** The JSON record a file's text holds, or null for text that is no JSON, such as a file half synced, or no record. */
function parseJsonRecord(text: string): Record<string, unknown> | null {
    try {
        const value: unknown = JSON.parse(withoutByteOrderMark(text));
        return isRecord(value) ? value : null;
    } catch {
        return null;
    }
}

/** The type check comes first because a number written without quotes, such as 1.1, would pass the pattern as text. */
function isReadableFormatVersion(value: unknown): boolean {
    return typeof value === 'string' && FORMAT_VERSION_PATTERN.test(value);
}

/** What Navigator reads of a presentation file. */
interface CompanionFacts {
    id: string;
    themeKey: string;
    slideCount: number;
}

/**
 * The id, theme key and slide count a presentation file of format major 1 states, or null for any other text. The
 * slides are counted by their records here, without reading `slides.md` for their markers.
 */
function readCompanionFacts(text: string): CompanionFacts | null {
    const companion = parseJsonRecord(text);
    if (!companion || !isReadableFormatVersion(companion.markdownpoint) || companion.type !== 'presentation') {
        return null;
    }
    const { id, theme, slides } = companion;
    return typeof id === 'string' && typeof theme === 'string' && isRecord(slides)
        ? { id, themeKey: theme, slideCount: Object.keys(slides).length }
        : null;
}

/** The presentation id a `slides.md` of format major 1 states in its frontmatter, or null where it states none. */
function readSlidesId(text: string): string | null {
    const { exists, frontmatter } = getFrontMatterInfo(withoutByteOrderMark(text));
    if (!exists) {
        return null;
    }
    let values: unknown;
    try {
        values = parseYaml(frontmatter);
    } catch {
        return null;
    }
    return isRecord(values) && isReadableFormatVersion(values.markdownpoint) && typeof values.id === 'string' ? values.id : null;
}

/** The name the master states, otherwise the key with separators as spaces and a capital first letter. */
function getPresentationThemeName(themeKey: string, master: Record<string, unknown> | null): string {
    const name = typeof master?.name === 'string' ? master.name.trim() : '';
    if (name) {
        return name;
    }
    const words = themeKey.replace(/[-_]+/g, ' ');
    return words.charAt(0).toUpperCase() + words.slice(1);
}

function getSlideSize(master: Record<string, unknown>): { width: number; height: number } | null {
    const size = master.size;
    if (size === undefined) {
        return { ...DEFAULT_SLIDE_SIZE };
    }
    return isRecord(size) && typeof size.width === 'number' && typeof size.height === 'number'
        ? { width: size.width, height: size.height }
        : null;
}

/** A scheme color as a hex color: its own, or the brand color it names. */
function resolveThemeColor(value: unknown, brandColors: Record<string, unknown>): string | null {
    if (typeof value !== 'string') {
        return null;
    }
    if (HEX_COLOR_PATTERN.test(value)) {
        return value;
    }
    const reference = BRAND_COLOR_REFERENCE_PATTERN.exec(value);
    const brandColor = reference && Object.prototype.hasOwnProperty.call(brandColors, reference[1]) ? brandColors[reference[1]] : undefined;
    return typeof brandColor === 'string' && HEX_COLOR_PATTERN.test(brandColor) ? brandColor : null;
}

function resolveCoverColors(scheme: unknown, brandColors: Record<string, unknown>): PresentationCoverColors | null {
    if (!isRecord(scheme) || !isRecord(scheme.colors)) {
        return null;
    }
    const background = resolveThemeColor(scheme.colors.background, brandColors);
    const text = resolveThemeColor(scheme.colors.text, brandColors);
    if (!background || !text) {
        return null;
    }
    return { background, text, muted: resolveThemeColor(scheme.colors.muted, brandColors) ?? text };
}

/**
 * Resolves the cover from the theme's master and its Title layout, null where the master's schemes give no light
 * colors. The Title layout's scheme applies in both light and dark mode; without one, or with one the master lacks,
 * the cover follows the master's `light` and `dark` schemes. The `align` of the layout's title text decides between
 * a centered and a start-aligned cover.
 */
export function resolvePresentationCover(
    master: Record<string, unknown>,
    titleLayout: Record<string, unknown> | null
): PresentationCover | null {
    if (!isRecord(master.schemes)) {
        return null;
    }
    const schemes = master.schemes;
    const brandColors = isRecord(master.brand) && isRecord(master.brand.colors) ? master.brand.colors : {};
    const layoutScheme =
        typeof titleLayout?.scheme === 'string' && Object.prototype.hasOwnProperty.call(schemes, titleLayout.scheme)
            ? titleLayout.scheme
            : null;
    const light = resolveCoverColors(schemes[layoutScheme ?? 'light'], brandColors);
    if (!light) {
        return null;
    }
    const objects: unknown[] = Array.isArray(titleLayout?.objects) ? titleLayout.objects : [];
    const title = objects.find(object => isRecord(object) && object.id === 'title');
    return {
        align: isRecord(title) && title.align === 'center' ? 'center' : 'start',
        light,
        dark: layoutScheme ? null : resolveCoverColors(schemes.dark, brandColors)
    };
}

/** What a row shows of a presentation's theme. */
interface ThemeFacts {
    themeName: string;
    size: { width: number; height: number } | null;
    cover: PresentationCover | null;
}

/**
 * What a row shows of a theme, from the records its `master.json` and `title.json` hold, each null where the file
 * is missing or holds no record. A master of another format major or another type isn't read: the theme is then
 * named by its key, with no size and no cover.
 */
function getThemeFacts(themeKey: string, master: Record<string, unknown> | null, titleLayout: Record<string, unknown> | null): ThemeFacts {
    const readMaster = master && isReadableFormatVersion(master.markdownpoint) && master.type === 'master' ? master : null;
    return {
        themeName: getPresentationThemeName(themeKey, readMaster),
        size: readMaster ? getSlideSize(readMaster) : null,
        cover: readMaster ? resolvePresentationCover(readMaster, titleLayout) : null
    };
}

/** What a folder's two files say of the presentation they hold: their names as the folder spells them, and their facts. */
interface PairFacts {
    markdown: string;
    json: string;
    themeKey: string;
    slideCount: number;
}

/** What Navigator read of a folder holding a presentation, which its summary is made from. */
type PresentationReading = PairFacts & ThemeFacts;

/** A folder's reading as the database keeps it, null where the folder holds no presentation. */
interface StoredPresentationReading {
    stamp: string;
    reading: PresentationReading | null;
}

/**
 * The version of a stored reading, which a stamp names so a record of another version is read again. Raise it when a
 * reading's shape changes or its files are read another way, because a stored reading is shown as it is for as long
 * as its folder's files stay as they were.
 */
const STORED_READING_VERSION = 2;

/** The database's store of readings, by folder path; a record read back can come from an earlier version. */
export interface PresentationReadingStore {
    getPresentationReadings(): Promise<Map<string, unknown>>;
    setPresentationReading(folderPath: string, reading: unknown): Promise<void>;
}

function getPresentationSummary(folderPath: string, reading: PresentationReading): PresentationSummary {
    return {
        folderPath,
        slidesPath: joinPath(folderPath, reading.markdown),
        companionPath: joinPath(folderPath, reading.json),
        slideCount: reading.slideCount,
        themeName: reading.themeName,
        size: reading.size,
        cover: reading.cover
    };
}

function compareNames(first: unknown[], second: unknown[]): number {
    const [a, b] = [String(first[0]), String(second[0])];
    return a < b ? -1 : a > b ? 1 : 0;
}

/** The folder's entries with each file's time and size, in name order, as the vault lists them. */
function getFolderStamp(folder: TFolder): unknown[] {
    return folder.children
        .map(entry => (entry instanceof TFile ? [entry.name, entry.stat.mtime, entry.stat.size] : [`${entry.name}/`]))
        .sort(compareNames);
}

function getThemeFolder(app: App, folderPath: string, themeKey: string): TFolder | null {
    const folder = app.vault.getAbstractFileByPath(joinPath(folderPath, `themes/${themeKey}`));
    return folder instanceof TFolder ? folder : null;
}

/** The theme's `master.json` and `title.json`, each named so in any case, where the folder holds them. */
function getThemeFiles(folder: TFolder | null): TFile[] {
    return (folder?.children ?? []).filter((entry): entry is TFile => {
        const name = entry.name.toLowerCase();
        return entry instanceof TFile && (name === MASTER_FILE_NAME || name === TITLE_LAYOUT_FILE_NAME);
    });
}

function getThemeStamp(folder: TFolder | null): unknown[] | null {
    return folder
        ? getThemeFiles(folder)
              .map(file => [file.name, file.stat.mtime, file.stat.size])
              .sort(compareNames)
        : null;
}

/**
 * What a folder's reading rests on: the stored reading's version, the folder's entries and the theme's two files,
 * each file by its time and size.
 */
function getStamp(folderStamp: unknown[], themeKey: string | null, themeStamp: unknown[] | null): string {
    return JSON.stringify([STORED_READING_VERSION, folderStamp, themeKey, themeStamp]);
}

function isSameSummary(previous: PresentationSummary | null, next: PresentationSummary | null): boolean {
    return JSON.stringify(previous) === JSON.stringify(next);
}

/**
 * Keeps an in-memory index of the vault's MarkdownPoint presentations.
 *
 * Roles (which paths are `slides.md` and `presentation.mdpoint` of a presentation) are published together with the
 * presentation data. Row rendering, row height estimates and file visibility all read the same role map
 * synchronously, so they always agree: a pair that has not been read yet renders, measures and filters as ordinary files.
 *
 * Each folder's reading is stored in the database with the stamp of the files it was read from, so a folder whose files
 * are as they were when Obsidian last ran is not read again. Folders are read one at a time.
 */
export class PresentationService {
    private readonly app: App;
    // Resolves to the store of readings once the database is ready, or null when it isn't available
    private readonly getStore: () => Promise<PresentationReadingStore | null>;
    private readonly summaries = new Map<string, PresentationSummary>();
    private readonly roles = new Map<string, PresentationFileRole>();
    private readonly summaryListeners = new Map<string, Set<() => void>>();
    private readonly roleListeners = new Set<() => void>();
    private readonly pendingFolders = new Set<string>();
    private readonly vaultEventRefs: EventRef[] = [];
    // Folders found at start whose stored reading has not been checked yet; an event reads the folder instead
    private unrestoredFolders: Set<string> | null = null;
    // The presentation file read last, kept until its time or size changes or an event names it, so a save of slides.md
    // doesn't read and parse it again
    private keptFile: { path: string; mtime: number; size: number; facts: CompanionFacts | null } | null = null;
    private refreshTimer: number | null = null;
    // The reads of each quiet interval's folders, one after another
    private reads: Promise<void> = Promise.resolve();
    // Counts the vault events the service has handled, so a read can tell whether one came while it ran
    private vaultEvents = 0;
    private disposed = false;
    private ignoresCase: Promise<boolean> | null = null;

    constructor(app: App, getStore: () => Promise<PresentationReadingStore | null>) {
        this.app = app;
        this.getStore = getStore;
    }

    /**
     * Registers vault listeners and publishes every presentation folder, from its stored reading when its files are as
     * they were, otherwise by reading it. Call after the workspace layout is ready, because the vault emits a `create`
     * event per file while it loads.
     */
    start(): void {
        const { vault } = this.app;
        this.vaultEventRefs.push(
            vault.on('create', file => this.handleChange(file, file.path, true)),
            vault.on('modify', file => this.handleChange(file, file.path, false)),
            vault.on('delete', file => this.handleChange(file, file.path, true)),
            vault.on('rename', (file, oldPath) => {
                this.handleChange(file, oldPath, true);
                this.handleChange(file, file.path, true);
            })
        );
        this.unrestoredFolders = this.getCompanionFolders();
        void this.restore();
    }

    /** Reads every presentation folder again, as after the database was cleared. */
    readAll(): void {
        this.keptFile = null;
        this.getCompanionFolders().forEach(folderPath => this.queueFolder(folderPath));
    }

    dispose(): void {
        this.disposed = true;
        this.vaultEventRefs.forEach(ref => this.app.vault.offref(ref));
        this.vaultEventRefs.length = 0;
        if (this.refreshTimer !== null) {
            window.clearTimeout(this.refreshTimer);
            this.refreshTimer = null;
        }
        this.pendingFolders.clear();
        this.unrestoredFolders = null;
        this.keptFile = null;
        this.summaries.clear();
        this.roles.clear();
        this.summaryListeners.clear();
        this.roleListeners.clear();
    }

    getRole(path: string): PresentationFileRole | null {
        return this.roles.get(path) ?? null;
    }

    getSummary(folderPath: string): PresentationSummary | null {
        return this.summaries.get(folderPath) ?? null;
    }

    /** Notifies when a folder's summary changes, including when the folder gains or loses its presentation. */
    subscribeToSummary(folderPath: string, listener: () => void): () => void {
        const existing = this.summaryListeners.get(folderPath);
        const listeners = existing ?? new Set<() => void>();
        listeners.add(listener);
        if (!existing) {
            this.summaryListeners.set(folderPath, listeners);
        }
        return () => {
            listeners.delete(listener);
            if (listeners.size === 0) {
                this.summaryListeners.delete(folderPath);
            }
        };
    }

    /** Notifies when files become or stop being presentation files, which changes visibility, row type and height. */
    subscribeToRoles(listener: () => void): () => void {
        this.roleListeners.add(listener);
        return () => {
            this.roleListeners.delete(listener);
        };
    }

    private getCompanionFolders(): Set<string> {
        const folderPaths = new Set<string>();
        for (const file of this.app.vault.getFiles()) {
            if (getPresentationMemberKind(file.name) === 'companion') {
                folderPaths.add(getParentPath(file.path));
            }
        }
        return folderPaths;
    }

    /** Publishes each folder found at start whose stored reading matches its files, and reads the others. */
    private async restore(): Promise<void> {
        let stored = new Map<string, unknown>();
        try {
            stored = (await (await this.getStore())?.getPresentationReadings()) ?? stored;
        } catch (error: unknown) {
            console.error('Failed to load presentation readings:', error);
        }
        const ignoresCase = await this.vaultIgnoresCase();
        const folderPaths = this.unrestoredFolders;
        this.unrestoredFolders = null;
        if (this.disposed || !folderPaths) {
            return;
        }
        for (const folderPath of folderPaths) {
            const summary = this.getRestoredSummary(folderPath, stored.get(folderPath), ignoresCase);
            if (summary === undefined) {
                this.queueFolder(folderPath);
                continue;
            }
            try {
                this.publish(folderPath, summary);
            } catch (error: unknown) {
                // A listener that throws while a folder is published leaves the other folders to be published
                console.error('Failed to publish a presentation folder:', error);
            }
        }
        // A folder that holds no presentation file keeps no reading
        for (const folderPath of stored.keys()) {
            if (!holdsPresentationFile(this.app, folderPath)) {
                this.storeReading(folderPath, null);
            }
        }
    }

    /** The summary a stored reading gives while the folder's files are as they were when it was read; otherwise undefined. */
    private getRestoredSummary(folderPath: string, value: unknown, ignoresCase: boolean): PresentationSummary | null | undefined {
        const folder = this.app.vault.getAbstractFileByPath(folderPath);
        if (!isRecord(value) || typeof value.stamp !== 'string' || !(folder instanceof TFolder) || this.isExcluded(folder, ignoresCase)) {
            return undefined;
        }
        try {
            // A stamp that matches names this version's stored shape, which the reading then has
            const { stamp, reading } = value as unknown as StoredPresentationReading;
            const themeKey = reading?.themeKey ?? null;
            const themeStamp = themeKey === null ? null : getThemeStamp(getThemeFolder(this.app, folderPath, themeKey));
            if (stamp !== getStamp(getFolderStamp(folder), themeKey, themeStamp)) {
                return undefined;
            }
            return reading ? getPresentationSummary(folderPath, reading) : null;
        } catch {
            // A record of another shape is read again
            return undefined;
        }
    }

    /** `placed` is true for an event that adds, removes or moves the file, false for one that changes what it holds. */
    private handleChange(file: TAbstractFile, path: string, placed: boolean): void {
        this.vaultEvents += 1;
        if (file instanceof TFolder) {
            // A renamed or deleted folder moves or removes every presentation inside it, and a folder moved or
            // synced into the vault can bring complete presentations with it
            for (const folderPath of this.summaries.keys()) {
                if (isPathInFolder(folderPath, path)) {
                    this.queueFolder(folderPath);
                }
            }
            const current = this.app.vault.getAbstractFileByPath(path);
            if (current instanceof TFolder) {
                this.queueCompanionFoldersIn(current);
            }
            return;
        }

        if (this.keptFile?.path === path) {
            // A volume that keeps file times coarsely can leave an edited file's time and size as they were
            this.keptFile = null;
        }
        const folderPath = getParentPath(path);
        const name = getFileName(path);
        const kind = getPresentationMemberKind(name);
        if (kind !== null) {
            this.queueFolder(folderPath);
            const folder = placed ? this.app.vault.getAbstractFileByPath(folderPath) : null;
            if (folder instanceof TFolder && isPairName(name)) {
                // A pair's file coming or going decides whether the presentations inside its folder open
                this.queueCompanionFoldersIn(folder);
            } else if (folder instanceof TFolder && kind === 'companion') {
                // A presentation file coming or going decides whether the copies of saved versions beside it open
                for (const child of folder.children) {
                    if (child instanceof TFolder && child.name.toLowerCase() === VERSIONS_FOLDER) {
                        this.queueCompanionFoldersIn(child);
                    }
                }
            }
            return;
        }
        // Edits to the theme's two files change the cover and details of the presentation around them, one still being
        // read among them
        const themeMatch = THEME_FILE_PATH_PATTERN.exec(path);
        const themeOwnerPath = themeMatch ? (themeMatch[1] ?? '/') : null;
        if (themeOwnerPath !== null && holdsPresentationFile(this.app, themeOwnerPath)) {
            this.queueFolder(themeOwnerPath);
        }
    }

    private queueCompanionFoldersIn(folder: TFolder): void {
        for (const child of folder.children) {
            if (child instanceof TFolder) {
                this.queueCompanionFoldersIn(child);
            } else if (child instanceof TFile && getPresentationMemberKind(child.name) === 'companion') {
                this.queueFolder(folder.path);
            }
        }
    }

    private queueFolder(folderPath: string): void {
        this.unrestoredFolders?.delete(folderPath);
        this.pendingFolders.add(folderPath);
        if (this.refreshTimer === null) {
            this.refreshTimer = window.setTimeout(() => {
                this.refreshTimer = null;
                const folderPaths = [...this.pendingFolders];
                this.pendingFolders.clear();
                this.reads = this.reads.then(() => this.readQueued(folderPaths));
            }, FOLDER_REFRESH_DELAY_MS);
        }
    }

    /** Reads one quiet interval's folders one at a time, after the reads of the intervals before it. */
    private async readQueued(folderPaths: readonly string[]): Promise<void> {
        for (const folderPath of folderPaths) {
            if (this.disposed) {
                return;
            }
            try {
                await this.refreshFolder(folderPath);
            } catch (error: unknown) {
                // A listener that throws while a folder is published leaves the other folders to be read
                console.error('Failed to publish a presentation folder:', error);
            }
        }
    }

    /**
     * Whether the vault's volume finds a name in another case, learned once: its config folder's plugins folder spelled
     * in the other case is found, though no folder is spelled so.
     */
    private vaultIgnoresCase(): Promise<boolean> {
        this.ignoresCase ??= (async () => {
            const known = `${this.app.vault.configDir}/plugins`;
            const other = [...known]
                .map(letter => (letter === letter.toLowerCase() ? letter.toUpperCase() : letter.toLowerCase()))
                .join('');
            return other !== known && (await this.app.vault.adapter.exists(other)) && !(await this.app.vault.adapter.exists(other, true));
        })().catch(() => false);
        return this.ignoresCase;
    }

    /** Whether MarkdownPoint never opens a pair in the folder: one in a presentation's saved versions or inside another presentation. */
    private isExcluded(folder: TFolder, ignoresCase: boolean): boolean {
        return isInSavedVersions(folder.path, path => holdsPresentationFile(this.app, path), ignoresCase) || isInsidePresentation(folder);
    }

    private async refreshFolder(folderPath: string): Promise<void> {
        const ignoresCase = await this.vaultIgnoresCase();
        const folder = this.app.vault.getAbstractFileByPath(folderPath);
        if (this.disposed) {
            return;
        }
        // A folder without a presentation file, or one where MarkdownPoint never opens a pair, holds none and is not
        // read; a reading stored for it goes at the next start once it holds no presentation file, unused until then
        if (!(folder instanceof TFolder) || !holdsPresentationFile(this.app, folderPath) || this.isExcluded(folder, ignoresCase)) {
            this.publish(folderPath, null);
            return;
        }
        // Each stamp is taken before its files are read, so a file that changes during the read is read again at the next start
        const folderStamp = getFolderStamp(folder);
        let pair: PairFacts | null;
        try {
            pair = await this.readPair(folder);
        } catch {
            // A file deleted, renamed or not yet downloaded during the read leaves the folder unread until its next
            // event; nothing is stored, so the next start reads it again
            if (!this.disposed) {
                this.publish(folderPath, null);
                this.storeReading(folderPath, null);
            }
            return;
        }
        let reading: PresentationReading | null = null;
        let themeStamp: unknown[] | null = null;
        let complete = true;
        if (pair) {
            const themeFolder = getThemeFolder(this.app, folderPath, pair.themeKey);
            themeStamp = getThemeStamp(themeFolder);
            let theme = getThemeFacts(pair.themeKey, null, null);
            try {
                theme = await this.readTheme(pair.themeKey, themeFolder);
            } catch {
                // A theme file that can't be read now, as one replaced, locked or not yet downloaded, leaves the
                // presentation listed without its theme; nothing is stored, so the file's next event or the next
                // start reads it again
                complete = false;
            }
            reading = { ...pair, ...theme };
        }
        if (this.disposed) {
            return;
        }
        // Stored first, so a listener that throws while it is published leaves the reading stored
        this.storeReading(folderPath, complete ? { stamp: getStamp(folderStamp, reading?.themeKey ?? null, themeStamp), reading } : null);
        this.publish(folderPath, reading ? getPresentationSummary(folderPath, reading) : null);
    }

    /**
     * What the folder's pair says of its presentation, or null where the folder holds no pair, its presentation file
     * isn't one of format major 1, or its `slides.md` states another presentation's id, as a copy of another
     * presentation's file does. A file that can't be read now throws.
     */
    private async readPair(folder: TFolder): Promise<PairFacts | null> {
        const pair = findPresentationPair(folder);
        if (!pair) {
            return null;
        }
        const facts = await this.readCompanion(pair.companion);
        if (!facts || readSlidesId(await this.app.vault.cachedRead(pair.slides)) !== facts.id) {
            return null;
        }
        return { markdown: pair.slides.name, json: pair.companion.name, themeKey: facts.themeKey, slideCount: facts.slideCount };
    }

    private async readCompanion(file: TFile): Promise<CompanionFacts | null> {
        const kept = this.keptFile;
        if (kept && kept.path === file.path && kept.mtime === file.stat.mtime && kept.size === file.stat.size) {
            return kept.facts;
        }
        // The time and size are taken before the read, so a file that changes during it is never taken as read
        const { mtime, size } = file.stat;
        const events = this.vaultEvents;
        const facts = readCompanionFacts(await this.app.vault.cachedRead(file));
        // An event during the read can name the file with its time and size unchanged, so only a quiet read is kept
        if (this.vaultEvents === events) {
            this.keptFile = { path: file.path, mtime, size, facts };
        }
        return facts;
    }

    /** What a row shows of the presentation's theme, from the two files its folder holds; a file that can't be read now throws. */
    private async readTheme(themeKey: string, themeFolder: TFolder | null): Promise<ThemeFacts> {
        const files = getThemeFiles(themeFolder);
        const readRecord = async (name: string) => {
            const file = files.find(candidate => candidate.name.toLowerCase() === name);
            return file ? parseJsonRecord(await this.app.vault.cachedRead(file)) : null;
        };
        const [master, titleLayout] = await Promise.all([readRecord(MASTER_FILE_NAME), readRecord(TITLE_LAYOUT_FILE_NAME)]);
        return getThemeFacts(themeKey, master, titleLayout);
    }

    private storeReading(folderPath: string, stored: StoredPresentationReading | null): void {
        void this.getStore()
            .then(store => store?.setPresentationReading(folderPath, stored))
            .catch((error: unknown) => {
                if (!this.disposed) {
                    console.error('Failed to store a presentation reading:', error);
                }
            });
    }

    private publish(folderPath: string, next: PresentationSummary | null): void {
        const previous = this.summaries.get(folderPath) ?? null;
        if (isSameSummary(previous, next)) {
            return;
        }

        if (next) {
            this.summaries.set(folderPath, next);
        } else {
            this.summaries.delete(folderPath);
        }

        const rolesChanged = previous?.slidesPath !== next?.slidesPath || previous?.companionPath !== next?.companionPath;
        if (rolesChanged) {
            if (previous) {
                this.roles.delete(previous.slidesPath);
                this.roles.delete(previous.companionPath);
            }
            if (next) {
                this.roles.set(next.slidesPath, 'slides');
                this.roles.set(next.companionPath, 'companion');
            }
        }

        this.summaryListeners.get(folderPath)?.forEach(listener => listener());
        if (rolesChanged) {
            this.roleListeners.forEach(listener => listener());
        }
    }
}

// The plugin owns one service; module-level access lets synchronous helpers such as file visibility and row
// height estimation read presentation roles without threading the service through every caller.
let activePresentationService: PresentationService | null = null;

export function setPresentationService(service: PresentationService | null): void {
    activePresentationService = service;
}

export function getPresentationService(): PresentationService | null {
    return activePresentationService;
}

/** Returns the file's role in a presentation, or null for every other file. */
export function getPresentationFileRole(file: TFile): PresentationFileRole | null {
    return activePresentationService?.getRole(file.path) ?? null;
}
