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
import { describe, expect, it } from 'vitest';
import { getReleaseBannerUrl, getReleaseVideoOpenUrl } from '../../src/constants/urls';

describe('release banner URLs', () => {
    it('keeps the file extension declared by the release note', () => {
        expect(getReleaseBannerUrl('3.3.4.gif')).toBe(
            'https://raw.githubusercontent.com/johansan/notebook-navigator/main/images/version-banners/3.3.4.gif'
        );
        expect(getReleaseBannerUrl('3.6.0.mp4')).toBe(
            'https://raw.githubusercontent.com/johansan/notebook-navigator/main/images/version-banners/3.6.0.mp4'
        );
    });

    it('uses browser-playable CDN URLs when opening release videos', () => {
        expect(getReleaseVideoOpenUrl('3.6.0.mp4')).toBe(
            'https://cdn.jsdelivr.net/gh/johansan/notebook-navigator@main/images/version-banners/3.6.0.mp4'
        );
    });
});
