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
 * Dutch language strings for Notebook Navigator
 * Organized by feature/component for easy maintenance
 */
export const STRINGS_NL = {
    language: {
        downloading: 'Talen downloaden…',
        continueInEnglish: 'Doorgaan in het Engels',
        downloadFailed: 'Talen downloaden mislukt. Notebook Navigator gebruikt Engels.'
    },
    // Common UI elements
    common: {
        cancel: 'Annuleren',
        delete: 'Verwijderen',
        clear: 'Wissen',
        remove: 'Verwijderen',
        restoreDefault: 'Standaard herstellen', // Button text for restoring values to defaults (English: Restore default)
        submit: 'Verzenden',
        save: 'Opslaan', // Button text for saving settings and dialogs (English: Save)
        lightMode: 'Lichte modus', // Label for light theme mode (English: Light mode)
        darkMode: 'Donkere modus', // Label for dark theme mode (English: Dark mode)
        noSelection: 'Geen selectie',
        untagged: 'Zonder tags',
        featureImageAlt: 'Uitgelichte afbeelding',
        unknownError: 'Onbekende fout',
        clipboardWriteError: 'Kon niet naar klembord schrijven',
        updateBannerTitle: 'Notebook Navigator update beschikbaar',
        updateBannerInstruction: 'Werk bij in Instellingen -> Community plugins',
        previous: 'Vorige', // Generic aria label for previous navigation (English: Previous)
        next: 'Volgende' // Generic aria label for next navigation (English: Next)
    },

    // List pane
    listPane: {
        emptyStateNoSelection: 'Selecteer een map of tag om notities te bekijken',
        emptyStateNoNotes: 'Geen notities',
        pinnedSection: 'Vastgepind',
        notesSection: 'Notities',
        filesSection: 'Bestanden',
        hiddenItemAriaLabel: '{name} (verborgen)',
        collapseGroup: 'Groep inklappen',
        expandGroup: 'Groep uitklappen',
        manualSortTitle: 'Handmatig sorteren: {property}',
        manualSortHint:
            'Sleep om opnieuw te ordenen. De volgorde wordt opgeslagen als numerieke indexwaarden in de eigenschap "{property}".',
        manualSortNonMarkdownHint: 'Niet-Markdown-bestanden worden onderaan getoond en kunnen niet opnieuw worden geordend.',
        unsortedSection: 'Niet gesorteerd',
        // MarkdownPoint presentation rows: the cover slide count and the presentation.mdpoint detail labels
        presentation: {
            slideCount: "{count} dia's",
            slideCountOne: '1 dia',
            theme: 'Thema',
            slides: "Dia's",
            size: 'Grootte'
        },
        propertyGroupNoValue: 'Geen',
        manualSortDone: 'Klaar',
        manualSortMultipleWriteFailure: '{count} bestanden mislukt; eerste: {path}: {message}'
    },

    // Tag list
    tagList: {
        untaggedLabel: 'Zonder tags',
        tags: 'Tags'
    },

    // Navigation pane
    navigationPane: {
        shortcutsHeader: 'Snelkoppelingen',
        recentFilesHeader: 'Recente bestanden', // Header label for recent files section in navigation pane (English: Recent files)
        properties: 'Eigenschappen',
        folders: 'Mappen',
        tags: 'Tags',
        calendar: 'Kalender',
        reorderRootFoldersTitle: 'Navigatie herschikken',
        reorderRootFoldersHint: 'Gebruik pijlen of sleep om te herschikken',
        vaultRootLabel: 'Kluis',
        resetAllFolders: 'Alle mappen terugzetten',
        resetAllTags: 'Alle tags terugzetten',
        resetAllProperties: 'Alle eigenschappen terugzetten',
        pinShortcuts: 'Snelkoppelingen vastpinnen',
        pinShortcutsAndRecentFiles: 'Snelkoppelingen en recente bestanden vastpinnen',
        unpinShortcuts: 'Snelkoppelingen losmaken',
        unpinShortcutsAndRecentFiles: 'Snelkoppelingen en recente bestanden losmaken',
        resizePinnedShortcuts: 'Grootte van vastgepinde snelkoppelingen wijzigen',
        profileMenuAria: 'Kluisprofiel wijzigen'
    },

    navigationCalendar: {
        ariaLabel: 'Kalender',
        dailyNotesNotEnabled: 'De core plug-in Dagelijkse notities is niet ingeschakeld.',
        noteHiddenByProfile: 'De kalendernotitie is verborgen door het huidige kluisprofiel.',
        createDailyNote: {
            title: 'Nieuwe dagelijkse notitie',
            message: 'Bestand {filename} bestaat niet. Wil je het aanmaken?',
            confirmButton: 'Aanmaken'
        },
        helpModal: {
            title: 'Kalendersneltoetsen',
            items: [
                'Klik op een dag om een dagnotitie te openen of aan te maken. Weken, maanden, kwartalen en jaren werken op dezelfde manier.',
                'Een gevulde stip onder een dag betekent dat er een notitie is. Een holle stip betekent dat er onvoltooide taken zijn.',
                'Als een notitie een uitgelichte afbeelding heeft, wordt deze weergegeven als achtergrond van de dag.'
            ],
            dateFilterCmdCtrl: '`Cmd/Ctrl`+klik op een datum om te filteren op die datum in de bestandenlijst.',
            dateFilterOptionAlt: '`Option/Alt`+klik op een datum om te filteren op die datum in de bestandenlijst.'
        }
    },

    dailyNotes: {
        createFailed: 'Kan dagelijkse notitie niet aanmaken.'
    },

    templates: {
        invalidTokens: 'Sjabloon "{name}" bevat ongeldige tokens: {tokens}',
        invalidFileNameTokens: 'De bestandsnaamindeling van "{name}" bevat ongeldige tokens: {tokens}',
        readFailed: 'Sjabloon "{name}" kon niet worden gelezen. De notitie is zonder sjabloon aangemaakt.',
        folderNotSet:
            'Stel de sjabloonmap in onder Bestandsbewerkingen & sjablonen > Sjablonen voordat je notities uit sjablonen aanmaakt.',
        templateNotFound: 'Sjabloon "{name}" is niet gevonden.',
        folderNotFound: 'Map "{name}" is niet gevonden.',
        templaterMissing:
            'De Templater-plugin is niet geïnstalleerd. Wijzig de sjabloonengine onder Bestandsbewerkingen & sjablonen > Sjablonen.'
    },

    shortcuts: {
        folderExists: 'Map staat al in snelkoppelingen',
        noteExists: 'Notitie staat al in snelkoppelingen',
        tagExists: 'Tag staat al in snelkoppelingen',
        propertyExists: 'Eigenschap staat al in snelkoppelingen',
        invalidProperty: 'Ongeldige eigenschapssnelkoppeling',
        searchExists: 'Zoeksnelkoppeling bestaat al',
        emptySearchQuery: 'Voer een zoekopdracht in voordat je deze opslaat',
        emptySearchName: 'Voer een naam in voordat je de zoekopdracht opslaat',
        add: 'Toevoegen aan snelkoppelingen',
        addNotesCount: 'Voeg {count} notities toe aan snelkoppelingen',
        addFilesCount: 'Voeg {count} bestanden toe aan snelkoppelingen',
        rename: 'Snelkoppeling hernoemen',
        remove: 'Verwijderen uit snelkoppelingen',
        removeAll: 'Alle snelkoppelingen verwijderen',
        removeAllConfirm: 'Alle snelkoppelingen verwijderen?',
        folderNotesPinned: '{count} mapnotities vastgepind',
        addPeriodicNote: 'Periodieke notitie toevoegen',
        periodicNotes: {
            day: 'Dagnotitie',
            week: 'Weeknotitie',
            month: 'Maandnotitie',
            quarter: 'Kwartaalnotitie',
            year: 'Jaarnotitie'
        }
    },

    // Pane header
    paneHeader: {
        collapseAllFolders: 'Items inklappen',
        expandAllFolders: 'Alle items uitklappen',
        collapseAllListGroups: 'Alle lijstgroepen inklappen',
        expandAllListGroups: 'Alle lijstgroepen uitklappen',
        showCalendar: 'Kalender tonen',
        hideCalendar: 'Kalender verbergen',
        newFolder: 'Nieuwe map',
        newNote: 'Nieuwe notitie',
        mobileBackToNavigation: 'Terug naar navigatie',
        changeChildSortOrder: 'Sorteervolgorde wijzigen',
        changeSortAndGroup: 'Sortering en groepering wijzigen',
        resetViewToDefaults: 'Weergave terugzetten naar standaardwaarden',
        manualSort: 'Handmatig sorteren',
        editSortOrder: 'Sorteervolgorde bewerken...',
        removeSortProperty: 'Sorteereigenschap verwijderen',
        descendants: 'subelementen',
        subfolders: 'submappen',
        subtags: 'subtags',
        childValues: 'onderliggende waarden',
        applySortAndGroupToDescendants: (target: string) => `Sortering en groepering toepassen op ${target}`,
        applyAppearanceToDescendants: (target: string) => `Uiterlijk toepassen op ${target}`,
        resetAppearanceInDescendants: (target: string) => `Uiterlijk in ${target} herstellen`,
        showFolders: 'Navigatie tonen',
        reorderRootFolders: 'Navigatie herschikken',
        finishRootFolderReorder: 'Klaar',
        showExcludedItems: 'Verborgen mappen, tags en notities tonen',
        hideExcludedItems: 'Verborgen mappen, tags en notities verbergen',
        showDualPane: 'Dubbel paneel tonen',
        showSinglePane: 'Enkel paneel tonen',
        dualPaneAutoFallbackNotice:
            'Dubbele panelen zijn niet beschikbaar wanneer de zijbalk te smal is. Stel "Wanneer de zijbalk te smal is" in op "Niets doen" in Instellingen > Uiterlijk & gedrag om dit te wijzigen.',
        changeAppearance: 'Uiterlijk wijzigen',
        changeAppearanceCustomized: 'Uiterlijk wijzigen, aangepast',
        showNotesFromSubfolders: 'Notities uit submappen tonen',
        showFilesFromSubfolders: 'Bestanden uit submappen tonen',
        showNotesFromDescendants: 'Notities uit afstammelingen tonen',
        showFilesFromDescendants: 'Bestanden uit afstammelingen tonen',
        search: 'Zoeken'
    },

    // Search input
    searchInput: {
        placeholder: 'Zoeken...',
        placeholderVault: 'Kluis doorzoeken...',
        placeholderOmnisearch: 'Omnisearch...',
        clearSearch: 'Zoekopdracht wissen',
        switchToFilterSearch: 'Overschakelen naar filterzoeken',
        switchToOmnisearch: 'Overschakelen naar Omnisearch',
        saveSearchShortcut: 'Zoeksnelkoppeling opslaan',
        removeSearchShortcut: 'Zoeksnelkoppeling verwijderen',
        shortcutModalTitle: 'Zoeksnelkoppeling opslaan',
        shortcutNamePlaceholder: 'Voer een naam voor de snelkoppeling in',
        shortcutStartIn: 'Altijd starten in: {path}',
        searchHelp: 'Zoeksyntax',
        searchHelpTitle: 'Zoeksyntax',
        searchHelpModal: {
            intro: 'Filterzoeken vindt notities op weergavenamen, aliassen, eigenschappen, tags, datums en filters, gecombineerd in één zoekopdracht (bijv. `meeting .status=active #work @thisweek`). Klik op het sterpictogram om een zoekopdracht als snelkoppeling op te slaan.',
            introInstallOmnisearch: 'Zoeken in de volledige tekst van notities vereist de Omnisearch-plugin.',
            introSwitching:
                'Schakel tussen filterzoeken en Omnisearch met de pijltoetsen omhoog/omlaag of door op het zoekpictogram te klikken.',
            activeFilterSearch: 'Filterzoeken is actief.',
            activeOmnisearch: 'Omnisearch is actief.',
            omnisearchIntro:
                'Omnisearch voert zoeken in volledige tekst uit op de inhoud van notities in de hele kluis. Notebook Navigator toont de overeenkomsten die bij de huidige map, tag of selectie horen.',
            sections: {
                fileNames: {
                    title: 'Bestandsnamen en aliassen',
                    items: [
                        '`word` Notities met "word" in de weergavenaam of een alias vinden.',
                        '`word1 word2` Elk woord moet voorkomen in de weergavenaam of de aliassen.',
                        '`-word` Notities met "word" in de weergavenaam of een alias uitsluiten.',
                        '`"text"` Tekst letterlijk vinden; een term die met een dubbel aanhalingsteken begint, wordt nooit als tag, eigenschap, datum of filter geïnterpreteerd (bijvoorbeeld: `".F"`).',
                        '`-"text"` Notities met de letterlijke tekst in de weergavenaam of een alias uitsluiten.'
                    ]
                },
                tags: {
                    title: 'Tags',
                    items: [
                        '`#tag` Notities met tag opnemen (vindt ook geneste tags zoals `#tag/subtag`).',
                        '`#` Alleen notities met tags opnemen.',
                        '`-#tag` Notities met tag uitsluiten.',
                        '`-#` Alleen notities zonder tags opnemen.',
                        '`#tag1 #tag2` Beide tags vinden (impliciete AND).',
                        '`#tag1 AND #tag2` Beide tags vinden (expliciete AND).',
                        '`#tag1 OR #tag2` Een van beide tags vinden.',
                        '`#a OR #b AND #c` AND heeft hogere prioriteit: vindt `#a`, of beide `#b` en `#c`.',
                        'Cmd/Ctrl+Klik op een tag om toe te voegen met AND. Cmd/Ctrl+Shift+Klik om toe te voegen met OR.'
                    ]
                },
                properties: {
                    title: 'Eigenschappen',
                    items: [
                        '`.key` Notities opnemen met een eigenschapssleutel die begint met `key`.',
                        '`.key=value` Notities opnemen waarvan de eigenschapswaarde `value` bevat.',
                        '`.key=null` Notities opnemen waarin de eigenschap `key` bestaat zonder waarde. `.key="null"` zoekt naar de tekst `null`.',
                        '`."Reading Status"` Notities opnemen met een eigenschapssleutel die spaties bevat.',
                        '`."Reading Status"="In Progress"` Sleutels en waarden met spaties moeten tussen dubbele aanhalingstekens staan.',
                        '`-.key` Notities uitsluiten met een eigenschapssleutel die begint met `key`.',
                        '`-.key=value` Notities uitsluiten waarvan de eigenschapswaarde `value` bevat.',
                        '`-.key=null` Notities uitsluiten waarin de eigenschap `key` bestaat zonder waarde.',
                        'Cmd/Ctrl+Klik op een eigenschap om toe te voegen met AND. Cmd/Ctrl+Shift+Klik om toe te voegen met OR.'
                    ]
                },
                tasks: {
                    title: 'Filters',
                    items: [
                        '`has:task` Notities met onvoltooide taken opnemen.',
                        '`-has:task` Notities met onvoltooide taken uitsluiten.',
                        '`folder:meetings` Notities opnemen waarvan een mapnaam `meetings` bevat.',
                        '`folder:/work/meetings` Notities alleen in `work/meetings` opnemen (geen submappen).',
                        '`folder:/` Notities alleen in de kluisroot opnemen.',
                        '`-folder:archive` Notities uitsluiten waarvan een mapnaam `archive` bevat.',
                        '`-folder:/archive` Notities alleen in `archive` uitsluiten (geen submappen).',
                        '`ext:md` Notities met extensie `md` opnemen (`ext:.md` wordt ook ondersteund).',
                        '`-ext:pdf` Notities met extensie `pdf` uitsluiten.',
                        'Combineer met tags, namen en datums (bijvoorbeeld: `folder:/work/meetings ext:md @thisweek`).'
                    ]
                },
                connectors: {
                    title: 'AND/OR-gedrag',
                    items: [
                        "`AND` en `OR` zijn alleen operatoren in query's met uitsluitend tags en eigenschappen.",
                        "Query's met uitsluitend tags en eigenschappen bevatten alleen tag- en eigenschapsfilters: `#tag`, `-#tag`, `#`, `-#`, `.key`, `-.key`, `.key=value`, `-.key=value`.",
                        'Als een zoekopdracht namen, datums (`@...`), taakfilters (`has:task`), mapfilters (`folder:...`) of extensiefilters (`ext:...`) bevat, worden `AND` en `OR` als woorden gezocht.',
                        'Voorbeeld operatorquery: `#work OR .status=started`.',
                        'Voorbeeld gemengde zoekopdracht: `#work OR ext:md` (`OR` wordt gezocht in bestandsnamen).'
                    ]
                },
                dates: {
                    title: 'Datums',
                    items: [
                        '`@today` Notities van vandaag vinden met het standaard datumveld.',
                        '`@yesterday`, `@last7d`, `@last30d`, `@thisweek`, `@thismonth` Relatieve datumbereiken.',
                        '`@2026-02-07` Een specifieke dag vinden (ondersteunt ook `@20260207`).',
                        '`@2026` Een kalenderjaar vinden.',
                        '`@2026-02` of `@202602` Een kalendermaand vinden.',
                        '`@2026-W05` of `@2026W05` Een ISO-week vinden.',
                        '`@2026-Q2` of `@2026Q2` Een kalenderkwartaal vinden.',
                        '`@13/02/2026` Numerieke formaten met scheidingstekens (`@07022026` volgt je landinstelling bij onduidelijkheid).',
                        '`@2026-02-01..2026-02-07` Een inclusief dagenbereik vinden (open einden ondersteund).',
                        '`@c:...` of `@m:...` Aanmaak- of wijzigingsdatum targeten.',
                        '`-@...` Een datumovereenkomst uitsluiten.'
                    ]
                },
                omnisearch: {
                    title: 'Omnisearch',
                    items: [
                        'De zoekopdracht wordt naar de Omnisearch-plugin gestuurd en volgt de querysyntaxis van Omnisearch. Filterzoektokens zoals `#tag`, `.property` en `@date` hebben geen speciale betekenis.',
                        'Wanneer een map is geselecteerd, wordt `path:"<folder>/"` aan de zoekopdracht toegevoegd zodat Omnisearch binnen die map en de submappen zoekt. Zoekopdrachten die al `path:` bevatten, worden ongewijzigd verstuurd.',
                        'Omnisearch geeft maximaal 50 resultaten terug, gerangschikt op relevantie. Bij zoekopdrachten met meer overeenkomsten ontbreken de lager gerangschikte notities.',
                        'Het beperken tot mappaden met niet-ASCII-tekens vereist Omnisearch 1.30.0 of hoger. Oudere versies doorzoeken de hele kluis, waarna de resultaten op de map worden gefilterd.',
                        'Zoekopdrachten met minder dan 3 tekens kunnen traag zijn in grote kluizen.',
                        'Notitievoorbeelden tonen Omnisearch-fragmenten in plaats van de standaard voorbeeldtekst.'
                    ]
                }
            }
        }
    },

    // Context menus
    contextMenu: {
        file: {
            openInNewTab: 'Openen in nieuw tabblad',
            openToRight: 'Openen aan de rechterkant',
            openInNewWindow: 'Openen in nieuw venster',
            openMultipleInNewTabs: '{count} notities openen in nieuwe tabbladen',
            openMultipleFilesInNewTabs: '{count} bestanden openen in nieuwe tabbladen',
            openMultipleToRight: '{count} notities openen aan de rechterkant',
            openMultipleFilesToRight: '{count} bestanden openen aan de rechterkant',
            openMultipleInNewWindows: '{count} notities openen in nieuwe vensters',
            openMultipleFilesInNewWindows: '{count} bestanden openen in nieuwe vensters',
            pinNote: 'Notitie vastpinnen',
            pinFile: 'Bestand vastpinnen',
            unpinNote: 'Notitie losmaken',
            unpinFile: 'Bestand losmaken',
            pinMultipleNotes: '{count} notities vastpinnen',
            pinMultipleFiles: '{count} bestanden vastpinnen',
            unpinMultipleNotes: '{count} notities losmaken',
            unpinMultipleFiles: '{count} bestanden losmaken',
            duplicateNote: 'Notitie dupliceren',
            duplicateFile: 'Bestand dupliceren',
            duplicateMultipleNotes: '{count} notities dupliceren',
            duplicateMultipleFiles: '{count} bestanden dupliceren',
            openVersionHistory: 'Versiegeschiedenis openen',
            revealInFolder: 'Tonen in map',
            revealInFinder: 'Tonen in Finder',
            showInExplorer: 'Tonen in systeemverkenner',
            openInDefaultApp: 'Openen in standaardapp',
            renameNote: 'Notitie hernoemen',
            renameFile: 'Bestand hernoemen',
            deleteNote: 'Notitie verwijderen',
            deleteFile: 'Bestand verwijderen',
            setCalendarHighlight: 'Markering instellen',
            removeCalendarHighlight: 'Markering verwijderen',
            deleteMultipleNotes: '{count} notities verwijderen',
            deleteMultipleFiles: '{count} bestanden verwijderen',
            moveNoteToFolder: 'Notitie verplaatsen naar...',
            moveFileToFolder: 'Bestand verplaatsen naar...',
            moveMultipleNotesToFolder: '{count} notities verplaatsen naar...',
            moveMultipleFilesToFolder: '{count} bestanden verplaatsen naar...',
            mergeNotes: '{count} notities samenvoegen...',
            mergeNotesInGroup: 'Notities in groep samenvoegen...',
            setManualSortGroupHeader: 'Groepskop instellen',
            changeManualSortGroupHeader: 'Groepskop wijzigen',
            manualSortGroupHeader: {
                title: 'Groepskop',
                copyStyle: 'Kopstijl kopiëren',
                pasteStyle: 'Kopstijl plakken',
                remove: 'Groepskop verwijderen'
            },
            addTag: 'Tag toevoegen',
            addPropertyKey: 'Eigenschap instellen',
            removeTag: 'Tag verwijderen',
            removeAllTags: 'Alle tags verwijderen',
            changeIcon: 'Pictogram wijzigen',
            changeColor: 'Kleur wijzigen'
        },
        folder: {
            newNote: 'Nieuwe notitie',
            newNoteFromTemplate: 'Nieuwe notitie uit sjabloon',
            newFolder: 'Nieuwe map',
            newCanvas: 'Nieuw canvas',
            newBase: 'Nieuwe base',
            newDrawing: 'Nieuwe tekening',
            newExcalidrawDrawing: 'Nieuwe Excalidraw-tekening',
            newTldrawDrawing: 'Nieuwe Tldraw-tekening',
            duplicateFolder: 'Map dupliceren',
            searchInFolder: 'Zoeken in map',
            createFolderNote: 'Mapnotitie maken',
            setFolderTemplate: 'Mapsjabloon instellen...',
            changeFolderTemplate: 'Mapsjabloon wijzigen...',
            removeFolderTemplate: 'Mapsjabloon verwijderen',
            detachFolderNote: 'Mapnotitie loskoppelen',
            deleteFolderNote: 'Mapnotitie verwijderen',
            changeIcon: 'Pictogram wijzigen',
            changeColor: 'Kleur wijzigen',
            changeBackground: 'Achtergrond wijzigen',
            excludeFolder: 'Map verbergen',
            unhideFolder: 'Map zichtbaar maken',
            hideRootFolder: 'Hoofdmap verbergen',
            showRootFolder: 'Hoofdmap tonen',
            excludeFromDescendants: 'Verbergen in bovenliggende mappen',
            includeInDescendants: 'Weergeven in bovenliggende mappen',
            hiddenFromParentsIndicator: 'Verborgen in lijsten van bovenliggende mappen',
            moveFolder: 'Map verplaatsen naar...',
            renameFolder: 'Map hernoemen',
            deleteFolder: 'Map verwijderen'
        },
        tag: {
            changeIcon: 'Pictogram wijzigen',
            changeColor: 'Kleur wijzigen',
            changeBackground: 'Achtergrond wijzigen',
            showTag: 'Tag tonen',
            hideTag: 'Tag verbergen'
        },
        property: {
            addKey: 'Eigenschapssleutels configureren',
            renameKey: 'Eigenschap hernoemen',
            deleteKey: 'Eigenschap verwijderen'
        },
        navigation: {
            addSeparator: 'Scheidingslijn toevoegen',
            removeSeparator: 'Scheidingslijn verwijderen'
        },
        copy: {
            title: 'Kopiëren',
            name: 'naam',
            noteLink: 'notitielink',
            fileLink: 'bestandslink',
            noteLinkAsFootnote: 'notitielink als voetnoot',
            fileLinkAsFootnote: 'bestandslink als voetnoot',
            noteEmbed: 'notitie-insluiting',
            fileEmbed: 'bestandsinsluiting',
            obsidianUrl: 'Obsidian-URL',
            pathFromVaultFolder: 'pad vanaf kluismap',
            pathFromSystemRoot: 'pad vanaf systeemroot'
        },
        style: {
            title: 'Stijl',
            copy: 'Stijl kopiëren',
            paste: 'Stijl plakken',
            removeIcon: 'Pictogram verwijderen',
            removeColor: 'Kleur verwijderen',
            removeBackground: 'Achtergrond verwijderen',
            clear: 'Stijl wissen'
        }
    },

    // Folder appearance menu
    folderAppearance: {
        appearance: 'Uiterlijk',
        sortBy: 'Sorteren op',
        standardPreset: 'Standaard',
        compactPreset: 'Compact',
        defaultSuffix: '(standaard)',
        defaultLabel: 'Standaard',
        titleRows: {
            label: 'Titelrijen',
            option: (rows: number) => `${rows} titelrij${rows === 1 ? '' : 'en'}`
        },
        previewRows: {
            label: 'Voorbeeldrijen',
            none: 'Geen',
            option: (rows: number) => `${rows} voorbeeldrij${rows === 1 ? '' : 'en'}`
        },
        groupBy: 'Groeperen op',
        tags: 'Tags',
        properties: 'Eigenschappen',
        tasks: 'Taken',
        date: 'Datum',
        parentFolder: 'Bovenliggende map',
        textCount: {
            label: 'Teksttelling',
            options: {
                none: 'Geen',
                words: 'Woorden',
                characters: 'Tekens',
                both: 'Woorden en tekens'
            }
        },
        resetAppearance: 'Uiterlijk herstellen',
        openPluginSettings: 'Plugin-instellingen openen…'
    },

    // Modal dialogs
    modals: {
        bulkApply: {
            applyButton: 'Toepassen',
            applySortAndGroupTitle: (target: string) => `Sortering en groepering toepassen op ${target}?`,
            applyAppearanceTitle: (target: string) => `Uiterlijk toepassen op ${target}?`,
            resetAppearanceTitle: (target: string) => `Uiterlijk in ${target} herstellen?`,
            applyAppearanceMessage: (count: number, replacedCount: number) =>
                `Het uiterlijk verandert voor ${count} ${count === 1 ? 'item' : 'items'}. Bestaande aangepaste uiterlijkinstellingen vervangen: ${replacedCount}. Opgeslagen voorkeuren voor uiterlijk worden eenmaal gekopieerd; sortering en groepering blijven behouden. Toekomstige wijzigingen en nieuwe onderliggende items worden niet gekoppeld.`,
            resetAppearanceMessage: (count: number) =>
                `Het uiterlijk wordt hersteld voor ${count} ${count === 1 ? 'item' : 'items'}. Sortering en groepering blijven behouden. Dit is een eenmalige wijziging; toekomstige wijzigingen en nieuwe onderliggende items worden niet gekoppeld.`,
            affectedCountMessage: (count: number) => `Bestaande overschrijvingen die wijzigen: ${count}.`
        },
        manualSortConfirm: {
            propertySortTitle: 'Handmatig sorteren gebruiken?',
            propertySortMessage: (property: string, count: number) =>
                `Dit schakelt de huidige weergave over naar handmatig sorteren met "${property}". Bij het bewerken van de volgorde worden indien nodig numerieke indexwaarden naar die eigenschap geschreven in ${count} ${count === 1 ? 'notitie' : 'notities'}.`,
            propertySortConfirmButton: 'Handmatig sorteren gebruiken',
            removePropertyTitle: 'Sorteereigenschap verwijderen?',
            removePropertyMessage: (property: string, count: number) =>
                `Dit verwijdert "${property}" uit ${count} ${count === 1 ? 'notitie' : 'notities'} in de huidige lijst. Voor die notities wordt de handmatige sorteervolgorde gewist.`,
            removePropertyConfirmButton: 'Eigenschap verwijderen',
            compactTitle: 'Indexwaarden comprimeren?',
            compactMessage: (count: number) =>
                `Deze herordening heeft meer numerieke ruimte nodig. ${count} ${count === 1 ? 'notitie krijgt' : 'notities krijgen'} nieuwe indexwaarden.`,
            compactConfirmButton: 'Indexwaarden comprimeren'
        },
        manualSortGroupHeader: {
            title: 'Groepskop instellen',
            titleLabel: 'Titel',
            placeholder: 'Groepskop',
            icon: 'Pictogram',
            color: 'Kleur',
            wordCount: 'Aantal woorden tonen',
            wordCountTarget: 'Doelaantal woorden',
            wordCountTargetPlaceholder: '10,000',
            wordCountTargetDescription:
                'Wanneer dit veld leeg is, gebruikt het groepsdoel de doeleigenschap die is ingesteld in Instellingen > Bestandsweergave > Aantal woorden en tekens. Overschrijf dit door een doelwaarde voor deze groep in te stellen.',
            description: 'Pas de groepskop voor deze notitie aan. Laat de titel leeg om de kop te verwijderen.'
        },
        mergeNotes: {
            title: 'Notities samenvoegen',
            summary: 'Maak één notitie van {count} notities in {folder}.',
            frontmatterRule: 'Frontmatter van de eerste notitie blijft behouden. Frontmatter van de andere notities wordt verwijderd.',
            crossFolderWarning:
                'Bronnotities staan in verschillende mappen. Relatieve links en embeds werken mogelijk niet meer in de samengevoegde notitie.',
            outputName: 'Uitvoernaam',
            outputNameDesc: 'De samengevoegde notitie wordt gemaakt in de hierboven weergegeven map.',
            outputNamePlaceholder: 'Samengevoegde notities',
            separator: 'Scheiding',
            separatorDesc: 'Ingevoegd tussen notities.',
            separatorOptions: {
                none: 'Geen',
                blankLine: 'Lege regel',
                horizontalRule: 'Horizontale lijn',
                heading: 'Kop met notitietitel'
            },
            moveSourcesToTrash: 'Bronnotities naar prullenbak verplaatsen na samenvoegen',
            mergeButton: 'Samenvoegen'
        },
        navRainbowThemes: {
            title: "Regenboogthema's",
            builtInHeading: "Ingebouwde thema's",
            customHeading: "Aangepaste thema's",
            noCustomThemes: 'Dupliceer een ingebouwd thema of maak een nieuw thema.',
            newTheme: 'Nieuw thema',
            defaultName: 'Aangepast thema',
            copyName: (name: string) => `${name} (kopie)`,
            duplicate: 'Dupliceren',
            edit: 'Bewerken',
            deleteTitle: 'Regenboogthema verwijderen',
            deleteMessage: (name: string) => `"${name}" verwijderen? Secties die het gebruiken worden ingesteld op "Geen".`,
            builtInNames: {
                rainbow: 'Regenboog',
                'color-cycle': 'Kleurencyclus',
                pastel: 'Pastel',
                fire: 'Vuur',
                ice: 'IJs',
                ocean: 'Oceaan',
                forest: 'Bos',
                sunset: 'Zonsondergang',
                '70s': 'Jaren 70',
                '80s': 'Jaren 80'
            }
        },
        navRainbowThemeEditor: {
            newTitle: 'Nieuw regenboogthema',
            editTitle: 'Regenboogthema bewerken',
            name: 'Naam',
            transitionStyle: {
                name: 'Overgangsstijl',
                desc: 'Interpolatie tussen de kleuren.',
                options: {
                    hue: 'Tint',
                    rgb: 'RGB'
                }
            },
            consistentBrightness: {
                name: 'Consistente helderheid over kleurtonen',
                desc: 'Interpoleert de helderheid tussen de kleuren tijdens kleurtoonovergangen.'
            },
            separateDarkColors: {
                name: 'Aparte kleuren voor lichte en donkere modus',
                desc: 'Gebruik verschillende kleuren voor de lichte en donkere modus.'
            },
            colors: 'Kleuren',
            addColor: 'Kleur toevoegen',
            removeColor: 'Kleur verwijderen',
            reverseColors: 'Kleuren omkeren',
            colorStop: (index: number) => `Kleur ${index}`,
            position: 'Positie',
            preview: 'Voorbeeld',
            previewItem: (index: number) => `Map ${index}`
        },
        iconPicker: {
            searchPlaceholder: 'Pictogrammen zoeken...',
            recentlyUsedHeader: 'Recent gebruikt',
            emptyStateSearch: 'Begin met typen om pictogrammen te zoeken',
            emptyStateNoResults: 'Geen pictogrammen gevonden',
            showingResultsInfo: '50 van {count} resultaten weergegeven. Typ meer om te verfijnen.',
            emojiInstructions: 'Typ of plak een emoji om deze als pictogram te gebruiken',
            removeIcon: 'Pictogram verwijderen',
            removeFromRecents: 'Verwijderen uit recent',
            allTabLabel: 'Alle'
        },
        fileIconRuleEditor: {
            addRuleAria: 'Regel toevoegen'
        },
        interfaceIcons: {
            title: 'Interfacepictogrammen',
            fileItemsSection: 'Bestandsitems',
            items: {
                'nav-shortcuts': 'Snelkoppelingen',
                'nav-recent-files': 'Recente bestanden',
                'nav-expand-all': 'Alles uitklappen',
                'nav-collapse-all': 'Alles inklappen',
                'nav-calendar': 'Kalender',
                'nav-tree-expand': 'Boompijl: uitklappen',
                'nav-tree-collapse': 'Boompijl: inklappen',
                'nav-hidden-items': 'Verborgen items',
                'nav-root-reorder': 'Hoofdmappen herschikken',
                'nav-new-folder': 'Nieuwe map',
                'nav-show-single-pane': 'Enkel paneel tonen',
                'nav-show-dual-pane': 'Dubbel paneel tonen',
                'nav-profile-chevron': 'Profielmenu-pijl',
                'list-search': 'Zoeken',
                'list-reveal-file': 'Bestand tonen',
                'list-descendants': 'Notities uit submappen',
                'list-expand-all': 'Alle groepen uitklappen',
                'list-collapse-all': 'Alle groepen inklappen',
                'list-sort-ascending': 'Sorteervolgorde: oplopend',
                'list-sort-descending': 'Sorteervolgorde: aflopend',
                'list-sort-modified': 'Sorteren op bewerkingsdatum',
                'list-sort-created': 'Sorteren op aanmaakdatum',
                'list-sort-title': 'Sorteren op titel',
                'list-sort-filename': 'Sorteren op bestandsnaam',
                'list-sort-property': 'Sorteren op eigenschap',
                'list-appearance': 'Uiterlijk wijzigen',
                'list-new-note': 'Nieuwe notitie',
                'list-pinned': 'Vastgepinde notities',
                'nav-folder-open': 'Map open',
                'nav-folder-closed': 'Map gesloten',
                'nav-tags': 'Tags',
                'nav-tag': 'Tag',
                'nav-properties': 'Eigenschappen',
                'nav-property': 'Eigenschap',
                'nav-property-value': 'Waarde',
                'file-unfinished-task': 'Taken',
                'file-word-count': 'Aantal woorden',
                'file-character-count': 'Aantal tekens'
            }
        },
        colorPicker: {
            currentColor: 'Huidig',
            newColor: 'Nieuw',
            paletteDefault: 'Standaard',
            paletteCustom: 'Aangepast',
            copyColors: 'Kleur kopiëren',
            colorsCopied: 'Kleur gekopieerd naar klembord',
            pasteColors: 'Kleur plakken',
            pasteClipboardError: 'Kan klembord niet lezen',
            pasteInvalidFormat: 'Een hex kleurwaarde verwacht',
            colorsPasted: 'Kleur succesvol geplakt',
            resetUserColors: 'Aangepaste kleuren wissen',
            clearCustomColorsConfirm: 'Alle aangepaste kleuren verwijderen?',
            userColorSlot: 'Kleur {slot}',
            recentColors: 'Recente kleuren',
            clearRecentColors: 'Recente kleuren wissen',
            removeRecentColor: 'Kleur verwijderen',
            apply: 'Toepassen',
            pickerLabel: 'Kiezer',
            hexLabel: 'HEX',
            hexInputLabel: 'Hex-kleurwaarde',
            saturationValueArea: 'Verzadiging en helderheid',
            hueSlider: 'Tint',
            alphaSlider: 'Transparantie'
        },
        appearance: {
            tabIcon: 'Pictogram',
            tabColor: 'Kleur',
            tabBackground: 'Achtergrond',
            resetIcon: 'Pictogram verwijderen',
            resetColor: 'Kleur verwijderen',
            resetBackground: 'Achtergrond verwijderen',
            clear: 'Stijl wissen',
            apply: 'Toepassen'
        },
        selectVaultProfile: {
            title: 'Kluisprofiel selecteren',
            currentBadge: 'Actief',
            emptyState: 'Geen kluisprofielen beschikbaar.'
        },
        tagOperation: {
            renameTitle: 'Tag {tag} hernoemen',
            deleteTitle: 'Tag {tag} verwijderen',
            newTagPrompt: 'Nieuwe tagnaam',
            newTagPlaceholder: 'Voer nieuwe tagnaam in',
            renameWarning: 'Het hernoemen van tag {oldTag} wijzigt {count} {files}.',
            deleteWarning: 'Het verwijderen van tag {tag} wijzigt {count} {files}.',
            modificationWarning: 'Dit werkt de wijzigingsdatums van bestanden bij.',
            affectedFiles: 'Betreffende bestanden:',
            andMore: '...en {count} meer',
            confirmRename: 'Tag hernoemen',
            renameUnchanged: '{tag} niet gewijzigd',
            renameNoChanges: '{oldTag} → {newTag} ({countLabel})',
            renameBatchNotFinalized:
                'Hernoemd {renamed}/{total}. Niet bijgewerkt: {notUpdated}. Metadata en snelkoppelingen zijn niet bijgewerkt.',
            invalidTagName: 'Voer een geldige tagnaam in.',
            descendantRenameError: 'Een tag kan niet in zichzelf of een afstammeling worden verplaatst.',
            confirmDelete: 'Tag verwijderen',
            deleteBatchNotFinalized:
                'Verwijderd uit {removed}/{total}. Niet bijgewerkt: {notUpdated}. Metadata en snelkoppelingen zijn niet bijgewerkt.',
            checkConsoleForDetails: 'Controleer de console voor details.',
            file: 'bestand',
            files: 'bestanden',
            inlineParsingWarning: {
                title: 'Inline-tagcompatibiliteit',
                message: '{tag} bevat tekens die Obsidian niet kan verwerken in inline-tags. Frontmatter-tags worden niet beïnvloed.',
                confirm: 'Toch gebruiken'
            }
        },
        propertyOperation: {
            renameTitle: 'Eigenschap {property} hernoemen',
            deleteTitle: 'Eigenschap {property} verwijderen',
            newKeyPrompt: 'Nieuwe eigenschapsnaam',
            newKeyPlaceholder: 'Voer de nieuwe eigenschapsnaam in',
            renameWarning: 'Het hernoemen van eigenschap {property} wijzigt {count} {files}.',
            renameConflictWarning:
                'Eigenschap {newKey} bestaat al in {count} {files}. Het hernoemen van {oldKey} vervangt bestaande {newKey}-waarden.',
            deleteWarning: 'Het verwijderen van eigenschap {property} wijzigt {count} {files}.',
            confirmRename: 'Eigenschap hernoemen',
            confirmDelete: 'Eigenschap verwijderen',
            renameNoChanges: '{oldKey} → {newKey} (geen wijzigingen)',
            renameSettingsUpdateFailed: 'Eigenschap {oldKey} → {newKey} hernoemd. Instellingen konden niet worden bijgewerkt.',
            deleteSingleSuccess: 'Eigenschap {property} verwijderd uit 1 notitie',
            deleteMultipleSuccess: 'Eigenschap {property} verwijderd uit {count} notities',
            deleteSettingsUpdateFailed: 'Eigenschap {property} verwijderd. Instellingen konden niet worden bijgewerkt.',
            invalidKeyName: 'Voer een geldige eigenschapsnaam in.'
        },
        fileSystem: {
            newFolderTitle: 'Nieuwe map',
            renameFolderTitle: 'Map hernoemen',
            renameFileTitle: 'Bestand hernoemen',
            deleteFolderTitle: "'{name}' verwijderen?",
            deleteFileTitle: "'{name}' verwijderen?",
            deleteFileAttachmentsTitle: 'Bestandsbijlagen verwijderen?',
            moveFileConflictTitle: 'Verplaatsingsconflict',
            folderNamePrompt: 'Voer mapnaam in:',
            hideInOtherVaultProfiles: 'Verbergen in andere kluisprofielen',
            renamePrompt: 'Voer nieuwe naam in:',
            renameVaultTitle: 'Weergavenaam kluis wijzigen',
            renameVaultPrompt: 'Voer aangepaste weergavenaam in (laat leeg voor standaard):',
            deleteFolderConfirm: 'Weet je zeker dat je deze map en alle inhoud wilt verwijderen?',
            deleteFileConfirm: 'Weet je zeker dat je dit bestand wilt verwijderen?',
            deleteFileAttachmentsDescriptionSingle: 'Deze bijlage wordt niet meer gebruikt in notities. Wil je deze verwijderen?',
            deleteFileAttachmentsDescriptionMultiple: 'Deze bijlagen worden niet meer gebruikt in notities. Wil je ze verwijderen?',
            deleteFileAttachmentsViewFileTreeAriaLabel: 'Bestandsboom',
            deleteFileAttachmentsViewGalleryAriaLabel: 'Galerij',
            moveFileConflictDescriptionSingle: 'Een bestandsconflict is gevonden in "{folder}".',
            moveFileConflictDescriptionMultiple: '{count} bestandsconflicten zijn gevonden in "{folder}".',
            moveFileConflictAffectedFiles: 'Betrokken bestanden',
            moveFileConflictItem: '"{name}" -> "{suggested}"{renameOnly}',
            moveFileConflictRenameOnly: '(alleen hernoemen)',
            moveFileConflictRename: 'Hernoemen',
            moveFileConflictOverwrite: 'Overschrijven',
            removeAllTagsTitle: 'Alle tags verwijderen',
            removeAllTagsFromNote: 'Weet je zeker dat je alle tags van deze notitie wilt verwijderen?',
            removeAllTagsFromNotes: 'Weet je zeker dat je alle tags van {count} notities wilt verwijderen?'
        },
        folderNoteType: {
            title: 'Selecteer type mapnotitie',
            folderLabel: 'Map: {name}'
        },
        folderSuggest: {
            placeholder: (name: string) => `Verplaats ${name} naar map...`,
            multipleFilesLabel: (count: number) => `${count} bestanden`,
            navigatePlaceholder: 'Navigeren naar map...',
            instructions: {
                navigate: 'om te navigeren',
                move: 'om te verplaatsen',
                select: 'om te selecteren',
                dismiss: 'om te sluiten'
            }
        },
        homepage: {
            placeholder: 'Bestanden zoeken...',
            instructions: {
                navigate: 'om te navigeren',
                select: 'om startpagina in te stellen',
                dismiss: 'om te sluiten'
            }
        },
        templateCommand: {
            titleAdd: 'Opdracht toevoegen',
            titleEdit: 'Opdracht bewerken',
            name: 'Opdrachtnaam',
            namePlaceholder: 'Nieuwe vergadernotitie',
            template: 'Sjabloon',
            templateDesc: 'Optioneel. Zonder sjabloon geldt het mapsjabloon van de doelmap, als dat is ingesteld.',
            templatePlaceholder: 'Sjablonen/Vergadering.md',
            fileNameFormat: 'Bestandsnaamformaat',
            fileNameFormatDesc:
                'Tokens zoals {{date:YYYYMMDD}} en {{prompt:Titel}} worden vervangen wanneer de opdracht wordt uitgevoerd. Elke prompt vraagt om een waarde, en hetzelfde label in het sjabloon krijgt dezelfde waarde. {{number}} is één hoger dan het hoogste nummer dat notities in de map met hetzelfde naampatroon gebruiken, en {{number:00}} vult het aan met nullen. Het sjabloon kan {{number}} ook gebruiken, en {{title}} voegt de gegenereerde bestandsnaam in.',
            fileNameFormatPlaceholder: '{{date:YYYYMMDD}} {{prompt:Titel}}',
            location: 'Locatie',
            folder: 'Map',
            folderPlaceholder: 'Vergaderingen',
            icon: 'Pictogram',
            placement: 'Knop',
            placementNone: 'Geen',
            placementRibbon: 'Lint',
            placementTabBar: 'Tabbladbalk'
        },
        templateFile: {
            placeholder: 'Sjablonen zoeken...',
            instructions: {
                navigate: 'om te navigeren',
                select: 'om sjabloon te selecteren',
                dismiss: 'om te sluiten'
            }
        },
        navigationBanner: {
            placeholder: 'Afbeeldingen zoeken...',
            svgMissingDimensions: 'Het geselecteerde SVG-bestand definieert geen breedte, hoogte of viewBox.',
            instructions: {
                navigate: 'om te navigeren',
                select: 'om banner in te stellen',
                dismiss: 'om te sluiten'
            }
        },
        tagSuggest: {
            navigatePlaceholder: 'Navigeren naar tag...',
            addPlaceholder: 'Zoeken naar tag om toe te voegen...',
            removePlaceholder: 'Selecteer tag om te verwijderen...',
            createNewTag: 'Nieuwe tag maken: #{tag}',
            instructions: {
                navigate: 'om te navigeren',
                select: 'om te selecteren',
                dismiss: 'om te sluiten',
                add: 'om tag toe te voegen',
                remove: 'om tag te verwijderen'
            }
        },
        propertySuggest: {
            placeholder: 'Eigenschap selecteren...',
            navigatePlaceholder: 'Navigeer naar eigenschap...',
            instructions: {
                navigate: 'om te navigeren',
                select: 'om eigenschap toe te voegen',
                dismiss: 'om te sluiten'
            }
        },
        propertyKeyVisibility: {
            title: 'Zichtbaarheid van eigenschapssleutels',
            description:
                'Bepaal waar eigenschapswaarden worden weergegeven. De kolommen komen overeen met het navigatiepaneel, het lijstpaneel en het contextmenu van bestanden. Gebruik de onderste rij om alle rijen in een kolom om te schakelen.',
            searchPlaceholder: 'Eigenschapssleutels zoeken...',
            propertyColumnLabel: 'Eigenschap',
            showInNavigation: 'Tonen in navigatie',
            showInList: 'Tonen in lijst',
            showInFileMenu: 'Tonen in bestandsmenu',
            toggleAllInNavigation: 'Alles in navigatie omschakelen',
            toggleAllInList: 'Alles in lijst omschakelen',
            toggleAllInFileMenu: 'Alles in bestandsmenu omschakelen',
            applyButton: 'Toepassen',
            emptyState: 'Geen eigenschapssleutels gevonden.'
        },
        welcome: {
            title: 'Welkom bij {pluginName}',
            introText:
                'Hallo en van harte welkom bij Notebook Navigator, een betere bestandsbrowser en kalender voor Obsidian. Voordat je begint, raad ik je echt aan om ten minste de eerste drie hoofdstukken van de video hieronder, Mastering Notebook Navigator, te bekijken. Daarin maak je kennis met de werking van de twee panelen en kun je snel aan de slag.',
            continueText:
                'Als je daarna nog tien minuten hebt, kijk dan verder naar de hoofdstukken over de eerste configuratie en de dagelijkse routine. Daarmee weet je alles wat je nodig hebt om te beginnen en kun je later terugkomen voor meer details. Bovenaan de instellingen van Notebook Navigator vind je een link naar de video.',
            thanksText: 'Veel plezier met Notebook Navigator!',
            videoAlt: 'Notebook Navigator 3 beheersen',
            openVideoButton: 'Video afspelen',
            closeButton: 'Misschien later'
        }
    },

    // File system operations
    fileSystem: {
        errors: {
            createFolder: 'Kan map niet maken: {error}',
            createFile: 'Kan bestand niet maken: {error}',
            renameFolder: 'Kan map niet hernoemen: {error}',
            renameFolderNoteConflict: 'Kan niet hernoemen: "{name}" bestaat al in deze map',
            renameFile: 'Kan bestand niet hernoemen: {error}',
            deleteFolder: 'Kan map niet verwijderen: {error}',
            deleteFile: 'Kan bestand niet verwijderen: {error}',
            deleteAttachments: 'Kan bijlagen niet verwijderen: {error}',
            mergeNotes: 'Kan notities niet samenvoegen: {error}',
            mergeNotesOpenOutput:
                'Samengevoegde notitie gemaakt als {name}, maar deze kon niet worden geopend: {error}. Bronnotities zijn niet gewijzigd.',
            mergeNotesOpenSkipped: 'Een ander verzoek om een bestand te openen kreeg voorrang.',
            mergeNotesTrashSources: 'Samengevoegde notitie gemaakt. Kan {count} bronnotities niet naar prullenbak verplaatsen.',
            duplicateNote: 'Kan notitie niet dupliceren: {error}',
            duplicateFolder: 'Kan map niet dupliceren: {error}',
            openVersionHistory: 'Kan versiegeschiedenis niet openen: {error}',
            versionHistoryNotFound: 'Opdracht voor versiegeschiedenis niet gevonden. Zorg dat Obsidian Sync is ingeschakeld.',
            revealInExplorer: 'Kan bestand niet tonen in systeemverkenner: {error}',
            openInDefaultApp: 'Kan niet openen in standaardapp: {error}',
            openInDefaultAppNotAvailable: 'Openen in standaardapp is niet beschikbaar op dit platform',
            folderNoteAlreadyExists: 'Mapnotitie bestaat al',
            folderAlreadyExists: 'Map "{name}" bestaat al',
            folderNotesDisabled: 'Schakel mapnotities in via instellingen om bestanden te converteren',
            folderNoteAlreadyLinked: 'Dit bestand fungeert al als mapnotitie',
            folderNoteNotFound: 'Geen mapnotitie in de geselecteerde map',
            folderNoteUnsupportedExtension: 'Niet-ondersteunde bestandsextensie: {extension}',
            folderNoteMoveFailed: 'Kan bestand niet verplaatsen tijdens conversie: {error}',
            folderNoteRenameConflict: 'Een bestand met de naam "{name}" bestaat al in de map',
            folderNoteConversionFailed: 'Kan bestand niet converteren naar mapnotitie',
            folderNoteConversionFailedWithReason: 'Kan bestand niet converteren naar mapnotitie: {error}',
            folderNoteOpenFailed: 'Bestand geconverteerd maar kan mapnotitie niet openen: {error}',
            failedToDeleteFile: 'Kan {name} niet verwijderen: {error}',
            failedToDeleteMultipleFiles: 'Kan {count} bestanden niet verwijderen',
            versionHistoryNotAvailable: 'Versiegeschiedenis niet beschikbaar',
            drawingAlreadyExists: 'Een tekening met deze naam bestaat al',
            failedToCreateDrawing: 'Kan tekening niet maken',
            noFolderSelected: 'Geen map geselecteerd in Notebook Navigator',
            noFileSelected: 'Geen bestand geselecteerd'
        },
        warnings: {
            linkBreakingNameCharacters: 'Deze naam bevat tekens die Obsidian-links verbreken: #, |, ^, %%, [[, ]].',
            forbiddenNameCharactersAllPlatforms: 'Namen mogen niet met een punt beginnen of : of / bevatten.',
            forbiddenNameCharactersWindows: 'Door Windows gereserveerde tekens zijn niet toegestaan: <, >, ", \\, |, ?, *.'
        },
        notices: {
            folderExcludedFromDescendants: 'Verborgen in lijsten van bovenliggende mappen: {name}',
            folderIncludedInDescendants: 'Weergegeven in lijsten van bovenliggende mappen: {name}',
            mergeNotes: '{count} notities samengevoegd in {name}'
        },
        notifications: {
            deletedMultipleFiles: '{count} bestanden verwijderd',
            movedMultipleFiles: '{count} bestanden verplaatst naar {folder}',
            folderNoteConversionSuccess: 'Bestand geconverteerd naar mapnotitie in "{name}"',
            folderMoved: 'Map "{name}" verplaatst',
            deepLinkCopied: 'Obsidian-URL gekopieerd naar klembord',
            nameCopied: 'Naam gekopieerd naar klembord',
            pathCopied: 'Pad gekopieerd naar klembord',
            relativePathCopied: 'Relatief pad gekopieerd naar klembord',
            linkCopied: 'Link gekopieerd naar klembord',
            footnoteLinkCopied: 'Voetnootlink gekopieerd naar klembord',
            embedLinkCopied: 'Insluitlink gekopieerd naar klembord',
            tagAddedToNote: 'Tag toegevoegd aan 1 notitie',
            tagAddedToNotes: 'Tag toegevoegd aan {count} notities',
            tagRemovedFromNote: 'Tag verwijderd van 1 notitie',
            tagRemovedFromNotes: 'Tag verwijderd van {count} notities',
            tagsClearedFromNote: 'Alle tags verwijderd van 1 notitie',
            tagsClearedFromNotes: 'Alle tags verwijderd van {count} notities',
            noTagsToRemove: 'Geen tags om te verwijderen',
            noFilesSelected: 'Geen bestanden geselecteerd',
            mergeNotesRequireMultipleMarkdown: 'Selecteer ten minste twee Markdown-notities om samen te voegen',
            tagOperationsNotAvailable: 'Tagbewerkingen niet beschikbaar',
            propertyOperationsNotAvailable: 'Eigenschapsbewerkingen niet beschikbaar',
            tagsRequireMarkdown: 'Tags worden alleen ondersteund op Markdown-notities',
            propertiesRequireMarkdown: 'Eigenschappen worden alleen ondersteund in Markdown-notities',
            propertySetOnNote: 'Eigenschap bijgewerkt op 1 notitie',
            propertySetOnNotes: 'Eigenschap bijgewerkt op {count} notities',
            manualSortPropertyRemovedFromNote: 'Sorteereigenschap verwijderd uit 1 notitie',
            manualSortPropertyRemovedFromNotes: 'Sorteereigenschap verwijderd uit {count} notities',
            iconPackDownloaded: '{provider} gedownload',
            iconPackUpdated: '{provider} bijgewerkt ({version})',
            iconPackRemoved: '{provider} verwijderd',
            iconPackLoadFailed: 'Kan {provider} niet laden',
            hiddenFileReveal: 'Bestand is verborgen. Schakel "Verborgen items tonen" in om het weer te geven'
        },
        confirmations: {
            deleteMultipleFiles: 'Weet je zeker dat je {count} bestanden wilt verwijderen?',
            deleteConfirmation: 'Deze actie kan niet ongedaan worden gemaakt.'
        },
        defaultNames: {
            untitled: 'Naamloos'
        }
    },

    // Drag and drop operations
    dragDrop: {
        errors: {
            cannotMoveIntoSelf: 'Kan een map niet in zichzelf of een submap verplaatsen.',
            itemAlreadyExists: 'Een item met de naam "{name}" bestaat al op deze locatie.',
            failedToMove: 'Verplaatsen mislukt: {error}',
            failedToCopy: 'Kopiëren van "{name}" mislukt: {error}',
            failedToAddTag: 'Kan tag "{tag}" niet toevoegen',
            failedToSetProperty: 'Kan eigenschap niet bijwerken: {error}',
            failedToClearTags: 'Kan tags niet wissen',
            failedToMoveFolder: 'Kan map "{name}" niet verplaatsen',
            failedToImportFiles: 'Importeren mislukt: {names}'
        },
        notifications: {
            filesAlreadyExist: '{count} bestanden bestaan al op de bestemming',
            filesAlreadyHaveTag: '{count} bestanden hebben deze tag of een specifiekere al',
            filesAlreadyHaveProperty: '{count} bestanden hebben deze eigenschap al',
            noTagsToClear: 'Geen tags om te wissen',
            fileImported: '1 bestand geïmporteerd',
            filesImported: '{count} bestanden geïmporteerd',
            fileCopied: '1 bestand gekopieerd',
            filesCopied: '{count} bestanden gekopieerd'
        }
    },

    // Date grouping
    dateGroups: {
        future: 'Toekomst',
        today: 'Vandaag',
        yesterday: 'Gisteren',
        previous7Days: 'Afgelopen 7 dagen',
        previous30Days: 'Afgelopen 30 dagen'
    },

    // Plugin commands
    commands: {
        open: 'Openen',
        toggleLeftSidebar: 'Linkerzijbalk in-/uitschakelen',
        openHomepage: 'Startpagina openen',
        openDailyNote: 'Dagelijkse notitie openen',
        openWeeklyNote: 'Wekelijkse notitie openen',
        openMonthlyNote: 'Maandelijkse notitie openen',
        openQuarterlyNote: 'Kwartaalnotitie openen',
        openYearlyNote: 'Jaarlijkse notitie openen',
        openNextPeriodicNote: 'Volgende periodieke notitie openen',
        openPreviousPeriodicNote: 'Vorige periodieke notitie openen',
        openParentPeriodicNote: 'Bovenliggende periodieke notitie openen',
        revealFile: 'Bestand tonen',
        search: 'Zoeken',
        searchVaultRoot: 'Hele kluis doorzoeken',
        toggleDualPane: 'Dubbel paneel in-/uitschakelen',
        toggleDualPaneOrientation: 'Oriëntatie van dubbel paneel wisselen', // Command palette: Toggles dual-pane orientation between horizontal and vertical (English: Toggle dual pane orientation)
        toggleCalendar: 'Kalender in-/uitschakelen',
        selectVaultProfile: 'Kluisprofiel selecteren',
        selectVaultProfile1: 'Kluisprofiel 1 selecteren',
        selectVaultProfile2: 'Kluisprofiel 2 selecteren',
        selectVaultProfile3: 'Kluisprofiel 3 selecteren',
        deleteFile: 'Bestanden verwijderen',
        createNewNote: 'Nieuwe notitie maken',
        createNewNoteFromTemplate: 'Nieuwe notitie maken uit sjabloon',
        moveFiles: 'Bestanden verplaatsen',
        mergeNotes: 'Notities samenvoegen', // Command palette: Creates one note from selected Markdown notes (English: Merge notes)
        selectNextFile: 'Volgend bestand selecteren',
        selectPreviousFile: 'Vorig bestand selecteren',
        navigateBack: 'Terug navigeren',
        navigateForward: 'Vooruit navigeren',
        convertToFolderNote: 'Converteren naar mapnotitie',
        setAsFolderNote: 'Als mapnotitie instellen',
        detachFolderNote: 'Mapnotitie loskoppelen',
        pinAllFolderNotes: 'Alle mapnotities vastpinnen',
        navigateToFolder: 'Navigeren naar map',
        navigateToTag: 'Navigeren naar tag',
        navigateToProperty: 'Navigeer naar eigenschap',
        addShortcut: 'Toevoegen aan snelkoppelingen',
        openShortcut: 'Snelkoppeling {number} openen',
        toggleDescendants: 'Afstammelingen in-/uitschakelen',
        toggleHidden: 'Verborgen mappen, tags en notities in-/uitschakelen',
        toggleTagSort: 'Sorteervolgorde van tags in-/uitschakelen',
        toggleTagsBySelection: 'Tags op selectie in-/uitschakelen',
        togglePropertiesBySelection: 'Eigenschappen op selectie in-/uitschakelen',
        toggleCompactMode: 'Compacte modus in-/uitschakelen', // Command palette: Toggles list mode between standard and compact (English: Toggle compact mode)
        togglePinnedSection: 'Vastgepinde sectie in-/uitschakelen',
        collapseExpand: 'Alle navigatie-items in-/uitklappen',
        collapseExpandListGroups: 'Alle lijstgroepen in-/uitklappen',
        collapseExpandSelectedItem: 'Geselecteerd item in-/uitklappen',
        addTag: 'Tag toevoegen aan geselecteerde bestanden',
        setProperty: 'Eigenschap instellen op geselecteerde bestanden', // Command palette: Opens a fuzzy dialog to set a property on selected files (English: Set property on selected files)
        removeTag: 'Tag verwijderen van geselecteerde bestanden',
        removeAllTags: 'Alle tags verwijderen van geselecteerde bestanden',
        openAllFiles: 'Alle bestanden openen',
        rebuildCache: 'Cache opnieuw opbouwen',
        restoreDefaultSettings: 'Standaardinstellingen herstellen' // Command palette: Replaces the settings file with defaults after startup was aborted (English: Restore default settings)
    },

    // Plugin UI
    plugin: {
        viewName: 'Notebook Navigator',
        calendarViewName: 'Kalender',
        folderNoteSidebarViewName: 'Mapnotitie',
        ribbonTooltip: 'Notebook Navigator',
        revealInNavigator: 'Tonen in Notebook Navigator',
        settingsUnavailableNotice:
            'Notebook Navigator kon de instellingen niet lezen en is niet gestart. Als je kluis wordt gesynchroniseerd, herstart Obsidian nadat de synchronisatie is voltooid. Om opnieuw te beginnen met standaardinstellingen, voer je de opdracht "Standaardinstellingen herstellen" uit.', // Notice shown when startup is aborted because the settings file is missing or cannot be read (English: Notebook Navigator could not read its settings and did not start. If your vault is syncing, restart Obsidian after the sync completes. To start over with default settings, run the command "Restore default settings".)
        settingsMissingConfirm: {
            title: 'Starten met standaardinstellingen?', // Title of the dialog shown when the plugin is enabled while its settings file is missing (English: Start with default settings?)
            messageRecentInstall:
                'Notebook Navigator is zojuist geïnstalleerd en heeft geen instellingenbestand. Als dit een nieuwe installatie of een herinstallatie is, ga dan verder met de standaardinstellingen. Als je instellingen van een synchronisatiedienst komen, annuleer dan, wacht tot de synchronisatie is voltooid en herstart Obsidian.', // Dialog message when the plugin folder was written recently (English: Notebook Navigator was just installed and has no settings file. If this is a new install or a reinstall, continue with default settings. If your settings come from a sync service, cancel, wait for the sync to complete, and restart Obsidian.)
            messageExistingInstall:
                'Notebook Navigator staat al een tijd op dit apparaat, maar het instellingenbestand ontbreekt. Als je kluis nog wordt gesynchroniseerd, annuleer dan, wacht tot de synchronisatie is voltooid en herstart Obsidian om je bestaande instellingen te behouden. Ga alleen verder om opnieuw te beginnen met de standaardinstellingen.', // Dialog message when the plugin folder has existed for a while (English: Notebook Navigator has been installed on this device for a while, but its settings file is missing. If your vault is still syncing, cancel, wait for the sync to complete, and restart Obsidian to keep your existing settings. Continue only to start over with default settings.)
            confirmButton: 'Standaardinstellingen gebruiken' // Confirm button label in the missing-settings dialog (English: Use default settings)
        },
        settingsRecovery: {
            confirmTitle: 'Standaardinstellingen herstellen', // Title of the confirmation dialog for the settings recovery command (English: Restore default settings)
            confirmMessage:
                'Dit vervangt het instellingenbestand van Notebook Navigator door standaardinstellingen. Als je kluis nog wordt gesynchroniseerd, kunnen de herstelde standaardwaarden de instellingen op je andere apparaten overschrijven. Een leesbaar instellingenbestand wordt eerst gekopieerd naar een back-up met tijdstempel in de pluginmap.', // Body of the confirmation dialog for the settings recovery command
            confirmButton: 'Standaardwaarden herstellen', // Confirm button label in the settings recovery dialog (English: Restore defaults)
            failedNotice: 'Instellingenherstel kon niet worden voltooid. Lokale voorkeuren zijn behouden.', // Notice shown when settings recovery cannot be completed (English: Could not complete settings recovery. Local preferences were kept.)
            completedNotice: 'Standaardinstellingen hersteld. Herstart Obsidian om te voltooien.' // Notice shown after the settings file was replaced with defaults (English: Default settings restored. Restart Obsidian to finish.)
        }
    },

    // Tooltips
    tooltips: {
        lastModifiedAt: 'Laatst gewijzigd op',
        createdAt: 'Gemaakt op',
        file: 'bestand',
        files: 'bestanden',
        folder: 'map',
        folders: 'mappen',
        wordCount: 'Aantal woorden',
        unfinishedTasks: 'Onvoltooide taken'
    },

    fileCounts: {
        words: '{count} woorden',
        characters: '{count} tekens',
        separator: ' · '
    },

    // Settings
    settings: {
        changeDefaultSettings: 'Standaardinstellingen wijzigen',
        metadataReport: {
            exportSuccess: 'Metadatarapport met fouten geëxporteerd naar: {filename}',
            exportFailed: 'Kan metadatarapport niet exporteren'
        },
        index: {
            groups: {
                about: 'Over'
            }
        },
        pageGroups: {
            configuration: 'Configuratie',
            navigationPane: 'Navigatiepaneel',
            listPane: 'Lijstpaneel',
            calendarAndTools: 'Kalender en hulpmiddelen'
        },
        pages: {
            displayFilters: {
                label: 'Weergavefilters',
                description: 'Verborgen mappen, tags, bestanden, bestandstags en eigenschapsregels.'
            },
            appearanceAndBehavior: {
                label: 'Uiterlijk & gedrag',
                description: 'Gedrag, toetsenbordnavigatie, muisknoppen, dubbel paneel, uiterlijk en opmaak.',
                groups: {
                    startup: 'Opstarten',
                    keyboardNavigation: 'Toetsenbordnavigatie',
                    multiSelection: 'Meervoudige selectie',
                    mouseButtons: 'Muisknoppen',
                    dualPane: 'Dubbel paneel',
                    desktopAppearance: 'Desktop-uiterlijk',
                    mobileAppearance: 'Mobiel uiterlijk',
                    appearance: 'Uiterlijk',
                    icons: 'Pictogrammen',
                    formatting: 'Opmaak'
                }
            },
            navigationPane: {
                label: 'Navigatiepaneel',
                description: 'Indeling, uiterlijk, aantal bestanden, inklapgedrag en regenboogkleuren.',
                groups: {
                    appearance: 'Uiterlijk',
                    banner: 'Banner',
                    collapseItems: 'Items inklappen',
                    dragAndDrop: 'Slepen en neerzetten',
                    fileCounts: 'Bestandstellingen',
                    rainbowColors: 'Regenboogkleuren'
                }
            },
            shortcutsAndRecentFiles: {
                label: 'Snelkoppelingen & recente bestanden',
                description: 'Zichtbaarheid van snelkoppelingen, badges, recente bestanden en vastgepinde items.',
                groups: {
                    shortcuts: 'Snelkoppelingen',
                    recentFiles: 'Recente bestanden'
                }
            },
            foldersAndFolderNotes: {
                label: 'Mappen & mapnotities',
                description: 'Mapweergave, mapnotities, mapnotitiesjablonen en mapnotitiegedrag.',
                groups: {
                    folders: 'Mappen',
                    folderNotes: 'Mapnotities',
                    folderNoteFiles: 'Mapnotitiebestanden'
                }
            },
            tagsAndProperties: {
                label: 'Tags & eigenschappen',
                description: 'Tag- en eigenschapssecties, pictogrammen, sortering, bereik en overerving.',
                groups: {
                    tags: 'Tags',
                    properties: 'Eigenschappen'
                }
            },
            listPane: {
                label: 'Lijstpaneel',
                description: 'Sortering, groepering, lijstmodi, vastgepinde notities en tekeningvoorbeelden.',
                groups: {
                    appearance: 'Uiterlijk',
                    sortAndGroup: 'Sorteren & groeperen',
                    groupHeaders: 'Groepskoppen',
                    manualSort: 'Handmatig sorteren',
                    pinnedNotes: 'Vastgepinde notities',
                    behavior: 'Gedrag',
                    drawingPreviews: 'Tekeningvoorbeelden'
                }
            },
            fileOperations: {
                label: 'Bestandsbewerkingen & sjablonen',
                description:
                    'Sjablonen, opdrachten voor nieuwe notities, verwijderbevestigingen, bijlagen en gedrag bij conflicten bij het verplaatsen van bestanden.',
                groups: {
                    templates: 'Sjablonen',
                    templateCommands: 'Opdrachten voor nieuwe notities'
                }
            },
            frontmatterFields: {
                label: 'Frontmatter-velden',
                description: 'Frontmatter-velden voor weergavenamen, tijdstempels, pictogrammen en kleuren.'
            },
            fileDisplay: {
                label: 'Bestandsweergave',
                description:
                    'Titels, voorbeeldtekst, uitgelichte afbeeldingen, tags, eigenschappen, datums, aantal woorden en aantal tekens.',
                groups: {
                    icon: 'Pictogram',
                    title: 'Titel',
                    previewText: 'Voorbeeldtekst',
                    featureImage: 'Uitgelichte afbeelding',
                    tags: 'Tags',
                    properties: 'Eigenschappen',
                    tasks: 'Taken',
                    date: 'Datum',
                    parentFolder: 'Bovenliggende map',
                    wordAndCharacterCount: 'Aantal woorden en tekens'
                }
            },
            calendar: {
                label: 'Kalender',
                description: 'Kalenderweergave, datumnotities, sjablonen, taalinstellingen en zijbalkplaatsing.',
                groups: {
                    appearance: 'Uiterlijk',
                    leftSidebar: 'Linkerzijbalk',
                    calendarIntegration: 'Kalenderintegratie',
                    rightSidebar: 'Rechterzijbalk'
                }
            },
            iconPacks: {
                label: 'Pictogrampakketten',
                description: 'Interfacepictogrammen, bestandspictogrammen en beheer van pictogrampakketten.'
            },
            advanced: {
                label: 'Geavanceerd',
                description: 'Diagnostiek, opschonen van metadata, import/export en herstellen.',
                groups: {
                    maintenance: 'Onderhoud',
                    resetSettings: 'Instellingen resetten',
                    thirdPartyLicenses: 'Licenties van derden'
                }
            }
        },
        syncMode: {
            notSynced: '(niet gesynchroniseerd)',
            enableSync: 'Synchronisatie inschakelen',
            disableSync: 'Synchronisatie uitschakelen'
        },
        items: {
            listPaneTitle: {
                name: 'Titel lijstpaneel',
                desc: 'Kies waar de titel van het lijstpaneel wordt weergegeven.',
                options: {
                    header: 'Tonen in koptekst',
                    listPane: 'Tonen in lijstpaneel',
                    hidden: 'Niet tonen'
                }
            },
            colorListPaneTitle: {
                name: 'Titel lijstpaneel kleuren',
                desc: 'Past de kleur van de geselecteerde map, tag of eigenschap toe op de titel van het lijstpaneel.'
            },
            defaultSortOrder: {
                name: 'Standaard sorteervolgorde',
                desc: 'Kies de standaard sorteervolgorde voor notities. Eigenschappen uit Sorteereigenschappen verschijnen als extra sorteeropties.',
                directions: {
                    asc: 'Oplopend',
                    desc: 'Aflopend'
                },
                dateDirections: {
                    newestOnTop: 'Nieuwste bovenaan',
                    oldestOnTop: 'Oudste bovenaan'
                },
                textDirections: {
                    aOnTop: 'A bovenaan',
                    zOnTop: 'Z bovenaan'
                },
                fields: {
                    dateEdited: 'Bewerkingsdatum',
                    dateCreated: 'Aanmaakdatum',
                    title: 'Titel',
                    fileName: 'Bestandsnaam',
                    property: 'Eigenschap'
                }
            },
            defaultSortDirection: {
                name: 'Sorteerrichting'
            },
            defaultGroupingDirection: {
                name: 'Groeperingsrichting',
                options: {
                    follow: 'Sorteervolgorde volgen'
                }
            },
            sortingProperties: {
                name: 'Sorteereigenschappen',
                desc: 'Kommagescheiden frontmatter-eigenschappen. Elke eigenschap verschijnt als sorteeroptie in de instelling Standaard sorteervolgorde en in het sorteermenu van het lijstpaneel. Deze eigenschappen worden niet gewijzigd.',
                placeholder: 'published, author',
                defaultsResetNotices: {
                    sort: 'De standaard sorteervolgorde is teruggezet omdat de eigenschap niet meer beschikbaar is.',
                    grouping: 'De standaard groepering is teruggezet omdat de eigenschap niet meer beschikbaar is.',
                    both: 'De standaard sorteervolgorde en standaard groepering zijn teruggezet omdat hun eigenschappen niet meer beschikbaar zijn.'
                }
            },
            propertySecondarySort: {
                name: 'Secundaire sortering',
                desc: 'Gebruikt bij Eigenschap-sortering wanneer notities dezelfde eigenschapswaarde of geen eigenschapswaarde hebben.',
                options: {
                    title: 'Titel',
                    fileName: 'Bestandsnaam',
                    dateCreated: 'Aanmaakdatum',
                    dateEdited: 'Bewerkingsdatum'
                }
            },
            propertySortInstructions: {
                intro: 'Zo werken sorteren en groeperen op een eigenschap:',
                items: [
                    '**Sorteren:** Als je een eigenschap zoals Prioriteit kiest, worden notities gesorteerd op hun Prioriteitswaarde.',
                    '**Groeperen:** Als je een eigenschap zoals Status kiest, wordt voor elke Statuswaarde een kop gemaakt. Notities met dezelfde Status verschijnen onder dezelfde kop.',
                    '**Meerdere waarden:** Als een eigenschap een lijst bevat, gebruikt Notebook Navigator de volledige lijst. Als Onderwerpen bijvoorbeeld Boeken en Geschiedenis bevat, wordt de notitie gesorteerd of gegroepeerd op ‘Boeken, Geschiedenis’, niet op elk onderwerp afzonderlijk.',
                    '**Ontbrekende waarden:** Bij groeperen verschijnen notities zonder de eigenschap onderaan onder **Geen**.',
                    '**Tag- en eigenschapsweergaven:** Als groeperen op **Map** is geselecteerd, worden in plaats daarvan datumkoppen weergegeven.'
                ]
            },
            groupingProperties: {
                name: 'Groeperingseigenschappen',
                desc: 'Kommagescheiden frontmatter-eigenschappen. Elke eigenschap verschijnt als groeperingsoptie in de instelling Standaard groepering en in het sorteermenu van het lijstpaneel. Deze eigenschappen worden niet gewijzigd.',
                placeholder: 'status, genre'
            },
            manualSortProperty: {
                name: 'Eigenschap voor handmatig sorteren',
                desc: 'Frontmatter-eigenschap gebruikt om numerieke indexwaarden voor handmatig sorteren op te slaan.'
            },
            groupHeaderProperty: {
                name: 'Eigenschap voor groepskop',
                desc: 'Frontmatter-eigenschap gebruikt om aangepaste groepskoppen op te slaan.'
            },
            groupHeadersInstructions: {
                intro: 'Aangepaste groepskoppen verschijnen boven notities in het lijstpaneel.',
                items: [
                    'Stel in het sorteermenu van het lijstpaneel groepering in op **Aangepast**.',
                    'Klik met de rechtermuisknop op een notitie en kies **Groepskop instellen** om een kop boven de notitie te plaatsen.'
                ]
            },
            manualSortNewNotePlacement: {
                name: 'Plaatsing nieuwe notitie',
                desc: 'Kies waar nieuwe notities worden geplaatst wanneer de huidige lijst handmatig sorteren gebruikt.',
                options: {
                    top: 'Bovenaan',
                    bottom: 'Onderaan',
                    belowSelectedNote: 'Onder geselecteerde notitie',
                    unsorted: 'Niet gesorteerd'
                }
            },
            confirmBeforeManualSort: {
                name: 'Bevestigen voor handmatig sorteren',
                desc: 'Toon een waarschuwing voordat de eigenschap voor handmatig sorteren voor het eerst naar notities wordt geschreven. Wanneer uitgeschakeld, ontvangen notities de eigenschap zonder waarschuwing.'
            },
            manualSortInstructions: {
                intro: 'Handmatig sorteren schrijft een numerieke indexwaarde naar een frontmatter-eigenschap op elke notitie. Notities zonder index verschijnen onder Niet gesorteerd.',
                items: [
                    'Schakel handmatig sorteren in door **Handmatig sorteren** te kiezen uit het sorteermenu. Daarna zijn er twee manieren om notities te herschikken.',
                    'Kies **Sorteervolgorde bewerken...** uit het sorteermenu om een herschikweergave te openen. Sleep notities met de muis, of met aanraking op mobiel. Op desktop selecteer je meerdere notities door met **Cmd/Ctrl** of **Shift** te klikken. Daarna verplaats je de hele groep door er één te slepen.',
                    'Selecteer in het lijstpaneel één notitie of selecteer er meerdere, en druk vervolgens op **Cmd/Ctrl + Arrow Up/Down** om de selectie omhoog of omlaag te verplaatsen.'
                ]
            },
            scrollToSelectedFileOnListChanges: {
                name: 'Scroll naar geselecteerd bestand bij lijstwijzigingen',
                desc: 'Scroll naar het geselecteerde bestand bij het vastpinnen van notities, tonen van afstammelingen-notities, wijzigen van het uiterlijk van mappen of uitvoeren van bestandsoperaties.'
            },
            includeDescendantNotes: {
                name: 'Notities uit submappen / afstammelingen tonen',
                desc: 'Notities uit geneste submappen en tag- en eigenschap-afstammelingen opnemen bij het bekijken van een map, tag of eigenschap.'
            },
            filterPinnedNotesByFolder: {
                name: 'Notities alleen in hun map vastpinnen',
                desc: 'Vastgepinde notities worden alleen als vastgepind weergegeven in hun eigen map. Handig voor mapnotities of als je veel vastgepinde notities hebt. Heeft geen invloed op tag- of eigenschapsweergaven.'
            },
            separateFileCounts: {
                name: 'Huidige en afstammeling-bestandstellingen apart tonen',
                desc: 'Bestandstellingen weergeven in "huidig ▾ afstammelingen" formaat voor mappen, tags en eigenschappen.'
            },
            defaultGrouping: {
                name: 'Standaard groepering',
                desc: 'Zonder groepering blijft de gesorteerde lijst plat. **Koppen** annoteren de gesorteerde lijst zonder de volgorde te veranderen: Aangepast toont koppen gedefinieerd in frontmatter en Datum voegt datumkoppen toe. **Groepen** herordenen de lijst: map- en eigenschapsgroepen worden zelfstandig geordend en notities binnen elke groep volgen de sorteervolgorde.',
                families: {
                    headers: 'Koppen',
                    groups: 'Groepen'
                },
                options: {
                    none: 'Niet groeperen',
                    custom: 'Aangepast',
                    date: 'Datum',
                    folder: 'Map'
                }
            },
            alwaysShowAllTagAndPropertyPills: {
                name: 'Tag- en eigenschapspillen altijd tonen',
                desc: 'Wanneer uitgeschakeld, worden pillen die overeenkomen met de huidige navigatieselectie verborgen (bijv. de "recepten"-tagpil wordt verborgen bij het bladeren door de "recepten"-tag). Inschakelen om alle pillen zichtbaar te houden.'
            },
            stickyGroupHeaders: {
                name: 'Zwevende groepskoppen',
                desc: 'Houd de huidige datum-, map-, eigenschap- of vastgepinde sectiekop zichtbaar tijdens het scrollen.'
            },
            showSubfolderPaths: {
                name: 'Submappaden tonen',
                desc: 'Toont bij groeperen op map in het lijstpaneel submappaden in plaats van alleen mapnamen.'
            },
            showGroupHeaderItemCounts: {
                name: 'Aantallen items tonen',
                desc: 'Toont het aantal items in elke groepskop in het lijstpaneel.'
            },
            showCurrentFolderFilesAtBottom: {
                name: 'Mapgroepering: bestanden van huidige map onderaan',
                desc: 'Wanneer de standaard groepering Map is, worden bestanden direct in de geselecteerde map onder submapgroepen geplaatst.'
            },
            defaultListMode: {
                name: 'Standaard lijstmodus',
                desc: 'Selecteer de standaard lijstindeling. Standaard toont titel, datum, beschrijving en voorbeeldtekst. Compact toont alleen de titel. Uiterlijk kan per map worden overschreven.',
                options: {
                    standard: 'Standaard',
                    compact: 'Compact'
                }
            },
            showFileIcons: {
                name: 'Bestandspictogrammen tonen',
                desc: 'Bestandspictogrammen tonen met links uitgelijnde ruimte. Uitschakelen verwijdert zowel pictogrammen als inspringing. Prioriteit: onvoltooide taken-pictogram > aangepast pictogram > mappictogram > bestandsnaam-pictogram > bestandstype-pictogram > standaardpictogram.'
            },
            unfinishedTaskIcon: {
                name: 'Onvoltooide taken-pictogram',
                desc: 'Het bestandspictogram vervangen wanneer een notitie onvoltooide taken bevat.',
                options: {
                    disabled: 'Uitgeschakeld',
                    compact: 'Compacte modus',
                    standardAndCompact: 'Standaard en compact'
                }
            },
            useFolderIcon: {
                name: 'Mappictogram gebruiken',
                desc: 'Het pictogram van de bovenliggende map weergeven wanneer er geen aangepast bestandspictogram is ingesteld. De mapkleur wordt gebruikt wanneer er geen aangepaste bestandskleur is ingesteld.'
            },
            showFileTaskProgress: {
                name: 'Taakvoortgang',
                desc: 'De taakstatus weergeven met optionele voortgangsbalk en optioneel aantal taken. Kleuren voor onvoltooide en voltooide taken kunnen afzonderlijk worden ingesteld met de Style Settings-plugin.'
            },
            showFileTaskProgressBar: {
                name: 'Taakvoortgang: voortgangsbalk',
                desc: 'Een voortgangsbalk naast het taakpictogram weergeven.'
            },
            showFileTaskProgressCount: {
                name: 'Taakvoortgang: aantal taken',
                desc: 'Het aantal voltooide en totale taken weergeven, bijvoorbeeld 3/7.'
            },
            hideFileTaskProgressWhenComplete: {
                name: 'Taakvoortgang: verbergen wanneer voltooid',
                desc: 'De taakvoortgang verbergen wanneer alle taken in een notitie voltooid zijn.'
            },
            unfinishedTaskBackground: {
                name: 'Onvoltooide taken-achtergrond',
                desc: 'Een achtergrondkleur toepassen wanneer een notitie onvoltooide taken bevat.'
            },
            unfinishedTaskBackgroundColor: {
                name: 'Achtergrondkleur voor onvoltooide taken',
                desc: 'De achtergrondkleur instellen die wordt gebruikt wanneer een notitie onvoltooide taken bevat.'
            },
            showFileNameIcons: {
                name: 'Pictogrammen op bestandsnaam',
                desc: 'Pictogrammen toewijzen aan bestanden op basis van tekst in hun namen.'
            },
            fileNameIconMap: {
                name: 'Toewijzing bestandsnaam-pictogram',
                desc: 'Bestanden met de tekst krijgen het opgegeven pictogram. Eén toewijzing per regel: tekst=pictogram',
                placeholder: '# tekst=pictogram\nvergadering=ph-calendar\nfactuur=ph-receipt',
                editTooltip: 'Toewijzingen bewerken'
            },
            showFileTypeIcons: {
                name: 'Pictogrammen op bestandstype',
                desc: 'Pictogrammen toewijzen aan bestanden op basis van hun extensie.'
            },
            fileTypeIconPreset: {
                name: 'Voorinstelling voor bestandspictogrammen',
                desc: 'Kies de ingebouwde pictogrammen of een voorinstelling voor pictogrampakketten. Aangepaste extensieregels overschrijven deze voorinstelling.',
                options: {
                    builtIn: 'Ingebouwde pictogrammen'
                },
                notInstalledWarning: 'Dit pictogrampakket is niet geïnstalleerd. In plaats daarvan worden ingebouwde pictogrammen getoond.'
            },
            fileTypeIconMap: {
                name: 'Toewijzing bestandstype-pictogram',
                desc: 'Bestanden met de extensie krijgen het opgegeven pictogram. Eén toewijzing per regel: extensie=pictogram',
                placeholder: '# Extension=icon\ncpp=ph-file-code\npdf=ph-file-pdf',
                editTooltip: 'Toewijzingen bewerken'
            },
            compactItemHeight: {
                name: 'Compacte itemhoogte',
                desc: 'Stel de hoogte van compacte lijstitems in op desktop en mobiel (pixels).',
                resetTooltip: 'Herstellen naar standaard (28px)'
            },
            compactItemHeightScaleText: {
                name: 'Tekst schalen met compacte itemhoogte',
                desc: 'Compacte lijsttekst schalen wanneer de itemhoogte wordt verminderd.'
            },
            showParentFolder: {
                name: 'Bovenliggende map tonen',
                desc: 'De naam van de bovenliggende map weergeven voor notities in submappen, tags of eigenschappen.'
            },
            showFolderPath: {
                name: 'Mappad tonen',
                desc: 'Het pad ten opzichte van de geselecteerde map weergeven in plaats van alleen de mapnaam. Tags en eigenschappen tonen het volledige pad.'
            },
            parentFolderClickOpensFolder: {
                name: 'Klik op bovenliggende map opent map',
                desc: 'Klik op het label van de bovenliggende map om de map te openen in het lijstpaneel.'
            },
            showParentFolderColor: {
                name: 'Bovenliggende mapkleur tonen',
                desc: 'Mapkleuren gebruiken voor labels van bovenliggende mappen.'
            },
            showParentFolderIcon: {
                name: 'Bovenliggend mappictogram tonen',
                desc: 'Mappictogrammen tonen naast labels van bovenliggende mappen.'
            },
            showQuickActions: {
                name: 'Snelle acties tonen',
                desc: 'Actieknoppen tonen bij zweven over bestanden. Knopbediening selecteert welke acties verschijnen.'
            },
            dualPane: {
                name: 'Lay-out met dubbel paneel',
                desc: 'Navigatiepaneel en lijstpaneel naast elkaar tonen.'
            },
            dualPaneOrientation: {
                name: 'Oriëntatie dubbel paneel',
                desc: 'Kies horizontale of verticale lay-out wanneer dubbel paneel actief is.',
                options: {
                    horizontal: 'Horizontale splitsing',
                    vertical: 'Verticale splitsing'
                }
            },
            narrowSidebarBehavior: {
                name: 'Wanneer de zijbalk te smal is',
                desc: 'Kies wat er gebeurt wanneer het navigatiepaneel en lijstpaneel niet naast elkaar passen.',
                options: {
                    none: 'Niets doen',
                    singlePane: 'Overschakelen naar enkel paneel',
                    vertical: 'Overschakelen naar verticale splitsing'
                }
            },
            narrowSidebarThresholdMode: {
                name: 'Drempel voor smalle zijbalk',
                desc: 'Kies hoe de breedtedrempel van de zijbalk wordt berekend.',
                options: {
                    fitPanes: 'Panelen laten passen',
                    customWidth: 'Aangepaste breedte'
                }
            },
            narrowSidebarThresholdWidth: {
                name: 'Breedtedrempel voor smalle zijbalk',
                desc: 'Schakel om wanneer de zijbalk smaller is dan deze breedte.',
                resetTooltip: 'Standaardbreedte herstellen'
            },
            paneBackgroundColor: {
                name: 'Achtergrondkleur',
                desc: 'Kies achtergrondkleuren voor navigatie- en lijstpanelen.',
                options: {
                    separate: 'Afzonderlijke achtergronden',
                    listBackground: 'Gebruik lijstachtergrond',
                    navigationBackground: 'Gebruik navigatieachtergrond'
                }
            },
            zoomLevel: {
                name: 'Zoomniveau',
                desc: 'Regelt het algemene zoomniveau van Notebook Navigator (procent).'
            },
            useFloatingToolbarsOnIOS: {
                name: 'Zwevende werkbalken gebruiken op iOS',
                desc: 'Geldt alleen op iOS.'
            },
            defaultStartupView: {
                name: 'Opstartweergave met enkel paneel',
                desc: 'Kies welk paneel wordt weergegeven wanneer Notebook Navigator in de enkelpaneelweergave wordt geopend.',
                options: {
                    navigation: 'Navigatiepaneel',
                    listPane: 'Lijstpaneel'
                }
            },
            toolbarButtons: {
                name: 'Werkbalkknoppen',
                desc: "Kies welke knoppen in de werkbalk worden weergegeven. Verborgen knoppen blijven toegankelijk via opdrachten en menu's."
            },
            openNewNotesInNewTab: {
                name: 'Nieuwe notities in nieuw tabblad openen',
                desc: 'Wanneer ingeschakeld opent de opdracht Nieuwe notitie maken notities in een nieuw tabblad. Wanneer uitgeschakeld vervangen notities het huidige tabblad.'
            },
            inlineRename: {
                name: 'Inline hernoemen',
                desc: 'Wanneer uitgeschakeld opent het hernoemen van bestanden, mappen, tags of eigenschapssleutels een dialoog.'
            },
            autoRevealActiveNote: {
                name: 'Actieve notitie automatisch tonen',
                desc: 'Notities automatisch tonen wanneer geopend vanuit Snel wisselen, links of zoeken.'
            },
            autoRevealShortestPath: {
                name: 'Automatisch tonen: Kortste pad gebruiken',
                desc: 'Ingeschakeld: Automatisch tonen selecteert de dichtstbijzijnde zichtbare bovenliggende map of tag. Uitgeschakeld: Automatisch tonen selecteert de werkelijke map en exacte tag van het bestand.'
            },
            autoRevealIgnoreRightSidebar: {
                name: 'Automatisch tonen: Gebeurtenissen van rechterzijbalk negeren',
                desc: 'Actieve notitie niet wijzigen bij klikken of wijzigen van notities in de rechterzijbalk.'
            },
            autoRevealIgnoreOtherWindows: {
                name: 'Automatisch tonen: Gebeurtenissen van andere vensters negeren',
                desc: 'Actieve notitie niet wijzigen bij het werken met notities in een ander venster.'
            },
            singlePaneAnimation: {
                name: 'Animatie bij enkel paneel',
                desc: 'Transitieduur bij het wisselen tussen panelen in enkelvoudige paneelmodus (milliseconden).',
                resetTooltip: 'Herstellen naar standaard'
            },
            autoSelectFirstNote: {
                name: 'Eerste notitie automatisch selecteren',
                desc: 'Automatisch de eerste notitie openen bij het wisselen van mappen, tags of eigenschappen.'
            },
            expandOnSelection: {
                name: 'Uitvouwen bij selectie',
                desc: 'Mappen, tags en eigenschappen uitvouwen bij selectie. In enkelvoudige paneelmodus: eerste selectie vouwt uit, tweede selectie toont bestanden.'
            },
            collapseOtherBranchesOnExpand: {
                name: 'Een uitgevouwen tak',
                desc: 'Vouw andere takken in dezelfde boom samen bij het uitvouwen van een map, tag of eigenschap.'
            },
            springLoadedFolders: {
                name: 'Uitvouwen bij slepen',
                desc: 'Mappen en tags uitvouwen bij zweven tijdens slepen.'
            },
            springLoadedFoldersInitialDelay: {
                name: 'Uitvouwen bij slepen: Vertraging bij eerste uitvouw',
                desc: 'Vertraging voordat de eerste map of tag uitvouwt tijdens slepen (seconden).'
            },
            springLoadedFoldersSubsequentDelay: {
                name: 'Uitvouwen bij slepen: Vertraging bij volgende uitvouwen',
                desc: 'Vertraging voordat extra mappen of tags uitvouwen tijdens dezelfde sleepactie (seconden).'
            },
            navigationBanner: {
                name: 'Navigatiebanner (kluisprofiel)',
                desc: 'Een afbeelding weergeven boven het navigatiepaneel. Verandert met het geselecteerde kluisprofiel.',
                current: 'Huidige banner: {path}',
                chooseButton: 'Afbeelding kiezen'
            },
            pinNavigationBanner: {
                name: 'Banner vastpinnen',
                desc: 'De navigatiebanner boven de navigatieboom vastpinnen.'
            },
            showShortcuts: {
                name: 'Snelkoppelingen tonen',
                desc: 'De sectie snelkoppelingen weergeven in het navigatiepaneel.'
            },
            shortcutBadgeDisplay: {
                name: 'Snelkoppelingsbadge',
                desc: "Wat naast snelkoppelingen weergeven. Gebruik de opdrachten 'Snelkoppeling 1-9 openen' om snelkoppelingen direct te openen.",
                options: {
                    position: 'Positie (1-9)',
                    count: 'Aantal items',
                    none: 'Geen'
                }
            },
            showRecentFiles: {
                name: 'Recente bestanden tonen',
                desc: 'De sectie recente bestanden weergeven in het navigatiepaneel.'
            },
            hideFileTypesFromRecentFiles: {
                name: 'Bestandstypen uit recente bestanden verbergen',
                desc: 'Kies welke soorten bestanden verborgen worden in de sectie recente bestanden.',
                options: {
                    none: 'Geen',
                    folderNotes: 'Mapnotities'
                }
            },
            recentFilesCount: {
                name: 'Aantal recente bestanden',
                desc: 'Aantal weer te geven recente bestanden.'
            },
            pinRecentFilesWithShortcuts: {
                name: 'Recente bestanden met snelkoppelingen vastpinnen',
                desc: 'Recente bestanden opnemen wanneer snelkoppelingen zijn vastgepind.'
            },
            enableCalendar: {
                name: 'Kalender inschakelen',
                desc: 'Kalenderfuncties van Notebook Navigator inschakelen.'
            },
            calendarPlacement: {
                name: 'Kalenderpositie',
                desc: 'Weergeven in de linker- of rechterzijbalk.',
                options: {
                    leftSidebar: 'Linkerzijbalk',
                    rightSidebar: 'Rechterzijbalk'
                }
            },
            calendarSinglePanePlacement: {
                name: 'Plaatsing bij enkel paneel',
                desc: 'Waar de kalender wordt weergegeven in enkele paneelmodus.',
                options: {
                    navigationPane: 'Navigatiepaneel',
                    belowPanes: 'Onder panelen'
                }
            },
            calendarLocale: {
                name: 'Taal',
                desc: 'Bepaalt datumopmaak van de kalender, weeknummering en eerste dag van de week.',
                options: {
                    systemDefault: 'Standaard'
                }
            },
            calendarWeekendDays: {
                name: 'Weekenddagen',
                desc: 'Toon weekenddagen met een andere achtergrondkleur.',
                options: {
                    none: 'Geen',
                    satSun: 'Zaterdag en zondag',
                    friSat: 'Vrijdag en zaterdag',
                    thuFri: 'Donderdag en vrijdag'
                }
            },
            calendarMonthNameFormat: {
                name: 'Maandnaam-indeling',
                desc: 'Lange (januari) of korte (jan.) maandnaam.',
                options: {
                    full: 'januari (volledig)',
                    short: 'jan. (kort)'
                }
            },
            showInfoButtons: {
                name: 'Infoknoppen tonen',
                desc: 'Infoknoppen weergeven in de zoekbalk en de koptekst van de kalender.'
            },
            calendarLeftSidebarWeeksToShow: {
                name: 'Weken om te tonen in linkerzijbalk',
                desc: 'De kalender in de rechterzijbalk toont altijd de volledige maand.',
                options: {
                    fullMonth: 'Volledige maand',
                    oneWeek: '1 week',
                    weeksCount: '{count} weken'
                }
            },
            calendarHighlightToday: {
                name: 'Datum van vandaag markeren',
                desc: 'Markeer de datum van vandaag met een achtergrondkleur en vetgedrukte tekst.'
            },
            calendarShowFeatureImage: {
                name: 'Uitgelichte afbeelding tonen',
                desc: 'Toon uitgelichte afbeeldingen voor notities in de kalender.'
            },
            calendarShowTasks: {
                name: 'Taken tonen',
                desc: 'Een indicator weergeven op dagen, weken en maanden met onvoltooide taken.'
            },
            calendarShowWeekNumber: {
                name: 'Weeknummer tonen',
                desc: 'Voeg een kolom toe met het weeknummer.'
            },
            calendarShowQuarter: {
                name: 'Kwartaal tonen',
                desc: 'Voeg een kwartaallabel toe in de koptekst van de kalender.'
            },
            calendarShowOutsideMonthDays: {
                name: 'Dagen uit andere maanden tonen',
                desc: 'Toon dagen uit de vorige en volgende maand wanneer de kalender een volledige maand toont.'
            },
            calendarShowYearCalendar: {
                name: 'Jaarkalender tonen',
                desc: 'Jaarnavigatie en maandraster weergeven in de rechterzijbalk.'
            },
            calendarConfirmBeforeCreate: {
                name: 'Bevestigen voor aanmaken',
                desc: 'Toon een bevestigingsdialoog bij het aanmaken van een nieuwe dagelijkse notitie.'
            },
            calendarShowHiddenItems: {
                name: 'Verborgen items tonen',
                desc: 'Indien ingeschakeld, toont de kalender altijd alle kalendernotities, inclusief notities die door de filters van het kluisprofiel zijn verborgen.'
            },
            dailyNoteSource: {
                name: 'Bron voor dagelijkse notities',
                desc: 'Bron voor kalendernotities.',
                options: {
                    dailyNotes: 'Dagelijkse notities (core plug-in)',
                    notebookNavigator: 'Notebook Navigator'
                },
                info: {
                    dailyNotes: 'Map en datumformaat worden geconfigureerd in de core plug-in Dagelijkse notities.'
                }
            },
            calendarPeriodicNotesLocale: {
                name: 'Taal voor periodieke notities',
                desc: 'Bepaalt gelokaliseerde maandnamen, dagnamen, weeknummers en weekbegindagen in de paden voor periodieke notities van Notebook Navigator.',
                options: {
                    calendar: 'Kalender',
                    obsidian: 'Obsidian'
                }
            },

            periodicNotesRootFolder: {
                name: 'Hoofdmap (kluisprofiel)',
                desc: 'Basismap voor periodieke notities. Datumpatronen kunnen submappen bevatten. Wijzigt met het geselecteerde kluisprofiel.',
                placeholder: 'Privé/Dagboek'
            },
            templateFolderLocation: {
                name: 'Sjabloonmaplocatie',
                desc: 'De sjabloonbestandskiezer toont notities uit deze map.',
                placeholder: 'Sjablonen',
                usage: 'Sjablonen in de sjabloonmap worden gebruikt door kalendernotities, mapnotities, mapsjablonen en Nieuwe notitie uit sjabloon. Configureer kalendersjablonen in Kalender > Kalenderintegratie en mapnotitiesjablonen in Mappen & mapnotities > Mapnotitiebestanden.'
            },
            calendarDailyNotePattern: {
                name: 'Dagelijkse notities',
                desc: 'Pad formatteren met Moment-datumnotatie. Zet submapnamen tussen haakjes, bijv. [Work]/YYYY. Klik op het sjabloonpictogram om een sjabloon in te stellen. Stel de sjabloonmaplocatie in bij Bestandsbewerkingen & sjablonen > Sjablonen.',
                placeholder: 'YYYY/YYYYMMDD',
                parsingError: 'Het patroon moet kunnen formatteren en terug-parsen naar een volledige datum (jaar, maand, dag).'
            },
            calendarPeriodicNotePatterns: {
                momentDescPrefix: 'Pad formatteren met ',
                momentLinkText: 'Moment-datumnotatie',
                momentDescSuffix:
                    '. Zet submapnamen tussen haakjes, bijv. [Work]/YYYY. Klik op het sjabloonpictogram om een sjabloon in te stellen. Stel de sjabloonmaplocatie in bij Bestandsbewerkingen & sjablonen > Sjablonen.',
                example: 'Huidige syntaxis: {path}',
                weekYearWarning:
                    '"gggg" en "GGGG" zijn weekjaren, dus datums rond nieuwjaar kunnen het verkeerde jaar krijgen. Gebruik "YYYY".'
            },
            templateEngine: {
                name: 'Sjabloonengine',
                desc: 'Engine die sjabloonbestanden verwerkt wanneer Notebook Navigator notities aanmaakt. Automatisch gebruikt Templater voor sjablonen die <% bevatten wanneer de Templater-plugin is geïnstalleerd. Alle andere sjablonen gebruiken de ingebouwde engine.',
                options: {
                    automatic: 'Automatisch',
                    builtin: 'Notebook Navigator',
                    templater: 'Templater'
                },
                templaterInstalled: 'Templater-plugin: geïnstalleerd',
                templaterNotInstalled: 'Templater-plugin: niet geïnstalleerd',
                templaterAutomatic:
                    'Sjablonen die Templater-opdrachten (<%) bevatten, worden door Templater verwerkt. Alle andere sjablonen worden door de ingebouwde engine verwerkt.',
                templaterUsage:
                    'Alle sjablonen worden door Templater verwerkt. Ingebouwde tokens in sjabloonbestanden worden niet vervangen.',
                templaterMissingWarning:
                    'Notities kunnen niet vanuit sjablonen worden aangemaakt. Wijzig {setting} in {automatic} of {builtin} onder {location}, of installeer en activeer de Templater-plugin.',
                tokens: 'Ingebouwde tokens: {{title}}, {{folder}}, {{path}}, {{date}}, {{date:FORMAT}}, {{date+1d}}, {{time}}, {{today}}, {{now}}, {{yesterday}}, {{tomorrow}}, {{monday}} tot {{sunday}}, {{cursor}}. Schrijf {{!date}} om {{date}} als tekst te behouden.',
                usage: 'Sjabloontokens zoals {{title}} en {{date}} worden vervangen bij het aanmaken van de notitie. Configureer de sjabloonengine onder Bestandsbewerkingen & sjablonen > Sjablonen.'
            },
            showFolderTemplateIcons: {
                name: 'Mapsjabloonpictogrammen tonen',
                desc: 'Markeert mappen met een eigen mapsjabloon met een pictogram in het navigatiepaneel.'
            },
            templateCommands: {
                name: 'Opdrachten',
                desc: 'Elke opdracht maakt een notitie met een gegenereerde bestandsnaam, uit een eigen sjabloon of het mapsjabloon. Voer hem uit via het opdrachtenpalet of koppel hem aan een sneltoets of knop.',
                empty: 'Geen opdrachten toegevoegd.',
                add: 'Opdracht toevoegen',
                edit: 'Bewerken',
                unnamed: 'Naamloze opdracht',
                locationCurrent: 'Huidige map',
                locationFolder: 'Specifieke map'
            },
            folderTemplates: {
                name: 'Mapsjablonen',
                desc: 'Nieuwe notities gebruiken het sjabloon van hun map of van de dichtstbijzijnde bovenliggende map. Stel sjablonen in via het contextmenu van de map. Kalender-, dagnotitie- en mapnotitiesjablonen hebben voorrang.',
                empty: 'Geen mapsjablonen ingesteld.',
                scopeSubfolders: 'Map en submappen',
                scopeFolder: 'Alleen deze map'
            },
            calendarWeeklyNotePattern: {
                name: 'Wekelijkse notities',
                parsingError:
                    'Het patroon moet kunnen formatteren en terug-parsen naar een volledige week (jaar en weeknummer, of "YYYY", maand en dag).',
                dailyNotePathError:
                    'Het patroon maakt dezelfde paden als het patroon voor dagelijkse notities. Gebruik een ander patroon voor wekelijkse notities.',
                isoWeeksWarning:
                    'Wekelijkse notities gebruiken ISO-weken ("W" of "G"), dus de kalender begint weken op maandag en toont ISO-weeknummers. Gebruik "gggg" met "ww" voor weken die de taal volgen.',
                calendarYearWarning:
                    'Wekelijkse notities nemen het jaar uit "YYYY", dus een week 1 die in december begint krijgt het vorige jaar. Gebruik "GGGG" met "WW", of "gggg" met "ww".',
                mixedWeekTokensWarning:
                    'Wekelijkse notities mengen ISO-weektokens ("W" of "G") met taal-weektokens ("w" of "g"). Gebruik "GGGG" met "WW" voor ISO-weken, of "gggg" met "ww" voor weken die de taal volgen.',
                weekPathMismatchWarning:
                    'De taal van de kalender en de taal voor periodieke notities beginnen of nummeren weken verschillend, dus de paden van wekelijkse notities komen niet overeen met de weken in de kalender. Stel beide in op dezelfde taal, of gebruik "GGGG" met "WW" voor ISO-weken.'
            },
            calendarMonthlyNotePattern: {
                name: 'Maandelijkse notities',
                parsingError: 'Het patroon moet kunnen formatteren en terug-parsen naar een volledige maand (jaar, maand).'
            },
            calendarQuarterlyNotePattern: {
                name: 'Kwartaalnotities',
                parsingError: 'Het patroon moet kunnen formatteren en terug-parsen naar een volledig kwartaal (jaar, kwartaal).'
            },
            calendarYearlyNotePattern: {
                name: 'Jaarlijkse notities',
                parsingError: 'Het patroon moet kunnen formatteren en terug-parsen naar een volledig jaar (jaar).'
            },
            periodicNoteTemplateFile: {
                current: 'Sjabloonbestand: {name}'
            },
            showTooltips: {
                name: 'Tooltips tonen',
                desc: 'Zweeftips met extra informatie weergeven voor notities en mappen.'
            },
            showTooltipPath: {
                name: 'Pad in tooltips tonen',
                desc: 'Het mappad onder notitienamen in tooltips weergeven.'
            },
            showTooltipTags: {
                name: 'Tags in tooltips tonen',
                desc: 'Tags van notities in tooltips weergeven wanneer de tagsectie is ingeschakeld.'
            },
            showTooltipWordCount: {
                name: 'Aantal woorden in tooltips tonen',
                desc: 'Het aantal woorden in tooltips weergeven wanneer het aantal woorden is ingeschakeld.'
            },
            resetPaneSeparator: {
                name: 'Paneelscheidingspositie resetten',
                desc: 'De versleepbare scheiding tussen navigatiepaneel en lijstpaneel resetten naar standaardpositie.',
                buttonText: 'Scheiding resetten',
                notice: 'Scheidingspositie gereset. Herstart Obsidian of heropen Notebook Navigator om toe te passen.'
            },
            importAndExportSettings: {
                name: 'Instellingen importeren en exporteren',
                desc: 'Notebook Navigator-instellingen exporteren of importeren als JSON. Importeren vervangt alle instellingen.',
                importButtonText: 'Importeren',
                exportButtonText: 'Exporteren',
                import: {
                    modalTitle: 'Instellingen importeren',
                    fileButtonName: 'Importeren uit bestand',
                    fileButtonDesc: 'Een JSON-bestand laden vanaf schijf.',
                    fileButtonText: 'Importeren uit bestand',
                    editorName: 'JSON',
                    editorDesc: 'Plak of bewerk JSON hieronder. Niet-opgenomen instellingen worden teruggezet naar de standaardwaarden.',
                    placeholder: '{\n  "folderSortOrder": "alpha-desc"\n}',
                    confirmButtonText: 'Importeren',
                    confirmTitle: 'Instellingen importeren?',
                    confirmMessage: 'Bij importeren worden de huidige Notebook Navigator-instellingen vervangen.',
                    backupToggleName: 'Huidige instellingen vóór importeren opslaan in de kluisroot',
                    backupToggleDesc: 'Maakt een JSON-bestand met tijdstempel in de kluisroot.',
                    successWithBackupNotice: 'Instellingen geïmporteerd. Vorige instellingen opgeslagen in {path}.',
                    backupError: 'Kan huidige instellingen niet opslaan: {message}',
                    successNotice: 'Instellingen geïmporteerd.',
                    errorNotice: 'Importeren van instellingen mislukt: {message}',
                    fileReadError: 'Kan bestand niet lezen: {message}'
                },
                export: {
                    modalTitle: 'Instellingen exporteren',
                    editorName: 'JSON',
                    editorDesc: 'Alleen instellingen die afwijken van standaardwaarden zijn opgenomen.',
                    placeholder: '{}',
                    copyButtonText: 'Kopiëren naar klembord',
                    downloadButtonText: 'Downloaden',
                    copyNotice: 'Instellingen gekopieerd naar klembord.',
                    downloadNotice: 'Instellingen geëxporteerd.',
                    downloadError: 'Downloaden van instellingen mislukt: {message}',
                    saveButtonText: 'Opslaan in kluis',
                    saveNotice: 'Instellingen opgeslagen in {path}.',
                    saveError: 'Opslaan van instellingen mislukt: {message}'
                }
            },
            resetAllSettings: {
                name: 'Alle instellingen resetten',
                desc: 'Alle Notebook Navigator-instellingen resetten naar standaardwaarden.',
                buttonText: 'Alle instellingen resetten',
                confirmTitle: 'Alle instellingen resetten?',
                confirmMessage:
                    'Dit zal alle Notebook Navigator-instellingen resetten naar standaardwaarden. Dit kan niet ongedaan worden gemaakt.',
                confirmButtonText: 'Alle instellingen resetten',
                notice: 'Alle instellingen gereset. Herstart Obsidian of heropen Notebook Navigator om toe te passen.',
                error: 'Instellingen resetten mislukt.'
            },
            multiSelectModifier: {
                name: 'Modificatortoets voor meervoudige selectie',
                desc: 'Kies welke modificatortoets meervoudige selectie in-/uitschakelt. Wanneer Option/Alt is geselecteerd, opent Cmd/Ctrl klik notities in een nieuw tabblad.',
                options: {
                    cmdCtrl: 'Cmd/Ctrl klik',
                    optionAlt: 'Option/Alt klik'
                }
            },
            openFilesOnMultiSelect: {
                name: 'Bestanden openen bij meervoudige selectie',
                desc: 'Wanneer uitgeschakeld opent het selecteren van meerdere bestanden ze niet.'
            },
            enterToOpenFiles: {
                name: 'Druk op Enter om bestanden te openen',
                desc: 'Open bestanden alleen door op Enter te drukken tijdens toetsenbordnavigatie in de lijst. Op macOS voorkomt dit dat Enter bestanden hernoemt.'
            },
            shiftEnterAction: {
                name: 'Shift+Enter',
                desc: 'Kies of Shift+Enter het geselecteerde bestand opent of hernoemt.'
            },
            cmdEnterAction: {
                name: 'Cmd+Enter',
                desc: 'Kies of Cmd+Enter het geselecteerde bestand opent of hernoemt.'
            },
            ctrlEnterAction: {
                name: 'Ctrl+Enter',
                desc: 'Kies of Ctrl+Enter het geselecteerde bestand opent of hernoemt.'
            },
            mouseBackForwardAction: {
                name: 'Muisknoppen terug/vooruit',
                desc: 'Actie voor de terug- en vooruitknoppen van de muis op desktop.',
                options: {
                    systemDefault: 'Systeemstandaard gebruiken',
                    singlePaneSwitch: 'Panelen wisselen (enkelvoudig paneel)',
                    history: 'Geschiedenis navigeren'
                }
            },
            showFileTypes: {
                name: 'Bestandstypes tonen (kluisprofiel)',
                desc: 'Filter welke bestandstypes worden weergegeven in de navigator. Bestandstypes die niet door Obsidian worden ondersteund, kunnen in externe applicaties worden geopend.',
                options: {
                    documents: 'Documenten (.md, .canvas, .base)',
                    supported: 'Ondersteund (opent in Obsidian)',
                    all: 'Alle (kunnen extern worden geopend)'
                }
            },
            homepage: {
                name: 'Startpagina',
                desc: 'Kies wat Notebook Navigator automatisch opent bij het opstarten.',
                current: 'Huidig: {path}',
                chooseButton: 'Bestand kiezen',
                options: {
                    none: 'Geen',
                    file: 'Bestand',
                    dailyNote: 'Dagnotitie',
                    weeklyNote: 'Weeknotitie',
                    monthlyNote: 'Maandnotitie',
                    quarterlyNote: 'Kwartaalnotitie',
                    yearlyNote: 'Jaarnotitie'
                },
                file: {
                    name: 'Startpagina: Opstartbestand',
                    empty: 'Geen bestand geselecteerd'
                },
                createMissing: {
                    name: 'Startpagina: Notitie aanmaken als deze ontbreekt',
                    desc: 'Maakt de periodieke notitie aan bij opstarten of via opdracht als deze niet bestaat.'
                }
            },
            hideNotesWithPropertyRules: {
                name: 'Notities verbergen met eigenschapsregels (kluisprofiel)',
                desc: 'Kommagescheiden lijst van frontmatter-regels. Gebruik `key` of `key=value` items (bijv. status=done, published=true, archived).',
                placeholder: 'status=done, published=true, archived'
            },
            hideFiles: {
                name: 'Bestanden verbergen (kluisprofiel)',
                desc: 'Kommagescheiden lijst van bestandsnaampatronen om te verbergen. Ondersteunt * jokertekens en / paden (bijv. temp-*, *.png, /assets/*).',
                placeholder: 'temp-*, *.png, /assets/*'
            },
            vaultProfiles: {
                name: 'Kluisprofiel',
                desc: 'Profielen bewaren bestandstypezichtbaarheid, verborgen bestanden, verborgen mappen, verborgen tags, eigenschapsregels voor verborgen notities, snelkoppelingen en navigatiebanner. Wissel van profiel hier of via de kluisprofielwisselaar in het navigatiepaneel.',
                defaultName: 'Standaard',
                addButton: 'Profiel toevoegen',
                editProfilesButton: 'Profielen bewerken',
                addProfileOption: 'Profiel toevoegen...',
                applyButton: 'Toepassen',
                deleteButton: 'Profiel verwijderen',
                addModalTitle: 'Profiel toevoegen',
                editProfilesModalTitle: 'Profielen bewerken',
                addModalPlaceholder: 'Profielnaam',
                deleteModalTitle: '{name} verwijderen',
                deleteModalMessage:
                    '{name} verwijderen? Verborgen bestands-, map-, tag- en eigenschapsgebaseerde notitiefilters opgeslagen in dit profiel worden verwijderd.',
                moveUp: 'Omhoog verplaatsen',
                moveDown: 'Omlaag verplaatsen',
                errors: {
                    emptyName: 'Voer een profielnaam in',
                    duplicateName: 'Profielnaam bestaat al'
                }
            },
            vaultProfileSwitcher: {
                name: 'Kluisprofielwisselaar',
                desc: 'Kies waar de kluisprofielwisselaar wordt weergegeven.',
                options: {
                    header: 'Weergeven in koptekst',
                    navigation: 'Weergeven in navigatiepaneel'
                }
            },
            hideFolders: {
                name: 'Mappen verbergen (kluisprofiel)',
                desc: 'Kommagescheiden lijst van te verbergen mappen. Naampatronen: assets* (mappen beginnend met assets), *_temp (eindigend met _temp). Padpatronen: /archief (alleen root archief), /res* (root mappen beginnend met res), /*/temp (temp mappen één niveau diep), /projecten/* (alle mappen binnen projecten).',
                placeholder: 'sjablonen, assets*, /archief, /res*'
            },
            descendantExcludedFolders: {
                name: 'Mappen uitsluiten van notities uit submappen (kluisprofiel)',
                desc: 'Kommagescheiden lijst met mappen die worden overgeslagen bij het verzamelen van notities uit submappen. Mappen blijven zichtbaar, en het selecteren van een map toont nog steeds de notities. Gebruikt dezelfde patronen als Mappen verbergen.',
                placeholder: 'dagelijks, bronnen, /archief'
            },
            showFileDate: {
                name: 'Datum tonen',
                desc: 'De datum onder notitienamen weergeven.'
            },
            dateWhenSortingByName: {
                name: 'Bij sorteren op naam',
                desc: 'Weer te geven datum wanneer notities alfabetisch zijn gesorteerd.',
                options: {
                    created: 'Aanmaakdatum',
                    modified: 'Wijzigingsdatum'
                }
            },
            showFileTags: {
                name: 'Bestandstags tonen',
                desc: 'Tags weergeven in bestandsitems.'
            },
            showFullTagPaths: {
                name: 'Volledige tagpaden tonen',
                desc: "Volledige tag-hiërarchie paden weergeven. Ingeschakeld: 'ai/openai', 'werk/projecten/2024'. Uitgeschakeld: 'openai', '2024'."
            },
            colorFileTags: {
                name: 'Bestandstags kleuren',
                desc: 'Tagkleuren toepassen op tagbadges op bestandsitems.'
            },
            showColoredTagsFirst: {
                name: 'Gekleurde tags eerst tonen',
                desc: 'Sorteert gekleurde tags vóór andere tags in bestandsitems.'
            },
            showFileTagsInCompactMode: {
                name: 'Bestandstags tonen in compacte modus',
                desc: 'Tags weergeven wanneer datum, voorbeeld en afbeelding verborgen zijn.'
            },
            selectTagsOnClick: {
                name: 'Tags selecteren bij klikken',
                desc: 'Klikken op een tagpil selecteert de tag in het navigatiepaneel.'
            },
            showFileProperties: {
                name: 'Bestandseigenschappen tonen',
                desc: 'Eigenschappen weergeven in bestandsitems. Gebruik het dialoogvenster "Zichtbaarheid van eigenschapssleutels" om te kiezen welke eigenschappen worden getoond.'
            },
            colorFileProperties: {
                name: 'Bestandseigenschappen kleuren',
                desc: 'Eigenschapskleuren toepassen op eigenschapsbadges in bestandsitems.'
            },
            showColoredPropertiesFirst: {
                name: 'Gekleurde eigenschappen eerst tonen',
                desc: 'Gekleurde eigenschappen sorteren vóór andere eigenschappen in bestandsitems.'
            },
            showFilePropertiesInCompactMode: {
                name: 'Eigenschappen tonen in compacte modus',
                desc: 'Eigenschappen weergeven wanneer de compacte modus actief is.'
            },
            textCountType: {
                name: 'Type telling',
                desc: 'Kies welke teksttellingen in bestandsitems verschijnen.',
                options: {
                    none: 'Geen',
                    words: 'Aantal woorden',
                    characters: 'Aantal tekens',
                    both: 'Aantal woorden en tekens'
                }
            },
            textCountPlacement: {
                name: 'Plaatsing',
                desc: 'Kies waar teksttellingen verschijnen.',
                options: {
                    title: 'In titel',
                    property: 'Als eigenschap'
                }
            },
            characterCountSpaces: {
                name: 'Aantal tekens',
                desc: 'Kies of spaties worden meegeteld in het aantal tekens.',
                options: {
                    include: 'Inclusief spaties',
                    exclude: 'Exclusief spaties'
                }
            },
            wordCountTargetProperty: {
                name: 'Doeleigenschap',
                desc: 'Frontmatter-eigenschapssleutel met het doelaantal woorden. Laat leeg om doelen te verbergen.'
            },
            showTargetPercentage: {
                name: 'Doelpercentage tonen',
                desc: 'Toon alleen het voortgangspercentage wanneer een doelaantal woorden beschikbaar is.'
            },
            textCountActiveNotice: {
                title: 'Tellen is nog actief',
                summary: 'Woord- of tekenaantallen worden nog steeds voor alle notities berekend omdat de volgende items ze gebruiken:',
                more: 'en nog {count}',
                reasons: {
                    appearance: 'Bestandsweergave',
                    'group-header': 'Groepskop'
                },
                scopes: {
                    folder: 'Map: {name}',
                    tag: 'Tag: #{name}',
                    property: 'Eigenschap: {name}'
                }
            },
            propertyKeys: {
                name: 'Eigenschapssleutels (kluisprofiel)',
                desc: 'Frontmatter-eigenschapssleutels, met zichtbaarheid per sleutel voor navigatie en bestandslijst.',
                addButtonTooltip: 'Eigenschapssleutels configureren',
                noneConfigured: 'Geen eigenschappen geconfigureerd',
                singleConfigured: '1 eigenschap geconfigureerd: {properties}',
                multipleConfigured: '{count} eigenschappen geconfigureerd: {properties}'
            },
            showPropertiesOnSeparateRows: {
                name: 'Eigenschappen op afzonderlijke regels tonen',
                desc: 'Toon elke eigenschap op een eigen regel.'
            },
            selectPropertiesOnClick: {
                name: 'Eigenschappen selecteren bij klikken',
                desc: 'Klikken op een eigenschapspil selecteert de eigenschap in het navigatiepaneel.'
            },
            openLinkedNotesOnClick: {
                name: 'Gekoppelde notities openen bij klikken',
                desc: 'Klikken op een eigenschapspil met een notitielink opent de gekoppelde notitie.'
            },
            openUrlsOnClick: {
                name: "URL's openen bij klikken",
                desc: 'Klikken op een eigenschapspil met een URL opent de URL.'
            },
            dateFormat: {
                name: 'Datumformaat',
                desc: 'Formaat voor het weergeven van datums (gebruikt Moment-formaat).',
                placeholder: 'D MMM YYYY',
                help: 'Veelvoorkomende formaten:\nD MMM YYYY = 25 mei 2022\nDD/MM/YYYY = 25/05/2022\nYYYY-MM-DD = 2022-05-25\n\nTokens:\nYYYY/YY = jaar\nMMMM/MMM/MM = maand\nDD/D = dag\ndddd/ddd = weekdag',
                helpTooltip: 'Formaat met Moment',
                momentLinkText: 'Moment-formaat'
            },
            timeFormat: {
                name: 'Tijdformaat',
                desc: 'Formaat voor het weergeven van tijden (gebruikt Moment-formaat).',
                placeholder: 'HH:mm',
                help: 'Veelvoorkomende formaten:\nHH:mm = 14:30 (24-uurs)\nh:mm a = 2:30 PM (12-uurs)\nHH:mm:ss = 14:30:45\nh:mm:ss a = 2:30:45 PM\n\nTokens:\nHH/H = 24-uurs\nhh/h = 12-uurs\nmm = minuten\nss = seconden\na = AM/PM',
                helpTooltip: 'Formaat met Moment',
                momentLinkText: 'Moment-formaat'
            },
            showNotePreview: {
                name: 'Notitievoorbeeld tonen',
                desc: 'Voorbeeldtekst onder notitienamen weergeven.'
            },
            skipHeadingsInPreview: {
                name: 'Koppen overslaan in voorbeeld',
                desc: 'Kopregels overslaan bij het genereren van voorbeeldtekst.'
            },
            skipCodeBlocksInPreview: {
                name: 'Codeblokken overslaan in voorbeeld',
                desc: 'Codeblokken overslaan bij het genereren van voorbeeldtekst.'
            },
            skipCalloutsInPreview: {
                name: 'Callouts overslaan in voorbeeld',
                desc: 'Callout-blokken overslaan bij het genereren van voorbeeldtekst.'
            },
            stripHtmlInPreview: {
                name: 'HTML verwijderen in voorbeelden',
                desc: 'HTML-tags uit de voorbeeldtekst verwijderen. Kan de prestaties bij grote notities beïnvloeden.'
            },
            stripLatexInPreview: {
                name: 'LaTeX verwijderen in voorbeelden',
                desc: 'Inline- en blok-LaTeX-expressies uit de voorbeeldtekst verwijderen.'
            },
            previewProperties: {
                name: 'Voorbeeldeigenschappen',
                desc: 'Kommagescheiden lijst van frontmatter-eigenschappen om te controleren op voorbeeldtekst. De eerste eigenschap met tekst wordt gebruikt.',
                placeholder: 'summary, description, abstract'
            },
            fallbackToNoteContent: {
                name: 'Terugvallen op notitie-inhoud',
                desc: 'Toon notitie-inhoud als voorbeeld wanneer geen van de opgegeven eigenschappen tekst bevat.'
            },
            previewRows: {
                name: 'Voorbeeldrijen',
                desc: 'Aantal weer te geven rijen voor voorbeeldtekst.',
                options: {
                    '1': '1 rij',
                    '2': '2 rijen',
                    '3': '3 rijen',
                    '4': '4 rijen',
                    '5': '5 rijen'
                }
            },
            titleRows: {
                name: 'Titelrijen',
                desc: 'Aantal weer te geven rijen voor notitietitels.',
                options: {
                    '1': '1 rij',
                    '2': '2 rijen',
                    '3': '3 rijen'
                }
            },
            useFolderColor: {
                name: 'Mapkleur gebruiken',
                desc: 'Notitietitels en bestandspictogrammen kleuren met de kleur van de bovenliggende map wanneer er geen aangepaste bestandskleur is ingesteld. Prioriteit: aangepaste bestandskleur > mapkleur > standaardkleur.'
            },
            showFeatureImage: {
                name: 'Uitgelichte afbeelding tonen',
                desc: 'Toont een miniatuur van de eerste afbeelding in de notitie.'
            },
            forceSquareFeatureImage: {
                name: 'Vierkante uitgelichte afbeelding afdwingen',
                desc: 'Uitgelichte afbeeldingen weergeven als vierkante miniaturen.'
            },
            featureImageProperties: {
                name: 'Afbeeldingseigenschappen',
                desc: 'Kommagescheiden lijst van frontmatter-eigenschappen om eerst te controleren. Valt terug op de eerste afbeelding in de markdown-inhoud.',
                placeholder: 'thumbnail, featureResized, feature'
            },
            featureImageExcludeProperties: {
                name: 'Notities met eigenschappen uitsluiten',
                desc: 'Kommagescheiden lijst van frontmatter-eigenschappen. Notities met een van deze eigenschappen slaan geen uitgelichte afbeeldingen op.',
                placeholder: 'private, confidential'
            },
            featureImageDisplaySize: {
                name: 'Weergavegrootte uitgelichte afbeelding',
                desc: 'Maximale weergavegrootte voor uitgelichte afbeeldingen in notitie-overzichten.',
                options: {
                    '64': '64 px',
                    '96': '96 px',
                    '128': '128 px'
                }
            },
            featureImagePixelSize: {
                name: 'Pixelgrootte uitgelichte afbeelding',
                desc: 'Resolutie voor opgeslagen miniaturen van uitgelichte afbeeldingen. Verhoog deze waarde als grotere voorbeelden wazig lijken.',
                options: {
                    '256x144': '256 x 144 px',
                    '384x216': '384 x 216 px',
                    '512x288': '512 x 288 px'
                }
            },

            downloadExternalFeatureImages: {
                name: 'Externe afbeeldingen downloaden',
                desc: 'Download externe afbeeldingen en YouTube-miniaturen voor uitgelichte afbeeldingen.'
            },
            hideExportedPreviewImages: {
                name: 'Geëxporteerde voorbeeldafbeeldingen verbergen',
                desc: 'Verberg geëxporteerde PNG-bestanden met tekeningvoorbeelden. Schakel "Verborgen items tonen" in om ze weer te geven.'
            },
            drawingIntegrationInfo: {
                intro: 'Notebook Navigator toont door Excalidraw geëxporteerde PNG-bestanden als tekeningvoorbeelden.',
                items: [
                    'Open in de **Excalidraw-instellingen** **Embedding Excalidraw into your Notes and Exporting**, daarna **Export Settings**, daarna **Auto-export Settings**.',
                    'Schakel **Auto-export PNG** in. Schakel eventueel **Export both dark- and light-themed image** in.',
                    'Notebook Navigator zoekt naar **Drawing.excalidraw.png**, **Drawing.excalidraw.dark.png** of **Drawing.excalidraw.light.png**.',
                    'Zolang **Geëxporteerde voorbeeldafbeeldingen verbergen** aanstaat, verschijnen de PNG-bestanden alleen als ook **Verborgen items tonen** aanstaat.'
                ]
            },
            showRootFolder: {
                name: 'Hoofdmap tonen',
                desc: 'De kluisnaam als hoofdmap in de structuur weergeven.'
            },
            showFolderIcons: {
                name: 'Mappictogrammen tonen',
                desc: 'Pictogrammen naast mappen in navigatiepaneel weergeven.'
            },
            inheritFolderColors: {
                name: 'Mapkleuren overerven',
                desc: 'Submappen erven kleur van bovenliggende mappen.'
            },
            folderSortOrder: {
                name: 'Sorteervolgorde mappen',
                desc: 'Klik met de rechtermuisknop op een map om een andere sorteervolgorde in te stellen voor de onderliggende items.',
                options: {
                    alphaAsc: 'A tot Z',
                    alphaDesc: 'Z tot A'
                }
            },
            showFileCount: {
                name: 'Bestandstelling tonen',
                desc: 'Bestandstellingen naast mappen, tags en eigenschappen weergeven.'
            },
            showShortcutAndRecentItemIcons: {
                name: 'Pictogrammen tonen voor snelkoppelingen en recente items',
                desc: 'Pictogrammen naast items in de secties Snelkoppelingen en Recent weergeven.'
            },
            interfaceIcons: {
                name: 'Interfacepictogrammen',
                desc: 'Bewerk pictogrammen voor werkbalk, map, tag, eigenschap, vastgepinde items, zoeken en sorteren.',
                buttonText: 'Pictogrammen bewerken'
            },
            applyColorToIconsOnly: {
                name: 'Kleur alleen op pictogrammen toepassen',
                desc: 'Indien ingeschakeld, worden aangepaste kleuren alleen op pictogrammen toegepast. Indien uitgeschakeld, worden kleuren toegepast op zowel pictogrammen als tekstlabels.'
            },
            navRainbowMode: {
                name: 'Regenboogkleurmodus (kluisprofiel)',
                desc: 'Regenboogkleuren toepassen in het navigatiepaneel.',
                options: {
                    off: 'Uit',
                    textColor: 'Tekstkleur',
                    backgroundColor: 'Achtergrondkleur'
                }
            },
            navRainbowIntensity: {
                name: 'Kleurintensiteit (kluisprofiel)',
                desc: 'Bij achtergrondkleur stelt dit de dekking van de regenboogkleuren in. Bij tekstkleur bepaalt dit hoeveel regenboogkleur met de tekstkleur wordt gemengd.'
            },
            navRainbowShortcuts: {
                name: 'Snelkoppelingen',
                desc: 'Kleurt snelkoppelingen met het geselecteerde regenboogthema.'
            },
            navRainbowRecentItems: {
                name: 'Recente items',
                desc: 'Kleurt recente items met het geselecteerde regenboogthema.'
            },
            navRainbowFolders: {
                name: 'Mappen',
                desc: 'Kleurt mappen met het geselecteerde regenboogthema.'
            },
            navRainbowFolderScope: 'Mappenbereik',
            navRainbowTags: {
                name: 'Tags',
                desc: 'Kleurt tags met het geselecteerde regenboogthema.'
            },
            navRainbowTagScope: 'Tagbereik',
            navRainbowProperties: {
                name: 'Eigenschappen',
                desc: 'Kleurt eigenschappen met het geselecteerde regenboogthema.'
            },
            navRainbowPropertyScope: 'Eigenschappenbereik',
            navRainbowScopeOptions: {
                root: 'Hoofdniveau',
                child: 'Subniveau',
                all: 'Elk niveau'
            },
            navRainbowNoTheme: 'Geen',
            navRainbowThemes: {
                name: "Regenboogthema's",
                desc: "Aangepaste regenboogthema's maken, bewerken en verwijderen.",
                buttonText: "Thema's beheren"
            },
            navRainbowCopyLightToDark: 'Kleur van lichte modus naar donkere modus kopiëren', // (English: Copy light mode color to dark mode)
            collapseItems: {
                name: 'Items inklappen',
                desc: 'Kies wat de knop Alles in-/uitklappen beïnvloedt.',
                options: {
                    all: 'Alles',
                    foldersOnly: 'Alleen mappen',
                    tagsOnly: 'Alleen tags',
                    propertiesOnly: 'Alleen eigenschappen'
                }
            },
            keepSelectedItemExpanded: {
                name: 'Geselecteerd item uitgeklapt houden',
                desc: 'Bij het inklappen het geselecteerde item en de bovenliggende items uitgeklapt houden.'
            },
            excludeVaultRootFromCollapse: {
                name: 'Kluisroot overslaan bij inklappen',
                desc: 'Bij het inklappen van alle items blijft de rootmap van de kluis in de huidige staat.'
            },
            treeIndentation: {
                name: 'Structuurinspringing',
                desc: 'De inspringbreedte aanpassen voor geneste mappen, tags en eigenschappen (pixels).'
            },
            navItemHeight: {
                name: 'Itemhoogte',
                desc: 'De hoogte van mappen, tags en eigenschappen in het navigatiepaneel aanpassen (pixels).'
            },
            navItemHeightScaleText: {
                name: 'Tekst schalen met itemhoogte',
                desc: 'Navigatietekstgrootte verminderen wanneer itemhoogte wordt verminderd.'
            },
            showIndentGuides: {
                name: 'Inspringlijnen tonen',
                desc: 'Inspringlijnen weergeven voor geneste mappen, tags en eigenschappen.'
            },
            navCountLeaderStyle: {
                name: 'Opvultekens tonen',
                desc: 'Punten, streepjes of een lijn weergeven tussen itemnamen en bestandsaantallen.',
                options: {
                    none: 'Geen',
                    dots: 'Punten (...)',
                    dashes: 'Streepjes (---)',
                    line: 'Lijn'
                }
            },
            rootItemSpacing: {
                name: 'Hoofditem-afstand',
                desc: 'Afstand tussen mappen, tags en eigenschappen op hoofdniveau (pixels).'
            },
            showTags: {
                name: 'Tags tonen',
                desc: 'Tagsectie in de navigator weergeven.'
            },
            tagSource: {
                name: 'Tagbron',
                desc: 'Met alleen frontmatter worden tags in de notitietekst verborgen en blijven ze ongewijzigd bij het hernoemen, weghalen of verwijderen van tags.',
                options: {
                    all: 'Frontmatter en notitietekst',
                    frontmatter: 'Alleen frontmatter'
                }
            },
            showTagIcons: {
                name: 'Tagpictogrammen tonen',
                desc: 'Pictogrammen naast tags in navigatiepaneel weergeven.'
            },
            inheritTagColors: {
                name: 'Tagkleuren overnemen',
                desc: 'Onderliggende tags nemen de kleur over van bovenliggende tags.'
            },
            tagSortOrder: {
                name: 'Sorteervolgorde tags',
                desc: 'Klik met de rechtermuisknop op een tag om een andere sorteervolgorde in te stellen voor de onderliggende items.',
                options: {
                    alphaAsc: 'A tot Z',
                    alphaDesc: 'Z tot A',
                    frequency: 'Frequentie',
                    lowToHigh: 'laag naar hoog',
                    highToLow: 'hoog naar laag'
                }
            },
            showTagsFolder: {
                name: 'Tags-map tonen',
                desc: '"Tags" weergeven als inklapbare map.'
            },
            showUntaggedNotes: {
                name: 'Notities zonder tags tonen',
                desc: '"Zonder tags" item weergeven voor notities zonder tags.'
            },
            filterTagsBySelection: {
                name: 'Tags filteren op selectie',
                desc: 'Alleen tags tonen die voorkomen in notities in de geselecteerde map of eigenschap.'
            },
            keepEmptyTagsProperty: {
                name: 'Tags-eigenschap behouden na verwijderen laatste tag',
                desc: 'De tags frontmatter-eigenschap behouden wanneer alle tags worden verwijderd. Indien uitgeschakeld, wordt de tags-eigenschap verwijderd uit frontmatter.'
            },
            showProperties: {
                name: 'Eigenschappen tonen',
                desc: 'Eigenschappensectie tonen in de navigator.',
                propertyKeysInfoPrefix: 'Configureer eigenschappen in ',
                propertyKeysInfoLinkText: 'Algemeen > Eigenschapssleutels',
                propertyKeysInfoSuffix: ''
            },
            showPropertyIcons: {
                name: 'Eigenschapspictogrammen tonen',
                desc: 'Pictogrammen naast eigenschappen in het navigatiepaneel tonen.'
            },
            inheritPropertyColors: {
                name: 'Eigenschapskleuren overnemen',
                desc: 'Eigenschapswaarden nemen de kleur en achtergrond over van hun eigenschapssleutel.'
            },
            propertySortOrder: {
                name: 'Sorteervolgorde eigenschappen',
                desc: 'Klik met de rechtermuisknop op een eigenschap om een andere sorteervolgorde voor de waarden in te stellen.',
                options: {
                    alphaAsc: 'A tot Z',
                    alphaDesc: 'Z tot A',
                    frequency: 'Frequentie',
                    lowToHigh: 'laag naar hoog',
                    highToLow: 'hoog naar laag'
                }
            },
            showPropertiesFolder: {
                name: 'Eigenschappenmap tonen',
                desc: '"Eigenschappen" als een inklapbare map tonen.'
            },
            filterPropertiesBySelection: {
                name: 'Eigenschappen filteren op selectie',
                desc: 'Alleen eigenschappen tonen die voorkomen in notities in de geselecteerde map of tag.'
            },
            hideTags: {
                name: 'Tags verbergen (kluisprofiel)',
                desc: 'Kommagescheiden lijst van tagpatronen. Naampatronen: tag* (begint met), *tag (eindigt met). Padpatronen: archief (tag en afstammelingen), archief/* (alleen afstammelingen), projecten/*/concepten (wildcard in het midden).',
                placeholder: 'archief*, *concept, projecten/*/oud'
            },
            hideNotesWithTags: {
                name: 'Notities met tags verbergen (kluisprofiel)',
                desc: 'Kommagescheiden lijst van tagpatronen. Notities met overeenkomende tags worden verborgen. Naampatronen: tag* (begint met), *tag (eindigt met). Padpatronen: archief (tag en afstammelingen), archief/* (alleen afstammelingen), projecten/*/concepten (wildcard in het midden).',
                placeholder: 'archief*, *concept, projecten/*/oud'
            },
            enableFolderNotes: {
                name: 'Mapnotities inschakelen',
                desc: 'Mappen met een overeenkomstig notitiebestand worden weergegeven als klikbare koppelingen.'
            },
            folderNoteType: {
                name: 'Standaard mapnotitietype',
                desc: 'Mapnotitietype dat vanuit het contextmenu wordt aangemaakt en de voorkeur krijgt wanneer een map mapnotities van meerdere typen heeft.',
                options: {
                    ask: 'Vragen bij aanmaken',
                    markdown: 'Markdown',
                    canvas: 'Canvas',
                    base: 'Base'
                }
            },
            folderNoteName: {
                name: 'Mapnotitienaam',
                desc: 'Naam van de mapnotitie zonder extensie. Gebruik {{folder}} om de mapnaam in te voegen, of voer een vaste naam zoals index in.'
            },
            folderNoteTemplate: {
                name: 'Mapnotitiesjabloon',
                desc: 'Sjabloonbestand dat wordt gebruikt bij het maken van mapnotities. Markdown-sjablonen kunnen Templater gebruiken. Canvas- en Base-sjablonen worden als bestandsinhoud gekopieerd. Stel de sjabloonmaplocatie in bij Bestandsbewerkingen & sjablonen > Sjablonen.',
                formatWarning: 'De sjabloonindeling moet overeenkomen met het geselecteerde type mapnotitie: .md, .canvas of .base.'
            },
            folderNamesOpenFolderNotes: {
                name: 'Mapnamen openen mapnotities',
                desc: 'Klikken op een mapnaam opent de mapnotitie. Wanneer uitgeschakeld, leveren mapnotities alleen mapmetadata zoals naam, pictogram en kleur.'
            },
            hideFolderNoteInList: {
                name: 'Mapnotities in lijst verbergen',
                desc: 'Mapnotities verbergen in de bestandslijst.'
            },
            pinCreatedFolderNote: {
                name: 'Aangemaakte mapnotities vastpinnen',
                desc: 'Mapnotities vastpinnen wanneer ze via het contextmenu worden aangemaakt.'
            },
            folderNoteOpenLocation: {
                name: 'Mapnotities openen in',
                desc: 'Kies waar mapnotities worden geopend bij het klikken op mapnotitiekoppelingen.',
                options: {
                    currentTab: 'Huidig tabblad',
                    newTab: 'Nieuw tabblad',
                    rightSidebar: 'Rechterzijbalk'
                }
            },
            showClosestFolderNoteInRightSidebar: {
                name: 'Rechterzijbalk: Dichtstbijzijnde mapnotitie tonen',
                desc: 'Wanneer een map wordt geselecteerd, toont de rechterzijbalk automatisch de dichtstbijzijnde bovenliggende mapnotitie.'
            },
            confirmBeforeDelete: {
                name: 'Bevestigen voor verwijderen',
                desc: 'Bevestigingsdialoog tonen bij het verwijderen van notities of mappen'
            },
            deleteAttachments: {
                name: 'Bijlagen verwijderen bij het verwijderen van bestanden',
                desc: 'Automatisch gekoppelde bijlagen en gegenereerde tekeningvoorbeelden verwijderen als ze niet elders worden gebruikt',
                options: {
                    ask: 'Elke keer vragen',
                    always: 'Altijd',
                    never: 'Nooit'
                }
            },
            moveFileConflicts: {
                name: 'Verplaatsingsconflicten',
                desc: 'Bij het verplaatsen van een bestand naar een map waar al een bestand met dezelfde naam bestaat. Elke keer vragen (hernoemen, overschrijven, annuleren) of altijd hernoemen.',
                options: {
                    ask: 'Elke keer vragen',
                    rename: 'Altijd hernoemen'
                }
            },
            metadataCleanup: {
                name: 'Metadata opschonen',
                desc: 'Verwijdert verweesde metadata die achterblijft wanneer bestanden, mappen, tags of eigenschappen worden verwijderd, verplaatst of hernoemd buiten Obsidian. Dit beïnvloedt alleen het Notebook Navigator-instellingenbestand.',
                buttonText: 'Metadata opschonen',
                error: 'Opschonen van instellingen mislukt',
                loading: 'Metadata controleren...',
                statusClean: 'Geen metadata om op te schonen',
                statusCounts:
                    'Verweesde items: {folders} mappen, {tags} tags, {properties} eigenschappen, {files} bestanden, {pinned} vastgepinde items, {separators} scheidingslijnen'
            },
            rebuildCache: {
                name: 'Cache opnieuw opbouwen',
                desc: 'Gebruik dit als je ontbrekende tags, onjuiste voorbeelden of ontbrekende uitgelichte afbeeldingen ervaart. Dit kan gebeuren na synchronisatieconflicten of onverwachte afsluitingen.',
                buttonText: 'Cache opnieuw opbouwen',
                error: 'Kan cache niet opnieuw opbouwen',
                indexingTitle: 'Kluis wordt geïndexeerd...',
                progress: 'Notebook Navigator-cache wordt bijgewerkt.'
            },
            iconPackManagement: {
                downloadButton: 'Downloaden',
                downloadingLabel: 'Downloaden...',
                removeButton: 'Verwijderen',
                statusInstalled: 'Gedownload (versie {version})',
                statusNotInstalled: 'Niet gedownload',
                versionUnknown: 'onbekend',
                downloadFailed: 'Kan {name} niet downloaden. Controleer je verbinding en probeer opnieuw.',
                removeFailed: 'Kan {name} niet verwijderen.',
                infoNote:
                    'Gedownloade pictogrampakketten synchroniseren installatiestatus tussen apparaten. Pictogrampakketten blijven in de lokale database op elk apparaat; synchronisatie houdt alleen bij of ze moeten worden gedownload of verwijderd. Pictogrampakketten downloaden van de Notebook Navigator repository (https://github.com/johansan/notebook-navigator/tree/main/icon-assets).'
            },
            useFrontmatterMetadata: {
                name: 'Frontmatter-metadata gebruiken',
                desc: 'Frontmatter gebruiken voor notitienaam, tijdstempels, pictogrammen en kleuren'
            },
            frontmatterIconField: {
                name: 'Pictogramveld',
                desc: 'Frontmatter-veld voor bestandspictogrammen. Laat leeg om pictogrammen te gebruiken die zijn opgeslagen in instellingen.',
                placeholder: 'icon'
            },
            frontmatterColorField: {
                name: 'Kleurveld',
                desc: 'Frontmatter-veld voor bestandskleuren. Laat leeg om kleuren te gebruiken die zijn opgeslagen in instellingen.',
                placeholder: 'color'
            },
            frontmatterBackgroundField: {
                name: 'Achtergrondveld',
                desc: 'Frontmatter-veld voor achtergrondkleuren. Laat leeg om achtergrondkleuren te gebruiken die zijn opgeslagen in instellingen.',
                placeholder: 'background'
            },
            migrateIconsAndColorsFromSettings: {
                name: 'Pictogrammen en kleuren migreren vanuit instellingen',
                desc: 'Opgeslagen in instellingen: {icons} pictogrammen, {colors} kleuren.',
                button: 'Migreren',
                buttonWorking: 'Migreren...',
                noticeNone: 'Geen bestandspictogrammen of kleuren opgeslagen in instellingen.',
                noticeDone: '{migratedIcons}/{icons} pictogrammen, {migratedColors}/{colors} kleuren gemigreerd.',
                noticeFailures: 'Mislukte vermeldingen: {failures}.',
                noticeError: 'Migratie mislukt. Controleer console voor details.'
            },
            frontmatterNameFields: {
                name: 'Naamvelden',
                desc: 'Kommagescheiden lijst van frontmatter-velden. Eerste niet-lege waarde wordt gebruikt. Valt terug op bestandsnaam.',
                placeholder: 'title, name'
            },
            frontmatterNameFormat: {
                name: 'Notitienaamopmaak',
                desc: 'Naam die wordt getoond voor notities met een frontmatter-naam. {{name}} is de frontmatter-naam, {{filename}} de bestandsnaam en {{date}} of {{date:FORMAT}} de datum van een dagelijkse notitie. Bevat de opmaak {{date}}, dan tonen notities die geen dagelijkse notitie zijn alleen de frontmatter-naam.',
                placeholder: '{{name}}'
            },
            frontmatterCreatedField: {
                name: 'Aangemaakt tijdstempelveld',
                desc: 'Frontmatter-veldnaam voor de aanmaaktijdstempel. Laat leeg om alleen bestandssysteemdatum te gebruiken.',
                placeholder: 'created'
            },
            frontmatterModifiedField: {
                name: 'Gewijzigd tijdstempelveld',
                desc: 'Frontmatter-veldnaam voor de wijzigingstijdstempel. Laat leeg om alleen bestandssysteemdatum te gebruiken.',
                placeholder: 'modified'
            },
            frontmatterTimestampFormat: {
                name: 'Tijdstempelformaat',
                desc: 'Formaat gebruikt om tijdstempels in frontmatter te parseren. Laat leeg om ISO 8601 parsing te gebruiken.',
                helpTooltip: 'Formaat met Moment',
                momentLinkText: 'Moment-formaat',
                help: 'Veelvoorkomende formaten:\nYYYY-MM-DD[T]HH:mm:ss → 2025-01-04T14:30:45\nYYYY-MM-DD[T]HH:mm:ssZ → 2025-08-07T16:53:39+02:00\nDD/MM/YYYY HH:mm:ss → 04/01/2025 14:30:45\nMM/DD/YYYY h:mm:ss a → 01/04/2025 2:30:45 PM'
            },
            supportDevelopment: {
                name: 'Ontwikkeling ondersteunen',
                desc: 'Als je Notebook Navigator graag gebruikt, overweeg dan om de voortdurende ontwikkeling te ondersteunen.',
                buttonText: '❤️ Sponsor',
                coffeeButton: '☕️ Koop me een koffie'
            },
            markdownPointBanner: {
                heading: 'Maak je presentaties?',
                atTop: {
                    name: 'MarkdownPoint-banner bovenaan de instellingen tonen',
                    desc: 'Schakel uit om de banner onder de instellingen te tonen.'
                },
                messages: [
                    { headline: 'Schrijf je slides in Obsidian.', subtext: 'Daarna opmaken en animeren in MarkdownPoint.' },
                    { headline: 'Mooie presentaties, gratis.', subtext: 'Geen abonnement, geen reclame. Gewoon gratis.' },
                    { headline: 'Elke presentatie is een lokale map.', subtext: 'Alles wat je maakt is van jou.' },
                    { headline: 'Animeer zoals in Apple Motion.', subtext: 'Met keyframes, paden en morphs.' },
                    { headline: 'Gebruik 3D-modellen in je slides.', subtext: 'Importeer GLB of glTF, of genereer met Meshy.' },
                    { headline: 'Bewerk samen in Dropbox of OneDrive.', subtext: 'Realtime met cursors en reacties.' },
                    { headline: 'Zie alle slidetekst op één plek.', subtext: 'Open View > Outline en bewerk de Markdown direct.' },
                    { headline: 'Snapfunctie die gewoon werkt.', subtext: 'Uitlijnen op afstand, grootte en hoek.' },
                    { headline: 'Exporteer presentaties als 4K-video’s.', subtext: 'Met animaties, geluiden en muziek.' },
                    { headline: '3D-personages die lopen en rennen.', subtext: 'Animeer elk object met de ingebouwde Agent.' },
                    { headline: 'Markeer met ==isgelijktekens==.', subtext: '**Vet** en *cursief* werken ook prima.' },
                    {
                        headline: 'Grafieken en tabellen geheel ondersteund.',
                        subtext: 'Kolommen, staven, lijnen, cirkeldiagrammen en meer.'
                    },
                    { headline: 'Deel presentaties als webpagina’s.', subtext: 'Publiceer ze met een gratis account.' },
                    { headline: 'Geavanceerd 3D-licht zoals in Blender.', subtext: 'Punt-, richtings-, spot- en vlaklicht.' },
                    { headline: 'Beheer je presentaties in Git.', subtext: 'Een presentatie is een MD- en een JSON-bestand.' },
                    { headline: 'Focus op de inhoud zonder afleiding.', subtext: 'Bewerken in Obsidian, opmaken in MarkdownPoint.' },
                    { headline: 'Geavanceerde thema-ondersteuning.', subtext: 'Maak er zelf een of blader door de online galerij.' },
                    { headline: 'Ingebouwde fysica voor starre lichamen.', subtext: 'Breng je 3D-scènes tot leven.' },
                    { headline: 'Geavanceerde vormbewerkingen.', subtext: 'Vormen verenigen, aftrekken, snijden of uitsluiten.' },
                    { headline: 'Code, LaTeX en Mermaid ondersteund.', subtext: 'Alles wat je van een Markdown-editor verwacht.' },
                    { headline: 'Gratis voor privé en zakelijk gebruik.', subtext: 'Beschikbaar voor Linux, Mac en Windows.' }
                ]
            },
            checkForNewVersionOnStart: {
                name: 'Controleren op nieuwe versie bij opstarten',
                desc: 'Controleert bij het opstarten op nieuwe plugin-releases en toont een melding wanneer een update beschikbaar is. Controles vinden hooguit één keer per dag plaats.',
                status: 'Nieuwe versie beschikbaar: {version}'
            },
            startupDebugLogging: {
                name: 'Debuglogboek bij opstarten',
                desc: 'Schrijft opstartdiagnoses naar een Markdown-bestand met tijdstempel in de hoofdmap van de kluis en stopt nadat het opstarten is gestabiliseerd. Het bestand kan worden gesynchroniseerd en bestandspaden bevatten.'
            },
            whatsNew: {
                name: 'Wat is er nieuw in Notebook Navigator {version}',
                desc: 'Bekijk recente updates en verbeteringen',
                buttonText: 'Bekijk recente updates'
            },
            showReleaseNotes: {
                name: 'Releasenotes tonen na een update',
                desc: 'Schakel uit om te voorkomen dat het dialoogvenster met wat er nieuw is automatisch wordt geopend na updates.'
            },
            masteringVideo: {
                name: 'Notebook Navigator beheersen (video)',
                desc: 'Deze video behandelt alles wat je nodig hebt om productief te zijn in Notebook Navigator, inclusief sneltoetsen, zoeken, tags en geavanceerde aanpassingen.'
            },
            cacheStatistics: {
                localCache: 'Lokale cache',
                items: 'items',
                withTags: 'met tags',
                withPreviewText: 'met voorbeeldtekst',
                withFeatureImage: 'met uitgelichte afbeelding',
                withMetadata: 'met metadata'
            },
            metadataInfo: {
                successfullyParsed: 'Succesvol geparseerd',
                itemsWithName: 'items met naam',
                withCreatedDate: 'met aanmaakdatum',
                withModifiedDate: 'met wijzigingsdatum',
                withIcon: 'met pictogram',
                withColor: 'met kleur',
                failedToParse: 'Parseren mislukt',
                createdDates: 'aanmaakdatums',
                modifiedDates: 'wijzigingsdatums',
                checkTimestampFormat: 'Controleer je tijdstempelformaat.',
                exportFailed: 'Exportfouten'
            }
        }
    },
    whatsNew: {
        title: 'Wat is er nieuw in Notebook Navigator',
        openBannerImage: 'Releasebannerafbeelding openen',
        supportMessage: 'Als je Notebook Navigator nuttig vindt, overweeg dan om de ontwikkeling te ondersteunen.',
        supportButton: 'Koop me een koffie',
        thanksButton: 'Bedankt!'
    }
};
