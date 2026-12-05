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

const NOTEBOOK_NAVIGATOR_REPOSITORY = 'johansan/notebook-navigator';
const NOTEBOOK_NAVIGATOR_RAW_BASE_URL = `https://raw.githubusercontent.com/${NOTEBOOK_NAVIGATOR_REPOSITORY}/main`;
const NOTEBOOK_NAVIGATOR_CDN_BASE_URL = `https://cdn.jsdelivr.net/gh/${NOTEBOOK_NAVIGATOR_REPOSITORY}@main`;

export const NOTEBOOK_NAVIGATOR_RELEASE_CHECK_URL = `https://api.github.com/repos/${NOTEBOOK_NAVIGATOR_REPOSITORY}/releases/latest`;

export const SUPPORT_SPONSOR_URL = 'https://github.com/sponsors/johansan/';
export const SUPPORT_BUY_ME_A_COFFEE_URL = 'https://buymeacoffee.com/johansan';

export const MOMENT_FORMAT_DOCS_URL = 'https://momentjs.com/docs/#/displaying/format/';
export const ICON_ASSETS_REPOSITORY_URL = `https://github.com/${NOTEBOOK_NAVIGATOR_REPOSITORY}/tree/main/icon-assets`;

export const WELCOME_VIDEO_URL = 'https://www.youtube.com/watch?v=m2maDNtho7Y';

/** MarkdownPoint, the author's presentation app, opened from the settings banner */
export const MARKDOWNPOINT_URL = 'https://markdownpoint.com';

/** Builds the raw GitHub URL of a release banner image or video from its file name, extension included. */
export function getReleaseBannerUrl(fileName: string): string {
    return `${NOTEBOOK_NAVIGATOR_RAW_BASE_URL}/images/version-banners/${fileName}`;
}

/**
 * Builds the jsDelivr URL that opens a release banner video in the browser.
 * The modal's <video> element plays the raw GitHub URL, but a browser tab downloads it instead because raw GitHub
 * serves .mp4 files as application/octet-stream; jsDelivr serves them as video/mp4.
 */
export function getReleaseVideoOpenUrl(fileName: string): string {
    return `${NOTEBOOK_NAVIGATOR_CDN_BASE_URL}/images/version-banners/${fileName}`;
}
