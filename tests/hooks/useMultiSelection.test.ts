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
import type { TFile } from 'obsidian';
import { renderToStaticMarkup } from 'react-dom/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { FileSelectionState } from '../../src/context/SelectionContext';
import { DEFAULT_SETTINGS } from '../../src/settings/defaultSettings';
import type { NotebookNavigatorSettings } from '../../src/settings/types';
import { createTestTFile } from '../utils/createTestTFile';

const mocks = vi.hoisted(() => ({
    settings: null as NotebookNavigatorSettings | null,
    fileSelection: null as FileSelectionState | null,
    activeFile: null as TFile | null,
    openFile: vi.fn(),
    selectionDispatch: vi.fn()
}));

vi.mock('../../src/context/SelectionContext', () => ({
    useFileSelection: () => mocks.fileSelection,
    useSelectionDispatch: () => mocks.selectionDispatch
}));

vi.mock('../../src/context/ServicesContext', () => ({
    useServices: () => ({ app: { workspace: { getActiveFile: () => mocks.activeFile } } })
}));

vi.mock('../../src/context/SettingsContext', () => ({
    useSettingsState: () => mocks.settings
}));

vi.mock('../../src/hooks/useFileOpener', () => ({
    useFileOpener: () => mocks.openFile
}));

import { useMultiSelection } from '../../src/hooks/useMultiSelection';

type MultiSelection = ReturnType<typeof useMultiSelection>;

const fileA = createTestTFile('a.md');
const fileB = createTestTFile('b.md');
const fileC = createTestTFile('c.md');
const files = [fileA, fileB, fileC];

function renderMultiSelection(options: {
    openFilesOnMultiSelect: boolean;
    selected: TFile[];
    cursor: TFile;
    activeFile?: TFile;
}): MultiSelection {
    mocks.settings = { ...DEFAULT_SETTINGS, openFilesOnMultiSelect: options.openFilesOnMultiSelect };
    mocks.fileSelection = {
        selectedFiles: new Set(options.selected.map(file => file.path)),
        selectedFile: options.cursor,
        anchorIndex: null,
        lastMovementDirection: null
    };
    mocks.activeFile = options.activeFile ?? null;

    const captured: { result?: MultiSelection } = {};
    function Harness() {
        captured.result = useMultiSelection();
        return null;
    }
    renderToStaticMarkup(React.createElement(Harness));

    if (!captured.result) {
        throw new Error('Expected hook result');
    }
    return captured.result;
}

describe('useMultiSelection', () => {
    beforeEach(() => {
        mocks.openFile.mockClear();
        mocks.selectionDispatch.mockClear();
    });

    describe('with Open files when multi-selecting enabled', () => {
        it('opens a file that a modifier click adds to the selection', () => {
            const { handleMultiSelectClick } = renderMultiSelection({ openFilesOnMultiSelect: true, selected: [fileA], cursor: fileA });

            handleMultiSelectClick(fileB, 1, files);

            expect(mocks.selectionDispatch).toHaveBeenCalledWith({
                type: 'APPLY_FILE_SELECTION',
                selectedFiles: new Set(['a.md', 'b.md']),
                selectedFile: fileB,
                anchorIndex: 1
            });
            expect(mocks.openFile).toHaveBeenCalledWith(fileB);
        });

        it('opens the cursor file when a modifier click deselects the file open in the editor', () => {
            const { handleMultiSelectClick } = renderMultiSelection({
                openFilesOnMultiSelect: true,
                selected: [fileA, fileB],
                cursor: fileB,
                activeFile: fileA
            });

            handleMultiSelectClick(fileA, 0, files);

            expect(mocks.openFile).toHaveBeenCalledWith(fileB);
        });

        it('opens the file a Shift click extends the selection to', () => {
            const { handleRangeSelectClick } = renderMultiSelection({ openFilesOnMultiSelect: true, selected: [fileA], cursor: fileA });

            handleRangeSelectClick(fileC, 2, files);

            expect(mocks.openFile).toHaveBeenCalledWith(fileC);
        });

        it('opens the file Shift+Arrow moves the cursor to', () => {
            const openFile = vi.fn();
            const { handleShiftArrowSelection } = renderMultiSelection({ openFilesOnMultiSelect: true, selected: [fileA], cursor: fileA });

            expect(handleShiftArrowSelection('down', 0, files, { openFile })).toBe(1);

            expect(openFile).toHaveBeenCalledWith(fileB);
        });
    });

    describe('with Open files when multi-selecting disabled', () => {
        it('selects a modifier-clicked file without opening it', () => {
            const { handleMultiSelectClick } = renderMultiSelection({ openFilesOnMultiSelect: false, selected: [fileA], cursor: fileA });

            handleMultiSelectClick(fileB, 1, files);

            expect(mocks.selectionDispatch).toHaveBeenCalledWith({
                type: 'APPLY_FILE_SELECTION',
                selectedFiles: new Set(['a.md', 'b.md']),
                selectedFile: fileB,
                anchorIndex: 1
            });
            expect(mocks.openFile).not.toHaveBeenCalled();
        });

        it('moves the cursor without opening a file when a modifier click deselects the cursor file', () => {
            const { handleMultiSelectClick } = renderMultiSelection({
                openFilesOnMultiSelect: false,
                selected: [fileA, fileB],
                cursor: fileB,
                activeFile: fileB
            });

            handleMultiSelectClick(fileB, 1, files);

            expect(mocks.selectionDispatch).toHaveBeenCalledWith({ type: 'TOGGLE_FILE_SELECTION', file: fileB });
            expect(mocks.selectionDispatch).toHaveBeenCalledWith({ type: 'UPDATE_CURRENT_FILE', file: fileA });
            expect(mocks.openFile).not.toHaveBeenCalled();
        });

        it('keeps the editor on a file that a modifier click deselects', () => {
            const { handleMultiSelectClick } = renderMultiSelection({
                openFilesOnMultiSelect: false,
                selected: [fileA, fileB],
                cursor: fileB,
                activeFile: fileA
            });

            handleMultiSelectClick(fileA, 0, files);

            expect(mocks.selectionDispatch).toHaveBeenCalledWith({ type: 'TOGGLE_FILE_SELECTION', file: fileA });
            expect(mocks.openFile).not.toHaveBeenCalled();
        });

        it('extends the selection with a Shift click without opening the clicked file', () => {
            const { handleRangeSelectClick } = renderMultiSelection({ openFilesOnMultiSelect: false, selected: [fileA], cursor: fileA });

            handleRangeSelectClick(fileC, 2, files);

            expect(mocks.selectionDispatch).toHaveBeenCalledWith({
                type: 'APPLY_FILE_SELECTION',
                selectedFiles: new Set(['a.md', 'b.md', 'c.md']),
                selectedFile: fileC,
                lastMovementDirection: null
            });
            expect(mocks.openFile).not.toHaveBeenCalled();
        });

        it('extends the selection with Shift+Arrow without opening the cursor file', () => {
            const openFile = vi.fn();
            const { handleShiftArrowSelection } = renderMultiSelection({ openFilesOnMultiSelect: false, selected: [fileA], cursor: fileA });

            expect(handleShiftArrowSelection('down', 0, files, { openFile })).toBe(1);

            expect(mocks.selectionDispatch).toHaveBeenCalledWith({
                type: 'APPLY_FILE_SELECTION',
                selectedFiles: new Set(['a.md', 'b.md']),
                selectedFile: fileB,
                lastMovementDirection: 'down'
            });
            expect(openFile).not.toHaveBeenCalled();
            expect(mocks.openFile).not.toHaveBeenCalled();
        });
    });
});
