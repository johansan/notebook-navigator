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
import { App, TFolder } from 'obsidian';
import { describe, expect, it, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { DEFAULT_SETTINGS } from '../../src/settings/defaultSettings';
import { ItemType } from '../../src/types';
import type { IPropertyTreeProvider } from '../../src/interfaces/IPropertyTreeProvider';
import type { PropertyTreeNode } from '../../src/types/storage';
import type { SelectionState } from '../../src/context/SelectionContext';
import {
    useNavigationPaneTreeInteractions,
    type NavigationPaneTreeInteractionsResult
} from '../../src/hooks/navigationPane/useNavigationPaneTreeInteractions';
import { buildPropertyKeyNodeId, buildPropertyValueNodeId } from '../../src/utils/propertyTree';
import { createTestTFile } from '../utils/createTestTFile';

function createPropertyValueNode(key: string, valuePath: string, name: string, notes: string[]): PropertyTreeNode {
    return {
        id: buildPropertyValueNodeId(key, valuePath),
        kind: 'value',
        key,
        valuePath,
        name,
        displayPath: name,
        children: new Map(),
        notesWithValue: new Set(notes)
    };
}

function createPropertyKeyNode(key: string, name: string, notes: string[], values: PropertyTreeNode[] = []): PropertyTreeNode {
    const node: PropertyTreeNode = {
        id: buildPropertyKeyNodeId(key),
        kind: 'key',
        key,
        valuePath: null,
        name,
        displayPath: name,
        children: new Map(),
        notesWithValue: new Set(notes)
    };

    values.forEach(valueNode => {
        node.children.set(valueNode.id, valueNode);
    });

    return node;
}

function createSelectionState(): SelectionState {
    return {
        selectionType: ItemType.FOLDER,
        selectedFolder: null,
        selectedTag: null,
        selectedProperty: null,
        selectedFiles: new Set(),
        anchorIndex: null,
        lastMovementDirection: null,
        isRevealOperation: false,
        isFolderChangeWithAutoSelect: false,
        isKeyboardNavigation: false,
        isFolderNavigation: false,
        selectedFile: null,
        revealSource: null,
        navigationHistory: [],
        navigationHistoryIndex: -1
    };
}

interface TestVaultMethods {
    registerFile(file: ReturnType<typeof createTestTFile>): void;
    registerFolder(folder: TFolder): void;
}

function getTestVault(app: App): App['vault'] & TestVaultMethods {
    return app.vault as App['vault'] & TestVaultMethods;
}

function createTestFolder(app: App, path: string): TFolder {
    const folder = new TFolder(path) as TFolder & {
        children: ReturnType<typeof createTestTFile>[];
        name: string;
        parent: TFolder | null;
        vault: App['vault'];
    };
    folder.children = [];
    folder.name = path.split('/').pop() ?? path;
    folder.parent = null;
    folder.vault = app.vault;
    getTestVault(app).registerFolder(folder);
    return folder;
}

function addFolderNote(app: App, folder: TFolder, path: string): void {
    const file = createTestTFile(path) as ReturnType<typeof createTestTFile> & { parent: TFolder; vault: App['vault'] };
    file.parent = folder;
    file.vault = app.vault;
    (folder as TFolder & { children: ReturnType<typeof createTestTFile>[] }).children.push(file);
    getTestVault(app).registerFile(file);
}

function addChildFolder(app: App, folder: TFolder, path: string): TFolder {
    const childFolder = createTestFolder(app, path) as TFolder & { parent: TFolder };
    childFolder.parent = folder;
    folder.children.push(childFolder);
    return childFolder;
}

describe('useNavigationPaneTreeInteractions', () => {
    it('uses the property tree provider cache for global descendant expansion', () => {
        const childNode = createPropertyValueNode('status', 'open', 'Open', ['notes/a.md']);
        const keyNode = createPropertyKeyNode('status', 'Status', ['notes/a.md'], []);
        const propertyTree = new Map<string, PropertyTreeNode>([[keyNode.key, keyNode]]);
        const collectDescendantNodeIds = vi.fn(() => new Set([childNode.id]));
        const expansionDispatch = vi.fn();

        const propertyTreeProvider: IPropertyTreeProvider = {
            hasNodes: () => true,
            addTreeUpdateListener: () => () => {},
            findNode: nodeId => (nodeId === keyNode.id ? keyNode : null),
            getKeyNode: normalizedKey => (normalizedKey === keyNode.key ? keyNode : null),
            resolveSelectionNodeId: nodeId => nodeId,
            collectDescendantNodeIds,
            collectFilePaths: () => new Set(),
            collectFilesForKeys: () => new Set()
        };

        let captured: NavigationPaneTreeInteractionsResult | null = null;

        function Harness() {
            captured = useNavigationPaneTreeInteractions({
                app: new App(),
                commandQueue: null,
                settings: DEFAULT_SETTINGS,
                isExcludedFolderPath: () => false,
                showHiddenItems: false,
                uiState: { singlePane: false },
                expansionState: {
                    expandedFolders: new Set(),
                    expandedTags: new Set(),
                    expandedProperties: new Set(),
                    expandedVirtualFolders: new Set()
                },
                expansionDispatch,
                selectionState: createSelectionState(),
                selectionDispatch: vi.fn(),
                uiDispatch: vi.fn(),
                propertyTreeService: propertyTreeProvider,
                tagTree: new Map(),
                propertyTree,
                tagsVirtualFolderHasChildren: false,
                setShortcutsExpanded: vi.fn(),
                setRecentNotesExpanded: vi.fn(),
                clearActiveShortcut: vi.fn(),
                openFolderNoteInRightSidebar: vi.fn(),
                onModifySearchWithTag: vi.fn(),
                onModifySearchWithProperty: vi.fn()
            });
            return null;
        }

        renderToStaticMarkup(React.createElement(Harness));

        expect(captured).not.toBeNull();
        if (!captured) {
            throw new Error('Expected hook result');
        }
        const result = captured as NavigationPaneTreeInteractionsResult;

        result.handlePropertyToggleAllSiblings(keyNode);

        expect(collectDescendantNodeIds).toHaveBeenCalledWith(keyNode.id);
        expect(expansionDispatch).toHaveBeenCalledWith({
            type: 'TOGGLE_DESCENDANT_PROPERTIES',
            descendantNodeIds: [childNode.id],
            expand: true
        });
    });

    it('expands a folder when its folder note link is selected', () => {
        const app = new App();
        const folder = createTestFolder(app, 'Projects');
        addFolderNote(app, folder, 'Projects/index.md');
        const folderNote = app.vault.getFileByPath('Projects/index.md');
        if (!folderNote) {
            throw new Error('Expected folder note');
        }
        addChildFolder(app, folder, 'Projects/Child');
        const expansionDispatch = vi.fn();
        const selectionDispatch = vi.fn();
        const openFolderNoteInRightSidebar = vi.fn();
        let captured: NavigationPaneTreeInteractionsResult | null = null;

        function Harness() {
            captured = useNavigationPaneTreeInteractions({
                app,
                commandQueue: null,
                settings: {
                    ...DEFAULT_SETTINGS,
                    autoExpandNavItems: true,
                    enableFolderNotes: true,
                    folderNoteNamePattern: 'index',
                    folderNoteOpenLocation: 'right-sidebar',
                    showNearestFolderNoteInSidebar: false
                },
                isExcludedFolderPath: () => false,
                showHiddenItems: false,
                uiState: { singlePane: false },
                expansionState: {
                    expandedFolders: new Set(),
                    expandedTags: new Set(),
                    expandedProperties: new Set(),
                    expandedVirtualFolders: new Set()
                },
                expansionDispatch,
                selectionState: createSelectionState(),
                selectionDispatch,
                uiDispatch: vi.fn(),
                propertyTreeService: null,
                tagTree: new Map(),
                propertyTree: new Map(),
                tagsVirtualFolderHasChildren: false,
                setShortcutsExpanded: vi.fn(),
                setRecentNotesExpanded: vi.fn(),
                clearActiveShortcut: vi.fn(),
                openFolderNoteInRightSidebar,
                onModifySearchWithTag: vi.fn(),
                onModifySearchWithProperty: vi.fn()
            });
            return null;
        }

        renderToStaticMarkup(React.createElement(Harness));

        expect(captured).not.toBeNull();
        if (!captured) {
            throw new Error('Expected hook result');
        }
        const result = captured as NavigationPaneTreeInteractionsResult;

        result.handleFolderNameClick(folder);

        expect(expansionDispatch).toHaveBeenCalledWith({
            type: 'TOGGLE_FOLDER_EXPANDED',
            folderPath: folder.path
        });
        expect(openFolderNoteInRightSidebar).toHaveBeenCalledTimes(1);
        expect(selectionDispatch).toHaveBeenCalledWith({
            type: 'REVEAL_FILE',
            file: folderNote,
            isManualReveal: true
        });
    });

    it.each([
        { showHiddenItems: false, expectsExpansion: false, activatedPane: 'files' },
        { showHiddenItems: true, expectsExpansion: true, activatedPane: 'navigation' }
    ])(
        'expands on selection in single-pane mode only when hidden subfolders are shown (show hidden items: $showHiddenItems)',
        ({ showHiddenItems, expectsExpansion, activatedPane }) => {
            const app = new App();
            const folder = createTestFolder(app, 'Documents');
            addChildFolder(app, folder, 'Documents/_attachments');
            const expansionDispatch = vi.fn();
            const uiDispatch = vi.fn();
            let captured: NavigationPaneTreeInteractionsResult | null = null;

            function Harness() {
                captured = useNavigationPaneTreeInteractions({
                    app,
                    commandQueue: null,
                    settings: {
                        ...DEFAULT_SETTINGS,
                        autoExpandNavItems: true
                    },
                    isExcludedFolderPath: folderPath => folderPath === 'Documents/_attachments',
                    showHiddenItems,
                    uiState: { singlePane: true },
                    expansionState: {
                        expandedFolders: new Set(),
                        expandedTags: new Set(),
                        expandedProperties: new Set(),
                        expandedVirtualFolders: new Set()
                    },
                    expansionDispatch,
                    selectionState: createSelectionState(),
                    selectionDispatch: vi.fn(),
                    uiDispatch,
                    propertyTreeService: null,
                    tagTree: new Map(),
                    propertyTree: new Map(),
                    tagsVirtualFolderHasChildren: false,
                    setShortcutsExpanded: vi.fn(),
                    setRecentNotesExpanded: vi.fn(),
                    clearActiveShortcut: vi.fn(),
                    openFolderNoteInRightSidebar: vi.fn(),
                    onModifySearchWithTag: vi.fn(),
                    onModifySearchWithProperty: vi.fn()
                });
                return null;
            }

            renderToStaticMarkup(React.createElement(Harness));

            expect(captured).not.toBeNull();
            if (!captured) {
                throw new Error('Expected hook result');
            }
            const result = captured as NavigationPaneTreeInteractionsResult;

            result.handleFolderClick(folder);

            if (expectsExpansion) {
                expect(expansionDispatch).toHaveBeenCalledWith({
                    type: 'TOGGLE_FOLDER_EXPANDED',
                    folderPath: folder.path
                });
            } else {
                expect(expansionDispatch).not.toHaveBeenCalled();
            }
            expect(uiDispatch).toHaveBeenCalledTimes(1);
            expect(uiDispatch).toHaveBeenCalledWith({ type: 'ACTIVATE_PANE', target: activatedPane });
        }
    );

    it('opens a folder note link without expanding when every subfolder is hidden', () => {
        const app = new App();
        const folder = createTestFolder(app, 'Documents');
        addFolderNote(app, folder, 'Documents/index.md');
        const folderNote = app.vault.getFileByPath('Documents/index.md');
        if (!folderNote) {
            throw new Error('Expected folder note');
        }
        addChildFolder(app, folder, 'Documents/_attachments');
        const expansionDispatch = vi.fn();
        const selectionDispatch = vi.fn();
        const openFolderNoteInRightSidebar = vi.fn();
        let captured: NavigationPaneTreeInteractionsResult | null = null;

        function Harness() {
            captured = useNavigationPaneTreeInteractions({
                app,
                commandQueue: null,
                settings: {
                    ...DEFAULT_SETTINGS,
                    autoExpandNavItems: true,
                    enableFolderNotes: true,
                    folderNoteNamePattern: 'index',
                    folderNoteOpenLocation: 'right-sidebar',
                    showNearestFolderNoteInSidebar: false
                },
                isExcludedFolderPath: folderPath => folderPath === 'Documents/_attachments',
                showHiddenItems: false,
                uiState: { singlePane: false },
                expansionState: {
                    expandedFolders: new Set(),
                    expandedTags: new Set(),
                    expandedProperties: new Set(),
                    expandedVirtualFolders: new Set()
                },
                expansionDispatch,
                selectionState: createSelectionState(),
                selectionDispatch,
                uiDispatch: vi.fn(),
                propertyTreeService: null,
                tagTree: new Map(),
                propertyTree: new Map(),
                tagsVirtualFolderHasChildren: false,
                setShortcutsExpanded: vi.fn(),
                setRecentNotesExpanded: vi.fn(),
                clearActiveShortcut: vi.fn(),
                openFolderNoteInRightSidebar,
                onModifySearchWithTag: vi.fn(),
                onModifySearchWithProperty: vi.fn()
            });
            return null;
        }

        renderToStaticMarkup(React.createElement(Harness));

        expect(captured).not.toBeNull();
        if (!captured) {
            throw new Error('Expected hook result');
        }
        const result = captured as NavigationPaneTreeInteractionsResult;

        result.handleFolderNameClick(folder);

        expect(expansionDispatch).not.toHaveBeenCalled();
        expect(openFolderNoteInRightSidebar).toHaveBeenCalledTimes(1);
        expect(selectionDispatch).toHaveBeenCalledWith({
            type: 'REVEAL_FILE',
            file: folderNote,
            isManualReveal: true
        });
    });

    it('switches to the list pane when a right-sidebar folder note is clicked in single-pane mode', () => {
        const app = new App();
        const folder = createTestFolder(app, 'Projects');
        addFolderNote(app, folder, 'Projects/index.md');
        const folderNote = app.vault.getFileByPath('Projects/index.md');
        if (!folderNote) {
            throw new Error('Expected folder note');
        }
        const selectionDispatch = vi.fn();
        const uiDispatch = vi.fn();
        let captured: NavigationPaneTreeInteractionsResult | null = null;

        function Harness() {
            captured = useNavigationPaneTreeInteractions({
                app,
                commandQueue: null,
                settings: {
                    ...DEFAULT_SETTINGS,
                    enableFolderNotes: true,
                    folderNoteNamePattern: 'index',
                    folderNoteOpenLocation: 'right-sidebar',
                    showNearestFolderNoteInSidebar: true
                },
                isExcludedFolderPath: () => false,
                showHiddenItems: false,
                uiState: { singlePane: true },
                expansionState: {
                    expandedFolders: new Set(),
                    expandedTags: new Set(),
                    expandedProperties: new Set(),
                    expandedVirtualFolders: new Set()
                },
                expansionDispatch: vi.fn(),
                selectionState: createSelectionState(),
                selectionDispatch,
                uiDispatch,
                propertyTreeService: null,
                tagTree: new Map(),
                propertyTree: new Map(),
                tagsVirtualFolderHasChildren: false,
                setShortcutsExpanded: vi.fn(),
                setRecentNotesExpanded: vi.fn(),
                clearActiveShortcut: vi.fn(),
                openFolderNoteInRightSidebar: vi.fn(),
                onModifySearchWithTag: vi.fn(),
                onModifySearchWithProperty: vi.fn()
            });
            return null;
        }

        renderToStaticMarkup(React.createElement(Harness));

        expect(captured).not.toBeNull();
        if (!captured) {
            throw new Error('Expected hook result');
        }
        const result = captured as NavigationPaneTreeInteractionsResult;

        result.handleFolderNameClick(folder);

        expect(uiDispatch).toHaveBeenCalledWith({ type: 'ACTIVATE_PANE', target: 'files' });
        expect(selectionDispatch).toHaveBeenCalledWith({
            type: 'REVEAL_FILE',
            file: folderNote,
            isManualReveal: true
        });
    });

    it('keeps the current pane and reveals a non-sidebar folder note in single-pane mode', () => {
        const app = new App();
        app.workspace = {
            getLeaf: vi.fn(() => null)
        } as unknown as App['workspace'];
        const folder = createTestFolder(app, 'Projects');
        addFolderNote(app, folder, 'Projects/index.md');
        const folderNote = app.vault.getFileByPath('Projects/index.md');
        if (!folderNote) {
            throw new Error('Expected folder note');
        }
        const selectionDispatch = vi.fn();
        const uiDispatch = vi.fn();
        let captured: NavigationPaneTreeInteractionsResult | null = null;

        function Harness() {
            captured = useNavigationPaneTreeInteractions({
                app,
                commandQueue: null,
                settings: {
                    ...DEFAULT_SETTINGS,
                    enableFolderNotes: true,
                    folderNoteNamePattern: 'index',
                    folderNoteOpenLocation: 'current-tab',
                    showNearestFolderNoteInSidebar: true
                },
                isExcludedFolderPath: () => false,
                showHiddenItems: false,
                uiState: { singlePane: true },
                expansionState: {
                    expandedFolders: new Set(),
                    expandedTags: new Set(),
                    expandedProperties: new Set(),
                    expandedVirtualFolders: new Set()
                },
                expansionDispatch: vi.fn(),
                selectionState: createSelectionState(),
                selectionDispatch,
                uiDispatch,
                propertyTreeService: null,
                tagTree: new Map(),
                propertyTree: new Map(),
                tagsVirtualFolderHasChildren: false,
                setShortcutsExpanded: vi.fn(),
                setRecentNotesExpanded: vi.fn(),
                clearActiveShortcut: vi.fn(),
                openFolderNoteInRightSidebar: vi.fn(),
                onModifySearchWithTag: vi.fn(),
                onModifySearchWithProperty: vi.fn()
            });
            return null;
        }

        renderToStaticMarkup(React.createElement(Harness));

        expect(captured).not.toBeNull();
        if (!captured) {
            throw new Error('Expected hook result');
        }
        const result = captured as NavigationPaneTreeInteractionsResult;

        result.handleFolderNameClick(folder);

        expect(uiDispatch).not.toHaveBeenCalledWith({ type: 'ACTIVATE_PANE', target: 'files' });
        expect(selectionDispatch).toHaveBeenCalledWith({
            type: 'REVEAL_FILE',
            file: folderNote,
            isManualReveal: true
        });
    });

    it('ignores recursive expansion toggles for a root locked open by hidden-item visibility', () => {
        const app = new App();
        const rootFolder = createTestFolder(app, '/');
        addChildFolder(app, rootFolder, 'Projects');
        const expansionDispatch = vi.fn();
        let captured: NavigationPaneTreeInteractionsResult | null = null;

        function Harness() {
            captured = useNavigationPaneTreeInteractions({
                app,
                commandQueue: null,
                settings: {
                    ...DEFAULT_SETTINGS,
                    showRootFolder: false
                },
                isExcludedFolderPath: () => false,
                showHiddenItems: false,
                uiState: { singlePane: false },
                expansionState: {
                    expandedFolders: new Set(['/']),
                    expandedTags: new Set(),
                    expandedProperties: new Set(),
                    expandedVirtualFolders: new Set()
                },
                expansionDispatch,
                selectionState: createSelectionState(),
                selectionDispatch: vi.fn(),
                uiDispatch: vi.fn(),
                propertyTreeService: null,
                tagTree: new Map(),
                propertyTree: new Map(),
                tagsVirtualFolderHasChildren: false,
                setShortcutsExpanded: vi.fn(),
                setRecentNotesExpanded: vi.fn(),
                clearActiveShortcut: vi.fn(),
                openFolderNoteInRightSidebar: vi.fn(),
                onModifySearchWithTag: vi.fn(),
                onModifySearchWithProperty: vi.fn()
            });
            return null;
        }

        renderToStaticMarkup(React.createElement(Harness));

        expect(captured).not.toBeNull();
        if (!captured) {
            throw new Error('Expected hook result');
        }
        const result = captured as NavigationPaneTreeInteractionsResult;

        result.handleFolderToggleAllSiblings(rootFolder);

        expect(expansionDispatch).not.toHaveBeenCalled();
    });
});
