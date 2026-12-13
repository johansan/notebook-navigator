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
import { describe, expect, it } from 'vitest';
import { App } from 'obsidian';
import type { FrontMatterCache, TFile } from 'obsidian';
import {
    buildSearchableNameData,
    filterListPaneFiles,
    normalizeOmnisearchExcerpt,
    useSearchableNames,
    type SearchableNameData
} from '../../../src/hooks/listPaneData/searchPipeline';
import type { IndexedDBStorage } from '../../../src/storage/IndexedDBStorage';
import { parseFilterSearchTokens } from '../../../src/utils/filterSearch';
import { createTestTFile } from '../../utils/createTestTFile';

describe('buildSearchableNameData', () => {
    it('preserves alias display values and folds searchable values', () => {
        const frontmatter: FrontMatterCache = {
            aliases: ['NN', 'Résumé']
        };

        expect(buildSearchableNameData('Café Notes', frontmatter)).toEqual({
            foldedDisplayName: 'cafe notes',
            aliases: ['NN', 'Résumé'],
            foldedAliases: ['nn', 'resume']
        });
    });

    it('uses Obsidian alias parsing for the legacy singular field', () => {
        const frontmatter: FrontMatterCache = {
            alias: 'Notebook Navigator, NN'
        };

        expect(buildSearchableNameData('Project Note', frontmatter)).toEqual({
            foldedDisplayName: 'project note',
            aliases: ['Notebook Navigator', 'NN'],
            foldedAliases: ['notebook navigator', 'nn']
        });
    });
});

describe('normalizeOmnisearchExcerpt', () => {
    it('shows a line break mark from Omnisearch as a space and keeps a tag typed in the note', () => {
        expect(normalizeOmnisearchExcerpt('Alpha<br>Beta &lt;br&gt; Gamma')).toBe('Alpha Beta <br> Gamma');
    });

    it('returns undefined when only line break marks are left', () => {
        expect(normalizeOmnisearchExcerpt('<br><br>')).toBeUndefined();
    });
});

describe('filterListPaneFiles omnisearch pending states', () => {
    it('keeps the unfiltered list while the first Omnisearch response is pending', () => {
        const app = new App();
        const file = createTestTFile('Notes/alpha.md');
        const db = {
            getFile: () => null
        } as IndexedDBStorage;

        const result = filterListPaneFiles({
            app,
            baseFiles: [file],
            getDB: () => db,
            getFileTimestamps: () => ({ created: 0, modified: 0 }),
            omnisearchResult: null,
            searchableNames: new Map(),
            settings: { alphabeticalDateMode: 'modified' },
            sortOption: 'alphabetical-asc',
            trimmedQuery: 'meeting',
            useOmnisearch: true
        });

        expect(result.files).toEqual([file]);
    });

    it('filters files with the previous response while a new query is pending', () => {
        const app = new App();
        const matching = createTestTFile('Notes/alpha.md');
        const other = createTestTFile('Notes/beta.md');
        const db = {
            getFile: () => null
        } as IndexedDBStorage;

        const result = filterListPaneFiles({
            app,
            baseFiles: [matching, other],
            getDB: () => db,
            getFileTimestamps: () => ({ created: 0, modified: 0 }),
            omnisearchResult: { files: [matching], meta: new Map() },
            searchableNames: new Map(),
            settings: { alphabeticalDateMode: 'modified' },
            sortOption: 'alphabetical-asc',
            trimmedQuery: 'meeting notes',
            useOmnisearch: true
        });

        expect(result.files).toEqual([matching]);
    });
});

describe('filterListPaneFiles alias metadata', () => {
    it('returns the alias that satisfied an internal name search', () => {
        const app = new App();
        const file = createTestTFile('Notes/Notebook Navigator.md');
        const searchableName = buildSearchableNameData('Notebook Navigator', { aliases: ['NN'] });
        const db = {
            getFile: () => null
        } as IndexedDBStorage;

        const result = filterListPaneFiles({
            app,
            baseFiles: [file],
            getDB: () => db,
            getFileTimestamps: () => ({ created: 0, modified: 0 }),
            omnisearchResult: null,
            searchTokens: parseFilterSearchTokens('nn'),
            searchableNames: new Map([[file.path, searchableName]]),
            settings: { alphabeticalDateMode: 'modified' },
            sortOption: 'alphabetical-asc',
            trimmedQuery: 'nn',
            useOmnisearch: false
        });

        expect(result.files).toEqual([file]);
        expect(result.matchedAliases.get(file.path)).toEqual([
            {
                value: 'NN',
                foldedTerms: ['nn']
            }
        ]);
    });

    it('returns every alias that contributes to a multi-token name search', () => {
        const app = new App();
        const file = createTestTFile('Notes/My note.md');
        const searchableName = buildSearchableNameData('My note', { aliases: ['No1', 'Favorite'] });
        const db = {
            getFile: () => null
        } as IndexedDBStorage;

        const result = filterListPaneFiles({
            app,
            baseFiles: [file],
            getDB: () => db,
            getFileTimestamps: () => ({ created: 0, modified: 0 }),
            omnisearchResult: null,
            searchTokens: parseFilterSearchTokens('no1 fav'),
            searchableNames: new Map([[file.path, searchableName]]),
            settings: { alphabeticalDateMode: 'modified' },
            sortOption: 'alphabetical-asc',
            trimmedQuery: 'no1 fav',
            useOmnisearch: false
        });

        expect(result.files).toEqual([file]);
        expect(result.matchedAliases.get(file.path)).toEqual([
            {
                value: 'No1',
                foldedTerms: ['no1', 'fav']
            },
            {
                value: 'Favorite',
                foldedTerms: ['no1', 'fav']
            }
        ]);
    });

    it('does not report an alias when the display name satisfies the query', () => {
        const app = new App();
        const file = createTestTFile('Notes/Notebook Navigator.md');
        const searchableName = buildSearchableNameData('Notebook Navigator', { aliases: ['Notebook'] });
        const db = {
            getFile: () => null
        } as IndexedDBStorage;

        const result = filterListPaneFiles({
            app,
            baseFiles: [file],
            getDB: () => db,
            getFileTimestamps: () => ({ created: 0, modified: 0 }),
            omnisearchResult: null,
            searchTokens: parseFilterSearchTokens('notebook'),
            searchableNames: new Map([[file.path, searchableName]]),
            settings: { alphabeticalDateMode: 'modified' },
            sortOption: 'alphabetical-asc',
            trimmedQuery: 'notebook',
            useOmnisearch: false
        });

        expect(result.files).toEqual([file]);
        expect(result.matchedAliases.size).toBe(0);
    });
});

describe('filterListPaneFiles property metadata', () => {
    it('returns the matching clause for a key-only prefix match', () => {
        const app = new App();
        const file = createTestTFile('Notes/Project Alpha.md');
        const searchableName = buildSearchableNameData('Project Alpha', {});
        const db = {
            getFile: () => ({
                properties: [
                    { fieldKey: 'Aliases', value: 'Best project', valueKind: 'string' },
                    { fieldKey: 'Aliases', value: 'Navigator', valueKind: 'string' }
                ]
            })
        } as unknown as IndexedDBStorage;

        const result = filterListPaneFiles({
            app,
            baseFiles: [file],
            getDB: () => db,
            getFileTimestamps: () => ({ created: 0, modified: 0 }),
            omnisearchResult: null,
            searchTokens: parseFilterSearchTokens('.alias'),
            searchableNames: new Map([[file.path, searchableName]]),
            settings: { alphabeticalDateMode: 'modified' },
            sortOption: 'alphabetical-asc',
            trimmedQuery: '.alias',
            useOmnisearch: false
        });

        expect(result.files).toEqual([file]);
        expect(result.matchedProperties.get(file.path)).toEqual([
            {
                clause: { key: 'alias', match: 'key' }
            }
        ]);
    });

    it('returns the positive property clause that matched a display value', () => {
        const app = new App();
        const file = createTestTFile('Notes/Project Alpha.md');
        const searchableName = buildSearchableNameData('Project Alpha', {});
        const db = {
            getFile: () => ({
                properties: [{ fieldKey: 'Workflow', value: 'Waiting for review', valueKind: 'string' }]
            })
        } as unknown as IndexedDBStorage;

        const result = filterListPaneFiles({
            app,
            baseFiles: [file],
            getDB: () => db,
            getFileTimestamps: () => ({ created: 0, modified: 0 }),
            omnisearchResult: null,
            searchTokens: parseFilterSearchTokens('.workflow=waiting'),
            searchableNames: new Map([[file.path, searchableName]]),
            settings: { alphabeticalDateMode: 'modified' },
            sortOption: 'alphabetical-asc',
            trimmedQuery: '.workflow=waiting',
            useOmnisearch: false
        });

        expect(result.files).toEqual([file]);
        expect(result.matchedProperties.get(file.path)).toEqual([
            {
                clause: { key: 'workflow', match: 'value', value: 'waiting' }
            }
        ]);
    });

    it('matches link labels without exposing or searching hidden link targets', () => {
        const app = new App();
        const file = createTestTFile('Notes/Project Alpha.md');
        const searchableName = buildSearchableNameData('Project Alpha', {});
        const db = {
            getFile: () => ({
                properties: [
                    {
                        fieldKey: 'Reference',
                        value: '[Project Alpha](https://example.com/projects/alpha)',
                        valueKind: 'string'
                    }
                ]
            })
        } as unknown as IndexedDBStorage;
        const runSearch = (query: string) =>
            filterListPaneFiles({
                app,
                baseFiles: [file],
                getDB: () => db,
                getFileTimestamps: () => ({ created: 0, modified: 0 }),
                omnisearchResult: null,
                searchTokens: parseFilterSearchTokens(query),
                searchableNames: new Map([[file.path, searchableName]]),
                settings: { alphabeticalDateMode: 'modified' },
                sortOption: 'alphabetical-asc',
                trimmedQuery: query,
                useOmnisearch: false
            });

        const labelResult = runSearch('.reference=alpha');
        expect(labelResult.files).toEqual([file]);
        expect(labelResult.matchedProperties.get(file.path)?.[0]?.clause).toEqual({ key: 'reference', match: 'value', value: 'alpha' });
        expect(runSearch('.reference=example.com').files).toEqual([]);
    });

    it('retains only positive OR clauses that actually match the file', () => {
        const app = new App();
        const file = createTestTFile('Notes/Project Alpha.md');
        const searchableName = buildSearchableNameData('Project Alpha', {});
        const db = {
            getFile: () => ({
                properties: [
                    { fieldKey: 'Status', value: 'Started', valueKind: 'string' },
                    { fieldKey: 'Priority', value: 'Low', valueKind: 'string' }
                ]
            })
        } as unknown as IndexedDBStorage;
        const query = '.status=started OR .priority=high';

        const result = filterListPaneFiles({
            app,
            baseFiles: [file],
            getDB: () => db,
            getFileTimestamps: () => ({ created: 0, modified: 0 }),
            omnisearchResult: null,
            searchTokens: parseFilterSearchTokens(query),
            searchableNames: new Map([[file.path, searchableName]]),
            settings: { alphabeticalDateMode: 'modified' },
            sortOption: 'alphabetical-asc',
            trimmedQuery: query,
            useOmnisearch: false
        });

        expect(result.files).toEqual([file]);
        expect(result.matchedProperties.get(file.path)?.map(match => match.clause.key)).toEqual(['status']);
    });

    it('matches empty-value clauses against the indexed empty value of an exact key', () => {
        const app = new App();
        const empty = createTestTFile('Notes/Empty.md');
        const valued = createTestTFile('Notes/Valued.md');
        const mixed = createTestTFile('Notes/Mixed.md');
        const literalNull = createTestTFile('Notes/LiteralNull.md');
        const missing = createTestTFile('Notes/Missing.md');
        const prefixOnly = createTestTFile('Notes/PrefixOnly.md');
        // Values as the property index stores them: YAML null is an empty string, `"null"` is text.
        const propertiesByPath = new Map<string, { fieldKey: string; value: string; valueKind?: string }[]>([
            [empty.path, [{ fieldKey: 'Lens', value: '' }]],
            [valued.path, [{ fieldKey: 'Lens', value: 'Wide', valueKind: 'string' }]],
            [
                mixed.path,
                [
                    { fieldKey: 'Lens', value: '' },
                    { fieldKey: 'Lens', value: 'Macro', valueKind: 'string' }
                ]
            ],
            [literalNull.path, [{ fieldKey: 'Lens', value: 'null', valueKind: 'string' }]],
            [missing.path, []],
            [prefixOnly.path, [{ fieldKey: 'Lens-Type', value: '' }]]
        ]);
        const db = {
            getFile: (path: string) => ({ properties: propertiesByPath.get(path) ?? [] })
        } as unknown as IndexedDBStorage;
        const baseFiles = [empty, valued, mixed, literalNull, missing, prefixOnly];
        const runSearch = (query: string) =>
            filterListPaneFiles({
                app,
                baseFiles,
                getDB: () => db,
                getFileTimestamps: () => ({ created: 0, modified: 0 }),
                omnisearchResult: null,
                searchTokens: parseFilterSearchTokens(query),
                searchableNames: new Map(),
                settings: { alphabeticalDateMode: 'modified' },
                sortOption: 'alphabetical-asc',
                trimmedQuery: query,
                useOmnisearch: false
            });

        const emptyResult = runSearch('.lens=null');
        expect(emptyResult.files).toEqual([empty]);
        expect(emptyResult.matchedProperties.get(empty.path)).toEqual([{ clause: { key: 'lens', match: 'empty' } }]);
        expect(runSearch('-.lens=null').files).toEqual([valued, mixed, literalNull, missing, prefixOnly]);
        expect(runSearch('.lens="null"').files).toEqual([literalNull]);
        // The key-only clause must not replace the exact-key lookup of the empty-value clause,
        // otherwise every note with the key would look empty.
        expect(runSearch('.lens AND .lens=null').files).toEqual([empty]);
        expect(runSearch('.lens=null OR .lens=wide').files).toEqual([empty, valued]);
    });

    it('applies negative key and value clauses through the reduced property projection', () => {
        const app = new App();
        const file = createTestTFile('Notes/Project Alpha.md');
        const searchableName = buildSearchableNameData('Project Alpha', {});
        const db = {
            getFile: () => ({
                properties: [{ fieldKey: 'Internal Flag', value: 'Secret', valueKind: 'string' }]
            })
        } as unknown as IndexedDBStorage;
        const runSearch = (query: string) =>
            filterListPaneFiles({
                app,
                baseFiles: [file],
                getDB: () => db,
                getFileTimestamps: () => ({ created: 0, modified: 0 }),
                omnisearchResult: null,
                searchTokens: parseFilterSearchTokens(query),
                searchableNames: new Map([[file.path, searchableName]]),
                settings: { alphabeticalDateMode: 'modified' },
                sortOption: 'alphabetical-asc',
                trimmedQuery: query,
                useOmnisearch: false
            });

        expect(runSearch('-.internal').files).toEqual([]);
        expect(runSearch('-."Internal Flag"=secret').files).toEqual([]);
    });
});

describe('useSearchableNames', () => {
    function renderSearchableNames(files: TFile[], enabled: boolean): ReadonlyMap<string, SearchableNameData> | null {
        const app = new App();
        app.metadataCache.getFileCache = file => (file.path === 'Notes/Project.md' ? { frontmatter: { aliases: ['NN'] } } : null);
        let names: ReadonlyMap<string, SearchableNameData> | null = null;
        const Probe = () => {
            names = useSearchableNames({ app, baseFiles: files, enabled, getFileDisplayName: file => file.basename });
            return null;
        };
        // A static render runs no effects, so this sees what the first render after a selection change filters with.
        renderToStaticMarkup(React.createElement(Probe));
        return names;
    }

    it('builds the names and aliases of the selection in the first render', () => {
        const project = createTestTFile('Notes/Project.md');
        const other = createTestTFile('Notes/Other.md');

        const names = renderSearchableNames([project, other], true);

        expect(names?.get(project.path)).toEqual(buildSearchableNameData('Project', { aliases: ['NN'] }));
        expect(names?.get(other.path)).toEqual(buildSearchableNameData('Other', null));
    });

    it('builds nothing while the search has no name tokens', () => {
        expect(renderSearchableNames([createTestTFile('Notes/Project.md')], false)?.size).toBe(0);
    });
});
