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

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { FileView, MarkdownView, type App, type TFile, type WorkspaceLeaf } from 'obsidian';
import { createTestTFile } from '../utils/createTestTFile';

const mocks = vi.hoisted(() => ({
    services: null as { app: unknown; commandQueue: unknown } | null
}));

vi.mock('../../src/context/ServicesContext', () => ({
    useServices: () => mocks.services
}));

import { findOpenMainLeafForFile, openFileInResolvedLeaf, resolveFileOpenLeaf, useFileOpener } from '../../src/hooks/useFileOpener';
import type { SearchResultMeta } from '../../src/types/search';
import { hasPendingTemplateCursor, schedulePendingTemplateCursor } from '../../src/utils/templateCursor';
import { openFileInContext } from '../../src/utils/openFileInContext';

function createFileView(file: TFile): FileView {
    return Object.setPrototypeOf({ file }, FileView.prototype) as FileView;
}

function createFileLeaf(file: TFile, split: object) {
    const openFile = vi.fn().mockResolvedValue(undefined);
    const leaf = {
        parent: { parent: split },
        view: createFileView(file),
        openFile,
        getViewState: () => ({ state: { file: file.path } })
    } as unknown as WorkspaceLeaf;

    return { leaf, openFile };
}

function createEmptyLeaf(split: object) {
    const openFile = vi.fn().mockResolvedValue(undefined);
    const leaf = {
        parent: { parent: split },
        view: {},
        openFile,
        getViewState: () => ({ state: {} })
    } as unknown as WorkspaceLeaf;

    return { leaf, openFile };
}

function createMarkdownView(file: TFile, text: string): MarkdownView {
    return Object.setPrototypeOf({ file, getViewData: () => text }, MarkdownView.prototype) as MarkdownView;
}

/**
 * Builds a leaf that shows `shownFile` and switches to a Markdown view holding `text` when a file is opened in it.
 */
function createMarkdownLeaf(shownFile: TFile, text: string, split: object) {
    const setEphemeralState = vi.fn();
    const leaf = {
        parent: { parent: split },
        view: createMarkdownView(shownFile, text),
        setEphemeralState,
        getViewState: () => ({ type: 'markdown', state: { file: shownFile.path } })
    } as unknown as WorkspaceLeaf;
    const openFile = vi.fn((file: TFile) => {
        (leaf as { view: unknown }).view = createMarkdownView(file, text);
        return Promise.resolve();
    });
    (leaf as { openFile: unknown }).openFile = openFile;

    return { leaf, openFile, setEphemeralState };
}

function createSearchMeta(matchTexts: string[], terms: string[] = []): SearchResultMeta {
    return {
        score: 1,
        terms,
        matches: matchTexts.map(text => ({ text, offset: 0, length: text.length }))
    };
}

interface TestWorkspaceSplits {
    rootSplit: object;
    rightSplit: object;
}

function createApp(leaves: WorkspaceLeaf[], fallbackLeaf: WorkspaceLeaf, splits: TestWorkspaceSplits) {
    const getLeaf = vi.fn(() => fallbackLeaf);
    const revealLeaf = vi.fn().mockResolvedValue(undefined);
    const setActiveLeaf = vi.fn();

    const app = {
        workspace: {
            rootSplit: splits.rootSplit,
            rightSplit: splits.rightSplit,
            getLeavesOfType: vi.fn(() => leaves),
            getLeaf,
            revealLeaf,
            setActiveLeaf
        }
    } as unknown as App;

    return { app, getLeaf, revealLeaf, setActiveLeaf };
}

/**
 * Builds a leaf whose `openFile` stays pending until `finishOpen` is called. The active editor switches to the new
 * file as soon as the open starts, while loading the document resets the cursor when the open completes, so a cursor
 * placed before `finishOpen` is lost.
 */
function createPendingCursorOpen(name: string) {
    const file = createTestTFile(`Daily/cursor-${name}.md`);
    const previousFile = createTestTFile('Daily/previous.md');
    const splits = { rootSplit: {}, rightSplit: {} };
    const { leaf, openFile } = createFileLeaf(previousFile, splits.rootSplit);
    const { app } = createApp([], leaf, splits);
    let cursor = { line: 0, ch: 0 };
    const editor = {
        setCursor: vi.fn((position: { line: number; ch: number }) => {
            cursor = position;
        }),
        focus: vi.fn()
    };
    const activeEditor = { file: previousFile, editor };
    app.workspace.activeEditor = activeEditor as unknown as App['workspace']['activeEditor'];
    let finishOpen = () => {
        throw new Error('File open has not started');
    };
    openFile.mockImplementation(
        () =>
            new Promise<void>(resolve => {
                activeEditor.file = file;
                finishOpen = () => {
                    cursor = { line: 0, ch: 0 };
                    resolve();
                };
            })
    );
    schedulePendingTemplateCursor(file.path, { line: 7, ch: 2 });

    return { app, leaf, file, openFile, editor, finishOpen: () => finishOpen(), getCursor: () => cursor };
}

describe('useFileOpener helpers', () => {
    it('finds an existing main workspace leaf displaying the target file', () => {
        const file = createTestTFile('README.md');
        const splits = { rootSplit: {}, rightSplit: {} };
        const fallbackLeaf = createEmptyLeaf(splits.rootSplit).leaf;
        const rightLeaf = createFileLeaf(file, splits.rightSplit).leaf;
        const mainLeaf = createFileLeaf(file, splits.rootSplit).leaf;
        const { app } = createApp([rightLeaf, mainLeaf], fallbackLeaf, splits);

        expect(findOpenMainLeafForFile(app, file)).toBe(mainLeaf);
    });

    it('falls back to the current workspace leaf when only a right sidebar leaf displays the file', () => {
        const file = createTestTFile('README.md');
        const splits = { rootSplit: {}, rightSplit: {} };
        const fallbackLeaf = createEmptyLeaf(splits.rootSplit).leaf;
        const rightLeaf = createFileLeaf(file, splits.rightSplit).leaf;
        const { app, getLeaf } = createApp([rightLeaf], fallbackLeaf, splits);

        expect(resolveFileOpenLeaf(app, file, null)).toBe(fallbackLeaf);
        expect(getLeaf).toHaveBeenCalledWith(false);
    });

    it('reveals and activates an existing matching leaf instead of reopening the file', async () => {
        const file = createTestTFile('README.md');
        const splits = { rootSplit: {}, rightSplit: {} };
        const { leaf: matchingLeaf, openFile } = createFileLeaf(file, splits.rootSplit);
        const { app, revealLeaf, setActiveLeaf } = createApp([], matchingLeaf, splits);

        await openFileInResolvedLeaf(app, matchingLeaf, file, false);

        expect(revealLeaf).toHaveBeenCalledWith(matchingLeaf);
        expect(setActiveLeaf).toHaveBeenCalledWith(matchingLeaf, { focus: false });
        expect(openFile).not.toHaveBeenCalled();
    });

    it('opens the target leaf when it is not already displaying the file', async () => {
        const file = createTestTFile('README.md');
        const otherFile = createTestTFile('notes/other.md');
        const splits = { rootSplit: {}, rightSplit: {} };
        const { leaf: targetLeaf, openFile } = createFileLeaf(otherFile, splits.rootSplit);
        const { app, revealLeaf, setActiveLeaf } = createApp([], targetLeaf, splits);

        await openFileInResolvedLeaf(app, targetLeaf, file, false);

        expect(openFile).toHaveBeenCalledWith(file, { active: false });
        expect(revealLeaf).not.toHaveBeenCalled();
        expect(setActiveLeaf).not.toHaveBeenCalled();
    });

    it('waits for the note to finish opening in the current leaf before placing its cursor', async () => {
        const { app, leaf, file, openFile, editor, finishOpen, getCursor } = createPendingCursorOpen('current');

        const opening = openFileInResolvedLeaf(app, leaf, file, true);

        expect(openFile).toHaveBeenCalledOnce();
        expect(editor.setCursor).not.toHaveBeenCalled();
        expect(hasPendingTemplateCursor(file.path)).toBe(true);
        finishOpen();
        await opening;

        expect(getCursor()).toEqual({ line: 7, ch: 2 });
        expect(editor.focus).toHaveBeenCalledOnce();
        expect(hasPendingTemplateCursor(file.path)).toBe(false);
    });
});

describe('opening a note from a search result', () => {
    const noteText = '---\ntags: garden\n---\nIntro\n\nThe garden in spring';
    const bodyMatch: [number, number] = [noteText.lastIndexOf('garden'), noteText.lastIndexOf('garden') + 'garden'.length];

    it('shows the first match in the body after the note has opened', async () => {
        const file = createTestTFile('notes/garden.md');
        const splits = { rootSplit: {}, rightSplit: {} };
        const { leaf, openFile, setEphemeralState } = createMarkdownLeaf(createTestTFile('notes/other.md'), noteText, splits.rootSplit);
        const { app } = createApp([], leaf, splits);

        await openFileInResolvedLeaf(app, leaf, file, false, createSearchMeta(['garden']));

        expect(openFile).toHaveBeenCalledWith(file, { active: false });
        expect(setEphemeralState).toHaveBeenCalledExactlyOnceWith({ match: { content: noteText, matches: [bodyMatch] } });
        expect(openFile.mock.invocationCallOrder[0]).toBeLessThan(setEphemeralState.mock.invocationCallOrder[0]);
    });

    it('shows the match in a note that is already open instead of reopening it', async () => {
        const file = createTestTFile('notes/garden.md');
        const splits = { rootSplit: {}, rightSplit: {} };
        const { leaf, openFile, setEphemeralState } = createMarkdownLeaf(file, noteText, splits.rootSplit);
        const { app, revealLeaf } = createApp([], leaf, splits);

        await openFileInResolvedLeaf(app, leaf, file, false, createSearchMeta([], ['garden']));

        expect(revealLeaf).toHaveBeenCalledWith(leaf);
        expect(openFile).not.toHaveBeenCalled();
        expect(setEphemeralState).toHaveBeenCalledExactlyOnceWith({ match: { content: noteText, matches: [bodyMatch] } });
    });

    it('applies an empty match list when no word occurs in the body, which clears an earlier highlight', async () => {
        const file = createTestTFile('notes/garden.md');
        const splits = { rootSplit: {}, rightSplit: {} };
        const { leaf, setEphemeralState } = createMarkdownLeaf(file, noteText, splits.rootSplit);
        const { app } = createApp([], leaf, splits);

        await openFileInResolvedLeaf(app, leaf, file, false, createSearchMeta(['kitchen']));

        expect(setEphemeralState).toHaveBeenCalledExactlyOnceWith({ match: { content: noteText, matches: [] } });
    });

    it('leaves the view state alone when the note is not opened from a search result', async () => {
        const file = createTestTFile('notes/garden.md');
        const splits = { rootSplit: {}, rightSplit: {} };
        const { leaf, setEphemeralState } = createMarkdownLeaf(createTestTFile('notes/other.md'), noteText, splits.rootSplit);
        const { app } = createApp([], leaf, splits);

        await openFileInResolvedLeaf(app, leaf, file, false);

        expect(setEphemeralState).not.toHaveBeenCalled();
    });

    it('leaves a view that is not a Markdown view alone', async () => {
        const file = createTestTFile('files/scan.pdf');
        const splits = { rootSplit: {}, rightSplit: {} };
        const { leaf } = createFileLeaf(file, splits.rootSplit);
        const setEphemeralState = vi.fn();
        (leaf as { setEphemeralState: unknown }).setEphemeralState = setEphemeralState;
        const { app } = createApp([], leaf, splits);

        await openFileInResolvedLeaf(app, leaf, file, false, createSearchMeta(['scan']));

        expect(setEphemeralState).not.toHaveBeenCalled();
    });

    it('leaves the note in the leaf alone when the opened file goes to another app instead', async () => {
        const file = createTestTFile('files/garden.docx');
        const splits = { rootSplit: {}, rightSplit: {} };
        const { leaf, openFile, setEphemeralState } = createMarkdownLeaf(createTestTFile('notes/other.md'), noteText, splits.rootSplit);
        // Obsidian opens a file without a registered view in its default app and keeps the leaf's view.
        openFile.mockImplementation(() => Promise.resolve());
        const { app } = createApp([], leaf, splits);

        await openFileInResolvedLeaf(app, leaf, file, false, createSearchMeta(['garden']));

        expect(openFile).toHaveBeenCalledWith(file, { active: false });
        expect(setEphemeralState).not.toHaveBeenCalled();
    });

    it('places the cursor of a note created from a template after showing the match', async () => {
        const { app, leaf, file, editor, finishOpen, getCursor } = createPendingCursorOpen('search');
        const setEphemeralState = vi.fn();
        (leaf as { setEphemeralState: unknown }).setEphemeralState = setEphemeralState;

        const opening = openFileInResolvedLeaf(app, leaf, file, true, createSearchMeta(['garden']));
        (leaf as { view: unknown }).view = createMarkdownView(file, noteText);
        finishOpen();
        await opening;

        expect(setEphemeralState.mock.invocationCallOrder[0]).toBeLessThan(editor.setCursor.mock.invocationCallOrder[0]);
        expect(getCursor()).toEqual({ line: 7, ch: 2 });
    });

    it('uses the search result shown when the open was requested, not the one shown when the queued open runs', async () => {
        const file = createTestTFile('notes/garden.md');
        const splits = { rootSplit: {}, rightSplit: {} };
        const { leaf, setEphemeralState } = createMarkdownLeaf(createTestTFile('notes/other.md'), noteText, splits.rootSplit);
        const { app } = createApp([], leaf, splits);
        const queuedOpens: (() => Promise<void>)[] = [];
        mocks.services = {
            app,
            commandQueue: {
                executeOpenActiveFile: (
                    _file: TFile,
                    openFile: (targetLeaf: WorkspaceLeaf | null) => Promise<void>,
                    options: { getLeaf: () => WorkspaceLeaf | null }
                ) => {
                    queuedOpens.push(() => openFile(options.getLeaf()));
                    return Promise.resolve({ success: true });
                }
            }
        };
        const searchMeta = new Map([[file.path, createSearchMeta(['garden'])]]);
        let openFile: ReturnType<typeof useFileOpener> | null = null;
        const Probe = () => {
            openFile = useFileOpener(searchMeta);
            return null;
        };
        renderToStaticMarkup(React.createElement(Probe));

        openFile?.(file);
        searchMeta.set(file.path, createSearchMeta(['intro']));
        await Promise.all(queuedOpens.map(run => run()));

        expect(setEphemeralState).toHaveBeenCalledExactlyOnceWith({ match: { content: noteText, matches: [bodyMatch] } });
    });
});

describe('openFileInContext', () => {
    it('waits for the note to finish opening in a new tab before placing its cursor', async () => {
        const { app, file, openFile, editor, finishOpen, getCursor } = createPendingCursorOpen('tab');

        const opening = openFileInContext({ app, commandQueue: null, file, context: 'tab' });

        expect(openFile).toHaveBeenCalledOnce();
        expect(editor.setCursor).not.toHaveBeenCalled();
        expect(hasPendingTemplateCursor(file.path)).toBe(true);
        finishOpen();
        await opening;

        expect(getCursor()).toEqual({ line: 7, ch: 2 });
        expect(editor.focus).toHaveBeenCalledOnce();
        expect(hasPendingTemplateCursor(file.path)).toBe(false);
    });
});
