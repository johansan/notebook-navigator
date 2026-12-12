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
 * Italian language strings for Notebook Navigator
 * Organized by feature/component for easy maintenance
 */
export const STRINGS_IT = {
    language: {
        downloading: 'Download delle lingue…',
        continueInEnglish: 'Continua in inglese',
        downloadFailed: 'Download delle lingue non riuscito. Notebook Navigator usa l’inglese.'
    },
    // Common UI elements
    common: {
        cancel: 'Annulla', // Button text for canceling dialogs and operations (English: Cancel)
        delete: 'Elimina', // Button text for delete operations in dialogs (English: Delete)
        clear: 'Cancella', // Button text for clearing values (English: Clear)
        remove: 'Rimuovi', // Button text for remove operations in dialogs (English: Remove)
        restoreDefault: 'Ripristina predefinito', // Button text for restoring values to defaults (English: Restore default)
        submit: 'Invia', // Button text for submitting forms and dialogs (English: Submit)
        save: 'Salva', // Button text for saving settings and dialogs (English: Save)
        lightMode: 'Modalità chiara', // Label for light theme mode (English: Light mode)
        darkMode: 'Modalità scura', // Label for dark theme mode (English: Dark mode)
        noSelection: 'Nessuna selezione', // Placeholder text when no folder or tag is selected (English: No selection)
        untagged: 'Senza etichette', // Label for notes without any tags (English: Untagged)
        featureImageAlt: 'Immagine in evidenza', // Alt text for thumbnail/preview images (English: Feature image)
        unknownError: 'Errore sconosciuto', // Generic fallback when an error has no message (English: Unknown error)
        clipboardWriteError: 'Impossibile scrivere negli appunti',
        updateBannerTitle: 'Aggiornamento Notebook Navigator disponibile',
        updateBannerInstruction: 'Aggiorna in Impostazioni -> Plugin della community',
        previous: 'Precedente', // Generic aria label for previous navigation (English: Previous)
        next: 'Successivo' // Generic aria label for next navigation (English: Next)
    },

    // List pane
    listPane: {
        emptyStateNoSelection: "Seleziona una cartella o un'etichetta per visualizzare le note", // Message shown when no folder or tag is selected (English: Select a folder or tag to view notes)
        emptyStateNoNotes: 'Nessuna nota', // Message shown when a folder/tag has no notes (English: No notes)
        pinnedSection: 'Fissate', // Header for the pinned notes section at the top of file list (English: Pinned)
        notesSection: 'Note', // Header shown between pinned and regular items when showing documents only (English: Notes)
        filesSection: 'File', // Header shown between pinned and regular items when showing supported or all files (English: Files)
        hiddenItemAriaLabel: '{name} (nascosto)', // Accessibility label applied to list items that are normally hidden
        collapseGroup: 'Comprimi gruppo',
        expandGroup: 'Espandi gruppo',
        manualSortTitle: 'Ordinamento manuale: {property}',
        manualSortHint: 'Trascina per riordinare. L\'ordine è salvato come valori indice numerici nella proprietà "{property}".',
        manualSortNonMarkdownHint: 'I file non Markdown sono mostrati in fondo e non possono essere riordinati.',
        unsortedSection: 'Non ordinato',
        // MarkdownPoint presentation rows: the cover slide count and the presentation.mdpoint detail labels
        presentation: {
            slideCount: '{count} diapositive',
            slideCountOne: '1 diapositiva',
            theme: 'Tema',
            slides: 'Diapositive',
            size: 'Dimensioni'
        },
        propertyGroupNoValue: 'Nessuno',
        manualSortDone: 'Fatto',
        manualSortMultipleWriteFailure: '{count} file non riusciti; primo: {path}: {message}'
    },

    // Tag list
    tagList: {
        untaggedLabel: 'Senza etichette', // Label for the special item showing notes without tags (English: Untagged)
        tags: 'Etichette' // Label for the tags virtual folder (English: Tags)
    },

    // Navigation pane
    navigationPane: {
        shortcutsHeader: 'Scorciatoie', // Header label for shortcuts section in navigation pane (English: Shortcuts)
        recentFilesHeader: 'File recenti', // Header label for recent files section in navigation pane (English: Recent files)
        properties: 'Proprietà',
        folders: 'Cartelle',
        tags: 'Etichette',
        calendar: 'Calendario',
        reorderRootFoldersTitle: 'Riordina navigazione',
        reorderRootFoldersHint: 'Usa frecce o trascina per riordinare',
        vaultRootLabel: 'Vault',
        resetAllFolders: 'Ripristina tutte le cartelle',
        resetAllTags: 'Ripristina tutte le etichette',
        resetAllProperties: 'Ripristina tutte le proprietà',
        pinShortcuts: 'Fissa scorciatoie',
        pinShortcutsAndRecentFiles: 'Fissa scorciatoie e file recenti',
        unpinShortcuts: 'Rimuovi fissatura scorciatoie',
        unpinShortcutsAndRecentFiles: 'Rimuovi fissatura scorciatoie e file recenti',
        resizePinnedShortcuts: 'Ridimensiona le scorciatoie fissate',
        profileMenuAria: 'Cambia profilo vault'
    },

    navigationCalendar: {
        ariaLabel: 'Calendario',
        dailyNotesNotEnabled: 'Il plugin delle note giornaliere non è abilitato.',
        noteHiddenByProfile: 'La nota del calendario è nascosta dal profilo del vault corrente.',
        createDailyNote: {
            title: 'Nuova nota giornaliera',
            message: 'Il file {filename} non esiste. Vuoi crearlo?',
            confirmButton: 'Crea'
        },
        helpModal: {
            title: 'Scorciatoie del calendario',
            items: [
                'Fai clic su un giorno per aprire o creare una nota giornaliera. Settimane, mesi, trimestri e anni funzionano allo stesso modo.',
                'Un punto pieno sotto un giorno indica che ha una nota. Un punto vuoto indica che ha attività incomplete.',
                "Se una nota ha un'immagine in evidenza, appare come sfondo del giorno."
            ],
            dateFilterCmdCtrl: "`Cmd/Ctrl`+clic su una data per filtrare per quella data nell'elenco dei file.",
            dateFilterOptionAlt: "`Option/Alt`+clic su una data per filtrare per quella data nell'elenco dei file."
        }
    },

    dailyNotes: {
        createFailed: 'Impossibile creare la nota giornaliera.'
    },

    templates: {
        invalidTokens: 'Il modello "{name}" contiene token non validi: {tokens}',
        invalidFileNameTokens: 'Il formato del nome file di "{name}" contiene token non validi: {tokens}',
        readFailed: 'Impossibile leggere il modello "{name}". La nota è stata creata senza di esso.',
        folderNotSet: 'Imposta la cartella dei modelli in Operazioni sui file e modelli > Modelli prima di creare note da modello.',
        templateNotFound: 'Il modello "{name}" non è stato trovato.',
        folderNotFound: 'La cartella "{name}" non è stata trovata.',
        templaterMissing: 'Il plugin Templater non è installato. Cambia il motore dei modelli in Operazioni sui file e modelli > Modelli.'
    },

    shortcuts: {
        folderExists: 'Cartella già presente nelle scorciatoie',
        noteExists: 'Nota già presente nelle scorciatoie',
        tagExists: 'Etichetta già presente nelle scorciatoie',
        propertyExists: 'Proprietà già presente nelle scorciatoie',
        invalidProperty: 'Scorciatoia proprietà non valida',
        searchExists: 'Scorciatoia di ricerca già esistente',
        emptySearchQuery: 'Inserisci una query di ricerca prima di salvare',
        emptySearchName: 'Inserisci un nome prima di salvare la ricerca',
        add: 'Aggiungi alle scorciatoie',
        addNotesCount: 'Aggiungi {count} note alle scorciatoie',
        addFilesCount: 'Aggiungi {count} file alle scorciatoie',
        rename: 'Rinomina scorciatoia',
        remove: 'Rimuovi dalle scorciatoie',
        removeAll: 'Rimuovi tutte le scorciatoie',
        removeAllConfirm: 'Rimuovere tutte le scorciatoie?',
        folderNotesPinned: 'Fissate {count} note cartella',
        addPeriodicNote: 'Aggiungi nota periodica',
        periodicNotes: {
            day: 'Nota giornaliera',
            week: 'Nota settimanale',
            month: 'Nota mensile',
            quarter: 'Nota trimestrale',
            year: 'Nota annuale'
        }
    },

    // Pane header
    paneHeader: {
        collapseAllFolders: 'Comprimi elementi', // Tooltip for button that collapses expanded items (English: Collapse items)
        expandAllFolders: 'Espandi tutti gli elementi', // Tooltip for button that expands all items (English: Expand all items)
        collapseAllListGroups: "Comprimi tutti i gruppi dell'elenco",
        expandAllListGroups: "Espandi tutti i gruppi dell'elenco",
        showCalendar: 'Mostra calendario',
        hideCalendar: 'Nascondi calendario',
        newFolder: 'Nuova cartella', // Tooltip for create new folder button (English: New folder)
        newNote: 'Nuova nota', // Tooltip for create new note button (English: New note)
        mobileBackToNavigation: 'Torna alla navigazione', // Mobile-only back button text to return to navigation pane (English: Back to navigation)
        changeChildSortOrder: 'Cambia ordine',
        changeSortAndGroup: 'Cambia ordine e raggruppamento',
        resetViewToDefaults: 'Ripristina vista alle impostazioni predefinite',
        manualSort: 'Ordinamento manuale',
        editSortOrder: 'Modifica ordinamento...',
        removeSortProperty: 'Rimuovi proprietà di ordinamento',
        descendants: 'discendenti',
        subfolders: 'sottocartelle',
        subtags: 'sottoetichette',
        childValues: 'valori figli',
        applySortAndGroupToDescendants: (target: string) => `Applica ordinamento e raggruppamento a ${target}`,
        applyAppearanceToDescendants: (target: string) => `Applica aspetto a ${target}`,
        resetAppearanceInDescendants: (target: string) => `Reimposta aspetto in ${target}`,
        showFolders: 'Mostra navigazione', // Tooltip for button to show the navigation pane (English: Show navigation)
        reorderRootFolders: 'Riordina navigazione',
        finishRootFolderReorder: 'Fatto',
        showExcludedItems: 'Mostra cartelle, etichette e note nascoste', // Tooltip for button to show hidden items (English: Show hidden items)
        hideExcludedItems: 'Nascondi cartelle, etichette e note nascoste', // Tooltip for button to hide hidden items (English: Hide hidden items)
        showDualPane: 'Mostra doppio pannello', // Tooltip for button to show dual-pane layout (English: Show dual panes)
        showSinglePane: 'Mostra pannello singolo', // Tooltip for button to show single-pane layout (English: Show single pane)
        dualPaneAutoFallbackNotice:
            'I pannelli doppi non sono disponibili quando la barra laterale è troppo stretta. Per modificarlo, imposta "Quando la barra laterale è troppo stretta" su "Non fare nulla" in Impostazioni > Aspetto e comportamento.',
        changeAppearance: 'Cambia aspetto', // Tooltip for button to change folder appearance settings (English: Change appearance)
        changeAppearanceCustomized: 'Cambia aspetto, personalizzato',
        showNotesFromSubfolders: 'Mostra note da sottocartelle',
        showFilesFromSubfolders: 'Mostra file da sottocartelle',
        showNotesFromDescendants: 'Mostra note da discendenti',
        showFilesFromDescendants: 'Mostra file da discendenti',
        search: 'Cerca' // Tooltip for search button (English: Search)
    },
    // Search input
    searchInput: {
        placeholder: 'Cerca...', // Placeholder text for search input (English: Search...)
        placeholderVault: 'Cerca nel vault...',
        placeholderOmnisearch: 'Omnisearch...', // Placeholder text when Omnisearch provider is active (English: Omnisearch...)
        clearSearch: 'Cancella ricerca', // Tooltip for clear search button (English: Clear search)
        switchToFilterSearch: 'Passa alla ricerca con filtro',
        switchToOmnisearch: 'Passa a Omnisearch',
        saveSearchShortcut: 'Salva scorciatoia ricerca',
        removeSearchShortcut: 'Rimuovi scorciatoia ricerca',
        shortcutModalTitle: 'Salva scorciatoia ricerca',
        shortcutNamePlaceholder: 'Inserisci nome scorciatoia',
        shortcutStartIn: 'Inizia sempre in: {path}',
        searchHelp: 'Sintassi di ricerca',
        searchHelpTitle: 'Sintassi di ricerca',
        searchHelpModal: {
            intro: "La ricerca con filtro trova le note per nomi visualizzati, alias, proprietà, etichette, date e filtri, combinati in una query (es. `meeting .status=active #work @thisweek`). Fai clic sull'icona a stella per salvare una ricerca come scorciatoia.",
            introInstallOmnisearch: 'La ricerca full-text nel contenuto delle note richiede il plugin Omnisearch.',
            introSwitching: "Passa tra ricerca con filtro e Omnisearch usando i tasti freccia su/giù o cliccando sull'icona di ricerca.",
            activeFilterSearch: 'La ricerca con filtro è attiva.',
            activeOmnisearch: 'Omnisearch è attivo.',
            omnisearchIntro:
                "Omnisearch esegue una ricerca full-text nel contenuto delle note dell'intero vault. Notebook Navigator mostra le corrispondenze che appartengono alla cartella, all'etichetta o alla selezione corrente.",
            sections: {
                fileNames: {
                    title: 'Nomi file e alias',
                    items: [
                        '`word` Trova note con "word" nel nome visualizzato o in un alias.',
                        '`word1 word2` Ogni parola deve corrispondere al nome visualizzato o a uno degli alias.',
                        '`-word` Escludi note con "word" nel nome visualizzato o in un alias.',
                        '`"text"` Trova il testo letteralmente; un termine che inizia con virgolette doppie non viene mai interpretato come etichetta, proprietà, data o filtro (ad esempio: `".F"`).',
                        '`-"text"` Escludi note con il testo letterale nel nome visualizzato o in un alias.'
                    ]
                },
                tags: {
                    title: 'Etichette',
                    items: [
                        "`#tag` Includi note con l'etichetta (trova anche etichette nidificate come `#tag/subtag`).",
                        '`#` Includi solo note con etichette.',
                        "`-#tag` Escludi note con l'etichetta.",
                        '`-#` Includi solo note senza etichette.',
                        '`#tag1 #tag2` Trova entrambe le etichette (AND implicito).',
                        '`#tag1 AND #tag2` Trova entrambe le etichette (AND esplicito).',
                        '`#tag1 OR #tag2` Trova una delle etichette.',
                        '`#a OR #b AND #c` AND ha priorità maggiore: trova `#a`, o entrambi `#b` e `#c`.',
                        "Cmd/Ctrl+Clic su un'etichetta per aggiungere con AND. Cmd/Ctrl+Shift+Clic per aggiungere con OR."
                    ]
                },
                properties: {
                    title: 'Proprietà',
                    items: [
                        '`.key` Includi le note con una chiave di proprietà che inizia con `key`.',
                        '`.key=value` Includi note in cui il valore della proprietà contiene `value`.',
                        '`.key=null` Includi note in cui la proprietà `key` esiste ma non ha un valore. `.key="null"` cerca il testo `null`.',
                        '`."Reading Status"` Includi note con una chiave di proprietà che contiene spazi.',
                        '`."Reading Status"="In Progress"` Chiavi e valori con spazi devono essere racchiusi tra virgolette doppie.',
                        '`-.key` Escludi le note con una chiave di proprietà che inizia con `key`.',
                        '`-.key=value` Escludi note in cui il valore della proprietà contiene `value`.',
                        '`-.key=null` Escludi note in cui la proprietà `key` esiste ma non ha un valore.',
                        'Cmd/Ctrl+Clic su una proprietà per aggiungere con AND. Cmd/Ctrl+Shift+Clic per aggiungere con OR.'
                    ]
                },
                tasks: {
                    title: 'Filtri',
                    items: [
                        '`has:task` Includi note con attività non completate.',
                        '`-has:task` Escludi note con attività non completate.',
                        '`folder:meetings` Includi note in cui un nome di cartella contiene `meetings`.',
                        '`folder:/work/meetings` Includi note solo in `work/meetings` (non sottocartelle).',
                        '`folder:/` Includi note solo nella radice del vault.',
                        '`-folder:archive` Escludi note in cui un nome di cartella contiene `archive`.',
                        '`-folder:/archive` Escludi note solo in `archive` (non sottocartelle).',
                        '`ext:md` Includi note con estensione `md` (`ext:.md` è anche supportato).',
                        '`-ext:pdf` Escludi note con estensione `pdf`.',
                        'Combina con etichette, nomi e date (ad esempio: `folder:/work/meetings ext:md @thisweek`).'
                    ]
                },
                connectors: {
                    title: 'Comportamento AND/OR',
                    items: [
                        '`AND` e `OR` sono operatori solo nelle query composte esclusivamente da etichette e proprietà.',
                        'Le query esclusive di etichette e proprietà contengono solo filtri di etichette e proprietà: `#tag`, `-#tag`, `#`, `-#`, `.key`, `-.key`, `.key=value`, `-.key=value`.',
                        'Se una query include nomi, date (`@...`), filtri attività (`has:task`), filtri cartella (`folder:...`) o filtri estensione (`ext:...`), `AND` e `OR` vengono cercati come parole.',
                        'Esempio di query con operatori: `#work OR .status=started`.',
                        'Esempio di query mista: `#work OR ext:md` (`OR` viene cercato nei nomi dei file).'
                    ]
                },
                dates: {
                    title: 'Date',
                    items: [
                        '`@today` Trova note di oggi usando il campo data predefinito.',
                        '`@yesterday`, `@last7d`, `@last30d`, `@thisweek`, `@thismonth` Intervalli di date relativi.',
                        '`@2026-02-07` Trova un giorno specifico (supporta anche `@20260207`).',
                        '`@2026` Trova un anno solare.',
                        '`@2026-02` o `@202602` Trova un mese solare.',
                        '`@2026-W05` o `@2026W05` Trova una settimana ISO.',
                        '`@2026-Q2` o `@2026Q2` Trova un trimestre solare.',
                        '`@13/02/2026` Formati numerici con separatori (`@07022026` segue le tue impostazioni locali in caso di ambiguità).',
                        '`@2026-02-01..2026-02-07` Trova un intervallo di giorni inclusivo (estremi aperti supportati).',
                        '`@c:...` o `@m:...` Indica data di creazione o modifica.',
                        '`-@...` Escludi una corrispondenza di data.'
                    ]
                },
                omnisearch: {
                    title: 'Omnisearch',
                    items: [
                        'La query viene inviata al plugin Omnisearch e segue la sintassi delle query di Omnisearch. I token della ricerca con filtro come `#tag`, `.property` e `@date` non hanno alcun significato speciale.',
                        'Quando è selezionata una cartella, `path:"<folder>/"` viene aggiunto alla query in modo che Omnisearch cerchi in quella cartella e nelle sue sottocartelle. Le query che contengono già `path:` vengono inviate senza modifiche.',
                        'Omnisearch restituisce al massimo 50 risultati ordinati per rilevanza. Le ricerche con più corrispondenze omettono le note con classificazione più bassa.',
                        "Limitare la ricerca a percorsi di cartelle con caratteri non-ASCII richiede Omnisearch 1.30.0 o successivo. Le versioni precedenti cercano nell'intero vault e i risultati vengono poi filtrati per cartella.",
                        'Le query con meno di 3 caratteri possono essere lente nei vault grandi.',
                        'Le anteprime delle note mostrano estratti di Omnisearch invece del testo di anteprima predefinito.'
                    ]
                }
            }
        }
    },

    // Context menus
    contextMenu: {
        file: {
            openInNewTab: 'Apri in nuova scheda',
            openToRight: 'Apri a destra',
            openInNewWindow: 'Apri in nuova finestra',
            openMultipleInNewTabs: 'Apri {count} note in nuove schede',
            openMultipleFilesInNewTabs: 'Apri {count} file in nuove schede',
            openMultipleToRight: 'Apri {count} note a destra',
            openMultipleFilesToRight: 'Apri {count} file a destra',
            openMultipleInNewWindows: 'Apri {count} note in nuove finestre',
            openMultipleFilesInNewWindows: 'Apri {count} file in nuove finestre',
            pinNote: 'Fissa nota',
            pinFile: 'Fissa file',
            unpinNote: 'Rimuovi fissatura nota',
            unpinFile: 'Rimuovi fissatura file',
            pinMultipleNotes: 'Fissa {count} note',
            pinMultipleFiles: 'Fissa {count} file',
            unpinMultipleNotes: 'Rimuovi fissatura {count} note',
            unpinMultipleFiles: 'Rimuovi fissatura {count} file',
            duplicateNote: 'Duplica nota',
            duplicateFile: 'Duplica file',
            duplicateMultipleNotes: 'Duplica {count} note',
            duplicateMultipleFiles: 'Duplica {count} file',
            openVersionHistory: 'Apri cronologia versioni',
            revealInFolder: 'Mostra nella cartella',
            revealInFinder: 'Mostra nel Finder',
            showInExplorer: 'Mostra in Esplora file',
            openInDefaultApp: "Apri nell'app predefinita",
            renameNote: 'Rinomina nota',
            renameFile: 'Rinomina file',
            deleteNote: 'Elimina nota',
            deleteFile: 'Elimina file',
            setCalendarHighlight: 'Imposta evidenziazione',
            removeCalendarHighlight: 'Rimuovi evidenziazione',
            deleteMultipleNotes: 'Elimina {count} note',
            deleteMultipleFiles: 'Elimina {count} file',
            moveNoteToFolder: 'Sposta nota in...',
            moveFileToFolder: 'Sposta file in...',
            moveMultipleNotesToFolder: 'Sposta {count} note in...',
            moveMultipleFilesToFolder: 'Sposta {count} file in...',
            mergeNotes: 'Unisci {count} note...',
            mergeNotesInGroup: 'Unisci note nel gruppo...',
            setManualSortGroupHeader: 'Imposta intestazione gruppo',
            changeManualSortGroupHeader: 'Cambia intestazione gruppo',
            manualSortGroupHeader: {
                title: 'Intestazione gruppo',
                copyStyle: 'Copia stile intestazione',
                pasteStyle: 'Incolla stile intestazione',
                remove: 'Rimuovi intestazione gruppo'
            },
            addTag: 'Aggiungi etichetta',
            addPropertyKey: 'Imposta proprietà',
            removeTag: 'Rimuovi etichetta',
            removeAllTags: 'Rimuovi tutte le etichette',
            changeIcon: 'Cambia icona',
            changeColor: 'Cambia colore'
        },
        folder: {
            newNote: 'Nuova nota',
            newNoteFromTemplate: 'Nuova nota da modello',
            newFolder: 'Nuova cartella',
            newCanvas: 'Nuova canvas',
            newBase: 'Nuova base',
            newDrawing: 'Nuovo disegno',
            newExcalidrawDrawing: 'Nuovo disegno Excalidraw',
            newTldrawDrawing: 'Nuovo disegno Tldraw',
            duplicateFolder: 'Duplica cartella',
            searchInFolder: 'Cerca nella cartella',
            createFolderNote: 'Crea nota cartella',
            setFolderTemplate: 'Imposta modello cartella...',
            changeFolderTemplate: 'Cambia modello cartella...',
            removeFolderTemplate: 'Rimuovi modello cartella',
            detachFolderNote: 'Scollega nota cartella',
            deleteFolderNote: 'Elimina nota cartella',
            changeIcon: 'Cambia icona',
            changeColor: 'Cambia colore',
            changeBackground: 'Cambia sfondo',
            excludeFolder: 'Nascondi cartella',
            unhideFolder: 'Mostra cartella',
            hideRootFolder: 'Nascondi cartella root',
            showRootFolder: 'Mostra cartella root',
            excludeFromDescendants: 'Nascondi dalle cartelle superiori',
            includeInDescendants: 'Mostra nelle cartelle superiori',
            hiddenFromParentsIndicator: 'Nascosta dagli elenchi delle cartelle superiori',
            moveFolder: 'Sposta cartella in...',
            renameFolder: 'Rinomina cartella',
            deleteFolder: 'Elimina cartella'
        },
        tag: {
            changeIcon: 'Cambia icona',
            changeColor: 'Cambia colore',
            changeBackground: 'Cambia sfondo',
            showTag: 'Mostra etichetta',
            hideTag: 'Nascondi etichetta'
        },
        property: {
            addKey: 'Configura chiavi proprietà',
            renameKey: 'Rinomina proprietà',
            deleteKey: 'Elimina proprietà'
        },
        navigation: {
            addSeparator: 'Aggiungi separatore',
            removeSeparator: 'Rimuovi separatore'
        },
        copy: {
            title: 'Copia',
            name: 'nome',
            noteLink: 'link alla nota',
            fileLink: 'link al file',
            noteLinkAsFootnote: 'link alla nota come nota a piè di pagina',
            fileLinkAsFootnote: 'link al file come nota a piè di pagina',
            noteEmbed: 'incorporamento della nota',
            fileEmbed: 'incorporamento del file',
            obsidianUrl: 'URL Obsidian',
            pathFromVaultFolder: 'percorso dalla cartella vault',
            pathFromSystemRoot: 'percorso dalla radice di sistema'
        },
        style: {
            title: 'Stile',
            copy: 'Copia stile',
            paste: 'Incolla stile',
            removeIcon: 'Rimuovi icona',
            removeColor: 'Rimuovi colore',
            removeBackground: 'Rimuovi sfondo',
            clear: 'Cancella stile'
        }
    },

    // Folder appearance menu
    folderAppearance: {
        appearance: 'Aspetto',
        sortBy: 'Ordina per',
        standardPreset: 'Standard',
        compactPreset: 'Compatto',
        defaultSuffix: '(predefinito)',
        defaultLabel: 'Predefinito',
        titleRows: {
            label: 'Righe titolo',
            option: (rows: number) => `${rows} ${rows === 1 ? 'riga' : 'righe'} titolo`
        },
        previewRows: {
            label: 'Righe anteprima',
            none: 'Nessuno',
            option: (rows: number) => `${rows} ${rows === 1 ? 'riga' : 'righe'} anteprima`
        },
        groupBy: 'Raggruppa per',
        tags: 'Etichette',
        properties: 'Proprietà',
        tasks: 'Attività',
        date: 'Data',
        parentFolder: 'Cartella superiore',
        textCount: {
            label: 'Conteggio testo',
            options: {
                none: 'Nessuno',
                words: 'Parole',
                characters: 'Caratteri',
                both: 'Parole e caratteri'
            }
        },
        resetAppearance: 'Reimposta aspetto',
        openPluginSettings: 'Apri impostazioni del plugin…'
    },

    // Modal dialogs
    modals: {
        bulkApply: {
            applyButton: 'Applica',
            applySortAndGroupTitle: (target: string) => `Applicare ordinamento e raggruppamento a ${target}?`,
            applyAppearanceTitle: (target: string) => `Applicare aspetto a ${target}?`,
            resetAppearanceTitle: (target: string) => `Reimpostare aspetto in ${target}?`,
            applyAppearanceMessage: (count: number, replacedCount: number) =>
                `L'aspetto cambierà per ${count} ${count === 1 ? 'elemento' : 'elementi'}. Aspetti personalizzati esistenti sostituiti: ${replacedCount}. Le preferenze di aspetto salvate vengono copiate una sola volta; ordinamento e raggruppamento restano invariati. Le modifiche future e i nuovi discendenti non sono collegati.`,
            resetAppearanceMessage: (count: number) =>
                `L'aspetto verrà reimpostato per ${count} ${count === 1 ? 'elemento' : 'elementi'}. Ordinamento e raggruppamento restano invariati. È una modifica una tantum; le modifiche future e i nuovi discendenti non sono collegati.`,
            affectedCountMessage: (count: number) => `Sostituzioni esistenti che cambieranno: ${count}.`
        },
        manualSortConfirm: {
            propertySortTitle: "Usare l'ordinamento manuale?",
            propertySortMessage: (property: string, count: number) =>
                `Questo cambia la vista corrente all'ordinamento manuale usando "${property}". La modifica dell'ordine scrive valori indice numerici in quella proprietà in ${count} ${count === 1 ? 'nota' : 'note'} secondo necessità.`,
            propertySortConfirmButton: 'Usa ordinamento manuale',
            removePropertyTitle: 'Rimuovere la proprietà di ordinamento?',
            removePropertyMessage: (property: string, count: number) =>
                `Questo rimuove "${property}" da ${count} ${count === 1 ? 'nota' : 'note'} nella lista corrente. L'ordinamento manuale verrà cancellato per quelle note.`,
            removePropertyConfirmButton: 'Rimuovi proprietà',
            compactTitle: 'Compattare i valori indice?',
            compactMessage: (count: number) =>
                `Questo riordino richiede più spazio numerico. ${count} ${count === 1 ? 'nota riceverà' : 'note riceveranno'} nuovi valori indice.`,
            compactConfirmButton: 'Compatta valori indice'
        },
        manualSortGroupHeader: {
            title: 'Imposta intestazione gruppo',
            titleLabel: 'Titolo',
            placeholder: 'Intestazione gruppo',
            icon: 'Icona',
            color: 'Colore',
            wordCount: 'Mostra il conteggio parole',
            wordCountTarget: 'Conteggio parole obiettivo',
            wordCountTargetPlaceholder: '10,000',
            wordCountTargetDescription:
                "Quando questo campo è vuoto, l'obiettivo del gruppo usa la proprietà obiettivo impostata in Impostazioni > Visualizzazione file > Conteggio parole e caratteri. Sovrascrivila impostando un valore obiettivo per questo gruppo.",
            description: "Personalizza l'intestazione di gruppo per questa nota. Lascia il titolo vuoto per rimuovere l'intestazione."
        },
        mergeNotes: {
            title: 'Unisci note',
            summary: 'Crea una nota da {count} note in {folder}.',
            frontmatterRule: 'Il frontmatter della prima nota viene mantenuto. Il frontmatter delle altre note viene rimosso.',
            crossFolderWarning:
                'Le note di origine si trovano in cartelle diverse. Link relativi e incorporamenti potrebbero smettere di funzionare nella nota unita.',
            outputName: 'Nome di output',
            outputNameDesc: 'La nota unita viene creata nella cartella mostrata sopra.',
            outputNamePlaceholder: 'Note unite',
            separator: 'Separatore',
            separatorDesc: 'Inserito tra le note.',
            separatorOptions: {
                none: 'Nessuno',
                blankLine: 'Riga vuota',
                horizontalRule: 'Linea orizzontale',
                heading: 'Intestazione con titolo della nota'
            },
            moveSourcesToTrash: 'Sposta le note di origine nel cestino dopo averle unite',
            mergeButton: 'Unisci'
        },
        navRainbowThemes: {
            title: 'Temi arcobaleno',
            builtInHeading: 'Temi integrati',
            customHeading: 'Temi personalizzati',
            noCustomThemes: 'Duplica un tema integrato o crea un nuovo tema.',
            newTheme: 'Nuovo tema',
            defaultName: 'Tema personalizzato',
            copyName: (name: string) => `${name} (copia)`,
            duplicate: 'Duplica',
            edit: 'Modifica',
            deleteTitle: 'Elimina tema arcobaleno',
            deleteMessage: (name: string) => `Eliminare "${name}"? Le sezioni che lo usano passano a "Nessuno".`,
            builtInNames: {
                rainbow: 'Arcobaleno',
                'color-cycle': 'Ciclo di colori',
                pastel: 'Pastello',
                fire: 'Fuoco',
                ice: 'Ghiaccio',
                ocean: 'Oceano',
                forest: 'Foresta',
                sunset: 'Tramonto',
                '70s': 'Anni 70',
                '80s': 'Anni 80'
            }
        },
        navRainbowThemeEditor: {
            newTitle: 'Nuovo tema arcobaleno',
            editTitle: 'Modifica tema arcobaleno',
            name: 'Nome',
            transitionStyle: {
                name: 'Stile di transizione',
                desc: 'Interpolazione utilizzata tra i colori.',
                options: {
                    hue: 'Tonalità',
                    rgb: 'RGB'
                }
            },
            consistentBrightness: {
                name: 'Luminosità uniforme tra le tonalità',
                desc: 'Interpola la luminosità tra i colori durante le transizioni di tonalità.'
            },
            separateDarkColors: {
                name: 'Colori separati per modalità chiara e scura',
                desc: 'Usa colori diversi per la modalità chiara e la modalità scura.'
            },
            colors: 'Colori',
            addColor: 'Aggiungi colore',
            removeColor: 'Rimuovi colore',
            reverseColors: 'Inverti colori',
            colorStop: (index: number) => `Colore ${index}`,
            position: 'Posizione',
            preview: 'Anteprima',
            previewItem: (index: number) => `Cartella ${index}`
        },
        iconPicker: {
            searchPlaceholder: 'Cerca icone...',
            recentlyUsedHeader: 'Usate di recente',
            emptyStateSearch: 'Inizia a digitare per cercare icone',
            emptyStateNoResults: 'Nessuna icona trovata',
            showingResultsInfo: 'Mostrati 50 di {count} risultati. Digita di più per restringere.',
            emojiInstructions: 'Digita o incolla qualsiasi emoji per usarla come icona',
            removeIcon: 'Rimuovi icona',
            removeFromRecents: 'Rimuovi dai recenti',
            allTabLabel: 'Tutte'
        },
        fileIconRuleEditor: {
            addRuleAria: 'Aggiungi regola'
        },
        interfaceIcons: {
            title: "Icone dell'interfaccia",
            fileItemsSection: 'Elementi file',
            items: {
                'nav-shortcuts': 'Scorciatoie',
                'nav-recent-files': 'File recenti',
                'nav-expand-all': 'Espandi tutto',
                'nav-collapse-all': 'Comprimi tutto',
                'nav-calendar': 'Calendario',
                'nav-tree-expand': 'Freccia albero: espandi',
                'nav-tree-collapse': 'Freccia albero: comprimi',
                'nav-hidden-items': 'Elementi nascosti',
                'nav-root-reorder': 'Riordina cartelle radice',
                'nav-new-folder': 'Nuova cartella',
                'nav-show-single-pane': 'Mostra pannello singolo',
                'nav-show-dual-pane': 'Mostra doppio pannello',
                'nav-profile-chevron': 'Freccia menu profilo',
                'list-search': 'Cerca',
                'list-reveal-file': 'Mostra file',
                'list-descendants': 'Note dalle sottocartelle',
                'list-expand-all': 'Espandi tutti i gruppi',
                'list-collapse-all': 'Comprimi tutti i gruppi',
                'list-sort-ascending': 'Ordine: crescente',
                'list-sort-descending': 'Ordine: decrescente',
                'list-sort-modified': 'Ordina per data di modifica',
                'list-sort-created': 'Ordina per data di creazione',
                'list-sort-title': 'Ordina per titolo',
                'list-sort-filename': 'Ordina per nome file',
                'list-sort-property': 'Ordina per proprietà',
                'list-appearance': 'Cambia aspetto',
                'list-new-note': 'Nuova nota',
                'list-pinned': 'Note fissate',
                'nav-folder-open': 'Cartella aperta',
                'nav-folder-closed': 'Cartella chiusa',
                'nav-tags': 'Etichette',
                'nav-tag': 'Etichetta',
                'nav-properties': 'Proprietà',
                'nav-property': 'Proprietà',
                'nav-property-value': 'Valore',
                'file-unfinished-task': 'Attività',
                'file-word-count': 'Conteggio parole',
                'file-character-count': 'Conteggio caratteri'
            }
        },
        colorPicker: {
            currentColor: 'Attuale',
            newColor: 'Nuovo',
            paletteDefault: 'Predefinito',
            paletteCustom: 'Personalizzato',
            copyColors: 'Copia colore',
            colorsCopied: 'Colore copiato negli appunti',
            pasteColors: 'Incolla colore',
            pasteClipboardError: 'Impossibile leggere gli appunti',
            pasteInvalidFormat: 'Previsto un valore colore hex',
            colorsPasted: 'Colore incollato con successo',
            resetUserColors: 'Cancella colori personalizzati',
            clearCustomColorsConfirm: 'Rimuovere tutti i colori personalizzati?',
            userColorSlot: 'Colore {slot}',
            recentColors: 'Colori recenti',
            clearRecentColors: 'Cancella colori recenti',
            removeRecentColor: 'Rimuovi colore',
            apply: 'Applica',
            pickerLabel: 'Selettore',
            hexLabel: 'HEX',
            hexInputLabel: 'Valore colore esadecimale',
            saturationValueArea: 'Saturazione e luminosità',
            hueSlider: 'Tonalità',
            alphaSlider: 'Trasparenza'
        },
        appearance: {
            tabIcon: 'Icona',
            tabColor: 'Colore',
            tabBackground: 'Sfondo',
            resetIcon: 'Rimuovi icona',
            resetColor: 'Rimuovi colore',
            resetBackground: 'Rimuovi sfondo',
            clear: 'Cancella stile',
            apply: 'Applica'
        },
        selectVaultProfile: {
            title: 'Seleziona profilo vault',
            currentBadge: 'Attivo',
            emptyState: 'Nessun profilo vault disponibile.'
        },
        tagOperation: {
            renameTitle: 'Rinomina etichetta {tag}',
            deleteTitle: 'Elimina etichetta {tag}',
            newTagPrompt: 'Nuovo nome etichetta',
            newTagPlaceholder: 'Inserisci nuovo nome etichetta',
            renameWarning: "Rinominando l'etichetta {oldTag} verranno modificati {count} {files}.",
            deleteWarning: "Eliminando l'etichetta {tag} verranno modificati {count} {files}.",
            modificationWarning: 'Questo aggiornerà le date di modifica dei file.',
            affectedFiles: 'File interessati:',
            andMore: '...e altri {count}',
            confirmRename: 'Rinomina etichetta',
            renameUnchanged: '{tag} invariata',
            renameNoChanges: '{oldTag} → {newTag} ({countLabel})',
            renameBatchNotFinalized: 'Rinominati {renamed}/{total}. Non aggiornati: {notUpdated}. Metadati e scorciatoie non aggiornati.',
            invalidTagName: 'Inserisci un nome etichetta valido.',
            descendantRenameError: "Impossibile spostare un'etichetta in sé stessa o in un discendente.",
            confirmDelete: 'Elimina etichetta',
            deleteBatchNotFinalized: 'Rimossi da {removed}/{total}. Non aggiornati: {notUpdated}. Metadati e scorciatoie non aggiornati.',
            checkConsoleForDetails: 'Controlla la console per i dettagli.',
            file: 'file',
            files: 'file',
            inlineParsingWarning: {
                title: 'Compatibilità delle etichette inline',
                message:
                    '{tag} contiene caratteri che Obsidian non può analizzare nelle etichette inline. Le etichette nel frontmatter non sono interessate.',
                confirm: 'Usa comunque'
            }
        },
        propertyOperation: {
            renameTitle: 'Rinomina proprietà {property}',
            deleteTitle: 'Elimina proprietà {property}',
            newKeyPrompt: 'Nuovo nome proprietà',
            newKeyPlaceholder: 'Inserisci il nuovo nome della proprietà',
            renameWarning: 'Rinominare la proprietà {property} modificherà {count} {files}.',
            renameConflictWarning:
                'La proprietà {newKey} esiste già in {count} {files}. Rinominare {oldKey} sostituirà i valori esistenti di {newKey}.',
            deleteWarning: 'Eliminare la proprietà {property} modificherà {count} {files}.',
            confirmRename: 'Rinomina proprietà',
            confirmDelete: 'Elimina proprietà',
            renameNoChanges: '{oldKey} → {newKey} (nessuna modifica)',
            renameSettingsUpdateFailed: 'Proprietà {oldKey} → {newKey} rinominata. Impossibile aggiornare le impostazioni.',
            deleteSingleSuccess: 'Proprietà {property} eliminata da 1 nota',
            deleteMultipleSuccess: 'Proprietà {property} eliminata da {count} note',
            deleteSettingsUpdateFailed: 'Proprietà {property} eliminata. Impossibile aggiornare le impostazioni.',
            invalidKeyName: 'Inserisci un nome di proprietà valido.'
        },
        fileSystem: {
            newFolderTitle: 'Nuova cartella',
            renameFolderTitle: 'Rinomina cartella',
            renameFileTitle: 'Rinomina file',
            deleteFolderTitle: "Eliminare '{name}'?",
            deleteFileTitle: "Eliminare '{name}'?",
            deleteFileAttachmentsTitle: 'Eliminare gli allegati del file?',
            moveFileConflictTitle: 'Conflitto di spostamento',
            folderNamePrompt: 'Inserisci nome cartella:',
            hideInOtherVaultProfiles: 'Nascondi in altri profili vault',
            renamePrompt: 'Inserisci nuovo nome:',
            renameVaultTitle: 'Cambia nome visualizzato vault',
            renameVaultPrompt: 'Inserisci nome visualizzato personalizzato (lascia vuoto per usare predefinito):',
            deleteFolderConfirm: 'Sei sicuro di voler eliminare questa cartella e tutto il suo contenuto?',
            deleteFileConfirm: 'Sei sicuro di voler eliminare questo file?',
            deleteFileAttachmentsDescriptionSingle: 'Questo allegato non è più utilizzato in nessuna nota. Vuoi eliminarlo?',
            deleteFileAttachmentsDescriptionMultiple: 'Questi allegati non sono più utilizzati in nessuna nota. Vuoi eliminarli?',
            deleteFileAttachmentsViewFileTreeAriaLabel: 'Albero dei file',
            deleteFileAttachmentsViewGalleryAriaLabel: 'Galleria',
            moveFileConflictDescriptionSingle: 'Un conflitto di file è stato trovato in "{folder}".',
            moveFileConflictDescriptionMultiple: '{count} conflitti di file sono stati trovati in "{folder}".',
            moveFileConflictAffectedFiles: 'File interessati',
            moveFileConflictItem: '"{name}" -> "{suggested}"{renameOnly}',
            moveFileConflictRenameOnly: '(solo rinomina)',
            moveFileConflictRename: 'Rinomina',
            moveFileConflictOverwrite: 'Sovrascrivi',
            removeAllTagsTitle: 'Rimuovi tutte le etichette',
            removeAllTagsFromNote: 'Sei sicuro di voler rimuovere tutte le etichette da questa nota?',
            removeAllTagsFromNotes: 'Sei sicuro di voler rimuovere tutte le etichette da {count} note?'
        },
        folderNoteType: {
            title: 'Seleziona tipo nota cartella',
            folderLabel: 'Cartella: {name}'
        },
        folderSuggest: {
            placeholder: (name: string) => `Sposta ${name} nella cartella...`,
            multipleFilesLabel: (count: number) => `${count} file`,
            navigatePlaceholder: 'Vai alla cartella...',
            instructions: {
                navigate: 'per navigare',
                move: 'per spostare',
                select: 'per selezionare',
                dismiss: 'per chiudere'
            }
        },
        homepage: {
            placeholder: 'Cerca file...',
            instructions: {
                navigate: 'per navigare',
                select: 'per impostare homepage',
                dismiss: 'per chiudere'
            }
        },
        templateCommand: {
            titleAdd: 'Aggiungi comando',
            titleEdit: 'Modifica comando',
            name: 'Nome del comando',
            namePlaceholder: 'Nuova nota riunione',
            template: 'Modello',
            templateDesc: 'Facoltativo. Senza modello si applica il modello cartella della cartella di destinazione, se impostato.',
            templatePlaceholder: 'Modelli/Riunione.md',
            fileNameFormat: 'Formato del nome file',
            fileNameFormatDesc:
                "I token come {{date:YYYYMMDD}} e {{prompt:Titolo}} vengono sostituiti all'esecuzione del comando. Ogni prompt chiede un valore e la stessa etichetta nel modello riceve lo stesso valore. {{number}} è uno in più del numero più alto usato dalle note nella cartella con lo stesso schema di nome, e {{number:00}} lo completa con zeri. Anche il modello può usare {{number}}, e {{title}} inserisce il nome file generato.",
            fileNameFormatPlaceholder: '{{date:YYYYMMDD}} {{prompt:Titolo}}',
            location: 'Posizione',
            folder: 'Cartella',
            folderPlaceholder: 'Riunioni',
            icon: 'Icona',
            placement: 'Pulsante',
            placementNone: 'Nessuno',
            placementRibbon: 'Barra multifunzione',
            placementTabBar: 'Barra delle schede'
        },
        templateFile: {
            placeholder: 'Cerca modelli...',
            instructions: {
                navigate: 'per navigare',
                select: 'per selezionare il modello',
                dismiss: 'per chiudere'
            }
        },
        navigationBanner: {
            placeholder: 'Cerca immagini...',
            svgMissingDimensions: 'Il file SVG selezionato non definisce larghezza, altezza o viewBox.',
            instructions: {
                navigate: 'per navigare',
                select: 'per impostare banner',
                dismiss: 'per chiudere'
            }
        },
        tagSuggest: {
            navigatePlaceholder: "Vai all'etichetta...",
            addPlaceholder: 'Cerca etichetta da aggiungere...',
            removePlaceholder: 'Seleziona etichetta da rimuovere...',
            createNewTag: 'Crea nuova etichetta: #{tag}',
            instructions: {
                navigate: 'per navigare',
                select: 'per selezionare',
                dismiss: 'per chiudere',
                add: "per aggiungere l'etichetta",
                remove: "per rimuovere l'etichetta"
            }
        },
        propertySuggest: {
            placeholder: 'Seleziona chiave proprietà...',
            navigatePlaceholder: 'Vai alla proprietà...',
            instructions: {
                navigate: 'per navigare',
                select: 'per aggiungere proprietà',
                dismiss: 'per chiudere'
            }
        },
        propertyKeyVisibility: {
            title: 'Visibilità chiavi proprietà',
            description:
                'Controlla dove vengono mostrati i valori delle proprietà. Le colonne corrispondono al pannello di navigazione, al pannello lista e al menu contestuale del file. Usa la riga in basso per attivare/disattivare tutte le righe di una colonna.',
            searchPlaceholder: 'Cerca chiavi proprietà...',
            propertyColumnLabel: 'Proprietà',
            showInNavigation: 'Mostra nella navigazione',
            showInList: 'Mostra nella lista',
            showInFileMenu: 'Mostra nel menu file',
            toggleAllInNavigation: 'Attiva/disattiva tutti nella navigazione',
            toggleAllInList: 'Attiva/disattiva tutti nella lista',
            toggleAllInFileMenu: 'Attiva/disattiva tutti nel menu file',
            applyButton: 'Applica',
            emptyState: 'Nessuna chiave proprietà trovata.'
        },
        welcome: {
            title: 'Benvenuto in {pluginName}',
            introText:
                'Ciao e benvenuto in Notebook Navigator, un file browser e calendario migliore per Obsidian. Prima di iniziare, ti consiglio davvero di guardare almeno i primi tre capitoli del video qui sotto, Mastering Notebook Navigator. Ti spiegano come funzionano i due pannelli e ti aiutano a iniziare rapidamente.',
            continueText:
                "Poi, se hai altri dieci minuti, continua con i capitoli sulla prima configurazione e sull'uso quotidiano. Troverai tutto ciò che ti serve per iniziare e potrai tornare in seguito per approfondire i dettagli. Troverai un link al video nella parte superiore delle impostazioni di Notebook Navigator.",
            thanksText: 'Buon divertimento con Notebook Navigator!',
            videoAlt: 'Padroneggiare Notebook Navigator 3',
            openVideoButton: 'Riproduci video',
            closeButton: 'Forse più tardi'
        }
    },
    // File system operations
    fileSystem: {
        errors: {
            createFolder: 'Impossibile creare cartella: {error}',
            createFile: 'Impossibile creare file: {error}',
            renameFolder: 'Impossibile rinominare cartella: {error}',
            renameFolderNoteConflict: 'Impossibile rinominare: "{name}" esiste già in questa cartella',
            renameFile: 'Impossibile rinominare file: {error}',
            deleteFolder: 'Impossibile eliminare cartella: {error}',
            deleteFile: 'Impossibile eliminare file: {error}',
            deleteAttachments: 'Impossibile eliminare gli allegati: {error}',
            mergeNotes: 'Impossibile unire le note: {error}',
            mergeNotesOpenOutput:
                'La nota unita è stata creata come {name}, ma non è stato possibile aprirla: {error}. Le note di origine non sono state modificate.',
            mergeNotesOpenSkipped: "Un'altra richiesta di apertura file ha avuto la precedenza.",
            mergeNotesTrashSources: 'Nota unita creata. Impossibile spostare {count} note di origine nel cestino.',
            duplicateNote: 'Impossibile duplicare nota: {error}',
            duplicateFolder: 'Impossibile duplicare cartella: {error}',
            openVersionHistory: 'Impossibile aprire cronologia versioni: {error}',
            versionHistoryNotFound: 'Comando cronologia versioni non trovato. Assicurati che Obsidian Sync sia abilitato.',
            revealInExplorer: 'Impossibile mostrare il file in Esplora file: {error}',
            openInDefaultApp: "Impossibile aprire nell'app predefinita: {error}",
            openInDefaultAppNotAvailable: "Apertura nell'app predefinita non disponibile su questa piattaforma",
            folderNoteAlreadyExists: 'La nota cartella esiste già',
            folderAlreadyExists: 'La cartella "{name}" esiste già',
            folderNotesDisabled: 'Abilita le note cartella nelle impostazioni per convertire i file',
            folderNoteAlreadyLinked: 'Questo file funge già da nota cartella',
            folderNoteNotFound: 'Nessuna nota cartella nella cartella selezionata',
            folderNoteUnsupportedExtension: 'Estensione file non supportata: {extension}',
            folderNoteMoveFailed: 'Impossibile spostare file durante la conversione: {error}',
            folderNoteRenameConflict: 'Un file chiamato "{name}" esiste già nella cartella',
            folderNoteConversionFailed: 'Impossibile convertire file in nota cartella',
            folderNoteConversionFailedWithReason: 'Impossibile convertire file in nota cartella: {error}',
            folderNoteOpenFailed: 'File convertito ma impossibile aprire nota cartella: {error}',
            failedToDeleteFile: 'Impossibile eliminare {name}: {error}',
            failedToDeleteMultipleFiles: 'Impossibile eliminare {count} file',
            versionHistoryNotAvailable: 'Servizio cronologia versioni non disponibile',
            drawingAlreadyExists: 'Un disegno con questo nome esiste già',
            failedToCreateDrawing: 'Impossibile creare disegno',
            noFolderSelected: 'Nessuna cartella selezionata in Notebook Navigator',
            noFileSelected: 'Nessun file selezionato'
        },
        warnings: {
            linkBreakingNameCharacters: 'Questo nome include caratteri che interrompono i link di Obsidian: #, |, ^, %%, [[, ]].',
            forbiddenNameCharactersAllPlatforms: 'I nomi non possono iniziare con un punto né includere : o /.',
            forbiddenNameCharactersWindows: 'I caratteri riservati di Windows non sono consentiti: <, >, ", \\, |, ?, *.'
        },
        notices: {
            folderExcludedFromDescendants: 'Nascosta dagli elenchi delle cartelle superiori: {name}',
            folderIncludedInDescendants: 'Mostrata negli elenchi delle cartelle superiori: {name}',
            mergeNotes: 'Unite {count} note in {name}'
        },
        notifications: {
            deletedMultipleFiles: 'Eliminati {count} file',
            movedMultipleFiles: 'Spostati {count} file in {folder}',
            folderNoteConversionSuccess: 'File convertito in nota cartella in "{name}"',
            folderMoved: 'Spostata cartella "{name}"',
            deepLinkCopied: 'URL Obsidian copiato negli appunti',
            nameCopied: 'Nome copiato negli appunti',
            pathCopied: 'Percorso copiato negli appunti',
            relativePathCopied: 'Percorso relativo copiato negli appunti',
            linkCopied: 'Link copiato negli appunti',
            footnoteLinkCopied: 'Link nota a piè di pagina copiato negli appunti',
            embedLinkCopied: 'Link di incorporamento copiato negli appunti',
            tagAddedToNote: 'Etichetta aggiunta a 1 nota',
            tagAddedToNotes: 'Etichetta aggiunta a {count} note',
            tagRemovedFromNote: 'Etichetta rimossa da 1 nota',
            tagRemovedFromNotes: 'Etichetta rimossa da {count} note',
            tagsClearedFromNote: 'Rimosse tutte le etichette da 1 nota',
            tagsClearedFromNotes: 'Rimosse tutte le etichette da {count} note',
            noTagsToRemove: 'Nessuna etichetta da rimuovere',
            noFilesSelected: 'Nessun file selezionato',
            mergeNotesRequireMultipleMarkdown: 'Seleziona almeno due note Markdown da unire',
            tagOperationsNotAvailable: 'Operazioni sulle etichette non disponibili',
            propertyOperationsNotAvailable: 'Operazioni sulle proprietà non disponibili',
            tagsRequireMarkdown: 'Le etichette sono supportate solo nelle note Markdown',
            propertiesRequireMarkdown: 'Le proprietà sono supportate solo nelle note Markdown',
            propertySetOnNote: 'Proprietà aggiornata su 1 nota',
            propertySetOnNotes: 'Proprietà aggiornata su {count} note',
            manualSortPropertyRemovedFromNote: 'Proprietà di ordinamento rimossa da 1 nota',
            manualSortPropertyRemovedFromNotes: 'Proprietà di ordinamento rimossa da {count} note',
            iconPackDownloaded: '{provider} scaricato',
            iconPackUpdated: '{provider} aggiornato ({version})',
            iconPackRemoved: '{provider} rimosso',
            iconPackLoadFailed: 'Impossibile caricare {provider}',
            hiddenFileReveal: 'Il file è nascosto. Abilita "Mostra elementi nascosti" per visualizzarlo'
        },
        confirmations: {
            deleteMultipleFiles: 'Sei sicuro di voler eliminare {count} file?',
            deleteConfirmation: 'Questa azione non può essere annullata.'
        },
        defaultNames: {
            untitled: 'Senza titolo'
        }
    },

    // Drag and drop operations
    dragDrop: {
        errors: {
            cannotMoveIntoSelf: 'Impossibile spostare una cartella in sé stessa o in una sottocartella.',
            itemAlreadyExists: 'Un elemento chiamato "{name}" esiste già in questa posizione.',
            failedToMove: 'Impossibile spostare: {error}',
            failedToCopy: 'Impossibile copiare "{name}": {error}',
            failedToAddTag: 'Impossibile aggiungere l\'etichetta "{tag}"',
            failedToSetProperty: 'Impossibile aggiornare la proprietà: {error}',
            failedToClearTags: 'Impossibile rimuovere le etichette',
            failedToMoveFolder: 'Impossibile spostare cartella "{name}"',
            failedToImportFiles: 'Impossibile importare: {names}'
        },
        notifications: {
            filesAlreadyExist: '{count} file esistono già nella destinazione',
            filesAlreadyHaveTag: '{count} file hanno già questa etichetta o una più specifica',
            filesAlreadyHaveProperty: '{count} file hanno già questa proprietà',
            noTagsToClear: 'Nessuna etichetta da rimuovere',
            fileImported: 'Importato 1 file',
            filesImported: 'Importati {count} file',
            fileCopied: 'Copiato 1 file',
            filesCopied: 'Copiati {count} file'
        }
    },

    // Date grouping
    dateGroups: {
        future: 'Futuro',
        today: 'Oggi',
        yesterday: 'Ieri',
        previous7Days: 'Ultimi 7 giorni',
        previous30Days: 'Ultimi 30 giorni'
    },

    // Plugin commands
    commands: {
        open: 'Apri', // Command palette: Opens the Notebook Navigator view (English: Open)
        toggleLeftSidebar: 'Attiva/disattiva barra laterale sinistra', // Command palette: Toggles left sidebar, opening Notebook Navigator when uncollapsing (English: Toggle left sidebar)
        openHomepage: 'Apri homepage', // Command palette: Opens the Notebook Navigator view and loads the homepage file (English: Open homepage)
        openDailyNote: 'Apri nota giornaliera',
        openWeeklyNote: 'Apri nota settimanale',
        openMonthlyNote: 'Apri nota mensile',
        openQuarterlyNote: 'Apri nota trimestrale',
        openYearlyNote: 'Apri nota annuale',
        openNextPeriodicNote: 'Apri nota periodica successiva',
        openPreviousPeriodicNote: 'Apri nota periodica precedente',
        openParentPeriodicNote: 'Apri nota periodica superiore',
        revealFile: 'Mostra file', // Command palette: Reveals and selects the currently active file in the navigator (English: Reveal file)
        search: 'Cerca', // Command palette: Toggle search in the file list (English: Search)
        searchVaultRoot: 'Cerca in tutto il vault', // Command palette: Selects the vault root folder and focuses search with subfolders included (English: Search whole vault)
        toggleDualPane: 'Attiva/disattiva doppio pannello', // Command palette: Toggles between single-pane and dual-pane layout (English: Toggle dual pane layout)
        toggleDualPaneOrientation: 'Cambia orientamento doppio pannello', // Command palette: Toggles dual-pane orientation between horizontal and vertical (English: Toggle dual pane orientation)
        toggleCalendar: 'Attiva/disattiva calendario', // Command palette: Toggles showing the calendar overlay in the navigation pane (English: Toggle calendar)
        selectVaultProfile: 'Seleziona profilo vault', // Command palette: Opens a modal to choose a different vault profile (English: Select vault profile)
        selectVaultProfile1: 'Seleziona profilo vault 1', // Command palette: Activates the first vault profile without opening the modal (English: Select vault profile 1)
        selectVaultProfile2: 'Seleziona profilo vault 2', // Command palette: Activates the second vault profile without opening the modal (English: Select vault profile 2)
        selectVaultProfile3: 'Seleziona profilo vault 3', // Command palette: Activates the third vault profile without opening the modal (English: Select vault profile 3)
        deleteFile: 'Elimina file', // Command palette: Deletes the currently active file (English: Delete file)
        createNewNote: 'Crea nuova nota', // Command palette: Creates a new note in the currently selected folder (English: Create new note)
        createNewNoteFromTemplate: 'Crea nuova nota da modello', // Command palette: Creates a new note from a template in the currently selected folder (English: Create new note from template)
        moveFiles: 'Sposta file', // Command palette: Move selected files to another folder (English: Move files)
        mergeNotes: 'Unisci note', // Command palette: Creates one note from selected Markdown notes (English: Merge notes)
        selectNextFile: 'Seleziona file successivo', // Command palette: Selects the next file in the current view (English: Select next file)
        selectPreviousFile: 'Seleziona file precedente', // Command palette: Selects the previous file in the current view (English: Select previous file)
        navigateBack: 'Naviga indietro',
        navigateForward: 'Naviga avanti',
        convertToFolderNote: 'Converti in nota cartella', // Command palette: Converts the active file into a folder note with a new folder (English: Convert to folder note)
        setAsFolderNote: 'Imposta come nota cartella', // Command palette: Renames the active file to its folder note name (English: Set as folder note)
        detachFolderNote: 'Scollega nota cartella', // Command palette: Renames the active folder note to a new name (English: Detach folder note)
        pinAllFolderNotes: 'Fissa tutte le note cartella', // Command palette: Pins all folder notes to shortcuts (English: Pin all folder notes)
        navigateToFolder: 'Vai alla cartella', // Command palette: Navigate to a folder using fuzzy search (English: Navigate to folder)
        navigateToTag: "Vai all'etichetta", // Command palette: Navigate to a tag using fuzzy search (English: Navigate to tag)
        navigateToProperty: 'Vai alla proprietà', // Command palette: Navigate to a property key or value using fuzzy search (English: Navigate to property)
        addShortcut: 'Aggiungi alle scorciatoie', // Command palette: Adds or removes the current file, folder, tag, or property from shortcuts (English: Add to shortcuts)
        openShortcut: 'Apri scorciatoia {number}',
        toggleDescendants: 'Attiva/disattiva discendenti', // Command palette: Toggles showing notes from descendants (English: Toggle descendants)
        toggleHidden: 'Attiva/disattiva cartelle, etichette e note nascoste', // Command palette: Toggles showing hidden items (English: Toggle hidden items)
        toggleTagSort: 'Attiva/disattiva ordinamento etichette', // Command palette: Toggles between alphabetical and frequency tag sorting (English: Toggle tag sort order)
        toggleTagsBySelection: 'Attiva/disattiva etichette per selezione',
        togglePropertiesBySelection: 'Attiva/disattiva proprietà per selezione',
        toggleCompactMode: 'Attiva/disattiva modalità compatta', // Command palette: Toggles list mode between standard and compact (English: Toggle compact mode)
        togglePinnedSection: 'Attiva/disattiva sezione fissata',
        collapseExpand: 'Comprimi / espandi tutti gli elementi di navigazione', // Command palette: Collapse or expand all folders and tags (English: Collapse / expand all navigation items)
        collapseExpandListGroups: "Comprimi / espandi tutti i gruppi dell'elenco",
        collapseExpandSelectedItem: "Comprimi / espandi l'elemento selezionato",
        addTag: 'Aggiungi etichetta ai file selezionati', // Command palette: Opens a dialog to add a tag to selected files (English: Add tag to selected files)
        setProperty: 'Imposta proprietà sui file selezionati', // Command palette: Opens a fuzzy dialog to set a property on selected files (English: Set property on selected files)
        removeTag: 'Rimuovi etichetta dai file selezionati', // Command palette: Opens a dialog to remove a tag from selected files (English: Remove tag from selected files)
        removeAllTags: 'Rimuovi tutte le etichette dai file selezionati', // Command palette: Removes all tags from selected files (English: Remove all tags from selected files)
        openAllFiles: 'Apri tutti i file', // Command palette: Opens all files in the current folder or tag (English: Open all files)
        rebuildCache: 'Ricostruisci cache', // Command palette: Rebuilds the local Notebook Navigator cache (English: Rebuild cache)
        restoreDefaultSettings: 'Ripristina impostazioni predefinite' // Command palette: Replaces the settings file with defaults after startup was aborted (English: Restore default settings)
    },

    // Plugin UI
    plugin: {
        viewName: 'Notebook Navigator', // Name shown in the view header/tab (English: Notebook Navigator)
        calendarViewName: 'Calendario', // Name shown in the view header/tab (English: Calendar)
        folderNoteSidebarViewName: 'Nota cartella', // Name shown in the folder note sidebar tab (English: Folder note)
        ribbonTooltip: 'Notebook Navigator', // Tooltip for the ribbon icon in the left sidebar (English: Notebook Navigator)
        revealInNavigator: 'Mostra in Notebook Navigator', // Context menu item to reveal a file in the navigator (English: Reveal in Notebook Navigator)
        settingsUnavailableNotice:
            'Notebook Navigator non è riuscito a leggere le impostazioni e non è stato avviato. Se il tuo vault è in sincronizzazione, riavvia Obsidian al termine della sincronizzazione. Per ricominciare con le impostazioni predefinite, esegui il comando "Ripristina impostazioni predefinite".', // Notice shown when startup is aborted because the settings file is missing or cannot be read (English: Notebook Navigator could not read its settings and did not start. If your vault is syncing, restart Obsidian after the sync completes. To start over with default settings, run the command "Restore default settings".)
        settingsMissingConfirm: {
            title: 'Avviare con le impostazioni predefinite?', // Title of the dialog shown when the plugin is enabled while its settings file is missing (English: Start with default settings?)
            messageRecentInstall:
                'Notebook Navigator è stato appena installato e non ha un file delle impostazioni. Se si tratta di una nuova installazione o di una reinstallazione, continua con le impostazioni predefinite. Se le tue impostazioni provengono da un servizio di sincronizzazione, annulla, attendi il completamento della sincronizzazione e riavvia Obsidian.', // Dialog message when the plugin folder was written recently (English: Notebook Navigator was just installed and has no settings file. If this is a new install or a reinstall, continue with default settings. If your settings come from a sync service, cancel, wait for the sync to complete, and restart Obsidian.)
            messageExistingInstall:
                'Notebook Navigator è installato su questo dispositivo da tempo, ma il file delle impostazioni è mancante. Se il tuo vault è ancora in sincronizzazione, annulla, attendi il completamento della sincronizzazione e riavvia Obsidian per mantenere le impostazioni esistenti. Continua solo per ricominciare con le impostazioni predefinite.', // Dialog message when the plugin folder has existed for a while (English: Notebook Navigator has been installed on this device for a while, but its settings file is missing. If your vault is still syncing, cancel, wait for the sync to complete, and restart Obsidian to keep your existing settings. Continue only to start over with default settings.)
            confirmButton: 'Usa impostazioni predefinite' // Confirm button label in the missing-settings dialog (English: Use default settings)
        },
        settingsRecovery: {
            confirmTitle: 'Ripristina impostazioni predefinite', // Title of the confirmation dialog for the settings recovery command (English: Restore default settings)
            confirmMessage:
                'Questa operazione sostituisce il file delle impostazioni di Notebook Navigator con le impostazioni predefinite. Se il tuo vault è ancora in sincronizzazione, le impostazioni predefinite ripristinate possono sovrascrivere quelle salvate sugli altri tuoi dispositivi. Un file delle impostazioni leggibile viene prima copiato in un backup con data e ora nella cartella del plugin.', // Body of the confirmation dialog for the settings recovery command
            confirmButton: 'Ripristina predefinite', // Confirm button label in the settings recovery dialog (English: Restore defaults)
            failedNotice: 'Impossibile completare il ripristino delle impostazioni. Le preferenze locali sono state mantenute.', // Notice shown when settings recovery cannot be completed (English: Could not complete settings recovery. Local preferences were kept.)
            completedNotice: 'Impostazioni predefinite ripristinate. Riavvia Obsidian per completare.' // Notice shown after the settings file was replaced with defaults (English: Default settings restored. Restart Obsidian to finish.)
        }
    },

    // Tooltips
    tooltips: {
        lastModifiedAt: 'Ultima modifica',
        createdAt: 'Creato il',
        file: 'file',
        files: 'file',
        folder: 'cartella',
        folders: 'cartelle',
        wordCount: 'Conteggio parole',
        unfinishedTasks: 'Attività incomplete'
    },

    fileCounts: {
        words: '{count} parole',
        characters: '{count} caratteri',
        separator: ' · '
    },

    // Settings
    settings: {
        changeDefaultSettings: 'Modifica impostazioni predefinite',
        metadataReport: {
            exportSuccess: 'Report metadati falliti esportato in: {filename}',
            exportFailed: 'Impossibile esportare report metadati'
        },
        index: {
            groups: {
                about: 'Informazioni'
            }
        },
        pageGroups: {
            configuration: 'Configurazione',
            navigationPane: 'Pannello di navigazione',
            listPane: 'Pannello lista',
            calendarAndTools: 'Calendario e strumenti'
        },
        pages: {
            displayFilters: {
                label: 'Filtri di visualizzazione',
                description: 'Cartelle, etichette, file, etichette dei file e regole delle proprietà nascosti.'
            },
            appearanceAndBehavior: {
                label: 'Aspetto e comportamento',
                description: 'Comportamento, navigazione da tastiera, pulsanti del mouse, doppio pannello, aspetto e formattazione.',
                groups: {
                    startup: 'Avvio',
                    keyboardNavigation: 'Navigazione da tastiera',
                    multiSelection: 'Selezione multipla',
                    mouseButtons: 'Pulsanti del mouse',
                    dualPane: 'Doppio pannello',
                    desktopAppearance: 'Aspetto desktop',
                    mobileAppearance: 'Aspetto mobile',
                    appearance: 'Aspetto',
                    icons: 'Icone',
                    formatting: 'Formattazione'
                }
            },
            navigationPane: {
                label: 'Pannello di navigazione',
                description: 'Layout, aspetto, conteggio file, comportamento del collasso e colori arcobaleno.',
                groups: {
                    appearance: 'Aspetto',
                    banner: 'Banner',
                    collapseItems: 'Comprimi elementi',
                    dragAndDrop: 'Trascina e rilascia',
                    fileCounts: 'Conteggi file',
                    rainbowColors: 'Colori arcobaleno'
                }
            },
            shortcutsAndRecentFiles: {
                label: 'Scorciatoie e file recenti',
                description: 'Visibilità delle scorciatoie, badge, file recenti ed elementi fissati.',
                groups: {
                    shortcuts: 'Scorciatoie',
                    recentFiles: 'File recenti'
                }
            },
            foldersAndFolderNotes: {
                label: 'Cartelle e note cartella',
                description: 'Visualizzazione cartelle, note cartella, modelli di note cartella e comportamento delle note cartella.',
                groups: {
                    folders: 'Cartelle',
                    folderNotes: 'Note cartella',
                    folderNoteFiles: 'File note cartella'
                }
            },
            tagsAndProperties: {
                label: 'Etichette e proprietà',
                description: 'Sezioni etichette e proprietà, icone, ordinamento, ambito ed ereditarietà.',
                groups: {
                    tags: 'Etichette',
                    properties: 'Proprietà'
                }
            },
            listPane: {
                label: 'Pannello lista',
                description: 'Ordinamento, raggruppamento, modalità lista, note fissate e anteprime dei disegni.',
                groups: {
                    appearance: 'Aspetto',
                    sortAndGroup: 'Ordinamento e raggruppamento',
                    groupHeaders: 'Intestazioni di gruppo',
                    manualSort: 'Ordinamento manuale',
                    pinnedNotes: 'Note fissate',
                    behavior: 'Comportamento',
                    drawingPreviews: 'Anteprime dei disegni'
                }
            },
            fileOperations: {
                label: 'Operazioni sui file e modelli',
                description:
                    'Modelli, comandi di creazione note, conferme di eliminazione, allegati e comportamento nei conflitti di spostamento dei file.',
                groups: {
                    templates: 'Modelli',
                    templateCommands: 'Comandi di creazione note'
                }
            },
            frontmatterFields: {
                label: 'Campi frontmatter',
                description: 'Campi frontmatter per nomi visualizzati, timestamp, icone e colori.'
            },
            fileDisplay: {
                label: 'Visualizzazione file',
                description:
                    'Titoli, testo anteprima, immagini in evidenza, etichette, proprietà, date, conteggio parole e conteggio caratteri.',
                groups: {
                    icon: 'Icona',
                    title: 'Titolo',
                    previewText: 'Testo anteprima',
                    featureImage: 'Immagine in evidenza',
                    tags: 'Etichette',
                    properties: 'Proprietà',
                    tasks: 'Attività',
                    date: 'Data',
                    parentFolder: 'Cartella superiore',
                    wordAndCharacterCount: 'Conteggio parole e caratteri'
                }
            },
            calendar: {
                label: 'Calendario',
                description: 'Visualizzazione calendario, note data, modelli, locale e posizionamento della barra laterale.',
                groups: {
                    appearance: 'Aspetto',
                    leftSidebar: 'Barra laterale sinistra',
                    calendarIntegration: 'Integrazione calendario',
                    rightSidebar: 'Barra laterale destra'
                }
            },
            iconPacks: {
                label: 'Pacchetti icone',
                description: 'Icone interfaccia, icone file e gestione pacchetti icone.'
            },
            advanced: {
                label: 'Avanzate',
                description: 'Diagnostica, pulizia metadati, importazione/esportazione e ripristino.',
                groups: {
                    maintenance: 'Manutenzione',
                    resetSettings: 'Reimposta impostazioni',
                    thirdPartyLicenses: 'Licenze di terze parti'
                }
            }
        },
        syncMode: {
            notSynced: '(non sincronizzato)',
            enableSync: 'Attiva sincronizzazione',
            disableSync: 'Disattiva sincronizzazione'
        },
        items: {
            listPaneTitle: {
                name: 'Titolo pannello lista',
                desc: 'Scegli dove mostrare il titolo del pannello lista.',
                options: {
                    header: "Mostra nell'intestazione",
                    listPane: 'Mostra nel pannello lista',
                    hidden: 'Non mostrare'
                }
            },
            colorListPaneTitle: {
                name: 'Colora il titolo del pannello lista',
                desc: 'Applica il colore della cartella, etichetta o proprietà selezionata al titolo del pannello lista.'
            },
            defaultSortOrder: {
                name: 'Ordinamento predefinito',
                desc: "Scegli l'ordinamento predefinito per le note. Le proprietà di Proprietà di ordinamento appaiono come opzioni di ordinamento aggiuntive.",
                directions: {
                    asc: 'Crescente',
                    desc: 'Decrescente'
                },
                dateDirections: {
                    newestOnTop: 'Più recenti in alto',
                    oldestOnTop: 'Più vecchie in alto'
                },
                textDirections: {
                    aOnTop: 'A in alto',
                    zOnTop: 'Z in alto'
                },
                fields: {
                    dateEdited: 'Data di modifica',
                    dateCreated: 'Data di creazione',
                    title: 'Titolo',
                    fileName: 'Nome file',
                    property: 'Proprietà'
                }
            },
            defaultSortDirection: {
                name: 'Direzione di ordinamento'
            },
            defaultGroupingDirection: {
                name: 'Direzione di raggruppamento',
                options: {
                    follow: "Segui l'ordinamento"
                }
            },
            sortingProperties: {
                name: 'Proprietà di ordinamento',
                desc: "Proprietà frontmatter separate da virgole. Ogni proprietà appare come opzione di ordinamento nell'impostazione Ordinamento predefinito e nel menu di ordinamento nel pannello lista. Queste proprietà non vengono modificate.",
                placeholder: 'published, author',
                defaultsResetNotices: {
                    sort: "L'ordinamento predefinito è stato ripristinato perché la sua proprietà non è più disponibile.",
                    grouping: 'Il raggruppamento predefinito è stato ripristinato perché la sua proprietà non è più disponibile.',
                    both: "L'ordinamento predefinito e il raggruppamento predefinito sono stati ripristinati perché le loro proprietà non sono più disponibili."
                }
            },
            propertySecondarySort: {
                name: 'Ordinamento secondario',
                desc: "Usato con l'ordinamento per proprietà quando le note hanno lo stesso valore di proprietà o nessun valore.",
                options: {
                    title: 'Titolo',
                    fileName: 'Nome file',
                    dateCreated: 'Data di creazione',
                    dateEdited: 'Data di modifica'
                }
            },
            propertySortInstructions: {
                intro: "Come funzionano l'ordinamento e il raggruppamento per proprietà:",
                items: [
                    '**Ordinamento:** Scegliere una proprietà come Priorità ordina le note in base ai rispettivi valori di Priorità.',
                    "**Raggruppamento:** Scegliere una proprietà come Stato crea un'intestazione per ogni valore di Stato. Le note con lo stesso Stato vengono mostrate sotto la stessa intestazione.",
                    "**Valori multipli:** Se una proprietà contiene un elenco, Notebook Navigator usa l'elenco completo. Ad esempio, se Argomenti contiene Libri e Storia, la nota viene ordinata o raggruppata usando «Libri, Storia», non ogni argomento separatamente.",
                    '**Valori mancanti:** Durante il raggruppamento, le note prive della proprietà vengono mostrate sotto **Nessuno** alla fine.',
                    '**Viste per etichette e proprietà:** Quando viene selezionato il raggruppamento **Cartella**, vengono mostrate invece intestazioni di data.'
                ]
            },
            groupingProperties: {
                name: 'Proprietà di raggruppamento',
                desc: "Proprietà frontmatter separate da virgole. Ogni proprietà appare come opzione di raggruppamento nell'impostazione Raggruppamento predefinito e nel menu di ordinamento nel pannello lista. Queste proprietà non vengono modificate.",
                placeholder: 'status, genre'
            },
            manualSortProperty: {
                name: 'Proprietà ordinamento manuale',
                desc: "Proprietà frontmatter usata per memorizzare i valori indice numerici per l'ordinamento manuale."
            },
            groupHeaderProperty: {
                name: 'Proprietà intestazione gruppo',
                desc: 'Proprietà frontmatter usata per memorizzare le intestazioni di gruppo personalizzate.'
            },
            groupHeadersInstructions: {
                intro: 'Le intestazioni di gruppo personalizzate vengono visualizzate sopra le note nel pannello lista.',
                items: [
                    'Dal menu di ordinamento nel pannello lista, imposta il raggruppamento su **Personalizzato**.',
                    "Fai clic destro su una nota e scegli **Imposta intestazione gruppo** per aggiungere un'intestazione sopra di essa."
                ]
            },
            manualSortNewNotePlacement: {
                name: 'Posizionamento nuove note',
                desc: "Scegli dove sono posizionate le nuove note quando la lista corrente usa l'ordinamento manuale.",
                options: {
                    top: 'In alto',
                    bottom: 'In basso',
                    belowSelectedNote: 'Sotto la nota selezionata',
                    unsorted: 'Non ordinato'
                }
            },
            confirmBeforeManualSort: {
                name: "Conferma prima dell'ordinamento manuale",
                desc: 'Mostra un avviso prima di scrivere la proprietà di ordinamento manuale nelle note per la prima volta. Quando disattivato, le note ricevono la proprietà senza avviso.'
            },
            manualSortInstructions: {
                intro: "L'ordinamento manuale scrive un valore indice numerico in una proprietà frontmatter su ogni nota. Le note senza indice appaiono sotto Non ordinato.",
                items: [
                    "Abilita l'ordinamento manuale scegliendo **Ordinamento manuale** dal menu di ordinamento. Successivamente, ci sono due modi per riordinare le note.",
                    "Scegli **Modifica ordinamento...** dal menu di ordinamento per aprire una vista di riordinamento. Trascina le note con il mouse, o con il tocco su mobile. Su desktop, **Cmd/Ctrl** o **Shift** clic seleziona più note, quindi trascinandone una qualsiasi sposta l'intero gruppo.",
                    'Nel pannello lista, seleziona una nota o selezionane più, quindi premi **Cmd/Ctrl + Arrow Up/Down** per spostare la selezione su o giù.'
                ]
            },
            scrollToSelectedFileOnListChanges: {
                name: 'Scorri al file selezionato quando la lista cambia',
                desc: "Scorri al file selezionato quando fissi note, mostri note discendenti, cambi l'aspetto cartella o esegui operazioni sui file."
            },
            includeDescendantNotes: {
                name: 'Mostra note da sottocartelle / discendenti',
                desc: "Includi note da sottocartelle nidificate e discendenti di etichette e proprietà quando visualizzi una cartella, un'etichetta o una proprietà."
            },
            filterPinnedNotesByFolder: {
                name: 'Fissa le note solo nella loro cartella',
                desc: 'Le note fissate appaiono fissate solo nella propria cartella. Utile per le note cartella o se hai molte note fissate. Non influisce sulle viste per etichette o proprietà.'
            },
            separateFileCounts: {
                name: 'Mostra conteggi file correnti e discendenti separatamente',
                desc: 'Visualizza i conteggi file nel formato "correnti ▾ discendenti" per cartelle, etichette e proprietà.'
            },
            defaultGrouping: {
                name: 'Raggruppamento predefinito',
                desc: "Senza raggruppamento, l'elenco ordinato rimane piatto. Le **intestazioni** annotano l'elenco ordinato senza cambiarne l'ordine: Personalizzato mostra le intestazioni definite nel frontmatter e Data inserisce intestazioni di data. I **gruppi** riordinano l'elenco: i gruppi di cartelle e proprietà sono ordinati autonomamente e le note in ogni gruppo seguono l'ordinamento.",
                families: {
                    headers: 'Intestazioni',
                    groups: 'Gruppi'
                },
                options: {
                    none: 'Non raggruppare',
                    custom: 'Personalizzato',
                    date: 'Data',
                    folder: 'Cartella'
                }
            },
            alwaysShowAllTagAndPropertyPills: {
                name: 'Mostra sempre tutti i badge di etichette e proprietà',
                desc: 'Quando disattivato, i badge corrispondenti alla selezione di navigazione corrente vengono nascosti (ad es. il badge dell\'etichetta "ricette" viene nascosto durante la navigazione nell\'etichetta "ricette"). Attiva per mantenere tutti i badge visibili.'
            },
            stickyGroupHeaders: {
                name: 'Intestazioni di gruppo fisse',
                desc: "Mantieni visibile l'intestazione corrente di data, cartella, proprietà o sezione fissata mentre scorri."
            },
            showSubfolderPaths: {
                name: 'Mostra percorsi sottocartelle',
                desc: 'Quando raggruppi per cartella nel pannello lista, mostra i percorsi delle sottocartelle invece dei soli nomi cartella.'
            },
            showGroupHeaderItemCounts: {
                name: 'Mostra il numero di elementi',
                desc: 'Mostra il numero di elementi in ogni intestazione di gruppo del pannello lista.'
            },
            showCurrentFolderFilesAtBottom: {
                name: 'Raggruppamento per cartella: file della cartella corrente in basso',
                desc: 'Quando il raggruppamento predefinito è Cartella, sposta i file direttamente nella cartella selezionata sotto i gruppi di sottocartelle.'
            },
            defaultListMode: {
                name: 'Modalità lista predefinita',
                desc: "Seleziona il layout lista predefinito. Standard mostra titolo, data, descrizione e testo anteprima. Compatto mostra solo il titolo. Sovrascrivi l'aspetto per cartella.",
                options: {
                    standard: 'Standard',
                    compact: 'Compatto'
                }
            },
            showFileIcons: {
                name: 'Mostra icone file',
                desc: "Visualizza icone file con spaziatura allineata a sinistra. Quando disabilitato, vengono rimosse sia le icone che l'indentazione. Priorità: icona attività incomplete > icona personalizzata > icona cartella > icona nome file > icona tipo file > icona predefinita."
            },
            unfinishedTaskIcon: {
                name: 'Icona attività incomplete',
                desc: "Sostituisci l'icona del file quando una nota contiene attività incomplete.",
                options: {
                    disabled: 'Disabilitato',
                    compact: 'Modalità compatta',
                    standardAndCompact: 'Standard e compatta'
                }
            },
            useFolderIcon: {
                name: 'Usa icona cartella',
                desc: "Visualizza l'icona della cartella genitore quando non è impostata un'icona file personalizzata. Il colore della cartella viene usato quando non è impostato un colore file personalizzato."
            },
            showFileTaskProgress: {
                name: 'Avanzamento attività',
                desc: 'Mostra lo stato delle attività con barra di avanzamento e numero di attività opzionali. I colori delle attività incomplete e completate possono essere impostati separatamente con il plugin Style Settings.'
            },
            showFileTaskProgressBar: {
                name: 'Avanzamento attività: barra di avanzamento',
                desc: "Mostra una barra di avanzamento accanto all'icona attività."
            },
            showFileTaskProgressCount: {
                name: 'Avanzamento attività: numero di attività',
                desc: 'Mostra il numero di attività completate e totali, ad esempio 3/7.'
            },
            hideFileTaskProgressWhenComplete: {
                name: 'Avanzamento attività: nascondi al completamento',
                desc: "Nasconde l'avanzamento delle attività quando tutte le attività di una nota sono completate."
            },
            unfinishedTaskBackground: {
                name: 'Sfondo attività incomplete',
                desc: 'Applica un colore di sfondo quando una nota ha attività incomplete.'
            },
            unfinishedTaskBackgroundColor: {
                name: 'Colore sfondo attività incomplete',
                desc: 'Imposta il colore di sfondo usato quando una nota ha attività incomplete.'
            },
            showFileNameIcons: {
                name: 'Icone per nome file',
                desc: 'Assegna icone ai file in base al testo nei loro nomi.'
            },
            fileNameIconMap: {
                name: 'Mappa icone per nome',
                desc: "I file contenenti il testo ottengono l'icona specificata. Una mappatura per riga: testo=icona",
                placeholder: '# testo=icona\nriunione=ph-calendar\nfattura=ph-receipt',
                editTooltip: 'Modifica mappature'
            },
            showFileTypeIcons: {
                name: 'Icone per tipo file',
                desc: 'Assegna icone ai file in base alla loro estensione.'
            },
            fileTypeIconPreset: {
                name: 'Preset icone file',
                desc: 'Scegli le icone integrate o un preset di pacchetto icone. Le regole di estensione personalizzate sostituiscono questo preset.',
                options: {
                    builtIn: 'Icone integrate'
                },
                notInstalledWarning: 'Questo pacchetto icone non è installato. Vengono mostrate invece le icone integrate.'
            },
            fileTypeIconMap: {
                name: 'Mappa icone per tipo',
                desc: "I file con l'estensione ottengono l'icona specificata. Una mappatura per riga: estensione=icona",
                placeholder: '# Extension=icon\ncpp=ph-file-code\npdf=ph-file-pdf',
                editTooltip: 'Modifica mappature'
            },
            compactItemHeight: {
                name: 'Altezza elemento compatto',
                desc: "Imposta l'altezza degli elementi lista compatta su desktop e mobile (pixel).",
                resetTooltip: 'Ripristina predefinito (28px)'
            },
            compactItemHeightScaleText: {
                name: 'Scala testo con altezza elemento compatto',
                desc: "Scala il testo della lista compatta quando l'altezza elemento è ridotta."
            },
            showParentFolder: {
                name: 'Mostra cartella genitore',
                desc: 'Visualizza il nome della cartella genitore per note in sottocartelle, etichette o proprietà.'
            },
            showFolderPath: {
                name: 'Mostra percorso cartella',
                desc: 'Mostra il percorso relativo alla cartella selezionata invece del solo nome della cartella. Etichette e proprietà mostrano il percorso completo.'
            },
            parentFolderClickOpensFolder: {
                name: 'Fai clic sulla cartella genitore per aprirla',
                desc: 'Facendo clic sulla didascalia della cartella genitore si apre la cartella nel pannello lista.'
            },
            showParentFolderColor: {
                name: 'Mostra colore cartella genitore',
                desc: 'Usa i colori cartella sulle didascalie della cartella genitore.'
            },
            showParentFolderIcon: {
                name: 'Mostra icona cartella genitore',
                desc: 'Mostra le icone delle cartelle accanto alle didascalie della cartella genitore.'
            },
            showQuickActions: {
                name: 'Mostra azioni rapide',
                desc: 'Mostra pulsanti azione al passaggio del mouse sui file. I controlli pulsanti selezionano quali azioni appaiono.'
            },
            dualPane: {
                name: 'Layout doppio pannello',
                desc: 'Mostra pannello navigazione e pannello lista affiancati.'
            },
            dualPaneOrientation: {
                name: 'Orientamento doppio pannello',
                desc: 'Scegli layout orizzontale o verticale quando il doppio pannello è attivo.',
                options: {
                    horizontal: 'Divisione orizzontale',
                    vertical: 'Divisione verticale'
                }
            },
            narrowSidebarBehavior: {
                name: 'Quando la barra laterale è troppo stretta',
                desc: 'Scegli cosa succede quando il pannello di navigazione e il pannello lista non entrano affiancati.',
                options: {
                    none: 'Non fare nulla',
                    singlePane: 'Passa a pannello singolo',
                    vertical: 'Passa a divisione verticale'
                }
            },
            narrowSidebarThresholdMode: {
                name: 'Soglia barra laterale stretta',
                desc: 'Scegli come viene calcolata la soglia di larghezza della barra laterale.',
                options: {
                    fitPanes: 'Adatta pannelli',
                    customWidth: 'Larghezza personalizzata'
                }
            },
            narrowSidebarThresholdWidth: {
                name: 'Larghezza soglia barra laterale stretta',
                desc: 'Passa quando la barra laterale è più stretta di questa larghezza.',
                resetTooltip: 'Ripristina larghezza predefinita'
            },
            paneBackgroundColor: {
                name: 'Colore sfondo',
                desc: 'Scegli i colori sfondo per i pannelli navigazione e lista.',
                options: {
                    separate: 'Sfondi separati',
                    listBackground: 'Usa sfondo lista',
                    navigationBackground: 'Usa sfondo navigazione'
                }
            },
            zoomLevel: {
                name: 'Livello zoom',
                desc: 'Controlla il livello di zoom complessivo di Notebook Navigator (percentuale).'
            },
            useFloatingToolbarsOnIOS: {
                name: 'Usa barre degli strumenti flottanti su iOS',
                desc: 'Si applica solo a iOS.'
            },
            defaultStartupView: {
                name: 'Vista iniziale a pannello singolo',
                desc: "Scegli quale pannello viene visualizzato all'apertura di Notebook Navigator nel layout a pannello singolo.",
                options: {
                    navigation: 'Pannello navigazione',
                    listPane: 'Pannello lista'
                }
            },
            toolbarButtons: {
                name: 'Pulsanti barra strumenti',
                desc: 'Scegli quali pulsanti appaiono nella barra strumenti. I pulsanti nascosti rimangono accessibili tramite comandi e menu.'
            },
            openNewNotesInNewTab: {
                name: 'Apri nuove note in una nuova scheda',
                desc: 'Quando attivo, il comando Crea nuova nota apre le note in una nuova scheda. Quando disattivo, le note sostituiscono la scheda corrente.'
            },
            inlineRename: {
                name: 'Rinomina in linea',
                desc: 'Quando disattivo, rinominare file, cartelle, etichette o chiavi proprietà apre una finestra di dialogo.'
            },
            autoRevealActiveNote: {
                name: 'Auto-mostra nota attiva',
                desc: 'Mostra automaticamente le note quando aperte da Selettore rapido, link o ricerca.'
            },
            autoRevealShortestPath: {
                name: 'Auto-mostra: Usa il percorso più breve',
                desc: "Attivato: l'auto-mostra seleziona la cartella antenata o l'etichetta visibile più vicina. Disattivato: l'auto-mostra seleziona la cartella effettiva del file e l'etichetta esatta."
            },
            autoRevealIgnoreRightSidebar: {
                name: 'Auto-mostra: Ignora eventi dalla barra laterale destra',
                desc: 'Non cambiare nota attiva quando clicchi o cambi note nella barra laterale destra.'
            },
            autoRevealIgnoreOtherWindows: {
                name: 'Auto-mostra: Ignora eventi da altre finestre',
                desc: "Non cambiare nota attiva quando lavori con note in un'altra finestra."
            },
            singlePaneAnimation: {
                name: 'Animazione pannello singolo',
                desc: 'Durata della transizione quando si passa tra i pannelli in modalità pannello singolo (millisecondi).',
                resetTooltip: 'Ripristina predefinito'
            },
            autoSelectFirstNote: {
                name: 'Auto-seleziona prima nota',
                desc: 'Apri automaticamente la prima nota quando cambi cartella, etichetta o proprietà.'
            },
            expandOnSelection: {
                name: 'Espandi alla selezione',
                desc: 'Espandi cartelle, etichette e proprietà quando selezionate. In modalità pannello singolo, la prima selezione espande, la seconda mostra i file.'
            },
            collapseOtherBranchesOnExpand: {
                name: 'Un ramo espanso',
                desc: "Comprimi gli altri rami dello stesso albero quando espandi una cartella, un'etichetta o una proprietà."
            },
            springLoadedFolders: {
                name: 'Espandi durante il trascinamento',
                desc: 'Espandi cartelle ed etichette al passaggio del mouse durante il trascinamento.'
            },
            springLoadedFoldersInitialDelay: {
                name: 'Espandi durante il trascinamento: Ritardo prima espansione',
                desc: 'Ritardo prima che la prima cartella o etichetta si espanda durante un trascinamento (secondi).'
            },
            springLoadedFoldersSubsequentDelay: {
                name: 'Espandi durante il trascinamento: Ritardo espansioni successive',
                desc: 'Ritardo prima di espandere cartelle o etichette aggiuntive durante lo stesso trascinamento (secondi).'
            },
            navigationBanner: {
                name: 'Banner navigazione (profilo vault)',
                desc: "Visualizza un'immagine sopra il pannello navigazione. Cambia con il profilo vault selezionato.",
                current: 'Banner attuale: {path}',
                chooseButton: 'Scegli immagine'
            },
            pinNavigationBanner: {
                name: 'Fissa banner',
                desc: "Fissa il banner di navigazione sopra l'albero di navigazione."
            },
            showShortcuts: {
                name: 'Mostra scorciatoie',
                desc: 'Visualizza la sezione scorciatoie nel pannello navigazione.'
            },
            shortcutBadgeDisplay: {
                name: 'Badge scorciatoia',
                desc: "Cosa visualizzare accanto alle scorciatoie. Usa i comandi 'Apri scorciatoia 1-9' per aprire le scorciatoie direttamente.",
                options: {
                    position: 'Posizione (1-9)',
                    count: 'Numero elementi',
                    none: 'Nessuno'
                }
            },
            showRecentFiles: {
                name: 'Mostra file recenti',
                desc: 'Visualizza la sezione file recenti nel pannello navigazione.'
            },
            hideFileTypesFromRecentFiles: {
                name: 'Nascondi tipi di file dai file recenti',
                desc: 'Scegli quali tipi di file nascondere nella sezione file recenti.',
                options: {
                    none: 'Nessuno',
                    folderNotes: 'Note cartella'
                }
            },
            recentFilesCount: {
                name: 'Numero file recenti',
                desc: 'Numero di file recenti da visualizzare.'
            },
            pinRecentFilesWithShortcuts: {
                name: 'Fissa file recenti con scorciatoie',
                desc: 'Includi i file recenti quando le scorciatoie sono fissate.'
            },
            enableCalendar: {
                name: 'Attiva calendario',
                desc: 'Attiva le funzionalità del calendario di Notebook Navigator.'
            },
            calendarPlacement: {
                name: 'Posizione del calendario',
                desc: 'Visualizza nella barra laterale sinistra o destra.',
                options: {
                    leftSidebar: 'Barra laterale sinistra',
                    rightSidebar: 'Barra laterale destra'
                }
            },
            calendarSinglePanePlacement: {
                name: 'Posizione pannello singolo',
                desc: 'Dove viene mostrato il calendario in modalità pannello singolo.',
                options: {
                    navigationPane: 'Pannello di navigazione',
                    belowPanes: 'Sotto i pannelli'
                }
            },
            calendarLocale: {
                name: 'Lingua',
                desc: 'Controlla la formattazione delle date del calendario, la numerazione delle settimane e il primo giorno della settimana.',
                options: {
                    systemDefault: 'Predefinito'
                }
            },
            calendarWeekendDays: {
                name: 'Giorni del fine settimana',
                desc: 'Mostra i giorni del fine settimana con un colore di sfondo diverso.',
                options: {
                    none: 'Nessuno',
                    satSun: 'Sabato e domenica',
                    friSat: 'Venerdì e sabato',
                    thuFri: 'Giovedì e venerdì'
                }
            },
            calendarMonthNameFormat: {
                name: 'Formato del nome del mese',
                desc: 'Nome del mese lungo (gennaio) o abbreviato (gen).',
                options: {
                    full: 'gennaio (completo)',
                    short: 'gen (breve)'
                }
            },
            showInfoButtons: {
                name: 'Mostra pulsanti informazioni',
                desc: "Mostra i pulsanti informazioni nella barra di ricerca e nell'intestazione del calendario."
            },
            calendarLeftSidebarWeeksToShow: {
                name: 'Settimane da mostrare nella barra laterale sinistra',
                desc: 'Il calendario nella barra laterale destra mostra sempre il mese completo.',
                options: {
                    fullMonth: 'Mese intero',
                    oneWeek: '1 settimana',
                    weeksCount: '{count} settimane'
                }
            },
            calendarHighlightToday: {
                name: 'Evidenzia la data di oggi',
                desc: 'Evidenzia la data di oggi con un colore di sfondo e testo in grassetto.'
            },
            calendarShowFeatureImage: {
                name: 'Mostra immagine in evidenza',
                desc: 'Visualizza le immagini in evidenza delle note nel calendario.'
            },
            calendarShowTasks: {
                name: 'Mostra attività',
                desc: 'Mostra un indicatore su giorni, settimane e mesi con attività incomplete.'
            },
            calendarShowWeekNumber: {
                name: 'Mostra numero settimana',
                desc: 'Aggiungi una colonna con il numero della settimana.'
            },
            calendarShowQuarter: {
                name: 'Mostra trimestre',
                desc: "Aggiungi una didascalia del trimestre nell'intestazione del calendario."
            },
            calendarShowOutsideMonthDays: {
                name: 'Mostra i giorni degli altri mesi',
                desc: 'Mostra i giorni del mese precedente e del mese successivo quando il calendario mostra un mese intero.'
            },
            calendarShowYearCalendar: {
                name: 'Mostra calendario annuale',
                desc: 'Mostra la navigazione annuale e la griglia dei mesi nella barra laterale destra.'
            },
            calendarConfirmBeforeCreate: {
                name: 'Conferma prima di creare',
                desc: 'Mostra una finestra di conferma quando si crea una nuova nota giornaliera.'
            },
            calendarShowHiddenItems: {
                name: 'Mostra elementi nascosti',
                desc: 'Quando abilitato, il calendario mostra sempre tutte le note del calendario, incluse le note nascoste dai filtri del profilo del vault.'
            },
            dailyNoteSource: {
                name: 'Fonte note giornaliere',
                desc: 'Fonte per le note del calendario.',
                options: {
                    dailyNotes: 'Note giornaliere (plug-in principale)',
                    notebookNavigator: 'Notebook Navigator'
                },
                info: {
                    dailyNotes: 'Cartella e formato data sono configurati nel plugin Note giornaliere.'
                }
            },
            calendarPeriodicNotesLocale: {
                name: 'Lingua delle note periodiche',
                desc: 'Controlla i nomi localizzati di mesi, giorni della settimana, numeri di settimana e inizi settimana nei percorsi delle note periodiche di Notebook Navigator.',
                options: {
                    calendar: 'Calendario',
                    obsidian: 'Obsidian'
                }
            },

            periodicNotesRootFolder: {
                name: 'Cartella radice (profilo vault)',
                desc: 'Cartella base per le note periodiche. I pattern di data possono includere sottocartelle. Cambia con il profilo del vault selezionato.',
                placeholder: 'Personale/Diario'
            },
            templateFolderLocation: {
                name: 'Posizione cartella modelli',
                desc: 'Il selettore file modello mostra le note da questa cartella.',
                placeholder: 'Modelli',
                usage: 'I modelli nella cartella dei modelli sono usati dalle note calendario, dalle note cartella, dai modelli cartella e da Nuova nota da modello. Configura i modelli del calendario in Calendario > Integrazione calendario e quelli delle note cartella in Cartelle e note cartella > File note cartella.'
            },
            calendarDailyNotePattern: {
                name: 'Note giornaliere',
                desc: "Formatta percorso usando formato data Moment. Racchiudi i nomi delle sottocartelle tra parentesi quadre, es. [Work]/YYYY. Clicca sull'icona del modello per impostare un modello. Imposta la posizione della cartella modelli in Operazioni sui file e modelli > Modelli.",
                placeholder: 'YYYY/YYYYMMDD',
                parsingError: 'Il modello deve poter essere formattato e rianalizzato come una data completa (anno, mese, giorno).'
            },
            calendarPeriodicNotePatterns: {
                momentDescPrefix: 'Formatta percorso usando ',
                momentLinkText: 'formato data Moment',
                momentDescSuffix:
                    ". Racchiudi i nomi delle sottocartelle tra parentesi quadre, es. [Work]/YYYY. Clicca sull'icona del modello per impostare un modello. Imposta la posizione della cartella modelli in Operazioni sui file e modelli > Modelli.",
                example: 'Sintassi attuale: {path}',
                weekYearWarning:
                    '"gggg" e "GGGG" sono anni di settimana, quindi le date vicine al Capodanno possono ricevere l’anno sbagliato. Usa "YYYY".'
            },
            templateEngine: {
                name: 'Motore dei modelli',
                desc: 'Motore che elabora i file modello quando Notebook Navigator crea note. Automatico usa Templater per i modelli che contengono <% quando il plugin Templater è installato. Tutti gli altri modelli usano il motore integrato.',
                options: {
                    automatic: 'Automatico',
                    builtin: 'Notebook Navigator',
                    templater: 'Templater'
                },
                templaterInstalled: 'Plugin Templater: installato',
                templaterNotInstalled: 'Plugin Templater: non installato',
                templaterAutomatic:
                    'I modelli che contengono comandi Templater (<%) vengono elaborati da Templater. Tutti gli altri modelli vengono elaborati dal motore integrato.',
                templaterUsage:
                    'Tutti i modelli vengono elaborati da Templater. I token integrati nei file modello non vengono sostituiti.',
                templaterMissingWarning:
                    'Non è possibile creare note dai modelli. Cambia {setting} in {automatic} o {builtin} in {location}, oppure installa e attiva il plugin Templater.',
                tokens: 'Token integrati: {{title}}, {{folder}}, {{path}}, {{date}}, {{date:FORMAT}}, {{date+1d}}, {{time}}, {{today}}, {{now}}, {{yesterday}}, {{tomorrow}}, {{monday}} a {{sunday}}, {{cursor}}. Scrivi {{!date}} per mantenere {{date}} come testo.',
                usage: 'I token dei modelli come {{title}} e {{date}} vengono sostituiti alla creazione della nota. Configura il motore dei modelli in Operazioni sui file e modelli > Modelli.'
            },
            showFolderTemplateIcons: {
                name: 'Mostra icone dei modelli cartella',
                desc: "Contrassegna con un'icona nel riquadro di navigazione le cartelle che hanno un proprio modello."
            },
            templateCommands: {
                name: 'Comandi',
                desc: 'Ogni comando crea una nota con un nome file generato, dal proprio modello o dal modello cartella. Eseguilo dalla palette dei comandi oppure assegnalo a una scorciatoia o a un pulsante.',
                empty: 'Nessun comando aggiunto.',
                add: 'Aggiungi comando',
                edit: 'Modifica',
                unnamed: 'Comando senza nome',
                locationCurrent: 'Cartella corrente',
                locationFolder: 'Cartella specifica'
            },
            folderTemplates: {
                name: 'Modelli cartella',
                desc: 'Le nuove note usano il modello della loro cartella o della cartella superiore più vicina. Imposta i modelli dal menu contestuale della cartella. I modelli di calendario, note giornaliere e note cartella hanno la precedenza.',
                empty: 'Nessun modello cartella impostato.',
                scopeSubfolders: 'Cartella e sottocartelle',
                scopeFolder: 'Solo questa cartella'
            },
            calendarWeeklyNotePattern: {
                name: 'Note settimanali',
                parsingError:
                    'Il modello deve poter essere formattato e rianalizzato come una settimana completa (anno e numero settimana, oppure "YYYY", mese e giorno).',
                dailyNotePathError:
                    'Il modello crea gli stessi percorsi del modello delle note giornaliere. Usa un modello diverso per le note settimanali.',
                isoWeeksWarning:
                    'Le note settimanali usano le settimane ISO ("W" o "G"), quindi il calendario inizia le settimane di lunedì e mostra i numeri di settimana ISO. Usa "gggg" con "ww" per settimane che seguono la lingua.',
                calendarYearWarning:
                    'Le note settimanali prendono l’anno da "YYYY", quindi una settimana 1 che inizia a dicembre riceve l’anno precedente. Usa "GGGG" con "WW", o "gggg" con "ww".',
                mixedWeekTokensWarning:
                    'Le note settimanali mescolano token di settimana ISO ("W" o "G") con token di settimana della lingua ("w" o "g"). Usa "GGGG" con "WW" per settimane ISO, o "gggg" con "ww" per settimane che seguono la lingua.',
                weekPathMismatchWarning:
                    'La lingua del calendario e la lingua delle note periodiche iniziano o numerano le settimane in modo diverso, quindi i percorsi delle note settimanali non corrispondono alle settimane del calendario. Imposta la stessa lingua per entrambe, o usa "GGGG" con "WW" per settimane ISO.'
            },
            calendarMonthlyNotePattern: {
                name: 'Note mensili',
                parsingError: 'Il modello deve poter essere formattato e rianalizzato come un mese completo (anno, mese).'
            },
            calendarQuarterlyNotePattern: {
                name: 'Note trimestrali',
                parsingError: 'Il modello deve poter essere formattato e rianalizzato come un trimestre completo (anno, trimestre).'
            },
            calendarYearlyNotePattern: {
                name: 'Note annuali',
                parsingError: 'Il modello deve poter essere formattato e rianalizzato come un anno completo (anno).'
            },
            periodicNoteTemplateFile: {
                current: 'File modello: {name}'
            },
            showTooltips: {
                name: 'Mostra tooltip',
                desc: 'Visualizza tooltip al passaggio del mouse con informazioni aggiuntive per note e cartelle.'
            },
            showTooltipPath: {
                name: 'Mostra percorso nei tooltip',
                desc: 'Visualizza il percorso cartella sotto i nomi note nei tooltip.'
            },
            showTooltipTags: {
                name: 'Mostra etichette nei tooltip',
                desc: 'Visualizza le etichette delle note nei tooltip quando la sezione etichette è attiva.'
            },
            showTooltipWordCount: {
                name: 'Mostra conteggio parole nei tooltip',
                desc: 'Visualizza il conteggio delle parole nei tooltip quando il conteggio delle parole è attivo.'
            },
            resetPaneSeparator: {
                name: 'Ripristina posizione separatore pannelli',
                desc: 'Ripristina il separatore trascinabile tra pannello navigazione e pannello lista alla posizione predefinita.',
                buttonText: 'Ripristina separatore',
                notice: 'Posizione separatore ripristinata. Riavvia Obsidian o riapri Notebook Navigator per applicare.'
            },
            importAndExportSettings: {
                name: 'Importa ed esporta impostazioni',
                desc: "Esporta o importa le impostazioni di Notebook Navigator come JSON. L'importazione sostituisce tutte le impostazioni.",
                importButtonText: 'Importa',
                exportButtonText: 'Esporta',
                import: {
                    modalTitle: 'Importa impostazioni',
                    fileButtonName: 'Importa da file',
                    fileButtonDesc: 'Carica un file JSON dal disco.',
                    fileButtonText: 'Importa da file',
                    editorName: 'JSON',
                    editorDesc:
                        'Incolla o modifica il JSON qui sotto. Le impostazioni non incluse vengono ripristinate ai valori predefiniti.',
                    placeholder: '{\n  "folderSortOrder": "alpha-desc"\n}',
                    confirmButtonText: 'Importa',
                    confirmTitle: 'Importare le impostazioni?',
                    confirmMessage: "L'importazione sostituisce le impostazioni correnti di Notebook Navigator.",
                    backupToggleName: 'Salva le impostazioni correnti nella radice del vault prima di importare',
                    backupToggleDesc: 'Crea un file JSON con timestamp nella radice del vault.',
                    successWithBackupNotice: 'Impostazioni importate. Le impostazioni precedenti sono state salvate in {path}.',
                    backupError: 'Impossibile salvare le impostazioni correnti: {message}',
                    successNotice: 'Impostazioni importate.',
                    errorNotice: 'Impossibile importare le impostazioni: {message}',
                    fileReadError: 'Impossibile leggere il file: {message}'
                },
                export: {
                    modalTitle: 'Esporta impostazioni',
                    editorName: 'JSON',
                    editorDesc: 'Sono incluse solo le impostazioni modificate rispetto ai valori predefiniti.',
                    placeholder: '{}',
                    copyButtonText: 'Copia negli appunti',
                    downloadButtonText: 'Scarica',
                    copyNotice: 'Impostazioni copiate negli appunti.',
                    downloadNotice: 'Impostazioni esportate.',
                    downloadError: 'Impossibile scaricare le impostazioni: {message}',
                    saveButtonText: 'Salva nel vault',
                    saveNotice: 'Impostazioni salvate in {path}.',
                    saveError: 'Impossibile salvare le impostazioni: {message}'
                }
            },
            resetAllSettings: {
                name: 'Ripristina tutte le impostazioni',
                desc: 'Ripristina tutte le impostazioni di Notebook Navigator ai valori predefiniti.',
                buttonText: 'Ripristina tutte le impostazioni',
                confirmTitle: 'Ripristinare tutte le impostazioni?',
                confirmMessage:
                    'Questo ripristinerà tutte le impostazioni di Notebook Navigator ai valori predefiniti. Non può essere annullato.',
                confirmButtonText: 'Ripristina tutte le impostazioni',
                notice: 'Impostazioni ripristinate. Riavvia Obsidian o riapri Notebook Navigator per applicare.',
                error: 'Impossibile ripristinare le impostazioni.'
            },
            multiSelectModifier: {
                name: 'Modificatore selezione multipla',
                desc: 'Scegli quale tasto modificatore attiva la selezione multipla. Quando Option/Alt è selezionato, il clic con Cmd/Ctrl apre le note in una nuova scheda.',
                options: {
                    cmdCtrl: 'Clic con Cmd/Ctrl',
                    optionAlt: 'Clic con Option/Alt'
                }
            },
            openFilesOnMultiSelect: {
                name: 'Apri i file durante la selezione multipla',
                desc: 'Quando disattivo, selezionare più file non li apre.'
            },
            enterToOpenFiles: {
                name: 'Premi Invio per aprire i file',
                desc: "Apri i file solo premendo Invio durante la navigazione da tastiera nell'elenco. Su macOS, questo impedisce a Invio di rinominare i file."
            },
            shiftEnterAction: {
                name: 'Shift+Invio',
                desc: 'Scegli se Shift+Invio apre o rinomina il file selezionato.'
            },
            cmdEnterAction: {
                name: 'Cmd+Invio',
                desc: 'Scegli se Cmd+Invio apre o rinomina il file selezionato.'
            },
            ctrlEnterAction: {
                name: 'Ctrl+Invio',
                desc: 'Scegli se Ctrl+Invio apre o rinomina il file selezionato.'
            },
            mouseBackForwardAction: {
                name: 'Pulsanti indietro/avanti del mouse',
                desc: 'Azione per i pulsanti indietro e avanti del mouse su desktop.',
                options: {
                    systemDefault: 'Usa impostazione predefinita di sistema',
                    singlePaneSwitch: 'Cambia pannello (pannello singolo)',
                    history: 'Naviga nella cronologia'
                }
            },
            showFileTypes: {
                name: 'Mostra tipi file (profilo vault)',
                desc: 'Filtra quali tipi di file vengono mostrati nel navigatore. I tipi file non supportati da Obsidian potrebbero aprirsi in applicazioni esterne.',
                options: {
                    documents: 'Documenti (.md, .canvas, .base)',
                    supported: 'Supportati (si aprono in Obsidian)',
                    all: 'Tutti (potrebbero aprirsi esternamente)'
                }
            },
            homepage: {
                name: 'Homepage',
                desc: "Scegli cosa Notebook Navigator apre automaticamente all'avvio.",
                current: 'Attuale: {path}',
                chooseButton: 'Scegli file',
                options: {
                    none: 'Nessuno',
                    file: 'File',
                    dailyNote: 'Nota giornaliera',
                    weeklyNote: 'Nota settimanale',
                    monthlyNote: 'Nota mensile',
                    quarterlyNote: 'Nota trimestrale',
                    yearlyNote: 'Nota annuale'
                },
                file: {
                    name: 'Homepage: File di avvio',
                    empty: 'Nessun file selezionato'
                },
                createMissing: {
                    name: 'Homepage: Crea nota se mancante',
                    desc: "Crea la nota periodica all'avvio o tramite comando se non esiste."
                }
            },
            hideNotesWithPropertyRules: {
                name: 'Nascondi note con regole di proprietà (profilo vault)',
                desc: 'Lista di regole frontmatter separate da virgola. Usa voci `key` o `key=value` (es. status=done, published=true, archived).',
                placeholder: 'status=done, published=true, archived'
            },
            hideFiles: {
                name: 'Nascondi file (profilo vault)',
                desc: 'Lista di pattern di nomi file separati da virgola da nascondere. Supporta caratteri jolly * e percorsi / (es. temp-*, *.png, /assets/*).',
                placeholder: 'temp-*, *.png, /assets/*'
            },
            vaultProfiles: {
                name: 'Profilo vault',
                desc: 'I profili memorizzano visibilità tipi file, file nascosti, cartelle nascoste, etichette nascoste, regole di proprietà per note nascoste, scorciatoie e banner navigazione. Cambia profilo qui o dal selettore profilo vault nel pannello navigazione.',
                defaultName: 'Predefinito',
                addButton: 'Aggiungi profilo',
                editProfilesButton: 'Modifica profili',
                addProfileOption: 'Aggiungi profilo...',
                applyButton: 'Applica',
                deleteButton: 'Elimina profilo',
                addModalTitle: 'Aggiungi profilo',
                editProfilesModalTitle: 'Modifica profili',
                addModalPlaceholder: 'Nome profilo',
                deleteModalTitle: 'Elimina {name}',
                deleteModalMessage:
                    'Rimuovere {name}? I filtri file, cartelle, etichette e note basati su proprietà salvati in questo profilo saranno eliminati.',
                moveUp: 'Sposta su',
                moveDown: 'Sposta giù',
                errors: {
                    emptyName: 'Inserisci un nome profilo',
                    duplicateName: 'Nome profilo già esistente'
                }
            },
            vaultProfileSwitcher: {
                name: 'Selettore profilo vault',
                desc: 'Scegli dove viene mostrato il selettore profilo vault.',
                options: {
                    header: "Mostra nell'intestazione",
                    navigation: 'Mostra nel pannello di navigazione'
                }
            },
            hideFolders: {
                name: 'Nascondi cartelle (profilo vault)',
                desc: 'Lista di cartelle da nascondere separate da virgola. Pattern nome: assets* (cartelle che iniziano con assets), *_temp (che finiscono con _temp). Pattern percorso: /archivio (solo archivio root), /res* (cartelle root che iniziano con res), /*/temp (cartelle temp un livello sotto), /progetti/* (tutte le cartelle in progetti).',
                placeholder: 'modelli, assets*, /archivio, /res*'
            },
            descendantExcludedFolders: {
                name: 'Escludi cartelle dalle note delle sottocartelle (profilo vault)',
                desc: 'Lista di cartelle separate da virgola da ignorare quando vengono raccolte le note dalle sottocartelle. Le cartelle restano visibili e selezionandone una vengono comunque mostrate le sue note. Usa gli stessi pattern di Nascondi cartelle.',
                placeholder: 'giornaliere, risorse, /archivio'
            },
            showFileDate: {
                name: 'Mostra data',
                desc: 'Visualizza la data sotto i nomi note.'
            },
            dateWhenSortingByName: {
                name: 'Quando ordini per nome',
                desc: 'Data da mostrare quando le note sono ordinate alfabeticamente.',
                options: {
                    created: 'Data creazione',
                    modified: 'Data modifica'
                }
            },
            showFileTags: {
                name: 'Mostra etichette file',
                desc: 'Visualizza etichette negli elementi file.'
            },
            showFullTagPaths: {
                name: 'Mostra percorsi completi delle etichette',
                desc: "Visualizza i percorsi completi della gerarchia delle etichette. Quando abilitato: 'ai/openai', 'lavoro/progetti/2024'. Quando disabilitato: 'openai', '2024'."
            },
            colorFileTags: {
                name: 'Colora etichette file',
                desc: 'Applica i colori delle etichette ai loro badge sugli elementi file.'
            },
            showColoredTagsFirst: {
                name: 'Mostra prima le etichette colorate',
                desc: 'Ordina le etichette colorate prima delle altre etichette sugli elementi file.'
            },
            showFileTagsInCompactMode: {
                name: 'Mostra etichette file in modalità compatta',
                desc: 'Visualizza le etichette quando data, anteprima e immagine sono nascoste.'
            },
            selectTagsOnClick: {
                name: 'Seleziona le etichette al clic',
                desc: "Fare clic su un badge etichetta seleziona l'etichetta nel pannello navigazione."
            },
            showFileProperties: {
                name: 'Mostra proprietà file',
                desc: 'Visualizza le proprietà negli elementi file. Usa la finestra "Visibilità chiavi proprietà" per scegliere quali proprietà mostrare.'
            },
            colorFileProperties: {
                name: 'Colora proprietà file',
                desc: 'Applica i colori delle proprietà ai badge delle proprietà negli elementi file.'
            },
            showColoredPropertiesFirst: {
                name: 'Mostra proprietà colorate prima',
                desc: 'Ordina le proprietà colorate prima delle altre proprietà negli elementi file.'
            },
            showFilePropertiesInCompactMode: {
                name: 'Mostra proprietà in modalità compatta',
                desc: 'Visualizza le proprietà quando la modalità compatta è attiva.'
            },
            textCountType: {
                name: 'Tipo di conteggio',
                desc: 'Scegli quali conteggi del testo mostrare negli elementi file.',
                options: {
                    none: 'Nessuno',
                    words: 'Conteggio parole',
                    characters: 'Conteggio caratteri',
                    both: 'Conteggio parole e caratteri'
                }
            },
            textCountPlacement: {
                name: 'Posizione',
                desc: 'Scegli dove mostrare i conteggi del testo.',
                options: {
                    title: 'Nel titolo',
                    property: 'Come proprietà'
                }
            },
            characterCountSpaces: {
                name: 'Conteggio caratteri',
                desc: 'Scegli se includere gli spazi nel conteggio caratteri.',
                options: {
                    include: 'Spazi inclusi',
                    exclude: 'Spazi esclusi'
                }
            },
            wordCountTargetProperty: {
                name: 'Proprietà obiettivo',
                desc: "Chiave della proprietà frontmatter contenente l'obiettivo di conteggio parole. Lascia vuoto per nascondere gli obiettivi."
            },
            showTargetPercentage: {
                name: 'Mostra percentuale obiettivo',
                desc: 'Mostra solo la percentuale di avanzamento quando è disponibile un obiettivo di conteggio parole.'
            },
            textCountActiveNotice: {
                title: 'Il conteggio è ancora attivo',
                summary:
                    'I conteggi di parole o caratteri vengono ancora calcolati per tutte le note perché sono utilizzati dai seguenti elementi:',
                more: 'e altri {count}',
                reasons: {
                    appearance: 'Aspetto dei file',
                    'group-header': 'Intestazione di gruppo'
                },
                scopes: {
                    folder: 'Cartella: {name}',
                    tag: 'Tag: #{name}',
                    property: 'Proprietà: {name}'
                }
            },
            propertyKeys: {
                name: 'Chiavi proprietà (profilo vault)',
                desc: "Chiavi proprietà frontmatter, con visibilità per singola chiave nella navigazione e nell'elenco file.",
                addButtonTooltip: 'Configura chiavi proprietà',
                noneConfigured: 'Nessuna proprietà configurata',
                singleConfigured: '1 proprietà configurata: {properties}',
                multipleConfigured: '{count} proprietà configurate: {properties}'
            },
            showPropertiesOnSeparateRows: {
                name: 'Mostra proprietà su righe separate',
                desc: 'Mostra ogni proprietà sulla propria riga.'
            },
            selectPropertiesOnClick: {
                name: 'Seleziona le proprietà al clic',
                desc: 'Fare clic su un badge proprietà seleziona la proprietà nel pannello navigazione.'
            },
            openLinkedNotesOnClick: {
                name: 'Apri le note collegate al clic',
                desc: 'Fare clic su un badge proprietà con un link a una nota apre la nota collegata.'
            },
            openUrlsOnClick: {
                name: 'Apri gli URL al clic',
                desc: "Fare clic su un badge proprietà con un URL apre l'URL."
            },
            dateFormat: {
                name: 'Formato data',
                desc: 'Formato per visualizzare le date (usa formato Moment).',
                placeholder: 'D MMM YYYY',
                help: 'Formati comuni:\nD MMM YYYY = 25 mag 2022\nDD/MM/YYYY = 25/05/2022\nYYYY-MM-DD = 2022-05-25\n\nToken:\nYYYY/YY = anno\nMMMM/MMM/MM = mese\nDD/D = giorno\ndddd/ddd = giorno settimana',
                helpTooltip: 'Formato con Moment',
                momentLinkText: 'formato Moment'
            },
            timeFormat: {
                name: 'Formato ora',
                desc: 'Formato per visualizzare le ore (usa formato Moment).',
                placeholder: 'HH:mm',
                help: 'Formati comuni:\nh:mm a = 2:30 PM (12 ore)\nHH:mm = 14:30 (24 ore)\nh:mm:ss a = 2:30:45 PM\nHH:mm:ss = 14:30:45\n\nToken:\nHH/H = 24 ore\nhh/h = 12 ore\nmm = minuti\nss = secondi\na = AM/PM',
                helpTooltip: 'Formato con Moment',
                momentLinkText: 'formato Moment'
            },
            showNotePreview: {
                name: 'Mostra anteprima nota',
                desc: 'Visualizza testo anteprima sotto i nomi note.'
            },
            skipHeadingsInPreview: {
                name: "Salta intestazioni nell'anteprima",
                desc: 'Salta righe intestazione quando generi testo anteprima.'
            },
            skipCodeBlocksInPreview: {
                name: "Salta blocchi codice nell'anteprima",
                desc: 'Salta blocchi codice quando generi testo anteprima.'
            },
            skipCalloutsInPreview: {
                name: "Salta callout nell'anteprima",
                desc: 'Salta blocchi callout quando generi testo anteprima.'
            },
            stripHtmlInPreview: {
                name: 'Rimuovi HTML nelle anteprime',
                desc: 'Rimuove i tag HTML dal testo di anteprima. Potrebbe influire sulle prestazioni nelle note lunghe.'
            },
            stripLatexInPreview: {
                name: 'Rimuovi LaTeX nelle anteprime',
                desc: 'Rimuove le espressioni LaTeX inline e a blocco dal testo di anteprima.'
            },
            previewProperties: {
                name: 'Proprietà anteprima',
                desc: 'Lista di proprietà frontmatter separate da virgola da controllare per testo anteprima. La prima proprietà con testo sarà usata.',
                placeholder: 'summary, description, abstract'
            },
            fallbackToNoteContent: {
                name: 'Ricorri al contenuto della nota',
                desc: 'Mostra il contenuto della nota come anteprima quando nessuna delle proprietà specificate contiene testo.'
            },
            previewRows: {
                name: 'Righe anteprima',
                desc: 'Numero di righe da visualizzare per il testo anteprima.',
                options: {
                    '1': '1 riga',
                    '2': '2 righe',
                    '3': '3 righe',
                    '4': '4 righe',
                    '5': '5 righe'
                }
            },
            titleRows: {
                name: 'Righe titolo',
                desc: 'Numero di righe da visualizzare per i titoli note.',
                options: {
                    '1': '1 riga',
                    '2': '2 righe',
                    '3': '3 righe'
                }
            },
            useFolderColor: {
                name: 'Usa colore cartella',
                desc: 'Colora i titoli delle note e le icone file con il colore della cartella genitore quando non è impostato un colore file personalizzato. Priorità: colore file personalizzato > colore cartella > colore predefinito.'
            },
            showFeatureImage: {
                name: 'Mostra immagine in evidenza',
                desc: 'Visualizza una miniatura della prima immagine trovata nella nota.'
            },
            forceSquareFeatureImage: {
                name: 'Forza immagine in evidenza quadrata',
                desc: 'Renderizza immagini in evidenza come miniature quadrate.'
            },
            featureImageProperties: {
                name: 'Proprietà immagine',
                desc: 'Lista di proprietà frontmatter separate da virgola da controllare per prime. Usa la prima immagine nel contenuto markdown come fallback.',
                placeholder: 'thumbnail, featureResized, feature'
            },
            featureImageExcludeProperties: {
                name: 'Escludi note con proprietà',
                desc: 'Lista di proprietà frontmatter separate da virgola. Le note contenenti una di queste proprietà non memorizzano immagini in evidenza.',
                placeholder: 'private, confidential'
            },
            featureImageDisplaySize: {
                name: "Dimensione di visualizzazione dell'immagine in evidenza",
                desc: 'Dimensione massima di rendering per le immagini in evidenza nelle liste di note.',
                options: {
                    '64': '64 px',
                    '96': '96 px',
                    '128': '128 px'
                }
            },
            featureImagePixelSize: {
                name: "Dimensione in pixel dell'immagine in evidenza",
                desc: 'Risoluzione utilizzata per generare le miniature memorizzate delle immagini in evidenza. Aumenta questo valore se le anteprime più grandi appaiono sfocate.',
                options: {
                    '256x144': '256 x 144 px',
                    '384x216': '384 x 216 px',
                    '512x288': '512 x 288 px'
                }
            },

            downloadExternalFeatureImages: {
                name: 'Scarica immagini esterne',
                desc: 'Scarica immagini remote e miniature di YouTube per le immagini in evidenza.'
            },
            hideExportedPreviewImages: {
                name: 'Nascondi le immagini di anteprima esportate',
                desc: 'Nasconde i file PNG di anteprima dei disegni esportati. Attiva "Mostra elementi nascosti" per visualizzarli.'
            },
            drawingIntegrationInfo: {
                intro: 'Notebook Navigator mostra i file PNG esportati da Excalidraw come anteprime dei disegni.',
                items: [
                    'Nelle **impostazioni di Excalidraw**, apri **Embedding Excalidraw into your Notes and Exporting**, poi **Export Settings**, poi **Auto-export Settings**.',
                    'Attiva **Auto-export PNG**. Facoltativamente, attiva **Export both dark- and light-themed image**.',
                    'Notebook Navigator cerca **Drawing.excalidraw.png**, **Drawing.excalidraw.dark.png** o **Drawing.excalidraw.light.png**.',
                    'Quando **Nascondi le immagini di anteprima esportate** è attivo, i file PNG vengono mostrati solo se anche **Mostra elementi nascosti** è attivo.'
                ]
            },
            showRootFolder: {
                name: 'Mostra cartella root',
                desc: "Visualizza il nome vault come cartella root nell'albero."
            },
            showFolderIcons: {
                name: 'Mostra icone cartelle',
                desc: 'Visualizza icone accanto alle cartelle nel pannello navigazione.'
            },
            inheritFolderColors: {
                name: 'Eredita colori cartelle',
                desc: 'Le sottocartelle ereditano il colore dalle cartelle genitore.'
            },
            folderSortOrder: {
                name: 'Ordine cartelle',
                desc: 'Fai clic destro su una cartella per impostare un ordine diverso per i suoi elementi secondari.',
                options: {
                    alphaAsc: 'A a Z',
                    alphaDesc: 'Z a A'
                }
            },
            showFileCount: {
                name: 'Mostra conteggio file',
                desc: 'Visualizza i conteggi file accanto a cartelle, etichette e proprietà.'
            },
            showShortcutAndRecentItemIcons: {
                name: 'Mostra icone per scorciatoie e elementi recenti',
                desc: 'Visualizza icone accanto agli elementi nelle sezioni Scorciatoie e Recenti.'
            },
            interfaceIcons: {
                name: "Icone dell'interfaccia",
                desc: 'Modifica icone di barra strumenti, cartelle, etichette, proprietà, elementi fissati, ricerca e ordinamento.',
                buttonText: 'Modifica icone'
            },
            applyColorToIconsOnly: {
                name: 'Applica colore solo alle icone',
                desc: 'Quando abilitato, i colori personalizzati sono applicati solo alle icone. Quando disabilitato, i colori sono applicati sia alle icone che al testo.'
            },
            navRainbowMode: {
                name: 'Modalità colori arcobaleno (profilo vault)',
                desc: 'Applica colori arcobaleno nel pannello di navigazione.',
                options: {
                    off: 'Disattivato',
                    textColor: 'Colore del testo',
                    backgroundColor: 'Colore di sfondo'
                }
            },
            navRainbowIntensity: {
                name: 'Intensità del colore (profilo vault)',
                desc: 'Con il colore di sfondo, imposta l’opacità dei colori arcobaleno. Con il colore del testo, imposta quanto colore arcobaleno viene mescolato al colore del testo.'
            },
            navRainbowShortcuts: {
                name: 'Scorciatoie',
                desc: 'Colora le scorciatoie con il tema arcobaleno selezionato.'
            },
            navRainbowRecentItems: {
                name: 'Elementi recenti',
                desc: 'Colora gli elementi recenti con il tema arcobaleno selezionato.'
            },
            navRainbowFolders: {
                name: 'Cartelle',
                desc: 'Colora le cartelle con il tema arcobaleno selezionato.'
            },
            navRainbowFolderScope: 'Ambito cartelle',
            navRainbowTags: {
                name: 'Etichette',
                desc: 'Colora le etichette con il tema arcobaleno selezionato.'
            },
            navRainbowTagScope: 'Ambito etichette',
            navRainbowProperties: {
                name: 'Proprietà',
                desc: 'Colora le proprietà con il tema arcobaleno selezionato.'
            },
            navRainbowPropertyScope: 'Ambito proprietà',
            navRainbowScopeOptions: {
                root: 'Livello radice',
                child: 'Livello figlio',
                all: 'Ogni livello'
            },
            navRainbowNoTheme: 'Nessuno',
            navRainbowThemes: {
                name: 'Temi arcobaleno',
                desc: 'Crea, modifica ed elimina temi arcobaleno personalizzati.',
                buttonText: 'Gestisci temi'
            },
            navRainbowCopyLightToDark: 'Copia il colore della modalità chiara nella modalità scura', // (English: Copy light mode color to dark mode)
            collapseItems: {
                name: 'Comprimi elementi',
                desc: 'Scegli cosa influenza il pulsante espandi/comprimi tutto.',
                options: {
                    all: 'Tutto',
                    foldersOnly: 'Solo cartelle',
                    tagsOnly: 'Solo etichette',
                    propertiesOnly: 'Solo proprietà'
                }
            },
            keepSelectedItemExpanded: {
                name: 'Mantieni elemento selezionato espanso',
                desc: "Quando comprimi, mantieni l'elemento selezionato e i suoi genitori espansi."
            },
            excludeVaultRootFromCollapse: {
                name: 'Ignora la root del vault quando comprimi',
                desc: 'Quando comprimi tutti gli elementi, lascia la cartella root del vault nello stato corrente.'
            },
            treeIndentation: {
                name: 'Indentazione albero',
                desc: 'Regola la larghezza indentazione per cartelle, etichette e proprietà nidificate (pixel).'
            },
            navItemHeight: {
                name: 'Altezza elemento',
                desc: "Regola l'altezza di cartelle, etichette e proprietà nel pannello navigazione (pixel)."
            },
            navItemHeightScaleText: {
                name: 'Scala testo con altezza elemento',
                desc: "Riduci dimensione testo navigazione quando l'altezza elemento è ridotta."
            },
            showIndentGuides: {
                name: 'Mostra guide di indentazione',
                desc: 'Mostra guide di indentazione per cartelle, etichette e proprietà nidificate.'
            },
            navCountLeaderStyle: {
                name: 'Mostra caratteri di riempimento',
                desc: 'Mostra punti, trattini o una linea tra i nomi degli elementi e il numero di file.',
                options: {
                    none: 'Nessuno',
                    dots: 'Punti (...)',
                    dashes: 'Trattini (---)',
                    line: 'Linea'
                }
            },
            rootItemSpacing: {
                name: 'Spaziatura elementi root',
                desc: 'Spaziatura tra cartelle, etichette e proprietà di livello root (pixel).'
            },
            showTags: {
                name: 'Mostra etichette',
                desc: 'Visualizza sezione etichette nel navigatore.'
            },
            tagSource: {
                name: 'Origine delle etichette',
                desc: 'Con solo frontmatter, le etichette nel corpo della nota vengono nascoste e restano invariate quando si rinominano, rimuovono o eliminano etichette.',
                options: {
                    all: 'Frontmatter e corpo della nota',
                    frontmatter: 'Solo frontmatter'
                }
            },
            showTagIcons: {
                name: 'Mostra icone etichette',
                desc: 'Visualizza icone accanto alle etichette nel pannello navigazione.'
            },
            inheritTagColors: {
                name: 'Eredita colori delle etichette',
                desc: 'Le etichette figlie ereditano il colore dalle etichette genitore.'
            },
            tagSortOrder: {
                name: 'Ordine etichette',
                desc: "Fai clic destro su un'etichetta per impostare un ordine diverso per i suoi elementi secondari.",
                options: {
                    alphaAsc: 'A a Z',
                    alphaDesc: 'Z a A',
                    frequency: 'Frequenza',
                    lowToHigh: "dal basso all'alto",
                    highToLow: "dall'alto al basso"
                }
            },
            showTagsFolder: {
                name: 'Mostra cartella etichette',
                desc: 'Visualizza "Etichette" come cartella comprimibile.'
            },
            showUntaggedNotes: {
                name: 'Mostra note senza etichette',
                desc: 'Visualizza elemento "Senza etichette" per note senza alcuna etichetta.'
            },
            filterTagsBySelection: {
                name: 'Filtra etichette per selezione',
                desc: 'Mostra solo le etichette presenti nelle note nella cartella o proprietà selezionata.'
            },
            keepEmptyTagsProperty: {
                name: 'Mantieni proprietà tags dopo rimozione ultima etichetta',
                desc: 'Mantieni la proprietà tags frontmatter quando tutte le etichette sono rimosse. Quando disabilitato, la proprietà tags è eliminata dal frontmatter.'
            },
            showProperties: {
                name: 'Mostra proprietà',
                desc: 'Visualizza la sezione proprietà nel navigatore.',
                propertyKeysInfoPrefix: 'Configura le proprietà in ',
                propertyKeysInfoLinkText: 'Generale > Chiavi proprietà',
                propertyKeysInfoSuffix: ''
            },
            showPropertyIcons: {
                name: 'Mostra icone proprietà',
                desc: 'Visualizza le icone accanto alle proprietà nel pannello di navigazione.'
            },
            inheritPropertyColors: {
                name: 'Eredita colori proprietà',
                desc: 'I valori delle proprietà ereditano colore e sfondo dalla loro chiave di proprietà.'
            },
            propertySortOrder: {
                name: 'Ordine proprietà',
                desc: 'Fai clic destro su una proprietà per impostare un ordine diverso per i suoi valori.',
                options: {
                    alphaAsc: 'A a Z',
                    alphaDesc: 'Z a A',
                    frequency: 'Frequenza',
                    lowToHigh: "dal basso all'alto",
                    highToLow: "dall'alto al basso"
                }
            },
            showPropertiesFolder: {
                name: 'Mostra cartella proprietà',
                desc: 'Visualizza "Proprietà" come cartella comprimibile.'
            },
            filterPropertiesBySelection: {
                name: 'Filtra proprietà per selezione',
                desc: 'Mostra solo le proprietà presenti nelle note nella cartella o etichetta selezionata.'
            },
            hideTags: {
                name: 'Nascondi etichette (profilo vault)',
                desc: 'Lista di pattern di etichette separati da virgola. Pattern nome: tag* (inizia con), *tag (finisce con). Pattern percorso: archivio (etichetta e discendenti), archivio/* (solo discendenti), progetti/*/bozze (wildcard intermedio).',
                placeholder: 'archivio*, *bozza, progetti/*/vecchio'
            },
            hideNotesWithTags: {
                name: 'Nascondi note con etichette (profilo vault)',
                desc: 'Lista di pattern di etichette separati da virgola. Le note contenenti etichette corrispondenti vengono nascoste. Pattern nome: tag* (inizia con), *tag (finisce con). Pattern percorso: archivio (etichetta e discendenti), archivio/* (solo discendenti), progetti/*/bozze (wildcard intermedio).',
                placeholder: 'archivio*, *bozza, progetti/*/vecchio'
            },
            enableFolderNotes: {
                name: 'Abilita note cartella',
                desc: 'Le cartelle con un file nota corrispondente vengono visualizzate come link cliccabili.'
            },
            folderNoteType: {
                name: 'Tipo nota cartella predefinito',
                desc: 'Tipo nota cartella creata dal menu contestuale e preferita quando una cartella ha note cartella di più tipi.',
                options: {
                    ask: 'Chiedi quando crei',
                    markdown: 'Markdown',
                    canvas: 'Canvas',
                    base: 'Base'
                }
            },
            folderNoteName: {
                name: 'Nome nota cartella',
                desc: 'Nome della nota cartella senza estensione. Usa {{folder}} per inserire il nome della cartella oppure inserisci un nome fisso come index.'
            },
            folderNoteTemplate: {
                name: 'Modello nota cartella',
                desc: 'File modello usato durante la creazione delle note cartella. I modelli Markdown possono usare Templater. I modelli Canvas e Base vengono copiati come contenuto del file. Imposta la posizione della cartella modelli in Operazioni sui file e modelli > Modelli.',
                formatWarning: 'Il formato del modello deve corrispondere al tipo di nota cartella selezionato: .md, .canvas o .base.'
            },
            folderNamesOpenFolderNotes: {
                name: 'I nomi delle cartelle aprono note cartella',
                desc: 'Facendo clic sul nome di una cartella si apre la relativa nota cartella. Quando disattivato, le note cartella forniscono solo metadati della cartella come nome, icona e colore.'
            },
            hideFolderNoteInList: {
                name: 'Nascondi note cartella nella lista',
                desc: "Nascondi le note cartella dall'elenco dei file."
            },
            pinCreatedFolderNote: {
                name: 'Fissa note cartella create',
                desc: 'Fissa le note cartella quando vengono create dal menu contestuale.'
            },
            folderNoteOpenLocation: {
                name: 'Apri note cartella in',
                desc: 'Scegli dove aprire le note cartella quando si fa clic sui link delle note cartella.',
                options: {
                    currentTab: 'Scheda corrente',
                    newTab: 'Nuova scheda',
                    rightSidebar: 'Barra laterale destra'
                }
            },
            showClosestFolderNoteInRightSidebar: {
                name: 'Barra laterale destra: Mostra nota cartella più vicina',
                desc: 'Quando viene selezionata una cartella, la barra laterale destra mostra automaticamente la nota cartella antenata più vicina.'
            },
            confirmBeforeDelete: {
                name: 'Conferma prima di eliminare',
                desc: 'Mostra dialogo conferma quando elimini note o cartelle'
            },
            deleteAttachments: {
                name: 'Elimina allegati quando si eliminano i file',
                desc: 'Rimuovi automaticamente gli allegati collegati e le anteprime dei disegni generate se non sono utilizzati altrove',
                options: {
                    ask: 'Chiedi ogni volta',
                    always: 'Sempre',
                    never: 'Mai'
                }
            },
            moveFileConflicts: {
                name: 'Conflitti di spostamento',
                desc: 'Quando si sposta un file in una cartella dove esiste già un file con lo stesso nome. Chiedi ogni volta (rinomina, sovrascrivi, annulla) o rinomina sempre.',
                options: {
                    ask: 'Chiedi ogni volta',
                    rename: 'Rinomina sempre'
                }
            },
            metadataCleanup: {
                name: 'Pulisci metadati',
                desc: 'Rimuove metadati orfani lasciati quando file, cartelle, etichette o proprietà sono eliminati, spostati o rinominati fuori da Obsidian. Questo influisce solo sul file impostazioni Notebook Navigator.',
                buttonText: 'Pulisci metadati',
                error: 'Pulizia impostazioni fallita',
                loading: 'Controllo metadati...',
                statusClean: 'Nessun metadato da pulire',
                statusCounts:
                    'Elementi orfani: {folders} cartelle, {tags} etichette, {properties} proprietà, {files} file, {pinned} fissati, {separators} separatori'
            },
            rebuildCache: {
                name: 'Ricostruisci cache',
                desc: 'Usa se riscontri etichette mancanti, anteprime errate o immagini in evidenza mancanti. Questo può accadere dopo conflitti sync o chiusure inaspettate.',
                buttonText: 'Ricostruisci cache',
                error: 'Impossibile ricostruire cache',
                indexingTitle: 'Indicizzazione del vault...',
                progress: 'Aggiornamento della cache di Notebook Navigator.'
            },
            iconPackManagement: {
                downloadButton: 'Scarica',
                downloadingLabel: 'Scaricamento...',
                removeButton: 'Rimuovi',
                statusInstalled: 'Scaricato (versione {version})',
                statusNotInstalled: 'Non scaricato',
                versionUnknown: 'sconosciuta',
                downloadFailed: 'Impossibile scaricare {name}. Controlla la connessione e riprova.',
                removeFailed: 'Impossibile rimuovere {name}.',
                infoNote:
                    'I pacchetti icone scaricati sincronizzano lo stato installazione tra dispositivi. I pacchetti icone rimangono nel database locale su ogni dispositivo; la sync traccia solo se scaricarli o rimuoverli. I pacchetti icone si scaricano dal repository Notebook Navigator (https://github.com/johansan/notebook-navigator/tree/main/icon-assets).'
            },
            useFrontmatterMetadata: {
                name: 'Usa metadati frontmatter',
                desc: 'Usa frontmatter per nome nota, timestamp, icone e colori'
            },
            frontmatterIconField: {
                name: 'Campo icona',
                desc: 'Campo frontmatter per icone file. Lascia vuoto per usare icone salvate nelle impostazioni.',
                placeholder: 'icon'
            },
            frontmatterColorField: {
                name: 'Campo colore',
                desc: 'Campo frontmatter per colori file. Lascia vuoto per usare colori salvati nelle impostazioni.',
                placeholder: 'color'
            },
            frontmatterBackgroundField: {
                name: 'Campo sfondo',
                desc: 'Campo frontmatter per colori di sfondo. Lascia vuoto per usare colori di sfondo salvati nelle impostazioni.',
                placeholder: 'background'
            },
            migrateIconsAndColorsFromSettings: {
                name: 'Migra icone e colori dalle impostazioni',
                desc: 'Salvati nelle impostazioni: {icons} icone, {colors} colori.',
                button: 'Migra',
                buttonWorking: 'Migrazione...',
                noticeNone: 'Nessuna icona o colore file salvato nelle impostazioni.',
                noticeDone: 'Migrati: {migratedIcons}/{icons} icone, {migratedColors}/{colors} colori.',
                noticeFailures: 'Voci fallite: {failures}.',
                noticeError: 'Migrazione fallita. Controlla console per dettagli.'
            },
            frontmatterNameFields: {
                name: 'Campi nome',
                desc: 'Elenco di campi frontmatter separati da virgola. Viene usato il primo valore non vuoto. Usa il nome file come alternativa.',
                placeholder: 'title, name'
            },
            frontmatterNameFormat: {
                name: 'Formato del nome della nota',
                desc: 'Nome mostrato per le note che hanno un nome nel frontmatter. {{name}} è il nome del frontmatter, {{filename}} il nome del file e {{date}} o {{date:FORMAT}} la data di una nota giornaliera. Se il formato contiene {{date}}, le note che non sono note giornaliere mostrano solo il nome del frontmatter.',
                placeholder: '{{name}}'
            },
            frontmatterCreatedField: {
                name: 'Campo timestamp creazione',
                desc: 'Nome campo frontmatter per timestamp creazione. Lascia vuoto per usare solo data file system.',
                placeholder: 'created'
            },
            frontmatterModifiedField: {
                name: 'Campo timestamp modifica',
                desc: 'Nome campo frontmatter per timestamp modifica. Lascia vuoto per usare solo data file system.',
                placeholder: 'modified'
            },
            frontmatterTimestampFormat: {
                name: 'Formato timestamp',
                desc: "Formato usato per analizzare i timestamp nel frontmatter. Lascia vuoto per usare l'analisi ISO 8601.",
                helpTooltip: 'Formato con Moment',
                momentLinkText: 'formato Moment',
                help: 'Formati comuni:\nYYYY-MM-DD[T]HH:mm:ss → 2025-01-04T14:30:45\nYYYY-MM-DD[T]HH:mm:ssZ → 2025-08-07T16:53:39+02:00\nDD/MM/YYYY HH:mm:ss → 04/01/2025 14:30:45\nMM/DD/YYYY h:mm:ss a → 01/04/2025 2:30:45 PM'
            },
            supportDevelopment: {
                name: 'Supporta lo sviluppo',
                desc: 'Se ami usare Notebook Navigator, considera di supportare il suo sviluppo continuo.',
                buttonText: '❤️ Sponsorizza',
                coffeeButton: '☕️ Offrimi un caffè'
            },
            markdownPointBanner: {
                heading: 'Crei presentazioni?',
                atTop: {
                    name: 'Mostra il banner di MarkdownPoint in cima alle impostazioni',
                    desc: 'Disattiva per mostrare il banner sotto le impostazioni.'
                },
                messages: [
                    { headline: 'Scrivi le tue slide in Obsidian.', subtext: 'Poi impagina e anima in MarkdownPoint.' },
                    { headline: 'Belle presentazioni gratis.', subtext: 'Niente abbonamento né pubblicità. Gratis e basta.' },
                    { headline: 'Ogni presentazione è una cartella locale.', subtext: 'Tutto ciò che crei è tuo.' },
                    { headline: 'Anima come in Apple Motion.', subtext: 'Con keyframe, tracciati e morph.' },
                    { headline: 'Usa modelli 3D nelle tue slide.', subtext: 'Importa GLB o glTF, o generane uno con Meshy.' },
                    { headline: 'Modifica in gruppo su Dropbox o OneDrive.', subtext: 'In tempo reale con puntatori e commenti.' },
                    { headline: 'Vedi tutto il testo in un unico posto.', subtext: 'Modifica il Markdown direttamente in View > Outline.' },
                    { headline: 'Aggancio che funziona e basta.', subtext: 'Allinea per spaziatura, dimensione e angolo.' },
                    { headline: 'Esporta le presentazioni in video 4K.', subtext: 'Con animazioni, suoni e musica.' },
                    { headline: 'Personaggi 3D che camminano e corrono.', subtext: 'Usa l’Agent integrato per animare qualsiasi oggetto.' },
                    { headline: 'Evidenzia con i ==segni di uguale==.', subtext: 'Anche **grassetto** e *corsivo* funzionano bene.' },
                    { headline: 'Supporto completo per grafici e tabelle.', subtext: 'Colonne, barre, linee, grafici a torta e altro.' },
                    { headline: 'Condividi presentazioni come pagine web.', subtext: 'Pubblicale con un account gratuito.' },
                    { headline: 'Illuminazione 3D avanzata come Blender.', subtext: 'Luci puntiformi, direzionali, spot e d’area.' },
                    { headline: 'Versiona le presentazioni con Git.', subtext: 'Una presentazione è un file MD e un file JSON.' },
                    { headline: 'Dedicati al contenuto senza distrazioni.', subtext: 'Modifica in Obsidian, impagina in MarkdownPoint.' },
                    { headline: 'Supporto avanzato per i temi.', subtext: 'Crea il tuo o sfoglia la galleria online.' },
                    { headline: 'Fisica dei corpi rigidi integrata.', subtext: 'Dai vita alle tue scene 3D.' },
                    { headline: 'Operazioni avanzate sulle forme.', subtext: 'Unisci, sottrai, interseca o escludi forme.' },
                    { headline: 'Supporto per codice, LaTeX e Mermaid.', subtext: 'Tutto ciò che ti aspetti da un editor Markdown.' },
                    { headline: 'Gratis per uso personale e commerciale.', subtext: 'Disponibile per Linux, Mac e Windows.' }
                ]
            },
            checkForNewVersionOnStart: {
                name: "Controlla nuova versione all'avvio",
                desc: "Controlla nuovi rilasci plugin all'avvio e mostra notifica quando un aggiornamento è disponibile. I controlli avvengono al massimo una volta al giorno.",
                status: 'Nuova versione disponibile: {version}'
            },
            startupDebugLogging: {
                name: "Registro di debug all'avvio",
                desc: "Scrive la diagnostica di avvio in un file Markdown con data e ora nella radice del vault, poi si ferma quando l'avvio si stabilizza. Il file può essere sincronizzato e può includere percorsi di file."
            },
            whatsNew: {
                name: 'Novità in Notebook Navigator {version}',
                desc: 'Vedi aggiornamenti e miglioramenti recenti',
                buttonText: 'Vedi aggiornamenti recenti'
            },
            showReleaseNotes: {
                name: 'Mostra le novità dopo un aggiornamento',
                desc: "Disattiva per impedire l'apertura automatica della finestra delle novità dopo gli aggiornamenti."
            },
            masteringVideo: {
                name: 'Padroneggiare Notebook Navigator (video)',
                desc: 'Questo video copre tutto ciò che serve per essere produttivi in Notebook Navigator, incluse scorciatoie da tastiera, ricerca, etichette e personalizzazione avanzata.'
            },
            cacheStatistics: {
                localCache: 'Cache locale',
                items: 'elementi',
                withTags: 'con etichette',
                withPreviewText: 'con testo anteprima',
                withFeatureImage: 'con immagine in evidenza',
                withMetadata: 'con metadati'
            },
            metadataInfo: {
                successfullyParsed: 'Analizzati con successo',
                itemsWithName: 'elementi con nome',
                withCreatedDate: 'con data creazione',
                withModifiedDate: 'con data modifica',
                withIcon: 'con icona',
                withColor: 'con colore',
                failedToParse: 'Impossibile analizzare',
                createdDates: 'date creazione',
                modifiedDates: 'date modifica',
                checkTimestampFormat: 'Controlla il formato timestamp.',
                exportFailed: 'Esporta errori'
            }
        }
    },
    whatsNew: {
        title: 'Novità in Notebook Navigator',
        openBannerImage: 'Apri immagine banner della versione',
        supportMessage: 'Se trovi Notebook Navigator utile, considera di supportare il suo sviluppo.',
        supportButton: 'Offrimi un caffè',
        thanksButton: 'Grazie!'
    }
};
