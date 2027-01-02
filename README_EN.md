# Fleeting Notes Capture

Capture ideas in dated Markdown sections. Browse, search and edit entries in a timeline, including compatible existing Thino Journal notes.

[简体中文](./README.md) · [Installation](#installation) · [Privacy and permissions](#privacy-and-permissions) · [Report an issue](https://github.com/duany2026/obsidian-fleeting-notes/issues)

Requires Obsidian 1.7.2 or later on desktop or mobile. The interface follows Obsidian and supports English, Simplified Chinese and Traditional Chinese.

## Get started

Run **Open fleeting notes** and check the destination before the first entry. Type an idea and choose Send or press `Ctrl+Enter` on desktop. Use **Quick capture** for a separate input, or set a date and time for a past entry. The paperclip imports a photo, video or file, or selects an existing attachment. If an import was saved but not inserted, select it from the vault rather than importing again.

Choose **More actions** on a card to edit in place, show the entry in its source file or delete it. Use **Open current archive file** to inspect the current destination. Search by text, date or tag, or revisit entries with Random and On this day.

## Connect an existing Journal

1. Back up your notes. Under **Journal storage and format**, choose Change. Select or type a vault-relative path. Blank means the vault root. Detection is read-only.
2. Choose Detect. A single match fills the draft; for multiple matches, choose Use. Check the archive period and filename pattern without `.md`. Open Advanced settings for the date heading, layout and time format. Changes take effect only after saving.
3. Review the destination path before saving. Defaults are `YYYY-MM-DD`, `GGGG-[W]WW` (ISO week year), `YYYY-MM` and `YYYY`. For `2027-01 Journal.md`, keep the suffix in the template. If creation is paused, compare the proposed paths before confirming.

```markdown
## 2027-01-02

- 09:05 Opening idea #writing
- 12:30
    Check the first quotation.
```

Compatibility covers timestamped lists under date headings, not filename-only dates, databases or every private Thino format. Inline, tab and four-space bodies are supported. Multiple archive periods can coexist. Changing folders does not move files. Keep backups separate and avoid simultaneous writers.

## Preferences and recovery

Set the ribbon to Home or Quick capture, choose cards or a compact list, and sort newest or oldest first. Home ranges include all, month, week and today. Filters temporarily search all entries. If a source note changes, copy any unsaved edits and review the note after sync. Undo covers the latest change in this session and can leave an empty new file.

## Annual archive

In monthly mode, open **Annual archive → Manage** to merge a completed year of monthly notes in the same folder. Review the sources and destination before confirming. Originals and a snapshot are kept under `Journal-backup/`. Links to old paths may break. There are no automatic merges or reminders.

New archives contain no hidden markers. For backdated entries, keep the annual note in the configured folder with the four-digit year as the only number in its name and matching dated entries inside. If several files match, choose the destination for that entry.

## Installation

**Community plugins (recommended):** In Obsidian, go to Settings → Community plugins → Browse. Search for **Fleeting Notes Capture**, then install and enable it. To check for updates, return to Community plugins.

For manual installation, download `main.js`, `manifest.json` and `styles.css` from [Releases](https://github.com/duany2026/obsidian-fleeting-notes/releases/latest). Place them directly in `.obsidian/plugins/fleeting-notes-capture/` inside your vault. Restart Obsidian and enable **Fleeting Notes Capture**. Back up notes and settings first. For manual upgrades, disable the plugin, replace only those three files and keep `data.json`.

## Privacy and permissions

**Files outside the vault.** To attach media or documents, the plugin reads files you explicitly select, drop or paste and copies them to the vault attachment location. It does not scan device folders. The import limit is 64 MiB per file. Files can be saved before you send the entry, so cancelling may leave an attachment in the vault.

**Drafts.** Home and quick capture use device-local Obsidian storage when available, otherwise session memory. Inline edit drafts are session-only. They are not synced backups.

**Network.** The plugin does not upload entries, drafts or attachments to a plugin service. Obsidian renders Markdown in the timeline and may request remote resources such as embedded images from the hosts referenced in your notes.

No payment, account, ads or telemetry. Open source under the [MIT license](./LICENSE) by [duany](https://github.com/duany2026).

[Release history](https://github.com/duany2026/obsidian-fleeting-notes/releases)
