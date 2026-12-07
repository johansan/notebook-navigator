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

/** @type {import('stylelint').Config} */
const config = {
    plugins: ['stylelint-no-unsupported-browser-features'],
    rules: {
        'color-hex-length': 'long',
        'declaration-block-no-duplicate-properties': true,
        'declaration-no-important': true,
        'no-duplicate-selectors': true,
        'plugin/no-unsupported-browser-features': [
            true,
            {
                // Matches the Chromium targets reported by Obsidian's CSS lint.
                browsers: ['Chrome 144', 'Chrome 146', 'Chrome 148']
            }
        ],
        'selector-pseudo-class-disallowed-list': ['has'],
        'shorthand-property-no-redundant-values': true
    }
};

export default config;
