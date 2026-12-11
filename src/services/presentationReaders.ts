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

// The readers PresentationService uses, in the module the plugin requires on first use. Requiring the readers module
// itself would keep its every export in main.js, because the bundler drops no export of a required module; importing
// them by name here keeps main.js to these readers and what they call.
export {
    caselessKey,
    findPresentationPair,
    holdsPresentationPair,
    readPresentationFile,
    readPresentationMarkdown,
    readPresentationTheme,
    VERSION_ID,
    VERSIONS_FOLDER
} from '../readers/markdownpoint-readers';
