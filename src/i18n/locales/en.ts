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

/**
 * English language strings for Notebook Navigator
 * Organized by feature/component for easy maintenance
 */
export const STRINGS_EN = {
    language: {
        downloading: 'Downloading languages…',
        continueInEnglish: 'Continue in English',
        downloadFailed: 'Language download failed. Notebook Navigator is using English.'
    },
    // Common UI elements
    common: {
        cancel: 'Cancel', // Button text for canceling dialogs and operations (English: Cancel)
        delete: 'Delete', // Button text for delete operations in dialogs (English: Delete)
        clear: 'Clear', // Button text for clearing values (English: Clear)
        remove: 'Remove', // Button text for remove operations in dialogs (English: Remove)
        restoreDefault: 'Restore default', // Button text for restoring values to defaults (English: Restore default)
        submit: 'Submit', // Button text for submitting forms and dialogs (English: Submit)
        save: 'Save', // Button text for saving settings and dialogs (English: Save)
        lightMode: 'Light mode',
        darkMode: 'Dark mode',
        noSelection: 'No selection', // Placeholder text when no folder or tag is selected (English: No selection)
        untagged: 'Untagged', // Label for notes without any tags (English: Untagged)
        featureImageAlt: 'Feature image', // Alt text for thumbnail/preview images (English: Feature image)
        unknownError: 'Unknown error', // Generic fallback when an error has no message (English: Unknown error)
        clipboardWriteError: 'Could not write to clipboard',
        updateBannerTitle: 'Notebook Navigator update available',
        updateBannerInstruction: 'Update in Settings -> Community plugins',
        previous: 'Previous', // Generic aria label for previous navigation (English: Previous)
        next: 'Next' // Generic aria label for next navigation (English: Next)
    },

    // List pane
    listPane: {
        emptyStateNoSelection: 'Select a folder or tag to view notes', // Message shown when no folder or tag is selected (English: Select a folder or tag to view notes)
        emptyStateNoNotes: 'No notes', // Message shown when a folder/tag has no notes (English: No notes)
        pinnedSection: 'Pinned', // Header for the pinned notes section at the top of file list (English: Pinned)
        notesSection: 'Notes', // Header shown between pinned and regular items when showing documents only (English: Notes)
        filesSection: 'Files', // Header shown between pinned and regular items when showing supported or all files (English: Files)
        hiddenItemAriaLabel: '{name} (hidden)', // Accessibility label applied to list items that are normally hidden
        collapseGroup: 'Collapse group',
        expandGroup: 'Expand group',
        manualSortTitle: 'Manual sort: {property}',
        manualSortHint: 'Drag to reorder. The order is saved as numeric index values in the property "{property}".',
        manualSortNonMarkdownHint: 'Non-markdown files are shown at the bottom and cannot be reordered.',
        unsortedSection: 'Unsorted',
        // MarkdownPoint presentation rows: the cover slide count and the presentation.mdpoint detail labels
        presentation: {
            slideCount: '{count} slides',
            slideCountOne: '1 slide',
            theme: 'Theme',
            slides: 'Slides',
            size: 'Size'
        },
        propertyGroupNoValue: 'None', // Header for the trailing group holding files without the grouping property (English: None)
        manualSortDone: 'Done',
        manualSortMultipleWriteFailure: '{count} files failed; first: {path}: {message}'
    },

    // Tag list
    tagList: {
        untaggedLabel: 'Untagged', // Label for the special item showing notes without tags (English: Untagged)
        tags: 'Tags' // Label for the tags virtual folder (English: Tags)
    },

    // Navigation pane
    navigationPane: {
        shortcutsHeader: 'Shortcuts', // Header label for shortcuts section in navigation pane (English: Shortcuts)
        recentFilesHeader: 'Recent files', // Header label for recent files section in navigation pane (English: Recent files)
        properties: 'Properties', // Header label for properties section in navigation pane (English: Properties)
        folders: 'Folders',
        tags: 'Tags',
        calendar: 'Calendar',
        reorderRootFoldersTitle: 'Reorder navigation',
        reorderRootFoldersHint: 'Use arrows or drag to reorder',
        vaultRootLabel: 'Vault',
        resetAllFolders: 'Reset all folders',
        resetAllTags: 'Reset all tags',
        resetAllProperties: 'Reset all properties',
        pinShortcuts: 'Pin shortcuts',
        pinShortcutsAndRecentFiles: 'Pin shortcuts and recent files',
        unpinShortcuts: 'Unpin shortcuts',
        unpinShortcutsAndRecentFiles: 'Unpin shortcuts and recent files',
        resizePinnedShortcuts: 'Resize pinned shortcuts',
        profileMenuAria: 'Change vault profile'
    },

    navigationCalendar: {
        ariaLabel: 'Calendar',
        dailyNotesNotEnabled: 'Daily notes core plugin is not enabled.',
        noteHiddenByProfile: 'Calendar note is hidden by the current vault profile.',
        createDailyNote: {
            title: 'New daily note',
            message: 'File {filename} does not exist. Would you like to create it?',
            confirmButton: 'Create'
        },
        helpModal: {
            title: 'Calendar shortcuts',
            items: [
                'Click any day to open or create a daily note. Weeks, months, quarters, and years work the same way.',
                'A filled dot under a day means it has a note. A hollow dot means it has unfinished tasks.',
                "If a note has a feature image, it appears as the day's background."
            ],
            dateFilterCmdCtrl: '`Cmd/Ctrl`+click a date to filter by that date in the file list.',
            dateFilterOptionAlt: '`Option/Alt`+click a date to filter by that date in the file list.'
        }
    },

    dailyNotes: {
        createFailed: 'Unable to create daily note.'
    },

    templates: {
        invalidTokens: 'Template "{name}" contains invalid tokens: {tokens}',
        invalidFileNameTokens: 'The file name format of "{name}" contains invalid tokens: {tokens}',
        readFailed: 'Failed to read the template "{name}". The note was created without it.',
        folderNotSet: 'Set the template folder in File operations & templates > Templates before creating notes from templates.',
        templateNotFound: 'Template "{name}" was not found.',
        folderNotFound: 'Folder "{name}" was not found.',
        templaterMissing: 'The Templater plugin is not installed. Change the template engine in File operations & templates > Templates.'
    },

    shortcuts: {
        folderExists: 'Folder already in shortcuts',
        noteExists: 'Note already in shortcuts',
        tagExists: 'Tag already in shortcuts',
        propertyExists: 'Property already in shortcuts',
        invalidProperty: 'Invalid property shortcut',
        searchExists: 'Search shortcut already exists',
        emptySearchQuery: 'Enter a search query before saving it',
        emptySearchName: 'Enter a name before saving the search',
        add: 'Add to shortcuts',
        addNotesCount: 'Add {count} notes to shortcuts',
        addFilesCount: 'Add {count} files to shortcuts',
        rename: 'Rename shortcut',
        remove: 'Remove from shortcuts',
        removeAll: 'Remove all shortcuts',
        removeAllConfirm: 'Remove all shortcuts?',
        folderNotesPinned: 'Pinned {count} folder notes',
        addPeriodicNote: 'Add periodic note',
        periodicNotes: {
            day: 'Daily note',
            week: 'Weekly note',
            month: 'Monthly note',
            quarter: 'Quarterly note',
            year: 'Yearly note'
        }
    },

    // Pane header
    paneHeader: {
        collapseAllFolders: 'Collapse items', // Tooltip for button that collapses expanded items (English: Collapse items)
        expandAllFolders: 'Expand all items', // Tooltip for button that expands all items (English: Expand all items)
        collapseAllListGroups: 'Collapse all list groups',
        expandAllListGroups: 'Expand all list groups',
        showCalendar: 'Show calendar',
        hideCalendar: 'Hide calendar',
        newFolder: 'New folder', // Tooltip for create new folder button (English: New folder)
        newNote: 'New note', // Tooltip for create new note button (English: New note)
        mobileBackToNavigation: 'Back to navigation', // Mobile-only back button text to return to navigation pane (English: Back to navigation)
        changeChildSortOrder: 'Change sort order',
        changeSortAndGroup: 'Change sort and group',
        resetViewToDefaults: 'Reset view to defaults',
        manualSort: 'Manual sort',
        editSortOrder: 'Edit sort order...',
        removeSortProperty: 'Remove sort property',
        descendants: 'descendants',
        subfolders: 'subfolders',
        subtags: 'subtags',
        childValues: 'child values',
        applySortAndGroupToDescendants: (target: string) => `Apply sort and group to ${target}`,
        applyAppearanceToDescendants: (target: string) => `Apply appearance to ${target}`,
        resetAppearanceInDescendants: (target: string) => `Reset appearance in ${target}`,
        showFolders: 'Show navigation', // Tooltip for button to show the navigation pane (English: Show navigation)
        reorderRootFolders: 'Reorder navigation',
        finishRootFolderReorder: 'Done reordering',
        showExcludedItems: 'Show hidden folders, tags, and notes', // Tooltip for button to show hidden items (English: Show hidden items)
        hideExcludedItems: 'Hide hidden folders, tags, and notes', // Tooltip for button to hide hidden items (English: Hide hidden items)
        showDualPane: 'Show dual panes', // Tooltip for button to show dual-pane layout (English: Show dual panes)
        showSinglePane: 'Show single pane', // Tooltip for button to show single-pane layout (English: Show single pane)
        dualPaneAutoFallbackNotice:
            'Dual panes are unavailable when the sidebar is too narrow. To change this, set "When sidebar is too narrow" to "Do nothing" in Settings > Appearance & behavior.',
        changeAppearance: 'Change appearance', // Tooltip for button to change folder appearance settings (English: Change appearance)
        changeAppearanceCustomized: 'Change appearance, customized',
        showNotesFromSubfolders: 'Show notes from subfolders',
        showFilesFromSubfolders: 'Show files from subfolders',
        showNotesFromDescendants: 'Show notes from descendants',
        showFilesFromDescendants: 'Show files from descendants',
        search: 'Search' // Tooltip for search button (English: Search)
    },
    // Search input
    searchInput: {
        placeholder: 'Search...', // Placeholder text for search input (English: Search...)
        placeholderVault: 'Search vault...', // Placeholder text when searching the whole vault (English: Search vault...)
        placeholderOmnisearch: 'Omnisearch...', // Placeholder text when Omnisearch provider is active (English: Omnisearch...)
        clearSearch: 'Clear search', // Tooltip for clear search button (English: Clear search)
        switchToFilterSearch: 'Switch to filter search',
        switchToOmnisearch: 'Switch to Omnisearch',
        saveSearchShortcut: 'Save search shortcut',
        removeSearchShortcut: 'Remove search shortcut',
        shortcutModalTitle: 'Save search shortcut',
        shortcutNamePlaceholder: 'Enter shortcut name',
        shortcutStartIn: 'Always start in: {path}',
        searchHelp: 'Search syntax',
        searchHelpTitle: 'Search syntax',
        searchHelpModal: {
            intro: 'Filter search matches notes by display names, aliases, properties, tags, dates, and filters, combined in one query (e.g., `meeting .status=active #work @thisweek`). Click the star icon to save a search as a shortcut.',
            introInstallOmnisearch: 'Full-text search of note content requires the Omnisearch plugin.',
            introSwitching: 'Switch between filter search and Omnisearch using the up/down arrow keys or by clicking the search icon.',
            activeFilterSearch: 'Filter search is active.',
            activeOmnisearch: 'Omnisearch is active.',
            omnisearchIntro:
                'Omnisearch performs full-text search across note content in the vault. Notebook Navigator shows the matches that belong to the current folder, tag, or selection.',
            sections: {
                fileNames: {
                    title: 'File names and aliases',
                    items: [
                        '`word` Match notes with "word" in the display name or an alias.',
                        '`word1 word2` Require every word to match across the display name and aliases.',
                        '`-word` Exclude notes with "word" in the display name or an alias.',
                        '`"text"` Match text literally; a term that opens with a double quote is never interpreted as a tag, property, date, or filter (for example: `".F"`).',
                        '`-"text"` Exclude notes with the literal text in the display name or an alias.'
                    ]
                },
                tags: {
                    title: 'Tags',
                    items: [
                        '`#tag` Include notes with tag (also matches nested tags like `#tag/subtag`).',
                        '`#` Include only tagged notes.',
                        '`-#tag` Exclude notes with tag.',
                        '`-#` Include only untagged notes.',
                        '`#tag1 #tag2` Match both tags (implicit AND).',
                        '`#tag1 AND #tag2` Match both tags (explicit AND).',
                        '`#tag1 OR #tag2` Match either tag.',
                        '`#a OR #b AND #c` AND has higher precedence: matches `#a`, or both `#b` and `#c`.',
                        'Cmd/Ctrl+Click a tag to add with AND. Cmd/Ctrl+Shift+Click to add with OR.'
                    ]
                },
                properties: {
                    title: 'Properties',
                    items: [
                        '`.key` Include notes with a property key that starts with `key`.',
                        '`.key=value` Include notes where the property value contains `value`.',
                        '`.key=null` Include notes where the property `key` exists with no value. `.key="null"` searches for the text `null`.',
                        '`."Reading Status"` Include notes with a property key that contains whitespace.',
                        '`."Reading Status"="In Progress"` Keys and values with whitespace must be double-quoted.',
                        '`-.key` Exclude notes with a property key that starts with `key`.',
                        '`-.key=value` Exclude notes where the property value contains `value`.',
                        '`-.key=null` Exclude notes where the property `key` exists with no value.',
                        'Cmd/Ctrl+Click a property to add with AND. Cmd/Ctrl+Shift+Click to add with OR.'
                    ]
                },
                tasks: {
                    title: 'Filters',
                    items: [
                        '`has:task` Include notes with unfinished tasks.',
                        '`-has:task` Exclude notes with unfinished tasks.',
                        '`folder:meetings` Include notes where a folder name contains `meetings`.',
                        '`folder:/work/meetings` Include notes only in `work/meetings` (not subfolders).',
                        '`folder:/` Include notes only in the vault root.',
                        '`-folder:archive` Exclude notes where a folder name contains `archive`.',
                        '`-folder:/archive` Exclude notes only in `archive` (not subfolders).',
                        '`ext:md` Include notes with extension `md` (`ext:.md` is also supported).',
                        '`-ext:pdf` Exclude notes with extension `pdf`.',
                        'Combine with tags, names, and dates (for example: `folder:/work/meetings ext:md @thisweek`).'
                    ]
                },
                connectors: {
                    title: 'AND/OR behavior',
                    items: [
                        '`AND` and `OR` are operators only in tag/property-only queries.',
                        'Tag/property-only queries contain only tag and property filters: `#tag`, `-#tag`, `#`, `-#`, `.key`, `-.key`, `.key=value`, `-.key=value`.',
                        'If a query includes names, dates (`@...`), task filters (`has:task`), folder filters (`folder:...`), or extension filters (`ext:...`), `AND` and `OR` are matched as words.',
                        'Example operator query: `#work OR .status=started`.',
                        'Example mixed query: `#work OR ext:md` (`OR` is matched in file names).'
                    ]
                },
                dates: {
                    title: 'Dates',
                    items: [
                        '`@today` Match notes from today using the default date field.',
                        '`@yesterday`, `@last7d`, `@last30d`, `@thisweek`, `@thismonth` Relative date ranges.',
                        '`@2026-02-07` Match a single day (also supports `@20260207`).',
                        '`@2026` Match a calendar year.',
                        '`@2026-02` or `@202602` Match a calendar month.',
                        '`@2026-W05` or `@2026W05` Match an ISO week.',
                        '`@2026-Q2` or `@2026Q2` Match a calendar quarter.',
                        '`@13/02/2026` Numeric formats with separators (`@07022026` follows your locale when ambiguous).',
                        '`@2026-02-01..2026-02-07` Match an inclusive day range (open ends supported).',
                        '`@c:...` or `@m:...` Target created or modified date.',
                        '`-@...` Exclude a date match.'
                    ]
                },
                omnisearch: {
                    title: 'Omnisearch',
                    items: [
                        'The query is sent to the Omnisearch plugin and follows Omnisearch query syntax. Filter search tokens such as `#tag`, `.property`, and `@date` have no special meaning.',
                        'When a folder is selected, `path:"<folder>/"` is appended to the query so Omnisearch matches inside that folder and its subfolders. Queries that already contain `path:` are sent unchanged.',
                        'Omnisearch returns at most 50 results ranked by relevance. Searches with more matches omit the lower-ranked notes.',
                        'Folder scoping with non-ASCII folder paths requires Omnisearch 1.30.0 or later. Older versions search the whole vault, and results are filtered to the folder afterward.',
                        'Queries with fewer than 3 characters can be slow in large vaults.',
                        'Note previews show Omnisearch excerpts instead of the default preview text.'
                    ]
                }
            }
        }
    },

    // Context menus
    contextMenu: {
        file: {
            openInNewTab: 'Open in new tab',
            openToRight: 'Open to the right',
            openInNewWindow: 'Open in new window',
            openMultipleInNewTabs: 'Open {count} notes in new tabs',
            openMultipleFilesInNewTabs: 'Open {count} files in new tabs',
            openMultipleToRight: 'Open {count} notes to the right',
            openMultipleFilesToRight: 'Open {count} files to the right',
            openMultipleInNewWindows: 'Open {count} notes in new windows',
            openMultipleFilesInNewWindows: 'Open {count} files in new windows',
            pinNote: 'Pin note',
            pinFile: 'Pin file',
            unpinNote: 'Unpin note',
            unpinFile: 'Unpin file',
            pinMultipleNotes: 'Pin {count} notes',
            pinMultipleFiles: 'Pin {count} files',
            unpinMultipleNotes: 'Unpin {count} notes',
            unpinMultipleFiles: 'Unpin {count} files',
            duplicateNote: 'Duplicate note',
            duplicateFile: 'Duplicate file',
            duplicateMultipleNotes: 'Duplicate {count} notes',
            duplicateMultipleFiles: 'Duplicate {count} files',
            openVersionHistory: 'Open version history',
            revealInFolder: 'Reveal in folder',
            revealInFinder: 'Reveal in Finder',
            showInExplorer: 'Show in system explorer',
            openInDefaultApp: 'Open in default app',
            renameNote: 'Rename note',
            renameFile: 'Rename file',
            deleteNote: 'Delete note',
            deleteFile: 'Delete file',
            setCalendarHighlight: 'Set highlight',
            removeCalendarHighlight: 'Remove highlight',
            deleteMultipleNotes: 'Delete {count} notes',
            deleteMultipleFiles: 'Delete {count} files',
            moveNoteToFolder: 'Move note to...',
            moveFileToFolder: 'Move file to...',
            moveMultipleNotesToFolder: 'Move {count} notes to...',
            moveMultipleFilesToFolder: 'Move {count} files to...',
            mergeNotes: 'Merge {count} notes...',
            mergeNotesInGroup: 'Merge notes in group...',
            setManualSortGroupHeader: 'Set group header',
            changeManualSortGroupHeader: 'Change group header',
            manualSortGroupHeader: {
                title: 'Group header',
                copyStyle: 'Copy header style',
                pasteStyle: 'Paste header style',
                remove: 'Remove group header'
            },
            addTag: 'Add tag',
            addPropertyKey: 'Set property',
            removeTag: 'Remove tag',
            removeAllTags: 'Remove all tags',
            changeIcon: 'Change icon',
            changeColor: 'Change color'
        },
        folder: {
            newNote: 'New note',
            newNoteFromTemplate: 'New note from template',
            newFolder: 'New folder',
            newCanvas: 'New canvas',
            newBase: 'New base',
            newDrawing: 'New drawing',
            newExcalidrawDrawing: 'New Excalidraw drawing',
            newTldrawDrawing: 'New Tldraw drawing',
            duplicateFolder: 'Duplicate folder',
            searchInFolder: 'Search in folder',
            createFolderNote: 'Create folder note',
            setFolderTemplate: 'Set folder template...',
            changeFolderTemplate: 'Change folder template...',
            removeFolderTemplate: 'Remove folder template',
            detachFolderNote: 'Detach folder note',
            deleteFolderNote: 'Delete folder note',
            changeIcon: 'Change icon',
            changeColor: 'Change color',
            changeBackground: 'Change background',
            excludeFolder: 'Hide folder',
            unhideFolder: 'Unhide folder',
            hideRootFolder: 'Hide root folder',
            showRootFolder: 'Show root folder',
            excludeFromDescendants: 'Hide from parents',
            includeInDescendants: 'Show in parents',
            hiddenFromParentsIndicator: 'Hidden from parent folder lists',
            moveFolder: 'Move folder to...',
            renameFolder: 'Rename folder',
            deleteFolder: 'Delete folder'
        },
        tag: {
            changeIcon: 'Change icon',
            changeColor: 'Change color',
            changeBackground: 'Change background',
            showTag: 'Show tag',
            hideTag: 'Hide tag'
        },
        property: {
            addKey: 'Configure property keys',
            renameKey: 'Rename property',
            deleteKey: 'Delete property'
        },
        navigation: {
            addSeparator: 'Add separator',
            removeSeparator: 'Remove separator'
        },
        copy: {
            title: 'Copy',
            name: 'name',
            noteLink: 'note link',
            fileLink: 'file link',
            noteLinkAsFootnote: 'note link as footnote',
            fileLinkAsFootnote: 'file link as footnote',
            noteEmbed: 'note embed',
            fileEmbed: 'file embed',
            obsidianUrl: 'Obsidian URL',
            pathFromVaultFolder: 'path from vault folder',
            pathFromSystemRoot: 'path from system root'
        },
        style: {
            title: 'Style',
            copy: 'Copy style',
            paste: 'Paste style',
            removeIcon: 'Remove icon',
            removeColor: 'Remove color',
            removeBackground: 'Remove background',
            clear: 'Clear style'
        }
    },

    // Folder appearance menu
    folderAppearance: {
        appearance: 'Appearance',
        sortBy: 'Sort by',
        standardPreset: 'Standard',
        compactPreset: 'Compact',
        defaultSuffix: '(default)',
        defaultLabel: 'Default',
        titleRows: {
            label: 'Title rows',
            option: (rows: number) => `${rows} title row${rows === 1 ? '' : 's'}`
        },
        previewRows: {
            label: 'Preview rows',
            none: 'None',
            option: (rows: number) => `${rows} preview row${rows === 1 ? '' : 's'}`
        },
        groupBy: 'Group by',
        tags: 'Tags',
        properties: 'Properties',
        tasks: 'Tasks',
        date: 'Date',
        parentFolder: 'Parent folder',
        textCount: {
            label: 'Text count',
            options: {
                none: 'None',
                words: 'Word',
                characters: 'Character',
                both: 'Word and character'
            }
        },
        resetAppearance: 'Reset appearance',
        openPluginSettings: 'Open plugin settings…'
    },

    // Modal dialogs
    modals: {
        bulkApply: {
            applyButton: 'Apply',
            applySortAndGroupTitle: (target: string) => `Apply sort and group to ${target}?`,
            applyAppearanceTitle: (target: string) => `Apply appearance to ${target}?`,
            resetAppearanceTitle: (target: string) => `Reset appearance in ${target}?`,
            applyAppearanceMessage: (count: number, replacedCount: number) =>
                `Appearance will change for ${count} ${count === 1 ? 'item' : 'items'}. Existing custom appearances replaced: ${replacedCount}. Saved appearance preferences are copied once; sort and grouping are preserved. Future changes and new descendants are not linked.`,
            resetAppearanceMessage: (count: number) =>
                `Appearance will be reset for ${count} ${count === 1 ? 'item' : 'items'}. Sort and grouping are preserved. This is a one-time change; future changes and new descendants are not linked.`,
            affectedCountMessage: (count: number) => `Existing overrides that will change: ${count}.`
        },
        manualSortConfirm: {
            propertySortTitle: 'Use manual sort?',
            propertySortMessage: (property: string, count: number) =>
                `This switches the current view to manual sort using "${property}". Editing the order writes numeric index values to that property in ${count} ${count === 1 ? 'note' : 'notes'} as needed.`,
            propertySortConfirmButton: 'Use manual sort',
            removePropertyTitle: 'Remove sort property?',
            removePropertyMessage: (property: string, count: number) =>
                `This removes "${property}" from ${count} ${count === 1 ? 'note' : 'notes'} in the current list. Manual sort order will be cleared for those notes.`,
            removePropertyConfirmButton: 'Remove property',
            compactTitle: 'Compact index values?',
            compactMessage: (count: number) =>
                `This reorder needs more numeric space. ${count} ${count === 1 ? 'note' : 'notes'} will receive new index values.`,
            compactConfirmButton: 'Compact index values'
        },
        manualSortGroupHeader: {
            title: 'Set group header',
            titleLabel: 'Title',
            placeholder: 'Group header',
            icon: 'Icon',
            color: 'Color',
            wordCount: 'Show word count',
            wordCountTarget: 'Target word count',
            wordCountTargetPlaceholder: '10,000',
            wordCountTargetDescription:
                'When this field is empty, the group goal uses the target property set in Settings > File display > Word and character count. Override it by setting a target value for this group.',
            description: 'Customize the group header for this note. Leave the title empty to remove the header.'
        },
        mergeNotes: {
            title: 'Merge notes',
            summary: 'Create one note from {count} notes in {folder}.',
            frontmatterRule: 'Frontmatter from the first note is kept. Frontmatter from the other notes is removed.',
            crossFolderWarning: 'Source notes are in different folders. Relative links and embeds may stop working in the merged note.',
            outputName: 'Output name',
            outputNameDesc: 'The merged note is created in the folder shown above.',
            outputNamePlaceholder: 'Merged notes',
            separator: 'Separator',
            separatorDesc: 'Inserted between notes.',
            separatorOptions: {
                none: 'None',
                blankLine: 'Blank line',
                horizontalRule: 'Horizontal rule',
                heading: 'Heading with note title'
            },
            moveSourcesToTrash: 'Move source notes to trash after merging',
            mergeButton: 'Merge'
        },
        navRainbowThemes: {
            title: 'Rainbow themes',
            builtInHeading: 'Built-in themes',
            customHeading: 'Custom themes',
            noCustomThemes: 'Duplicate a built-in theme or create a new theme.',
            newTheme: 'New theme',
            defaultName: 'Custom theme',
            copyName: (name: string) => `${name} copy`,
            duplicate: 'Duplicate',
            edit: 'Edit',
            deleteTitle: 'Delete rainbow theme',
            deleteMessage: (name: string) => `Delete "${name}"? Sections that use it are set to None.`,
            builtInNames: {
                rainbow: 'Rainbow',
                'color-cycle': 'Color cycle',
                pastel: 'Pastel',
                fire: 'Fire',
                ice: 'Ice',
                ocean: 'Ocean',
                forest: 'Forest',
                sunset: 'Sunset',
                '70s': '70s',
                '80s': '80s'
            }
        },
        navRainbowThemeEditor: {
            newTitle: 'New rainbow theme',
            editTitle: 'Edit rainbow theme',
            name: 'Name',
            transitionStyle: {
                name: 'Transition style',
                desc: 'Interpolation used between the colors.',
                options: {
                    hue: 'Hue',
                    rgb: 'RGB'
                }
            },
            consistentBrightness: {
                name: 'Consistent brightness across hues',
                desc: 'Interpolates brightness between the colors during hue transitions.'
            },
            separateDarkColors: {
                name: 'Separate light and dark mode colors',
                desc: 'Use different colors for light mode and dark mode.'
            },
            colors: 'Colors',
            addColor: 'Add color',
            removeColor: 'Remove color',
            reverseColors: 'Reverse colors',
            colorStop: (index: number) => `Color ${index}`,
            position: 'Position',
            preview: 'Preview',
            previewItem: (index: number) => `Folder ${index}`
        },
        iconPicker: {
            searchPlaceholder: 'Search icons...',
            recentlyUsedHeader: 'Recently used',
            emptyStateSearch: 'Start typing to search icons',
            emptyStateNoResults: 'No icons found',
            showingResultsInfo: 'Showing 50 of {count} results. Type more to narrow down.',
            emojiInstructions: 'Type or paste any emoji to use it as an icon',
            removeIcon: 'Remove icon',
            removeFromRecents: 'Remove from recent icons',
            allTabLabel: 'All'
        },
        fileIconRuleEditor: {
            addRuleAria: 'Add rule'
        },
        interfaceIcons: {
            title: 'Interface icons',
            fileItemsSection: 'File items',
            items: {
                'nav-shortcuts': 'Shortcuts',
                'nav-recent-files': 'Recent files',
                'nav-expand-all': 'Expand all',
                'nav-collapse-all': 'Collapse all',
                'nav-calendar': 'Calendar',
                'nav-tree-expand': 'Tree chevron: expand',
                'nav-tree-collapse': 'Tree chevron: collapse',
                'nav-hidden-items': 'Hidden items',
                'nav-root-reorder': 'Reorder root folders',
                'nav-new-folder': 'New folder',
                'nav-show-single-pane': 'Show single pane',
                'nav-show-dual-pane': 'Show dual panes',
                'nav-profile-chevron': 'Profile menu chevron',
                'list-search': 'Search',
                'list-reveal-file': 'Reveal file',
                'list-descendants': 'Notes from subfolders',
                'list-expand-all': 'Expand all groups',
                'list-collapse-all': 'Collapse all groups',
                'list-sort-ascending': 'Sort order: ascending',
                'list-sort-descending': 'Sort order: descending',
                'list-sort-modified': 'Sort by edited date',
                'list-sort-created': 'Sort by created date',
                'list-sort-title': 'Sort by title',
                'list-sort-filename': 'Sort by file name',
                'list-sort-property': 'Sort by property',
                'list-appearance': 'Change appearance',
                'list-new-note': 'New note',
                'list-pinned': 'Pinned notes',
                'nav-folder-open': 'Folder open',
                'nav-folder-closed': 'Folder closed',
                'nav-tags': 'Tags',
                'nav-tag': 'Tag',
                'nav-properties': 'Properties',
                'nav-property': 'Property',
                'nav-property-value': 'Value',
                'file-unfinished-task': 'Tasks',
                'file-word-count': 'Word count',
                'file-character-count': 'Character count'
            }
        },
        colorPicker: {
            currentColor: 'Current',
            newColor: 'New',
            paletteDefault: 'Default',
            paletteCustom: 'Custom',
            copyColors: 'Copy color',
            colorsCopied: 'Color copied to clipboard',
            pasteColors: 'Paste color',
            pasteClipboardError: 'Could not read clipboard',
            pasteInvalidFormat: 'Expected a hex color value',
            colorsPasted: 'Color pasted successfully',
            resetUserColors: 'Clear custom colors',
            clearCustomColorsConfirm: 'Remove all custom colors?',
            userColorSlot: 'Color {slot}',
            recentColors: 'Recent colors',
            clearRecentColors: 'Clear recent colors',
            removeRecentColor: 'Remove color',
            apply: 'Apply',
            pickerLabel: 'Picker',
            hexLabel: 'HEX',
            hexInputLabel: 'Hex color value',
            saturationValueArea: 'Saturation and brightness',
            hueSlider: 'Hue',
            alphaSlider: 'Transparency'
        },
        appearance: {
            tabIcon: 'Icon',
            tabColor: 'Color',
            tabBackground: 'Background',
            resetIcon: 'Remove icon',
            resetColor: 'Remove color',
            resetBackground: 'Remove background',
            clear: 'Clear style',
            apply: 'Apply'
        },
        selectVaultProfile: {
            title: 'Select vault profile',
            currentBadge: 'Active',
            emptyState: 'No vault profiles available.'
        },
        tagOperation: {
            renameTitle: 'Rename tag {tag}',
            deleteTitle: 'Delete tag {tag}',
            newTagPrompt: 'New tag name',
            newTagPlaceholder: 'Enter new tag name',
            renameWarning: 'Renaming tag {oldTag} will modify {count} {files}.',
            deleteWarning: 'Deleting tag {tag} will modify {count} {files}.',
            modificationWarning: 'This will update file modification dates.',
            affectedFiles: 'Affected files:',
            andMore: '...and {count} more',
            confirmRename: 'Rename tag',
            renameUnchanged: '{tag} unchanged',
            renameNoChanges: '{oldTag} → {newTag} ({countLabel})',
            renameBatchNotFinalized: 'Renamed {renamed}/{total}. Not updated: {notUpdated}. Metadata and shortcuts were not updated.',
            invalidTagName: 'Enter a valid tag name.',
            inlineParsingWarning: {
                title: 'Inline tag compatibility',
                message: '{tag} contains characters that Obsidian cannot parse in inline tags. Frontmatter tags are not affected.',
                confirm: 'Use anyway'
            },
            descendantRenameError: 'Cannot move a tag into itself or a descendant.',
            confirmDelete: 'Delete tag',
            deleteBatchNotFinalized: 'Removed from {removed}/{total}. Not updated: {notUpdated}. Metadata and shortcuts were not updated.',
            checkConsoleForDetails: 'Check console for details.',
            file: 'file',
            files: 'files'
        },
        propertyOperation: {
            renameTitle: 'Rename property {property}',
            deleteTitle: 'Delete property {property}',
            newKeyPrompt: 'New property name',
            newKeyPlaceholder: 'Enter new property name',
            renameWarning: 'Renaming property {property} will modify {count} {files}.',
            renameConflictWarning:
                'Property {newKey} already exists in {count} {files}. Renaming {oldKey} will replace existing {newKey} values.',
            deleteWarning: 'Deleting property {property} will modify {count} {files}.',
            confirmRename: 'Rename property',
            confirmDelete: 'Delete property',
            renameNoChanges: '{oldKey} → {newKey} (no changes)',
            renameSettingsUpdateFailed: 'Renamed property {oldKey} → {newKey}. Failed to update settings.',
            deleteSingleSuccess: 'Deleted property {property} from 1 note',
            deleteMultipleSuccess: 'Deleted property {property} from {count} notes',
            deleteSettingsUpdateFailed: 'Deleted property {property}. Failed to update settings.',
            invalidKeyName: 'Enter a valid property name.'
        },
        fileSystem: {
            newFolderTitle: 'New folder',
            renameFolderTitle: 'Rename folder',
            renameFileTitle: 'Rename file',
            deleteFolderTitle: "Delete '{name}'?",
            deleteFileTitle: "Delete '{name}'?",
            deleteFileAttachmentsTitle: 'Delete file attachments?',
            moveFileConflictTitle: 'Move conflict',
            folderNamePrompt: 'Enter folder name:',
            hideInOtherVaultProfiles: 'Hide in other vault profiles',
            renamePrompt: 'Enter new name:',
            renameVaultTitle: 'Change vault display name',
            renameVaultPrompt: 'Enter custom display name (leave empty to use default):',
            deleteFolderConfirm: 'Are you sure you want to delete this folder and all its contents?',
            deleteFileConfirm: 'Are you sure you want to delete this file?',
            deleteFileAttachmentsDescriptionSingle: 'This attachment is no longer used in any notes. Would you like to delete it?',
            deleteFileAttachmentsDescriptionMultiple: 'These attachments are no longer used in any notes. Would you like to delete them?',
            deleteFileAttachmentsViewFileTreeAriaLabel: 'File tree',
            deleteFileAttachmentsViewGalleryAriaLabel: 'Gallery',
            moveFileConflictDescriptionSingle: 'A file conflict was found in "{folder}".',
            moveFileConflictDescriptionMultiple: '{count} file conflicts were found in "{folder}".',
            moveFileConflictAffectedFiles: 'Affected files',
            moveFileConflictItem: '"{name}" -> "{suggested}"{renameOnly}',
            moveFileConflictRenameOnly: '(rename only)',
            moveFileConflictRename: 'Rename',
            moveFileConflictOverwrite: 'Overwrite',
            removeAllTagsTitle: 'Remove all tags',
            removeAllTagsFromNote: 'Are you sure you want to remove all tags from this note?',
            removeAllTagsFromNotes: 'Are you sure you want to remove all tags from {count} notes?'
        },
        folderNoteType: {
            title: 'Select folder note type',
            folderLabel: 'Folder: {name}'
        },
        folderSuggest: {
            placeholder: (name: string) => `Move ${name} to folder...`,
            multipleFilesLabel: (count: number) => `${count} files`,
            navigatePlaceholder: 'Navigate to folder...',
            instructions: {
                navigate: 'to navigate',
                move: 'to move',
                select: 'to select',
                dismiss: 'to dismiss'
            }
        },
        homepage: {
            placeholder: 'Search files...',
            instructions: {
                navigate: 'to navigate',
                select: 'to set homepage',
                dismiss: 'to dismiss'
            }
        },
        templateCommand: {
            titleAdd: 'Add command',
            titleEdit: 'Edit command',
            name: 'Command name',
            namePlaceholder: 'New meeting note',
            template: 'Template',
            templateDesc: 'Optional. Without a template, the folder template of the target folder applies when one is set.',
            templatePlaceholder: 'Templates/Meeting.md',
            fileNameFormat: 'File name format',
            fileNameFormatDesc:
                'Tokens such as {{date:YYYYMMDD}} and {{prompt:Title}} are replaced when the command runs. Each prompt asks for a value, and the same label in the template receives the same value. {{number}} is one higher than the highest number used by notes in the folder with the same name pattern, and {{number:00}} pads it with zeros. The template can use {{number}} as well, and {{title}} inserts the generated file name.',
            fileNameFormatPlaceholder: '{{date:YYYYMMDD}} {{prompt:Title}}',
            location: 'Location',
            folder: 'Folder',
            folderPlaceholder: 'Meetings',
            icon: 'Icon',
            placement: 'Button',
            placementNone: 'None',
            placementRibbon: 'Ribbon',
            placementTabBar: 'Tab bar'
        },
        templateFile: {
            placeholder: 'Search templates...',
            instructions: {
                navigate: 'to navigate',
                select: 'to select template',
                dismiss: 'to dismiss'
            }
        },
        navigationBanner: {
            placeholder: 'Search images...',
            svgMissingDimensions: 'The selected SVG does not define a width, height, or viewBox.',
            instructions: {
                navigate: 'to navigate',
                select: 'to set banner',
                dismiss: 'to dismiss'
            }
        },
        tagSuggest: {
            navigatePlaceholder: 'Navigate to tag...',
            addPlaceholder: 'Search for tag to add...',
            removePlaceholder: 'Select tag to remove...',
            createNewTag: 'Create new tag: #{tag}',
            instructions: {
                navigate: 'to navigate',
                select: 'to select',
                dismiss: 'to dismiss',
                add: 'to add tag',
                remove: 'to remove tag'
            }
        },
        propertySuggest: {
            placeholder: 'Select property key...',
            navigatePlaceholder: 'Navigate to property...',
            instructions: {
                navigate: 'to navigate',
                select: 'to add property',
                dismiss: 'to dismiss'
            }
        },
        propertyKeyVisibility: {
            title: 'Property key visibility',
            description:
                'Control where property values are shown. The columns correspond to the navigation pane, list pane, and file context menu. Use the bottom row to toggle all rows in a column.',
            searchPlaceholder: 'Search property keys...',
            propertyColumnLabel: 'Property',
            showInNavigation: 'Show in navigation',
            showInList: 'Show in list',
            showInFileMenu: 'Show in file menu',
            toggleAllInNavigation: 'Toggle all in navigation',
            toggleAllInList: 'Toggle all in list',
            toggleAllInFileMenu: 'Toggle all in file menu',
            applyButton: 'Apply',
            emptyState: 'No property keys found.'
        },
        welcome: {
            title: 'Welcome to {pluginName}',
            introText:
                'Hello and a warm welcome to Notebook Navigator, a better file browser and calendar for Obsidian. Before you get started I really recommend that you watch at least the first three chapters in the video below, Mastering Notebook Navigator. It gives you an introduction to how the two panes work and how you can get up to speed quickly.',
            continueText:
                'Then if you have another ten minutes, keep watching the first-run setup and everyday loop chapters. This gives you everything to get started, and you can then go back and watch more details later. You will find a link to the video in the top of Notebook Navigator settings.',
            thanksText: 'Have fun using Notebook Navigator!',
            videoAlt: 'Mastering Notebook Navigator 3',
            openVideoButton: 'Play video',
            closeButton: 'Maybe later'
        }
    },
    // File system operations
    fileSystem: {
        errors: {
            createFolder: 'Failed to create folder: {error}',
            createFile: 'Failed to create file: {error}',
            renameFolder: 'Failed to rename folder: {error}',
            renameFolderNoteConflict: 'Cannot rename: "{name}" already exists in this folder',
            renameFile: 'Failed to rename file: {error}',
            deleteFolder: 'Failed to delete folder: {error}',
            deleteFile: 'Failed to delete file: {error}',
            deleteAttachments: 'Failed to delete attachments: {error}',
            mergeNotes: 'Failed to merge notes: {error}',
            mergeNotesOpenOutput: 'Merged note created as {name}, but it could not be opened: {error}. Source notes were left unchanged.',
            mergeNotesOpenSkipped: 'Another file open request took precedence.',
            mergeNotesTrashSources: 'Merged note created. Failed to move {count} source notes to trash.',
            duplicateNote: 'Failed to duplicate note: {error}',
            duplicateFolder: 'Failed to duplicate folder: {error}',
            openVersionHistory: 'Failed to open version history: {error}',
            versionHistoryNotFound: 'Version history command not found. Ensure Obsidian Sync is enabled.',
            revealInExplorer: 'Failed to reveal file in system explorer: {error}',
            openInDefaultApp: 'Failed to open in default app: {error}',
            openInDefaultAppNotAvailable: 'Open in default app is not available on this platform',
            folderNoteAlreadyExists: 'Folder note already exists',
            folderAlreadyExists: 'Folder "{name}" already exists',
            folderNotesDisabled: 'Enable folder notes in settings to convert files',
            folderNoteAlreadyLinked: 'This file already acts as a folder note',
            folderNoteNotFound: 'No folder note in selected folder',
            folderNoteUnsupportedExtension: 'Unsupported file extension: {extension}',
            folderNoteMoveFailed: 'Failed to move file during conversion: {error}',
            folderNoteRenameConflict: 'A file named "{name}" already exists in the folder',
            folderNoteConversionFailed: 'Failed to convert file to folder note',
            folderNoteConversionFailedWithReason: 'Failed to convert file to folder note: {error}',
            folderNoteOpenFailed: 'Converted file but failed to open folder note: {error}',
            failedToDeleteFile: 'Failed to delete {name}: {error}',
            failedToDeleteMultipleFiles: 'Failed to delete {count} files',
            versionHistoryNotAvailable: 'Version history service not available',
            drawingAlreadyExists: 'A drawing with this name already exists',
            failedToCreateDrawing: 'Failed to create drawing',
            noFolderSelected: 'No folder is selected in Notebook Navigator',
            noFileSelected: 'No file is selected'
        },
        warnings: {
            linkBreakingNameCharacters: 'This name includes characters that break Obsidian links: #, |, ^, %%, [[, ]].',
            forbiddenNameCharactersAllPlatforms: 'Names cannot start with a period or include : or /.',
            forbiddenNameCharactersWindows: 'Windows-reserved characters are not allowed: <, >, ", \\, |, ?, *.'
        },
        notices: {
            folderExcludedFromDescendants: 'Hidden from parent folder lists: {name}',
            folderIncludedInDescendants: 'Shown in parent folder lists: {name}',
            mergeNotes: 'Merged {count} notes into {name}'
        },
        notifications: {
            deletedMultipleFiles: 'Deleted {count} files',
            movedMultipleFiles: 'Moved {count} files to {folder}',
            folderNoteConversionSuccess: 'Converted file to folder note in "{name}"',
            folderMoved: 'Moved folder "{name}"',
            deepLinkCopied: 'Obsidian URL copied to clipboard',
            nameCopied: 'Name copied to clipboard',
            pathCopied: 'Path copied to clipboard',
            relativePathCopied: 'Relative path copied to clipboard',
            linkCopied: 'Link copied to clipboard',
            footnoteLinkCopied: 'Footnote link copied to clipboard',
            embedLinkCopied: 'Embed link copied to clipboard',
            tagAddedToNote: 'Added tag to 1 note',
            tagAddedToNotes: 'Added tag to {count} notes',
            tagRemovedFromNote: 'Removed tag from 1 note',
            tagRemovedFromNotes: 'Removed tag from {count} notes',
            tagsClearedFromNote: 'Cleared all tags from 1 note',
            tagsClearedFromNotes: 'Cleared all tags from {count} notes',
            noTagsToRemove: 'No tags to remove',
            noFilesSelected: 'No files selected',
            mergeNotesRequireMultipleMarkdown: 'Select at least two Markdown notes to merge',
            tagOperationsNotAvailable: 'Tag operations not available',
            propertyOperationsNotAvailable: 'Property operations not available',
            tagsRequireMarkdown: 'Tags are only supported on Markdown notes',
            propertiesRequireMarkdown: 'Properties are only supported on Markdown notes',
            propertySetOnNote: 'Updated property on 1 note',
            propertySetOnNotes: 'Updated property on {count} notes',
            manualSortPropertyRemovedFromNote: 'Removed sort property from 1 note',
            manualSortPropertyRemovedFromNotes: 'Removed sort property from {count} notes',
            iconPackDownloaded: '{provider} downloaded',
            iconPackUpdated: '{provider} updated ({version})',
            iconPackRemoved: '{provider} removed',
            iconPackLoadFailed: 'Failed to load {provider}',
            hiddenFileReveal: 'File is hidden. Enable "Show hidden items" to display it'
        },
        confirmations: {
            deleteMultipleFiles: 'Are you sure you want to delete {count} files?',
            deleteConfirmation: 'This action cannot be undone.'
        },
        defaultNames: {
            untitled: 'Untitled'
        }
    },

    // Drag and drop operations
    dragDrop: {
        errors: {
            cannotMoveIntoSelf: 'Cannot move a folder into itself or a subfolder.',
            itemAlreadyExists: 'An item named "{name}" already exists in this location.',
            failedToMove: 'Failed to move: {error}',
            failedToCopy: 'Failed to copy "{name}": {error}',
            failedToAddTag: 'Failed to add tag "{tag}"',
            failedToSetProperty: 'Failed to update property: {error}',
            failedToClearTags: 'Failed to clear tags',
            failedToMoveFolder: 'Failed to move folder "{name}"',
            failedToImportFiles: 'Failed to import: {names}'
        },
        notifications: {
            filesAlreadyExist: '{count} files already exist in destination',
            filesAlreadyHaveTag: '{count} files already have this tag or a more specific one',
            filesAlreadyHaveProperty: '{count} files already have this property',
            noTagsToClear: 'No tags to clear',
            fileImported: 'Imported 1 file',
            filesImported: 'Imported {count} files',
            fileCopied: 'Copied 1 file',
            filesCopied: 'Copied {count} files'
        }
    },

    // Date grouping
    dateGroups: {
        future: 'Future',
        today: 'Today',
        yesterday: 'Yesterday',
        previous7Days: 'Previous 7 days',
        previous30Days: 'Previous 30 days'
    },

    // Plugin commands
    commands: {
        open: 'Open', // Command palette: Opens the Notebook Navigator view (English: Open)
        toggleLeftSidebar: 'Toggle left sidebar', // Command palette: Toggles left sidebar, opening Notebook Navigator when uncollapsing (English: Toggle left sidebar)
        openHomepage: 'Open homepage', // Command palette: Opens the Notebook Navigator view and loads the homepage file (English: Open homepage)
        openDailyNote: 'Open daily note',
        openWeeklyNote: 'Open weekly note',
        openMonthlyNote: 'Open monthly note',
        openQuarterlyNote: 'Open quarterly note',
        openYearlyNote: 'Open yearly note',
        openNextPeriodicNote: 'Open next periodic note',
        openPreviousPeriodicNote: 'Open previous periodic note',
        openParentPeriodicNote: 'Open parent periodic note',
        revealFile: 'Reveal file', // Command palette: Reveals and selects the currently active file in the navigator (English: Reveal file)
        search: 'Search', // Command palette: Toggle search in the file list (English: Search)
        searchVaultRoot: 'Search whole vault', // Command palette: Selects the vault root folder and focuses search with subfolders included (English: Search whole vault)
        toggleDualPane: 'Toggle dual pane layout', // Command palette: Toggles between single-pane and dual-pane layout (English: Toggle dual pane layout)
        toggleDualPaneOrientation: 'Toggle dual pane orientation', // Command palette: Toggles dual-pane orientation between horizontal and vertical (English: Toggle dual pane orientation)
        toggleCalendar: 'Toggle calendar', // Command palette: Toggles showing the calendar overlay in the navigation pane (English: Toggle calendar)
        selectVaultProfile: 'Select vault profile', // Command palette: Opens a modal to choose a different vault profile (English: Select vault profile)
        selectVaultProfile1: 'Select vault profile 1', // Command palette: Activates the first vault profile without opening the modal (English: Select vault profile 1)
        selectVaultProfile2: 'Select vault profile 2', // Command palette: Activates the second vault profile without opening the modal (English: Select vault profile 2)
        selectVaultProfile3: 'Select vault profile 3', // Command palette: Activates the third vault profile without opening the modal (English: Select vault profile 3)
        deleteFile: 'Delete files', // Command palette: Deletes the currently active file (English: Delete file)
        createNewNote: 'Create new note', // Command palette: Creates a new note in the currently selected folder (English: Create new note)
        createNewNoteFromTemplate: 'Create new note from template', // Command palette: Creates a new note from a template in the currently selected folder (English: Create new note from template)
        moveFiles: 'Move files', // Command palette: Move selected files to another folder (English: Move files)
        mergeNotes: 'Merge notes', // Command palette: Creates one note from selected Markdown notes (English: Merge notes)
        selectNextFile: 'Select next file', // Command palette: Selects the next file in the current view (English: Select next file)
        selectPreviousFile: 'Select previous file', // Command palette: Selects the previous file in the current view (English: Select previous file)
        navigateBack: 'Navigate back',
        navigateForward: 'Navigate forward',
        convertToFolderNote: 'Convert to folder note', // Command palette: Converts the active file into a folder note with a new folder (English: Convert to folder note)
        setAsFolderNote: 'Set as folder note', // Command palette: Renames the active file to its folder note name (English: Set as folder note)
        detachFolderNote: 'Detach folder note', // Command palette: Renames the active folder note to a new name (English: Detach folder note)
        pinAllFolderNotes: 'Pin all folder notes', // Command palette: Pins all folder notes to shortcuts (English: Pin all folder notes)
        navigateToFolder: 'Navigate to folder', // Command palette: Navigate to a folder using fuzzy search (English: Navigate to folder)
        navigateToTag: 'Navigate to tag', // Command palette: Navigate to a tag using fuzzy search (English: Navigate to tag)
        navigateToProperty: 'Navigate to property', // Command palette: Navigate to a property key or value using fuzzy search (English: Navigate to property)
        addShortcut: 'Add to shortcuts', // Command palette: Adds or removes the current file, folder, tag, or property from shortcuts (English: Add to shortcuts)
        openShortcut: 'Open shortcut {number}', // Command palette: Opens a shortcut by its position (English: Open shortcut {number})
        toggleDescendants: 'Toggle descendants', // Command palette: Toggles showing notes from descendants (English: Toggle descendants)
        toggleHidden: 'Toggle hidden folders, tags, and notes', // Command palette: Toggles showing hidden items (English: Toggle hidden items)
        toggleTagSort: 'Toggle tag sort order', // Command palette: Toggles between alphabetical and frequency tag sorting (English: Toggle tag sort order)
        toggleTagsBySelection: 'Toggle tags by selection',
        togglePropertiesBySelection: 'Toggle properties by selection',
        toggleCompactMode: 'Toggle compact mode', // Command palette: Toggles list mode between standard and compact (English: Toggle compact mode)
        togglePinnedSection: 'Toggle pinned section',
        collapseExpand: 'Collapse / expand all navigation items', // Command palette: Collapse or expand all folders and tags (English: Collapse / expand all navigation items)
        collapseExpandListGroups: 'Collapse / expand all list groups',
        collapseExpandSelectedItem: 'Collapse / expand selected item', // Command palette: Collapse or expand the selected navigation item (English: Collapse / expand selected item)
        addTag: 'Add tag to selected files', // Command palette: Opens a dialog to add a tag to selected files (English: Add tag to selected files)
        setProperty: 'Set property on selected files', // Command palette: Opens a fuzzy dialog to set a property on selected files (English: Set property on selected files)
        removeTag: 'Remove tag from selected files', // Command palette: Opens a dialog to remove a tag from selected files (English: Remove tag from selected files)
        removeAllTags: 'Remove all tags from selected files', // Command palette: Removes all tags from selected files (English: Remove all tags from selected files)
        openAllFiles: 'Open all files', // Command palette: Opens all files in the current folder or tag (English: Open all files)
        rebuildCache: 'Rebuild cache', // Command palette: Rebuilds the local Notebook Navigator cache (English: Rebuild cache)
        restoreDefaultSettings: 'Restore default settings' // Command palette: Replaces the settings file with defaults after startup was aborted (English: Restore default settings)
    },

    // Plugin UI
    plugin: {
        viewName: 'Notebook Navigator', // Name shown in the view header/tab (English: Notebook Navigator)
        calendarViewName: 'Calendar', // Name shown in the view header/tab
        folderNoteSidebarViewName: 'Folder note', // Name shown in the folder note sidebar tab
        ribbonTooltip: 'Notebook Navigator', // Tooltip for the ribbon icon in the left sidebar (English: Notebook Navigator)
        revealInNavigator: 'Reveal in Notebook Navigator', // Context menu item to reveal a file in the navigator (English: Reveal in Notebook Navigator)
        settingsUnavailableNotice:
            'Notebook Navigator could not read its settings and did not start. If your vault is syncing, restart Obsidian after the sync completes. To start over with default settings, run the command "Restore default settings".', // Notice shown when startup is aborted because the settings file is missing or cannot be read
        settingsMissingConfirm: {
            title: 'Start with default settings?', // Title of the dialog shown when the plugin is enabled while its settings file is missing
            messageRecentInstall:
                'Notebook Navigator was just installed and has no settings file. If this is a new install or a reinstall, continue with default settings. If your settings come from a sync service, cancel, wait for the sync to complete, and restart Obsidian.', // Dialog message when the plugin folder was written recently
            messageExistingInstall:
                'Notebook Navigator has been installed on this device for a while, but its settings file is missing. If your vault is still syncing, cancel, wait for the sync to complete, and restart Obsidian to keep your existing settings. Continue only to start over with default settings.', // Dialog message when the plugin folder has existed for a while
            confirmButton: 'Use default settings' // Confirm button label in the missing-settings dialog
        },
        settingsRecovery: {
            confirmTitle: 'Restore default settings', // Title of the confirmation dialog for the settings recovery command
            confirmMessage:
                'This replaces the Notebook Navigator settings file with default settings. If your vault is still syncing, the restored defaults can overwrite the settings stored on your other devices. A readable settings file is first copied to a timestamped backup in the plugin folder.', // Body of the confirmation dialog for the settings recovery command
            confirmButton: 'Restore defaults', // Confirm button label in the settings recovery dialog
            failedNotice: 'Could not complete settings recovery. Local preferences were kept.', // Notice shown when settings recovery cannot be completed
            completedNotice: 'Default settings restored. Restart Obsidian to finish.' // Notice shown after the settings file was replaced with defaults
        }
    },

    // Tooltips
    tooltips: {
        lastModifiedAt: 'Last modified at',
        createdAt: 'Created at',
        file: 'file',
        files: 'files',
        folder: 'folder',
        folders: 'folders',
        wordCount: 'Word count',
        unfinishedTasks: 'Unfinished tasks'
    },

    fileCounts: {
        words: '{count} words',
        characters: '{count} chars',
        separator: ' · '
    },

    // Settings
    settings: {
        changeDefaultSettings: 'Change default settings',
        metadataReport: {
            exportSuccess: 'Failed metadata report exported to: {filename}',
            exportFailed: 'Failed to export metadata report'
        },
        index: {
            groups: {
                about: 'About'
            }
        },
        pageGroups: {
            configuration: 'Configuration',
            navigationPane: 'Navigation pane',
            listPane: 'List pane',
            calendarAndTools: 'Calendar and tools'
        },
        pages: {
            displayFilters: {
                label: 'Display filters',
                description: 'Hidden folders, tags, files, file tags, and property rules.'
            },
            appearanceAndBehavior: {
                label: 'Appearance & behavior',
                description: 'Behavior, keyboard navigation, mouse buttons, dual pane, appearance, and formatting.',
                groups: {
                    startup: 'Startup',
                    keyboardNavigation: 'Keyboard navigation',
                    multiSelection: 'Multi-selection',
                    mouseButtons: 'Mouse buttons',
                    dualPane: 'Dual pane',
                    desktopAppearance: 'Desktop appearance',
                    mobileAppearance: 'Mobile appearance',
                    appearance: 'Appearance',
                    icons: 'Icons',
                    formatting: 'Formatting'
                }
            },
            navigationPane: {
                label: 'Navigation pane',
                description: 'Layout, appearance, file counts, collapse behavior, and rainbow colors.',
                groups: {
                    appearance: 'Appearance',
                    banner: 'Banner',
                    collapseItems: 'Collapse items',
                    dragAndDrop: 'Drag and drop',
                    fileCounts: 'File counts',
                    rainbowColors: 'Rainbow colors'
                }
            },
            shortcutsAndRecentFiles: {
                label: 'Shortcuts & recent files',
                description: 'Shortcut visibility, badges, recent files, and pinned items.',
                groups: {
                    shortcuts: 'Shortcuts',
                    recentFiles: 'Recent files'
                }
            },
            foldersAndFolderNotes: {
                label: 'Folders & folder notes',
                description: 'Folder display, folder notes, folder note templates, and folder note behavior.',
                groups: {
                    folders: 'Folders',
                    folderNotes: 'Folder notes',
                    folderNoteFiles: 'Folder note files'
                }
            },
            tagsAndProperties: {
                label: 'Tags & properties',
                description: 'Tag and property sections, icons, sorting, scope, and inheritance.',
                groups: {
                    tags: 'Tags',
                    properties: 'Properties'
                }
            },
            listPane: {
                label: 'List pane',
                description: 'Sorting, grouping, list modes, pinned notes, and drawing previews.',
                groups: {
                    appearance: 'Appearance',
                    sortAndGroup: 'Sort & group',
                    groupHeaders: 'Group headers',
                    manualSort: 'Manual sort',
                    pinnedNotes: 'Pinned notes',
                    behavior: 'Behavior',
                    drawingPreviews: 'Drawing previews'
                }
            },
            fileOperations: {
                label: 'File operations & templates',
                description: 'Templates, create note commands, delete confirmations, attachments, and file move conflict behavior.',
                groups: {
                    templates: 'Templates',
                    templateCommands: 'Create note commands'
                }
            },
            frontmatterFields: {
                label: 'Frontmatter fields',
                description: 'Frontmatter fields for display names, timestamps, icons, and colors.'
            },
            fileDisplay: {
                label: 'File display',
                description: 'Titles, preview text, feature images, tags, properties, dates, word counts, and character counts.',
                groups: {
                    icon: 'Icon',
                    title: 'Title',
                    previewText: 'Preview text',
                    featureImage: 'Feature image',
                    tags: 'Tags',
                    properties: 'Properties',
                    tasks: 'Tasks',
                    date: 'Date',
                    parentFolder: 'Parent folder',
                    wordAndCharacterCount: 'Word and character count'
                }
            },
            calendar: {
                label: 'Calendar',
                description: 'Calendar display, date notes, templates, locale, and sidebar placement.',
                groups: {
                    appearance: 'Appearance',
                    leftSidebar: 'Left sidebar',
                    calendarIntegration: 'Calendar integration',
                    rightSidebar: 'Right sidebar'
                }
            },
            iconPacks: {
                label: 'Icon packs',
                description: 'Interface icons, file icons, and icon pack management.'
            },
            advanced: {
                label: 'Advanced',
                description: 'Diagnostics, metadata cleanup, import/export, and reset.',
                groups: {
                    maintenance: 'Maintenance',
                    resetSettings: 'Reset settings',
                    thirdPartyLicenses: 'Third-party licenses'
                }
            }
        },
        syncMode: {
            notSynced: '(not synced)',
            enableSync: 'Enable sync',
            disableSync: 'Disable sync'
        },
        items: {
            listPaneTitle: {
                name: 'List pane title',
                desc: 'Choose where the list pane title is shown.',
                options: {
                    header: 'Show in header',
                    listPane: 'Show in list pane',
                    hidden: 'Do not show'
                }
            },
            colorListPaneTitle: {
                name: 'Color list pane title',
                desc: 'Apply the color of the selected folder, tag or property to the list pane title.'
            },
            defaultSortOrder: {
                name: 'Default sort order',
                desc: 'Choose the default sort order for notes. Properties from Sorting properties appear as additional sort options.',
                directions: {
                    asc: 'Ascending',
                    desc: 'Descending'
                },
                dateDirections: {
                    newestOnTop: 'Newest on top',
                    oldestOnTop: 'Oldest on top'
                },
                textDirections: {
                    aOnTop: 'A on top',
                    zOnTop: 'Z on top'
                },
                fields: {
                    dateEdited: 'Date edited',
                    dateCreated: 'Date created',
                    title: 'Title',
                    fileName: 'File name',
                    property: 'Property'
                }
            },
            defaultSortDirection: {
                name: 'Sort direction'
            },
            defaultGroupingDirection: {
                name: 'Grouping direction',
                options: {
                    follow: 'Follow sort order'
                }
            },
            sortingProperties: {
                name: 'Sorting properties',
                desc: 'Comma-separated frontmatter properties. Each property appears as a sort option in the Default sort order setting and in the sort menu in the list pane. These properties are not changed.',
                placeholder: 'published, author',
                defaultsResetNotices: {
                    sort: 'Default sort order was reset because its property is no longer available.',
                    grouping: 'Default grouping was reset because its property is no longer available.',
                    both: 'Default sort order and default grouping were reset because their properties are no longer available.'
                }
            },
            propertySecondarySort: {
                name: 'Secondary sort',
                desc: 'Used with Property sort when notes have the same property value or no property value.',
                options: {
                    title: 'Title',
                    fileName: 'File name',
                    dateCreated: 'Date created',
                    dateEdited: 'Date edited'
                }
            },
            propertySortInstructions: {
                intro: 'How sorting and grouping by a property work:',
                items: [
                    '**Sorting:** Choosing a property such as Priority sorts notes by their Priority values.',
                    '**Grouping:** Choosing a property such as Status creates a heading for each value. Notes with the same Status appear below the same heading.',
                    '**Multiple values:** If a property contains a list, Notebook Navigator uses the full list. For example, if Topics contains Books and History, it sorts or groups the note using “Books, History”, not each topic separately.',
                    '**Missing values:** When grouping, notes without the property appear under **None** at the end.',
                    '**Tag and property views:** When **Folder** grouping is selected, date headings are shown instead.'
                ]
            },
            groupingProperties: {
                name: 'Grouping properties',
                desc: 'Comma-separated frontmatter properties. Each property appears as a grouping option in the Default grouping setting and in the sort menu in the list pane. These properties are not changed.',
                placeholder: 'status, genre'
            },
            manualSortProperty: {
                name: 'Manual sort property',
                desc: 'Frontmatter property used to store numeric index values for manual sort.'
            },
            groupHeaderProperty: {
                name: 'Group header property',
                desc: 'Frontmatter property used to store custom group headers.'
            },
            groupHeadersInstructions: {
                intro: 'Custom group headers display above notes in the list pane.',
                items: [
                    'From the sort menu in the list pane, set grouping to **Custom**.',
                    'Right-click a note and choose **Set group header** to add a header above it.'
                ]
            },
            manualSortNewNotePlacement: {
                name: 'New note placement',
                desc: 'Choose where new notes are placed when the current list uses manual sort.',
                options: {
                    top: 'Top',
                    bottom: 'Bottom',
                    belowSelectedNote: 'Below selected note',
                    unsorted: 'Unsorted'
                }
            },
            confirmBeforeManualSort: {
                name: 'Confirm before manual sort',
                desc: 'Show a warning before writing the manual sort property to notes the first time. When disabled, notes receive the property without warning.'
            },
            manualSortInstructions: {
                intro: 'Manual sort writes a numeric index value to a frontmatter property on each note. Notes without an index appear under Unsorted.',
                items: [
                    'Enable manual sort by choosing **Manual sort** from the sort menu. After that, there are two ways to rearrange notes.',
                    'Pick **Edit sort order...** from the sort menu to open a reorder view. Drag notes with the mouse, or with touch on mobile. On desktop, **Cmd/Ctrl** or **Shift** click selects multiple notes, then dragging any of them moves the whole group.',
                    'In the list pane, select one note or multi-select several, then press **Cmd/Ctrl + Arrow Up/Down** to move the selection up or down.'
                ]
            },
            scrollToSelectedFileOnListChanges: {
                name: 'Scroll to selected file on list changes',
                desc: 'Scroll to the selected file when pinning notes, showing descendant notes, changing folder appearance, or running file operations.'
            },
            includeDescendantNotes: {
                name: 'Show notes from subfolders / descendants',
                desc: 'Include notes from nested subfolders and tag and property descendants when viewing a folder, tag, or property.'
            },
            filterPinnedNotesByFolder: {
                name: 'Only pin notes in their folder',
                desc: 'Pinned notes appear pinned only in their own folder. Useful for folder notes or if you have many pinned notes. Does not affect tag or property views.'
            },
            separateFileCounts: {
                name: 'Show current and descendant file counts separately',
                desc: 'Display file counts as "current ▾ descendants" for folders, tags, and properties.'
            },
            defaultGrouping: {
                name: 'Default grouping',
                desc: 'None keeps the sorted list flat. **Headers** annotate it without changing its order: Custom shows headers defined in frontmatter, and Date inserts date headers. **Groups** reorder the list: folder and property groups are ordered on their own, and notes inside each group follow the sort order.',
                families: {
                    headers: 'Headers',
                    groups: 'Groups'
                },
                options: {
                    none: 'None',
                    custom: 'Custom',
                    date: 'Date',
                    folder: 'Folder'
                }
            },
            alwaysShowAllTagAndPropertyPills: {
                name: 'Always show all tag and property pills',
                desc: 'When disabled, pills matching the current navigation selection are hidden (e.g. the "recipes" tag pill is hidden when browsing the "recipes" tag). Enable to keep all pills visible.'
            },
            stickyGroupHeaders: {
                name: 'Sticky group headers',
                desc: 'Keep the current date, folder, property, or pinned section header visible while scrolling.'
            },
            showSubfolderPaths: {
                name: 'Show subfolder paths',
                desc: 'When grouping by folder in the list pane, show subfolder paths instead of only folder names.'
            },
            showGroupHeaderItemCounts: {
                name: 'Show item counts',
                desc: 'Display the number of items in each list pane group header.'
            },
            showCurrentFolderFilesAtBottom: {
                name: 'Folder grouping: current folder files at bottom',
                desc: 'When Default grouping is Folder, move files directly in the selected folder below subfolder groups.'
            },
            defaultListMode: {
                name: 'Default list mode',
                desc: 'Select the default list layout. Standard shows title, date, description, and preview text. Compact shows title only. Override appearance per folder.',
                options: {
                    standard: 'Standard',
                    compact: 'Compact'
                }
            },
            showFileIcons: {
                name: 'Show file icons',
                desc: 'Display file icons with left-aligned spacing. Disabling removes both icons and indentation. Priority: unfinished task icon > custom icon > folder icon > file name icon > file type icon > default icon.'
            },
            unfinishedTaskIcon: {
                name: 'Unfinished task icon',
                desc: 'Replace the file icon when a note has unfinished tasks.',
                options: {
                    disabled: 'Disabled',
                    compact: 'Compact mode',
                    standardAndCompact: 'Standard and compact'
                }
            },
            useFolderIcon: {
                name: 'Use folder icon',
                desc: 'Display the parent folder icon when no custom file icon is set. Folder color is used when no custom file color is set.'
            },
            showFileTaskProgress: {
                name: 'Task progress',
                desc: 'Display task status with an optional progress bar and task count. Colors for unfinished and completed tasks can be set individually with the Style Settings plugin.'
            },
            showFileTaskProgressBar: {
                name: 'Task progress: progress bar',
                desc: 'Display a progress bar next to the task icon.'
            },
            showFileTaskProgressCount: {
                name: 'Task progress: task count',
                desc: 'Display the number of completed and total tasks, such as 3/7.'
            },
            hideFileTaskProgressWhenComplete: {
                name: 'Task progress: hide when completed',
                desc: 'Hide the task progress when all tasks in a note are completed.'
            },
            unfinishedTaskBackground: {
                name: 'Unfinished task background',
                desc: 'Apply a background color when a note has unfinished tasks.'
            },
            unfinishedTaskBackgroundColor: {
                name: 'Unfinished task background color',
                desc: 'Set the background color used when a note has unfinished tasks.'
            },
            showFileNameIcons: {
                name: 'Icons by file name',
                desc: 'Assign icons to files based on text in their names.'
            },
            fileNameIconMap: {
                name: 'File name icon map',
                desc: 'Files containing the text get the specified icon. One mapping per line: text=icon',
                placeholder: '# Text=icon\nmeeting=ph-calendar\ninvoice=ph-receipt',
                editTooltip: 'Edit mappings'
            },
            showFileTypeIcons: {
                name: 'Icons by file type',
                desc: 'Assign icons to files based on their extension.'
            },
            fileTypeIconPreset: {
                name: 'File icon preset',
                desc: 'Choose the built-in icons or an icon pack preset. Custom extension rules override this preset.',
                options: {
                    builtIn: 'Built-in icons'
                },
                notInstalledWarning: 'This icon pack is not installed. Built-in icons are shown instead.'
            },
            fileTypeIconMap: {
                name: 'File type icon map',
                desc: 'Files with the extension get the specified icon. One mapping per line: extension=icon',
                placeholder: '# Extension=icon\ncpp=ph-file-code\npdf=ph-file-pdf',
                editTooltip: 'Edit mappings'
            },
            compactItemHeight: {
                name: 'Compact item height',
                desc: 'Set the height of compact list items on desktop and mobile (pixels).',
                resetTooltip: 'Restore to default (28px)'
            },
            compactItemHeightScaleText: {
                name: 'Scale text with compact item height',
                desc: 'Scale compact list text when the item height is reduced.'
            },
            showParentFolder: {
                name: 'Show parent folder',
                desc: 'Display the parent folder name for notes in subfolders, tags, or properties.'
            },
            showFolderPath: {
                name: 'Show folder path',
                desc: 'Display the path relative to the selected folder instead of only the folder name. Tags and properties show the full path.'
            },
            parentFolderClickOpensFolder: {
                name: 'Click parent folder to go to folder',
                desc: 'Clicking the parent folder label opens the folder in list pane.'
            },
            showParentFolderColor: {
                name: 'Show parent folder color',
                desc: 'Use folder colors on parent folder labels.'
            },
            showParentFolderIcon: {
                name: 'Show parent folder icon',
                desc: 'Show folder icons next to parent folder labels.'
            },
            showQuickActions: {
                name: 'Show quick actions',
                desc: 'Show action buttons when hovering over files. Button controls select which actions appear.'
            },
            dualPane: {
                name: 'Dual pane layout',
                desc: 'Show navigation pane and list pane side by side.'
            },
            dualPaneOrientation: {
                name: 'Dual pane orientation',
                desc: 'Choose horizontal or vertical layout when dual pane is active.',
                options: {
                    horizontal: 'Horizontal split',
                    vertical: 'Vertical split'
                }
            },
            narrowSidebarBehavior: {
                name: 'When sidebar is too narrow',
                desc: 'Choose what happens when the navigation pane and list pane do not fit side by side.',
                options: {
                    none: 'Do nothing',
                    singlePane: 'Switch to single pane',
                    vertical: 'Switch to vertical split'
                }
            },
            narrowSidebarThresholdMode: {
                name: 'Narrow sidebar threshold',
                desc: 'Choose how the sidebar width threshold is calculated.',
                options: {
                    fitPanes: 'Fit panes',
                    customWidth: 'Custom width'
                }
            },
            narrowSidebarThresholdWidth: {
                name: 'Narrow sidebar threshold width',
                desc: 'Switch when the sidebar is narrower than this width.',
                resetTooltip: 'Reset to default width'
            },
            paneBackgroundColor: {
                name: 'Background color',
                desc: 'Choose background colors for navigation and list panes.',
                options: {
                    separate: 'Separate backgrounds',
                    listBackground: 'Use list background',
                    navigationBackground: 'Use navigation background'
                }
            },
            zoomLevel: {
                name: 'Zoom level',
                desc: 'Controls the overall zoom level of Notebook Navigator (percentage).'
            },
            useFloatingToolbarsOnIOS: {
                name: 'Use floating toolbars on iOS',
                desc: 'Applies only on iOS.'
            },
            defaultStartupView: {
                name: 'Single-pane startup view',
                desc: 'Choose which pane is shown when Notebook Navigator opens in single-pane layout.',
                options: {
                    navigation: 'Navigation pane',
                    listPane: 'List pane'
                }
            },
            toolbarButtons: {
                name: 'Toolbar buttons',
                desc: 'Choose which buttons appear in the toolbar. Hidden buttons remain accessible via commands and menus.'
            },
            openNewNotesInNewTab: {
                name: 'Open new notes in new tab',
                desc: 'When enabled, the Create new note command opens notes in a new tab. When disabled, notes replace the current tab.'
            },
            inlineRename: {
                name: 'Inline rename',
                desc: 'When disabled, renaming files, folders, tags or property keys opens a dialog.'
            },
            autoRevealActiveNote: {
                name: 'Auto-reveal active note',
                desc: 'Automatically reveal notes when opened from Quick Switcher, links, or search.'
            },
            autoRevealShortestPath: {
                name: 'Auto-reveal: Use shortest path',
                desc: "Enabled: Auto-reveal selects the nearest visible ancestor folder or tag. Disabled: Auto-reveal selects the file's actual folder and exact tag."
            },
            autoRevealIgnoreRightSidebar: {
                name: 'Auto-reveal: Ignore events from right sidebar',
                desc: 'Do not change active note when clicking or changing notes in the right sidebar.'
            },
            autoRevealIgnoreOtherWindows: {
                name: 'Auto-reveal: Ignore events from other windows',
                desc: 'Do not change active note when clicking or changing notes in another window.'
            },
            singlePaneAnimation: {
                name: 'Single pane animation',
                desc: 'Transition duration when switching panes in single-pane mode (milliseconds).',
                resetTooltip: 'Reset to default'
            },
            autoSelectFirstNote: {
                name: 'Auto-select first note',
                desc: 'Automatically open the first note when switching folders, tags, or properties.'
            },
            expandOnSelection: {
                name: 'Expand on selection',
                desc: 'Expand folders, tags, and properties when selected. In single pane mode, first selection expands, second selection shows files.'
            },
            collapseOtherBranchesOnExpand: {
                name: 'One expanded branch',
                desc: 'Collapse other branches in the same tree when expanding a folder, tag, or property.'
            },
            springLoadedFolders: {
                name: 'Spring-loaded folders',
                desc: 'Expand folders and tags on hover during drag operations.'
            },
            springLoadedFoldersInitialDelay: {
                name: 'Spring-loaded folders: First expand delay',
                desc: 'Delay before the first folder or tag expands during a drag operation (seconds).'
            },
            springLoadedFoldersSubsequentDelay: {
                name: 'Spring-loaded folders: Subsequent expand delay',
                desc: 'Delay before expanding additional folders or tags during the same drag operation (seconds).'
            },
            navigationBanner: {
                name: 'Navigation banner (vault profile)',
                desc: 'Display an image above the navigation pane. Changes with the selected vault profile.',
                current: 'Current banner: {path}',
                chooseButton: 'Choose image'
            },
            pinNavigationBanner: {
                name: 'Pin banner',
                desc: 'Pin the navigation banner above the navigation tree.'
            },
            showShortcuts: {
                name: 'Show shortcuts',
                desc: 'Display the shortcuts section in the navigation pane.'
            },
            shortcutBadgeDisplay: {
                name: 'Shortcut badge',
                desc: "What to display next to shortcuts. Use 'Open shortcut 1-9' commands to open shortcuts directly.",
                options: {
                    position: 'Position (1-9)',
                    count: 'Item counts',
                    none: 'None'
                }
            },
            showRecentFiles: {
                name: 'Show recent files',
                desc: 'Display the recent files section in the navigation pane.'
            },
            hideFileTypesFromRecentFiles: {
                name: 'Hide file types from recent files',
                desc: 'Choose which file types to hide in the recent files section.',
                options: {
                    none: 'None',
                    folderNotes: 'Folder notes'
                }
            },
            recentFilesCount: {
                name: 'Recent files count',
                desc: 'Number of recent files to display.'
            },
            pinRecentFilesWithShortcuts: {
                name: 'Pin recent files with shortcuts',
                desc: 'Include recent files when shortcuts are pinned.'
            },
            enableCalendar: {
                name: 'Enable calendar',
                desc: 'Enable calendar features of Notebook Navigator.'
            },
            calendarPlacement: {
                name: 'Calendar placement',
                desc: 'Display in the left or right sidebar.',
                options: {
                    leftSidebar: 'Left sidebar',
                    rightSidebar: 'Right sidebar'
                }
            },
            calendarSinglePanePlacement: {
                name: 'Single pane placement',
                desc: 'Where the calendar is shown in single pane mode.',
                options: {
                    navigationPane: 'Navigation pane',
                    belowPanes: 'Below panes'
                }
            },
            calendarLocale: {
                name: 'Locale',
                desc: 'Controls calendar date formatting, week numbering, and first day of the week.',
                options: {
                    systemDefault: 'Default'
                }
            },
            calendarWeekendDays: {
                name: 'Weekend days',
                desc: 'Show weekend days with a different background color.',
                options: {
                    none: 'None',
                    satSun: 'Saturday and Sunday',
                    friSat: 'Friday and Saturday',
                    thuFri: 'Thursday and Friday'
                }
            },
            calendarMonthNameFormat: {
                name: 'Month name format',
                desc: 'Long (January) or short (Jan) month name.',
                options: {
                    full: 'January (full)',
                    short: 'Jan (short)'
                }
            },
            showInfoButtons: {
                name: 'Show info buttons',
                desc: 'Display info buttons in the search bar and calendar header.'
            },
            calendarLeftSidebarWeeksToShow: {
                name: 'Weeks to show in left sidebar',
                desc: 'Calendar in the right sidebar always displays the full month.',
                options: {
                    fullMonth: 'Full month',
                    oneWeek: '1 week',
                    weeksCount: '{count} weeks'
                }
            },
            calendarHighlightToday: {
                name: "Highlight today's date",
                desc: "Highlight today's date with a background color and bold text."
            },
            calendarShowFeatureImage: {
                name: 'Show feature image',
                desc: 'Display feature images for notes in the calendar.'
            },
            calendarShowTasks: {
                name: 'Show tasks',
                desc: 'Display an indicator on days, weeks, and months with unfinished tasks.'
            },
            calendarShowWeekNumber: {
                name: 'Show week number',
                desc: 'Add a column with the week number.'
            },
            calendarShowQuarter: {
                name: 'Show quarter',
                desc: 'Add a quarter label in the calendar header.'
            },
            calendarShowOutsideMonthDays: {
                name: 'Show days from other months',
                desc: 'Show days from the previous and next month when the calendar displays a full month.'
            },
            calendarShowYearCalendar: {
                name: 'Show year calendar',
                desc: 'Display year navigation and month grid in the right sidebar.'
            },
            calendarConfirmBeforeCreate: {
                name: 'Confirm before creating new note',
                desc: 'Show a confirmation dialog when creating a new daily note.'
            },
            calendarShowHiddenItems: {
                name: 'Show hidden items',
                desc: 'When enabled, the calendar always shows all calendar notes, including notes hidden by vault profile filters.'
            },
            dailyNoteSource: {
                name: 'Daily note source',
                desc: 'Source for calendar notes.',
                options: {
                    dailyNotes: 'Daily notes (core plug-in)',
                    notebookNavigator: 'Notebook Navigator'
                },
                info: {
                    dailyNotes: 'Folder and date format are configured in the Daily Notes core plugin.'
                }
            },
            calendarPeriodicNotesLocale: {
                name: 'Periodic notes locale',
                desc: 'Controls localized month names, weekday names, week numbers, and week starts in Notebook Navigator periodic note paths.',
                options: {
                    calendar: 'Calendar',
                    obsidian: 'Obsidian'
                }
            },

            periodicNotesRootFolder: {
                name: 'Root folder (vault profile)',
                desc: 'Base folder for periodic notes. Date patterns can include subfolders. Changes with the selected vault profile.',
                placeholder: 'Personal/Diary'
            },
            templateFolderLocation: {
                name: 'Template folder location',
                desc: 'Template file picker shows notes from this folder.',
                placeholder: 'Templates',
                usage: 'Templates in the template folder are used by calendar notes, folder notes, folder templates and New note from template. Configure calendar templates in Calendar > Calendar integration and folder note templates in Folders & folder notes > Folder note files.'
            },
            calendarDailyNotePattern: {
                name: 'Daily notes',
                desc: 'Format path using Moment date format. Wrap subfolder names in brackets, e.g., [Work]/YYYY. Click template icon to set template. Set template folder location in File operations & templates > Templates.',
                placeholder: 'YYYY/YYYYMMDD',
                parsingError: 'Pattern must format and parse back to a full date (year, month, day).'
            },
            calendarPeriodicNotePatterns: {
                momentDescPrefix: 'Format path using ',
                momentLinkText: 'Moment date format',
                momentDescSuffix:
                    '. Wrap subfolder names in brackets, e.g., [Work]/YYYY. Click template icon to set template. Set template folder location in File operations & templates > Templates.',
                example: 'Current syntax: {path}',
                weekYearWarning: '"gggg" and "GGGG" are week years, so dates near New Year can get the wrong year. Use "YYYY".'
            },
            templateEngine: {
                name: 'Template engine',
                desc: 'Engine that processes template files when Notebook Navigator creates notes. Automatic uses Templater for templates that contain <% when the Templater plugin is installed. All other templates use the built-in engine.',
                options: {
                    automatic: 'Automatic',
                    builtin: 'Notebook Navigator',
                    templater: 'Templater'
                },
                templaterInstalled: 'Templater plugin: installed',
                templaterNotInstalled: 'Templater plugin: not installed',
                templaterAutomatic:
                    'Templates that contain Templater commands (<%) are processed by Templater. All other templates are processed by the built-in engine.',
                templaterUsage: 'All templates are processed by Templater. Built-in tokens in template files are not replaced.',
                templaterMissingWarning:
                    'Notes cannot be created from templates. Change {setting} to {automatic} or {builtin} in {location}, or install and enable the Templater plugin.',
                tokens: 'Built-in tokens: {{title}}, {{folder}}, {{path}}, {{date}}, {{date:FORMAT}}, {{date+1d}}, {{time}}, {{today}}, {{now}}, {{yesterday}}, {{tomorrow}}, {{monday}} to {{sunday}}, {{cursor}}. Write {{!date}} to keep {{date}} as text.',
                usage: 'Template tokens such as {{title}} and {{date}} are replaced when the note is created. Configure the template engine in File operations & templates > Templates.'
            },
            showFolderTemplateIcons: {
                name: 'Show folder template icons',
                desc: 'Marks folders that have their own folder template with an icon in the navigation pane.'
            },
            templateCommands: {
                name: 'Commands',
                desc: 'Each command creates a note with a generated file name, from its own template or the folder template. Run it from the command palette, or bind it to a hotkey or a toolbar button.',
                empty: 'No commands added.',
                add: 'Add command',
                edit: 'Edit',
                unnamed: 'Unnamed command',
                locationCurrent: 'Current folder',
                locationFolder: 'Specific folder'
            },
            folderTemplates: {
                name: 'Folder templates',
                desc: 'New notes use the template of their folder or of the closest parent folder. Set templates from the folder context menu. Calendar, daily note and folder note templates take precedence.',
                empty: 'No folder templates set.',
                scopeSubfolders: 'Folder and subfolders',
                scopeFolder: 'This folder only'
            },
            calendarWeeklyNotePattern: {
                name: 'Weekly notes',
                parsingError: 'Pattern must format and parse back to a full week (year and week number, or "YYYY", month and day).',
                dailyNotePathError: 'Pattern builds the same paths as the daily note pattern. Use a different pattern for weekly notes.',
                isoWeeksWarning:
                    'Weekly notes use ISO weeks ("W" or "G"), so the calendar starts weeks on Monday and shows ISO week numbers. Use "gggg" with "ww" for weeks that follow the locale.',
                calendarYearWarning:
                    'Weekly notes take the year from "YYYY", so a week 1 that starts in December gets the previous year. Use "GGGG" with "WW", or "gggg" with "ww".',
                mixedWeekTokensWarning:
                    'Weekly notes mix ISO week tokens ("W" or "G") with locale week tokens ("w" or "g"). Use "GGGG" with "WW" for ISO weeks, or "gggg" with "ww" for weeks that follow the locale.',
                weekPathMismatchWarning:
                    'The calendar locale and the periodic notes locale start or number weeks differently, so weekly note paths do not match the weeks in the calendar. Set both to the same locale, or use "GGGG" with "WW" for ISO weeks.'
            },
            calendarMonthlyNotePattern: {
                name: 'Monthly notes',
                parsingError: 'Pattern must format and parse back to a full month (year, month).'
            },
            calendarQuarterlyNotePattern: {
                name: 'Quarterly notes',
                parsingError: 'Pattern must format and parse back to a full quarter (year, quarter).'
            },
            calendarYearlyNotePattern: {
                name: 'Yearly notes',
                parsingError: 'Pattern must format and parse back to a full year (year).'
            },
            periodicNoteTemplateFile: {
                current: 'Template file: {name}'
            },
            showTooltips: {
                name: 'Show tooltips',
                desc: 'Display hover tooltips with additional information for notes and folders.'
            },
            showTooltipPath: {
                name: 'Show path in tooltips',
                desc: 'Display the folder path below note names in tooltips.'
            },
            showTooltipTags: {
                name: 'Show tags in tooltips',
                desc: 'Display note tags in tooltips when the tags section is enabled.'
            },
            showTooltipWordCount: {
                name: 'Show word count in tooltips',
                desc: 'Display word counts in tooltips when word counts are enabled.'
            },
            resetPaneSeparator: {
                name: 'Reset pane separator position',
                desc: 'Reset the draggable separator between navigation pane and list pane to default position.',
                buttonText: 'Reset separator',
                notice: 'Separator position reset. Restart Obsidian or reopen Notebook Navigator to apply.'
            },
            importAndExportSettings: {
                name: 'Import and export settings',
                desc: 'Export or import Notebook Navigator settings as JSON. Importing replaces all settings.',
                importButtonText: 'Import',
                exportButtonText: 'Export',
                import: {
                    modalTitle: 'Import settings',
                    fileButtonName: 'Import from file',
                    fileButtonDesc: 'Load a JSON file from disk.',
                    fileButtonText: 'Import from file',
                    editorName: 'JSON',
                    editorDesc: 'Paste or edit JSON below. Settings not included are reset to defaults.',
                    placeholder: '{\n  "folderSortOrder": "alpha-desc"\n}',
                    confirmButtonText: 'Import',
                    confirmTitle: 'Import settings?',
                    confirmMessage: 'Importing replaces your current Notebook Navigator settings.',
                    backupToggleName: 'Save current settings to the vault root before importing',
                    backupToggleDesc: 'Creates a timestamped JSON file in the vault root.',
                    successNotice: 'Settings imported.',
                    successWithBackupNotice: 'Settings imported. Previous settings saved to {path}.',
                    backupError: 'Could not save current settings: {message}',
                    errorNotice: 'Failed to import settings: {message}',
                    fileReadError: 'Could not read file: {message}'
                },
                export: {
                    modalTitle: 'Export settings',
                    editorName: 'JSON',
                    editorDesc: 'Only settings changed from defaults are included.',
                    placeholder: '{}',
                    copyButtonText: 'Copy to clipboard',
                    downloadButtonText: 'Download',
                    copyNotice: 'Settings copied to clipboard.',
                    downloadNotice: 'Settings exported.',
                    downloadError: 'Failed to download settings: {message}',
                    saveButtonText: 'Save to vault',
                    saveNotice: 'Settings saved to {path}.',
                    saveError: 'Failed to save settings: {message}'
                }
            },
            resetAllSettings: {
                name: 'Reset all settings',
                desc: 'Reset all Notebook Navigator settings to default values.',
                buttonText: 'Reset all settings',
                confirmTitle: 'Reset all settings?',
                confirmMessage: 'This will reset all Notebook Navigator settings to their default values. This cannot be undone.',
                confirmButtonText: 'Reset all settings',
                notice: 'All settings reset. Restart Obsidian or reopen Notebook Navigator to apply.',
                error: 'Failed to reset settings.'
            },
            multiSelectModifier: {
                name: 'Multi-select modifier',
                desc: 'Choose which modifier key toggles multi-selection. When Option/Alt is selected, Cmd/Ctrl click opens notes in a new tab.',
                options: {
                    cmdCtrl: 'Cmd/Ctrl click',
                    optionAlt: 'Option/Alt click'
                }
            },
            openFilesOnMultiSelect: {
                name: 'Open files when multi-selecting',
                desc: 'When disabled, selecting multiple files does not open them.'
            },
            enterToOpenFiles: {
                name: 'Press Enter to open files',
                desc: 'Open files only when pressing Enter during list keyboard navigation. On macOS, this stops Enter from renaming files.'
            },
            shiftEnterAction: {
                name: 'Shift+Enter',
                desc: 'Choose whether Shift+Enter opens or renames the selected file.'
            },
            cmdEnterAction: {
                name: 'Cmd+Enter',
                desc: 'Choose whether Cmd+Enter opens or renames the selected file.'
            },
            ctrlEnterAction: {
                name: 'Ctrl+Enter',
                desc: 'Choose whether Ctrl+Enter opens or renames the selected file.'
            },
            mouseBackForwardAction: {
                name: 'Mouse back/forward buttons',
                desc: 'Action for mouse back and forward buttons on desktop.',
                options: {
                    systemDefault: 'Use system default',
                    singlePaneSwitch: 'Switch panes (single-pane)',
                    history: 'Navigate history'
                }
            },
            showFileTypes: {
                name: 'Show file types (vault profile)',
                desc: 'Filter which file types are shown in the navigator. File types not supported by Obsidian may open in external applications.',
                options: {
                    documents: 'Documents (.md, .canvas, .base)',
                    supported: 'Supported (opens in Obsidian)',
                    all: 'All (may open externally)'
                }
            },
            homepage: {
                name: 'Homepage',
                desc: 'Choose what Notebook Navigator opens automatically on startup.',
                current: 'Current: {path}',
                chooseButton: 'Choose file',
                options: {
                    none: 'None',
                    file: 'File',
                    dailyNote: 'Daily note',
                    weeklyNote: 'Weekly note',
                    monthlyNote: 'Monthly note',
                    quarterlyNote: 'Quarterly note',
                    yearlyNote: 'Yearly note'
                },
                file: {
                    name: 'Homepage: Startup file',
                    empty: 'No file selected'
                },
                createMissing: {
                    name: 'Homepage: Create note if missing',
                    desc: 'Create the periodic note on startup or command if it does not exist.'
                }
            },
            hideNotesWithPropertyRules: {
                name: 'Hide notes with property rules (vault profile)',
                desc: 'Comma-separated list of frontmatter rules. Use `key` or `key=value` entries (e.g., status=done, published=true, archived).',
                placeholder: 'status=done, published=true, archived'
            },
            hideFiles: {
                name: 'Hide files (vault profile)',
                desc: 'Comma-separated list of filename patterns to hide. Supports * wildcards and / paths (e.g., temp-*, *.png, /assets/*).',
                placeholder: 'temp-*, *.png, /assets/*'
            },
            vaultProfiles: {
                name: 'Vault profile',
                desc: 'Profiles store file type visibility, hidden files, hidden folders, hidden tags, property rules for hidden notes, shortcuts, and navigation banner. Switch profiles here or from the vault profile switcher in the navigation pane.',
                defaultName: 'Default',
                addButton: 'Add profile',
                editProfilesButton: 'Edit profiles',
                addProfileOption: 'Add profile...',
                applyButton: 'Apply',
                deleteButton: 'Delete profile',
                addModalTitle: 'Add profile',
                editProfilesModalTitle: 'Edit profiles',
                addModalPlaceholder: 'Profile name',
                deleteModalTitle: 'Delete {name}',
                deleteModalMessage:
                    'Remove {name}? Hidden file, folder, tag, and property-based note filters saved in this profile will be deleted.',
                moveUp: 'Move up',
                moveDown: 'Move down',
                errors: {
                    emptyName: 'Enter a profile name',
                    duplicateName: 'Profile name already exists'
                }
            },
            vaultProfileSwitcher: {
                name: 'Vault profile switcher',
                desc: 'Choose where the vault profile switcher is shown.',
                options: {
                    header: 'Show in header',
                    navigation: 'Show in navigation pane'
                }
            },
            hideFolders: {
                name: 'Hide folders (vault profile)',
                desc: 'Comma-separated list of folders to hide. Name patterns: assets* (folders starting with assets), *_temp (ending with _temp). Path patterns: /archive (root archive only), /res* (root folders starting with res), /*/temp (temp folders one level deep), /projects/* (all folders inside projects).',
                placeholder: 'templates, assets*, /archive, /res*'
            },
            descendantExcludedFolders: {
                name: 'Exclude folders from descendants (vault profile)',
                desc: 'Comma-separated list of folders to omit when collecting notes from subfolders. Folders remain visible, and selecting one still shows its notes. Uses the same patterns as Hide folders.',
                placeholder: 'daily, resources, /archive'
            },
            showFileDate: {
                name: 'Show date',
                desc: 'Display the date below note names.'
            },
            dateWhenSortingByName: {
                name: 'When sorting by name',
                desc: 'Date to show when notes are alphabetically sorted.',
                options: {
                    created: 'Created date',
                    modified: 'Modified date'
                }
            },
            showFileTags: {
                name: 'Show file tags',
                desc: 'Display tags in file items.'
            },
            showFullTagPaths: {
                name: 'Show full tag paths',
                desc: "Display complete tag hierarchy paths. When enabled: 'ai/openai', 'work/projects/2024'. When disabled: 'openai', '2024'."
            },
            colorFileTags: {
                name: 'Color file tags',
                desc: 'Apply tag colors to tag badges on file items.'
            },
            showColoredTagsFirst: {
                name: 'Show colored tags first',
                desc: 'Sort colored tags before other tags on file items.'
            },
            showFileTagsInCompactMode: {
                name: 'Show file tags in compact mode',
                desc: 'Display tags when date, preview, and image are hidden.'
            },
            selectTagsOnClick: {
                name: 'Select tags on click',
                desc: 'Clicking a tag pill selects the tag in the navigation pane.'
            },
            showFileProperties: {
                name: 'Show file properties',
                desc: 'Display properties on file items. Use the property key visibility modal to choose which properties are shown.'
            },
            colorFileProperties: {
                name: 'Color file properties',
                desc: 'Apply property colors to property badges on file items.'
            },
            showColoredPropertiesFirst: {
                name: 'Show colored properties first',
                desc: 'Sort colored properties before other properties on file items.'
            },
            showFilePropertiesInCompactMode: {
                name: 'Show properties in compact mode',
                desc: 'Display properties when compact mode is active.'
            },
            propertyKeys: {
                name: 'Property keys (vault profile)',
                desc: 'Frontmatter property keys, with per-key visibility for navigation and file list.',
                addButtonTooltip: 'Configure property keys',
                noneConfigured: 'No properties configured',
                singleConfigured: '1 property configured: {properties}',
                multipleConfigured: '{count} properties configured: {properties}'
            },
            showPropertiesOnSeparateRows: {
                name: 'Show properties on separate rows',
                desc: 'Display each property on its own row.'
            },
            selectPropertiesOnClick: {
                name: 'Select properties on click',
                desc: 'Clicking a property pill selects the property in the navigation pane.'
            },
            openLinkedNotesOnClick: {
                name: 'Open linked notes on click',
                desc: 'Clicking a property pill with a note link opens the linked note.'
            },
            openUrlsOnClick: {
                name: 'Open URLs on click',
                desc: 'Clicking a property pill with a URL opens the URL.'
            },
            textCountType: {
                name: 'Count type',
                desc: 'Choose which text counts appear in file items.',
                options: {
                    none: 'None',
                    words: 'Word count',
                    characters: 'Character count',
                    both: 'Word and character count'
                }
            },
            textCountPlacement: {
                name: 'Placement',
                desc: 'Choose where text counts appear.',
                options: {
                    title: 'In title',
                    property: 'As property'
                }
            },
            characterCountSpaces: {
                name: 'Character count',
                desc: 'Choose whether spaces are included in character counts.',
                options: {
                    include: 'Including spaces',
                    exclude: 'Excluding spaces'
                }
            },
            wordCountTargetProperty: {
                name: 'Target property',
                desc: 'Frontmatter property key containing the target word count. Leave empty to hide targets.'
            },
            showTargetPercentage: {
                name: 'Show target percentage',
                desc: 'Display only the progress percentage when a target word count is available.'
            },
            textCountActiveNotice: {
                title: 'Counting is still on',
                summary: 'Word or character counts are still calculated for all notes because they are used by the following:',
                more: 'and {count} more',
                reasons: {
                    appearance: 'File appearance',
                    'group-header': 'Group header'
                },
                scopes: {
                    folder: 'Folder: {name}',
                    tag: 'Tag: #{name}',
                    property: 'Property: {name}'
                }
            },
            dateFormat: {
                name: 'Date format',
                desc: 'Format for displaying dates (uses Moment format).',
                placeholder: 'MMM D, YYYY',
                help: 'Common formats:\nMMM D, YYYY = May 25, 2022\nDD/MM/YYYY = 25/05/2022\nYYYY-MM-DD = 2022-05-25\n\nTokens:\nYYYY/YY = year\nMMMM/MMM/MM = month\nDD/D = day\ndddd/ddd = weekday',
                helpTooltip: 'Format using Moment',
                momentLinkText: 'Moment format'
            },
            timeFormat: {
                name: 'Time format',
                desc: 'Format for displaying times (uses Moment format).',
                placeholder: 'h:mm a',
                help: 'Common formats:\nh:mm a = 2:30 PM (12-hour)\nHH:mm = 14:30 (24-hour)\nh:mm:ss a = 2:30:45 PM\nHH:mm:ss = 14:30:45\n\nTokens:\nHH/H = 24-hour\nhh/h = 12-hour\nmm = minutes\nss = seconds\na = AM/PM',
                helpTooltip: 'Format using Moment',
                momentLinkText: 'Moment format'
            },
            showNotePreview: {
                name: 'Show note preview',
                desc: 'Display preview text beneath note names.'
            },
            skipHeadingsInPreview: {
                name: 'Skip headings in preview',
                desc: 'Skip heading lines when generating preview text.'
            },
            skipCodeBlocksInPreview: {
                name: 'Skip code blocks in preview',
                desc: 'Skip code blocks when generating preview text.'
            },
            skipCalloutsInPreview: {
                name: 'Skip callouts in preview',
                desc: 'Skip callout blocks when generating preview text.'
            },
            stripHtmlInPreview: {
                name: 'Strip HTML in previews',
                desc: 'Remove HTML tags from preview text. May affect performance on large notes.'
            },
            stripLatexInPreview: {
                name: 'Strip LaTeX in previews',
                desc: 'Remove inline and block LaTeX expressions from preview text.'
            },
            previewProperties: {
                name: 'Preview properties',
                desc: 'Comma-separated list of frontmatter properties to check for preview text. The first property with text will be used.',
                placeholder: 'summary, description, abstract'
            },
            fallbackToNoteContent: {
                name: 'Fall back to note content',
                desc: 'Show note content as preview when none of the specified properties contain text.'
            },
            previewRows: {
                name: 'Preview rows',
                desc: 'Number of rows to display for preview text.',
                options: {
                    '1': '1 row',
                    '2': '2 rows',
                    '3': '3 rows',
                    '4': '4 rows',
                    '5': '5 rows'
                }
            },
            titleRows: {
                name: 'Title rows',
                desc: 'Number of rows to display for note titles.',
                options: {
                    '1': '1 row',
                    '2': '2 rows',
                    '3': '3 rows'
                }
            },
            useFolderColor: {
                name: 'Use folder color',
                desc: 'Color note titles and file icons with their parent folder color when no custom file color is set. Priority: custom file color > folder color > default color.'
            },
            showFeatureImage: {
                name: 'Show feature image',
                desc: 'Display a thumbnail of the first image found in the note.'
            },
            forceSquareFeatureImage: {
                name: 'Force square feature image',
                desc: 'Render feature images as square thumbnails.'
            },
            featureImageProperties: {
                name: 'Image properties',
                desc: 'Comma-separated list of frontmatter properties to check first. Falls back to the first image in markdown content.',
                placeholder: 'thumbnail, featureResized, feature'
            },
            featureImageExcludeProperties: {
                name: 'Exclude notes with properties',
                desc: 'Comma-separated list of frontmatter properties. Notes containing any of these properties do not store feature images.',
                placeholder: 'private, confidential'
            },
            featureImageDisplaySize: {
                name: 'Feature image display size',
                desc: 'Maximum rendered size for feature images in note lists.',
                options: {
                    '64': '64 px',
                    '96': '96 px',
                    '128': '128 px'
                }
            },
            featureImagePixelSize: {
                name: 'Feature image pixel size',
                desc: 'Resolution used when generating stored feature-image thumbnails. Increase this if larger previews look blurry.',
                options: {
                    '256x144': '256 x 144 px',
                    '384x216': '384 x 216 px',
                    '512x288': '512 x 288 px'
                }
            },
            downloadExternalFeatureImages: {
                name: 'Download external images',
                desc: 'Download remote images and YouTube thumbnails for feature images.'
            },
            hideExportedPreviewImages: {
                name: 'Hide exported preview images',
                desc: 'Hide exported drawing preview PNG files. Turn on Show hidden items to display them.'
            },
            drawingIntegrationInfo: {
                intro: 'Notebook Navigator shows PNG files exported by Excalidraw as drawing previews.',
                items: [
                    'In **Excalidraw settings**, open **Embedding Excalidraw into your Notes and Exporting**, then **Export Settings**, then **Auto-export Settings**.',
                    'Enable **Auto-export PNG**. Optionally enable **Export both dark- and light-themed image**.',
                    'Notebook Navigator looks for **Drawing.excalidraw.png**, **Drawing.excalidraw.dark.png**, or **Drawing.excalidraw.light.png**.',
                    'While **Hide exported preview images** is on, the PNG files appear only when **Show hidden items** is also on.'
                ]
            },
            showRootFolder: {
                name: 'Show root folder',
                desc: 'Display the vault name as the root folder in the tree.'
            },
            showFolderIcons: {
                name: 'Show folder icons',
                desc: 'Display icons next to folders in the navigation pane.'
            },
            inheritFolderColors: {
                name: 'Inherit folder colors',
                desc: 'Child folders inherit color from parent folders.'
            },
            folderSortOrder: {
                name: 'Folder sort order',
                desc: 'Right-click any folder to set a different sort order for its children.',
                options: {
                    alphaAsc: 'A to Z',
                    alphaDesc: 'Z to A'
                }
            },
            showFileCount: {
                name: 'Show file count',
                desc: 'Display file counts next to folders, tags, and properties.'
            },
            showShortcutAndRecentItemIcons: {
                name: 'Show icons for shortcuts and recent items',
                desc: 'Display icons next to items in the Shortcuts and Recent sections.'
            },
            interfaceIcons: {
                name: 'Interface icons',
                desc: 'Edit toolbar, folder, tag, property, pinned, search, and sort icons.',
                buttonText: 'Edit icons'
            },
            applyColorToIconsOnly: {
                name: 'Apply color to icons only',
                desc: 'When enabled, custom colors are applied only to icons. When disabled, colors are applied to both icons and text labels.'
            },
            navRainbowMode: {
                name: 'Rainbow color mode (vault profile)',
                desc: 'Apply rainbow colors in the navigation pane.',
                options: {
                    off: 'Off',
                    textColor: 'Text color',
                    backgroundColor: 'Background color'
                }
            },
            navRainbowIntensity: {
                name: 'Color intensity (vault profile)',
                desc: 'With background color, sets the opacity of the rainbow colors. With text color, sets how much rainbow color is mixed into the text color.'
            },
            navRainbowShortcuts: {
                name: 'Shortcuts',
                desc: 'Colors shortcuts with the selected rainbow theme.'
            },
            navRainbowRecentItems: {
                name: 'Recent items',
                desc: 'Colors recent items with the selected rainbow theme.'
            },
            navRainbowFolders: {
                name: 'Folders',
                desc: 'Colors folders with the selected rainbow theme.'
            },
            navRainbowFolderScope: 'Folder scope',
            navRainbowTags: {
                name: 'Tags',
                desc: 'Colors tags with the selected rainbow theme.'
            },
            navRainbowTagScope: 'Tag scope',
            navRainbowProperties: {
                name: 'Properties',
                desc: 'Colors properties with the selected rainbow theme.'
            },
            navRainbowPropertyScope: 'Property scope',
            navRainbowScopeOptions: {
                root: 'Root level',
                child: 'Child level',
                all: 'Every level'
            },
            navRainbowNoTheme: 'None',
            navRainbowThemes: {
                name: 'Rainbow themes',
                desc: 'Create, edit, and delete custom rainbow themes.',
                buttonText: 'Manage themes'
            },
            navRainbowCopyLightToDark: 'Copy light mode color to dark mode',
            collapseItems: {
                name: 'Collapse items',
                desc: 'Choose what the expand/collapse all button affects.',
                options: {
                    all: 'All',
                    foldersOnly: 'Folders only',
                    tagsOnly: 'Tags only',
                    propertiesOnly: 'Properties only'
                }
            },
            keepSelectedItemExpanded: {
                name: 'Keep selected item expanded',
                desc: 'When collapsing, keep the selected item and its parents expanded.'
            },
            excludeVaultRootFromCollapse: {
                name: 'Skip vault root when collapsing',
                desc: 'When collapsing all items, leave the vault root folder in its current state.'
            },
            treeIndentation: {
                name: 'Tree indentation',
                desc: 'Adjust the indentation width for nested folders, tags, and properties (pixels).'
            },
            navItemHeight: {
                name: 'Item height',
                desc: 'Adjust the height of folders, tags, and properties in the navigation pane (pixels).'
            },
            navItemHeightScaleText: {
                name: 'Scale text with item height',
                desc: 'Reduce navigation text size when item height is decreased.'
            },
            showIndentGuides: {
                name: 'Show indent guides',
                desc: 'Display indent guides for nested folders, tags, and properties.'
            },
            navCountLeaderStyle: {
                name: 'Show leaders',
                desc: 'Display dots, dashes, or a line between item names and file counts.',
                options: {
                    none: 'None',
                    dots: 'Dots (...)',
                    dashes: 'Dashes (---)',
                    line: 'Line'
                }
            },
            rootItemSpacing: {
                name: 'Root item spacing',
                desc: 'Spacing between root-level folders, tags, and properties (pixels).'
            },
            showTags: {
                name: 'Show tags',
                desc: 'Display tags section in the navigator.'
            },
            tagSource: {
                name: 'Tag source',
                desc: 'With frontmatter only, tags in the note body are hidden and left unchanged when renaming, removing or deleting tags.',
                options: {
                    all: 'Frontmatter and note body',
                    frontmatter: 'Frontmatter only'
                }
            },
            showTagIcons: {
                name: 'Show tag icons',
                desc: 'Display icons next to tags in the navigation pane.'
            },
            inheritTagColors: {
                name: 'Inherit tag colors',
                desc: 'Child tags inherit color from parent tags.'
            },
            tagSortOrder: {
                name: 'Tag sort order',
                desc: 'Right-click any tag to set a different sort order for its children.',
                options: {
                    alphaAsc: 'A to Z',
                    alphaDesc: 'Z to A',
                    frequency: 'Frequency',
                    lowToHigh: 'low to high',
                    highToLow: 'high to low'
                }
            },
            showTagsFolder: {
                name: 'Show tags folder',
                desc: 'Display "Tags" as a collapsible folder.'
            },
            showUntaggedNotes: {
                name: 'Show untagged notes',
                desc: 'Display "Untagged" item for notes without any tags.'
            },
            filterTagsBySelection: {
                name: 'Filter tags by selection',
                desc: 'Only show tags that appear in notes within the selected folder or property.'
            },
            keepEmptyTagsProperty: {
                name: 'Retain tags property after removing last tag',
                desc: 'Keep the tags frontmatter property when all tags are removed. When disabled, the tags property is deleted from frontmatter.'
            },
            showProperties: {
                name: 'Show properties',
                desc: 'Display properties section in the navigator.',
                propertyKeysInfoPrefix: 'Configure properties in ',
                propertyKeysInfoLinkText: 'General > Property keys',
                propertyKeysInfoSuffix: ''
            },
            showPropertyIcons: {
                name: 'Show property icons',
                desc: 'Display icons next to properties in the navigation pane.'
            },
            inheritPropertyColors: {
                name: 'Inherit property colors',
                desc: 'Property values inherit color and background from their property key.'
            },
            propertySortOrder: {
                name: 'Property sort order',
                desc: 'Right-click any property to set a different sort order for its values.',
                options: {
                    alphaAsc: 'A to Z',
                    alphaDesc: 'Z to A',
                    frequency: 'Frequency',
                    lowToHigh: 'low to high',
                    highToLow: 'high to low'
                }
            },
            showPropertiesFolder: {
                name: 'Show properties folder',
                desc: 'Display "Properties" as a collapsible folder.'
            },
            filterPropertiesBySelection: {
                name: 'Filter properties by selection',
                desc: 'Only show properties that appear in notes within the selected folder or tag.'
            },
            hideTags: {
                name: 'Hide tags (vault profile)',
                desc: 'Comma-separated list of tag patterns. Name patterns: tag* (starting with), *tag (ending with). Path patterns: archive (tag and descendants), archive/* (descendants only), projects/*/drafts (mid-segment wildcard).',
                placeholder: 'archive*, *draft, projects/*/old'
            },
            hideNotesWithTags: {
                name: 'Hide notes with tags (vault profile)',
                desc: 'Comma-separated list of tag patterns. Notes containing matching tags are hidden. Name patterns: tag* (starting with), *tag (ending with). Path patterns: archive (tag and descendants), archive/* (descendants only), projects/*/drafts (mid-segment wildcard).',
                placeholder: 'archive*, *draft, projects/*/old'
            },
            enableFolderNotes: {
                name: 'Enable folder notes',
                desc: 'Folders with a matching note file are displayed as clickable links.'
            },
            folderNoteType: {
                name: 'Default folder note type',
                desc: 'Folder note type created from the context menu and preferred when a folder has folder notes of several types.',
                options: {
                    ask: 'Ask when creating',
                    markdown: 'Markdown',
                    canvas: 'Canvas',
                    base: 'Base'
                }
            },
            folderNoteName: {
                name: 'Folder note name',
                desc: 'Name of the folder note without extension. {{folder}} inserts the folder name; omit it for a fixed name such as index.'
            },
            folderNoteTemplate: {
                name: 'Folder note template',
                desc: 'Template file used when creating folder notes. Markdown templates can use Templater. Canvas and Base templates are copied as file content. Set template folder location in File operations & templates > Templates.',
                formatWarning: 'Template format must match the selected folder note type: .md, .canvas, or .base.'
            },
            folderNamesOpenFolderNotes: {
                name: 'Folder names open folder notes',
                desc: 'Clicking a folder name opens its folder note. When off, folder notes only provide folder metadata such as name, icon, and color.'
            },
            hideFolderNoteInList: {
                name: 'Hide folder notes in list',
                desc: 'Hide folder notes from appearing in the file list.'
            },
            pinCreatedFolderNote: {
                name: 'Pin created folder notes',
                desc: 'Pin folder notes when created from the context menu.'
            },
            folderNoteOpenLocation: {
                name: 'Open folder notes in',
                desc: 'Choose where folder notes open when clicking folder-note links.',
                options: {
                    currentTab: 'Current tab',
                    newTab: 'New tab',
                    rightSidebar: 'Right sidebar'
                }
            },
            showClosestFolderNoteInRightSidebar: {
                name: 'Right sidebar: Show closest folder note',
                desc: 'When a folder is selected, the right sidebar automatically shows the nearest ancestor folder note.'
            },
            confirmBeforeDelete: {
                name: 'Confirm before deleting',
                desc: 'Show confirmation dialog when deleting notes or folders'
            },
            deleteAttachments: {
                name: 'Delete attachments when deleting files',
                desc: "Automatically remove linked attachments and generated drawing previews if they're not used elsewhere",
                options: {
                    ask: 'Ask each time',
                    always: 'Always',
                    never: 'Never'
                }
            },
            moveFileConflicts: {
                name: 'Move conflicts',
                desc: 'When moving a file into a folder where a file with the same name already exists. Ask each time (rename, overwrite, cancel) or always rename.',
                options: {
                    ask: 'Ask each time',
                    rename: 'Always rename'
                }
            },
            metadataCleanup: {
                name: 'Clean up metadata',
                desc: 'Removes orphaned metadata left behind when files, folders, tags, or properties are deleted, moved, or renamed outside of Obsidian. This only affects the Notebook Navigator settings file.',
                buttonText: 'Clean metadata',
                error: 'Settings cleanup failed',
                loading: 'Checking metadata...',
                statusClean: 'No metadata to clean',
                statusCounts:
                    'Orphaned items: {folders} folders, {tags} tags, {properties} properties, {files} files, {pinned} pins, {separators} separators'
            },
            rebuildCache: {
                name: 'Rebuild cache',
                desc: 'Use this if you experience missing tags, incorrect previews or missing feature images. This can happen after sync conflicts or unexpected closures.',
                buttonText: 'Rebuild cache',
                error: 'Failed to rebuild cache',
                indexingTitle: 'Indexing vault...',
                progress: 'Updating Notebook Navigator cache.'
            },
            iconPackManagement: {
                downloadButton: 'Download',
                downloadingLabel: 'Downloading...',
                removeButton: 'Remove',
                statusInstalled: 'Downloaded (version {version})',
                statusNotInstalled: 'Not downloaded',
                versionUnknown: 'unknown',
                downloadFailed: 'Failed to download {name}. Check your connection and try again.',
                removeFailed: 'Failed to remove {name}.',
                infoNote:
                    'Downloaded icon packs sync installation state across devices. Icon packs stay in the local database on each device; sync only tracks whether to download or remove them. Icon packs download from the Notebook Navigator repository (https://github.com/johansan/notebook-navigator/tree/main/icon-assets).'
            },
            useFrontmatterMetadata: {
                name: 'Use frontmatter metadata',
                desc: 'Use frontmatter for note name, timestamps, icons, and colors'
            },
            frontmatterIconField: {
                name: 'Icon field',
                desc: 'Frontmatter field for file icons. Leave empty to use icons stored in settings.',
                placeholder: 'icon'
            },
            frontmatterColorField: {
                name: 'Color field',
                desc: 'Frontmatter field for file colors. Leave empty to use colors stored in settings.',
                placeholder: 'color'
            },
            frontmatterBackgroundField: {
                name: 'Background field',
                desc: 'Frontmatter field for background colors. Leave empty to use background colors stored in settings.',
                placeholder: 'background'
            },
            migrateIconsAndColorsFromSettings: {
                name: 'Migrate icons and colors from settings',
                desc: 'Stored in settings: {icons} icons, {colors} colors.',
                button: 'Migrate',
                buttonWorking: 'Migrating...',
                noticeNone: 'No file icons or colors stored in settings.',
                noticeDone: 'Migrated {migratedIcons}/{icons} icons, {migratedColors}/{colors} colors.',
                noticeFailures: 'Failed entries: {failures}.',
                noticeError: 'Migration failed. Check console for details.'
            },
            frontmatterNameFields: {
                name: 'Name fields',
                desc: 'Comma-separated list of frontmatter fields. First non-empty value is used. Falls back to file name.',
                placeholder: 'title, name'
            },
            frontmatterNameFormat: {
                name: 'Note name format',
                desc: 'Name shown for notes that have a frontmatter name. {{name}} is the frontmatter name, {{filename}} the file name, and {{date}} or {{date:FORMAT}} the date of a daily note. With {{date}} in the format, notes that are not daily notes show only the frontmatter name.',
                placeholder: '{{name}}'
            },
            frontmatterCreatedField: {
                name: 'Created timestamp field',
                desc: 'Frontmatter field name for the created timestamp. Leave empty to only use file system date.',
                placeholder: 'created'
            },
            frontmatterModifiedField: {
                name: 'Modified timestamp field',
                desc: 'Frontmatter field name for the modified timestamp. Leave empty to only use file system date.',
                placeholder: 'modified'
            },
            frontmatterTimestampFormat: {
                name: 'Timestamp format',
                desc: 'Format used to parse timestamps in frontmatter. Leave empty to use ISO 8601 parsing.',
                helpTooltip: 'Format using Moment',
                momentLinkText: 'Moment format',
                help: 'Common formats:\nYYYY-MM-DD[T]HH:mm:ss → 2025-01-04T14:30:45\nYYYY-MM-DD[T]HH:mm:ssZ → 2025-08-07T16:53:39+02:00\nDD/MM/YYYY HH:mm:ss → 04/01/2025 14:30:45\nMM/DD/YYYY h:mm:ss a → 01/04/2025 2:30:45 PM'
            },
            supportDevelopment: {
                name: 'Support development',
                desc: 'If you love using Notebook Navigator, please consider supporting its continued development.',
                buttonText: '❤️ Sponsor',
                coffeeButton: '☕️ Buy me a coffee'
            },
            markdownPointBanner: {
                heading: 'Do you make presentations?',
                atTop: {
                    name: 'Show MarkdownPoint banner at the top of settings',
                    desc: 'Switch off to show the banner below settings.'
                },
                messages: [
                    { headline: 'Write your slides in Obsidian.', subtext: 'Then lay out and animate in MarkdownPoint.' },
                    { headline: 'Beautiful presentations for free.', subtext: 'No subscription, no ads. Just free.' },
                    { headline: 'Every presentation is a local folder.', subtext: 'You own everything you create.' },
                    { headline: 'Animate like in Apple Motion.', subtext: 'With keyframes, paths, and morphs.' },
                    { headline: 'Use 3D models in your slides.', subtext: 'Import GLB or glTF, or generate one with Meshy.' },
                    { headline: 'Edit together in Dropbox or OneDrive.', subtext: 'Real-time with pointers and comments.' },
                    { headline: 'See every slide’s text in one place.', subtext: 'View outline and edit Markdown directly.' },
                    { headline: 'Snapping that just works.', subtext: 'Line up by spacing, size, and angle.' },
                    { headline: 'Export presentations as 4K videos.', subtext: 'With animations, sounds and music.' },
                    { headline: '3D characters that can walk and run.', subtext: 'Use the built-in agent to animate any object.' },
                    { headline: 'Highlight words with ==equal signs==.', subtext: '**Bold** and *italic* work fine too.' },
                    { headline: 'Full support for charts and tables.', subtext: 'Columns, bars, lines, pie charts and more.' },
                    { headline: 'Share presentations as web pages.', subtext: 'Publish them with a free account.' },
                    { headline: 'Advanced 3D lighting like Blender.', subtext: 'Point, directional, spot, and area lights.' },
                    { headline: 'Track your presentations in Git.', subtext: 'A presentation is an MD file and a JSON file.' },
                    { headline: 'Focus on content without distractions.', subtext: 'Edit in Obsidian, arrange in MarkdownPoint.' },
                    { headline: 'Advanced theming support.', subtext: 'Build your own or browse the online gallery.' },
                    { headline: 'Rigid-body physics built-in.', subtext: 'Make your 3D scenes come alive.' },
                    { headline: 'Advanced shape operations.', subtext: 'Unite, subtract, intersect, or exclude shapes.' },
                    { headline: 'Code, LaTeX and Mermaid support.', subtext: 'Everything you expect from a Markdown editor.' },
                    { headline: 'Free for personal and commercial use.', subtext: 'Available for Linux, Mac and Windows.' }
                ]
            },
            checkForNewVersionOnStart: {
                name: 'Check for new version on start',
                desc: 'Checks for new plugin releases on startup and shows a notification when an update is available. Checks occur at most once per day.',
                status: 'New version available: {version}'
            },
            startupDebugLogging: {
                name: 'Startup debug logging',
                desc: 'Write startup diagnostics to a timestamped markdown file in the vault root, then stop after startup settles. The file may sync and can include file paths.'
            },
            whatsNew: {
                name: "What's new in Notebook Navigator {version}",
                desc: 'See recent updates and improvements',
                buttonText: 'View recent updates'
            },
            showReleaseNotes: {
                name: 'Show release notes after updating',
                desc: "Disable to stop the What's new dialog from opening automatically after updates."
            },
            masteringVideo: {
                name: 'Mastering Notebook Navigator (video)',
                desc: 'This video covers everything you need to be productive in Notebook Navigator, including hot keys, search, tags and advanced customization.'
            },
            cacheStatistics: {
                localCache: 'Local cache',
                items: 'items',
                withTags: 'with tags',
                withPreviewText: 'with preview text',
                withFeatureImage: 'with feature image',
                withMetadata: 'with metadata'
            },
            metadataInfo: {
                successfullyParsed: 'Successfully parsed',
                itemsWithName: 'items with name',
                withCreatedDate: 'with created date',
                withModifiedDate: 'with modified date',
                withIcon: 'with icon',
                withColor: 'with color',
                failedToParse: 'Failed to parse',
                createdDates: 'created dates',
                modifiedDates: 'modified dates',
                checkTimestampFormat: 'Check your timestamp format.',
                exportFailed: 'Export errors'
            }
        }
    },
    whatsNew: {
        title: "What's new in Notebook Navigator",
        openBannerImage: 'Open release banner image',
        supportMessage: 'If you find Notebook Navigator helpful, please consider supporting its development.',
        supportButton: 'Buy me a coffee',
        thanksButton: 'Thanks!'
    }
};
