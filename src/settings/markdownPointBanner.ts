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

import { setIcon, type SettingDefinitionGroup } from 'obsidian';
import { MARKDOWNPOINT_URL } from '../constants/urls';
import { strings } from '../i18n';
import { MARKDOWNPOINT_BANNER_ICON, NOTEBOOK_NAVIGATOR_BANNER_ICON } from './markdownPointBannerIcons';
import { createGroupDefinition, createRenderDefinition } from './nativeSettingControls';

function renderBannerRow(settingEl: HTMLElement): () => void {
    settingEl.addClass('nn-markdownpoint-setting');
    const banner = settingEl.createDiv({ cls: 'nn-markdownpoint-banner' });
    const link = banner.createEl('a', {
        cls: 'nn-markdownpoint-strip',
        href: MARKDOWNPOINT_URL,
        attr: { target: '_blank', rel: 'noopener noreferrer' }
    });

    const icons = link.createSpan({ cls: 'nn-markdownpoint-visual', attr: { 'aria-hidden': 'true' } });
    icons.createEl('img', { cls: 'nn-markdownpoint-notebook', attr: { src: NOTEBOOK_NAVIGATOR_BANNER_ICON, alt: '' } });
    icons.createEl('img', { cls: 'nn-markdownpoint-app', attr: { src: MARKDOWNPOINT_BANNER_ICON, alt: '' } });

    const text = strings.settings.items.markdownPointBanner;
    const copy = link.createSpan({ cls: 'nn-markdownpoint-copy' });
    copy.createSpan({ cls: 'nn-markdownpoint-greeting', text: text.greeting });
    copy.createSpan({ cls: 'nn-markdownpoint-notes', text: text.notes });
    copy.appendText(' ');

    // Keep the whole sentence translatable. The underlined app name can move with the word order.
    const [before, after] = text.slides.split('{app}');
    copy.appendText(before);
    copy.createSpan({ cls: 'nn-markdownpoint-name', text: 'MarkdownPoint', attr: { dir: 'ltr' } });
    copy.appendText(after);
    setIcon(link.createSpan({ cls: 'nn-markdownpoint-link-icon', attr: { 'aria-hidden': 'true' } }), 'lucide-external-link');

    // Obsidian reuses this row and clears only its controls. Remove the custom content before the next render.
    return () => banner.remove();
}

export function createMarkdownPointBannerDefinitions(placement: 'top' | 'below', isAtTop: () => boolean): SettingDefinitionGroup[] {
    return [
        createGroupDefinition(
            undefined,
            [
                createRenderDefinition({
                    name: 'MarkdownPoint',
                    searchable: false,
                    render: setting => renderBannerRow(setting.settingEl)
                })
            ],
            { cls: 'nn-markdownpoint-group', visible: () => isAtTop() === (placement === 'top') }
        )
    ];
}
