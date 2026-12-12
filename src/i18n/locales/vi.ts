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
 * Vietnamese language strings for Notebook Navigator
 * Organized by feature/component for easy maintenance
 */
export const STRINGS_VI = {
    language: {
        downloading: 'Đang tải ngôn ngữ…',
        continueInEnglish: 'Tiếp tục bằng tiếng Anh',
        downloadFailed: 'Không tải được ngôn ngữ. Notebook Navigator đang sử dụng tiếng Anh.'
    },
    // Common UI elements
    common: {
        cancel: 'Hủy', // Button text for canceling dialogs and operations (English: Cancel)
        delete: 'Xóa', // Button text for delete operations in dialogs (English: Delete)
        clear: 'Xóa', // Button text for clearing values (English: Clear)
        remove: 'Gỡ bỏ', // Button text for remove operations in dialogs (English: Remove)
        restoreDefault: 'Khôi phục mặc định', // Button text for restoring values to defaults (English: Restore default)
        submit: 'Gửi', // Button text for submitting forms and dialogs (English: Submit)
        save: 'Lưu', // Button text for saving settings and dialogs (English: Save)
        lightMode: 'Chế độ sáng', // Label for light theme mode (English: Light mode)
        darkMode: 'Chế độ tối', // Label for dark theme mode (English: Dark mode)
        noSelection: 'Chưa chọn gì', // Placeholder text when no folder or tag is selected (English: No selection)
        untagged: 'Không có thẻ', // Label for notes without any tags (English: Untagged)
        featureImageAlt: 'Ảnh nổi bật', // Alt text for thumbnail/preview images (English: Feature image)
        unknownError: 'Lỗi không xác định', // Generic fallback when an error has no message (English: Unknown error)
        clipboardWriteError: 'Không thể ghi vào clipboard',
        updateBannerTitle: 'Có bản cập nhật Notebook Navigator',
        updateBannerInstruction: 'Cập nhật trong Cài đặt -> Plugin cộng đồng',
        previous: 'Trước', // Generic aria label for previous navigation (English: Previous)
        next: 'Sau' // Generic aria label for next navigation (English: Next)
    },

    // List pane
    listPane: {
        emptyStateNoSelection: 'Chọn một thư mục hoặc thẻ để xem ghi chú', // Message shown when no folder or tag is selected (English: Select a folder or tag to view notes)
        emptyStateNoNotes: 'Không có ghi chú', // Message shown when a folder/tag has no notes (English: No notes)
        pinnedSection: 'Đã ghim', // Header for the pinned notes section at the top of file list (English: Pinned)
        notesSection: 'Ghi chú', // Header shown between pinned and regular items when showing documents only (English: Notes)
        filesSection: 'Tệp', // Header shown between pinned and regular items when showing supported or all files (English: Files)
        hiddenItemAriaLabel: '{name} (ẩn)', // Accessibility label applied to list items that are normally hidden
        collapseGroup: 'Thu gọn nhóm',
        expandGroup: 'Mở rộng nhóm',
        manualSortTitle: 'Sắp xếp thủ công: {property}',
        manualSortHint: 'Kéo để sắp xếp lại. Thứ tự được lưu dưới dạng giá trị chỉ số trong thuộc tính "{property}".',
        manualSortNonMarkdownHint: 'Các tệp không phải Markdown được hiển thị ở dưới cùng và không thể sắp xếp lại.',
        unsortedSection: 'Chưa sắp xếp',
        // MarkdownPoint presentation rows: the cover slide count and the presentation.mdpoint detail labels
        presentation: {
            slideCount: '{count} trang chiếu',
            slideCountOne: '1 trang chiếu',
            theme: 'Chủ đề',
            slides: 'Trang chiếu',
            size: 'Kích thước'
        },
        propertyGroupNoValue: 'Không có',
        manualSortDone: 'Xong',
        manualSortMultipleWriteFailure: '{count} tệp thất bại; đầu tiên: {path}: {message}'
    },

    // Tag list
    tagList: {
        untaggedLabel: 'Không có thẻ', // Label for the special item showing notes without tags (English: Untagged)
        tags: 'Thẻ' // Label for the tags virtual folder (English: Tags)
    },

    // Navigation pane
    navigationPane: {
        shortcutsHeader: 'Lối tắt', // Header label for shortcuts section in navigation pane (English: Shortcuts)
        recentFilesHeader: 'Tệp gần đây', // Header label for recent files section in navigation pane (English: Recent files)
        properties: 'Thuộc tính',
        folders: 'Thư mục',
        tags: 'Thẻ',
        calendar: 'Lịch',
        reorderRootFoldersTitle: 'Sắp xếp lại điều hướng',
        reorderRootFoldersHint: 'Dùng mũi tên hoặc kéo để sắp xếp lại',
        vaultRootLabel: 'Vault',
        resetAllFolders: 'Đặt lại tất cả thư mục',
        resetAllTags: 'Đặt lại tất cả thẻ',
        resetAllProperties: 'Đặt lại tất cả thuộc tính',
        pinShortcuts: 'Ghim lối tắt',
        pinShortcutsAndRecentFiles: 'Ghim lối tắt và tệp gần đây',
        unpinShortcuts: 'Bỏ ghim lối tắt',
        unpinShortcutsAndRecentFiles: 'Bỏ ghim lối tắt và tệp gần đây',
        resizePinnedShortcuts: 'Thay đổi kích thước lối tắt đã ghim',
        profileMenuAria: 'Đổi hồ sơ vault'
    },

    navigationCalendar: {
        ariaLabel: 'Lịch',
        dailyNotesNotEnabled: 'Plugin ghi chú hàng ngày chưa được bật.',
        noteHiddenByProfile: 'Ghi chú lịch bị ẩn bởi hồ sơ vault hiện tại.',
        createDailyNote: {
            title: 'Ghi chú hàng ngày mới',
            message: 'Tệp {filename} không tồn tại. Bạn có muốn tạo không?',
            confirmButton: 'Tạo'
        },
        helpModal: {
            title: 'Lối tắt lịch',
            items: [
                'Nhấp vào bất kỳ ngày nào để mở hoặc tạo ghi chú hàng ngày. Tuần, tháng, quý và năm hoạt động tương tự.',
                'Chấm đặc dưới một ngày nghĩa là có ghi chú. Chấm rỗng nghĩa là có nhiệm vụ chưa hoàn thành.',
                'Nếu ghi chú có ảnh nổi bật, nó sẽ hiển thị làm nền của ngày.'
            ],
            dateFilterCmdCtrl: '`Cmd/Ctrl`+nhấp vào ngày để lọc theo ngày đó trong danh sách tệp.',
            dateFilterOptionAlt: '`Option/Alt`+nhấp vào ngày để lọc theo ngày đó trong danh sách tệp.'
        }
    },

    dailyNotes: {
        createFailed: 'Không thể tạo ghi chú hàng ngày.'
    },

    templates: {
        invalidTokens: 'Mẫu "{name}" chứa token không hợp lệ: {tokens}',
        invalidFileNameTokens: 'Định dạng tên tệp của "{name}" chứa token không hợp lệ: {tokens}',
        readFailed: 'Không thể đọc mẫu "{name}". Ghi chú đã được tạo mà không có mẫu.',
        folderNotSet: 'Đặt thư mục mẫu trong Thao tác tệp & mẫu > Mẫu trước khi tạo ghi chú từ mẫu.',
        templateNotFound: 'Không tìm thấy mẫu "{name}".',
        folderNotFound: 'Không tìm thấy thư mục "{name}".',
        templaterMissing: 'Plugin Templater chưa được cài đặt. Thay đổi công cụ mẫu trong Thao tác tệp & mẫu > Mẫu.'
    },

    shortcuts: {
        folderExists: 'Thư mục đã có trong lối tắt',
        noteExists: 'Ghi chú đã có trong lối tắt',
        tagExists: 'Thẻ đã có trong lối tắt',
        propertyExists: 'Thuộc tính đã có trong lối tắt',
        invalidProperty: 'Lối tắt thuộc tính không hợp lệ',
        searchExists: 'Lối tắt tìm kiếm đã tồn tại',
        emptySearchQuery: 'Nhập truy vấn tìm kiếm trước khi lưu',
        emptySearchName: 'Nhập tên trước khi lưu tìm kiếm',
        add: 'Thêm vào lối tắt',
        addNotesCount: 'Thêm {count} ghi chú vào lối tắt',
        addFilesCount: 'Thêm {count} tệp vào lối tắt',
        rename: 'Đổi tên lối tắt',
        remove: 'Gỡ khỏi lối tắt',
        removeAll: 'Xóa tất cả lối tắt',
        removeAllConfirm: 'Xóa tất cả lối tắt?',
        folderNotesPinned: 'Đã ghim {count} ghi chú thư mục',
        addPeriodicNote: 'Thêm ghi chú định kỳ',
        periodicNotes: {
            day: 'Ghi chú hàng ngày',
            week: 'Ghi chú hàng tuần',
            month: 'Ghi chú hàng tháng',
            quarter: 'Ghi chú hàng quý',
            year: 'Ghi chú hàng năm'
        }
    },

    // Pane header
    paneHeader: {
        collapseAllFolders: 'Thu gọn các mục', // Tooltip for button that collapses expanded items (English: Collapse items)
        expandAllFolders: 'Mở rộng tất cả các mục', // Tooltip for button that expands all items (English: Expand all items)
        collapseAllListGroups: 'Thu gọn tất cả nhóm trong danh sách',
        expandAllListGroups: 'Mở rộng tất cả nhóm trong danh sách',
        showCalendar: 'Hiển thị lịch',
        hideCalendar: 'Ẩn lịch',
        newFolder: 'Thư mục mới', // Tooltip for create new folder button (English: New folder)
        newNote: 'Ghi chú mới', // Tooltip for create new note button (English: New note)
        mobileBackToNavigation: 'Quay lại điều hướng', // Mobile-only back button text to return to navigation pane (English: Back to navigation)
        changeChildSortOrder: 'Đổi thứ tự sắp xếp',
        changeSortAndGroup: 'Đổi sắp xếp và nhóm',
        resetViewToDefaults: 'Đặt lại chế độ xem về mặc định',
        manualSort: 'Sắp xếp thủ công',
        editSortOrder: 'Chỉnh sửa thứ tự sắp xếp...',
        removeSortProperty: 'Xóa thuộc tính sắp xếp',
        descendants: 'phần tử con',
        subfolders: 'thư mục con',
        subtags: 'thẻ con',
        childValues: 'giá trị con',
        applySortAndGroupToDescendants: (target: string) => `Áp dụng sắp xếp và nhóm cho ${target}`,
        applyAppearanceToDescendants: (target: string) => `Áp dụng giao diện cho ${target}`,
        resetAppearanceInDescendants: (target: string) => `Đặt lại giao diện trong ${target}`,
        showFolders: 'Hiện điều hướng', // Tooltip for button to show the navigation pane (English: Show navigation)
        reorderRootFolders: 'Sắp xếp lại điều hướng',
        finishRootFolderReorder: 'Hoàn tất',
        showExcludedItems: 'Hiện thư mục, thẻ và ghi chú ẩn', // Tooltip for button to show hidden items (English: Show hidden items)
        hideExcludedItems: 'Ẩn thư mục, thẻ và ghi chú ẩn', // Tooltip for button to hide hidden items (English: Hide hidden items)
        showDualPane: 'Hiện hai ngăn', // Tooltip for button to show dual-pane layout (English: Show dual panes)
        showSinglePane: 'Hiện một ngăn', // Tooltip for button to show single-pane layout (English: Show single pane)
        dualPaneAutoFallbackNotice:
            'Không dùng được hai ngăn khi thanh bên quá hẹp. Để thay đổi, đặt "Khi thanh bên quá hẹp" thành "Không làm gì" trong Cài đặt > Giao diện & hành vi.',
        changeAppearance: 'Đổi giao diện', // Tooltip for button to change folder appearance settings (English: Change appearance)
        changeAppearanceCustomized: 'Đổi giao diện, đã tùy chỉnh',
        showNotesFromSubfolders: 'Hiện ghi chú từ thư mục con',
        showFilesFromSubfolders: 'Hiện tệp từ thư mục con',
        showNotesFromDescendants: 'Hiện ghi chú từ phần tử con',
        showFilesFromDescendants: 'Hiện tệp từ phần tử con',
        search: 'Tìm kiếm' // Tooltip for search button (English: Search)
    },
    // Search input
    searchInput: {
        placeholder: 'Tìm kiếm...', // Placeholder text for search input (English: Search...)
        placeholderVault: 'Tìm kiếm vault...',
        placeholderOmnisearch: 'Omnisearch...', // Placeholder text when Omnisearch provider is active (English: Omnisearch...)
        clearSearch: 'Xóa tìm kiếm', // Tooltip for clear search button (English: Clear search)
        switchToFilterSearch: 'Chuyển sang tìm kiếm bộ lọc',
        switchToOmnisearch: 'Chuyển sang Omnisearch',
        saveSearchShortcut: 'Lưu lối tắt tìm kiếm',
        removeSearchShortcut: 'Gỡ lối tắt tìm kiếm',
        shortcutModalTitle: 'Lưu lối tắt tìm kiếm',
        shortcutNamePlaceholder: 'Nhập tên lối tắt',
        shortcutStartIn: 'Luôn bắt đầu trong: {path}',
        searchHelp: 'Cú pháp tìm kiếm',
        searchHelpTitle: 'Cú pháp tìm kiếm',
        searchHelpModal: {
            intro: 'Tìm kiếm bộ lọc tìm ghi chú theo tên hiển thị, bí danh, thuộc tính, thẻ, ngày và bộ lọc, kết hợp trong một truy vấn (ví dụ: `meeting .status=active #work @thisweek`). Nhấp vào biểu tượng ngôi sao để lưu tìm kiếm làm lối tắt.',
            introInstallOmnisearch: 'Tìm kiếm toàn văn trong nội dung ghi chú yêu cầu plugin Omnisearch.',
            introSwitching: 'Chuyển đổi giữa tìm kiếm bộ lọc và Omnisearch bằng phím mũi tên lên/xuống hoặc nhấp vào biểu tượng tìm kiếm.',
            activeFilterSearch: 'Tìm kiếm bộ lọc đang hoạt động.',
            activeOmnisearch: 'Omnisearch đang hoạt động.',
            omnisearchIntro:
                'Omnisearch thực hiện tìm kiếm toàn văn trong nội dung ghi chú của toàn bộ kho. Notebook Navigator hiển thị các kết quả khớp thuộc về thư mục, thẻ hoặc lựa chọn hiện tại.',
            sections: {
                fileNames: {
                    title: 'Tên tệp và bí danh',
                    items: [
                        '`word` Tìm ghi chú có "word" trong tên hiển thị hoặc bí danh.',
                        '`word1 word2` Mỗi từ phải khớp với tên hiển thị hoặc một trong các bí danh.',
                        '`-word` Loại trừ ghi chú có "word" trong tên hiển thị hoặc bí danh.',
                        '`"text"` Khớp văn bản theo nghĩa đen; cụm từ bắt đầu bằng dấu ngoặc kép không bao giờ được hiểu là thẻ, thuộc tính, ngày hoặc bộ lọc (ví dụ: `".F"`).',
                        '`-"text"` Loại trừ ghi chú có văn bản theo nghĩa đen trong tên hiển thị hoặc bí danh.'
                    ]
                },
                tags: {
                    title: 'Thẻ',
                    items: [
                        '`#tag` Bao gồm ghi chú có thẻ (cũng khớp với thẻ lồng nhau như `#tag/subtag`).',
                        '`#` Chỉ bao gồm ghi chú có thẻ.',
                        '`-#tag` Loại trừ ghi chú có thẻ.',
                        '`-#` Chỉ bao gồm ghi chú không có thẻ.',
                        '`#tag1 #tag2` Khớp cả hai thẻ (AND ngầm định).',
                        '`#tag1 AND #tag2` Khớp cả hai thẻ (AND rõ ràng).',
                        '`#tag1 OR #tag2` Tìm một trong các thẻ.',
                        '`#a OR #b AND #c` AND có độ ưu tiên cao hơn: khớp `#a`, hoặc cả `#b` và `#c`.',
                        'Cmd/Ctrl+Nhấp vào thẻ để thêm với AND. Cmd/Ctrl+Shift+Nhấp để thêm với OR.'
                    ]
                },
                properties: {
                    title: 'Thuộc tính',
                    items: [
                        '`.key` Bao gồm ghi chú có khóa thuộc tính bắt đầu bằng `key`.',
                        '`.key=value` Bao gồm ghi chú có giá trị thuộc tính chứa `value`.',
                        '`.key=null` Bao gồm ghi chú có thuộc tính `key` nhưng không có giá trị. `.key="null"` tìm văn bản `null`.',
                        '`."Reading Status"` Bao gồm ghi chú có khóa thuộc tính chứa khoảng trắng.',
                        '`."Reading Status"="In Progress"` Khóa và giá trị có khoảng trắng phải được đặt trong dấu ngoặc kép.',
                        '`-.key` Loại trừ ghi chú có khóa thuộc tính bắt đầu bằng `key`.',
                        '`-.key=value` Loại trừ ghi chú có giá trị thuộc tính chứa `value`.',
                        '`-.key=null` Loại trừ ghi chú có thuộc tính `key` nhưng không có giá trị.',
                        'Cmd/Ctrl+Nhấp vào thuộc tính để thêm với AND. Cmd/Ctrl+Shift+Nhấp để thêm với OR.'
                    ]
                },
                tasks: {
                    title: 'Bộ lọc',
                    items: [
                        '`has:task` Bao gồm ghi chú có nhiệm vụ chưa hoàn thành.',
                        '`-has:task` Loại trừ ghi chú có nhiệm vụ chưa hoàn thành.',
                        '`folder:meetings` Bao gồm ghi chú có tên thư mục chứa `meetings`.',
                        '`folder:/work/meetings` Bao gồm ghi chú chỉ trong `work/meetings` (không bao gồm thư mục con).',
                        '`folder:/` Bao gồm ghi chú chỉ trong thư mục gốc của kho.',
                        '`-folder:archive` Loại trừ ghi chú có tên thư mục chứa `archive`.',
                        '`-folder:/archive` Loại trừ ghi chú chỉ trong `archive` (không bao gồm thư mục con).',
                        '`ext:md` Bao gồm ghi chú có phần mở rộng `md` (`ext:.md` cũng được hỗ trợ).',
                        '`-ext:pdf` Loại trừ ghi chú có phần mở rộng `pdf`.',
                        'Kết hợp với thẻ, tên và ngày tháng (ví dụ: `folder:/work/meetings ext:md @thisweek`).'
                    ]
                },
                connectors: {
                    title: 'Hành vi AND/OR',
                    items: [
                        '`AND` và `OR` là toán tử chỉ trong các truy vấn chỉ chứa thẻ và thuộc tính.',
                        'Truy vấn chỉ chứa thẻ và thuộc tính chỉ bao gồm bộ lọc thẻ và thuộc tính: `#tag`, `-#tag`, `#`, `-#`, `.key`, `-.key`, `.key=value`, `-.key=value`.',
                        'Nếu truy vấn bao gồm tên, ngày (`@...`), bộ lọc nhiệm vụ (`has:task`), bộ lọc thư mục (`folder:...`) hoặc bộ lọc phần mở rộng (`ext:...`), `AND` và `OR` được tìm kiếm như từ.',
                        'Ví dụ truy vấn toán tử: `#work OR .status=started`.',
                        'Ví dụ truy vấn hỗn hợp: `#work OR ext:md` (`OR` được tìm kiếm trong tên tệp).'
                    ]
                },
                dates: {
                    title: 'Ngày',
                    items: [
                        '`@today` Tìm ghi chú hôm nay sử dụng trường ngày mặc định.',
                        '`@yesterday`, `@last7d`, `@last30d`, `@thisweek`, `@thismonth` Phạm vi ngày tương đối.',
                        '`@2026-02-07` Tìm một ngày cụ thể (cũng hỗ trợ `@20260207`).',
                        '`@2026` Tìm một năm dương lịch.',
                        '`@2026-02` hoặc `@202602` Tìm một tháng dương lịch.',
                        '`@2026-W05` hoặc `@2026W05` Tìm một tuần ISO.',
                        '`@2026-Q2` hoặc `@2026Q2` Tìm một quý dương lịch.',
                        '`@13/02/2026` Định dạng số có dấu phân cách (`@07022026` theo ngôn ngữ của bạn khi mơ hồ).',
                        '`@2026-02-01..2026-02-07` Tìm phạm vi ngày bao gồm (hỗ trợ đầu mở).',
                        '`@c:...` hoặc `@m:...` Nhắm mục tiêu ngày tạo hoặc sửa đổi.',
                        '`-@...` Loại trừ một kết quả khớp ngày.'
                    ]
                },
                omnisearch: {
                    title: 'Omnisearch',
                    items: [
                        'Truy vấn được gửi đến plugin Omnisearch và tuân theo cú pháp truy vấn của Omnisearch. Các token tìm kiếm bộ lọc như `#tag`, `.property` và `@date` không có ý nghĩa đặc biệt.',
                        'Khi một thư mục được chọn, `path:"<folder>/"` được thêm vào truy vấn để Omnisearch tìm kết quả khớp bên trong thư mục đó và các thư mục con của nó. Truy vấn đã chứa `path:` được gửi nguyên vẹn.',
                        'Omnisearch trả về tối đa 50 kết quả được xếp hạng theo mức độ liên quan. Với các tìm kiếm có nhiều kết quả khớp hơn, những ghi chú xếp hạng thấp hơn sẽ không hiển thị.',
                        'Giới hạn phạm vi theo đường dẫn thư mục có ký tự không phải ASCII yêu cầu Omnisearch 1.30.0 trở lên. Các phiên bản cũ hơn tìm kiếm trong toàn bộ kho, sau đó kết quả được lọc theo thư mục.',
                        'Truy vấn có ít hơn 3 ký tự có thể chậm trong kho lớn.',
                        'Bản xem trước ghi chú hiển thị trích đoạn Omnisearch thay vì văn bản xem trước mặc định.'
                    ]
                }
            }
        }
    },

    // Context menus
    contextMenu: {
        file: {
            openInNewTab: 'Mở trong tab mới',
            openToRight: 'Mở bên phải',
            openInNewWindow: 'Mở trong cửa sổ mới',
            openMultipleInNewTabs: 'Mở {count} ghi chú trong tab mới',
            openMultipleFilesInNewTabs: 'Mở {count} tệp trong tab mới',
            openMultipleToRight: 'Mở {count} ghi chú bên phải',
            openMultipleFilesToRight: 'Mở {count} tệp bên phải',
            openMultipleInNewWindows: 'Mở {count} ghi chú trong cửa sổ mới',
            openMultipleFilesInNewWindows: 'Mở {count} tệp trong cửa sổ mới',
            pinNote: 'Ghim ghi chú',
            pinFile: 'Ghim tệp',
            unpinNote: 'Bỏ ghim ghi chú',
            unpinFile: 'Bỏ ghim tệp',
            pinMultipleNotes: 'Ghim {count} ghi chú',
            pinMultipleFiles: 'Ghim {count} tệp',
            unpinMultipleNotes: 'Bỏ ghim {count} ghi chú',
            unpinMultipleFiles: 'Bỏ ghim {count} tệp',
            duplicateNote: 'Nhân bản ghi chú',
            duplicateFile: 'Nhân bản tệp',
            duplicateMultipleNotes: 'Nhân bản {count} ghi chú',
            duplicateMultipleFiles: 'Nhân bản {count} tệp',
            openVersionHistory: 'Mở lịch sử phiên bản',
            revealInFolder: 'Hiện trong thư mục',
            revealInFinder: 'Hiện trong Finder',
            showInExplorer: 'Hiện trong trình quản lý tệp',
            openInDefaultApp: 'Mở bằng ứng dụng mặc định',
            renameNote: 'Đổi tên ghi chú',
            renameFile: 'Đổi tên tệp',
            deleteNote: 'Xóa ghi chú',
            deleteFile: 'Xóa tệp',
            setCalendarHighlight: 'Đặt đánh dấu',
            removeCalendarHighlight: 'Xóa đánh dấu',
            deleteMultipleNotes: 'Xóa {count} ghi chú',
            deleteMultipleFiles: 'Xóa {count} tệp',
            moveNoteToFolder: 'Di chuyển ghi chú...',
            moveFileToFolder: 'Di chuyển tệp...',
            moveMultipleNotesToFolder: 'Di chuyển {count} ghi chú...',
            moveMultipleFilesToFolder: 'Di chuyển {count} tệp...',
            mergeNotes: 'Hợp nhất {count} ghi chú...',
            mergeNotesInGroup: 'Hợp nhất ghi chú trong nhóm...',
            setManualSortGroupHeader: 'Đặt header nhóm',
            changeManualSortGroupHeader: 'Đổi header nhóm',
            manualSortGroupHeader: {
                title: 'Header nhóm',
                copyStyle: 'Sao chép kiểu header',
                pasteStyle: 'Dán kiểu header',
                remove: 'Xóa header nhóm'
            },
            addTag: 'Thêm thẻ',
            addPropertyKey: 'Đặt thuộc tính',
            removeTag: 'Gỡ thẻ',
            removeAllTags: 'Gỡ tất cả thẻ',
            changeIcon: 'Đổi biểu tượng',
            changeColor: 'Đổi màu'
        },
        folder: {
            newNote: 'Ghi chú mới',
            newNoteFromTemplate: 'Ghi chú mới từ mẫu',
            newFolder: 'Thư mục mới',
            newCanvas: 'Canvas mới',
            newBase: 'Base mới',
            newDrawing: 'Bản vẽ mới',
            newExcalidrawDrawing: 'Bản vẽ Excalidraw mới',
            newTldrawDrawing: 'Bản vẽ Tldraw mới',
            duplicateFolder: 'Nhân bản thư mục',
            searchInFolder: 'Tìm trong thư mục',
            createFolderNote: 'Tạo ghi chú thư mục',
            setFolderTemplate: 'Đặt mẫu thư mục...',
            changeFolderTemplate: 'Đổi mẫu thư mục...',
            removeFolderTemplate: 'Gỡ mẫu thư mục',
            detachFolderNote: 'Tách ghi chú thư mục',
            deleteFolderNote: 'Xóa ghi chú thư mục',
            changeIcon: 'Đổi biểu tượng',
            changeColor: 'Đổi màu',
            changeBackground: 'Đổi nền',
            excludeFolder: 'Ẩn thư mục',
            unhideFolder: 'Hiện thư mục',
            hideRootFolder: 'Ẩn thư mục gốc',
            showRootFolder: 'Hiện thư mục gốc',
            excludeFromDescendants: 'Ẩn khỏi thư mục cha',
            includeInDescendants: 'Hiện trong thư mục cha',
            hiddenFromParentsIndicator: 'Đã ẩn khỏi danh sách thư mục cha',
            moveFolder: 'Di chuyển thư mục...',
            renameFolder: 'Đổi tên thư mục',
            deleteFolder: 'Xóa thư mục'
        },
        tag: {
            changeIcon: 'Đổi biểu tượng',
            changeColor: 'Đổi màu',
            changeBackground: 'Đổi nền',
            showTag: 'Hiện thẻ',
            hideTag: 'Ẩn thẻ'
        },
        property: {
            addKey: 'Cấu hình khóa thuộc tính',
            renameKey: 'Đổi tên thuộc tính',
            deleteKey: 'Xóa thuộc tính'
        },
        navigation: {
            addSeparator: 'Thêm dấu phân cách',
            removeSeparator: 'Gỡ dấu phân cách'
        },
        copy: {
            title: 'Sao chép',
            name: 'tên',
            noteLink: 'liên kết ghi chú',
            fileLink: 'liên kết tệp',
            noteLinkAsFootnote: 'liên kết ghi chú dạng chú thích cuối trang',
            fileLinkAsFootnote: 'liên kết tệp dạng chú thích cuối trang',
            noteEmbed: 'nhúng ghi chú',
            fileEmbed: 'nhúng tệp',
            obsidianUrl: 'URL Obsidian',
            pathFromVaultFolder: 'đường dẫn từ thư mục vault',
            pathFromSystemRoot: 'đường dẫn từ gốc hệ thống'
        },
        style: {
            title: 'Kiểu',
            copy: 'Sao chép kiểu',
            paste: 'Dán kiểu',
            removeIcon: 'Xóa biểu tượng',
            removeColor: 'Xóa màu',
            removeBackground: 'Xóa nền',
            clear: 'Xóa kiểu'
        }
    },

    // Folder appearance menu
    folderAppearance: {
        appearance: 'Giao diện',
        sortBy: 'Sắp xếp theo',
        standardPreset: 'Chuẩn',
        compactPreset: 'Gọn',
        defaultSuffix: '(mặc định)',
        defaultLabel: 'Mặc định',
        titleRows: {
            label: 'Dòng tiêu đề',
            option: (rows: number) => `${rows} dòng tiêu đề`
        },
        previewRows: {
            label: 'Dòng xem trước',
            none: 'Không',
            option: (rows: number) => `${rows} dòng xem trước`
        },
        groupBy: 'Nhóm theo',
        tags: 'Thẻ',
        properties: 'Thuộc tính',
        tasks: 'Nhiệm vụ',
        date: 'Ngày',
        parentFolder: 'Thư mục cha',
        textCount: {
            label: 'Đếm văn bản',
            options: {
                none: 'Không',
                words: 'Từ',
                characters: 'Ký tự',
                both: 'Từ và ký tự'
            }
        },
        resetAppearance: 'Đặt lại giao diện',
        openPluginSettings: 'Mở cài đặt plugin…'
    },

    // Modal dialogs
    modals: {
        bulkApply: {
            applyButton: 'Áp dụng',
            applySortAndGroupTitle: (target: string) => `Áp dụng sắp xếp và nhóm cho ${target}?`,
            applyAppearanceTitle: (target: string) => `Áp dụng giao diện cho ${target}?`,
            resetAppearanceTitle: (target: string) => `Đặt lại giao diện trong ${target}?`,
            applyAppearanceMessage: (count: number, replacedCount: number) =>
                `Giao diện sẽ thay đổi cho ${count} ${count === 1 ? 'mục' : 'mục'}. Giao diện tùy chỉnh hiện có bị thay thế: ${replacedCount}. Các tùy chọn giao diện đã lưu được sao chép một lần; cách sắp xếp và nhóm được giữ nguyên. Thay đổi trong tương lai và mục con mới không được liên kết.`,
            resetAppearanceMessage: (count: number) =>
                `Giao diện sẽ được đặt lại cho ${count} ${count === 1 ? 'mục' : 'mục'}. Cách sắp xếp và nhóm được giữ nguyên. Đây là thay đổi một lần; thay đổi trong tương lai và mục con mới không được liên kết.`,
            affectedCountMessage: (count: number) => `Ghi đè hiện có sẽ thay đổi: ${count}.`
        },
        manualSortConfirm: {
            propertySortTitle: 'Sử dụng sắp xếp thủ công?',
            propertySortMessage: (property: string, count: number) =>
                `Việc này chuyển chế độ xem hiện tại sang sắp xếp thủ công bằng "${property}". Việc chỉnh sửa thứ tự sẽ ghi giá trị chỉ số vào thuộc tính đó trong ${count} ghi chú khi cần.`,
            propertySortConfirmButton: 'Sử dụng sắp xếp thủ công',
            removePropertyTitle: 'Xóa thuộc tính sắp xếp?',
            removePropertyMessage: (property: string, count: number) =>
                `Việc này xóa "${property}" khỏi ${count} ghi chú trong danh sách hiện tại. Thứ tự sắp xếp thủ công sẽ bị xóa cho các ghi chú đó.`,
            removePropertyConfirmButton: 'Xóa thuộc tính',
            compactTitle: 'Nén giá trị chỉ số?',
            compactMessage: (count: number) =>
                `Việc sắp xếp lại này cần thêm khoảng trống số. ${count} ghi chú sẽ nhận giá trị chỉ số mới.`,
            compactConfirmButton: 'Nén giá trị chỉ số'
        },
        manualSortGroupHeader: {
            title: 'Đặt header nhóm',
            titleLabel: 'Tiêu đề',
            placeholder: 'Header nhóm',
            icon: 'Biểu tượng',
            color: 'Màu sắc',
            wordCount: 'Hiển thị số từ',
            wordCountTarget: 'Số từ mục tiêu',
            wordCountTargetPlaceholder: '10,000',
            wordCountTargetDescription:
                'Khi trường này trống, mục tiêu nhóm dùng thuộc tính mục tiêu được đặt trong Cài đặt > Hiển thị tệp > Số từ và ký tự. Ghi đè bằng cách đặt giá trị mục tiêu cho nhóm này.',
            description: 'Tùy chỉnh header nhóm cho ghi chú này. Để trống tiêu đề để xóa header.'
        },
        mergeNotes: {
            title: 'Hợp nhất ghi chú',
            summary: 'Tạo một ghi chú từ {count} ghi chú trong {folder}.',
            frontmatterRule: 'Frontmatter từ ghi chú đầu tiên được giữ lại. Frontmatter từ các ghi chú khác bị xóa.',
            crossFolderWarning:
                'Ghi chú nguồn nằm trong các thư mục khác nhau. Liên kết tương đối và nhúng có thể ngừng hoạt động trong ghi chú đã hợp nhất.',
            outputName: 'Tên đầu ra',
            outputNameDesc: 'Ghi chú đã hợp nhất được tạo trong thư mục hiển thị ở trên.',
            outputNamePlaceholder: 'Ghi chú đã hợp nhất',
            separator: 'Dấu phân cách',
            separatorDesc: 'Được chèn giữa các ghi chú.',
            separatorOptions: {
                none: 'Không có',
                blankLine: 'Dòng trống',
                horizontalRule: 'Đường ngang',
                heading: 'Tiêu đề với tên ghi chú'
            },
            moveSourcesToTrash: 'Di chuyển ghi chú nguồn vào thùng rác sau khi hợp nhất',
            mergeButton: 'Hợp nhất'
        },
        navRainbowThemes: {
            title: 'Chủ đề cầu vồng',
            builtInHeading: 'Chủ đề tích hợp',
            customHeading: 'Chủ đề tùy chỉnh',
            noCustomThemes: 'Nhân bản một chủ đề tích hợp hoặc tạo chủ đề mới.',
            newTheme: 'Chủ đề mới',
            defaultName: 'Chủ đề tùy chỉnh',
            copyName: (name: string) => `${name} (bản sao)`,
            duplicate: 'Nhân bản',
            edit: 'Sửa',
            deleteTitle: 'Xóa chủ đề cầu vồng',
            deleteMessage: (name: string) => `Xóa "${name}"? Các phần đang dùng chủ đề này được đặt thành "Không".`,
            builtInNames: {
                rainbow: 'Cầu vồng',
                'color-cycle': 'Chu kỳ màu',
                pastel: 'Pastel',
                fire: 'Lửa',
                ice: 'Băng',
                ocean: 'Đại dương',
                forest: 'Rừng',
                sunset: 'Hoàng hôn',
                '70s': 'Thập niên 70',
                '80s': 'Thập niên 80'
            }
        },
        navRainbowThemeEditor: {
            newTitle: 'Chủ đề cầu vồng mới',
            editTitle: 'Sửa chủ đề cầu vồng',
            name: 'Tên',
            transitionStyle: {
                name: 'Kiểu chuyển tiếp',
                desc: 'Nội suy được sử dụng giữa các màu.',
                options: {
                    hue: 'Sắc độ',
                    rgb: 'RGB'
                }
            },
            consistentBrightness: {
                name: 'Độ sáng đồng nhất giữa các sắc độ',
                desc: 'Nội suy độ sáng giữa các màu trong quá trình chuyển đổi sắc độ.'
            },
            separateDarkColors: {
                name: 'Tách riêng màu chế độ sáng và tối',
                desc: 'Sử dụng màu khác nhau cho chế độ sáng và chế độ tối.'
            },
            colors: 'Màu sắc',
            addColor: 'Thêm màu',
            removeColor: 'Xóa màu',
            reverseColors: 'Đảo ngược thứ tự màu',
            colorStop: (index: number) => `Màu ${index}`,
            position: 'Vị trí',
            preview: 'Xem trước',
            previewItem: (index: number) => `Thư mục ${index}`
        },
        iconPicker: {
            searchPlaceholder: 'Tìm biểu tượng...',
            recentlyUsedHeader: 'Dùng gần đây',
            emptyStateSearch: 'Bắt đầu nhập để tìm biểu tượng',
            emptyStateNoResults: 'Không tìm thấy biểu tượng',
            showingResultsInfo: 'Hiển thị 50 trong {count} kết quả. Nhập thêm để thu hẹp.',
            emojiInstructions: 'Nhập hoặc dán bất kỳ emoji nào để dùng làm biểu tượng',
            removeIcon: 'Gỡ biểu tượng',
            removeFromRecents: 'Xóa khỏi biểu tượng gần đây',
            allTabLabel: 'Tất cả'
        },
        fileIconRuleEditor: {
            addRuleAria: 'Thêm quy tắc'
        },
        interfaceIcons: {
            title: 'Biểu tượng giao diện',
            fileItemsSection: 'Mục tệp',
            items: {
                'nav-shortcuts': 'Lối tắt',
                'nav-recent-files': 'Tệp gần đây',
                'nav-expand-all': 'Mở rộng tất cả',
                'nav-collapse-all': 'Thu gọn tất cả',
                'nav-calendar': 'Lịch',
                'nav-tree-expand': 'Mũi tên cây: mở rộng',
                'nav-tree-collapse': 'Mũi tên cây: thu gọn',
                'nav-hidden-items': 'Mục ẩn',
                'nav-root-reorder': 'Sắp xếp lại thư mục gốc',
                'nav-new-folder': 'Thư mục mới',
                'nav-show-single-pane': 'Hiện một ngăn',
                'nav-show-dual-pane': 'Hiện hai ngăn',
                'nav-profile-chevron': 'Mũi tên menu hồ sơ',
                'list-search': 'Tìm kiếm',
                'list-reveal-file': 'Hiện tệp',
                'list-descendants': 'Ghi chú từ thư mục con',
                'list-expand-all': 'Mở rộng tất cả nhóm',
                'list-collapse-all': 'Thu gọn tất cả nhóm',
                'list-sort-ascending': 'Thứ tự: tăng dần',
                'list-sort-descending': 'Thứ tự: giảm dần',
                'list-sort-modified': 'Sắp xếp theo ngày chỉnh sửa',
                'list-sort-created': 'Sắp xếp theo ngày tạo',
                'list-sort-title': 'Sắp xếp theo tiêu đề',
                'list-sort-filename': 'Sắp xếp theo tên tệp',
                'list-sort-property': 'Sắp xếp theo thuộc tính',
                'list-appearance': 'Đổi giao diện',
                'list-new-note': 'Ghi chú mới',
                'list-pinned': 'Ghi chú đã ghim',
                'nav-folder-open': 'Thư mục mở',
                'nav-folder-closed': 'Thư mục đóng',
                'nav-tags': 'Thẻ',
                'nav-tag': 'Thẻ',
                'nav-properties': 'Thuộc tính',
                'nav-property': 'Thuộc tính',
                'nav-property-value': 'Giá trị',
                'file-unfinished-task': 'Nhiệm vụ',
                'file-word-count': 'Số từ',
                'file-character-count': 'Số ký tự'
            }
        },
        colorPicker: {
            currentColor: 'Hiện tại',
            newColor: 'Mới',
            paletteDefault: 'Mặc định',
            paletteCustom: 'Tùy chỉnh',
            copyColors: 'Sao chép màu',
            colorsCopied: 'Đã sao chép màu vào clipboard',
            pasteColors: 'Dán màu',
            pasteClipboardError: 'Không thể đọc clipboard',
            pasteInvalidFormat: 'Yêu cầu giá trị màu hex',
            colorsPasted: 'Đã dán màu thành công',
            resetUserColors: 'Xóa màu tùy chỉnh',
            clearCustomColorsConfirm: 'Xóa tất cả màu tùy chỉnh?',
            userColorSlot: 'Màu {slot}',
            recentColors: 'Màu gần đây',
            clearRecentColors: 'Xóa màu gần đây',
            removeRecentColor: 'Gỡ màu',
            apply: 'Áp dụng',
            pickerLabel: 'Bộ chọn',
            hexLabel: 'HEX',
            hexInputLabel: 'Giá trị màu hex',
            saturationValueArea: 'Độ bão hòa và độ sáng',
            hueSlider: 'Sắc độ',
            alphaSlider: 'Độ trong suốt'
        },
        appearance: {
            tabIcon: 'Biểu tượng',
            tabColor: 'Màu sắc',
            tabBackground: 'Nền',
            resetIcon: 'Xóa biểu tượng',
            resetColor: 'Xóa màu',
            resetBackground: 'Xóa nền',
            clear: 'Xóa kiểu',
            apply: 'Áp dụng'
        },
        selectVaultProfile: {
            title: 'Chọn hồ sơ vault',
            currentBadge: 'Đang dùng',
            emptyState: 'Không có hồ sơ vault.'
        },
        tagOperation: {
            renameTitle: 'Đổi tên thẻ {tag}',
            deleteTitle: 'Xóa thẻ {tag}',
            newTagPrompt: 'Tên thẻ mới',
            newTagPlaceholder: 'Nhập tên thẻ mới',
            renameWarning: 'Đổi tên thẻ {oldTag} sẽ sửa đổi {count} {files}.',
            deleteWarning: 'Xóa thẻ {tag} sẽ sửa đổi {count} {files}.',
            modificationWarning: 'Điều này sẽ cập nhật ngày sửa đổi tệp.',
            affectedFiles: 'Các tệp bị ảnh hưởng:',
            andMore: '...và {count} nữa',
            confirmRename: 'Đổi tên thẻ',
            renameUnchanged: '{tag} không đổi',
            renameNoChanges: '{oldTag} → {newTag} ({countLabel})',
            renameBatchNotFinalized: 'Đã đổi tên {renamed}/{total}. Chưa cập nhật: {notUpdated}. Metadata và lối tắt chưa được cập nhật.',
            invalidTagName: 'Nhập tên thẻ hợp lệ.',
            descendantRenameError: 'Không thể di chuyển thẻ vào chính nó hoặc phần tử con.',
            confirmDelete: 'Xóa thẻ',
            deleteBatchNotFinalized: 'Đã xóa khỏi {removed}/{total}. Chưa cập nhật: {notUpdated}. Metadata và lối tắt chưa được cập nhật.',
            checkConsoleForDetails: 'Kiểm tra console để biết chi tiết.',
            file: 'tệp',
            files: 'tệp',
            inlineParsingWarning: {
                title: 'Tương thích thẻ nội tuyến',
                message:
                    '{tag} chứa các ký tự mà Obsidian không thể phân tích trong thẻ nội tuyến. Các thẻ Frontmatter không bị ảnh hưởng.',
                confirm: 'Vẫn sử dụng'
            }
        },
        propertyOperation: {
            renameTitle: 'Đổi tên thuộc tính {property}',
            deleteTitle: 'Xóa thuộc tính {property}',
            newKeyPrompt: 'Tên thuộc tính mới',
            newKeyPlaceholder: 'Nhập tên thuộc tính mới',
            renameWarning: 'Đổi tên thuộc tính {property} sẽ sửa đổi {count} {files}.',
            renameConflictWarning:
                'Thuộc tính {newKey} đã tồn tại trong {count} {files}. Đổi tên {oldKey} sẽ thay thế các giá trị hiện có của {newKey}.',
            deleteWarning: 'Xóa thuộc tính {property} sẽ sửa đổi {count} {files}.',
            confirmRename: 'Đổi tên thuộc tính',
            confirmDelete: 'Xóa thuộc tính',
            renameNoChanges: '{oldKey} → {newKey} (không thay đổi)',
            renameSettingsUpdateFailed: 'Đã đổi tên thuộc tính {oldKey} → {newKey}. Không thể cập nhật cài đặt.',
            deleteSingleSuccess: 'Đã xóa thuộc tính {property} khỏi 1 ghi chú',
            deleteMultipleSuccess: 'Đã xóa thuộc tính {property} khỏi {count} ghi chú',
            deleteSettingsUpdateFailed: 'Đã xóa thuộc tính {property}. Không thể cập nhật cài đặt.',
            invalidKeyName: 'Nhập tên thuộc tính hợp lệ.'
        },
        fileSystem: {
            newFolderTitle: 'Thư mục mới',
            renameFolderTitle: 'Đổi tên thư mục',
            renameFileTitle: 'Đổi tên tệp',
            deleteFolderTitle: "Xóa '{name}'?",
            deleteFileTitle: "Xóa '{name}'?",
            deleteFileAttachmentsTitle: 'Xóa tệp đính kèm?',
            moveFileConflictTitle: 'Xung đột di chuyển',
            folderNamePrompt: 'Nhập tên thư mục:',
            hideInOtherVaultProfiles: 'Ẩn trong các hồ sơ vault khác',
            renamePrompt: 'Nhập tên mới:',
            renameVaultTitle: 'Đổi tên hiển thị vault',
            renameVaultPrompt: 'Nhập tên hiển thị tùy chỉnh (để trống để dùng mặc định):',
            deleteFolderConfirm: 'Bạn có chắc muốn xóa thư mục này và tất cả nội dung?',
            deleteFileConfirm: 'Bạn có chắc muốn xóa tệp này?',
            deleteFileAttachmentsDescriptionSingle:
                'Tệp đính kèm này không còn được sử dụng trong bất kỳ ghi chú nào. Bạn có muốn xóa không?',
            deleteFileAttachmentsDescriptionMultiple:
                'Các tệp đính kèm này không còn được sử dụng trong bất kỳ ghi chú nào. Bạn có muốn xóa không?',
            deleteFileAttachmentsViewFileTreeAriaLabel: 'Cây tệp',
            deleteFileAttachmentsViewGalleryAriaLabel: 'Thư viện ảnh',
            moveFileConflictDescriptionSingle: 'Đã tìm thấy xung đột tệp trong "{folder}".',
            moveFileConflictDescriptionMultiple: 'Đã tìm thấy {count} xung đột tệp trong "{folder}".',
            moveFileConflictAffectedFiles: 'Các tệp bị ảnh hưởng',
            moveFileConflictItem: '"{name}" -> "{suggested}"{renameOnly}',
            moveFileConflictRenameOnly: '(chỉ đổi tên)',
            moveFileConflictRename: 'Đổi tên',
            moveFileConflictOverwrite: 'Ghi đè',
            removeAllTagsTitle: 'Gỡ tất cả thẻ',
            removeAllTagsFromNote: 'Bạn có chắc muốn gỡ tất cả thẻ khỏi ghi chú này?',
            removeAllTagsFromNotes: 'Bạn có chắc muốn gỡ tất cả thẻ khỏi {count} ghi chú?'
        },
        folderNoteType: {
            title: 'Chọn loại ghi chú thư mục',
            folderLabel: 'Thư mục: {name}'
        },
        folderSuggest: {
            placeholder: (name: string) => `Di chuyển ${name} đến thư mục...`,
            multipleFilesLabel: (count: number) => `${count} tệp`,
            navigatePlaceholder: 'Chuyển đến thư mục...',
            instructions: {
                navigate: 'để điều hướng',
                move: 'để di chuyển',
                select: 'để chọn',
                dismiss: 'để đóng'
            }
        },
        homepage: {
            placeholder: 'Tìm tệp...',
            instructions: {
                navigate: 'để điều hướng',
                select: 'để đặt trang chủ',
                dismiss: 'để đóng'
            }
        },
        templateCommand: {
            titleAdd: 'Thêm lệnh',
            titleEdit: 'Sửa lệnh',
            name: 'Tên lệnh',
            namePlaceholder: 'Ghi chú cuộc họp mới',
            template: 'Mẫu',
            templateDesc: 'Tùy chọn. Nếu không có mẫu, mẫu thư mục của thư mục đích sẽ được áp dụng nếu đã đặt.',
            templatePlaceholder: 'Mẫu/Cuộc họp.md',
            fileNameFormat: 'Định dạng tên tệp',
            fileNameFormatDesc:
                'Các token như {{date:YYYYMMDD}} và {{prompt:Tiêu đề}} được thay thế khi chạy lệnh. Mỗi lời nhắc hỏi một giá trị, và cùng nhãn trong mẫu nhận cùng giá trị đó. {{number}} lớn hơn một so với số cao nhất mà các ghi chú trong thư mục có cùng mẫu tên đang dùng, và {{number:00}} thêm số 0 vào trước. Mẫu cũng có thể dùng {{number}}, và {{title}} chèn tên tệp đã tạo.',
            fileNameFormatPlaceholder: '{{date:YYYYMMDD}} {{prompt:Tiêu đề}}',
            location: 'Vị trí',
            folder: 'Thư mục',
            folderPlaceholder: 'Cuộc họp',
            icon: 'Biểu tượng',
            placement: 'Nút',
            placementNone: 'Không',
            placementRibbon: 'Thanh ribbon',
            placementTabBar: 'Thanh tab'
        },
        templateFile: {
            placeholder: 'Tìm mẫu...',
            instructions: {
                navigate: 'để điều hướng',
                select: 'để chọn mẫu',
                dismiss: 'để đóng'
            }
        },
        navigationBanner: {
            placeholder: 'Tìm ảnh...',
            svgMissingDimensions: 'Tệp SVG đã chọn không xác định chiều rộng, chiều cao hoặc viewBox.',
            instructions: {
                navigate: 'để điều hướng',
                select: 'để đặt banner',
                dismiss: 'để đóng'
            }
        },
        tagSuggest: {
            navigatePlaceholder: 'Chuyển đến thẻ...',
            addPlaceholder: 'Tìm thẻ để thêm...',
            removePlaceholder: 'Chọn thẻ để gỡ...',
            createNewTag: 'Tạo thẻ mới: #{tag}',
            instructions: {
                navigate: 'để điều hướng',
                select: 'để chọn',
                dismiss: 'để đóng',
                add: 'để thêm thẻ',
                remove: 'để gỡ thẻ'
            }
        },
        propertySuggest: {
            placeholder: 'Chọn khóa thuộc tính...',
            navigatePlaceholder: 'Điều hướng đến thuộc tính...',
            instructions: {
                navigate: 'để điều hướng',
                select: 'để thêm thuộc tính',
                dismiss: 'để đóng'
            }
        },
        propertyKeyVisibility: {
            title: 'Hiển thị khóa thuộc tính',
            description:
                'Kiểm soát nơi hiển thị giá trị thuộc tính. Các cột tương ứng với ngăn điều hướng, ngăn danh sách và menu ngữ cảnh tệp. Sử dụng hàng dưới cùng để chuyển đổi tất cả các hàng trong một cột.',
            searchPlaceholder: 'Tìm khóa thuộc tính...',
            propertyColumnLabel: 'Thuộc tính',
            showInNavigation: 'Hiển thị trong điều hướng',
            showInList: 'Hiển thị trong danh sách',
            showInFileMenu: 'Hiển thị trong menu tệp',
            toggleAllInNavigation: 'Chuyển đổi tất cả trong điều hướng',
            toggleAllInList: 'Chuyển đổi tất cả trong danh sách',
            toggleAllInFileMenu: 'Chuyển đổi tất cả trong menu tệp',
            applyButton: 'Áp dụng',
            emptyState: 'Không tìm thấy khóa thuộc tính.'
        },
        welcome: {
            title: 'Chào mừng đến với {pluginName}',
            introText:
                'Xin chào và chào mừng bạn đến với Notebook Navigator, một trình duyệt tệp và lịch tốt hơn dành cho Obsidian. Trước khi bắt đầu, tôi thực sự khuyên bạn nên xem ít nhất ba chương đầu của video Mastering Notebook Navigator bên dưới. Video này giới thiệu cách hoạt động của hai ngăn và giúp bạn nhanh chóng làm quen.',
            continueText:
                'Tiếp theo, nếu bạn có thêm mười phút, hãy xem tiếp các chương về thiết lập lần đầu và quy trình sử dụng hàng ngày. Những chương này cung cấp mọi thứ bạn cần để bắt đầu, và bạn có thể quay lại xem chi tiết hơn sau. Bạn sẽ tìm thấy liên kết đến video ở đầu phần cài đặt Notebook Navigator.',
            thanksText: 'Chúc bạn sử dụng Notebook Navigator vui vẻ!',
            videoAlt: 'Làm chủ Notebook Navigator 3',
            openVideoButton: 'Phát video',
            closeButton: 'Có lẽ sau'
        }
    },
    // File system operations
    fileSystem: {
        errors: {
            createFolder: 'Không thể tạo thư mục: {error}',
            createFile: 'Không thể tạo tệp: {error}',
            renameFolder: 'Không thể đổi tên thư mục: {error}',
            renameFolderNoteConflict: 'Không thể đổi tên: "{name}" đã tồn tại trong thư mục này',
            renameFile: 'Không thể đổi tên tệp: {error}',
            deleteFolder: 'Không thể xóa thư mục: {error}',
            deleteFile: 'Không thể xóa tệp: {error}',
            deleteAttachments: 'Không thể xóa tệp đính kèm: {error}',
            mergeNotes: 'Không thể hợp nhất ghi chú: {error}',
            mergeNotesOpenOutput:
                'Ghi chú đã hợp nhất được tạo dưới tên {name}, nhưng không thể mở: {error}. Ghi chú nguồn không bị thay đổi.',
            mergeNotesOpenSkipped: 'Một yêu cầu mở tệp khác được ưu tiên.',
            mergeNotesTrashSources: 'Ghi chú đã hợp nhất đã được tạo. Không thể di chuyển {count} ghi chú nguồn vào thùng rác.',
            duplicateNote: 'Không thể nhân bản ghi chú: {error}',
            duplicateFolder: 'Không thể nhân bản thư mục: {error}',
            openVersionHistory: 'Không thể mở lịch sử phiên bản: {error}',
            versionHistoryNotFound: 'Không tìm thấy lệnh lịch sử phiên bản. Đảm bảo Obsidian Sync đã bật.',
            revealInExplorer: 'Không thể hiện tệp trong trình quản lý tệp: {error}',
            openInDefaultApp: 'Không thể mở bằng ứng dụng mặc định: {error}',
            openInDefaultAppNotAvailable: 'Mở bằng ứng dụng mặc định không khả dụng trên nền tảng này',
            folderNoteAlreadyExists: 'Ghi chú thư mục đã tồn tại',
            folderAlreadyExists: 'Thư mục "{name}" đã tồn tại',
            folderNotesDisabled: 'Bật ghi chú thư mục trong cài đặt để chuyển đổi tệp',
            folderNoteAlreadyLinked: 'Tệp này đã hoạt động như ghi chú thư mục',
            folderNoteNotFound: 'Không có ghi chú thư mục trong thư mục đã chọn',
            folderNoteUnsupportedExtension: 'Phần mở rộng tệp không được hỗ trợ: {extension}',
            folderNoteMoveFailed: 'Không thể di chuyển tệp khi chuyển đổi: {error}',
            folderNoteRenameConflict: 'Tệp có tên "{name}" đã tồn tại trong thư mục',
            folderNoteConversionFailed: 'Không thể chuyển đổi tệp thành ghi chú thư mục',
            folderNoteConversionFailedWithReason: 'Không thể chuyển đổi tệp thành ghi chú thư mục: {error}',
            folderNoteOpenFailed: 'Đã chuyển đổi tệp nhưng không thể mở ghi chú thư mục: {error}',
            failedToDeleteFile: 'Không thể xóa {name}: {error}',
            failedToDeleteMultipleFiles: 'Không thể xóa {count} tệp',
            versionHistoryNotAvailable: 'Dịch vụ lịch sử phiên bản không khả dụng',
            drawingAlreadyExists: 'Bản vẽ với tên này đã tồn tại',
            failedToCreateDrawing: 'Không thể tạo bản vẽ',
            noFolderSelected: 'Chưa chọn thư mục trong Notebook Navigator',
            noFileSelected: 'Chưa chọn tệp'
        },
        warnings: {
            linkBreakingNameCharacters: 'Tên này chứa ký tự làm hỏng liên kết Obsidian: #, |, ^, %%, [[, ]].',
            forbiddenNameCharactersAllPlatforms: 'Tên không thể bắt đầu bằng dấu chấm hoặc chứa : hoặc /.',
            forbiddenNameCharactersWindows: 'Ký tự được Windows dành riêng không được phép: <, >, ", \\, |, ?, *.'
        },
        notices: {
            folderExcludedFromDescendants: 'Đã ẩn khỏi danh sách thư mục cha: {name}',
            folderIncludedInDescendants: 'Đã hiện trong danh sách thư mục cha: {name}',
            mergeNotes: 'Đã hợp nhất {count} ghi chú vào {name}'
        },
        notifications: {
            deletedMultipleFiles: 'Đã xóa {count} tệp',
            movedMultipleFiles: 'Đã di chuyển {count} tệp đến {folder}',
            folderNoteConversionSuccess: 'Đã chuyển đổi tệp thành ghi chú thư mục trong "{name}"',
            folderMoved: 'Đã di chuyển thư mục "{name}"',
            deepLinkCopied: 'Đã sao chép URL Obsidian vào clipboard',
            nameCopied: 'Đã sao chép tên vào clipboard',
            pathCopied: 'Đã sao chép đường dẫn vào clipboard',
            relativePathCopied: 'Đã sao chép đường dẫn tương đối vào clipboard',
            linkCopied: 'Đã sao chép liên kết vào clipboard',
            footnoteLinkCopied: 'Đã sao chép liên kết chú thích cuối trang vào clipboard',
            embedLinkCopied: 'Đã sao chép liên kết nhúng vào clipboard',
            tagAddedToNote: 'Đã thêm thẻ vào 1 ghi chú',
            tagAddedToNotes: 'Đã thêm thẻ vào {count} ghi chú',
            tagRemovedFromNote: 'Đã gỡ thẻ khỏi 1 ghi chú',
            tagRemovedFromNotes: 'Đã gỡ thẻ khỏi {count} ghi chú',
            tagsClearedFromNote: 'Đã xóa tất cả thẻ khỏi 1 ghi chú',
            tagsClearedFromNotes: 'Đã xóa tất cả thẻ khỏi {count} ghi chú',
            noTagsToRemove: 'Không có thẻ để gỡ',
            noFilesSelected: 'Chưa chọn tệp',
            mergeNotesRequireMultipleMarkdown: 'Chọn ít nhất hai ghi chú Markdown để hợp nhất',
            tagOperationsNotAvailable: 'Thao tác thẻ không khả dụng',
            propertyOperationsNotAvailable: 'Thao tác thuộc tính không khả dụng',
            tagsRequireMarkdown: 'Thẻ chỉ được hỗ trợ trên ghi chú Markdown',
            propertiesRequireMarkdown: 'Thuộc tính chỉ được hỗ trợ trên ghi chú Markdown',
            propertySetOnNote: 'Đã cập nhật thuộc tính trên 1 ghi chú',
            propertySetOnNotes: 'Đã cập nhật thuộc tính trên {count} ghi chú',
            manualSortPropertyRemovedFromNote: 'Đã xóa thuộc tính sắp xếp khỏi 1 ghi chú',
            manualSortPropertyRemovedFromNotes: 'Đã xóa thuộc tính sắp xếp khỏi {count} ghi chú',
            iconPackDownloaded: 'Đã tải {provider}',
            iconPackUpdated: 'Đã cập nhật {provider} ({version})',
            iconPackRemoved: 'Đã gỡ {provider}',
            iconPackLoadFailed: 'Không thể tải {provider}',
            hiddenFileReveal: 'Tệp bị ẩn. Bật "Hiện mục ẩn" để hiển thị'
        },
        confirmations: {
            deleteMultipleFiles: 'Bạn có chắc muốn xóa {count} tệp?',
            deleteConfirmation: 'Hành động này không thể hoàn tác.'
        },
        defaultNames: {
            untitled: 'Chưa đặt tên'
        }
    },

    // Drag and drop operations
    dragDrop: {
        errors: {
            cannotMoveIntoSelf: 'Không thể di chuyển thư mục vào chính nó hoặc thư mục con.',
            itemAlreadyExists: 'Mục có tên "{name}" đã tồn tại ở vị trí này.',
            failedToMove: 'Không thể di chuyển: {error}',
            failedToCopy: 'Không thể sao chép "{name}": {error}',
            failedToAddTag: 'Không thể thêm thẻ "{tag}"',
            failedToSetProperty: 'Không thể cập nhật thuộc tính: {error}',
            failedToClearTags: 'Không thể xóa thẻ',
            failedToMoveFolder: 'Không thể di chuyển thư mục "{name}"',
            failedToImportFiles: 'Không thể nhập: {names}'
        },
        notifications: {
            filesAlreadyExist: '{count} tệp đã tồn tại ở đích',
            filesAlreadyHaveTag: '{count} tệp đã có thẻ này hoặc thẻ cụ thể hơn',
            filesAlreadyHaveProperty: '{count} tệp đã có thuộc tính này',
            noTagsToClear: 'Không có thẻ để xóa',
            fileImported: 'Đã nhập 1 tệp',
            filesImported: 'Đã nhập {count} tệp',
            fileCopied: 'Đã sao chép 1 tệp',
            filesCopied: 'Đã sao chép {count} tệp'
        }
    },

    // Date grouping
    dateGroups: {
        future: 'Tương lai',
        today: 'Hôm nay',
        yesterday: 'Hôm qua',
        previous7Days: '7 ngày trước',
        previous30Days: '30 ngày trước'
    },

    // Plugin commands
    commands: {
        open: 'Mở', // Command palette: Opens the Notebook Navigator view (English: Open)
        toggleLeftSidebar: 'Bật/tắt thanh bên trái', // Command palette: Toggles left sidebar, opening Notebook Navigator when uncollapsing (English: Toggle left sidebar)
        openHomepage: 'Mở trang chủ', // Command palette: Opens the Notebook Navigator view and loads the homepage file (English: Open homepage)
        openDailyNote: 'Mở ghi chú hàng ngày',
        openWeeklyNote: 'Mở ghi chú hàng tuần',
        openMonthlyNote: 'Mở ghi chú hàng tháng',
        openQuarterlyNote: 'Mở ghi chú hàng quý',
        openYearlyNote: 'Mở ghi chú hàng năm',
        openNextPeriodicNote: 'Mở ghi chú định kỳ tiếp theo',
        openPreviousPeriodicNote: 'Mở ghi chú định kỳ trước đó',
        openParentPeriodicNote: 'Mở ghi chú định kỳ cấp trên',
        revealFile: 'Hiện tệp', // Command palette: Reveals and selects the currently active file in the navigator (English: Reveal file)
        search: 'Tìm kiếm', // Command palette: Toggle search in the file list (English: Search)
        searchVaultRoot: 'Tìm kiếm toàn bộ vault', // Command palette: Selects the vault root folder and focuses search with subfolders included (English: Search whole vault)
        toggleDualPane: 'Bật/tắt hai ngăn', // Command palette: Toggles between single-pane and dual-pane layout (English: Toggle dual pane layout)
        toggleDualPaneOrientation: 'Chuyển đổi hướng hai ngăn', // Command palette: Toggles dual-pane orientation between horizontal and vertical (English: Toggle dual pane orientation)
        toggleCalendar: 'Bật/tắt lịch', // Command palette: Toggles showing the calendar overlay in the navigation pane (English: Toggle calendar)
        selectVaultProfile: 'Chọn hồ sơ vault', // Command palette: Opens a modal to choose a different vault profile (English: Select vault profile)
        selectVaultProfile1: 'Chọn hồ sơ vault 1', // Command palette: Activates the first vault profile without opening the modal (English: Select vault profile 1)
        selectVaultProfile2: 'Chọn hồ sơ vault 2', // Command palette: Activates the second vault profile without opening the modal (English: Select vault profile 2)
        selectVaultProfile3: 'Chọn hồ sơ vault 3', // Command palette: Activates the third vault profile without opening the modal (English: Select vault profile 3)
        deleteFile: 'Xóa tệp', // Command palette: Deletes the currently active file (English: Delete file)
        createNewNote: 'Tạo ghi chú mới', // Command palette: Creates a new note in the currently selected folder (English: Create new note)
        createNewNoteFromTemplate: 'Tạo ghi chú mới từ mẫu', // Command palette: Creates a new note from a template in the currently selected folder (English: Create new note from template)
        moveFiles: 'Di chuyển tệp', // Command palette: Move selected files to another folder (English: Move files)
        mergeNotes: 'Hợp nhất ghi chú', // Command palette: Creates one note from selected Markdown notes (English: Merge notes)
        selectNextFile: 'Chọn tệp tiếp theo', // Command palette: Selects the next file in the current view (English: Select next file)
        selectPreviousFile: 'Chọn tệp trước', // Command palette: Selects the previous file in the current view (English: Select previous file)
        navigateBack: 'Điều hướng lùi',
        navigateForward: 'Điều hướng tới',
        convertToFolderNote: 'Chuyển thành ghi chú thư mục', // Command palette: Converts the active file into a folder note with a new folder (English: Convert to folder note)
        setAsFolderNote: 'Đặt làm ghi chú thư mục', // Command palette: Renames the active file to its folder note name (English: Set as folder note)
        detachFolderNote: 'Tách ghi chú thư mục', // Command palette: Renames the active folder note to a new name (English: Detach folder note)
        pinAllFolderNotes: 'Ghim tất cả ghi chú thư mục', // Command palette: Pins all folder notes to shortcuts (English: Pin all folder notes)
        navigateToFolder: 'Chuyển đến thư mục', // Command palette: Navigate to a folder using fuzzy search (English: Navigate to folder)
        navigateToTag: 'Chuyển đến thẻ', // Command palette: Navigate to a tag using fuzzy search (English: Navigate to tag)
        navigateToProperty: 'Điều hướng đến thuộc tính', // Command palette: Navigate to a property key or value using fuzzy search (English: Navigate to property)
        addShortcut: 'Thêm vào lối tắt', // Command palette: Adds or removes the current file, folder, tag, or property from shortcuts (English: Add to shortcuts)
        openShortcut: 'Mở lối tắt {number}',
        toggleDescendants: 'Bật/tắt phần tử con', // Command palette: Toggles showing notes from descendants (English: Toggle descendants)
        toggleHidden: 'Bật/tắt thư mục, thẻ và ghi chú ẩn', // Command palette: Toggles showing hidden items (English: Toggle hidden items)
        toggleTagSort: 'Bật/tắt sắp xếp thẻ', // Command palette: Toggles between alphabetical and frequency tag sorting (English: Toggle tag sort order)
        toggleTagsBySelection: 'Bật/tắt thẻ theo lựa chọn',
        togglePropertiesBySelection: 'Bật/tắt thuộc tính theo lựa chọn',
        toggleCompactMode: 'Bật/tắt chế độ gọn', // Command palette: Toggles list mode between standard and compact (English: Toggle compact mode)
        togglePinnedSection: 'Bật/tắt phần đã ghim',
        collapseExpand: 'Thu gọn / mở rộng tất cả mục điều hướng', // Command palette: Collapse or expand all folders and tags (English: Collapse / expand all navigation items)
        collapseExpandListGroups: 'Thu gọn / mở rộng tất cả nhóm trong danh sách',
        collapseExpandSelectedItem: 'Thu gọn / mở rộng mục đã chọn',
        addTag: 'Thêm thẻ vào tệp đã chọn', // Command palette: Opens a dialog to add a tag to selected files (English: Add tag to selected files)
        setProperty: 'Đặt thuộc tính cho tệp đã chọn', // Command palette: Opens a fuzzy dialog to set a property on selected files (English: Set property on selected files)
        removeTag: 'Gỡ thẻ khỏi tệp đã chọn', // Command palette: Opens a dialog to remove a tag from selected files (English: Remove tag from selected files)
        removeAllTags: 'Gỡ tất cả thẻ khỏi tệp đã chọn', // Command palette: Removes all tags from selected files (English: Remove all tags from selected files)
        openAllFiles: 'Mở tất cả tệp', // Command palette: Opens all files in the current folder or tag (English: Open all files)
        rebuildCache: 'Xây dựng lại cache', // Command palette: Rebuilds the local Notebook Navigator cache (English: Rebuild cache)
        restoreDefaultSettings: 'Khôi phục cài đặt mặc định' // Command palette: Replaces the settings file with defaults after startup was aborted (English: Restore default settings)
    },

    // Plugin UI
    plugin: {
        viewName: 'Notebook Navigator', // Name shown in the view header/tab (English: Notebook Navigator)
        calendarViewName: 'Lịch', // Name shown in the view header/tab (English: Calendar)
        folderNoteSidebarViewName: 'Ghi chú thư mục', // Name shown in the folder note sidebar tab (English: Folder note)
        ribbonTooltip: 'Notebook Navigator', // Tooltip for the ribbon icon in the left sidebar (English: Notebook Navigator)
        revealInNavigator: 'Hiện trong Notebook Navigator', // Context menu item to reveal a file in the navigator (English: Reveal in Notebook Navigator)
        settingsUnavailableNotice:
            'Notebook Navigator không thể đọc cài đặt và đã không khởi động. Nếu kho của bạn đang đồng bộ, hãy khởi động lại Obsidian sau khi đồng bộ hoàn tất. Để bắt đầu lại với cài đặt mặc định, hãy chạy lệnh "Khôi phục cài đặt mặc định".', // Notice shown when startup is aborted because the settings file is missing or cannot be read (English: Notebook Navigator could not read its settings and did not start. If your vault is syncing, restart Obsidian after the sync completes. To start over with default settings, run the command "Restore default settings".)
        settingsMissingConfirm: {
            title: 'Bắt đầu với cài đặt mặc định?', // Title of the dialog shown when the plugin is enabled while its settings file is missing (English: Start with default settings?)
            messageRecentInstall:
                'Notebook Navigator vừa được cài đặt và chưa có tệp cài đặt. Nếu đây là bản cài đặt mới hoặc cài đặt lại, hãy tiếp tục với cài đặt mặc định. Nếu cài đặt của bạn đến từ dịch vụ đồng bộ, hãy hủy, chờ đồng bộ hoàn tất rồi khởi động lại Obsidian.', // Dialog message when the plugin folder was written recently (English: Notebook Navigator was just installed and has no settings file. If this is a new install or a reinstall, continue with default settings. If your settings come from a sync service, cancel, wait for the sync to complete, and restart Obsidian.)
            messageExistingInstall:
                'Notebook Navigator đã được cài đặt trên thiết bị này một thời gian, nhưng tệp cài đặt bị thiếu. Nếu kho của bạn vẫn đang đồng bộ, hãy hủy, chờ đồng bộ hoàn tất rồi khởi động lại Obsidian để giữ cài đặt hiện có. Chỉ tiếp tục nếu bạn muốn bắt đầu lại với cài đặt mặc định.', // Dialog message when the plugin folder has existed for a while (English: Notebook Navigator has been installed on this device for a while, but its settings file is missing. If your vault is still syncing, cancel, wait for the sync to complete, and restart Obsidian to keep your existing settings. Continue only to start over with default settings.)
            confirmButton: 'Dùng cài đặt mặc định' // Confirm button label in the missing-settings dialog (English: Use default settings)
        },
        settingsRecovery: {
            confirmTitle: 'Khôi phục cài đặt mặc định', // Title of the confirmation dialog for the settings recovery command (English: Restore default settings)
            confirmMessage:
                'Thao tác này thay thế tệp cài đặt của Notebook Navigator bằng cài đặt mặc định. Nếu kho của bạn vẫn đang đồng bộ, cài đặt mặc định được khôi phục có thể ghi đè cài đặt lưu trên các thiết bị khác của bạn. Tệp cài đặt đọc được sẽ được sao chép vào bản sao lưu có dấu thời gian trong thư mục plugin trước.', // Body of the confirmation dialog for the settings recovery command
            confirmButton: 'Khôi phục mặc định', // Confirm button label in the settings recovery dialog (English: Restore defaults)
            failedNotice: 'Không thể hoàn tất việc khôi phục cài đặt. Các tùy chọn cục bộ được giữ nguyên.', // Notice shown when settings recovery cannot be completed (English: Could not complete settings recovery. Local preferences were kept.)
            completedNotice: 'Đã khôi phục cài đặt mặc định. Khởi động lại Obsidian để hoàn tất.' // Notice shown after the settings file was replaced with defaults (English: Default settings restored. Restart Obsidian to finish.)
        }
    },

    // Tooltips
    tooltips: {
        lastModifiedAt: 'Sửa đổi lần cuối',
        createdAt: 'Tạo lúc',
        file: 'tệp',
        files: 'tệp',
        folder: 'thư mục',
        folders: 'thư mục',
        wordCount: 'Số từ',
        unfinishedTasks: 'Nhiệm vụ chưa hoàn thành'
    },

    fileCounts: {
        words: '{count} từ',
        characters: '{count} ký tự',
        separator: ' · '
    },

    // Settings
    settings: {
        changeDefaultSettings: 'Đổi cài đặt mặc định',
        metadataReport: {
            exportSuccess: 'Báo cáo metadata thất bại đã xuất đến: {filename}',
            exportFailed: 'Không thể xuất báo cáo metadata'
        },
        index: {
            groups: {
                about: 'Giới thiệu'
            }
        },
        pageGroups: {
            configuration: 'Cấu hình',
            navigationPane: 'Ngăn điều hướng',
            listPane: 'Ngăn danh sách',
            calendarAndTools: 'Lịch và công cụ'
        },
        pages: {
            displayFilters: {
                label: 'Bộ lọc hiển thị',
                description: 'Thư mục, thẻ, tệp, thẻ tệp và quy tắc thuộc tính bị ẩn.'
            },
            appearanceAndBehavior: {
                label: 'Giao diện và hành vi',
                description: 'Hành vi, điều hướng bằng bàn phím, nút chuột, hai ngăn, giao diện và định dạng.',
                groups: {
                    startup: 'Khởi động',
                    keyboardNavigation: 'Điều hướng bằng bàn phím',
                    multiSelection: 'Chọn nhiều',
                    mouseButtons: 'Nút chuột',
                    dualPane: 'Hai ngăn',
                    desktopAppearance: 'Giao diện máy tính',
                    mobileAppearance: 'Giao diện di động',
                    appearance: 'Giao diện',
                    icons: 'Biểu tượng',
                    formatting: 'Định dạng'
                }
            },
            navigationPane: {
                label: 'Ngăn điều hướng',
                description: 'Bố cục, giao diện, số lượng tệp, hành vi thu gọn và màu cầu vồng.',
                groups: {
                    appearance: 'Giao diện',
                    banner: 'Banner',
                    collapseItems: 'Thu gọn mục',
                    dragAndDrop: 'Kéo và thả',
                    fileCounts: 'Số lượng tệp',
                    rainbowColors: 'Màu cầu vồng'
                }
            },
            shortcutsAndRecentFiles: {
                label: 'Lối tắt và tệp gần đây',
                description: 'Khả năng hiển thị lối tắt, huy hiệu, tệp gần đây và mục đã ghim.',
                groups: {
                    shortcuts: 'Lối tắt',
                    recentFiles: 'Tệp gần đây'
                }
            },
            foldersAndFolderNotes: {
                label: 'Thư mục và ghi chú thư mục',
                description: 'Hiển thị thư mục, ghi chú thư mục, mẫu ghi chú thư mục và hành vi ghi chú thư mục.',
                groups: {
                    folders: 'Thư mục',
                    folderNotes: 'Ghi chú thư mục',
                    folderNoteFiles: 'Tệp ghi chú thư mục'
                }
            },
            tagsAndProperties: {
                label: 'Thẻ và thuộc tính',
                description: 'Phần thẻ và thuộc tính, biểu tượng, sắp xếp, phạm vi và kế thừa.',
                groups: {
                    tags: 'Thẻ',
                    properties: 'Thuộc tính'
                }
            },
            listPane: {
                label: 'Ngăn danh sách',
                description: 'Sắp xếp, nhóm, chế độ danh sách, ghi chú đã ghim và xem trước bản vẽ.',
                groups: {
                    appearance: 'Giao diện',
                    sortAndGroup: 'Sắp xếp và nhóm',
                    groupHeaders: 'Header nhóm',
                    manualSort: 'Sắp xếp thủ công',
                    pinnedNotes: 'Ghi chú đã ghim',
                    behavior: 'Hành vi',
                    drawingPreviews: 'Xem trước bản vẽ'
                }
            },
            fileOperations: {
                label: 'Thao tác tệp & mẫu',
                description: 'Mẫu, lệnh tạo ghi chú, xác nhận xóa, tệp đính kèm và cách xử lý xung đột khi di chuyển tệp.',
                groups: {
                    templates: 'Mẫu',
                    templateCommands: 'Lệnh tạo ghi chú'
                }
            },
            frontmatterFields: {
                label: 'Trường frontmatter',
                description: 'Trường frontmatter cho tên hiển thị, dấu thời gian, biểu tượng và màu sắc.'
            },
            fileDisplay: {
                label: 'Hiển thị tệp',
                description: 'Tiêu đề, văn bản xem trước, hình ảnh nổi bật, thẻ, thuộc tính, ngày, số từ và số ký tự.',
                groups: {
                    icon: 'Biểu tượng',
                    title: 'Tiêu đề',
                    previewText: 'Văn bản xem trước',
                    featureImage: 'Hình ảnh nổi bật',
                    tags: 'Thẻ',
                    properties: 'Thuộc tính',
                    tasks: 'Nhiệm vụ',
                    date: 'Ngày',
                    parentFolder: 'Thư mục cha',
                    wordAndCharacterCount: 'Số từ và ký tự'
                }
            },
            calendar: {
                label: 'Lịch',
                description: 'Hiển thị lịch, ghi chú ngày, mẫu, ngôn ngữ và vị trí thanh bên.',
                groups: {
                    appearance: 'Giao diện',
                    leftSidebar: 'Thanh bên trái',
                    calendarIntegration: 'Tích hợp lịch',
                    rightSidebar: 'Thanh bên phải'
                }
            },
            iconPacks: {
                label: 'Gói biểu tượng',
                description: 'Biểu tượng giao diện, biểu tượng tệp và quản lý gói biểu tượng.'
            },
            advanced: {
                label: 'Nâng cao',
                description: 'Chẩn đoán, dọn dẹp metadata, nhập/xuất và đặt lại.',
                groups: {
                    maintenance: 'Bảo trì',
                    resetSettings: 'Đặt lại cài đặt',
                    thirdPartyLicenses: 'Giấy phép bên thứ ba'
                }
            }
        },
        syncMode: {
            notSynced: '(chưa đồng bộ)',
            enableSync: 'Bật đồng bộ',
            disableSync: 'Tắt đồng bộ'
        },
        items: {
            listPaneTitle: {
                name: 'Tiêu đề ngăn danh sách',
                desc: 'Chọn nơi hiển thị tiêu đề ngăn danh sách.',
                options: {
                    header: 'Hiện ở header',
                    listPane: 'Hiện ở ngăn danh sách',
                    hidden: 'Không hiện'
                }
            },
            colorListPaneTitle: {
                name: 'Tô màu tiêu đề ngăn danh sách',
                desc: 'Áp dụng màu của thư mục, thẻ hoặc thuộc tính đã chọn cho tiêu đề ngăn danh sách.'
            },
            defaultSortOrder: {
                name: 'Thứ tự sắp xếp mặc định',
                desc: 'Chọn thứ tự sắp xếp mặc định cho ghi chú. Các thuộc tính từ Thuộc tính sắp xếp xuất hiện dưới dạng tùy chọn sắp xếp bổ sung.',
                directions: {
                    asc: 'Tăng dần',
                    desc: 'Giảm dần'
                },
                dateDirections: {
                    newestOnTop: 'Mới nhất trên',
                    oldestOnTop: 'Cũ nhất trên'
                },
                textDirections: {
                    aOnTop: 'A trên',
                    zOnTop: 'Z trên'
                },
                fields: {
                    dateEdited: 'Ngày sửa',
                    dateCreated: 'Ngày tạo',
                    title: 'Tiêu đề',
                    fileName: 'Tên tệp',
                    property: 'Thuộc tính'
                }
            },
            defaultSortDirection: {
                name: 'Hướng sắp xếp'
            },
            defaultGroupingDirection: {
                name: 'Hướng nhóm',
                options: {
                    follow: 'Theo thứ tự sắp xếp'
                }
            },
            sortingProperties: {
                name: 'Thuộc tính sắp xếp',
                desc: 'Các thuộc tính frontmatter phân tách bằng dấu phẩy. Mỗi thuộc tính xuất hiện làm tùy chọn sắp xếp trong cài đặt Thứ tự sắp xếp mặc định và trong menu sắp xếp ở ngăn danh sách. Các thuộc tính này không bị thay đổi.',
                placeholder: 'published, author',
                defaultsResetNotices: {
                    sort: 'Thứ tự sắp xếp mặc định đã được đặt lại vì thuộc tính của nó không còn khả dụng.',
                    grouping: 'Nhóm mặc định đã được đặt lại vì thuộc tính của nó không còn khả dụng.',
                    both: 'Thứ tự sắp xếp mặc định và nhóm mặc định đã được đặt lại vì thuộc tính của chúng không còn khả dụng.'
                }
            },
            propertySecondarySort: {
                name: 'Sắp xếp phụ',
                desc: 'Dùng với sắp xếp theo thuộc tính khi các ghi chú có cùng giá trị thuộc tính hoặc không có giá trị thuộc tính.',
                options: {
                    title: 'Tiêu đề',
                    fileName: 'Tên tệp',
                    dateCreated: 'Ngày tạo',
                    dateEdited: 'Ngày chỉnh sửa'
                }
            },
            propertySortInstructions: {
                intro: 'Cách sắp xếp và nhóm theo một thuộc tính hoạt động:',
                items: [
                    '**Sắp xếp:** Chọn một thuộc tính như Ưu tiên sẽ sắp xếp ghi chú theo giá trị Ưu tiên của chúng.',
                    '**Nhóm:** Chọn một thuộc tính như Trạng thái sẽ tạo một tiêu đề cho mỗi giá trị Trạng thái. Các ghi chú có cùng Trạng thái xuất hiện dưới cùng một tiêu đề.',
                    '**Nhiều giá trị:** Nếu một thuộc tính chứa danh sách, Notebook Navigator sử dụng toàn bộ danh sách. Ví dụ, nếu Chủ đề chứa Sách và Lịch sử, ghi chú sẽ được sắp xếp hoặc nhóm bằng “Sách, Lịch sử”, chứ không theo từng chủ đề riêng biệt.',
                    '**Giá trị bị thiếu:** Khi nhóm, các ghi chú không có thuộc tính sẽ xuất hiện dưới **Không có** ở cuối.',
                    '**Chế độ xem thẻ và thuộc tính:** Khi chọn nhóm theo **Thư mục**, tiêu đề ngày sẽ được hiển thị thay thế.'
                ]
            },
            groupingProperties: {
                name: 'Thuộc tính nhóm',
                desc: 'Các thuộc tính frontmatter phân tách bằng dấu phẩy. Mỗi thuộc tính xuất hiện làm tùy chọn nhóm trong cài đặt Nhóm mặc định và trong menu sắp xếp ở ngăn danh sách. Các thuộc tính này không bị thay đổi.',
                placeholder: 'status, genre'
            },
            manualSortProperty: {
                name: 'Thuộc tính sắp xếp thủ công',
                desc: 'Thuộc tính frontmatter dùng để lưu giá trị chỉ số cho sắp xếp thủ công.'
            },
            groupHeaderProperty: {
                name: 'Thuộc tính header nhóm',
                desc: 'Thuộc tính frontmatter dùng để lưu header nhóm tùy chỉnh.'
            },
            groupHeadersInstructions: {
                intro: 'Header nhóm tùy chỉnh hiển thị phía trên ghi chú trong ngăn danh sách.',
                items: [
                    'Từ menu sắp xếp trong ngăn danh sách, đặt nhóm thành **Tùy chỉnh**.',
                    'Nhấp chuột phải vào ghi chú và chọn **Đặt header nhóm** để thêm header phía trên nó.'
                ]
            },
            manualSortNewNotePlacement: {
                name: 'Vị trí ghi chú mới',
                desc: 'Chọn nơi đặt ghi chú mới khi danh sách hiện tại dùng sắp xếp thủ công.',
                options: {
                    top: 'Đầu',
                    bottom: 'Cuối',
                    belowSelectedNote: 'Dưới ghi chú đã chọn',
                    unsorted: 'Chưa sắp xếp'
                }
            },
            confirmBeforeManualSort: {
                name: 'Xác nhận trước khi sắp xếp thủ công',
                desc: 'Hiển thị cảnh báo trước khi ghi thuộc tính sắp xếp thủ công vào ghi chú lần đầu tiên. Khi bị tắt, ghi chú nhận thuộc tính mà không có cảnh báo.'
            },
            manualSortInstructions: {
                intro: 'Sắp xếp thủ công ghi giá trị chỉ số vào thuộc tính frontmatter trên mỗi ghi chú. Ghi chú không có chỉ số sẽ xuất hiện trong mục Chưa sắp xếp.',
                items: [
                    'Bật sắp xếp thủ công bằng cách chọn **Sắp xếp thủ công** từ menu sắp xếp. Sau đó, có hai cách để sắp xếp lại ghi chú.',
                    'Chọn **Chỉnh sửa thứ tự sắp xếp...** từ menu sắp xếp để mở chế độ xem sắp xếp lại. Kéo ghi chú bằng chuột, hoặc bằng cảm ứng trên di động. Trên máy tính, **Cmd/Ctrl** hoặc **Shift** kèm nhấp chọn nhiều ghi chú, sau đó kéo bất kỳ ghi chú nào sẽ di chuyển cả nhóm.',
                    'Trong ngăn danh sách, chọn một ghi chú hoặc chọn nhiều, sau đó nhấn **Cmd/Ctrl + Arrow Up/Down** để di chuyển lựa chọn lên hoặc xuống.'
                ]
            },
            scrollToSelectedFileOnListChanges: {
                name: 'Cuộn đến tệp đã chọn khi danh sách thay đổi',
                desc: 'Cuộn đến tệp đã chọn khi ghim ghi chú, hiện ghi chú con, đổi giao diện thư mục hoặc thao tác tệp.'
            },
            includeDescendantNotes: {
                name: 'Hiện ghi chú từ thư mục con / phần tử con',
                desc: 'Bao gồm ghi chú từ thư mục con lồng nhau và phần tử con của thẻ và thuộc tính khi xem thư mục, thẻ hoặc thuộc tính.'
            },
            filterPinnedNotesByFolder: {
                name: 'Chỉ ghim ghi chú trong thư mục của nó',
                desc: 'Ghi chú đã ghim chỉ hiển thị là đã ghim trong thư mục riêng của nó. Hữu ích cho ghi chú thư mục hoặc nếu bạn có nhiều ghi chú đã ghim. Không ảnh hưởng đến chế độ xem thẻ hoặc thuộc tính.'
            },
            separateFileCounts: {
                name: 'Hiện số lượng tệp hiện tại và con riêng biệt',
                desc: 'Hiển thị số lượng tệp theo định dạng "hiện tại ▾ con" cho thư mục, thẻ và thuộc tính.'
            },
            defaultGrouping: {
                name: 'Nhóm mặc định',
                desc: 'Không nhóm giữ nguyên danh sách đã sắp xếp, không chia danh sách thành các nhóm. **Header** chú thích danh sách đó mà không thay đổi thứ tự: Tùy chỉnh hiển thị header được định nghĩa trong frontmatter và Ngày chèn header ngày. **Nhóm** sắp xếp lại danh sách: nhóm thư mục và thuộc tính được xếp thứ tự riêng, và ghi chú trong mỗi nhóm theo thứ tự sắp xếp.',
                families: {
                    headers: 'Header',
                    groups: 'Nhóm'
                },
                options: {
                    none: 'Không nhóm',
                    custom: 'Tùy chỉnh',
                    date: 'Ngày',
                    folder: 'Thư mục'
                }
            },
            alwaysShowAllTagAndPropertyPills: {
                name: 'Luôn hiển thị tất cả nhãn thẻ và thuộc tính',
                desc: 'Khi tắt, các nhãn khớp với lựa chọn điều hướng hiện tại sẽ bị ẩn (ví dụ: nhãn thẻ "công thức" bị ẩn khi duyệt thẻ "công thức"). Bật để giữ tất cả các nhãn luôn hiển thị.'
            },
            stickyGroupHeaders: {
                name: 'Header nhóm cố định',
                desc: 'Giữ header phần ngày, thư mục, thuộc tính hoặc đã ghim hiện tại hiển thị khi cuộn.'
            },
            showSubfolderPaths: {
                name: 'Hiện đường dẫn thư mục con',
                desc: 'Khi nhóm theo thư mục trong ngăn danh sách, hiển thị đường dẫn thư mục con thay vì chỉ tên thư mục.'
            },
            showGroupHeaderItemCounts: {
                name: 'Hiện số lượng mục',
                desc: 'Hiển thị số lượng mục trong mỗi header nhóm ở ngăn danh sách.'
            },
            showCurrentFolderFilesAtBottom: {
                name: 'Nhóm theo thư mục: tệp trong thư mục hiện tại ở dưới cùng',
                desc: 'Khi kiểu nhóm mặc định là Thư mục, chuyển các tệp nằm trực tiếp trong thư mục đã chọn xuống dưới các nhóm thư mục con.'
            },
            defaultListMode: {
                name: 'Chế độ danh sách mặc định',
                desc: 'Chọn bố cục danh sách mặc định. Chuẩn hiện tiêu đề, ngày, mô tả và văn bản xem trước. Gọn chỉ hiện tiêu đề. Ghi đè giao diện theo thư mục.',
                options: {
                    standard: 'Chuẩn',
                    compact: 'Gọn'
                }
            },
            showFileIcons: {
                name: 'Hiện biểu tượng tệp',
                desc: 'Hiển thị biểu tượng tệp với khoảng cách căn trái. Tắt sẽ gỡ cả biểu tượng và thụt lề. Ưu tiên: biểu tượng nhiệm vụ chưa hoàn thành > biểu tượng tùy chỉnh > biểu tượng thư mục > biểu tượng tên tệp > biểu tượng loại tệp > biểu tượng mặc định.'
            },
            unfinishedTaskIcon: {
                name: 'Biểu tượng nhiệm vụ chưa hoàn thành',
                desc: 'Thay thế biểu tượng tệp khi ghi chú có nhiệm vụ chưa hoàn thành.',
                options: {
                    disabled: 'Đã tắt',
                    compact: 'Chế độ gọn',
                    standardAndCompact: 'Tiêu chuẩn và gọn'
                }
            },
            useFolderIcon: {
                name: 'Dùng biểu tượng thư mục',
                desc: 'Hiển thị biểu tượng của thư mục cha khi không có biểu tượng tệp tùy chỉnh được đặt. Màu thư mục được dùng khi không có màu tệp tùy chỉnh được đặt.'
            },
            showFileTaskProgress: {
                name: 'Tiến độ nhiệm vụ',
                desc: 'Hiển thị trạng thái nhiệm vụ với thanh tiến độ và số nhiệm vụ tùy chọn. Màu cho nhiệm vụ chưa hoàn thành và nhiệm vụ đã hoàn thành có thể được đặt riêng bằng plugin Style Settings.'
            },
            showFileTaskProgressBar: {
                name: 'Tiến độ nhiệm vụ: thanh tiến độ',
                desc: 'Hiển thị thanh tiến độ bên cạnh biểu tượng nhiệm vụ.'
            },
            showFileTaskProgressCount: {
                name: 'Tiến độ nhiệm vụ: số nhiệm vụ',
                desc: 'Hiển thị số nhiệm vụ đã hoàn thành và tổng số nhiệm vụ, ví dụ 3/7.'
            },
            hideFileTaskProgressWhenComplete: {
                name: 'Tiến độ nhiệm vụ: ẩn khi hoàn thành',
                desc: 'Ẩn tiến độ nhiệm vụ khi tất cả nhiệm vụ trong ghi chú đã hoàn thành.'
            },
            unfinishedTaskBackground: {
                name: 'Nền nhiệm vụ chưa hoàn thành',
                desc: 'Áp dụng màu nền khi ghi chú có nhiệm vụ chưa hoàn thành.'
            },
            unfinishedTaskBackgroundColor: {
                name: 'Màu nền nhiệm vụ chưa hoàn thành',
                desc: 'Đặt màu nền được sử dụng khi ghi chú có nhiệm vụ chưa hoàn thành.'
            },
            showFileNameIcons: {
                name: 'Biểu tượng theo tên tệp',
                desc: 'Gán biểu tượng cho tệp dựa trên văn bản trong tên.'
            },
            fileNameIconMap: {
                name: 'Bản đồ biểu tượng tên tệp',
                desc: 'Tệp chứa văn bản sẽ nhận biểu tượng được chỉ định. Một ánh xạ mỗi dòng: văn bản=biểu tượng',
                placeholder: '# văn bản=biểu tượng\nhọp=ph-calendar\nhóa đơn=ph-receipt',
                editTooltip: 'Chỉnh sửa ánh xạ'
            },
            showFileTypeIcons: {
                name: 'Biểu tượng theo loại tệp',
                desc: 'Gán biểu tượng cho tệp dựa trên phần mở rộng.'
            },
            fileTypeIconPreset: {
                name: 'Cài đặt sẵn biểu tượng tệp',
                desc: 'Chọn biểu tượng tích hợp hoặc cài đặt sẵn của gói biểu tượng. Quy tắc phần mở rộng tùy chỉnh ghi đè cài đặt sẵn này.',
                options: {
                    builtIn: 'Biểu tượng tích hợp'
                },
                notInstalledWarning: 'Gói biểu tượng này chưa được cài đặt. Biểu tượng tích hợp sẽ được hiển thị thay thế.'
            },
            fileTypeIconMap: {
                name: 'Bản đồ biểu tượng loại tệp',
                desc: 'Tệp có phần mở rộng sẽ nhận biểu tượng được chỉ định. Một ánh xạ mỗi dòng: phần mở rộng=biểu tượng',
                placeholder: '# phần mở rộng=biểu tượng\ncpp=ph-file-code\npdf=ph-file-pdf',
                editTooltip: 'Chỉnh sửa ánh xạ'
            },
            compactItemHeight: {
                name: 'Chiều cao mục gọn',
                desc: 'Đặt chiều cao mục danh sách gọn trên máy tính và di động (pixel).',
                resetTooltip: 'Đặt lại mặc định (28px)'
            },
            compactItemHeightScaleText: {
                name: 'Co chữ theo chiều cao mục gọn',
                desc: 'Co chữ danh sách gọn khi giảm chiều cao mục.'
            },
            showParentFolder: {
                name: 'Hiện thư mục cha',
                desc: 'Hiển thị tên thư mục cha cho ghi chú trong thư mục con, thẻ hoặc thuộc tính.'
            },
            showFolderPath: {
                name: 'Hiện đường dẫn thư mục',
                desc: 'Hiển thị đường dẫn tương đối với thư mục đã chọn thay vì chỉ tên thư mục. Thẻ và thuộc tính hiển thị đường dẫn đầy đủ.'
            },
            parentFolderClickOpensFolder: {
                name: 'Nhấn thư mục cha để mở thư mục',
                desc: 'Nhấn nhãn thư mục cha sẽ mở thư mục trong ngăn danh sách.'
            },
            showParentFolderColor: {
                name: 'Hiện màu thư mục cha',
                desc: 'Dùng màu thư mục trên nhãn thư mục cha.'
            },
            showParentFolderIcon: {
                name: 'Hiện biểu tượng thư mục cha',
                desc: 'Hiện biểu tượng thư mục bên cạnh nhãn thư mục cha.'
            },
            showQuickActions: {
                name: 'Hiện thao tác nhanh',
                desc: 'Hiện nút thao tác khi di chuột qua tệp. Các nút điều khiển chọn thao tác nào xuất hiện.'
            },
            dualPane: {
                name: 'Bố cục hai ngăn',
                desc: 'Hiện ngăn điều hướng và ngăn danh sách cạnh nhau.'
            },
            dualPaneOrientation: {
                name: 'Hướng hai ngăn',
                desc: 'Chọn bố cục ngang hoặc dọc khi bật hai ngăn.',
                options: {
                    horizontal: 'Chia ngang',
                    vertical: 'Chia dọc'
                }
            },
            narrowSidebarBehavior: {
                name: 'Khi thanh bên quá hẹp',
                desc: 'Chọn điều gì xảy ra khi ngăn điều hướng và ngăn danh sách không vừa khi đặt cạnh nhau.',
                options: {
                    none: 'Không làm gì',
                    singlePane: 'Chuyển sang một ngăn',
                    vertical: 'Chuyển sang chia dọc'
                }
            },
            narrowSidebarThresholdMode: {
                name: 'Ngưỡng thanh bên hẹp',
                desc: 'Chọn cách tính ngưỡng chiều rộng của thanh bên.',
                options: {
                    fitPanes: 'Vừa các ngăn',
                    customWidth: 'Chiều rộng tùy chỉnh'
                }
            },
            narrowSidebarThresholdWidth: {
                name: 'Chiều rộng ngưỡng thanh bên hẹp',
                desc: 'Chuyển khi thanh bên hẹp hơn chiều rộng này.',
                resetTooltip: 'Đặt lại về chiều rộng mặc định'
            },
            paneBackgroundColor: {
                name: 'Màu nền',
                desc: 'Chọn màu nền cho ngăn điều hướng và danh sách.',
                options: {
                    separate: 'Nền riêng',
                    listBackground: 'Dùng nền danh sách',
                    navigationBackground: 'Dùng nền điều hướng'
                }
            },
            zoomLevel: {
                name: 'Mức thu phóng',
                desc: 'Điều khiển mức thu phóng tổng thể của Notebook Navigator (phần trăm).'
            },
            useFloatingToolbarsOnIOS: {
                name: 'Sử dụng thanh công cụ nổi trên iOS',
                desc: 'Chỉ áp dụng trên iOS.'
            },
            defaultStartupView: {
                name: 'Chế độ xem khởi động một ngăn',
                desc: 'Chọn ngăn được hiển thị khi mở Notebook Navigator trong bố cục một ngăn.',
                options: {
                    navigation: 'Ngăn điều hướng',
                    listPane: 'Ngăn danh sách'
                }
            },
            toolbarButtons: {
                name: 'Nút thanh công cụ',
                desc: 'Chọn nút xuất hiện trên thanh công cụ. Nút ẩn vẫn truy cập được qua lệnh và menu.'
            },
            openNewNotesInNewTab: {
                name: 'Mở ghi chú mới trong tab mới',
                desc: 'Khi bật, lệnh Tạo ghi chú mới sẽ mở ghi chú trong tab mới. Khi tắt, ghi chú sẽ thay thế tab hiện tại.'
            },
            inlineRename: {
                name: 'Đổi tên trực tiếp',
                desc: 'Khi tắt, đổi tên tệp, thư mục, thẻ hoặc khóa thuộc tính sẽ mở hộp thoại.'
            },
            autoRevealActiveNote: {
                name: 'Tự động hiện ghi chú đang hoạt động',
                desc: 'Tự động hiện ghi chú khi mở từ Quick Switcher, liên kết hoặc tìm kiếm.'
            },
            autoRevealShortestPath: {
                name: 'Tự động hiển thị: Sử dụng đường dẫn ngắn nhất',
                desc: 'Bật: Tự động hiển thị chọn thư mục cha hoặc thẻ gần nhất có thể nhìn thấy. Tắt: Tự động hiển thị chọn thư mục thực tế và thẻ chính xác của tệp.'
            },
            autoRevealIgnoreRightSidebar: {
                name: 'Tự động hiển thị: Bỏ qua sự kiện từ thanh bên phải',
                desc: 'Không đổi ghi chú đang hoạt động khi nhấn hoặc đổi ghi chú ở thanh bên phải.'
            },
            autoRevealIgnoreOtherWindows: {
                name: 'Tự động hiển thị: Bỏ qua sự kiện từ cửa sổ khác',
                desc: 'Không đổi ghi chú đang hoạt động khi làm việc với ghi chú ở cửa sổ khác.'
            },
            singlePaneAnimation: {
                name: 'Hoạt ảnh ngăn đơn',
                desc: 'Thời lượng chuyển đổi khi chuyển giữa các ngăn trong chế độ ngăn đơn (mili giây).',
                resetTooltip: 'Đặt lại mặc định'
            },
            autoSelectFirstNote: {
                name: 'Tự động chọn ghi chú đầu tiên',
                desc: 'Tự động mở ghi chú đầu tiên khi chuyển thư mục, thẻ hoặc thuộc tính.'
            },
            expandOnSelection: {
                name: 'Mở rộng khi chọn',
                desc: 'Mở rộng thư mục, thẻ và thuộc tính khi chọn. Ở chế độ một ngăn, chọn lần đầu mở rộng, chọn lần hai hiện tệp.'
            },
            collapseOtherBranchesOnExpand: {
                name: 'Một nhánh được mở rộng',
                desc: 'Thu gọn các nhánh khác trong cùng một cây khi mở rộng thư mục, thẻ hoặc thuộc tính.'
            },
            springLoadedFolders: {
                name: 'Mở rộng khi kéo',
                desc: 'Mở rộng thư mục và thẻ khi di chuột qua trong lúc kéo.'
            },
            springLoadedFoldersInitialDelay: {
                name: 'Mở rộng khi kéo: Độ trễ mở rộng lần đầu',
                desc: 'Độ trễ trước khi thư mục hoặc thẻ đầu tiên được mở rộng trong lúc kéo (giây).'
            },
            springLoadedFoldersSubsequentDelay: {
                name: 'Mở rộng khi kéo: Độ trễ mở rộng tiếp theo',
                desc: 'Độ trễ trước khi mở rộng thêm thư mục hoặc thẻ trong cùng một lần kéo (giây).'
            },
            navigationBanner: {
                name: 'Banner điều hướng (hồ sơ vault)',
                desc: 'Hiển thị ảnh phía trên ngăn điều hướng. Thay đổi theo hồ sơ vault đã chọn.',
                current: 'Banner hiện tại: {path}',
                chooseButton: 'Chọn ảnh'
            },
            pinNavigationBanner: {
                name: 'Ghim banner',
                desc: 'Ghim banner điều hướng phía trên cây điều hướng.'
            },
            showShortcuts: {
                name: 'Hiện lối tắt',
                desc: 'Hiển thị phần lối tắt trong ngăn điều hướng.'
            },
            shortcutBadgeDisplay: {
                name: 'Huy hiệu lối tắt',
                desc: "Nội dung hiển thị bên cạnh lối tắt. Sử dụng lệnh 'Mở lối tắt 1-9' để mở lối tắt trực tiếp.",
                options: {
                    position: 'Vị trí (1-9)',
                    count: 'Số lượng mục',
                    none: 'Không có'
                }
            },
            showRecentFiles: {
                name: 'Hiện tệp gần đây',
                desc: 'Hiển thị phần tệp gần đây trong ngăn điều hướng.'
            },
            hideFileTypesFromRecentFiles: {
                name: 'Ẩn loại tệp khỏi tệp gần đây',
                desc: 'Chọn loại tệp cần ẩn trong phần tệp gần đây.',
                options: {
                    none: 'Không',
                    folderNotes: 'Ghi chú thư mục'
                }
            },
            recentFilesCount: {
                name: 'Số lượng tệp gần đây',
                desc: 'Số tệp gần đây để hiển thị.'
            },
            pinRecentFilesWithShortcuts: {
                name: 'Ghim tệp gần đây cùng lối tắt',
                desc: 'Bao gồm tệp gần đây khi lối tắt được ghim.'
            },
            enableCalendar: {
                name: 'Bật lịch',
                desc: 'Bật các tính năng lịch của Notebook Navigator.'
            },
            calendarPlacement: {
                name: 'Vị trí lịch',
                desc: 'Hiển thị trong thanh bên trái hoặc phải.',
                options: {
                    leftSidebar: 'Thanh bên trái',
                    rightSidebar: 'Thanh bên phải'
                }
            },
            calendarSinglePanePlacement: {
                name: 'Vị trí chế độ ngăn đơn',
                desc: 'Nơi hiển thị lịch trong chế độ ngăn đơn.',
                options: {
                    navigationPane: 'Ngăn điều hướng',
                    belowPanes: 'Bên dưới các ngăn'
                }
            },
            calendarLocale: {
                name: 'Ngôn ngữ',
                desc: 'Điều khiển định dạng ngày trong lịch, đánh số tuần và ngày đầu tuần.',
                options: {
                    systemDefault: 'Mặc định'
                }
            },
            calendarWeekendDays: {
                name: 'Ngày cuối tuần',
                desc: 'Hiển thị ngày cuối tuần với màu nền khác.',
                options: {
                    none: 'Không',
                    satSun: 'Thứ bảy và chủ nhật',
                    friSat: 'Thứ sáu và thứ bảy',
                    thuFri: 'Thứ năm và thứ sáu'
                }
            },
            calendarMonthNameFormat: {
                name: 'Định dạng tên tháng',
                desc: 'Tên tháng đầy đủ (tháng 1) hoặc viết tắt (Thg 01).',
                options: {
                    full: 'tháng 1 (đầy đủ)',
                    short: 'Thg 01 (ngắn)'
                }
            },
            showInfoButtons: {
                name: 'Hiển thị nút thông tin',
                desc: 'Hiển thị nút thông tin trên thanh tìm kiếm và header lịch.'
            },
            calendarLeftSidebarWeeksToShow: {
                name: 'Số tuần hiển thị trong thanh bên trái',
                desc: 'Lịch trong thanh bên phải luôn hiển thị cả tháng.',
                options: {
                    fullMonth: 'Cả tháng',
                    oneWeek: '1 tuần',
                    weeksCount: '{count} tuần'
                }
            },
            calendarHighlightToday: {
                name: 'Làm nổi bật ngày hôm nay',
                desc: 'Làm nổi bật ngày hôm nay bằng màu nền và chữ in đậm.'
            },
            calendarShowFeatureImage: {
                name: 'Hiển thị hình ảnh nổi bật',
                desc: 'Hiển thị hình ảnh nổi bật của ghi chú trong lịch.'
            },
            calendarShowTasks: {
                name: 'Hiển thị nhiệm vụ',
                desc: 'Hiển thị chỉ báo trên ngày, tuần và tháng có nhiệm vụ chưa hoàn thành.'
            },
            calendarShowWeekNumber: {
                name: 'Hiển thị số tuần',
                desc: 'Thêm cột với số tuần.'
            },
            calendarShowQuarter: {
                name: 'Hiển thị quý',
                desc: 'Thêm nhãn quý vào header lịch.'
            },
            calendarShowOutsideMonthDays: {
                name: 'Hiển thị ngày của các tháng khác',
                desc: 'Hiển thị các ngày của tháng trước và tháng sau khi lịch hiển thị trọn một tháng.'
            },
            calendarShowYearCalendar: {
                name: 'Hiển thị lịch năm',
                desc: 'Hiển thị điều hướng năm và lưới tháng trong thanh bên phải.'
            },
            calendarConfirmBeforeCreate: {
                name: 'Xác nhận trước khi tạo ghi chú mới',
                desc: 'Hiển thị hộp thoại xác nhận khi tạo ghi chú hàng ngày mới.'
            },
            calendarShowHiddenItems: {
                name: 'Hiện mục ẩn',
                desc: 'Khi bật, lịch luôn hiển thị tất cả ghi chú lịch, bao gồm cả ghi chú bị ẩn bởi bộ lọc của hồ sơ vault.'
            },
            dailyNoteSource: {
                name: 'Nguồn ghi chú hàng ngày',
                desc: 'Nguồn cho ghi chú lịch.',
                options: {
                    dailyNotes: 'Ghi chú hàng ngày (plugin lõi)',
                    notebookNavigator: 'Notebook Navigator'
                },
                info: {
                    dailyNotes: 'Thư mục và định dạng ngày được cấu hình trong plugin Daily Notes cốt lõi.'
                }
            },
            calendarPeriodicNotesLocale: {
                name: 'Ngôn ngữ ghi chú định kỳ',
                desc: 'Điều khiển tên tháng, tên ngày trong tuần, số tuần và ngày bắt đầu tuần được bản địa hóa trong đường dẫn ghi chú định kỳ của Notebook Navigator.',
                options: {
                    calendar: 'Lịch',
                    obsidian: 'Obsidian'
                }
            },

            periodicNotesRootFolder: {
                name: 'Thư mục gốc (hồ sơ vault)',
                desc: 'Thư mục cơ sở cho ghi chú định kỳ. Mẫu ngày có thể bao gồm thư mục con. Thay đổi theo hồ sơ vault đã chọn.',
                placeholder: 'Cá nhân/Nhật ký'
            },
            templateFolderLocation: {
                name: 'Vị trí thư mục mẫu',
                desc: 'Trình chọn tệp mẫu hiển thị ghi chú từ thư mục này.',
                placeholder: 'Mẫu',
                usage: 'Các mẫu trong thư mục mẫu được dùng bởi ghi chú lịch, ghi chú thư mục, mẫu thư mục và Ghi chú mới từ mẫu. Cấu hình mẫu lịch trong Lịch > Tích hợp lịch và mẫu ghi chú thư mục trong Thư mục và ghi chú thư mục > Tệp ghi chú thư mục.'
            },
            calendarDailyNotePattern: {
                name: 'Ghi chú hàng ngày',
                desc: 'Định dạng đường dẫn sử dụng định dạng ngày Moment. Đặt tên thư mục con trong dấu ngoặc vuông, vd: [Work]/YYYY. Nhấp vào biểu tượng mẫu để đặt mẫu. Đặt vị trí thư mục mẫu trong Thao tác tệp & mẫu > Mẫu.',
                placeholder: 'YYYY/YYYYMMDD',
                parsingError: 'Mẫu phải có thể định dạng và phân tích lại thành một ngày đầy đủ (năm, tháng, ngày).'
            },
            calendarPeriodicNotePatterns: {
                momentDescPrefix: 'Định dạng đường dẫn sử dụng ',
                momentLinkText: 'định dạng ngày Moment',
                momentDescSuffix:
                    '. Đặt tên thư mục con trong dấu ngoặc vuông, vd: [Work]/YYYY. Nhấp vào biểu tượng mẫu để đặt mẫu. Đặt vị trí thư mục mẫu trong Thao tác tệp & mẫu > Mẫu.',
                example: 'Cú pháp hiện tại: {path}',
                weekYearWarning: '"gggg" và "GGGG" là năm theo tuần, nên các ngày gần Năm mới có thể nhận sai năm. Dùng "YYYY".'
            },
            templateEngine: {
                name: 'Công cụ mẫu',
                desc: 'Công cụ xử lý các tệp mẫu khi Notebook Navigator tạo ghi chú. Tự động dùng Templater cho các mẫu chứa <% khi plugin Templater được cài đặt. Tất cả các mẫu khác dùng công cụ tích hợp.',
                options: {
                    automatic: 'Tự động',
                    builtin: 'Notebook Navigator',
                    templater: 'Templater'
                },
                templaterInstalled: 'Plugin Templater: đã cài đặt',
                templaterNotInstalled: 'Plugin Templater: chưa cài đặt',
                templaterAutomatic:
                    'Các mẫu chứa lệnh Templater (<%) được Templater xử lý. Tất cả các mẫu khác được công cụ tích hợp xử lý.',
                templaterUsage: 'Tất cả các mẫu đều được Templater xử lý. Token tích hợp trong tệp mẫu không được thay thế.',
                templaterMissingWarning:
                    'Không thể tạo ghi chú từ mẫu. Đổi {setting} thành {automatic} hoặc {builtin} trong {location}, hoặc cài đặt và bật plugin Templater.',
                tokens: 'Token tích hợp: {{title}}, {{folder}}, {{path}}, {{date}}, {{date:FORMAT}}, {{date+1d}}, {{time}}, {{today}}, {{now}}, {{yesterday}}, {{tomorrow}}, {{monday}} đến {{sunday}}, {{cursor}}. Viết {{!date}} để giữ {{date}} dưới dạng văn bản.',
                usage: 'Các token mẫu như {{title}} và {{date}} được thay thế khi tạo ghi chú. Cấu hình công cụ mẫu trong Thao tác tệp & mẫu > Mẫu.'
            },
            showFolderTemplateIcons: {
                name: 'Hiện biểu tượng mẫu thư mục',
                desc: 'Đánh dấu bằng biểu tượng trong ngăn điều hướng các thư mục có mẫu riêng.'
            },
            templateCommands: {
                name: 'Lệnh',
                desc: 'Mỗi lệnh tạo một ghi chú với tên tệp được tạo tự động, từ mẫu riêng hoặc mẫu thư mục. Chạy lệnh từ bảng lệnh hoặc gán cho phím tắt hay nút bấm.',
                empty: 'Chưa có lệnh nào.',
                add: 'Thêm lệnh',
                edit: 'Sửa',
                unnamed: 'Lệnh chưa đặt tên',
                locationCurrent: 'Thư mục hiện tại',
                locationFolder: 'Thư mục cụ thể'
            },
            folderTemplates: {
                name: 'Mẫu thư mục',
                desc: 'Ghi chú mới dùng mẫu của thư mục chứa nó hoặc của thư mục cha gần nhất. Đặt mẫu từ menu ngữ cảnh của thư mục. Mẫu lịch, ghi chú hằng ngày và ghi chú thư mục được ưu tiên.',
                empty: 'Chưa đặt mẫu thư mục nào.',
                scopeSubfolders: 'Thư mục và thư mục con',
                scopeFolder: 'Chỉ thư mục này'
            },
            calendarWeeklyNotePattern: {
                name: 'Ghi chú hàng tuần',
                parsingError:
                    'Mẫu phải có thể định dạng và phân tích lại thành một tuần đầy đủ (năm và số tuần, hoặc "YYYY", tháng và ngày).',
                dailyNotePathError: 'Mẫu tạo cùng đường dẫn với mẫu ghi chú hàng ngày. Dùng mẫu khác cho ghi chú hàng tuần.',
                isoWeeksWarning:
                    'Ghi chú hàng tuần dùng tuần ISO ("W" hoặc "G"), nên lịch bắt đầu tuần từ thứ Hai và hiển thị số tuần ISO. Dùng "gggg" với "ww" cho tuần theo ngôn ngữ.',
                calendarYearWarning:
                    'Ghi chú hàng tuần lấy năm từ "YYYY", nên tuần 1 bắt đầu vào tháng 12 sẽ nhận năm trước. Dùng "GGGG" với "WW", hoặc "gggg" với "ww".',
                mixedWeekTokensWarning:
                    'Ghi chú hàng tuần trộn token tuần ISO ("W" hoặc "G") với token tuần theo ngôn ngữ ("w" hoặc "g"). Dùng "GGGG" với "WW" cho tuần ISO, hoặc "gggg" với "ww" cho tuần theo ngôn ngữ.',
                weekPathMismatchWarning:
                    'Ngôn ngữ lịch và ngôn ngữ ghi chú định kỳ bắt đầu hoặc đánh số tuần khác nhau, nên đường dẫn ghi chú hàng tuần không khớp với các tuần trong lịch. Đặt cả hai cùng một ngôn ngữ, hoặc dùng "GGGG" với "WW" cho tuần ISO.'
            },
            calendarMonthlyNotePattern: {
                name: 'Ghi chú hàng tháng',
                parsingError: 'Mẫu phải có thể định dạng và phân tích lại thành một tháng đầy đủ (năm, tháng).'
            },
            calendarQuarterlyNotePattern: {
                name: 'Ghi chú hàng quý',
                parsingError: 'Mẫu phải có thể định dạng và phân tích lại thành một quý đầy đủ (năm, quý).'
            },
            calendarYearlyNotePattern: {
                name: 'Ghi chú hàng năm',
                parsingError: 'Mẫu phải có thể định dạng và phân tích lại thành một năm đầy đủ (năm).'
            },
            periodicNoteTemplateFile: {
                current: 'Tệp mẫu: {name}'
            },
            showTooltips: {
                name: 'Hiện chú thích',
                desc: 'Hiển thị chú thích khi di chuột với thông tin bổ sung cho ghi chú và thư mục.'
            },
            showTooltipPath: {
                name: 'Hiện đường dẫn trong chú thích',
                desc: 'Hiển thị đường dẫn thư mục bên dưới tên ghi chú trong chú thích.'
            },
            showTooltipTags: {
                name: 'Hiện thẻ trong chú thích',
                desc: 'Hiển thị thẻ của ghi chú trong chú thích khi phần thẻ được bật.'
            },
            showTooltipWordCount: {
                name: 'Hiện số từ trong chú thích',
                desc: 'Hiển thị số từ trong chú thích khi số từ được bật.'
            },
            resetPaneSeparator: {
                name: 'Đặt lại vị trí thanh phân cách',
                desc: 'Đặt lại thanh phân cách kéo được giữa ngăn điều hướng và ngăn danh sách về vị trí mặc định.',
                buttonText: 'Đặt lại thanh phân cách',
                notice: 'Đã đặt lại vị trí thanh phân cách. Khởi động lại Obsidian hoặc mở lại Notebook Navigator để áp dụng.'
            },
            importAndExportSettings: {
                name: 'Nhập và xuất cài đặt',
                desc: 'Xuất hoặc nhập cài đặt Notebook Navigator dưới dạng JSON. Việc nhập sẽ thay thế tất cả cài đặt.',
                importButtonText: 'Nhập',
                exportButtonText: 'Xuất',
                import: {
                    modalTitle: 'Nhập cài đặt',
                    fileButtonName: 'Nhập từ tệp',
                    fileButtonDesc: 'Tải tệp JSON từ ổ đĩa.',
                    fileButtonText: 'Nhập từ tệp',
                    editorName: 'JSON',
                    editorDesc: 'Dán hoặc chỉnh sửa JSON bên dưới. Các cài đặt không được bao gồm sẽ được đặt lại về mặc định.',
                    placeholder: '{\n  "folderSortOrder": "alpha-desc"\n}',
                    confirmButtonText: 'Nhập',
                    confirmTitle: 'Nhập cài đặt?',
                    confirmMessage: 'Việc nhập sẽ thay thế cài đặt Notebook Navigator hiện tại.',
                    backupToggleName: 'Lưu cài đặt hiện tại vào thư mục gốc của kho trước khi nhập',
                    backupToggleDesc: 'Tạo tệp JSON có dấu thời gian trong thư mục gốc của kho.',
                    successWithBackupNotice: 'Đã nhập cài đặt. Cài đặt trước đó đã được lưu vào {path}.',
                    backupError: 'Không thể lưu cài đặt hiện tại: {message}',
                    successNotice: 'Đã nhập cài đặt.',
                    errorNotice: 'Nhập cài đặt thất bại: {message}',
                    fileReadError: 'Không thể đọc tệp: {message}'
                },
                export: {
                    modalTitle: 'Xuất cài đặt',
                    editorName: 'JSON',
                    editorDesc: 'Chỉ bao gồm các cài đặt đã thay đổi so với mặc định.',
                    placeholder: '{}',
                    copyButtonText: 'Sao chép vào clipboard',
                    downloadButtonText: 'Tải xuống',
                    copyNotice: 'Đã sao chép cài đặt vào clipboard.',
                    downloadNotice: 'Đã xuất cài đặt.',
                    downloadError: 'Xuất cài đặt thất bại: {message}',
                    saveButtonText: 'Lưu vào kho',
                    saveNotice: 'Đã lưu cài đặt vào {path}.',
                    saveError: 'Lưu cài đặt thất bại: {message}'
                }
            },
            resetAllSettings: {
                name: 'Đặt lại tất cả cài đặt',
                desc: 'Đặt lại tất cả cài đặt Notebook Navigator về giá trị mặc định.',
                buttonText: 'Đặt lại tất cả cài đặt',
                confirmTitle: 'Đặt lại tất cả cài đặt?',
                confirmMessage: 'Thao tác này sẽ đặt lại tất cả cài đặt Notebook Navigator về giá trị mặc định. Không thể hoàn tác.',
                confirmButtonText: 'Đặt lại tất cả cài đặt',
                notice: 'Đã đặt lại tất cả cài đặt. Khởi động lại Obsidian hoặc mở lại Notebook Navigator để áp dụng.',
                error: 'Đặt lại cài đặt thất bại.'
            },
            multiSelectModifier: {
                name: 'Phím bổ trợ chọn nhiều',
                desc: 'Chọn phím bổ trợ để bật/tắt chọn nhiều. Khi chọn Option/Alt, nhấn Cmd/Ctrl mở ghi chú trong tab mới.',
                options: {
                    cmdCtrl: 'Nhấn Cmd/Ctrl',
                    optionAlt: 'Nhấn Option/Alt'
                }
            },
            openFilesOnMultiSelect: {
                name: 'Mở tệp khi chọn nhiều',
                desc: 'Khi tắt, chọn nhiều tệp sẽ không mở chúng.'
            },
            enterToOpenFiles: {
                name: 'Nhấn Enter để mở tệp',
                desc: 'Chỉ mở tệp khi nhấn Enter trong quá trình điều hướng bằng bàn phím trong danh sách. Trên macOS, thao tác này ngăn Enter đổi tên tệp.'
            },
            shiftEnterAction: {
                name: 'Shift+Enter',
                desc: 'Chọn Shift+Enter mở hay đổi tên tệp đã chọn.'
            },
            cmdEnterAction: {
                name: 'Cmd+Enter',
                desc: 'Chọn Cmd+Enter mở hay đổi tên tệp đã chọn.'
            },
            ctrlEnterAction: {
                name: 'Ctrl+Enter',
                desc: 'Chọn Ctrl+Enter mở hay đổi tên tệp đã chọn.'
            },
            mouseBackForwardAction: {
                name: 'Nút quay lại/tiến lên của chuột',
                desc: 'Hành động cho nút quay lại và tiến lên của chuột trên máy tính.',
                options: {
                    systemDefault: 'Sử dụng mặc định hệ thống',
                    singlePaneSwitch: 'Chuyển ngăn (một ngăn)',
                    history: 'Điều hướng lịch sử'
                }
            },
            showFileTypes: {
                name: 'Hiện loại tệp (hồ sơ vault)',
                desc: 'Lọc loại tệp hiển thị trong trình điều hướng. Loại tệp không được Obsidian hỗ trợ có thể mở bằng ứng dụng ngoài.',
                options: {
                    documents: 'Tài liệu (.md, .canvas, .base)',
                    supported: 'Được hỗ trợ (mở trong Obsidian)',
                    all: 'Tất cả (có thể mở ngoài)'
                }
            },
            homepage: {
                name: 'Trang chủ',
                desc: 'Chọn nội dung Notebook Navigator mở tự động khi khởi động.',
                current: 'Hiện tại: {path}',
                chooseButton: 'Chọn tệp',
                options: {
                    none: 'Không',
                    file: 'Tệp',
                    dailyNote: 'Ghi chú hàng ngày',
                    weeklyNote: 'Ghi chú hàng tuần',
                    monthlyNote: 'Ghi chú hàng tháng',
                    quarterlyNote: 'Ghi chú hàng quý',
                    yearlyNote: 'Ghi chú hàng năm'
                },
                file: {
                    name: 'Trang chủ: Tệp khởi động',
                    empty: 'Chưa chọn tệp'
                },
                createMissing: {
                    name: 'Trang chủ: Tạo ghi chú nếu thiếu',
                    desc: 'Tạo ghi chú định kỳ khi khởi động hoặc qua lệnh nếu chưa tồn tại.'
                }
            },
            hideNotesWithPropertyRules: {
                name: 'Ẩn ghi chú theo quy tắc thuộc tính (hồ sơ vault)',
                desc: 'Danh sách quy tắc frontmatter phân cách bằng dấu phẩy. Sử dụng mục `key` hoặc `key=value` (ví dụ: status=done, published=true, archived).',
                placeholder: 'status=done, published=true, archived'
            },
            hideFiles: {
                name: 'Ẩn tệp (hồ sơ vault)',
                desc: 'Danh sách mẫu tên tệp phân cách bằng dấu phẩy để ẩn. Hỗ trợ ký tự đại diện * và đường dẫn / (ví dụ: temp-*, *.png, /assets/*).',
                placeholder: 'tạm-*, *.png, /assets/*'
            },
            vaultProfiles: {
                name: 'Hồ sơ vault',
                desc: 'Hồ sơ lưu trữ hiển thị loại tệp, tệp ẩn, thư mục ẩn, thẻ ẩn, quy tắc thuộc tính cho ghi chú ẩn, lối tắt và banner điều hướng. Chuyển hồ sơ tại đây hoặc từ trình chuyển hồ sơ vault trong ngăn điều hướng.',
                defaultName: 'Mặc định',
                addButton: 'Thêm hồ sơ',
                editProfilesButton: 'Sửa hồ sơ',
                addProfileOption: 'Thêm hồ sơ...',
                applyButton: 'Áp dụng',
                deleteButton: 'Xóa hồ sơ',
                addModalTitle: 'Thêm hồ sơ',
                editProfilesModalTitle: 'Sửa hồ sơ',
                addModalPlaceholder: 'Tên hồ sơ',
                deleteModalTitle: 'Xóa {name}',
                deleteModalMessage:
                    'Gỡ {name}? Bộ lọc tệp, thư mục, thẻ và ghi chú dựa trên thuộc tính được lưu trong hồ sơ này sẽ bị xóa.',
                moveUp: 'Di chuyển lên',
                moveDown: 'Di chuyển xuống',
                errors: {
                    emptyName: 'Nhập tên hồ sơ',
                    duplicateName: 'Tên hồ sơ đã tồn tại'
                }
            },
            vaultProfileSwitcher: {
                name: 'Trình chuyển hồ sơ vault',
                desc: 'Chọn nơi trình chuyển hồ sơ vault được hiển thị.',
                options: {
                    header: 'Hiện ở header',
                    navigation: 'Hiện ở ngăn điều hướng'
                }
            },
            hideFolders: {
                name: 'Ẩn thư mục (hồ sơ vault)',
                desc: 'Danh sách thư mục cần ẩn phân cách bằng dấu phẩy. Mẫu tên: assets* (thư mục bắt đầu bằng assets), *_temp (kết thúc bằng _temp). Mẫu đường dẫn: /lưu trữ (chỉ thư mục lưu trữ ở gốc), /res* (thư mục gốc bắt đầu bằng res), /*/temp (thư mục temp ở độ sâu một cấp), /dự án/* (tất cả thư mục trong dự án).',
                placeholder: 'mẫu, assets*, /lưu trữ, /res*'
            },
            descendantExcludedFolders: {
                name: 'Loại trừ thư mục khỏi ghi chú thư mục con (hồ sơ vault)',
                desc: 'Danh sách thư mục phân cách bằng dấu phẩy sẽ được bỏ qua khi thu thập ghi chú từ thư mục con. Các thư mục vẫn hiển thị, và khi chọn một thư mục thì ghi chú của thư mục đó vẫn được hiển thị. Dùng cùng mẫu với Ẩn thư mục.',
                placeholder: 'hàng ngày, tài nguyên, /lưu trữ'
            },
            showFileDate: {
                name: 'Hiện ngày',
                desc: 'Hiển thị ngày bên dưới tên ghi chú.'
            },
            dateWhenSortingByName: {
                name: 'Khi sắp xếp theo tên',
                desc: 'Ngày hiển thị khi ghi chú được sắp xếp theo bảng chữ cái.',
                options: {
                    created: 'Ngày tạo',
                    modified: 'Ngày sửa'
                }
            },
            showFileTags: {
                name: 'Hiện thẻ tệp',
                desc: 'Hiển thị thẻ trong mục tệp.'
            },
            showFullTagPaths: {
                name: 'Hiện đường dẫn thẻ đầy đủ',
                desc: "Hiển thị đường dẫn phân cấp thẻ đầy đủ. Khi bật: 'ai/openai', 'công việc/dự án/2024'. Khi tắt: 'openai', '2024'."
            },
            colorFileTags: {
                name: 'Tô màu thẻ tệp',
                desc: 'Áp dụng màu thẻ cho huy hiệu thẻ trên mục tệp.'
            },
            showColoredTagsFirst: {
                name: 'Hiện thẻ có màu trước',
                desc: 'Sắp xếp thẻ có màu trước các thẻ khác trên mục tệp.'
            },
            showFileTagsInCompactMode: {
                name: 'Hiện thẻ tệp ở chế độ gọn',
                desc: 'Hiển thị thẻ khi ngày, xem trước và ảnh bị ẩn.'
            },
            selectTagsOnClick: {
                name: 'Chọn thẻ khi nhấp',
                desc: 'Nhấp vào nhãn thẻ sẽ chọn thẻ trong ngăn điều hướng.'
            },
            showFileProperties: {
                name: 'Hiện thuộc tính tệp',
                desc: 'Hiển thị các thuộc tính trong mục tệp. Dùng hộp thoại "Hiển thị khóa thuộc tính" để chọn thuộc tính nào được hiển thị.'
            },
            colorFileProperties: {
                name: 'Tô màu thuộc tính tệp',
                desc: 'Áp dụng màu thuộc tính cho huy hiệu thuộc tính trên mục tệp.'
            },
            showColoredPropertiesFirst: {
                name: 'Hiện thuộc tính có màu trước',
                desc: 'Sắp xếp thuộc tính có màu trước các thuộc tính khác trên mục tệp.'
            },
            showFilePropertiesInCompactMode: {
                name: 'Hiện thuộc tính ở chế độ gọn',
                desc: 'Hiển thị thuộc tính khi chế độ gọn đang hoạt động.'
            },
            textCountType: {
                name: 'Loại bộ đếm',
                desc: 'Chọn số liệu văn bản xuất hiện trong mục tệp.',
                options: {
                    none: 'Không',
                    words: 'Số từ',
                    characters: 'Số ký tự',
                    both: 'Số từ và ký tự'
                }
            },
            textCountPlacement: {
                name: 'Vị trí',
                desc: 'Chọn nơi hiển thị số liệu văn bản.',
                options: {
                    title: 'Trong tiêu đề',
                    property: 'Dưới dạng thuộc tính'
                }
            },
            characterCountSpaces: {
                name: 'Số ký tự',
                desc: 'Chọn có tính khoảng trắng trong số ký tự hay không.',
                options: {
                    include: 'Bao gồm khoảng trắng',
                    exclude: 'Không bao gồm khoảng trắng'
                }
            },
            wordCountTargetProperty: {
                name: 'Thuộc tính mục tiêu',
                desc: 'Khóa thuộc tính frontmatter chứa số từ mục tiêu. Để trống để ẩn mục tiêu.'
            },
            showTargetPercentage: {
                name: 'Hiển thị phần trăm mục tiêu',
                desc: 'Chỉ hiển thị phần trăm tiến độ khi có số từ mục tiêu.'
            },
            textCountActiveNotice: {
                title: 'Bộ đếm vẫn đang bật',
                summary: 'Số từ hoặc ký tự vẫn được tính cho tất cả ghi chú vì các mục sau sử dụng chúng:',
                more: 'và {count} mục khác',
                reasons: {
                    appearance: 'Giao diện tệp',
                    'group-header': 'Tiêu đề nhóm'
                },
                scopes: {
                    folder: 'Thư mục: {name}',
                    tag: 'Thẻ: #{name}',
                    property: 'Thuộc tính: {name}'
                }
            },
            propertyKeys: {
                name: 'Khóa thuộc tính (hồ sơ vault)',
                desc: 'Các khóa thuộc tính frontmatter, với khả năng thiết lập hiển thị từng khóa cho điều hướng và danh sách tệp.',
                addButtonTooltip: 'Cấu hình khóa thuộc tính',
                noneConfigured: 'Chưa cấu hình thuộc tính nào',
                singleConfigured: '1 thuộc tính đã cấu hình: {properties}',
                multipleConfigured: '{count} thuộc tính đã cấu hình: {properties}'
            },
            showPropertiesOnSeparateRows: {
                name: 'Hiển thị thuộc tính trên các dòng riêng',
                desc: 'Hiển thị mỗi thuộc tính trên một dòng riêng.'
            },
            selectPropertiesOnClick: {
                name: 'Chọn thuộc tính khi nhấp',
                desc: 'Nhấp vào nhãn thuộc tính sẽ chọn thuộc tính trong ngăn điều hướng.'
            },
            openLinkedNotesOnClick: {
                name: 'Mở ghi chú được liên kết khi nhấp',
                desc: 'Nhấp vào nhãn thuộc tính có liên kết ghi chú sẽ mở ghi chú được liên kết.'
            },
            openUrlsOnClick: {
                name: 'Mở URL khi nhấp',
                desc: 'Nhấp vào nhãn thuộc tính có URL sẽ mở URL đó.'
            },
            dateFormat: {
                name: 'Định dạng ngày',
                desc: 'Định dạng hiển thị ngày (dùng định dạng Moment).',
                placeholder: 'D MMM YYYY',
                help: 'Định dạng phổ biến:\nD MMM YYYY = 25 Th5 2022\nDD/MM/YYYY = 25/05/2022\nYYYY-MM-DD = 2022-05-25\n\nToken:\nYYYY/YY = năm\nMMMM/MMM/MM = tháng\nDD/D = ngày\ndddd/ddd = thứ',
                helpTooltip: 'Định dạng với Moment',
                momentLinkText: 'định dạng Moment'
            },
            timeFormat: {
                name: 'Định dạng giờ',
                desc: 'Định dạng hiển thị giờ (dùng định dạng Moment).',
                placeholder: 'HH:mm',
                help: 'Định dạng phổ biến:\nh:mm a = 2:30 PM (12 giờ)\nHH:mm = 14:30 (24 giờ)\nh:mm:ss a = 2:30:45 PM\nHH:mm:ss = 14:30:45\n\nToken:\nHH/H = 24 giờ\nhh/h = 12 giờ\nmm = phút\nss = giây\na = SA/CH',
                helpTooltip: 'Định dạng với Moment',
                momentLinkText: 'định dạng Moment'
            },
            showNotePreview: {
                name: 'Hiện xem trước ghi chú',
                desc: 'Hiển thị văn bản xem trước bên dưới tên ghi chú.'
            },
            skipHeadingsInPreview: {
                name: 'Bỏ qua tiêu đề trong xem trước',
                desc: 'Bỏ qua dòng tiêu đề khi tạo văn bản xem trước.'
            },
            skipCodeBlocksInPreview: {
                name: 'Bỏ qua khối code trong xem trước',
                desc: 'Bỏ qua khối code khi tạo văn bản xem trước.'
            },
            skipCalloutsInPreview: {
                name: 'Bỏ qua callout trong xem trước',
                desc: 'Bỏ qua khối callout khi tạo văn bản xem trước.'
            },
            stripHtmlInPreview: {
                name: 'Xóa HTML trong xem trước',
                desc: 'Xóa thẻ HTML khỏi văn bản xem trước. Có thể ảnh hưởng đến hiệu suất với ghi chú lớn.'
            },
            stripLatexInPreview: {
                name: 'Xóa LaTeX trong xem trước',
                desc: 'Xóa biểu thức LaTeX nội tuyến và khối khỏi văn bản xem trước.'
            },
            previewProperties: {
                name: 'Thuộc tính xem trước',
                desc: 'Danh sách thuộc tính frontmatter phân cách bằng dấu phẩy để kiểm tra văn bản xem trước. Thuộc tính đầu tiên có văn bản sẽ được dùng.',
                placeholder: 'summary, description, abstract'
            },
            fallbackToNoteContent: {
                name: 'Dùng nội dung ghi chú làm dự phòng',
                desc: 'Hiển thị nội dung ghi chú làm xem trước khi không có thuộc tính nào được chỉ định chứa văn bản.'
            },
            previewRows: {
                name: 'Dòng xem trước',
                desc: 'Số dòng hiển thị cho văn bản xem trước.',
                options: {
                    '1': '1 dòng',
                    '2': '2 dòng',
                    '3': '3 dòng',
                    '4': '4 dòng',
                    '5': '5 dòng'
                }
            },
            titleRows: {
                name: 'Dòng tiêu đề',
                desc: 'Số dòng hiển thị cho tiêu đề ghi chú.',
                options: {
                    '1': '1 dòng',
                    '2': '2 dòng',
                    '3': '3 dòng'
                }
            },
            useFolderColor: {
                name: 'Dùng màu thư mục',
                desc: 'Tô màu tiêu đề ghi chú và biểu tượng tệp bằng màu của thư mục cha khi không có màu tệp tùy chỉnh được đặt. Ưu tiên: màu tệp tùy chỉnh > màu thư mục > màu mặc định.'
            },
            showFeatureImage: {
                name: 'Hiện ảnh nổi bật',
                desc: 'Hiển thị hình thu nhỏ của hình ảnh đầu tiên trong ghi chú.'
            },
            forceSquareFeatureImage: {
                name: 'Buộc ảnh nổi bật vuông',
                desc: 'Hiển thị ảnh nổi bật dạng thu nhỏ vuông.'
            },
            featureImageProperties: {
                name: 'Thuộc tính ảnh',
                desc: 'Danh sách thuộc tính frontmatter phân cách bằng dấu phẩy để kiểm tra trước. Nếu không tìm thấy, sử dụng ảnh đầu tiên trong nội dung markdown.',
                placeholder: 'thumbnail, featureResized, feature'
            },
            featureImageExcludeProperties: {
                name: 'Loại trừ ghi chú có thuộc tính',
                desc: 'Danh sách thuộc tính frontmatter phân cách bằng dấu phẩy. Ghi chú chứa bất kỳ thuộc tính nào trong số này không lưu trữ ảnh nổi bật.',
                placeholder: 'private, confidential'
            },
            featureImageDisplaySize: {
                name: 'Kích thước hiển thị ảnh nổi bật',
                desc: 'Kích thước hiển thị tối đa cho ảnh nổi bật trong danh sách ghi chú.',
                options: {
                    '64': '64 px',
                    '96': '96 px',
                    '128': '128 px'
                }
            },
            featureImagePixelSize: {
                name: 'Kích thước pixel ảnh nổi bật',
                desc: 'Độ phân giải được sử dụng khi tạo hình thu nhỏ ảnh nổi bật đã lưu. Tăng giá trị này nếu bản xem trước lớn hơn bị mờ.',
                options: {
                    '256x144': '256 x 144 px',
                    '384x216': '384 x 216 px',
                    '512x288': '512 x 288 px'
                }
            },

            downloadExternalFeatureImages: {
                name: 'Tải hình ảnh bên ngoài',
                desc: 'Tải hình ảnh từ xa và hình thu nhỏ YouTube cho hình ảnh nổi bật.'
            },
            hideExportedPreviewImages: {
                name: 'Ẩn ảnh xem trước đã xuất',
                desc: 'Ẩn các tệp PNG xem trước bản vẽ đã xuất. Bật "Hiện mục ẩn" để hiển thị chúng.'
            },
            drawingIntegrationInfo: {
                intro: 'Notebook Navigator hiển thị các tệp PNG được xuất từ Excalidraw làm bản xem trước của hình vẽ.',
                items: [
                    'Trong **cài đặt Excalidraw**, mở **Embedding Excalidraw into your Notes and Exporting**, rồi **Export Settings**, rồi **Auto-export Settings**.',
                    'Bật **Auto-export PNG**. Tùy chọn bật thêm **Export both dark- and light-themed image**.',
                    'Notebook Navigator tìm **Drawing.excalidraw.png**, **Drawing.excalidraw.dark.png** hoặc **Drawing.excalidraw.light.png**.',
                    'Khi **Ẩn ảnh xem trước đã xuất** đang bật, các tệp PNG chỉ xuất hiện khi **Hiện mục ẩn** cũng được bật.'
                ]
            },
            showRootFolder: {
                name: 'Hiện thư mục gốc',
                desc: 'Hiển thị tên vault làm thư mục gốc trong cây.'
            },
            showFolderIcons: {
                name: 'Hiện biểu tượng thư mục',
                desc: 'Hiển thị biểu tượng bên cạnh thư mục trong ngăn điều hướng.'
            },
            inheritFolderColors: {
                name: 'Kế thừa màu thư mục',
                desc: 'Thư mục con kế thừa màu từ thư mục cha.'
            },
            folderSortOrder: {
                name: 'Thứ tự sắp xếp thư mục',
                desc: 'Nhấp chuột phải vào thư mục bất kỳ để thiết lập thứ tự sắp xếp khác cho các mục con.',
                options: {
                    alphaAsc: 'A đến Z',
                    alphaDesc: 'Z đến A'
                }
            },
            showFileCount: {
                name: 'Hiện số lượng tệp',
                desc: 'Hiển thị số lượng tệp bên cạnh thư mục, thẻ và thuộc tính.'
            },
            showShortcutAndRecentItemIcons: {
                name: 'Hiện biểu tượng cho lối tắt và mục gần đây',
                desc: 'Hiển thị biểu tượng bên cạnh các mục trong phần Lối tắt và Gần đây.'
            },
            interfaceIcons: {
                name: 'Biểu tượng giao diện',
                desc: 'Chỉnh sửa biểu tượng thanh công cụ, thư mục, thẻ, thuộc tính, đã ghim, tìm kiếm và sắp xếp.',
                buttonText: 'Chỉnh sửa biểu tượng'
            },
            applyColorToIconsOnly: {
                name: 'Chỉ áp dụng màu cho biểu tượng',
                desc: 'Khi bật, màu tùy chỉnh chỉ áp dụng cho biểu tượng. Khi tắt, màu áp dụng cho cả biểu tượng và nhãn văn bản.'
            },
            navRainbowMode: {
                name: 'Chế độ màu cầu vồng (hồ sơ vault)',
                desc: 'Áp dụng màu cầu vồng trong ngăn điều hướng.',
                options: {
                    off: 'Tắt',
                    textColor: 'Màu chữ',
                    backgroundColor: 'Màu nền'
                }
            },
            navRainbowIntensity: {
                name: 'Cường độ màu (hồ sơ vault)',
                desc: 'Với màu nền, đặt độ mờ đục của màu cầu vồng. Với màu chữ, đặt lượng màu cầu vồng được trộn vào màu chữ.'
            },
            navRainbowShortcuts: {
                name: 'Lối tắt',
                desc: 'Tô màu lối tắt bằng chủ đề cầu vồng đã chọn.'
            },
            navRainbowRecentItems: {
                name: 'Mục gần đây',
                desc: 'Tô màu mục gần đây bằng chủ đề cầu vồng đã chọn.'
            },
            navRainbowFolders: {
                name: 'Thư mục',
                desc: 'Tô màu thư mục bằng chủ đề cầu vồng đã chọn.'
            },
            navRainbowFolderScope: 'Phạm vi thư mục',
            navRainbowTags: {
                name: 'Thẻ',
                desc: 'Tô màu thẻ bằng chủ đề cầu vồng đã chọn.'
            },
            navRainbowTagScope: 'Phạm vi thẻ',
            navRainbowProperties: {
                name: 'Thuộc tính',
                desc: 'Tô màu thuộc tính bằng chủ đề cầu vồng đã chọn.'
            },
            navRainbowPropertyScope: 'Phạm vi thuộc tính',
            navRainbowScopeOptions: {
                root: 'Cấp gốc',
                child: 'Cấp con',
                all: 'Mọi cấp'
            },
            navRainbowNoTheme: 'Không',
            navRainbowThemes: {
                name: 'Chủ đề cầu vồng',
                desc: 'Tạo, sửa và xóa chủ đề cầu vồng tùy chỉnh.',
                buttonText: 'Quản lý chủ đề'
            },
            navRainbowCopyLightToDark: 'Sao chép màu chế độ sáng sang chế độ tối', // (English: Copy light mode color to dark mode)
            collapseItems: {
                name: 'Thu gọn mục',
                desc: 'Chọn nút mở rộng/thu gọn tất cả ảnh hưởng đến gì.',
                options: {
                    all: 'Tất cả',
                    foldersOnly: 'Chỉ thư mục',
                    tagsOnly: 'Chỉ thẻ',
                    propertiesOnly: 'Chỉ thuộc tính'
                }
            },
            keepSelectedItemExpanded: {
                name: 'Giữ mục đã chọn mở rộng',
                desc: 'Khi thu gọn, giữ mục đã chọn và cha của nó mở rộng.'
            },
            excludeVaultRootFromCollapse: {
                name: 'Bỏ qua thư mục gốc vault khi thu gọn',
                desc: 'Khi thu gọn tất cả mục, giữ thư mục gốc vault ở trạng thái hiện tại.'
            },
            treeIndentation: {
                name: 'Thụt lề cây',
                desc: 'Điều chỉnh độ rộng thụt lề cho thư mục, thẻ và thuộc tính lồng nhau (pixel).'
            },
            navItemHeight: {
                name: 'Chiều cao mục',
                desc: 'Điều chỉnh chiều cao của thư mục, thẻ và thuộc tính trong ngăn điều hướng (pixel).'
            },
            navItemHeightScaleText: {
                name: 'Co chữ theo chiều cao mục',
                desc: 'Giảm cỡ chữ điều hướng khi giảm chiều cao mục.'
            },
            showIndentGuides: {
                name: 'Hiển thị đường thụt lề',
                desc: 'Hiển thị đường thụt lề cho các thư mục, thẻ và thuộc tính lồng nhau.'
            },
            navCountLeaderStyle: {
                name: 'Hiển thị ký tự dẫn',
                desc: 'Hiển thị dấu chấm, dấu gạch hoặc một đường kẻ giữa tên mục và số lượng tệp.',
                options: {
                    none: 'Không',
                    dots: 'Dấu chấm (...)',
                    dashes: 'Dấu gạch (---)',
                    line: 'Đường kẻ'
                }
            },
            rootItemSpacing: {
                name: 'Khoảng cách mục gốc',
                desc: 'Khoảng cách giữa các thư mục, thẻ và thuộc tính cấp gốc (pixel).'
            },
            showTags: {
                name: 'Hiện thẻ',
                desc: 'Hiển thị phần thẻ trong trình điều hướng.'
            },
            tagSource: {
                name: 'Nguồn thẻ',
                desc: 'Khi chỉ dùng frontmatter, thẻ trong nội dung ghi chú bị ẩn và không thay đổi khi đổi tên, gỡ hoặc xóa thẻ.',
                options: {
                    all: 'Frontmatter và nội dung ghi chú',
                    frontmatter: 'Chỉ frontmatter'
                }
            },
            showTagIcons: {
                name: 'Hiện biểu tượng thẻ',
                desc: 'Hiển thị biểu tượng bên cạnh thẻ trong ngăn điều hướng.'
            },
            inheritTagColors: {
                name: 'Kế thừa màu thẻ',
                desc: 'Thẻ con kế thừa màu từ thẻ cha.'
            },
            tagSortOrder: {
                name: 'Thứ tự sắp xếp thẻ',
                desc: 'Nhấp chuột phải vào thẻ bất kỳ để thiết lập thứ tự sắp xếp khác cho các mục con.',
                options: {
                    alphaAsc: 'A đến Z',
                    alphaDesc: 'Z đến A',
                    frequency: 'Tần suất',
                    lowToHigh: 'thấp đến cao',
                    highToLow: 'cao đến thấp'
                }
            },
            showTagsFolder: {
                name: 'Hiện thư mục thẻ',
                desc: 'Hiển thị "Thẻ" như thư mục có thể thu gọn.'
            },
            showUntaggedNotes: {
                name: 'Hiện ghi chú không có thẻ',
                desc: 'Hiển thị mục "Không có thẻ" cho ghi chú không có thẻ nào.'
            },
            filterTagsBySelection: {
                name: 'Lọc thẻ theo lựa chọn',
                desc: 'Chỉ hiển thị thẻ xuất hiện trong ghi chú thuộc thư mục hoặc thuộc tính đã chọn.'
            },
            keepEmptyTagsProperty: {
                name: 'Giữ thuộc tính tags sau khi gỡ thẻ cuối',
                desc: 'Giữ thuộc tính tags frontmatter khi tất cả thẻ bị gỡ. Khi tắt, thuộc tính tags bị xóa khỏi frontmatter.'
            },
            showProperties: {
                name: 'Hiển thị thuộc tính',
                desc: 'Hiển thị phần thuộc tính trong trình điều hướng.',
                propertyKeysInfoPrefix: 'Cấu hình thuộc tính trong ',
                propertyKeysInfoLinkText: 'Chung > Khóa thuộc tính',
                propertyKeysInfoSuffix: ''
            },
            showPropertyIcons: {
                name: 'Hiển thị biểu tượng thuộc tính',
                desc: 'Hiển thị biểu tượng bên cạnh thuộc tính trong ngăn điều hướng.'
            },
            inheritPropertyColors: {
                name: 'Kế thừa màu thuộc tính',
                desc: 'Giá trị thuộc tính kế thừa màu sắc và nền từ khóa thuộc tính.'
            },
            propertySortOrder: {
                name: 'Thứ tự sắp xếp thuộc tính',
                desc: 'Nhấp chuột phải vào bất kỳ thuộc tính nào để đặt thứ tự sắp xếp khác cho các giá trị của nó.',
                options: {
                    alphaAsc: 'A đến Z',
                    alphaDesc: 'Z đến A',
                    frequency: 'Tần suất',
                    lowToHigh: 'thấp đến cao',
                    highToLow: 'cao đến thấp'
                }
            },
            showPropertiesFolder: {
                name: 'Hiển thị thư mục thuộc tính',
                desc: 'Hiển thị "Thuộc tính" dưới dạng thư mục có thể thu gọn.'
            },
            filterPropertiesBySelection: {
                name: 'Lọc thuộc tính theo lựa chọn',
                desc: 'Chỉ hiển thị thuộc tính xuất hiện trong ghi chú thuộc thư mục hoặc thẻ đã chọn.'
            },
            hideTags: {
                name: 'Ẩn thẻ (hồ sơ vault)',
                desc: 'Danh sách mẫu thẻ phân cách bằng dấu phẩy. Mẫu tên: tag* (bắt đầu bằng), *tag (kết thúc bằng). Mẫu đường dẫn: lưu-trữ (thẻ và con cháu), lưu-trữ/* (chỉ con cháu), dự-án/*/nháp (ký tự đại diện ở giữa).',
                placeholder: 'lưu-trữ*, *nháp, dự-án/*/cũ'
            },
            hideNotesWithTags: {
                name: 'Ẩn ghi chú có thẻ (hồ sơ vault)',
                desc: 'Danh sách mẫu thẻ phân cách bằng dấu phẩy. Ghi chú chứa thẻ khớp sẽ bị ẩn. Mẫu tên: tag* (bắt đầu bằng), *tag (kết thúc bằng). Mẫu đường dẫn: lưu-trữ (thẻ và con cháu), lưu-trữ/* (chỉ con cháu), dự-án/*/nháp (ký tự đại diện ở giữa).',
                placeholder: 'lưu-trữ*, *nháp, dự-án/*/cũ'
            },
            enableFolderNotes: {
                name: 'Bật ghi chú thư mục',
                desc: 'Thư mục có tệp ghi chú trùng khớp được hiển thị dưới dạng liên kết có thể nhấp.'
            },
            folderNoteType: {
                name: 'Loại ghi chú thư mục mặc định',
                desc: 'Loại ghi chú thư mục tạo từ menu ngữ cảnh và được ưu tiên khi thư mục có ghi chú thư mục thuộc nhiều loại.',
                options: {
                    ask: 'Hỏi khi tạo',
                    markdown: 'Markdown',
                    canvas: 'Canvas',
                    base: 'Base'
                }
            },
            folderNoteName: {
                name: 'Tên ghi chú thư mục',
                desc: 'Tên ghi chú thư mục không có phần mở rộng. Dùng {{folder}} để chèn tên thư mục hoặc nhập tên cố định như index.'
            },
            folderNoteTemplate: {
                name: 'Mẫu ghi chú thư mục',
                desc: 'Tệp mẫu được dùng khi tạo ghi chú thư mục. Mẫu Markdown có thể dùng Templater. Mẫu Canvas và Base được sao chép dưới dạng nội dung tệp. Đặt vị trí thư mục mẫu trong Thao tác tệp & mẫu > Mẫu.',
                formatWarning: 'Định dạng mẫu phải khớp với loại ghi chú thư mục đã chọn: .md, .canvas hoặc .base.'
            },
            folderNamesOpenFolderNotes: {
                name: 'Tên thư mục mở ghi chú thư mục',
                desc: 'Nhấp vào tên thư mục sẽ mở ghi chú thư mục của thư mục đó. Khi tắt, ghi chú thư mục chỉ cung cấp metadata thư mục như tên, biểu tượng và màu.'
            },
            hideFolderNoteInList: {
                name: 'Ẩn ghi chú thư mục trong danh sách',
                desc: 'Ẩn ghi chú thư mục khỏi danh sách tệp.'
            },
            pinCreatedFolderNote: {
                name: 'Ghim ghi chú thư mục đã tạo',
                desc: 'Ghim ghi chú thư mục khi tạo từ menu ngữ cảnh.'
            },
            folderNoteOpenLocation: {
                name: 'Mở ghi chú thư mục trong',
                desc: 'Chọn nơi mở ghi chú thư mục khi nhấp vào liên kết ghi chú thư mục.',
                options: {
                    currentTab: 'Tab hiện tại',
                    newTab: 'Tab mới',
                    rightSidebar: 'Thanh bên phải'
                }
            },
            showClosestFolderNoteInRightSidebar: {
                name: 'Thanh bên phải: Hiển thị ghi chú thư mục gần nhất',
                desc: 'Khi một thư mục được chọn, thanh bên phải tự động hiển thị ghi chú thư mục tổ tiên gần nhất.'
            },
            confirmBeforeDelete: {
                name: 'Xác nhận trước khi xóa',
                desc: 'Hiện hộp thoại xác nhận khi xóa ghi chú hoặc thư mục'
            },
            deleteAttachments: {
                name: 'Xóa tệp đính kèm khi xóa tệp',
                desc: 'Tự động xóa tệp đính kèm được liên kết và bản xem trước bản vẽ được tạo nếu chúng không được sử dụng ở nơi khác',
                options: {
                    ask: 'Hỏi mỗi lần',
                    always: 'Luôn luôn',
                    never: 'Không bao giờ'
                }
            },
            moveFileConflicts: {
                name: 'Xung đột di chuyển',
                desc: 'Khi di chuyển tệp vào thư mục đã có tệp cùng tên. Hỏi mỗi lần (đổi tên, ghi đè, hủy) hoặc luôn đổi tên.',
                options: {
                    ask: 'Hỏi mỗi lần',
                    rename: 'Luôn đổi tên'
                }
            },
            metadataCleanup: {
                name: 'Dọn dẹp metadata',
                desc: 'Gỡ metadata mồ côi còn sót lại khi tệp, thư mục, thẻ hoặc thuộc tính bị xóa, di chuyển hoặc đổi tên bên ngoài Obsidian. Điều này chỉ ảnh hưởng đến tệp cài đặt Notebook Navigator.',
                buttonText: 'Dọn dẹp metadata',
                error: 'Dọn dẹp cài đặt thất bại',
                loading: 'Đang kiểm tra metadata...',
                statusClean: 'Không có metadata cần dọn',
                statusCounts:
                    'Mục mồ côi: {folders} thư mục, {tags} thẻ, {properties} thuộc tính, {files} tệp, {pinned} ghim, {separators} dấu phân cách'
            },
            rebuildCache: {
                name: 'Xây dựng lại cache',
                desc: 'Dùng nếu bạn gặp thẻ bị thiếu, xem trước không đúng hoặc ảnh nổi bật bị thiếu. Điều này có thể xảy ra sau xung đột đồng bộ hoặc đóng bất thường.',
                buttonText: 'Xây dựng lại cache',
                error: 'Không thể xây dựng lại cache',
                indexingTitle: 'Đang lập chỉ mục vault...',
                progress: 'Đang cập nhật cache Notebook Navigator.'
            },
            iconPackManagement: {
                downloadButton: 'Tải xuống',
                downloadingLabel: 'Đang tải...',
                removeButton: 'Gỡ bỏ',
                statusInstalled: 'Đã tải (phiên bản {version})',
                statusNotInstalled: 'Chưa tải',
                versionUnknown: 'không rõ',
                downloadFailed: 'Không thể tải {name}. Kiểm tra kết nối và thử lại.',
                removeFailed: 'Không thể gỡ {name}.',
                infoNote:
                    'Gói biểu tượng đã tải đồng bộ trạng thái cài đặt giữa các thiết bị. Gói biểu tượng ở trong cơ sở dữ liệu cục bộ trên mỗi thiết bị; đồng bộ chỉ theo dõi tải hay gỡ. Gói biểu tượng tải từ kho Notebook Navigator (https://github.com/johansan/notebook-navigator/tree/main/icon-assets).'
            },
            useFrontmatterMetadata: {
                name: 'Dùng metadata frontmatter',
                desc: 'Dùng frontmatter cho tên ghi chú, dấu thời gian, biểu tượng và màu'
            },
            frontmatterIconField: {
                name: 'Trường biểu tượng',
                desc: 'Trường frontmatter cho biểu tượng tệp. Để trống để dùng biểu tượng lưu trong cài đặt.',
                placeholder: 'icon'
            },
            frontmatterColorField: {
                name: 'Trường màu',
                desc: 'Trường frontmatter cho màu tệp. Để trống để dùng màu lưu trong cài đặt.',
                placeholder: 'color'
            },
            frontmatterBackgroundField: {
                name: 'Trường nền',
                desc: 'Trường frontmatter cho màu nền. Để trống để dùng màu nền lưu trong cài đặt.',
                placeholder: 'background'
            },
            migrateIconsAndColorsFromSettings: {
                name: 'Di chuyển biểu tượng và màu từ cài đặt',
                desc: 'Lưu trong cài đặt: {icons} biểu tượng, {colors} màu.',
                button: 'Di chuyển',
                buttonWorking: 'Đang di chuyển...',
                noticeNone: 'Không có biểu tượng hoặc màu tệp lưu trong cài đặt.',
                noticeDone: 'Đã di chuyển {migratedIcons}/{icons} biểu tượng, {migratedColors}/{colors} màu.',
                noticeFailures: 'Mục thất bại: {failures}.',
                noticeError: 'Di chuyển thất bại. Kiểm tra console để biết chi tiết.'
            },
            frontmatterNameFields: {
                name: 'Các trường tên',
                desc: 'Danh sách trường frontmatter phân cách bằng dấu phẩy. Sử dụng giá trị không trống đầu tiên. Nếu không có, dùng tên tệp.',
                placeholder: 'title, name'
            },
            frontmatterNameFormat: {
                name: 'Định dạng tên ghi chú',
                desc: 'Tên hiển thị cho các ghi chú có tên trong frontmatter. {{name}} là tên frontmatter, {{filename}} là tên tệp, và {{date}} hoặc {{date:FORMAT}} là ngày của ghi chú hàng ngày. Khi định dạng có {{date}}, các ghi chú không phải ghi chú hàng ngày chỉ hiển thị tên frontmatter.',
                placeholder: '{{name}}'
            },
            frontmatterCreatedField: {
                name: 'Trường dấu thời gian tạo',
                desc: 'Tên trường frontmatter cho dấu thời gian tạo. Để trống để chỉ dùng ngày hệ thống tệp.',
                placeholder: 'created'
            },
            frontmatterModifiedField: {
                name: 'Trường dấu thời gian sửa',
                desc: 'Tên trường frontmatter cho dấu thời gian sửa. Để trống để chỉ dùng ngày hệ thống tệp.',
                placeholder: 'modified'
            },
            frontmatterTimestampFormat: {
                name: 'Định dạng dấu thời gian',
                desc: 'Định dạng dùng để phân tích dấu thời gian trong frontmatter. Để trống để dùng định dạng ISO 8601.',
                helpTooltip: 'Định dạng với Moment',
                momentLinkText: 'định dạng Moment',
                help: 'Định dạng phổ biến:\nYYYY-MM-DD[T]HH:mm:ss → 2025-01-04T14:30:45\nYYYY-MM-DD[T]HH:mm:ssZ → 2025-08-07T16:53:39+02:00\nDD/MM/YYYY HH:mm:ss → 04/01/2025 14:30:45\nMM/DD/YYYY h:mm:ss a → 01/04/2025 2:30:45 PM'
            },
            supportDevelopment: {
                name: 'Hỗ trợ phát triển',
                desc: 'Nếu bạn thích dùng Notebook Navigator, hãy cân nhắc hỗ trợ việc phát triển liên tục.',
                buttonText: '❤️ Tài trợ',
                coffeeButton: '☕️ Mua cho tôi một ly cà phê'
            },
            markdownPointBanner: {
                heading: 'Bạn có làm bài thuyết trình không?',
                atTop: {
                    name: 'Hiện banner MarkdownPoint ở đầu phần cài đặt',
                    desc: 'Tắt để hiện banner bên dưới phần cài đặt.'
                },
                messages: [
                    { headline: 'Viết slide trong Obsidian.', subtext: 'Rồi dàn trang và tạo chuyển động ở MarkdownPoint.' },
                    { headline: 'Bài thuyết trình đẹp, miễn phí.', subtext: 'Không thuê bao, không quảng cáo. Miễn phí thôi.' },
                    { headline: 'Mỗi bài thuyết trình là thư mục trên máy.', subtext: 'Mọi thứ bạn tạo ra đều thuộc về bạn.' },
                    { headline: 'Tạo chuyển động như trong Apple Motion.', subtext: 'Với keyframe, path và morph.' },
                    { headline: 'Dùng mô hình 3D trong slide.', subtext: 'Nhập GLB hoặc glTF, hoặc tạo bằng Meshy.' },
                    { headline: 'Cùng sửa trong Dropbox hoặc OneDrive.', subtext: 'Thời gian thực, kèm con trỏ và bình luận.' },
                    { headline: 'Xem chữ của mọi slide ở một chỗ.', subtext: 'Chọn “View › Outline” và sửa Markdown trực tiếp.' },
                    { headline: 'Bắt dính hoạt động trơn tru.', subtext: 'Căn theo khoảng cách, kích thước và góc.' },
                    { headline: 'Xuất bài thuyết trình thành video 4K.', subtext: 'Kèm chuyển động, âm thanh và nhạc.' },
                    { headline: 'Nhân vật 3D biết đi và chạy.', subtext: 'Agent có sẵn tạo chuyển động cho mọi đối tượng.' },
                    { headline: 'Tô sáng chữ bằng ==dấu bằng==.', subtext: '**Đậm** và *nghiêng* cũng dùng tốt.' },
                    { headline: 'Hỗ trợ đầy đủ biểu đồ và bảng.', subtext: 'Cột, thanh, đường, biểu đồ tròn và nhiều loại khác.' },
                    { headline: 'Chia sẻ bài thuyết trình thành trang web.', subtext: 'Đăng bằng tài khoản miễn phí.' },
                    { headline: 'Ánh sáng 3D nâng cao như trong Blender.', subtext: 'Đèn điểm, định hướng, spot và vùng.' },
                    { headline: 'Theo dõi bài thuyết trình trong Git.', subtext: 'Bài thuyết trình là một tệp MD và một tệp JSON.' },
                    { headline: 'Tập trung vào nội dung, không phân tâm.', subtext: 'Sửa trong Obsidian, sắp xếp trong MarkdownPoint.' },
                    { headline: 'Hỗ trợ chủ đề nâng cao.', subtext: 'Tự tạo chủ đề hoặc duyệt thư viện trực tuyến.' },
                    { headline: 'Vật lý vật rắn tích hợp sẵn.', subtext: 'Làm cảnh 3D của bạn sống động.' },
                    { headline: 'Phép toán hình nâng cao.', subtext: 'Hợp, trừ, giao hoặc loại trừ hình.' },
                    { headline: 'Hỗ trợ code, LaTeX và Mermaid.', subtext: 'Mọi thứ bạn mong đợi ở trình soạn thảo Markdown.' },
                    { headline: 'Miễn phí cho cá nhân và thương mại.', subtext: 'Có bản cho Linux, Mac và Windows.' }
                ]
            },
            checkForNewVersionOnStart: {
                name: 'Kiểm tra phiên bản mới khi khởi động',
                desc: 'Kiểm tra bản phát hành plugin mới khi khởi động và hiện thông báo khi có bản cập nhật. Kiểm tra xảy ra tối đa một lần mỗi ngày.',
                status: 'Có phiên bản mới: {version}'
            },
            startupDebugLogging: {
                name: 'Ghi log gỡ lỗi khi khởi động',
                desc: 'Ghi chẩn đoán khởi động vào một tệp Markdown có dấu thời gian ở thư mục gốc của kho, rồi dừng sau khi khởi động ổn định. Tệp có thể được đồng bộ hóa và có thể bao gồm đường dẫn tệp.'
            },
            whatsNew: {
                name: 'Có gì mới trong Notebook Navigator {version}',
                desc: 'Xem cập nhật và cải tiến gần đây',
                buttonText: 'Xem cập nhật gần đây'
            },
            showReleaseNotes: {
                name: 'Hiển thị "Có gì mới" sau khi cập nhật',
                desc: 'Tắt để hộp thoại "Có gì mới" không tự động mở sau khi cập nhật.'
            },
            masteringVideo: {
                name: 'Làm chủ Notebook Navigator (video)',
                desc: 'Video này bao gồm mọi thứ bạn cần để làm việc hiệu quả với Notebook Navigator, bao gồm phím tắt, tìm kiếm, thẻ và tùy chỉnh nâng cao.'
            },
            cacheStatistics: {
                localCache: 'Cache cục bộ',
                items: 'mục',
                withTags: 'có thẻ',
                withPreviewText: 'có văn bản xem trước',
                withFeatureImage: 'có ảnh nổi bật',
                withMetadata: 'có metadata'
            },
            metadataInfo: {
                successfullyParsed: 'Đã phân tích thành công',
                itemsWithName: 'mục có tên',
                withCreatedDate: 'có ngày tạo',
                withModifiedDate: 'có ngày sửa',
                withIcon: 'có biểu tượng',
                withColor: 'có màu',
                failedToParse: 'Không thể phân tích',
                createdDates: 'ngày tạo',
                modifiedDates: 'ngày sửa',
                checkTimestampFormat: 'Kiểm tra định dạng dấu thời gian.',
                exportFailed: 'Xuất lỗi'
            }
        }
    },
    whatsNew: {
        title: 'Có gì mới trong Notebook Navigator',
        openBannerImage: 'Mở hình ảnh banner phát hành',
        supportMessage: 'Nếu bạn thấy Notebook Navigator hữu ích, hãy cân nhắc hỗ trợ việc phát triển.',
        supportButton: 'Mua cho tôi một ly cà phê',
        thanksButton: 'Cảm ơn!'
    }
};
