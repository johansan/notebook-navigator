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
export const STRINGS_FR = {
    language: {
        downloading: 'Téléchargement des langues…',
        continueInEnglish: 'Continuer en anglais',
        downloadFailed: 'Le téléchargement des langues a échoué. Notebook Navigator utilise l’anglais.'
    },
    // Common UI elements
    common: {
        cancel: 'Annuler', // Button text for canceling dialogs and operations (English: Cancel)
        delete: 'Supprimer', // Button text for delete operations in dialogs (English: Delete)
        clear: 'Effacer', // Button text for clearing values (English: Clear)
        remove: 'Supprimer', // Button text for remove operations in dialogs (English: Remove)
        restoreDefault: 'Restaurer la valeur par défaut', // Button text for restoring values to defaults (English: Restore default)
        submit: 'Soumettre', // Button text for submitting forms and dialogs (English: Submit)
        save: 'Enregistrer', // Button text for saving settings and dialogs (English: Save)
        lightMode: 'Mode clair', // Label for light theme mode (English: Light mode)
        darkMode: 'Mode sombre', // Label for dark theme mode (English: Dark mode)
        noSelection: 'Aucune sélection', // Placeholder text when no folder or tag is selected (English: No selection)
        untagged: 'Sans mot-clé', // Label for notes without any tags (English: Untagged)
        featureImageAlt: 'Image vedette', // Alt text for thumbnail/preview images (English: Feature image)
        unknownError: 'Erreur inconnue', // Generic fallback when an error has no message (English: Unknown error)
        clipboardWriteError: "Impossible d'écrire dans le presse-papiers",
        updateBannerTitle: 'Mise à jour Notebook Navigator disponible',
        updateBannerInstruction: 'Mettre à jour dans Paramètres -> Modules complémentaires',
        previous: 'Précédent', // Generic aria label for previous navigation (English: Previous)
        next: 'Suivant' // Generic aria label for next navigation (English: Next)
    },

    // List pane
    listPane: {
        emptyStateNoSelection: 'Sélectionnez un dossier ou un mot-clé pour afficher les notes', // Message shown when no folder or tag is selected (English: Select a folder or tag to view notes)
        emptyStateNoNotes: 'Aucune note', // Message shown when a folder/tag has no notes (English: No notes)
        pinnedSection: 'Épinglées', // Header for the pinned notes section at the top of file list (English: Pinned)
        notesSection: 'Notes', // Header shown between pinned and regular items when showing documents only (English: Notes)
        filesSection: 'Fichiers', // Header shown between pinned and regular items when showing supported or all files (English: Files)
        hiddenItemAriaLabel: '{name} (masqué)', // Accessibility label applied to list items that are normally hidden
        collapseGroup: 'Réduire le groupe',
        expandGroup: 'Développer le groupe',
        manualSortTitle: 'Tri manuel : {property}',
        manualSortHint:
            "Glissez pour réorganiser. L'ordre est enregistré sous forme de valeurs numériques dans la propriété « {property} ».",
        manualSortNonMarkdownHint: 'Les fichiers non Markdown sont affichés en bas et ne peuvent pas être réorganisés.',
        unsortedSection: 'Non trié',
        // MarkdownPoint presentation rows: the cover slide count and the presentation.mdpoint detail labels
        presentation: {
            slideCount: '{count} diapositives',
            slideCountOne: '1 diapositive',
            theme: 'Thème',
            slides: 'Diapositives',
            size: 'Taille'
        },
        propertyGroupNoValue: 'Aucun',
        manualSortDone: 'Terminé',
        manualSortMultipleWriteFailure: '{count} fichiers ont échoué ; premier : {path} : {message}'
    },

    // Tag list
    tagList: {
        untaggedLabel: 'Sans mot-clé', // Label for the special item showing notes without tags (English: Untagged)
        tags: 'Mots-clés' // Label for the tags virtual folder (English: Tags)
    },

    navigationPane: {
        shortcutsHeader: 'Raccourcis',
        recentFilesHeader: 'Fichiers récents', // Header label for recent files section in navigation pane (English: Recent files)
        properties: 'Propriétés',
        folders: 'Dossiers',
        tags: 'Mots-clés',
        calendar: 'Calendrier',
        reorderRootFoldersTitle: 'Réorganiser la navigation',
        reorderRootFoldersHint: 'Utilisez les flèches ou glissez pour réorganiser',
        vaultRootLabel: 'Coffre',
        resetAllFolders: 'Réinitialiser tous les dossiers',
        resetAllTags: 'Réinitialiser tous les mots-clés',
        resetAllProperties: 'Réinitialiser toutes les propriétés',
        pinShortcuts: 'Épingler les raccourcis',
        pinShortcutsAndRecentFiles: 'Épingler les raccourcis et fichiers récents',
        unpinShortcuts: 'Détacher les raccourcis',
        unpinShortcutsAndRecentFiles: 'Détacher les raccourcis et fichiers récents',
        resizePinnedShortcuts: 'Redimensionner les raccourcis épinglés',
        profileMenuAria: 'Changer le profil du coffre'
    },

    navigationCalendar: {
        ariaLabel: 'Calendrier',
        dailyNotesNotEnabled: "Le plugin de notes quotidiennes n'est pas activé.",
        noteHiddenByProfile: 'La note du calendrier est masquée par le profil de coffre actuel.',
        createDailyNote: {
            title: 'Nouvelle note quotidienne',
            message: "Le fichier {filename} n'existe pas. Voulez-vous le créer ?",
            confirmButton: 'Créer'
        },
        helpModal: {
            title: 'Raccourcis du calendrier',
            items: [
                'Cliquez sur un jour pour ouvrir ou créer une note quotidienne. Les semaines, mois, trimestres et années fonctionnent de la même manière.',
                "Un point plein sous un jour signifie qu'il a une note. Un point creux signifie qu'il a des tâches inachevées.",
                'Si une note a une image vedette, elle apparaît en arrière-plan du jour.'
            ],
            dateFilterCmdCtrl: '`Cmd/Ctrl`+clic sur une date pour filtrer par cette date dans la liste des fichiers.',
            dateFilterOptionAlt: '`Option/Alt`+clic sur une date pour filtrer par cette date dans la liste des fichiers.'
        }
    },

    dailyNotes: {
        createFailed: 'Impossible de créer la note quotidienne.'
    },

    templates: {
        invalidTokens: 'Le modèle "{name}" contient des jetons non valides : {tokens}',
        invalidFileNameTokens: 'Le format de nom de fichier de "{name}" contient des jetons non valides : {tokens}',
        readFailed: 'Impossible de lire le modèle "{name}". La note a été créée sans lui.',
        folderNotSet:
            'Définissez le dossier des modèles dans Opérations sur les fichiers et modèles > Modèles avant de créer des notes depuis un modèle.',
        templateNotFound: 'Le modèle "{name}" est introuvable.',
        folderNotFound: 'Le dossier "{name}" est introuvable.',
        templaterMissing:
            "Le plugin Templater n'est pas installé. Modifiez le moteur de modèles dans Opérations sur les fichiers et modèles > Modèles."
    },

    shortcuts: {
        folderExists: 'Le dossier est déjà dans les raccourcis',
        noteExists: 'La note est déjà dans les raccourcis',
        tagExists: 'Le mot-clé est déjà dans les raccourcis',
        propertyExists: 'Propriété déjà dans les raccourcis',
        invalidProperty: 'Raccourci de propriété invalide',
        searchExists: 'Le raccourci de recherche existe déjà',
        emptySearchQuery: "Entrez une requête de recherche avant de l'enregistrer",
        emptySearchName: "Entrez un nom avant d'enregistrer la recherche",
        add: 'Ajouter aux raccourcis',
        addNotesCount: 'Ajouter {count} notes aux raccourcis',
        addFilesCount: 'Ajouter {count} fichiers aux raccourcis',
        rename: 'Renommer le raccourci',
        remove: 'Retirer des raccourcis',
        removeAll: 'Supprimer tous les raccourcis',
        removeAllConfirm: 'Supprimer tous les raccourcis ?',
        folderNotesPinned: '{count} notes de dossier épinglées',
        addPeriodicNote: 'Ajouter une note périodique',
        periodicNotes: {
            day: 'Note quotidienne',
            week: 'Note hebdomadaire',
            month: 'Note mensuelle',
            quarter: 'Note trimestrielle',
            year: 'Note annuelle'
        }
    },

    // Pane header
    paneHeader: {
        collapseAllFolders: 'Replier les éléments', // Tooltip for button that collapses expanded items (English: Collapse items)
        expandAllFolders: 'Déplier tous les éléments', // Tooltip for button that expands all items (English: Expand all items)
        collapseAllListGroups: 'Replier tous les groupes de la liste',
        expandAllListGroups: 'Déplier tous les groupes de la liste',
        showCalendar: 'Afficher le calendrier',
        hideCalendar: 'Masquer le calendrier',
        newFolder: 'Nouveau dossier', // Tooltip for create new folder button (English: New folder)
        newNote: 'Nouvelle note', // Tooltip for create new note button (English: New note)
        mobileBackToNavigation: 'Retour à la navigation', // Mobile-only back button text to return to navigation pane (English: Back to navigation)
        changeChildSortOrder: "Changer l'ordre de tri",
        changeSortAndGroup: 'Changer le tri et le regroupement',
        resetViewToDefaults: 'Réinitialiser la vue aux valeurs par défaut',
        manualSort: 'Tri manuel',
        editSortOrder: "Modifier l'ordre de tri...",
        removeSortProperty: 'Supprimer la propriété de tri',
        descendants: 'descendants',
        subfolders: 'sous-dossiers',
        subtags: 'sous-mots-clés',
        childValues: 'valeurs enfants',
        applySortAndGroupToDescendants: (target: string) => `Appliquer le tri et le regroupement aux ${target}`,
        applyAppearanceToDescendants: (target: string) => `Appliquer l'apparence aux ${target}`,
        resetAppearanceInDescendants: (target: string) => `Réinitialiser l’apparence dans les ${target}`,
        showFolders: 'Afficher la navigation', // Tooltip for button to show the navigation pane (English: Show navigation)
        reorderRootFolders: 'Réorganiser la navigation',
        finishRootFolderReorder: 'Terminé',
        showExcludedItems: 'Afficher les dossiers, mots-clés et notes masqués', // Tooltip for button to show hidden items (English: Show hidden items)
        hideExcludedItems: 'Masquer les dossiers, mots-clés et notes masqués', // Tooltip for button to hide hidden items (English: Hide hidden items)
        showDualPane: 'Afficher les panneaux doubles', // Tooltip for button to show dual-pane layout (English: Show dual panes)
        showSinglePane: 'Afficher le panneau unique', // Tooltip for button to show single-pane layout (English: Show single pane)
        dualPaneAutoFallbackNotice:
            'Les deux panneaux ne sont pas disponibles lorsque la barre latérale est trop étroite. Pour modifier cela, réglez « Lorsque la barre latérale est trop étroite » sur « Ne rien faire » dans Paramètres > Apparence et comportement.',
        changeAppearance: "Changer l'apparence", // Tooltip for button to change folder appearance settings (English: Change appearance)
        changeAppearanceCustomized: "Changer l'apparence, personnalisée",
        showNotesFromSubfolders: 'Afficher les notes des sous-dossiers',
        showFilesFromSubfolders: 'Afficher les fichiers des sous-dossiers',
        showNotesFromDescendants: 'Afficher les notes des descendants',
        showFilesFromDescendants: 'Afficher les fichiers des descendants',
        search: 'Rechercher' // Tooltip for search button (English: Search)
    },
    // Search input
    searchInput: {
        placeholder: 'Rechercher...', // Placeholder text for search input (English: Search...)
        placeholderVault: 'Rechercher dans le coffre...',
        placeholderOmnisearch: 'Omnisearch...', // Placeholder text when Omnisearch provider is active (English: Omnisearch...)
        clearSearch: 'Effacer la recherche', // Tooltip for clear search button (English: Clear search)
        switchToFilterSearch: 'Passer à la recherche par filtre',
        switchToOmnisearch: 'Passer à Omnisearch',
        saveSearchShortcut: 'Ajouter la recherche aux raccourcis',
        removeSearchShortcut: 'Retirer la recherche des raccourcis',
        shortcutModalTitle: 'Enregistrer la recherche',
        shortcutNamePlaceholder: 'Saisir le nom du raccourci',
        shortcutStartIn: 'Toujours démarrer dans : {path}',
        searchHelp: 'Syntaxe de recherche',
        searchHelpTitle: 'Syntaxe de recherche',
        searchHelpModal: {
            intro: "La recherche par filtre trouve les notes par noms d'affichage, alias, propriétés, mots-clés, dates et filtres, combinés dans une requête (ex. `meeting .status=active #work @thisweek`). Cliquez sur l'icône étoile pour ajouter une recherche aux raccourcis.",
            introInstallOmnisearch: 'La recherche plein texte dans le contenu des notes nécessite le plugin Omnisearch.',
            introSwitching:
                "Basculez entre la recherche par filtre et Omnisearch avec les touches fléchées haut/bas ou en cliquant sur l'icône de recherche.",
            activeFilterSearch: 'La recherche par filtre est active.',
            activeOmnisearch: 'Omnisearch est actif.',
            omnisearchIntro:
                'Omnisearch effectue une recherche plein texte dans le contenu des notes de tout le coffre. Notebook Navigator affiche les correspondances qui appartiennent au dossier, au mot-clé ou à la sélection en cours.',
            sections: {
                fileNames: {
                    title: 'Noms de fichiers et alias',
                    items: [
                        '`word` Trouver les notes avec "word" dans le nom d’affichage ou un alias.',
                        '`word1 word2` Chaque mot doit être présent dans le nom d’affichage ou dans les alias.',
                        '`-word` Exclure les notes avec "word" dans le nom d’affichage ou un alias.',
                        '`"text"` Rechercher le texte littéralement ; un terme qui commence par un guillemet double n’est jamais interprété comme un mot-clé, une propriété, une date ou un filtre (par exemple : `".F"`).',
                        '`-"text"` Exclure les notes avec le texte littéral dans le nom d’affichage ou un alias.'
                    ]
                },
                tags: {
                    title: 'Mots-clés',
                    items: [
                        '`#tag` Inclure les notes avec le mot-clé (correspond aussi aux mots-clés imbriqués comme `#tag/subtag`).',
                        '`#` Inclure uniquement les notes avec un mot-clé.',
                        '`-#tag` Exclure les notes avec le mot-clé.',
                        '`-#` Inclure uniquement les notes sans mot-clé.',
                        '`#tag1 #tag2` Correspondre aux deux mots-clés (AND implicite).',
                        '`#tag1 AND #tag2` Correspondre aux deux mots-clés (AND explicite).',
                        "`#tag1 OR #tag2` Correspondre à l'un des mots-clés.",
                        '`#a OR #b AND #c` AND a une priorité plus élevée : correspond à `#a`, ou aux deux `#b` et `#c`.',
                        'Cmd/Ctrl+Clic sur un mot-clé pour ajouter avec AND. Cmd/Ctrl+Shift+Clic pour ajouter avec OR.'
                    ]
                },
                properties: {
                    title: 'Propriétés',
                    items: [
                        '`.key` Inclure les notes dont la clé de propriété commence par `key`.',
                        '`.key=value` Inclure les notes dont la valeur de propriété contient `value`.',
                        '`.key=null` Inclure les notes où la propriété `key` existe sans valeur. `.key="null"` recherche le texte `null`.',
                        '`."Reading Status"` Inclure les notes avec une clé de propriété contenant des espaces.',
                        '`."Reading Status"="In Progress"` Les clés et valeurs contenant des espaces doivent être entre guillemets doubles.',
                        '`-.key` Exclure les notes dont la clé de propriété commence par `key`.',
                        '`-.key=value` Exclure les notes dont la valeur de propriété contient `value`.',
                        '`-.key=null` Exclure les notes où la propriété `key` existe sans valeur.',
                        'Cmd/Ctrl+Clic sur une propriété pour ajouter avec AND. Cmd/Ctrl+Shift+Clic pour ajouter avec OR.'
                    ]
                },
                tasks: {
                    title: 'Filtres',
                    items: [
                        '`has:task` Inclure les notes avec des tâches inachevées.',
                        '`-has:task` Exclure les notes avec des tâches inachevées.',
                        '`folder:meetings` Inclure les notes dont un nom de dossier contient `meetings`.',
                        '`folder:/work/meetings` Inclure les notes uniquement dans `work/meetings` (pas les sous-dossiers).',
                        '`folder:/` Inclure les notes uniquement à la racine du coffre.',
                        '`-folder:archive` Exclure les notes dont un nom de dossier contient `archive`.',
                        '`-folder:/archive` Exclure les notes uniquement dans `archive` (pas les sous-dossiers).',
                        "`ext:md` Inclure les notes avec l'extension `md` (`ext:.md` est aussi supporté).",
                        "`-ext:pdf` Exclure les notes avec l'extension `pdf`.",
                        'Combiner avec des mots-clés, des noms et des dates (par exemple : `folder:/work/meetings ext:md @thisweek`).'
                    ]
                },
                connectors: {
                    title: 'Comportement AND/OR',
                    items: [
                        '`AND` et `OR` sont des opérateurs uniquement dans les requêtes composées exclusivement de mots-clés et propriétés.',
                        'Les requêtes exclusives de mots-clés et propriétés ne contiennent que des filtres de mots-clés et propriétés : `#tag`, `-#tag`, `#`, `-#`, `.key`, `-.key`, `.key=value`, `-.key=value`.',
                        "Si une requête inclut des noms, des dates (`@...`), des filtres de tâches (`has:task`), des filtres de dossiers (`folder:...`) ou des filtres d'extension (`ext:...`), `AND` et `OR` sont recherchés comme des mots.",
                        'Exemple de requête avec opérateurs : `#work OR .status=started`.',
                        'Exemple de requête mixte : `#work OR ext:md` (`OR` est recherché dans les noms de fichiers).'
                    ]
                },
                dates: {
                    title: 'Dates',
                    items: [
                        "`@today` Trouver les notes d'aujourd'hui en utilisant le champ de date par défaut.",
                        '`@yesterday`, `@last7d`, `@last30d`, `@thisweek`, `@thismonth` Plages de dates relatives.',
                        '`@2026-02-07` Trouver un jour spécifique (supporte aussi `@20260207`).',
                        '`@2026` Trouver une année civile.',
                        '`@2026-02` ou `@202602` Trouver un mois civil.',
                        '`@2026-W05` ou `@2026W05` Trouver une semaine ISO.',
                        '`@2026-Q2` ou `@2026Q2` Trouver un trimestre civil.',
                        "`@13/02/2026` Formats numériques avec séparateurs (`@07022026` suit votre locale en cas d'ambiguïté).",
                        '`@2026-02-01..2026-02-07` Trouver une plage de jours inclusive (fins ouvertes supportées).',
                        '`@c:...` ou `@m:...` Cibler la date de création ou de modification.',
                        '`-@...` Exclure une correspondance de date.'
                    ]
                },
                omnisearch: {
                    title: 'Omnisearch',
                    items: [
                        "La requête est envoyée au plugin Omnisearch et suit la syntaxe de requête d'Omnisearch. Les jetons de recherche par filtre tels que `#tag`, `.property` et `@date` n'ont pas de signification particulière.",
                        'Lorsqu\'un dossier est sélectionné, `path:"<folder>/"` est ajouté à la requête afin qu\'Omnisearch cherche dans ce dossier et ses sous-dossiers. Les requêtes qui contiennent déjà `path:` sont envoyées telles quelles.',
                        'Omnisearch retourne au plus 50 résultats classés par pertinence. Les recherches avec plus de correspondances omettent les notes les moins bien classées.',
                        'Restreindre la recherche à des chemins de dossier avec des caractères non-ASCII nécessite Omnisearch 1.30.0 ou ultérieur. Les versions antérieures cherchent dans tout le coffre, puis les résultats sont filtrés par dossier.',
                        'Les requêtes de moins de 3 caractères peuvent être lentes dans les grands coffres.',
                        "Les aperçus de notes affichent les extraits Omnisearch au lieu du texte d'aperçu par défaut."
                    ]
                }
            }
        }
    },

    // Context menus
    contextMenu: {
        file: {
            openInNewTab: 'Ouvrir dans un nouvel onglet',
            openToRight: 'Ouvrir à droite',
            openInNewWindow: 'Ouvrir dans une nouvelle fenêtre',
            openMultipleInNewTabs: 'Ouvrir {count} notes dans de nouveaux onglets',
            openMultipleToRight: 'Ouvrir {count} notes à droite',
            openMultipleInNewWindows: 'Ouvrir {count} notes dans de nouvelles fenêtres',
            pinNote: 'Épingler la note',
            unpinNote: 'Désépingler la note',
            pinMultipleNotes: 'Épingler {count} notes',
            unpinMultipleNotes: 'Désépingler {count} notes',
            duplicateNote: 'Dupliquer la note',
            duplicateMultipleNotes: 'Dupliquer {count} notes',
            openVersionHistory: "Ouvrir l'historique des versions",
            revealInFolder: 'Afficher dans le dossier',
            revealInFinder: 'Afficher dans le Finder',
            showInExplorer: "Afficher dans l'explorateur système",
            openInDefaultApp: "Ouvrir dans l'application par défaut",
            renameNote: 'Renommer la note',
            deleteNote: 'Supprimer la note',
            deleteMultipleNotes: 'Supprimer {count} notes',
            moveNoteToFolder: 'Déplacer la note vers...',
            moveFileToFolder: 'Déplacer le fichier vers...',
            moveMultipleNotesToFolder: 'Déplacer {count} notes vers...',
            moveMultipleFilesToFolder: 'Déplacer {count} fichiers vers...',
            mergeNotes: 'Fusionner {count} notes...',
            mergeNotesInGroup: 'Fusionner les notes du groupe...',
            setManualSortGroupHeader: "Définir l'en-tête de groupe",
            changeManualSortGroupHeader: "Modifier l'en-tête de groupe",
            manualSortGroupHeader: {
                title: 'En-tête de groupe',
                copyStyle: "Copier le style d'en-tête",
                pasteStyle: "Coller le style d'en-tête",
                remove: "Supprimer l'en-tête de groupe"
            },
            addTag: 'Ajouter un mot-clé',
            addPropertyKey: 'Définir la propriété',
            removeTag: 'Supprimer le mot-clé',
            removeAllTags: 'Supprimer tous les mots-clés',
            changeIcon: "Changer l'icône",
            changeColor: 'Changer la couleur',
            // File-specific context menu items (non-markdown files)
            openMultipleFilesInNewTabs: 'Ouvrir {count} fichiers dans de nouveaux onglets',
            openMultipleFilesToRight: 'Ouvrir {count} fichiers à droite',
            openMultipleFilesInNewWindows: 'Ouvrir {count} fichiers dans de nouvelles fenêtres',
            pinFile: 'Épingler le fichier',
            unpinFile: 'Désépingler le fichier',
            pinMultipleFiles: 'Épingler {count} fichiers',
            unpinMultipleFiles: 'Désépingler {count} fichiers',
            duplicateFile: 'Dupliquer le fichier',
            duplicateMultipleFiles: 'Dupliquer {count} fichiers',
            renameFile: 'Renommer le fichier',
            deleteFile: 'Supprimer le fichier',
            setCalendarHighlight: 'Définir le surlignage',
            removeCalendarHighlight: 'Supprimer le surlignage',
            deleteMultipleFiles: 'Supprimer {count} fichiers'
        },
        folder: {
            newNote: 'Nouvelle note',
            newNoteFromTemplate: 'Nouvelle note depuis un modèle',
            newFolder: 'Nouveau dossier',
            newCanvas: 'Nouveau canevas',
            newBase: 'Nouvelle base',
            newDrawing: 'Nouveau dessin',
            newExcalidrawDrawing: 'Nouveau dessin Excalidraw',
            newTldrawDrawing: 'Nouveau dessin Tldraw',
            duplicateFolder: 'Dupliquer le dossier',
            searchInFolder: 'Rechercher dans le dossier',
            createFolderNote: 'Créer une note de dossier',
            setFolderTemplate: 'Définir le modèle de dossier...',
            changeFolderTemplate: 'Changer le modèle de dossier...',
            removeFolderTemplate: 'Retirer le modèle de dossier',
            detachFolderNote: 'Détacher la note de dossier',
            deleteFolderNote: 'Supprimer la note de dossier',
            changeIcon: "Changer l'icône",
            changeColor: 'Changer la couleur',
            changeBackground: 'Changer l’arrière-plan',
            excludeFolder: 'Masquer le dossier',
            unhideFolder: 'Afficher le dossier',
            hideRootFolder: 'Masquer le dossier racine',
            showRootFolder: 'Afficher le dossier racine',
            excludeFromDescendants: 'Masquer dans les dossiers parents',
            includeInDescendants: 'Afficher dans les dossiers parents',
            hiddenFromParentsIndicator: 'Masqué dans les listes des dossiers parents',
            moveFolder: 'Déplacer le dossier vers...',
            renameFolder: 'Renommer le dossier',
            deleteFolder: 'Supprimer le dossier'
        },
        tag: {
            changeIcon: "Changer l'icône",
            changeColor: 'Changer la couleur',
            changeBackground: 'Changer l’arrière-plan',
            showTag: 'Afficher le mot-clé',
            hideTag: 'Masquer le mot-clé'
        },
        property: {
            addKey: 'Configurer les clés de propriété',
            renameKey: 'Renommer la propriété',
            deleteKey: 'Supprimer la propriété'
        },
        navigation: {
            addSeparator: 'Ajouter un séparateur',
            removeSeparator: 'Supprimer le séparateur'
        },
        copy: {
            title: 'Copier',
            name: 'nom',
            noteLink: 'lien vers la note',
            fileLink: 'lien vers le fichier',
            noteLinkAsFootnote: 'lien vers la note en note de bas de page',
            fileLinkAsFootnote: 'lien vers le fichier en note de bas de page',
            noteEmbed: 'intégration de la note',
            fileEmbed: 'intégration du fichier',
            obsidianUrl: 'URL Obsidian',
            pathFromVaultFolder: 'chemin depuis le dossier du coffre',
            pathFromSystemRoot: 'chemin depuis la racine du système'
        },
        style: {
            title: 'Style',
            copy: 'Copier le style',
            paste: 'Coller le style',
            removeIcon: "Supprimer l'icône",
            removeColor: 'Supprimer la couleur',
            removeBackground: "Supprimer l'arrière-plan",
            clear: 'Effacer le style'
        }
    },

    // Folder appearance menu
    folderAppearance: {
        appearance: 'Apparence',
        sortBy: 'Trier par',
        standardPreset: 'Standard',
        compactPreset: 'Compact',
        defaultSuffix: '(par défaut)',
        defaultLabel: 'Par défaut',
        titleRows: {
            label: 'Lignes de titre',
            option: (rows: number) => `${rows} ligne${rows === 1 ? '' : 's'} de titre`
        },
        previewRows: {
            label: "Lignes d'aperçu",
            none: 'Aucun',
            option: (rows: number) => `${rows} ligne${rows === 1 ? '' : 's'} d'aperçu`
        },
        groupBy: 'Grouper par',
        tags: 'Mots-clés',
        properties: 'Propriétés',
        tasks: 'Tâches',
        date: 'Date',
        parentFolder: 'Dossier parent',
        textCount: {
            label: 'Comptage du texte',
            options: {
                none: 'Aucun',
                words: 'Mots',
                characters: 'Caractères',
                both: 'Mots et caractères'
            }
        },
        resetAppearance: 'Réinitialiser l’apparence',
        openPluginSettings: 'Ouvrir les paramètres du plugin…'
    },

    // Modal dialogs
    modals: {
        bulkApply: {
            applyButton: 'Appliquer',
            applySortAndGroupTitle: (target: string) => `Appliquer le tri et le regroupement aux ${target} ?`,
            applyAppearanceTitle: (target: string) => `Appliquer l'apparence aux ${target} ?`,
            resetAppearanceTitle: (target: string) => `Réinitialiser l’apparence dans les ${target} ?`,
            applyAppearanceMessage: (count: number, replacedCount: number) =>
                `L’apparence changera pour ${count} ${count === 1 ? 'élément' : 'éléments'}. Apparences personnalisées existantes remplacées : ${replacedCount}. Les préférences d’apparence enregistrées sont copiées une seule fois ; le tri et le regroupement sont conservés. Les changements futurs et les nouveaux descendants ne sont pas liés.`,
            resetAppearanceMessage: (count: number) =>
                `L’apparence sera réinitialisée pour ${count} ${count === 1 ? 'élément' : 'éléments'}. Le tri et le regroupement sont conservés. Cette modification est ponctuelle ; les changements futurs et les nouveaux descendants ne sont pas liés.`,
            affectedCountMessage: (count: number) => `Remplacements existants qui seront modifiés : ${count}.`
        },
        manualSortConfirm: {
            propertySortTitle: 'Utiliser le tri manuel ?',
            propertySortMessage: (property: string, count: number) =>
                `Ceci bascule la vue actuelle sur le tri manuel en utilisant « ${property} ». La modification de l'ordre écrit des valeurs numériques dans cette propriété sur ${count} ${count === 1 ? 'note' : 'notes'} au besoin.`,
            propertySortConfirmButton: 'Utiliser le tri manuel',
            removePropertyTitle: 'Supprimer la propriété de tri ?',
            removePropertyMessage: (property: string, count: number) =>
                `Ceci supprime « ${property} » de ${count} ${count === 1 ? 'note' : 'notes'} dans la liste actuelle. L'ordre de tri manuel sera effacé pour ces notes.`,
            removePropertyConfirmButton: 'Supprimer la propriété',
            compactTitle: 'Compacter les valeurs numériques ?',
            compactMessage: (count: number) =>
                `Cette réorganisation nécessite plus d'espace numérique. ${count} ${count === 1 ? 'note recevra' : 'notes recevront'} de nouvelles valeurs numériques.`,
            compactConfirmButton: 'Compacter les valeurs numériques'
        },
        manualSortGroupHeader: {
            title: "Définir l'en-tête de groupe",
            titleLabel: 'Titre',
            placeholder: 'En-tête de groupe',
            icon: 'Icône',
            color: 'Couleur',
            wordCount: 'Afficher le nombre de mots',
            wordCountTarget: 'Nombre de mots cible',
            wordCountTargetPlaceholder: '10 000',
            wordCountTargetDescription:
                'Lorsque ce champ est vide, l’objectif du groupe utilise la propriété cible définie dans Paramètres > Affichage des fichiers > Nombre de mots et de caractères. Remplacez-la en définissant une valeur cible pour ce groupe.',
            description: "Personnalisez l'en-tête de groupe pour cette note. Laissez le titre vide pour supprimer l'en-tête."
        },
        mergeNotes: {
            title: 'Fusionner les notes',
            summary: 'Créer une note à partir de {count} notes dans {folder}.',
            frontmatterRule: 'Le frontmatter de la première note est conservé. Le frontmatter des autres notes est supprimé.',
            crossFolderWarning:
                'Les notes sources se trouvent dans des dossiers différents. Les liens relatifs et les intégrations peuvent ne plus fonctionner dans la note fusionnée.',
            outputName: 'Nom de sortie',
            outputNameDesc: 'La note fusionnée est créée dans le dossier affiché ci-dessus.',
            outputNamePlaceholder: 'Notes fusionnées',
            separator: 'Séparateur',
            separatorDesc: 'Inséré entre les notes.',
            separatorOptions: {
                none: 'Aucun',
                blankLine: 'Ligne vide',
                horizontalRule: 'Ligne horizontale',
                heading: 'Titre avec le titre de la note'
            },
            moveSourcesToTrash: 'Déplacer les notes sources vers la corbeille après la fusion',
            mergeButton: 'Fusionner'
        },
        navRainbowThemes: {
            title: 'Thèmes arc-en-ciel',
            builtInHeading: 'Thèmes intégrés',
            customHeading: 'Thèmes personnalisés',
            noCustomThemes: 'Dupliquez un thème intégré ou créez un nouveau thème.',
            newTheme: 'Nouveau thème',
            defaultName: 'Thème personnalisé',
            copyName: (name: string) => `${name} (copie)`,
            duplicate: 'Dupliquer',
            edit: 'Modifier',
            deleteTitle: 'Supprimer le thème arc-en-ciel',
            deleteMessage: (name: string) => `Supprimer « ${name} » ? Les sections qui l'utilisent passent à « Aucun ».`,
            builtInNames: {
                rainbow: 'Arc-en-ciel',
                'color-cycle': 'Cycle de couleurs',
                pastel: 'Pastel',
                fire: 'Feu',
                ice: 'Glace',
                ocean: 'Océan',
                forest: 'Forêt',
                sunset: 'Coucher de soleil',
                '70s': 'Années 70',
                '80s': 'Années 80'
            }
        },
        navRainbowThemeEditor: {
            newTitle: 'Nouveau thème arc-en-ciel',
            editTitle: 'Modifier le thème arc-en-ciel',
            name: 'Nom',
            transitionStyle: {
                name: 'Style de transition',
                desc: 'Interpolation utilisée entre les couleurs.',
                options: {
                    hue: 'Teinte',
                    rgb: 'RGB'
                }
            },
            consistentBrightness: {
                name: 'Luminosité uniforme entre les teintes',
                desc: 'Interpole la luminosité entre les couleurs lors des transitions de teinte.'
            },
            separateDarkColors: {
                name: 'Couleurs séparées pour les modes clair et sombre',
                desc: 'Utiliser des couleurs différentes pour le mode clair et le mode sombre.'
            },
            colors: 'Couleurs',
            addColor: 'Ajouter une couleur',
            removeColor: 'Supprimer la couleur',
            reverseColors: 'Inverser les couleurs',
            colorStop: (index: number) => `Couleur ${index}`,
            position: 'Position',
            preview: 'Aperçu',
            previewItem: (index: number) => `Dossier ${index}`
        },
        iconPicker: {
            searchPlaceholder: 'Rechercher des icônes...',
            recentlyUsedHeader: 'Récemment utilisées',
            emptyStateSearch: 'Commencez à taper pour rechercher des icônes',
            emptyStateNoResults: 'Aucune icône trouvée',
            showingResultsInfo: 'Affichage de 50 résultats sur {count}. Tapez plus pour affiner.',
            emojiInstructions: "Tapez ou collez n'importe quel emoji pour l'utiliser comme icône",
            removeIcon: "Supprimer l'icône",
            removeFromRecents: 'Supprimer des récents',
            allTabLabel: 'Tous'
        },
        fileIconRuleEditor: {
            addRuleAria: 'Ajouter une règle'
        },
        interfaceIcons: {
            title: "Icônes de l'interface",
            fileItemsSection: 'Éléments de fichier',
            items: {
                'nav-shortcuts': 'Raccourcis',
                'nav-recent-files': 'Fichiers récents',
                'nav-expand-all': 'Tout déplier',
                'nav-collapse-all': 'Tout replier',
                'nav-calendar': 'Calendrier',
                'nav-tree-expand': "Chevron d'arbre : déplier",
                'nav-tree-collapse': "Chevron d'arbre : replier",
                'nav-hidden-items': 'Éléments cachés',
                'nav-root-reorder': 'Réorganiser les dossiers racine',
                'nav-new-folder': 'Nouveau dossier',
                'nav-show-single-pane': 'Afficher le panneau unique',
                'nav-show-dual-pane': 'Afficher les panneaux doubles',
                'nav-profile-chevron': 'Chevron du menu profil',
                'list-search': 'Recherche',
                'list-reveal-file': 'Révéler le fichier',
                'list-descendants': 'Notes des sous-dossiers',
                'list-expand-all': 'Déplier tous les groupes',
                'list-collapse-all': 'Replier tous les groupes',
                'list-sort-ascending': 'Ordre de tri : croissant',
                'list-sort-descending': 'Ordre de tri : décroissant',
                'list-sort-modified': 'Trier par date de modification',
                'list-sort-created': 'Trier par date de création',
                'list-sort-title': 'Trier par titre',
                'list-sort-filename': 'Trier par nom de fichier',
                'list-sort-property': 'Trier par propriété',
                'list-appearance': "Changer l'apparence",
                'list-new-note': 'Nouvelle note',
                'list-pinned': 'Notes épinglées',
                'nav-folder-open': 'Dossier ouvert',
                'nav-folder-closed': 'Dossier fermé',
                'nav-tags': 'Mots-clés',
                'nav-tag': 'Mot-clé',
                'nav-properties': 'Propriétés',
                'nav-property': 'Propriété',
                'nav-property-value': 'Valeur',
                'file-unfinished-task': 'Tâches',
                'file-word-count': 'Nombre de mots',
                'file-character-count': 'Nombre de caractères'
            }
        },
        colorPicker: {
            currentColor: 'Actuelle',
            newColor: 'Nouvelle',
            paletteDefault: 'Par défaut',
            paletteCustom: 'Personnalisé',
            copyColors: 'Copier la couleur',
            colorsCopied: 'Couleur copiée dans le presse-papiers',
            pasteColors: 'Coller la couleur',
            pasteClipboardError: 'Impossible de lire le presse-papiers',
            pasteInvalidFormat: 'Valeur de couleur hexadécimale attendue',
            colorsPasted: 'Couleur collée avec succès',
            resetUserColors: 'Effacer les couleurs personnalisées',
            clearCustomColorsConfirm: 'Supprimer toutes les couleurs personnalisées ?',
            userColorSlot: 'Couleur {slot}',
            recentColors: 'Couleurs récentes',
            clearRecentColors: 'Effacer les couleurs récentes',
            removeRecentColor: 'Supprimer la couleur',
            apply: 'Appliquer',
            pickerLabel: 'Sélecteur',
            hexLabel: 'HEX',
            hexInputLabel: 'Valeur de couleur hexadécimale',
            saturationValueArea: 'Saturation et luminosité',
            hueSlider: 'Teinte',
            alphaSlider: 'Transparence'
        },
        appearance: {
            tabIcon: 'Icône',
            tabColor: 'Couleur',
            tabBackground: 'Arrière-plan',
            resetIcon: "Supprimer l'icône",
            resetColor: 'Supprimer la couleur',
            resetBackground: "Supprimer l'arrière-plan",
            clear: 'Effacer le style',
            apply: 'Appliquer'
        },
        selectVaultProfile: {
            title: 'Sélectionner le profil du coffre',
            currentBadge: 'Actif',
            emptyState: 'Aucun profil de coffre disponible.'
        },
        tagOperation: {
            renameTitle: 'Renommer le mot-clé {tag}',
            deleteTitle: 'Supprimer le mot-clé {tag}',
            newTagPrompt: 'Nouveau nom de mot-clé',
            newTagPlaceholder: 'Saisir le nouveau nom de mot-clé',
            renameWarning: 'Renommer le mot-clé {oldTag} modifiera {count} {files}.',
            deleteWarning: 'Supprimer le mot-clé {tag} modifiera {count} {files}.',
            modificationWarning: 'Cela mettra à jour les dates de modification des fichiers.',
            affectedFiles: 'Fichiers affectés :',
            andMore: '...et {count} de plus',
            confirmRename: 'Renommer le mot-clé',
            renameUnchanged: '{tag} inchangé',
            renameNoChanges: '{oldTag} → {newTag} ({countLabel})',
            renameBatchNotFinalized:
                "Renommés {renamed}/{total}. Non mis à jour : {notUpdated}. Les métadonnées et raccourcis n'ont pas été mis à jour.",
            invalidTagName: 'Entrez un nom de mot-clé valide.',
            descendantRenameError: 'Impossible de déplacer un mot-clé dans lui-même ou un descendant.',
            confirmDelete: 'Supprimer le mot-clé',
            deleteBatchNotFinalized:
                "Supprimés de {removed}/{total}. Non mis à jour : {notUpdated}. Les métadonnées et raccourcis n'ont pas été mis à jour.",
            checkConsoleForDetails: 'Consultez la console pour plus de détails.',
            file: 'fichier',
            files: 'fichiers',
            inlineParsingWarning: {
                title: 'Compatibilité des mots-clés en ligne',
                message:
                    "{tag} contient des caractères qu'Obsidian ne peut pas analyser dans les mots-clés en ligne. Les mots-clés du frontmatter ne sont pas affectés.",
                confirm: 'Utiliser quand même'
            }
        },
        propertyOperation: {
            renameTitle: 'Renommer la propriété {property}',
            deleteTitle: 'Supprimer la propriété {property}',
            newKeyPrompt: 'Nouveau nom de propriété',
            newKeyPlaceholder: 'Saisir le nouveau nom de propriété',
            renameWarning: 'Renommer la propriété {property} modifiera {count} {files}.',
            renameConflictWarning:
                'La propriété {newKey} existe déjà dans {count} {files}. Renommer {oldKey} remplacera les valeurs existantes de {newKey}.',
            deleteWarning: 'Supprimer la propriété {property} modifiera {count} {files}.',
            confirmRename: 'Renommer la propriété',
            confirmDelete: 'Supprimer la propriété',
            renameNoChanges: '{oldKey} → {newKey} (aucun changement)',
            renameSettingsUpdateFailed: 'Propriété {oldKey} → {newKey} renommée. Échec de la mise à jour des paramètres.',
            deleteSingleSuccess: 'Propriété {property} supprimée de 1 note',
            deleteMultipleSuccess: 'Propriété {property} supprimée de {count} notes',
            deleteSettingsUpdateFailed: 'Propriété {property} supprimée. Échec de la mise à jour des paramètres.',
            invalidKeyName: 'Saisissez un nom de propriété valide.'
        },
        fileSystem: {
            newFolderTitle: 'Nouveau dossier',
            renameFolderTitle: 'Renommer le dossier',
            renameFileTitle: 'Renommer le fichier',
            deleteFolderTitle: 'Supprimer « {name} » ?',
            deleteFileTitle: 'Supprimer « {name} » ?',
            deleteFileAttachmentsTitle: 'Supprimer les pièces jointes ?',
            moveFileConflictTitle: 'Conflit de déplacement',
            folderNamePrompt: 'Entrez le nom du dossier :',
            hideInOtherVaultProfiles: 'Masquer dans les autres profils du coffre',
            renamePrompt: 'Entrez le nouveau nom :',
            renameVaultTitle: "Changer le nom d'affichage du coffre",
            renameVaultPrompt: "Entrez un nom d'affichage personnalisé (laissez vide pour utiliser le nom par défaut) :",
            deleteFolderConfirm: 'Êtes-vous sûr de vouloir supprimer ce dossier et tout son contenu ?',
            deleteFileConfirm: 'Êtes-vous sûr de vouloir supprimer ce fichier ?',
            deleteFileAttachmentsDescriptionSingle: "Cette pièce jointe n'est plus utilisée dans aucune note. Voulez-vous la supprimer ?",
            deleteFileAttachmentsDescriptionMultiple:
                'Ces pièces jointes ne sont plus utilisées dans aucune note. Voulez-vous les supprimer ?',
            deleteFileAttachmentsViewFileTreeAriaLabel: 'Arborescence',
            deleteFileAttachmentsViewGalleryAriaLabel: 'Galerie',
            moveFileConflictDescriptionSingle: 'Un conflit de fichier a été trouvé dans « {folder} ».',
            moveFileConflictDescriptionMultiple: '{count} conflits de fichiers ont été trouvés dans « {folder} ».',
            moveFileConflictAffectedFiles: 'Fichiers concernés',
            moveFileConflictItem: '« {name} » -> « {suggested} »{renameOnly}',
            moveFileConflictRenameOnly: '(renommer uniquement)',
            moveFileConflictRename: 'Renommer',
            moveFileConflictOverwrite: 'Écraser',
            removeAllTagsTitle: 'Supprimer tous les mots-clés',
            removeAllTagsFromNote: 'Êtes-vous sûr de vouloir supprimer tous les mots-clés de cette note ?',
            removeAllTagsFromNotes: 'Êtes-vous sûr de vouloir supprimer tous les mots-clés de {count} notes ?'
        },
        folderNoteType: {
            title: 'Sélectionner le type de note de dossier',
            folderLabel: 'Dossier : {name}'
        },
        folderSuggest: {
            placeholder: (name: string) => `Déplacer ${name} vers le dossier...`,
            multipleFilesLabel: (count: number) => `${count} fichiers`,
            navigatePlaceholder: 'Naviguer vers le dossier...',
            instructions: {
                navigate: 'pour naviguer',
                move: 'pour déplacer',
                select: 'pour sélectionner',
                dismiss: 'pour annuler'
            }
        },
        homepage: {
            placeholder: 'Rechercher des fichiers...',
            instructions: {
                navigate: 'pour naviguer',
                select: 'pour définir la page d’accueil',
                dismiss: 'pour annuler'
            }
        },
        templateCommand: {
            titleAdd: 'Ajouter une commande',
            titleEdit: 'Modifier la commande',
            name: 'Nom de la commande',
            namePlaceholder: 'Nouvelle note de réunion',
            template: 'Modèle',
            templateDesc: "Facultatif. Sans modèle, le modèle de dossier du dossier cible s'applique s'il est défini.",
            templatePlaceholder: 'Modèles/Réunion.md',
            fileNameFormat: 'Format du nom de fichier',
            fileNameFormatDesc:
                "Les jetons tels que {{date:YYYYMMDD}} et {{prompt:Titre}} sont remplacés à l'exécution de la commande. Chaque invite demande une valeur, et la même étiquette dans le modèle reçoit la même valeur. {{number}} vaut un de plus que le numéro le plus élevé utilisé par les notes du dossier ayant le même motif de nom, et {{number:00}} le complète avec des zéros. Le modèle peut aussi utiliser {{number}}, et {{title}} insère le nom de fichier généré.",
            fileNameFormatPlaceholder: '{{date:YYYYMMDD}} {{prompt:Titre}}',
            location: 'Emplacement',
            folder: 'Dossier',
            folderPlaceholder: 'Réunions',
            icon: 'Icône',
            placement: 'Bouton',
            placementNone: 'Aucun',
            placementRibbon: 'Ruban',
            placementTabBar: "Barre d'onglets"
        },
        templateFile: {
            placeholder: 'Rechercher des modèles...',
            instructions: {
                navigate: 'pour naviguer',
                select: 'pour sélectionner le modèle',
                dismiss: 'pour annuler'
            }
        },
        navigationBanner: {
            placeholder: 'Rechercher des images...',
            svgMissingDimensions: 'Le fichier SVG sélectionné ne définit ni largeur, ni hauteur, ni viewBox.',
            instructions: {
                navigate: 'pour naviguer',
                select: 'pour définir la bannière',
                dismiss: 'pour annuler'
            }
        },
        tagSuggest: {
            navigatePlaceholder: 'Naviguer vers le mot-clé...',
            addPlaceholder: 'Rechercher un mot-clé à ajouter...',
            removePlaceholder: 'Sélectionner le mot-clé à supprimer...',
            createNewTag: 'Créer un nouveau mot-clé : #{tag}',
            instructions: {
                navigate: 'pour naviguer',
                select: 'pour sélectionner',
                dismiss: 'pour annuler',
                add: 'pour ajouter le mot-clé',
                remove: 'pour supprimer le mot-clé'
            }
        },
        propertySuggest: {
            placeholder: 'Sélectionner une clé de propriété...',
            navigatePlaceholder: 'Naviguer vers la propriété...',
            instructions: {
                navigate: 'pour naviguer',
                select: 'pour ajouter la propriété',
                dismiss: 'pour annuler'
            }
        },
        propertyKeyVisibility: {
            title: 'Visibilité des clés de propriété',
            description:
                "Contrôlez où les valeurs de propriété sont affichées. Les colonnes correspondent au panneau de navigation, au panneau de liste et au menu contextuel du fichier. Utilisez la rangée du bas pour basculer toutes les rangées d'une colonne.",
            searchPlaceholder: 'Rechercher des clés de propriété...',
            propertyColumnLabel: 'Propriété',
            showInNavigation: 'Afficher dans la navigation',
            showInList: 'Afficher dans la liste',
            showInFileMenu: 'Afficher dans le menu du fichier',
            toggleAllInNavigation: 'Tout basculer dans la navigation',
            toggleAllInList: 'Tout basculer dans la liste',
            toggleAllInFileMenu: 'Tout basculer dans le menu du fichier',
            applyButton: 'Appliquer',
            emptyState: 'Aucune clé de propriété trouvée.'
        },
        welcome: {
            title: 'Bienvenue dans {pluginName}',
            introText:
                'Bonjour et bienvenue dans Notebook Navigator, un explorateur de fichiers et un calendrier améliorés pour Obsidian. Avant de commencer, je vous recommande vraiment de regarder au moins les trois premiers chapitres de la vidéo ci-dessous, Mastering Notebook Navigator. Ils vous présentent le fonctionnement des deux panneaux et vous permettront de prendre rapidement vos repères.',
            continueText:
                "Ensuite, si vous avez encore dix minutes, poursuivez avec les chapitres sur la configuration initiale et l'utilisation quotidienne. Vous aurez ainsi tout ce qu'il faut pour commencer, puis vous pourrez revenir plus tard pour découvrir les détails. Vous trouverez un lien vers la vidéo en haut des paramètres de Notebook Navigator.",
            thanksText: 'Amusez-vous bien avec Notebook Navigator !',
            videoAlt: 'Maîtriser Notebook Navigator 3',
            openVideoButton: 'Lire la vidéo',
            closeButton: 'Peut-être plus tard'
        }
    },

    // File system operations
    fileSystem: {
        errors: {
            createFolder: 'Échec de la création du dossier : {error}',
            createFile: 'Échec de la création du fichier : {error}',
            renameFolder: 'Échec du renommage du dossier : {error}',
            renameFolderNoteConflict: 'Impossible de renommer : « {name} » existe déjà dans ce dossier',
            renameFile: 'Échec du renommage du fichier : {error}',
            deleteFolder: 'Échec de la suppression du dossier : {error}',
            deleteFile: 'Échec de la suppression du fichier : {error}',
            deleteAttachments: 'Échec de la suppression des pièces jointes : {error}',
            mergeNotes: 'Échec de la fusion des notes : {error}',
            mergeNotesOpenOutput:
                'La note fusionnée a été créée sous le nom {name}, mais elle n’a pas pu être ouverte : {error}. Les notes sources n’ont pas été modifiées.',
            mergeNotesOpenSkipped: 'Une autre demande d’ouverture de fichier a pris la priorité.',
            mergeNotesTrashSources: 'Note fusionnée créée. Échec du déplacement de {count} notes sources vers la corbeille.',
            duplicateNote: 'Échec de la duplication de la note : {error}',
            duplicateFolder: 'Échec de la duplication du dossier : {error}',
            openVersionHistory: "Échec de l'ouverture de l'historique des versions : {error}",
            versionHistoryNotFound: "Commande d'historique des versions introuvable. Assurez-vous qu'Obsidian Sync est activé.",
            revealInExplorer: "Échec de l'affichage du fichier dans l'explorateur système : {error}",
            openInDefaultApp: "Échec de l'ouverture dans l'application par défaut : {error}",
            openInDefaultAppNotAvailable: "L'ouverture dans l'application par défaut n'est pas disponible sur cette plateforme",
            folderNoteAlreadyExists: 'La note de dossier existe déjà',
            folderAlreadyExists: 'Le dossier « {name} » existe déjà',
            folderNotesDisabled: 'Activez les notes de dossier dans les paramètres pour convertir des fichiers',
            folderNoteAlreadyLinked: 'Ce fichier agit déjà comme une note de dossier',
            folderNoteNotFound: 'Aucune note de dossier dans le dossier sélectionné',
            folderNoteUnsupportedExtension: 'Extension de fichier non prise en charge : {extension}',
            folderNoteMoveFailed: 'Échec du déplacement du fichier pendant la conversion : {error}',
            folderNoteRenameConflict: 'Un fichier nommé « {name} » existe déjà dans le dossier',
            folderNoteConversionFailed: 'Échec de la conversion du fichier en note de dossier',
            folderNoteConversionFailedWithReason: 'Échec de la conversion du fichier en note de dossier : {error}',
            folderNoteOpenFailed: "Fichier converti mais échec de l'ouverture de la note de dossier : {error}",
            failedToDeleteFile: 'Échec de la suppression de {name} : {error}',
            failedToDeleteMultipleFiles: 'Échec de la suppression de {count} fichiers',
            versionHistoryNotAvailable: "Service d'historique des versions non disponible",
            drawingAlreadyExists: 'Un dessin avec ce nom existe déjà',
            failedToCreateDrawing: 'Échec de la création du dessin',
            noFolderSelected: 'Aucun dossier sélectionné dans Notebook Navigator',
            noFileSelected: 'Aucun fichier sélectionné'
        },
        warnings: {
            linkBreakingNameCharacters: 'Ce nom contient des caractères qui cassent les liens Obsidian : #, |, ^, %%, [[, ]].',
            forbiddenNameCharactersAllPlatforms: 'Les noms ne peuvent pas commencer par un point ni contenir : ou /.',
            forbiddenNameCharactersWindows: 'Les caractères réservés à Windows ne sont pas autorisés : <, >, ", \\, |, ?, *.'
        },
        notices: {
            folderExcludedFromDescendants: 'Masqué dans les listes des dossiers parents : {name}',
            folderIncludedInDescendants: 'Affiché dans les listes des dossiers parents : {name}',
            mergeNotes: '{count} notes fusionnées dans {name}'
        },
        notifications: {
            deletedMultipleFiles: '{count} fichiers supprimés',
            movedMultipleFiles: '{count} fichiers déplacés vers {folder}',
            folderNoteConversionSuccess: 'Fichier converti en note de dossier dans « {name} »',
            folderMoved: 'Dossier « {name} » déplacé',
            deepLinkCopied: 'URL Obsidian copiée dans le presse-papiers',
            nameCopied: 'Nom copié dans le presse-papiers',
            pathCopied: 'Chemin copié dans le presse-papiers',
            relativePathCopied: 'Chemin relatif copié dans le presse-papiers',
            linkCopied: 'Lien copié dans le presse-papiers',
            footnoteLinkCopied: 'Lien de note de bas de page copié dans le presse-papiers',
            embedLinkCopied: "Lien d'intégration copié dans le presse-papiers",
            tagAddedToNote: 'Mot-clé ajouté à 1 note',
            tagAddedToNotes: 'Mot-clé ajouté à {count} notes',
            tagRemovedFromNote: 'Mot-clé supprimé de 1 note',
            tagRemovedFromNotes: 'Mot-clé supprimé de {count} notes',
            tagsClearedFromNote: 'Tous les mots-clés supprimés de 1 note',
            tagsClearedFromNotes: 'Tous les mots-clés supprimés de {count} notes',
            noTagsToRemove: 'Aucun mot-clé à supprimer',
            noFilesSelected: 'Aucun fichier sélectionné',
            mergeNotesRequireMultipleMarkdown: 'Sélectionnez au moins deux notes Markdown à fusionner',
            tagOperationsNotAvailable: 'Opérations de mots-clés non disponibles',
            propertyOperationsNotAvailable: 'Opérations de propriétés non disponibles',
            tagsRequireMarkdown: 'Les mots-clés ne sont pris en charge que sur les notes Markdown',
            propertiesRequireMarkdown: 'Les propriétés ne sont prises en charge que sur les notes Markdown',
            propertySetOnNote: 'Propriété mise à jour sur 1 note',
            propertySetOnNotes: 'Propriété mise à jour sur {count} notes',
            manualSortPropertyRemovedFromNote: 'Propriété de tri supprimée de 1 note',
            manualSortPropertyRemovedFromNotes: 'Propriété de tri supprimée de {count} notes',
            iconPackDownloaded: '{provider} téléchargé',
            iconPackUpdated: '{provider} mis à jour ({version})',
            iconPackRemoved: '{provider} supprimé',
            iconPackLoadFailed: 'Échec du chargement de {provider}',
            hiddenFileReveal: "Le fichier est masqué. Activer « Afficher les éléments masqués » pour l'afficher"
        },
        confirmations: {
            deleteMultipleFiles: 'Voulez-vous vraiment supprimer {count} fichiers ?',
            deleteConfirmation: 'Cette action ne peut pas être annulée.'
        },
        defaultNames: {
            untitled: 'Sans titre'
        }
    },

    // Drag and drop operations
    dragDrop: {
        errors: {
            cannotMoveIntoSelf: 'Impossible de déplacer un dossier dans lui-même ou un sous-dossier.',
            itemAlreadyExists: 'Un élément nommé « {name} » existe déjà à cet emplacement.',
            failedToMove: 'Échec du déplacement : {error}',
            failedToCopy: 'Échec de la copie de « {name} » : {error}',
            failedToAddTag: "Échec de l'ajout du mot-clé « {tag} »",
            failedToSetProperty: 'Échec de la mise à jour de la propriété : {error}',
            failedToClearTags: 'Échec de la suppression des mots-clés',
            failedToMoveFolder: 'Échec du déplacement du dossier « {name} »',
            failedToImportFiles: "Échec de l'importation : {names}"
        },
        notifications: {
            filesAlreadyExist: '{count} fichiers existent déjà dans la destination',
            filesAlreadyHaveTag: '{count} fichiers ont déjà ce mot-clé ou un plus spécifique',
            filesAlreadyHaveProperty: '{count} fichiers possèdent déjà cette propriété',
            noTagsToClear: 'Aucun mot-clé à supprimer',
            fileImported: '1 fichier importé',
            filesImported: '{count} fichiers importés',
            fileCopied: '1 fichier copié',
            filesCopied: '{count} fichiers copiés'
        }
    },

    // Date grouping
    dateGroups: {
        future: 'Futur',
        today: "Aujourd'hui",
        yesterday: 'Hier',
        previous7Days: '7 derniers jours',
        previous30Days: '30 derniers jours'
    },

    // Plugin commands
    commands: {
        open: 'Ouvrir', // Command palette: Opens the Notebook Navigator view (English: Open)
        toggleLeftSidebar: 'Basculer la barre latérale gauche', // Command palette: Toggles left sidebar, opening Notebook Navigator when uncollapsing (English: Toggle left sidebar)
        openHomepage: "Ouvrir la page d'accueil", // Command palette: Opens the Notebook Navigator view and loads the homepage file (English: Open homepage)
        openDailyNote: 'Ouvrir la note quotidienne',
        openWeeklyNote: 'Ouvrir la note hebdomadaire',
        openMonthlyNote: 'Ouvrir la note mensuelle',
        openQuarterlyNote: 'Ouvrir la note trimestrielle',
        openYearlyNote: 'Ouvrir la note annuelle',
        openNextPeriodicNote: 'Ouvrir la note périodique suivante',
        openPreviousPeriodicNote: 'Ouvrir la note périodique précédente',
        openParentPeriodicNote: 'Ouvrir la note périodique parente',
        revealFile: 'Révéler le fichier', // Command palette: Reveals and selects the currently active file in the navigator (English: Reveal file)
        search: 'Rechercher', // Command palette: Toggle search in the file list (English: Search)
        searchVaultRoot: 'Rechercher dans tout le coffre', // Command palette: Selects the vault root folder and focuses search with subfolders included (English: Search whole vault)
        toggleDualPane: 'Basculer la disposition à double panneau', // Command palette: Toggles between single-pane and dual-pane layout (English: Toggle dual pane layout)
        toggleDualPaneOrientation: "Basculer l'orientation du double panneau", // Command palette: Toggles dual-pane orientation between horizontal and vertical (English: Toggle dual pane orientation)
        toggleCalendar: 'Afficher/masquer le calendrier', // Command palette: Toggles showing the calendar overlay in the navigation pane (English: Toggle calendar)
        selectVaultProfile: 'Sélectionner le profil du coffre', // Command palette: Opens a modal to choose a different vault profile (English: Switch vault profile)
        selectVaultProfile1: 'Sélectionner le profil du coffre 1', // Command palette: Activates the first vault profile without opening the modal (English: Select vault profile 1)
        selectVaultProfile2: 'Sélectionner le profil du coffre 2', // Command palette: Activates the second vault profile without opening the modal (English: Select vault profile 2)
        selectVaultProfile3: 'Sélectionner le profil du coffre 3', // Command palette: Activates the third vault profile without opening the modal (English: Select vault profile 3)
        deleteFile: 'Supprimer les fichiers', // Command palette: Deletes the currently active file (English: Delete file)
        createNewNote: 'Créer une nouvelle note', // Command palette: Creates a new note in the currently selected folder (English: Create new note)
        createNewNoteFromTemplate: 'Nouvelle note depuis un modèle', // Command palette: Creates a new note from a template in the currently selected folder (English: Create new note from template)
        moveFiles: 'Déplacer les fichiers', // Command palette: Move selected files to another folder (English: Move files)
        mergeNotes: 'Fusionner les notes', // Command palette: Creates one note from selected Markdown notes (English: Merge notes)
        selectNextFile: 'Sélectionner le fichier suivant', // Command palette: Selects the next file in the current view (English: Select next file)
        selectPreviousFile: 'Sélectionner le fichier précédent', // Command palette: Selects the previous file in the current view (English: Select previous file)
        navigateBack: 'Naviguer en arrière',
        navigateForward: 'Naviguer en avant',
        convertToFolderNote: 'Convertir en note de dossier', // Command palette: Converts the active file into a folder note with a new folder (English: Convert to folder note)
        setAsFolderNote: 'Définir comme note de dossier', // Command palette: Renames the active file to its folder note name (English: Set as folder note)
        detachFolderNote: 'Détacher la note de dossier', // Command palette: Renames the active folder note to a new name (English: Detach folder note)
        pinAllFolderNotes: 'Épingler toutes les notes de dossier', // Command palette: Pins all folder notes to shortcuts (English: Pin all folder notes)
        navigateToFolder: 'Naviguer vers le dossier', // Command palette: Navigate to a folder using fuzzy search (English: Navigate to folder)
        navigateToTag: 'Naviguer vers le mot-clé', // Command palette: Navigate to a tag using fuzzy search (English: Navigate to tag)
        navigateToProperty: 'Naviguer vers la propriété', // Command palette: Navigate to a property key or value using fuzzy search (English: Navigate to property)
        addShortcut: 'Ajouter aux raccourcis', // Command palette: Adds or removes the current file, folder, tag, or property from shortcuts (English: Add to shortcuts)
        openShortcut: 'Ouvrir le raccourci {number}',
        toggleDescendants: 'Basculer les descendants', // Command palette: Toggles showing notes from descendants (English: Toggle descendants)
        toggleHidden: 'Basculer les dossiers, mots-clés et notes masqués', // Command palette: Toggles showing hidden items (English: Toggle hidden items)
        toggleTagSort: 'Basculer le tri des mots-clés', // Command palette: Toggles between alphabetical and frequency tag sorting (English: Toggle tag sort order)
        toggleTagsBySelection: 'Basculer les mots-clés par sélection',
        togglePropertiesBySelection: 'Basculer les propriétés par sélection',
        toggleCompactMode: 'Basculer le mode compact', // Command palette: Toggles list mode between standard and compact (English: Toggle compact mode)
        togglePinnedSection: 'Basculer la section épinglée',
        collapseExpand: 'Replier / déplier tous les éléments de navigation', // Command palette: Collapse or expand all folders and tags (English: Collapse / expand all navigation items)
        collapseExpandListGroups: 'Replier / déplier tous les groupes de la liste',
        collapseExpandSelectedItem: "Replier / déplier l'élément sélectionné",
        addTag: 'Ajouter un mot-clé aux fichiers sélectionnés', // Command palette: Opens a dialog to add a tag to selected files (English: Add tag to selected files)
        setProperty: 'Définir une propriété sur les fichiers sélectionnés', // Command palette: Opens a fuzzy dialog to set a property on selected files (English: Set property on selected files)
        removeTag: 'Supprimer un mot-clé des fichiers sélectionnés', // Command palette: Opens a dialog to remove a tag from selected files (English: Remove tag from selected files)
        removeAllTags: 'Supprimer tous les mots-clés des fichiers sélectionnés', // Command palette: Removes all tags from selected files (English: Remove all tags from selected files)
        openAllFiles: 'Ouvrir tous les fichiers', // Command palette: Opens all files in the current folder or tag (English: Open all files)
        rebuildCache: 'Reconstruire le cache', // Command palette: Rebuilds the local Notebook Navigator cache (English: Rebuild cache)
        restoreDefaultSettings: 'Restaurer les paramètres par défaut' // Command palette: Replaces the settings file with defaults after startup was aborted (English: Restore default settings)
    },

    // Plugin UI
    plugin: {
        viewName: 'Notebook Navigator', // Name shown in the view header/tab (English: Notebook Navigator)
        calendarViewName: 'Calendrier', // Name shown in the view header/tab (English: Calendar)
        folderNoteSidebarViewName: 'Note de dossier', // Name shown in the folder note sidebar tab (English: Folder note)
        ribbonTooltip: 'Notebook Navigator', // Tooltip for the ribbon icon in the left sidebar (English: Notebook Navigator)
        revealInNavigator: 'Révéler dans Notebook Navigator', // Context menu item to reveal a file in the navigator (English: Reveal in Notebook Navigator)
        settingsUnavailableNotice:
            "Notebook Navigator n'a pas pu lire ses paramètres et ne s'est pas lancé. Si votre coffre est en cours de synchronisation, redémarrez Obsidian une fois la synchronisation terminée. Pour repartir avec les paramètres par défaut, exécutez la commande « Restaurer les paramètres par défaut ».", // Notice shown when startup is aborted because the settings file is missing or cannot be read (English: Notebook Navigator could not read its settings and did not start. If your vault is syncing, restart Obsidian after the sync completes. To start over with default settings, run the command "Restore default settings".)
        settingsMissingConfirm: {
            title: 'Démarrer avec les paramètres par défaut ?', // Title of the dialog shown when the plugin is enabled while its settings file is missing (English: Start with default settings?)
            messageRecentInstall:
                "Notebook Navigator vient d'être installé et n'a pas de fichier de paramètres. S'il s'agit d'une nouvelle installation ou d'une réinstallation, continuez avec les paramètres par défaut. Si vos paramètres proviennent d'un service de synchronisation, annulez, attendez la fin de la synchronisation, puis redémarrez Obsidian.", // Dialog message when the plugin folder was written recently (English: Notebook Navigator was just installed and has no settings file. If this is a new install or a reinstall, continue with default settings. If your settings come from a sync service, cancel, wait for the sync to complete, and restart Obsidian.)
            messageExistingInstall:
                'Notebook Navigator est installé sur cet appareil depuis un certain temps, mais son fichier de paramètres est introuvable. Si votre coffre est encore en cours de synchronisation, annulez, attendez la fin de la synchronisation, puis redémarrez Obsidian pour conserver vos paramètres existants. Continuez uniquement pour repartir avec les paramètres par défaut.', // Dialog message when the plugin folder has existed for a while (English: Notebook Navigator has been installed on this device for a while, but its settings file is missing. If your vault is still syncing, cancel, wait for the sync to complete, and restart Obsidian to keep your existing settings. Continue only to start over with default settings.)
            confirmButton: 'Utiliser les paramètres par défaut' // Confirm button label in the missing-settings dialog (English: Use default settings)
        },
        settingsRecovery: {
            confirmTitle: 'Restaurer les paramètres par défaut', // Title of the confirmation dialog for the settings recovery command (English: Restore default settings)
            confirmMessage:
                "Ceci remplace le fichier de paramètres de Notebook Navigator par les paramètres par défaut. Si votre coffre est encore en cours de synchronisation, les valeurs par défaut restaurées peuvent remplacer les paramètres enregistrés sur vos autres appareils. Un fichier de paramètres lisible est d'abord copié vers une sauvegarde horodatée dans le dossier du plugin.", // Body of the confirmation dialog for the settings recovery command
            confirmButton: 'Restaurer les valeurs par défaut', // Confirm button label in the settings recovery dialog (English: Restore defaults)
            failedNotice: 'Impossible de terminer la récupération des paramètres. Les préférences locales ont été conservées.', // Notice shown when settings recovery cannot be completed (English: Could not complete settings recovery. Local preferences were kept.)
            completedNotice: 'Paramètres par défaut restaurés. Redémarrez Obsidian pour terminer.' // Notice shown after the settings file was replaced with defaults (English: Default settings restored. Restart Obsidian to finish.)
        }
    },

    // Tooltips
    tooltips: {
        lastModifiedAt: 'Dernière modification le',
        createdAt: 'Créé le',
        file: 'fichier',
        files: 'fichiers',
        folder: 'dossier',
        folders: 'dossiers',
        wordCount: 'Nombre de mots',
        unfinishedTasks: 'Tâches inachevées'
    },

    fileCounts: {
        words: '{count} mots',
        characters: '{count} caractères',
        separator: ' · '
    },

    // Settings
    settings: {
        changeDefaultSettings: 'Modifier les paramètres par défaut',
        metadataReport: {
            exportSuccess: 'Rapport de métadonnées échouées exporté vers : {filename}',
            exportFailed: "Échec de l'exportation du rapport de métadonnées"
        },
        index: {
            groups: {
                about: 'À propos'
            }
        },
        pageGroups: {
            configuration: 'Configuration',
            navigationPane: 'Panneau de navigation',
            listPane: 'Panneau de liste',
            calendarAndTools: 'Calendrier et outils'
        },
        pages: {
            displayFilters: {
                label: "Filtres d'affichage",
                description: 'Dossiers, mots-clés, fichiers, mots-clés de fichiers et règles de propriétés masqués.'
            },
            appearanceAndBehavior: {
                label: 'Apparence et comportement',
                description: 'Comportement, navigation au clavier, boutons de souris, double panneau, apparence et formatage.',
                groups: {
                    startup: 'Démarrage',
                    keyboardNavigation: 'Navigation au clavier',
                    multiSelection: 'Sélection multiple',
                    mouseButtons: 'Boutons de souris',
                    dualPane: 'Double panneau',
                    desktopAppearance: 'Apparence sur ordinateur',
                    mobileAppearance: 'Apparence mobile',
                    appearance: 'Apparence',
                    icons: 'Icônes',
                    formatting: 'Formatage'
                }
            },
            navigationPane: {
                label: 'Panneau de navigation',
                description: 'Disposition, apparence, comptage des fichiers, comportement de repli et couleurs arc-en-ciel.',
                groups: {
                    appearance: 'Apparence',
                    banner: 'Bannière',
                    collapseItems: 'Replier les éléments',
                    dragAndDrop: 'Glisser-déposer',
                    fileCounts: 'Nombre de fichiers',
                    rainbowColors: 'Couleurs arc-en-ciel'
                }
            },
            shortcutsAndRecentFiles: {
                label: 'Raccourcis et fichiers récents',
                description: 'Visibilité des raccourcis, badges, fichiers récents et éléments épinglés.',
                groups: {
                    shortcuts: 'Raccourcis',
                    recentFiles: 'Fichiers récents'
                }
            },
            foldersAndFolderNotes: {
                label: 'Dossiers et notes de dossier',
                description: 'Affichage des dossiers, notes de dossier, modèles et comportement des notes de dossier.',
                groups: {
                    folders: 'Dossiers',
                    folderNotes: 'Notes de dossier',
                    folderNoteFiles: 'Fichiers de notes de dossier'
                }
            },
            tagsAndProperties: {
                label: 'Mots-clés et propriétés',
                description: 'Sections de mots-clés et propriétés, icônes, tri, portée et héritage.',
                groups: {
                    tags: 'Mots-clés',
                    properties: 'Propriétés'
                }
            },
            listPane: {
                label: 'Panneau de liste',
                description: 'Tri, regroupement, modes de liste, notes épinglées et aperçus de dessins.',
                groups: {
                    appearance: 'Apparence',
                    sortAndGroup: 'Tri et regroupement',
                    groupHeaders: 'En-têtes de groupe',
                    manualSort: 'Tri manuel',
                    pinnedNotes: 'Notes épinglées',
                    behavior: 'Comportement',
                    drawingPreviews: 'Aperçus des dessins'
                }
            },
            fileOperations: {
                label: 'Opérations sur les fichiers et modèles',
                description:
                    'Modèles, commandes de création de notes, confirmations de suppression, pièces jointes et gestion des conflits lors du déplacement de fichiers.',
                groups: {
                    templates: 'Modèles',
                    templateCommands: 'Commandes de création de notes'
                }
            },
            frontmatterFields: {
                label: 'Champs frontmatter',
                description: "Champs frontmatter pour noms d'affichage, horodatages, icônes et couleurs."
            },
            fileDisplay: {
                label: 'Affichage des fichiers',
                description:
                    'Titres, texte d’aperçu, images vedettes, mots-clés, propriétés, dates, nombres de mots et nombres de caractères.',
                groups: {
                    icon: 'Icône',
                    title: 'Titre',
                    previewText: "Texte d'aperçu",
                    featureImage: 'Image vedette',
                    tags: 'Mots-clés',
                    properties: 'Propriétés',
                    tasks: 'Tâches',
                    date: 'Date',
                    parentFolder: 'Dossier parent',
                    wordAndCharacterCount: 'Nombre de mots et de caractères'
                }
            },
            calendar: {
                label: 'Calendrier',
                description: 'Affichage du calendrier, notes de date, modèles, paramètres régionaux et emplacement de la barre latérale.',
                groups: {
                    appearance: 'Apparence',
                    leftSidebar: 'Barre latérale gauche',
                    calendarIntegration: 'Intégration du calendrier',
                    rightSidebar: 'Barre latérale droite'
                }
            },
            iconPacks: {
                label: "Packs d'icônes",
                description: "Icônes d'interface, icônes de fichiers et gestion des packs d'icônes."
            },
            advanced: {
                label: 'Avancé',
                description: 'Diagnostics, nettoyage des métadonnées, import/export et réinitialisation.',
                groups: {
                    maintenance: 'Maintenance',
                    resetSettings: 'Réinitialiser les paramètres',
                    thirdPartyLicenses: 'Licences tierces'
                }
            }
        },
        syncMode: {
            notSynced: '(non synchronisé)',
            enableSync: 'Activer la synchronisation',
            disableSync: 'Désactiver la synchronisation'
        },
        items: {
            listPaneTitle: {
                name: 'Titre du panneau de liste',
                desc: 'Choisissez où afficher le titre du panneau de liste.',
                options: {
                    header: 'Afficher dans l’en-tête',
                    listPane: 'Afficher dans le panneau de liste',
                    hidden: 'Ne pas afficher'
                }
            },
            colorListPaneTitle: {
                name: 'Colorer le titre du panneau de liste',
                desc: 'Applique la couleur du dossier, du mot-clé ou de la propriété sélectionné au titre du panneau de liste.'
            },
            defaultSortOrder: {
                name: 'Ordre de tri par défaut',
                desc: "Choisissez l'ordre de tri par défaut des notes. Les propriétés de Propriétés de tri apparaissent comme options de tri supplémentaires.",
                directions: {
                    asc: 'Croissant',
                    desc: 'Décroissant'
                },
                dateDirections: {
                    newestOnTop: 'Plus récente en haut',
                    oldestOnTop: 'Plus ancienne en haut'
                },
                textDirections: {
                    aOnTop: 'A en haut',
                    zOnTop: 'Z en haut'
                },
                fields: {
                    dateEdited: 'Date de modification',
                    dateCreated: 'Date de création',
                    title: 'Titre',
                    fileName: 'Nom de fichier',
                    property: 'Propriété'
                }
            },
            defaultSortDirection: {
                name: 'Direction du tri'
            },
            defaultGroupingDirection: {
                name: 'Direction de regroupement',
                options: {
                    follow: "Suivre l'ordre de tri"
                }
            },
            sortingProperties: {
                name: 'Propriétés de tri',
                desc: 'Propriétés frontmatter séparées par des virgules. Chaque propriété apparaît comme option de tri dans le réglage Ordre de tri par défaut et dans le menu de tri du panneau de liste. Ces propriétés ne sont pas modifiées.',
                placeholder: 'published, author',
                defaultsResetNotices: {
                    sort: "L'ordre de tri par défaut a été réinitialisé car sa propriété n'est plus disponible.",
                    grouping: "Le regroupement par défaut a été réinitialisé car sa propriété n'est plus disponible.",
                    both: "L'ordre de tri par défaut et le regroupement par défaut ont été réinitialisés car leurs propriétés ne sont plus disponibles."
                }
            },
            propertySecondarySort: {
                name: 'Tri secondaire',
                desc: 'Utilisé avec le tri par propriété lorsque les notes ont la même valeur de propriété ou aucune valeur.',
                options: {
                    title: 'Titre',
                    fileName: 'Nom de fichier',
                    dateCreated: 'Date de création',
                    dateEdited: 'Date de modification'
                }
            },
            propertySortInstructions: {
                intro: 'Fonctionnement du tri et du regroupement par propriété :',
                items: [
                    '**Tri :** Choisir une propriété comme Priorité trie les notes selon leur valeur de Priorité.',
                    '**Regroupement :** Choisir une propriété comme Statut crée un en-tête pour chaque valeur de Statut. Les notes ayant le même Statut apparaissent sous le même en-tête.',
                    '**Valeurs multiples :** Si une propriété contient une liste, Notebook Navigator utilise la liste complète. Par exemple, si Sujets contient Livres et Histoire, la note est triée ou regroupée selon « Livres, Histoire », et non selon chaque sujet séparément.',
                    '**Valeurs manquantes :** Lors du regroupement, les notes sans cette propriété apparaissent sous **Aucun** à la fin.',
                    '**Vues par mot-clé et par propriété :** Lorsque le regroupement **Dossier** est sélectionné, des en-têtes de date sont affichés à la place.'
                ]
            },
            groupingProperties: {
                name: 'Propriétés de regroupement',
                desc: 'Propriétés frontmatter séparées par des virgules. Chaque propriété apparaît comme option de regroupement dans le réglage Regroupement par défaut et dans le menu de tri du panneau de liste. Ces propriétés ne sont pas modifiées.',
                placeholder: 'status, genre'
            },
            manualSortProperty: {
                name: 'Propriété de tri manuel',
                desc: 'Propriété frontmatter utilisée pour enregistrer les valeurs numériques du tri manuel.'
            },
            groupHeaderProperty: {
                name: "Propriété d'en-tête de groupe",
                desc: 'Propriété frontmatter utilisée pour enregistrer les en-têtes de groupe personnalisés.'
            },
            groupHeadersInstructions: {
                intro: 'Les en-têtes de groupe personnalisés sont affichés au-dessus des notes dans le panneau de liste.',
                items: [
                    'Depuis le menu de tri du panneau de liste, définissez le regroupement sur **Personnalisé**.',
                    "Cliquez avec le bouton droit sur une note et choisissez **Définir l'en-tête de groupe** pour ajouter un en-tête au-dessus."
                ]
            },
            manualSortNewNotePlacement: {
                name: 'Emplacement des nouvelles notes',
                desc: 'Choisissez où sont placées les nouvelles notes lorsque la liste actuelle utilise le tri manuel.',
                options: {
                    top: 'En haut',
                    bottom: 'En bas',
                    belowSelectedNote: 'Sous la note sélectionnée',
                    unsorted: 'Non trié'
                }
            },
            confirmBeforeManualSort: {
                name: 'Confirmer avant le tri manuel',
                desc: 'Afficher un avertissement avant d’écrire la propriété de tri manuel dans les notes pour la première fois. Lorsque désactivé, les notes reçoivent la propriété sans avertissement.'
            },
            manualSortInstructions: {
                intro: 'Le tri manuel écrit une valeur numérique dans une propriété frontmatter sur chaque note. Les notes sans valeur apparaissent sous Non trié.',
                items: [
                    'Activez le tri manuel en choisissant **Tri manuel** dans le menu de tri. Ensuite, il existe deux façons de réorganiser les notes.',
                    "Choisissez **Modifier l'ordre de tri...** dans le menu de tri pour ouvrir une vue de réorganisation. Glissez les notes avec la souris, ou par toucher sur mobile. Sur ordinateur, **Cmd/Ctrl** ou **Shift** clic sélectionne plusieurs notes, puis glisser l'une d'elles déplace tout le groupe.",
                    'Dans le panneau de liste, sélectionnez une note ou plusieurs notes, puis appuyez sur **Cmd/Ctrl + Arrow Up/Down** pour déplacer la sélection vers le haut ou le bas.'
                ]
            },
            scrollToSelectedFileOnListChanges: {
                name: 'Défiler vers le fichier sélectionné lors des changements de liste',
                desc: "Défiler vers le fichier sélectionné lors de l'épinglage de notes, l'affichage de notes descendantes, le changement d'apparence de dossier ou l'exécution d'opérations sur les fichiers."
            },
            includeDescendantNotes: {
                name: 'Afficher les notes des sous-dossiers / descendants',
                desc: "Inclure les notes des sous-dossiers imbriqués et des descendants de mots-clés et de propriétés lors de l'affichage d'un dossier, d'un mot-clé ou d'une propriété."
            },
            filterPinnedNotesByFolder: {
                name: 'Épingler les notes uniquement dans leur dossier',
                desc: 'Les notes épinglées n’apparaissent épinglées que dans leur propre dossier. Utile pour les notes de dossier ou si vous avez beaucoup de notes épinglées. N’affecte pas les vues par mot-clé ou propriété.'
            },
            separateFileCounts: {
                name: 'Afficher les nombres de fichiers actuels et descendants séparément',
                desc: 'Affiche le nombre de fichiers au format « actuel ▾ descendants » pour les dossiers, mots-clés et propriétés.'
            },
            defaultGrouping: {
                name: 'Regroupement par défaut',
                desc: "Sans regroupement, la liste triée reste à plat. Les **en-têtes** annotent la liste triée sans changer son ordre : Personnalisé affiche les en-têtes définis dans le frontmatter et Date insère des en-têtes de date. Les **groupes** réordonnent la liste : les groupes de dossiers et de propriétés sont ordonnés séparément et les notes de chaque groupe suivent l'ordre de tri.",
                families: {
                    headers: 'En-têtes',
                    groups: 'Groupes'
                },
                options: {
                    none: 'Ne pas grouper',
                    custom: 'Personnalisé',
                    date: 'Date',
                    folder: 'Dossier'
                }
            },
            alwaysShowAllTagAndPropertyPills: {
                name: 'Toujours afficher toutes les pastilles de mots-clés et propriétés',
                desc: 'Lorsque désactivé, les pastilles correspondant à la sélection de navigation actuelle sont masquées (par ex. la pastille du mot-clé « recettes » est masquée lors de la navigation dans le mot-clé « recettes »). Activer pour garder toutes les pastilles visibles.'
            },
            stickyGroupHeaders: {
                name: 'En-têtes de groupe épinglés',
                desc: "Garder visible l'en-tête de section actuel (date, dossier, propriété ou épinglé) lors du défilement."
            },
            showSubfolderPaths: {
                name: 'Afficher les chemins des sous-dossiers',
                desc: 'Lors du regroupement par dossier dans le panneau de liste, afficher les chemins des sous-dossiers au lieu des seuls noms de dossier.'
            },
            showGroupHeaderItemCounts: {
                name: 'Afficher le nombre d’éléments',
                desc: 'Affiche le nombre d’éléments dans chaque en-tête de groupe du panneau de liste.'
            },
            showCurrentFolderFilesAtBottom: {
                name: 'Regroupement par dossier : fichiers du dossier actuel en bas',
                desc: 'Lorsque le regroupement par défaut est Dossier, déplacer les fichiers directement dans le dossier sélectionné sous les groupes de sous-dossiers.'
            },
            defaultListMode: {
                name: 'Mode de liste par défaut',
                desc: "Sélectionner la mise en page de liste par défaut. Standard affiche le titre, la date, la description et le texte d'aperçu. Compact affiche uniquement le titre. L'apparence peut être remplacée par dossier.",
                options: {
                    standard: 'Standard',
                    compact: 'Compact'
                }
            },
            showFileIcons: {
                name: 'Afficher les icônes de fichier',
                desc: "Afficher les icônes de fichier avec espacement aligné à gauche. La désactivation supprime les icônes et l'indentation. Priorité : icône de tâches inachevées > icône personnalisée > icône de dossier > icône de nom de fichier > icône de type de fichier > icône par défaut."
            },
            unfinishedTaskIcon: {
                name: 'Icône de tâches inachevées',
                desc: "Remplacer l'icône du fichier lorsqu'une note contient des tâches inachevées.",
                options: {
                    disabled: 'Désactivé',
                    compact: 'Mode compact',
                    standardAndCompact: 'Standard et compact'
                }
            },
            useFolderIcon: {
                name: "Utiliser l'icône du dossier",
                desc: "Afficher l'icône du dossier parent lorsqu'aucune icône de fichier personnalisée n'est définie. La couleur du dossier est utilisée lorsqu'aucune couleur de fichier personnalisée n'est définie."
            },
            showFileTaskProgress: {
                name: 'Progression des tâches',
                desc: "Afficher l'état des tâches avec une barre de progression et un nombre de tâches facultatifs. Les couleurs des tâches inachevées et terminées peuvent être définies séparément avec le plugin Style Settings."
            },
            showFileTaskProgressBar: {
                name: 'Progression des tâches : barre de progression',
                desc: "Afficher une barre de progression à côté de l'icône de tâche."
            },
            showFileTaskProgressCount: {
                name: 'Progression des tâches : nombre de tâches',
                desc: 'Afficher le nombre de tâches terminées et le nombre total de tâches, par exemple 3/7.'
            },
            hideFileTaskProgressWhenComplete: {
                name: 'Progression des tâches : masquer une fois terminées',
                desc: "Masquer la progression des tâches lorsque toutes les tâches d'une note sont terminées."
            },
            unfinishedTaskBackground: {
                name: 'Fond de tâches inachevées',
                desc: "Appliquer une couleur de fond lorsqu'une note contient des tâches inachevées."
            },
            unfinishedTaskBackgroundColor: {
                name: 'Couleur de fond des tâches inachevées',
                desc: "Définir la couleur de fond utilisée lorsqu'une note contient des tâches inachevées."
            },
            showFileNameIcons: {
                name: 'Icônes par nom de fichier',
                desc: 'Attribuer des icônes aux fichiers selon le texte dans leurs noms.'
            },
            fileNameIconMap: {
                name: 'Correspondance nom-icône',
                desc: "Les fichiers contenant le texte obtiennent l'icône spécifiée. Une correspondance par ligne : texte=icône",
                placeholder: '# texte=icône\nréunion=ph-calendar\nfacture=ph-receipt',
                editTooltip: 'Modifier les correspondances'
            },
            showFileTypeIcons: {
                name: 'Icônes par type de fichier',
                desc: 'Attribuer des icônes aux fichiers selon leur extension.'
            },
            fileTypeIconPreset: {
                name: "Préréglage d'icônes de fichiers",
                desc: "Choisissez les icônes intégrées ou un préréglage de pack d'icônes. Les règles d'extension personnalisées remplacent ce préréglage.",
                options: {
                    builtIn: 'Icônes intégrées'
                },
                notInstalledWarning: "Ce pack d'icônes n'est pas installé. Les icônes intégrées sont affichées à la place."
            },
            fileTypeIconMap: {
                name: 'Correspondance type-icône',
                desc: "Les fichiers avec l'extension obtiennent l'icône spécifiée. Une correspondance par ligne : extension=icône",
                placeholder: '# Extension=icon\ncpp=ph-file-code\npdf=ph-file-pdf',
                editTooltip: 'Modifier les correspondances'
            },
            compactItemHeight: {
                name: 'Hauteur des éléments compacts',
                desc: 'Définit la hauteur des éléments compacts sur ordinateur et mobile (pixels).',
                resetTooltip: 'Restaurer la valeur par défaut (28px)'
            },
            compactItemHeightScaleText: {
                name: 'Adapter le texte à la hauteur compacte',
                desc: 'Adapte le texte des éléments compacts lorsque la hauteur est réduite.'
            },
            showParentFolder: {
                name: 'Afficher le dossier parent',
                desc: 'Afficher le nom du dossier parent pour les notes dans les sous-dossiers, mots-clés ou propriétés.'
            },
            showFolderPath: {
                name: 'Afficher le chemin du dossier',
                desc: 'Afficher le chemin relatif au dossier sélectionné au lieu du seul nom de dossier. Les mots-clés et propriétés affichent le chemin complet.'
            },
            parentFolderClickOpensFolder: {
                name: 'Clic sur dossier parent ouvre le dossier',
                desc: "Cliquer sur l'étiquette du dossier parent ouvre le dossier dans le panneau de liste."
            },
            showParentFolderColor: {
                name: 'Afficher la couleur du dossier parent',
                desc: 'Utiliser les couleurs des dossiers sur les étiquettes des dossiers parents.'
            },
            showParentFolderIcon: {
                name: "Afficher l'icône du dossier parent",
                desc: 'Afficher les icônes de dossier à côté des étiquettes des dossiers parents.'
            },
            showQuickActions: {
                name: 'Afficher les actions rapides',
                desc: "Afficher les boutons d'action au survol des fichiers. Les contrôles des boutons sélectionnent les actions qui apparaissent."
            },
            dualPane: {
                name: 'Disposition à double panneau',
                desc: 'Afficher le panneau de navigation et le panneau de liste côte à côte.'
            },
            dualPaneOrientation: {
                name: 'Orientation du double panneau',
                desc: 'Choisir une disposition horizontale ou verticale lorsque le double panneau est actif.',
                options: {
                    horizontal: 'Séparation horizontale',
                    vertical: 'Séparation verticale'
                }
            },
            narrowSidebarBehavior: {
                name: 'Lorsque la barre latérale est trop étroite',
                desc: 'Choisissez ce qui se passe lorsque le panneau de navigation et le panneau de liste ne tiennent pas côte à côte.',
                options: {
                    none: 'Ne rien faire',
                    singlePane: 'Passer au panneau unique',
                    vertical: 'Passer à la séparation verticale'
                }
            },
            narrowSidebarThresholdMode: {
                name: 'Seuil de barre latérale étroite',
                desc: 'Choisissez comment le seuil de largeur de la barre latérale est calculé.',
                options: {
                    fitPanes: 'Adapter les panneaux',
                    customWidth: 'Largeur personnalisée'
                }
            },
            narrowSidebarThresholdWidth: {
                name: 'Largeur du seuil de barre latérale étroite',
                desc: 'Basculer lorsque la barre latérale est plus étroite que cette largeur.',
                resetTooltip: 'Réinitialiser à la largeur par défaut'
            },
            paneBackgroundColor: {
                name: 'Couleur de fond',
                desc: 'Choisissez les couleurs de fond pour les panneaux de navigation et de liste.',
                options: {
                    separate: 'Arrière-plans séparés',
                    listBackground: 'Utiliser le fond de la liste',
                    navigationBackground: 'Utiliser le fond de navigation'
                }
            },
            zoomLevel: {
                name: 'Niveau de zoom',
                desc: 'Contrôle le niveau de zoom global de Notebook Navigator (pourcentage).'
            },
            useFloatingToolbarsOnIOS: {
                name: "Utiliser les barres d'outils flottantes sur iOS",
                desc: "S'applique uniquement à iOS."
            },
            defaultStartupView: {
                name: 'Vue de démarrage à panneau unique',
                desc: "Choisissez le panneau affiché à l'ouverture de Notebook Navigator dans la disposition à panneau unique.",
                options: {
                    navigation: 'Panneau de navigation',
                    listPane: 'Panneau de liste'
                }
            },
            toolbarButtons: {
                name: "Boutons de la barre d'outils",
                desc: "Choisissez quels boutons apparaissent dans la barre d'outils. Les boutons masqués restent accessibles via les commandes et les menus."
            },
            openNewNotesInNewTab: {
                name: 'Ouvrir les nouvelles notes dans un nouvel onglet',
                desc: "Lorsque activé, la commande Créer une nouvelle note ouvre les notes dans un nouvel onglet. Lorsque désactivé, les notes remplacent l'onglet actuel."
            },
            inlineRename: {
                name: 'Renommage sur place',
                desc: 'Lorsque désactivé, renommer des fichiers, des dossiers, des mots-clés ou des clés de propriété ouvre une boîte de dialogue.'
            },
            autoRevealActiveNote: {
                name: 'Révéler automatiquement la note active',
                desc: "Révéler automatiquement les notes lorsqu'elles sont ouvertes depuis le sélecteur rapide, les liens ou la recherche."
            },
            autoRevealShortestPath: {
                name: 'Révélation automatique : Utiliser le chemin le plus court',
                desc: 'Activé : La révélation automatique sélectionne le dossier parent ou le mot-clé visible le plus proche. Désactivé : La révélation automatique sélectionne le dossier réel du fichier et le mot-clé exact.'
            },
            autoRevealIgnoreRightSidebar: {
                name: 'Révélation automatique : Ignorer les événements de la barre latérale droite',
                desc: "Ne pas changer la note active lors d'un clic ou du changement de notes dans la barre latérale droite."
            },
            autoRevealIgnoreOtherWindows: {
                name: "Révélation automatique : Ignorer les événements d'autres fenêtres",
                desc: 'Ne pas changer la note active lorsque vous travaillez avec des notes dans une autre fenêtre.'
            },
            singlePaneAnimation: {
                name: 'Animation panneau unique',
                desc: 'Durée de transition lors du changement de panneau en mode panneau unique (millisecondes).',
                resetTooltip: 'Réinitialiser par défaut'
            },
            autoSelectFirstNote: {
                name: 'Sélectionner automatiquement la première note',
                desc: 'Ouvrir automatiquement la première note lors du changement de dossier, de mot-clé ou de propriété.'
            },
            expandOnSelection: {
                name: 'Développer à la sélection',
                desc: 'Développer les dossiers, mots-clés et propriétés lors de la sélection. En mode panneau unique, la première sélection développe, la seconde affiche les fichiers.'
            },
            collapseOtherBranchesOnExpand: {
                name: 'Une branche développée',
                desc: "Replier les autres branches du même arbre lors du développement d'un dossier, d'un mot-clé ou d'une propriété."
            },
            springLoadedFolders: {
                name: 'Développer au survol',
                desc: 'Développer les dossiers et les mots-clés au survol pendant le glisser-déposer.'
            },
            springLoadedFoldersInitialDelay: {
                name: 'Développer au survol : Délai de première expansion',
                desc: 'Délai avant que le premier dossier ou mot-clé se développe pendant un glisser-déposer (secondes).'
            },
            springLoadedFoldersSubsequentDelay: {
                name: "Développer au survol : Délai d'expansion suivante",
                desc: "Délai avant de développer d'autres dossiers ou mots-clés pendant le même glisser-déposer (secondes)."
            },
            navigationBanner: {
                name: 'Bannière de navigation (profil du coffre)',
                desc: 'Afficher une image au-dessus du panneau de navigation. Change avec le profil de coffre sélectionné.',
                current: 'Bannière actuelle : {path}',
                chooseButton: 'Choisir une image'
            },
            pinNavigationBanner: {
                name: 'Épingler la bannière',
                desc: "Épingler la bannière de navigation au-dessus de l'arborescence de navigation."
            },
            showShortcuts: {
                name: 'Afficher les raccourcis',
                desc: 'Afficher la section des raccourcis dans le panneau de navigation.'
            },
            shortcutBadgeDisplay: {
                name: 'Badge de raccourci',
                desc: 'Contenu affiché à côté des raccourcis. Utilisez les commandes « Ouvrir le raccourci 1-9 » pour ouvrir les raccourcis directement.',
                options: {
                    position: 'Position (1-9)',
                    count: "Nombre d'éléments",
                    none: 'Aucun'
                }
            },
            showRecentFiles: {
                name: 'Afficher les fichiers récents',
                desc: 'Afficher la section des fichiers récents dans le panneau de navigation.'
            },
            hideFileTypesFromRecentFiles: {
                name: 'Masquer les types de fichiers des fichiers récents',
                desc: 'Choisir les types de fichiers à masquer dans la section des fichiers récents.',
                options: {
                    none: 'Aucun',
                    folderNotes: 'Notes de dossier'
                }
            },
            recentFilesCount: {
                name: 'Nombre de fichiers récents',
                desc: 'Nombre de fichiers récents à afficher.'
            },
            pinRecentFilesWithShortcuts: {
                name: 'Épingler les fichiers récents avec les raccourcis',
                desc: "Inclure les fichiers récents lors de l'épinglage des raccourcis."
            },
            enableCalendar: {
                name: 'Activer le calendrier',
                desc: 'Activer les fonctionnalités de calendrier de Notebook Navigator.'
            },
            calendarPlacement: {
                name: 'Emplacement du calendrier',
                desc: 'Afficher dans la barre latérale gauche ou droite.',
                options: {
                    leftSidebar: 'Barre latérale gauche',
                    rightSidebar: 'Barre latérale droite'
                }
            },
            calendarSinglePanePlacement: {
                name: 'Emplacement en mode panneau unique',
                desc: 'Où le calendrier est affiché en mode panneau unique.',
                options: {
                    navigationPane: 'Panneau de navigation',
                    belowPanes: 'Sous les panneaux'
                }
            },
            calendarLocale: {
                name: 'Langue',
                desc: 'Contrôle le formatage des dates du calendrier, la numérotation des semaines et le premier jour de la semaine.',
                options: {
                    systemDefault: 'Par défaut'
                }
            },
            calendarWeekendDays: {
                name: 'Jours de week-end',
                desc: 'Afficher les jours de week-end avec une couleur de fond différente.',
                options: {
                    none: 'Aucun',
                    satSun: 'Samedi et dimanche',
                    friSat: 'Vendredi et samedi',
                    thuFri: 'Jeudi et vendredi'
                }
            },
            calendarMonthNameFormat: {
                name: 'Format du nom du mois',
                desc: 'Nom du mois complet (janvier) ou abrégé (janv.).',
                options: {
                    full: 'janvier (complet)',
                    short: 'janv. (court)'
                }
            },
            showInfoButtons: {
                name: "Afficher les boutons d'information",
                desc: "Afficher les boutons d'information dans la barre de recherche et l'en-tête du calendrier."
            },
            calendarLeftSidebarWeeksToShow: {
                name: 'Semaines à afficher dans la barre latérale gauche',
                desc: 'Le calendrier dans la barre latérale droite affiche toujours le mois complet.',
                options: {
                    fullMonth: 'Mois complet',
                    oneWeek: '1 semaine',
                    weeksCount: '{count} semaines'
                }
            },
            calendarHighlightToday: {
                name: "Mettre en évidence la date d'aujourd'hui",
                desc: "Mettre en évidence la date d'aujourd'hui avec une couleur de fond et du texte en gras."
            },
            calendarShowFeatureImage: {
                name: "Afficher l'image vedette",
                desc: 'Afficher les images vedettes des notes dans le calendrier.'
            },
            calendarShowTasks: {
                name: 'Afficher les tâches',
                desc: 'Afficher un indicateur sur les jours, semaines et mois avec des tâches inachevées.'
            },
            calendarShowWeekNumber: {
                name: 'Afficher le numéro de semaine',
                desc: 'Ajouter une colonne avec le numéro de semaine.'
            },
            calendarShowQuarter: {
                name: 'Afficher le trimestre',
                desc: "Ajouter une étiquette de trimestre dans l'en-tête du calendrier."
            },
            calendarShowOutsideMonthDays: {
                name: 'Afficher les jours des autres mois',
                desc: 'Afficher les jours du mois précédent et du mois suivant lorsque le calendrier affiche un mois complet.'
            },
            calendarShowYearCalendar: {
                name: 'Afficher le calendrier annuel',
                desc: 'Afficher la navigation annuelle et la grille des mois dans la barre latérale droite.'
            },
            calendarConfirmBeforeCreate: {
                name: 'Confirmer avant de créer une note',
                desc: "Afficher une boîte de dialogue de confirmation lors de la création d'une nouvelle note quotidienne."
            },
            calendarShowHiddenItems: {
                name: 'Afficher les éléments masqués',
                desc: "Lorsqu'activé, le calendrier affiche toujours toutes les notes du calendrier, y compris les notes masquées par les filtres du profil de coffre."
            },
            dailyNoteSource: {
                name: 'Source des notes quotidiennes',
                desc: 'Source pour les notes du calendrier.',
                options: {
                    dailyNotes: 'Notes quotidiennes (plugin principal)',
                    notebookNavigator: 'Notebook Navigator'
                },
                info: {
                    dailyNotes: 'Le dossier et le format de date sont configurés dans le plugin Notes quotidiennes.'
                }
            },
            calendarPeriodicNotesLocale: {
                name: 'Langue des notes périodiques',
                desc: 'Contrôle les noms de mois localisés, les noms de jours de la semaine, les numéros de semaine et les débuts de semaine dans les chemins de notes périodiques de Notebook Navigator.',
                options: {
                    calendar: 'Calendrier',
                    obsidian: 'Obsidian'
                }
            },

            periodicNotesRootFolder: {
                name: 'Dossier racine (profil du coffre)',
                desc: 'Dossier de base pour les notes périodiques. Les modèles de date peuvent inclure des sous-dossiers. Change avec le profil de coffre sélectionné.',
                placeholder: 'Personnel/Journal'
            },
            templateFolderLocation: {
                name: 'Emplacement du dossier de modèles',
                desc: 'Le sélecteur de fichiers de modèles affiche les notes de ce dossier.',
                placeholder: 'Modèles',
                usage: 'Les modèles du dossier de modèles sont utilisés par les notes de calendrier, les notes de dossier, les modèles de dossier et Nouvelle note depuis un modèle. Configurez les modèles de calendrier dans Calendrier > Intégration du calendrier et ceux des notes de dossier dans Dossiers et notes de dossier > Fichiers de notes de dossier.'
            },
            calendarDailyNotePattern: {
                name: 'Notes quotidiennes',
                desc: "Formater le chemin en utilisant le format de date Moment. Entourez les noms de sous-dossiers de crochets, par ex. [Work]/YYYY. Cliquez sur l'icône de modèle pour définir un modèle. Définir l'emplacement du dossier de modèles dans Opérations sur les fichiers et modèles > Modèles.",
                placeholder: 'YYYY/YYYYMMDD',
                parsingError: 'Le modèle doit pouvoir être formaté et ré-analysé comme une date complète (année, mois, jour).'
            },
            calendarPeriodicNotePatterns: {
                momentDescPrefix: 'Formater le chemin en utilisant le ',
                momentLinkText: 'format de date Moment',
                momentDescSuffix:
                    ". Entourez les noms de sous-dossiers de crochets, par ex. [Work]/YYYY. Cliquez sur l'icône de modèle pour définir un modèle. Définir l'emplacement du dossier de modèles dans Opérations sur les fichiers et modèles > Modèles.",
                example: 'Syntaxe actuelle : {path}',
                weekYearWarning:
                    '"gggg" et "GGGG" sont des années de semaine, donc les dates proches du Nouvel An peuvent recevoir une mauvaise année. Utilisez "YYYY".'
            },
            templateEngine: {
                name: 'Moteur de modèles',
                desc: 'Moteur qui traite les fichiers de modèle lorsque Notebook Navigator crée des notes. Automatique utilise Templater pour les modèles contenant <% lorsque le plugin Templater est installé. Tous les autres modèles utilisent le moteur intégré.',
                options: {
                    automatic: 'Automatique',
                    builtin: 'Notebook Navigator',
                    templater: 'Templater'
                },
                templaterInstalled: 'Plugin Templater : installé',
                templaterNotInstalled: 'Plugin Templater : non installé',
                templaterAutomatic:
                    'Les modèles contenant des commandes Templater (<%) sont traités par Templater. Tous les autres modèles sont traités par le moteur intégré.',
                templaterUsage:
                    'Tous les modèles sont traités par Templater. Les jetons intégrés des fichiers de modèle ne sont pas remplacés.',
                templaterMissingWarning:
                    'Impossible de créer des notes à partir de modèles. Dans {location}, réglez {setting} sur {automatic} ou {builtin}, ou installez et activez le plugin Templater.',
                tokens: 'Jetons intégrés : {{title}}, {{folder}}, {{path}}, {{date}}, {{date:FORMAT}}, {{date+1d}}, {{time}}, {{today}}, {{now}}, {{yesterday}}, {{tomorrow}}, {{monday}} à {{sunday}}, {{cursor}}. Écrivez {{!date}} pour conserver {{date}} en texte.',
                usage: 'Les jetons de modèle tels que {{title}} et {{date}} sont remplacés à la création de la note. Configurez le moteur de modèles dans Opérations sur les fichiers et modèles > Modèles.'
            },
            showFolderTemplateIcons: {
                name: 'Afficher les icônes de modèle de dossier',
                desc: 'Signale par une icône dans le volet de navigation les dossiers ayant leur propre modèle.'
            },
            templateCommands: {
                name: 'Commandes',
                desc: 'Chaque commande crée une note avec un nom de fichier généré, depuis son propre modèle ou le modèle de dossier. Lancez-la depuis la palette de commandes, ou associez-la à un raccourci ou à un bouton.',
                empty: 'Aucune commande ajoutée.',
                add: 'Ajouter une commande',
                edit: 'Modifier',
                unnamed: 'Commande sans nom',
                locationCurrent: 'Dossier actuel',
                locationFolder: 'Dossier spécifique'
            },
            folderTemplates: {
                name: 'Modèles de dossier',
                desc: 'Les nouvelles notes utilisent le modèle de leur dossier ou du dossier parent le plus proche. Définissez les modèles depuis le menu contextuel du dossier. Les modèles de calendrier, de notes quotidiennes et de notes de dossier sont prioritaires.',
                empty: 'Aucun modèle de dossier défini.',
                scopeSubfolders: 'Dossier et sous-dossiers',
                scopeFolder: 'Ce dossier uniquement'
            },
            calendarWeeklyNotePattern: {
                name: 'Notes hebdomadaires',
                parsingError:
                    'Le modèle doit pouvoir être formaté et ré-analysé comme une semaine complète (année et numéro de semaine, ou "YYYY", mois et jour).',
                dailyNotePathError:
                    'Le modèle crée les mêmes chemins que le modèle des notes quotidiennes. Utilisez un autre modèle pour les notes hebdomadaires.',
                isoWeeksWarning:
                    'Les notes hebdomadaires utilisent les semaines ISO ("W" ou "G"), donc le calendrier commence les semaines le lundi et affiche les numéros de semaine ISO. Utilisez "gggg" avec "ww" pour des semaines qui suivent la langue.',
                calendarYearWarning:
                    'Les notes hebdomadaires prennent l’année de "YYYY", donc une semaine 1 qui commence en décembre reçoit l’année précédente. Utilisez "GGGG" avec "WW", ou "gggg" avec "ww".',
                mixedWeekTokensWarning:
                    'Les notes hebdomadaires mélangent des jetons de semaine ISO ("W" ou "G") et des jetons de semaine de la langue ("w" ou "g"). Utilisez "GGGG" avec "WW" pour des semaines ISO, ou "gggg" avec "ww" pour des semaines qui suivent la langue.',
                weekPathMismatchWarning:
                    'La langue du calendrier et la langue des notes périodiques commencent ou numérotent les semaines différemment, donc les chemins des notes hebdomadaires ne correspondent pas aux semaines du calendrier. Utilisez la même langue pour les deux, ou utilisez "GGGG" avec "WW" pour des semaines ISO.'
            },
            calendarMonthlyNotePattern: {
                name: 'Notes mensuelles',
                parsingError: 'Le modèle doit pouvoir être formaté et ré-analysé comme un mois complet (année, mois).'
            },
            calendarQuarterlyNotePattern: {
                name: 'Notes trimestrielles',
                parsingError: 'Le modèle doit pouvoir être formaté et ré-analysé comme un trimestre complet (année, trimestre).'
            },
            calendarYearlyNotePattern: {
                name: 'Notes annuelles',
                parsingError: 'Le modèle doit pouvoir être formaté et ré-analysé comme une année complète (année).'
            },
            periodicNoteTemplateFile: {
                current: 'Fichier modèle : {name}'
            },
            showTooltips: {
                name: 'Afficher les infobulles',
                desc: 'Affiche des infobulles avec des informations supplémentaires pour les notes et dossiers au survol.'
            },
            showTooltipPath: {
                name: 'Afficher le chemin dans les infobulles',
                desc: 'Affiche le chemin du dossier sous le nom des notes dans les infobulles.'
            },
            showTooltipTags: {
                name: 'Afficher les mots-clés dans les infobulles',
                desc: 'Affiche les mots-clés des notes dans les infobulles lorsque la section des mots-clés est activée.'
            },
            showTooltipWordCount: {
                name: 'Afficher le nombre de mots dans les infobulles',
                desc: 'Affiche le nombre de mots dans les infobulles lorsque le nombre de mots est activé.'
            },
            resetPaneSeparator: {
                name: 'Réinitialiser la position du séparateur de panneaux',
                desc: 'Réinitialise le séparateur déplaçable entre le panneau de navigation et le panneau de liste à la position par défaut.',
                buttonText: 'Réinitialiser le séparateur',
                notice: 'Position du séparateur réinitialisée. Redémarrez Obsidian ou rouvrez Notebook Navigator pour appliquer.'
            },
            importAndExportSettings: {
                name: 'Importer et exporter les paramètres',
                desc: 'Exporter ou importer les paramètres de Notebook Navigator au format JSON. L\u2019importation remplace tous les paramètres.',
                importButtonText: 'Importer',
                exportButtonText: 'Exporter',
                import: {
                    modalTitle: 'Importer les paramètres',
                    fileButtonName: 'Importer depuis un fichier',
                    fileButtonDesc: 'Charger un fichier JSON depuis le disque.',
                    fileButtonText: 'Importer depuis un fichier',
                    editorName: 'JSON',
                    editorDesc:
                        'Collez ou modifiez le JSON ci-dessous. Les paramètres non inclus sont réinitialisés aux valeurs par défaut.',
                    placeholder: '{\n  "folderSortOrder": "alpha-desc"\n}',
                    confirmButtonText: 'Importer',
                    confirmTitle: 'Importer les paramètres ?',
                    confirmMessage: 'L’importation remplace les paramètres actuels de Notebook Navigator.',
                    backupToggleName: 'Enregistrer les paramètres actuels à la racine du coffre avant l’importation',
                    backupToggleDesc: 'Crée un fichier JSON horodaté à la racine du coffre.',
                    successWithBackupNotice: 'Paramètres importés. Paramètres précédents enregistrés dans {path}.',
                    backupError: 'Impossible d’enregistrer les paramètres actuels : {message}',
                    successNotice: 'Paramètres importés.',
                    errorNotice: "Échec de l'importation des paramètres : {message}",
                    fileReadError: 'Impossible de lire le fichier : {message}'
                },
                export: {
                    modalTitle: 'Exporter les paramètres',
                    editorName: 'JSON',
                    editorDesc: 'Seuls les paramètres modifiés par rapport aux valeurs par défaut sont inclus.',
                    placeholder: '{}',
                    copyButtonText: 'Copier dans le presse-papiers',
                    downloadButtonText: 'Télécharger',
                    copyNotice: 'Paramètres copiés dans le presse-papiers.',
                    downloadNotice: 'Paramètres exportés.',
                    downloadError: 'Échec du téléchargement des paramètres : {message}',
                    saveButtonText: 'Enregistrer dans le coffre',
                    saveNotice: 'Paramètres enregistrés dans {path}.',
                    saveError: 'Échec de l’enregistrement des paramètres : {message}'
                }
            },
            resetAllSettings: {
                name: 'Réinitialiser tous les paramètres',
                desc: 'Réinitialise tous les paramètres de Notebook Navigator aux valeurs par défaut.',
                buttonText: 'Réinitialiser tous les paramètres',
                confirmTitle: 'Réinitialiser tous les paramètres ?',
                confirmMessage:
                    'Cela réinitialisera tous les paramètres de Notebook Navigator aux valeurs par défaut. Cette action est irréversible.',
                confirmButtonText: 'Réinitialiser tous les paramètres',
                notice: 'Tous les paramètres réinitialisés. Redémarrez Obsidian ou rouvrez Notebook Navigator pour appliquer.',
                error: 'Échec de la réinitialisation des paramètres.'
            },
            multiSelectModifier: {
                name: 'Modificateur de sélection multiple',
                desc: 'Choisissez quelle touche modificatrice active la sélection multiple. Quand Option/Alt est sélectionné, Cmd/Ctrl clic ouvre les notes dans un nouvel onglet.',
                options: {
                    cmdCtrl: 'Cmd/Ctrl clic',
                    optionAlt: 'Option/Alt clic'
                }
            },
            openFilesOnMultiSelect: {
                name: 'Ouvrir les fichiers lors de la sélection multiple',
                desc: 'Lorsque désactivé, sélectionner plusieurs fichiers ne les ouvre pas.'
            },
            enterToOpenFiles: {
                name: 'Appuyer sur Entrée pour ouvrir',
                desc: 'Ouvrir les fichiers uniquement en appuyant sur Entrée lors de la navigation au clavier dans la liste. Sur macOS, cela empêche Entrée de renommer les fichiers.'
            },
            shiftEnterAction: {
                name: 'Shift+Entrée',
                desc: 'Choisir si Shift+Entrée ouvre ou renomme le fichier sélectionné.'
            },
            cmdEnterAction: {
                name: 'Cmd+Entrée',
                desc: 'Choisir si Cmd+Entrée ouvre ou renomme le fichier sélectionné.'
            },
            ctrlEnterAction: {
                name: 'Ctrl+Entrée',
                desc: 'Choisir si Ctrl+Entrée ouvre ou renomme le fichier sélectionné.'
            },
            mouseBackForwardAction: {
                name: 'Boutons précédent/suivant de la souris',
                desc: 'Action des boutons précédent et suivant de la souris sur ordinateur.',
                options: {
                    systemDefault: 'Utiliser la valeur système par défaut',
                    singlePaneSwitch: 'Changer de panneau (panneau unique)',
                    history: "Naviguer dans l'historique"
                }
            },
            hideNotesWithPropertyRules: {
                name: 'Masquer les notes avec des règles de propriétés (profil du coffre)',
                desc: 'Liste de règles frontmatter séparées par des virgules. Utilisez des entrées `key` ou `key=value` (ex. : status=done, published=true, archived).',
                placeholder: 'status=done, published=true, archived'
            },
            hideFiles: {
                name: 'Masquer les fichiers (profil du coffre)',
                desc: 'Liste de motifs de noms de fichiers séparés par des virgules à masquer. Prend en charge les caractères génériques * et les chemins / (ex. : temp-*, *.png, /assets/*).',
                placeholder: 'temp-*, *.png, /assets/*'
            },
            vaultProfiles: {
                name: 'Profil du coffre',
                desc: 'Les profils stockent la visibilité des types de fichiers, les fichiers cachés, les dossiers cachés, les mots-clés cachés, les règles de propriétés pour les notes cachées, les raccourcis et la bannière de navigation. Changez de profil ici ou depuis le sélecteur de profil du coffre dans le panneau de navigation.',
                defaultName: 'Par défaut',
                addButton: 'Ajouter un profil',
                editProfilesButton: 'Modifier les profils',
                addProfileOption: 'Ajouter un profil...',
                applyButton: 'Appliquer',
                deleteButton: 'Supprimer le profil',
                addModalTitle: 'Ajouter un profil',
                editProfilesModalTitle: 'Modifier les profils',
                addModalPlaceholder: 'Nom du profil',
                deleteModalTitle: 'Supprimer {name}',
                deleteModalMessage:
                    'Supprimer {name} ? Les filtres de fichiers, dossiers, mots-clés et notes basés sur les propriétés enregistrés dans ce profil seront supprimés.',
                moveUp: 'Déplacer vers le haut',
                moveDown: 'Déplacer vers le bas',
                errors: {
                    emptyName: 'Entrez un nom de profil',
                    duplicateName: 'Le nom du profil existe déjà'
                }
            },
            vaultProfileSwitcher: {
                name: 'Sélecteur de profil du coffre',
                desc: 'Choisissez où le sélecteur de profil du coffre est affiché.',
                options: {
                    header: "Afficher dans l'en-tête",
                    navigation: 'Afficher dans le panneau de navigation'
                }
            },
            hideFolders: {
                name: 'Masquer les dossiers (profil du coffre)',
                desc: 'Liste de dossiers à masquer séparés par des virgules. Motifs de nom : assets* (dossiers commençant par assets), *_temp (finissant par _temp). Motifs de chemin : /archive (archive racine uniquement), /res* (dossiers racine commençant par res), /*/temp (dossiers temp un niveau plus bas), /projets/* (tous les dossiers dans projets).',
                placeholder: 'modèles, assets*, /archive, /res*'
            },
            descendantExcludedFolders: {
                name: 'Exclure des dossiers des notes de sous-dossiers (profil du coffre)',
                desc: 'Liste de dossiers séparés par des virgules à ignorer lors de la collecte des notes des sous-dossiers. Les dossiers restent visibles, et leur sélection affiche toujours leurs notes. Utilise les mêmes motifs que Masquer les dossiers.',
                placeholder: 'quotidien, ressources, /archive'
            },
            showFileTypes: {
                name: 'Afficher les types de fichiers (profil du coffre)',
                desc: "Filtrez quels types de fichiers sont affichés dans le navigateur. Les types de fichiers non pris en charge par Obsidian peuvent s'ouvrir dans des applications externes.",
                options: {
                    documents: 'Documents (.md, .canvas, .base)',
                    supported: "Pris en charge (s'ouvrent dans Obsidian)",
                    all: "Tous (peuvent s'ouvrir en externe)"
                }
            },
            homepage: {
                name: 'Page d’accueil',
                desc: 'Choisissez ce que Notebook Navigator ouvre automatiquement au démarrage.',
                current: 'Actuel : {path}',
                chooseButton: 'Choisir un fichier',
                options: {
                    none: 'Aucun',
                    file: 'Fichier',
                    dailyNote: 'Note quotidienne',
                    weeklyNote: 'Note hebdomadaire',
                    monthlyNote: 'Note mensuelle',
                    quarterlyNote: 'Note trimestrielle',
                    yearlyNote: 'Note annuelle'
                },
                file: {
                    name: 'Page d’accueil : Fichier de démarrage',
                    empty: 'Aucun fichier sélectionné'
                },
                createMissing: {
                    name: 'Page d’accueil : Créer la note si absente',
                    desc: "Crée la note périodique au démarrage ou via la commande si elle n'existe pas."
                }
            },
            showFileDate: {
                name: 'Afficher la date',
                desc: 'Afficher la date sous les noms des notes.'
            },
            dateWhenSortingByName: {
                name: 'Lors du tri par nom',
                desc: 'Date affichée lorsque les notes sont triées alphabétiquement.',
                options: {
                    created: 'Date de création',
                    modified: 'Date de modification'
                }
            },
            showFileTags: {
                name: 'Afficher les mots-clés de fichier',
                desc: 'Affiche les mots-clés dans les éléments de fichier.'
            },
            showFullTagPaths: {
                name: 'Afficher les chemins complets des mots-clés',
                desc: "Afficher les chemins complets de la hiérarchie des mots-clés. Activé : 'ai/openai', 'travail/projets/2024'. Désactivé : 'openai', '2024'."
            },
            colorFileTags: {
                name: 'Colorer les mots-clés de fichier',
                desc: 'Appliquer les couleurs de mots-clés aux badges de mots-clés sur les éléments de fichier.'
            },
            showColoredTagsFirst: {
                name: 'Afficher les mots-clés colorés en premier',
                desc: 'Trie les mots-clés colorés avant les autres mots-clés dans les éléments de fichier.'
            },
            showFileTagsInCompactMode: {
                name: 'Afficher les mots-clés de fichier en mode compact',
                desc: "Afficher les mots-clés lorsque la date, l'aperçu et l'image sont masqués."
            },
            selectTagsOnClick: {
                name: 'Sélectionner les mots-clés au clic',
                desc: 'Cliquer sur une pastille de mot-clé sélectionne le mot-clé dans le panneau de navigation.'
            },
            showFileProperties: {
                name: 'Afficher les propriétés de fichier',
                desc: 'Afficher les propriétés dans les éléments de fichier. Utilisez la fenêtre « Visibilité des clés de propriété » pour choisir les propriétés affichées.'
            },
            colorFileProperties: {
                name: 'Colorer les propriétés de fichier',
                desc: 'Appliquer les couleurs de propriété aux badges de propriété dans les éléments de fichier.'
            },
            showColoredPropertiesFirst: {
                name: 'Afficher les propriétés colorées en premier',
                desc: 'Trier les propriétés colorées avant les autres propriétés dans les éléments de fichier.'
            },
            showFilePropertiesInCompactMode: {
                name: 'Afficher les propriétés en mode compact',
                desc: 'Afficher les propriétés lorsque le mode compact est actif.'
            },
            textCountType: {
                name: 'Type de compteur',
                desc: 'Choisissez les compteurs de texte affichés dans les éléments de fichier.',
                options: {
                    none: 'Aucun',
                    words: 'Nombre de mots',
                    characters: 'Nombre de caractères',
                    both: 'Nombre de mots et de caractères'
                }
            },
            textCountPlacement: {
                name: 'Emplacement',
                desc: 'Choisissez où les compteurs de texte apparaissent.',
                options: {
                    title: 'Dans le titre',
                    property: 'Comme propriété'
                }
            },
            characterCountSpaces: {
                name: 'Nombre de caractères',
                desc: 'Choisissez si les espaces sont inclus dans le nombre de caractères.',
                options: {
                    include: 'Espaces inclus',
                    exclude: 'Espaces exclus'
                }
            },
            wordCountTargetProperty: {
                name: 'Propriété cible',
                desc: 'Clé de propriété frontmatter contenant l’objectif de nombre de mots. Laissez vide pour masquer les objectifs.'
            },
            showTargetPercentage: {
                name: 'Afficher le pourcentage cible',
                desc: 'Afficher uniquement le pourcentage de progression lorsqu’un objectif de nombre de mots est disponible.'
            },
            textCountActiveNotice: {
                title: 'Le comptage est toujours actif',
                summary:
                    'Le nombre de mots ou de caractères est toujours calculé pour toutes les notes car les éléments suivants l’utilisent :',
                more: 'et {count} de plus',
                reasons: {
                    appearance: 'Apparence des fichiers',
                    'group-header': 'En-tête de groupe'
                },
                scopes: {
                    folder: 'Dossier : {name}',
                    tag: 'Tag : #{name}',
                    property: 'Propriété : {name}'
                }
            },
            propertyKeys: {
                name: 'Clés de propriétés (profil du coffre)',
                desc: 'Clés de propriétés frontmatter, avec visibilité par clé pour la navigation et la liste de fichiers.',
                addButtonTooltip: 'Configurer les clés de propriété',
                noneConfigured: 'Aucune propriété configurée',
                singleConfigured: '1 propriété configurée : {properties}',
                multipleConfigured: '{count} propriétés configurées : {properties}'
            },
            showPropertiesOnSeparateRows: {
                name: 'Afficher les propriétés sur des lignes séparées',
                desc: 'Afficher chaque propriété sur sa propre ligne.'
            },
            selectPropertiesOnClick: {
                name: 'Sélectionner les propriétés au clic',
                desc: 'Cliquer sur une pastille de propriété sélectionne la propriété dans le panneau de navigation.'
            },
            openLinkedNotesOnClick: {
                name: 'Ouvrir les notes liées au clic',
                desc: 'Cliquer sur une pastille de propriété contenant un lien vers une note ouvre la note liée.'
            },
            openUrlsOnClick: {
                name: 'Ouvrir les URL au clic',
                desc: "Cliquer sur une pastille de propriété contenant une URL ouvre l'URL."
            },
            dateFormat: {
                name: 'Format de date',
                desc: 'Format pour afficher les dates (utilise le format Moment).',
                placeholder: 'D MMMM YYYY',
                help: 'Formats courants :\nD MMMM YYYY = 25 mai 2022\nDD/MM/YYYY = 25/05/2022\nYYYY-MM-DD = 2022-05-25\n\nJetons :\nYYYY/YY = année\nMMMM/MMM/MM = mois\nDD/D = jour\ndddd/ddd = jour de la semaine',
                helpTooltip: 'Format avec Moment',
                momentLinkText: 'format Moment'
            },
            timeFormat: {
                name: "Format d'heure",
                desc: 'Format pour afficher les heures (utilise le format Moment).',
                placeholder: 'HH:mm',
                help: 'Formats courants :\nHH:mm = 14:30 (24 heures)\nh:mm a = 2:30 PM (12 heures)\nHH:mm:ss = 14:30:45\nh:mm:ss a = 2:30:45 PM\n\nJetons :\nHH/H = 24 heures\nhh/h = 12 heures\nmm = minutes\nss = secondes\na = AM/PM',
                helpTooltip: 'Format avec Moment',
                momentLinkText: 'format Moment'
            },
            showNotePreview: {
                name: "Afficher l'aperçu de la note",
                desc: "Afficher le texte d'aperçu sous les noms des notes."
            },
            skipHeadingsInPreview: {
                name: "Ignorer les en-têtes dans l'aperçu",
                desc: "Ignorer les lignes d'en-tête lors de la génération du texte d'aperçu."
            },
            skipCodeBlocksInPreview: {
                name: "Ignorer les blocs de code dans l'aperçu",
                desc: "Ignorer les blocs de code lors de la génération du texte d'aperçu."
            },
            skipCalloutsInPreview: {
                name: "Ignorer les callouts dans l'aperçu",
                desc: "Ignorer les blocs de callout lors de la génération du texte d'aperçu."
            },
            stripHtmlInPreview: {
                name: 'Supprimer le HTML dans les aperçus',
                desc: "Supprimer les balises HTML du texte d'aperçu. Peut affecter les performances sur les longues notes."
            },
            stripLatexInPreview: {
                name: 'Supprimer le LaTeX dans les aperçus',
                desc: "Supprimer les expressions LaTeX en ligne et en bloc du texte d'aperçu."
            },
            previewProperties: {
                name: "Propriétés d'aperçu",
                desc: "Liste séparée par des virgules de propriétés frontmatter pour le texte d'aperçu. La première propriété avec du texte sera utilisée.",
                placeholder: 'summary, description, abstract'
            },
            fallbackToNoteContent: {
                name: 'Revenir au contenu de la note',
                desc: "Afficher le contenu de la note en aperçu lorsqu'aucune des propriétés spécifiées ne contient de texte."
            },
            previewRows: {
                name: "Lignes d'aperçu",
                desc: "Nombre de lignes à afficher pour le texte d'aperçu.",
                options: {
                    '1': '1 ligne',
                    '2': '2 lignes',
                    '3': '3 lignes',
                    '4': '4 lignes',
                    '5': '5 lignes'
                }
            },
            titleRows: {
                name: 'Lignes de titre',
                desc: 'Nombre de lignes à afficher pour les titres des notes.',
                options: {
                    '1': '1 ligne',
                    '2': '2 lignes',
                    '3': '3 lignes'
                }
            },
            useFolderColor: {
                name: 'Utiliser la couleur du dossier',
                desc: "Colorer les titres de notes et les icônes de fichier avec la couleur du dossier parent lorsqu'aucune couleur de fichier personnalisée n'est définie. Priorité : couleur de fichier personnalisée > couleur du dossier > couleur par défaut."
            },
            showFeatureImage: {
                name: "Afficher l'image vedette",
                desc: 'Affiche une miniature de la première image trouvée dans la note.'
            },
            forceSquareFeatureImage: {
                name: "Forcer l'image vedette carrée",
                desc: 'Afficher les images vedettes sous forme de miniatures carrées.'
            },
            featureImageProperties: {
                name: "Propriétés d'image",
                desc: 'Liste de propriétés frontmatter séparées par des virgules à vérifier en premier. Se rabat sur la première image dans le contenu markdown.',
                placeholder: 'thumbnail, featureResized, feature'
            },
            featureImageExcludeProperties: {
                name: 'Exclure les notes avec propriétés',
                desc: "Liste de propriétés frontmatter séparées par des virgules. Les notes contenant l'une de ces propriétés ne stockent pas d'images vedettes.",
                placeholder: 'private, confidential'
            },
            featureImageDisplaySize: {
                name: "Taille d'affichage de l'image vedette",
                desc: 'Taille maximale de rendu pour les images vedettes dans les listes de notes.',
                options: {
                    '64': '64 px',
                    '96': '96 px',
                    '128': '128 px'
                }
            },
            featureImagePixelSize: {
                name: "Taille en pixels de l'image vedette",
                desc: 'Résolution utilisée lors de la génération des vignettes stockées des images vedettes. Augmentez cette valeur si les aperçus plus grands semblent flous.',
                options: {
                    '256x144': '256 x 144 px',
                    '384x216': '384 x 216 px',
                    '512x288': '512 x 288 px'
                }
            },

            downloadExternalFeatureImages: {
                name: 'Télécharger les images externes',
                desc: 'Télécharger les images distantes et les miniatures YouTube pour les images vedettes.'
            },
            hideExportedPreviewImages: {
                name: 'Masquer les images de prévisualisation exportées',
                desc: 'Masquer les fichiers PNG de prévisualisation de dessin exportés. Activez « Afficher les éléments masqués » pour les afficher.'
            },
            drawingIntegrationInfo: {
                intro: 'Notebook Navigator affiche les fichiers PNG exportés par Excalidraw comme prévisualisations de dessin.',
                items: [
                    "Dans les **paramètres d'Excalidraw**, ouvrez **Embedding Excalidraw into your Notes and Exporting**, puis **Export Settings**, puis **Auto-export Settings**.",
                    'Activez **Auto-export PNG**. Activez éventuellement **Export both dark- and light-themed image**.',
                    'Notebook Navigator recherche **Drawing.excalidraw.png**, **Drawing.excalidraw.dark.png** ou **Drawing.excalidraw.light.png**.',
                    "Tant que **Masquer les images de prévisualisation exportées** est activé, les fichiers PNG n'apparaissent que si **Afficher les éléments masqués** est également activé."
                ]
            },
            showRootFolder: {
                name: 'Afficher le dossier racine',
                desc: "Afficher le nom du coffre comme dossier racine dans l'arborescence."
            },
            showFolderIcons: {
                name: 'Afficher les icônes de dossier',
                desc: 'Afficher les icônes à côté des dossiers dans le panneau de navigation.'
            },
            inheritFolderColors: {
                name: 'Hériter des couleurs de dossier',
                desc: 'Les sous-dossiers héritent de la couleur des dossiers parents.'
            },
            folderSortOrder: {
                name: 'Ordre de tri des dossiers',
                desc: 'Faites un clic droit sur un dossier pour définir un ordre de tri différent pour ses éléments enfants.',
                options: {
                    alphaAsc: 'A à Z',
                    alphaDesc: 'Z à A'
                }
            },
            showFileCount: {
                name: 'Afficher le nombre de fichiers',
                desc: 'Afficher le nombre de fichiers à côté des dossiers, mots-clés et propriétés.'
            },
            showShortcutAndRecentItemIcons: {
                name: 'Afficher les icônes pour les raccourcis et les éléments récents',
                desc: 'Afficher les icônes à côté des éléments dans les sections Raccourcis et Récents.'
            },
            interfaceIcons: {
                name: "Icônes de l'interface",
                desc: "Modifier les icônes de barre d'outils, dossiers, mots-clés, propriétés, éléments épinglés, recherche et tri.",
                buttonText: 'Modifier les icônes'
            },
            applyColorToIconsOnly: {
                name: 'Appliquer la couleur uniquement aux icônes',
                desc: "Lorsqu'activé, les couleurs personnalisées sont appliquées uniquement aux icônes. Lorsque désactivé, les couleurs sont appliquées aux icônes et aux étiquettes de texte."
            },
            navRainbowMode: {
                name: 'Mode couleurs arc-en-ciel (profil du coffre)',
                desc: 'Appliquer les couleurs arc-en-ciel dans le panneau de navigation.',
                options: {
                    off: 'Désactivé',
                    textColor: 'Couleur du texte',
                    backgroundColor: 'Couleur de fond'
                }
            },
            navRainbowIntensity: {
                name: 'Intensité des couleurs (profil du coffre)',
                desc: 'Avec la couleur de fond, définit l’opacité des couleurs arc-en-ciel. Avec la couleur du texte, définit la part de couleur arc-en-ciel mélangée à la couleur du texte.'
            },
            navRainbowShortcuts: {
                name: 'Raccourcis',
                desc: 'Colore les raccourcis avec le thème arc-en-ciel sélectionné.'
            },
            navRainbowRecentItems: {
                name: 'Éléments récents',
                desc: 'Colore les éléments récents avec le thème arc-en-ciel sélectionné.'
            },
            navRainbowFolders: {
                name: 'Dossiers',
                desc: 'Colore les dossiers avec le thème arc-en-ciel sélectionné.'
            },
            navRainbowFolderScope: 'Portée des dossiers',
            navRainbowTags: {
                name: 'Mots-clés',
                desc: 'Colore les mots-clés avec le thème arc-en-ciel sélectionné.'
            },
            navRainbowTagScope: 'Portée des mots-clés',
            navRainbowProperties: {
                name: 'Propriétés',
                desc: 'Colore les propriétés avec le thème arc-en-ciel sélectionné.'
            },
            navRainbowPropertyScope: 'Portée des propriétés',
            navRainbowScopeOptions: {
                root: 'Niveau racine',
                child: 'Niveau enfant',
                all: 'Tous les niveaux'
            },
            navRainbowNoTheme: 'Aucun',
            navRainbowThemes: {
                name: 'Thèmes arc-en-ciel',
                desc: 'Créer, modifier et supprimer des thèmes arc-en-ciel personnalisés.',
                buttonText: 'Gérer les thèmes'
            },
            navRainbowCopyLightToDark: 'Copier la couleur du mode clair vers le mode sombre', // (English: Copy light mode color to dark mode)
            collapseItems: {
                name: 'Replier les éléments',
                desc: 'Choisissez ce que le bouton déplier/replier tout affecte.',
                options: {
                    all: 'Tout',
                    foldersOnly: 'Dossiers uniquement',
                    tagsOnly: 'Mots-clés uniquement',
                    propertiesOnly: 'Propriétés uniquement'
                }
            },
            keepSelectedItemExpanded: {
                name: "Garder l'élément sélectionné déplié",
                desc: "Lors du repliement, garde l'élément sélectionné et ses parents dépliés."
            },
            excludeVaultRootFromCollapse: {
                name: 'Ignorer la racine du coffre lors du repliement',
                desc: 'Lors du repliement de tous les éléments, garde le dossier racine du coffre dans son état actuel.'
            },
            treeIndentation: {
                name: "Indentation de l'arbre",
                desc: "Ajuster la largeur d'indentation pour les dossiers, mots-clés et propriétés imbriqués (pixels)."
            },
            navItemHeight: {
                name: 'Hauteur de ligne',
                desc: 'Ajuster la hauteur des dossiers, mots-clés et propriétés dans le panneau de navigation (pixels).'
            },
            navItemHeightScaleText: {
                name: 'Adapter le texte à la hauteur de ligne',
                desc: 'Réduit le texte de navigation lorsque la hauteur de ligne est diminuée.'
            },
            showIndentGuides: {
                name: "Afficher les guides d'indentation",
                desc: "Afficher les guides d'indentation pour les dossiers, mots-clés et propriétés imbriqués."
            },
            navCountLeaderStyle: {
                name: 'Afficher les points de conduite',
                desc: 'Afficher des points, des tirets ou une ligne entre les noms des éléments et le nombre de fichiers.',
                options: {
                    none: 'Aucun',
                    dots: 'Points (...)',
                    dashes: 'Tirets (---)',
                    line: 'Ligne'
                }
            },
            rootItemSpacing: {
                name: 'Espacement des éléments racine',
                desc: 'Espacement entre les dossiers, mots-clés et propriétés de niveau racine (pixels).'
            },
            showTags: {
                name: 'Afficher les mots-clés',
                desc: 'Afficher la section des mots-clés dans le navigateur.'
            },
            tagSource: {
                name: 'Source des mots-clés',
                desc: 'Avec le frontmatter seul, les mots-clés du corps de la note sont masqués et restent inchangés lorsque des mots-clés sont renommés, retirés ou supprimés.',
                options: {
                    all: 'Frontmatter et corps de la note',
                    frontmatter: 'Frontmatter uniquement'
                }
            },
            showTagIcons: {
                name: 'Afficher les icônes de mots-clés',
                desc: 'Afficher les icônes à côté des mots-clés dans le panneau de navigation.'
            },
            inheritTagColors: {
                name: 'Hériter les couleurs de mots-clés',
                desc: 'Les mots-clés enfants héritent de la couleur des mots-clés parents.'
            },
            tagSortOrder: {
                name: 'Ordre de tri des mots-clés',
                desc: 'Faites un clic droit sur un mot-clé pour définir un ordre de tri différent pour ses éléments enfants.',
                options: {
                    alphaAsc: 'A à Z',
                    alphaDesc: 'Z à A',
                    frequency: 'Fréquence',
                    lowToHigh: 'croissant',
                    highToLow: 'décroissant'
                }
            },
            showTagsFolder: {
                name: 'Afficher le dossier des mots-clés',
                desc: 'Afficher « Mots-clés » comme un dossier repliable.'
            },
            showUntaggedNotes: {
                name: 'Afficher les notes sans mot-clé',
                desc: "Afficher l'élément « Sans mot-clé » pour les notes sans aucun mot-clé."
            },
            filterTagsBySelection: {
                name: 'Filtrer les mots-clés par sélection',
                desc: 'Afficher uniquement les mots-clés présents dans les notes du dossier ou de la propriété sélectionnée.'
            },
            keepEmptyTagsProperty: {
                name: 'Conserver la propriété tags après suppression du dernier mot-clé',
                desc: 'Conserve la propriété tags dans le frontmatter lorsque tous les mots-clés sont supprimés. Si désactivé, la propriété tags est supprimée du frontmatter.'
            },
            showProperties: {
                name: 'Afficher les propriétés',
                desc: 'Afficher la section des propriétés dans le navigateur.',
                propertyKeysInfoPrefix: 'Configurer les propriétés dans ',
                propertyKeysInfoLinkText: 'Général > Clés de propriétés',
                propertyKeysInfoSuffix: ''
            },
            showPropertyIcons: {
                name: 'Afficher les icônes de propriétés',
                desc: 'Afficher les icônes à côté des propriétés dans le panneau de navigation.'
            },
            inheritPropertyColors: {
                name: 'Hériter des couleurs de propriété',
                desc: 'Les valeurs de propriété héritent de la couleur et du fond de leur clé de propriété.'
            },
            propertySortOrder: {
                name: 'Ordre de tri des propriétés',
                desc: 'Cliquez droit sur une propriété pour définir un ordre de tri différent pour ses valeurs.',
                options: {
                    alphaAsc: 'A à Z',
                    alphaDesc: 'Z à A',
                    frequency: 'Fréquence',
                    lowToHigh: 'croissant',
                    highToLow: 'décroissant'
                }
            },
            showPropertiesFolder: {
                name: 'Afficher le dossier des propriétés',
                desc: 'Afficher « Propriétés » comme un dossier repliable.'
            },
            filterPropertiesBySelection: {
                name: 'Filtrer les propriétés par sélection',
                desc: 'Afficher uniquement les propriétés présentes dans les notes du dossier ou du mot-clé sélectionné.'
            },
            hideTags: {
                name: 'Masquer les mots-clés (profil du coffre)',
                desc: 'Liste séparée par des virgules de motifs de mots-clés. Motifs de nom : tag* (commence par), *tag (termine par). Motifs de chemin : archive (mot-clé et descendants), archive/* (descendants uniquement), projets/*/brouillons (joker intermédiaire).',
                placeholder: 'archive*, *brouillon, projets/*/ancien'
            },
            hideNotesWithTags: {
                name: 'Masquer les notes avec des mots-clés (profil du coffre)',
                desc: 'Liste séparée par des virgules de motifs de mots-clés. Les notes contenant un mot-clé correspondant sont masquées. Motifs de nom : tag* (commence par), *tag (termine par). Motifs de chemin : archive (mot-clé et descendants), archive/* (descendants uniquement), projets/*/brouillons (joker intermédiaire).',
                placeholder: 'archive*, *brouillon, projets/*/ancien'
            },
            enableFolderNotes: {
                name: 'Activer les notes de dossier',
                desc: 'Les dossiers ayant un fichier de note correspondant sont affichés comme des liens cliquables.'
            },
            folderNoteType: {
                name: 'Type de note de dossier par défaut',
                desc: "Type de note de dossier créé depuis le menu contextuel et privilégié lorsqu'un dossier contient des notes de dossier de plusieurs types.",
                options: {
                    ask: 'Demander lors de la création',
                    markdown: 'Markdown',
                    canvas: 'Canvas',
                    base: 'Base'
                }
            },
            folderNoteName: {
                name: 'Nom de la note de dossier',
                desc: 'Nom de la note de dossier sans extension. Utilisez {{folder}} pour insérer le nom du dossier, ou saisissez un nom fixe comme index.'
            },
            folderNoteTemplate: {
                name: 'Modèle de note de dossier',
                desc: "Fichier modèle utilisé lors de la création de notes de dossier. Les modèles Markdown peuvent utiliser Templater. Les modèles Canvas et Base sont copiés comme contenu de fichier. Définir l'emplacement du dossier de modèles dans Opérations sur les fichiers et modèles > Modèles.",
                formatWarning: 'Le format du modèle doit correspondre au type de note de dossier sélectionné : .md, .canvas ou .base.'
            },
            folderNamesOpenFolderNotes: {
                name: 'Les noms de dossier ouvrent les notes de dossier',
                desc: "Cliquer sur un nom de dossier ouvre sa note de dossier. Lorsque cette option est désactivée, les notes de dossier fournissent uniquement des métadonnées de dossier comme le nom, l'icône et la couleur."
            },
            hideFolderNoteInList: {
                name: 'Masquer les notes de dossier dans la liste',
                desc: 'Masquer les notes de dossier dans la liste des fichiers.'
            },
            pinCreatedFolderNote: {
                name: 'Épingler les notes de dossier créées',
                desc: 'Épingler les notes de dossier lors de leur création depuis le menu contextuel.'
            },
            folderNoteOpenLocation: {
                name: 'Ouvrir les notes de dossier dans',
                desc: "Choisir où les notes de dossier s'ouvrent lors du clic sur les liens de notes de dossier.",
                options: {
                    currentTab: 'Onglet actuel',
                    newTab: 'Nouvel onglet',
                    rightSidebar: 'Barre latérale droite'
                }
            },
            showClosestFolderNoteInRightSidebar: {
                name: 'Barre latérale droite : Afficher la note de dossier la plus proche',
                desc: "Lorsqu'un dossier est sélectionné, la barre latérale droite affiche automatiquement la note de dossier ancêtre la plus proche."
            },
            confirmBeforeDelete: {
                name: 'Confirmer avant de supprimer',
                desc: 'Afficher une boîte de dialogue de confirmation lors de la suppression de notes ou de dossiers'
            },
            deleteAttachments: {
                name: 'Supprimer les pièces jointes lors de la suppression de fichiers',
                desc: "Supprimer automatiquement les pièces jointes liées et les aperçus de dessins générés s'ils ne sont pas utilisés ailleurs",
                options: {
                    ask: 'Demander à chaque fois',
                    always: 'Toujours',
                    never: 'Jamais'
                }
            },
            moveFileConflicts: {
                name: 'Conflits de déplacement',
                desc: "Lors du déplacement d'un fichier dans un dossier où un fichier du même nom existe déjà. Demander à chaque fois (renommer, écraser, annuler) ou toujours renommer.",
                options: {
                    ask: 'Demander à chaque fois',
                    rename: 'Toujours renommer'
                }
            },
            metadataCleanup: {
                name: 'Nettoyer les métadonnées',
                desc: "Supprime les métadonnées orphelines laissées lorsque des fichiers, dossiers, mots-clés ou propriétés sont supprimés, déplacés ou renommés en dehors d'Obsidian. Cela n'affecte que le fichier de configuration de Notebook Navigator.",
                buttonText: 'Nettoyer les métadonnées',
                error: 'Échec du nettoyage des paramètres',
                loading: 'Vérification des métadonnées...',
                statusClean: 'Aucune métadonnée à nettoyer',
                statusCounts:
                    'Éléments orphelins : {folders} dossiers, {tags} mots-clés, {properties} propriétés, {files} fichiers, {pinned} épingles, {separators} séparateurs'
            },
            rebuildCache: {
                name: 'Reconstruire le cache',
                desc: 'Utilisez ceci si des mots-clés manquent, les aperçus sont incorrects ou des images vedettes manquent. Cela peut arriver après des conflits de synchronisation ou des fermetures inattendues.',
                buttonText: 'Reconstruire le cache',
                error: 'Échec de la reconstruction du cache',
                indexingTitle: 'Indexation du coffre...',
                progress: 'Mise à jour du cache de Notebook Navigator.'
            },
            iconPackManagement: {
                downloadButton: 'Télécharger',
                downloadingLabel: 'Téléchargement...',
                removeButton: 'Supprimer',
                statusInstalled: 'Téléchargé (version {version})',
                statusNotInstalled: 'Non téléchargé',
                versionUnknown: 'inconnue',
                downloadFailed: 'Échec du téléchargement de {name}. Vérifiez votre connexion et réessayez.',
                removeFailed: 'Échec de la suppression de {name}.',
                infoNote:
                    "Les packs d'icônes téléchargés synchronisent l'état d'installation entre les appareils. Les packs d'icônes restent dans la base de données locale sur chaque appareil ; la synchronisation ne fait que suivre s'ils doivent être téléchargés ou supprimés. Les packs d'icônes sont téléchargés depuis le dépôt Notebook Navigator (https://github.com/johansan/notebook-navigator/tree/main/icon-assets)."
            },
            useFrontmatterMetadata: {
                name: 'Utiliser les métadonnées du frontmatter',
                desc: 'Utiliser le frontmatter pour le nom de note, horodatages, icônes et couleurs'
            },
            frontmatterNameFields: {
                name: 'Champs de nom',
                desc: 'Liste de champs frontmatter séparés par des virgules. La première valeur non vide est utilisée. Retombe sur le nom du fichier.',
                placeholder: 'title, name'
            },
            frontmatterNameFormat: {
                name: 'Format du nom de note',
                desc: "Nom affiché pour les notes qui ont un nom dans le frontmatter. {{name}} est le nom du frontmatter, {{filename}} le nom du fichier et {{date}} ou {{date:FORMAT}} la date d'une note quotidienne. Si le format contient {{date}}, les notes qui ne sont pas des notes quotidiennes affichent seulement le nom du frontmatter.",
                placeholder: '{{name}}'
            },
            frontmatterIconField: {
                name: "Champ d'icône",
                desc: 'Champ frontmatter pour les icônes de fichier. Laisser vide pour utiliser les icônes enregistrées dans les paramètres.',
                placeholder: 'icon'
            },
            frontmatterColorField: {
                name: 'Champ de couleur',
                desc: 'Champ frontmatter pour les couleurs de fichier. Laisser vide pour utiliser les couleurs enregistrées dans les paramètres.',
                placeholder: 'color'
            },
            frontmatterBackgroundField: {
                name: "Champ d'arrière-plan",
                desc: "Champ frontmatter pour les couleurs d'arrière-plan. Laisser vide pour utiliser les couleurs d'arrière-plan enregistrées dans les paramètres.",
                placeholder: 'background'
            },
            migrateIconsAndColorsFromSettings: {
                name: 'Migrer les icônes et couleurs depuis les paramètres',
                desc: 'Stocké dans les paramètres : {icons} icônes, {colors} couleurs.',
                button: 'Migrer',
                buttonWorking: 'Migration...',
                noticeNone: 'Aucune icône ou couleur de fichier stockée dans les paramètres.',
                noticeDone: 'Migrées {migratedIcons}/{icons} icônes, {migratedColors}/{colors} couleurs.',
                noticeFailures: 'Entrées en échec : {failures}.',
                noticeError: 'Échec de la migration. Consultez la console pour plus de détails.'
            },
            frontmatterCreatedField: {
                name: "Champ d'horodatage de création",
                desc: "Nom du champ frontmatter pour l'horodatage de création. Laisser vide pour utiliser uniquement la date du système.",
                placeholder: 'created'
            },
            frontmatterModifiedField: {
                name: "Champ d'horodatage de modification",
                desc: "Nom du champ frontmatter pour l'horodatage de modification. Laisser vide pour utiliser uniquement la date du système.",
                placeholder: 'modified'
            },
            frontmatterTimestampFormat: {
                name: "Format d'horodatage",
                desc: "Format utilisé pour analyser les horodatages dans le frontmatter. Laisser vide pour utiliser l'analyse ISO 8601.",
                helpTooltip: 'Format avec Moment',
                momentLinkText: 'format Moment',
                help: 'Formats courants :\nYYYY-MM-DD[T]HH:mm:ss → 2025-01-04T14:30:45\nYYYY-MM-DD[T]HH:mm:ssZ → 2025-08-07T16:53:39+02:00\nDD/MM/YYYY HH:mm:ss → 04/01/2025 14:30:45\nMM/DD/YYYY h:mm:ss a → 01/04/2025 2:30:45 PM'
            },
            supportDevelopment: {
                name: 'Soutenir le développement',
                desc: 'Si vous aimez utiliser Notebook Navigator, veuillez envisager de soutenir son développement continu.',
                buttonText: '❤️ Sponsoriser',
                coffeeButton: '☕️ Offrez-moi un café'
            },
            markdownPointBanner: {
                heading: 'Vous créez des présentations ?',
                atTop: {
                    name: 'Afficher la bannière MarkdownPoint en haut des paramètres',
                    desc: 'Désactivez pour afficher la bannière sous les paramètres.'
                },
                messages: [
                    { headline: 'Écrivez vos diapos dans Obsidian.', subtext: 'Puis mettez en page et animez dans MarkdownPoint.' },
                    { headline: 'De belles présentations, gratuitement.', subtext: 'Ni abonnement ni pub. Tout simplement gratuit.' },
                    { headline: 'Chaque présentation est un dossier local.', subtext: 'Tout ce que vous créez vous appartient.' },
                    { headline: 'Animez comme dans Apple Motion.', subtext: 'Avec images clés, tracés et morphs.' },
                    { headline: 'Utilisez des modèles 3D dans vos diapos.', subtext: 'Importez un GLB ou glTF, ou générez avec Meshy.' },
                    { headline: 'Collaborez dans Dropbox ou OneDrive.', subtext: 'En temps réel, avec pointeurs et commentaires.' },
                    {
                        headline: 'Voyez tout le texte en un seul endroit.',
                        subtext: 'Dans la structure, modifiez directement le Markdown.'
                    },
                    { headline: 'Un magnétisme qui marche tout seul.', subtext: 'Alignez par espacement, taille et angle.' },
                    { headline: 'Exportez vos présentations en vidéo 4K.', subtext: 'Avec animations, sons et musique.' },
                    { headline: 'Personnages 3D qui marchent et courent.', subtext: 'Animez tout objet avec Agent, intégré à l’app.' },
                    { headline: 'Surlignez avec des ==signes égal==.', subtext: '**Gras** et *italique* fonctionnent aussi.' },
                    {
                        headline: 'Graphiques et tableaux entièrement gérés.',
                        subtext: 'Colonnes, barres, courbes, secteurs et plus encore.'
                    },
                    { headline: 'Partagez vos présentations en pages web.', subtext: 'Publiez-les avec un compte gratuit.' },
                    { headline: 'Éclairage 3D avancé comme dans Blender.', subtext: 'Lumières point, directionnelle, spot et surface.' },
                    { headline: 'Versionnez vos présentations avec Git.', subtext: 'Une présentation est un fichier MD et un JSON.' },
                    { headline: 'Restez concentré sur le contenu.', subtext: 'Obsidian pour écrire, MarkdownPoint pour agencer.' },
                    { headline: 'Prise en charge avancée des thèmes.', subtext: 'Créez le vôtre ou parcourez la galerie en ligne.' },
                    { headline: 'Physique des corps rigides intégrée.', subtext: 'Donnez vie à vos scènes 3D.' },
                    { headline: 'Opérations avancées sur les figures.', subtext: 'Unir, soustraire, croiser ou exclure des figures.' },
                    { headline: 'Code, LaTeX et Mermaid pris en charge.', subtext: 'Tout ce que vous attendez d’un éditeur Markdown.' },
                    { headline: 'Gratuit pour un usage perso et pro.', subtext: 'Disponible pour Linux, Mac et Windows.' }
                ]
            },
            checkForNewVersionOnStart: {
                name: 'Vérifier les nouvelles versions au démarrage',
                desc: "Vérifie les nouvelles versions du plugin au démarrage et affiche une notification lorsqu'une mise à jour est disponible. Les vérifications ont lieu au maximum une fois par jour.",
                status: 'Nouvelle version disponible : {version}'
            },
            startupDebugLogging: {
                name: 'Journal de débogage du démarrage',
                desc: 'Écrit les diagnostics de démarrage dans un fichier Markdown horodaté à la racine du coffre, puis s’arrête une fois le démarrage stabilisé. Le fichier peut être synchronisé et contenir des chemins de fichiers.'
            },
            whatsNew: {
                name: 'Nouveautés dans Notebook Navigator {version}',
                desc: 'Voir les mises à jour et améliorations récentes',
                buttonText: 'Voir les mises à jour récentes'
            },
            showReleaseNotes: {
                name: 'Afficher les nouveautés après une mise à jour',
                desc: 'Désactivez cette option pour empêcher l’ouverture automatique de la fenêtre des nouveautés après les mises à jour.'
            },
            masteringVideo: {
                name: 'Maîtriser Notebook Navigator (vidéo)',
                desc: 'Cette vidéo couvre tout ce dont vous avez besoin pour être productif avec Notebook Navigator, y compris les raccourcis clavier, la recherche, les mots-clés et la personnalisation avancée.'
            },
            cacheStatistics: {
                localCache: 'Cache local',
                items: 'éléments',
                withTags: 'avec mots-clés',
                withPreviewText: 'avec texte de prévisualisation',
                withFeatureImage: 'avec image vedette',
                withMetadata: 'avec métadonnées'
            },
            metadataInfo: {
                successfullyParsed: 'Analysés avec succès',
                itemsWithName: 'éléments avec nom',
                withCreatedDate: 'avec date de création',
                withModifiedDate: 'avec date de modification',
                withIcon: 'avec icône',
                withColor: 'avec couleur',
                failedToParse: "Échec de l'analyse",
                createdDates: 'dates de création',
                modifiedDates: 'dates de modification',
                checkTimestampFormat: "Vérifiez le format d'horodatage.",
                exportFailed: 'Exporter les erreurs'
            }
        }
    },
    whatsNew: {
        title: 'Nouveautés dans Notebook Navigator',
        openBannerImage: 'Ouvrir l’image de bannière de la version',
        supportMessage: 'Si vous trouvez Notebook Navigator utile, veuillez envisager de soutenir son développement.',
        supportButton: 'Offrir un café',
        thanksButton: 'Merci !'
    }
};
