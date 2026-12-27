import { App, Notice, PluginSettingTab, Setting } from "obsidian";
import type FleetingNotesPlugin from "./main";
import type { DisplayRange, FilePeriod } from "./types";
import { tr } from "./i18n";

export class FleetingSettingTab extends PluginSettingTab {
	plugin: FleetingNotesPlugin;

  constructor(app: App, plugin: FleetingNotesPlugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  display() {
    const { containerEl } = this;
    containerEl.empty();
    new Setting(containerEl).setName(tr("settings.heading")).setHeading();
    new Setting(containerEl).setName(tr("settings.folder.name")).setDesc(tr("settings.folder.desc")).addText(
      (text) => {
        let invalidWarned = false;
        text.setPlaceholder(tr("settings.folder.placeholder")).setValue(this.plugin.settings.storageFolder).onChange(async (value) => {
          // 输入过程中不重写输入框文本，否则用户输入 "/" 想建子目录时会立刻被删掉。
          if (this.plugin.isInvalidFolder(value)) {
            if (!invalidWarned) {
              invalidWarned = true;
              const cfgDir = this.app.vault.configDir;
              new Notice(value.replace(/\\/g, "/").split("/").includes("..") ? tr("notice.folderDotDot") : tr("notice.folderReserved", { dir: cfgDir }));
            }
            return;
          }
          invalidWarned = false;
          const sanitized = this.plugin.sanitizeFolder(value, false);
          if (sanitized !== this.plugin.settings.storageFolder) {
            this.plugin.settings.storageFolder = sanitized;
            await this.plugin.saveSettings();
          }
        });
        text.inputEl.addEventListener("blur", () => {
          const raw = text.getValue();
          if (this.plugin.isInvalidFolder(raw)) {
            text.setValue(this.plugin.settings.storageFolder);
            invalidWarned = false;
            return;
          }
          const cleaned = this.plugin.sanitizeFolder(raw, false);
          text.setValue(cleaned);
          if (cleaned !== this.plugin.settings.storageFolder) {
            this.plugin.settings.storageFolder = cleaned;
            void this.plugin.saveSettings();
          }
        });
        return text;
      }
    );
    new Setting(containerEl).setName(tr("settings.period.name")).setDesc(tr("settings.period.desc")).addDropdown(
      (dropdown) => dropdown.addOption("month", tr("settings.period.month")).addOption("week", tr("settings.period.week")).addOption("year", tr("settings.period.year")).setValue(this.plugin.settings.filePeriod).onChange(async (value) => {
        this.plugin.settings.filePeriod = value as FilePeriod;
        await this.plugin.saveSettings();
      })
    );
    new Setting(containerEl).setName(tr("settings.range.name")).setDesc(tr("settings.range.desc")).addDropdown(
      (dropdown) => dropdown.addOption("month", tr("settings.range.month")).addOption("week", tr("settings.range.week")).addOption("today", tr("settings.range.today")).setValue(this.plugin.settings.displayRange).onChange(async (value) => {
        this.plugin.settings.displayRange = value as DisplayRange;
        await this.plugin.saveSettings();
      })
    );
    new Setting(containerEl).setName(tr("settings.help.heading")).setHeading();
    const help = containerEl.createDiv({ cls: "fleeting-help" });
    help.createEl("p", { text: tr("settings.help.p1") });
    help.createEl("p", { text: tr("settings.help.p2") });
    new Setting(containerEl).setName(tr("settings.example.heading")).setHeading();
    const codeBlock = help.createEl("pre", { cls: "fleeting-code-block" });
    codeBlock.createEl("code", {
      text: `## 2026-06-01

- 13:40
	${tr("settings.example.line1")}
	${tr("settings.example.line2")}
- 19:30
	${tr("settings.example.evening")}

## 2026-06-02

- 08:15
	${tr("settings.example.morning")}`
    });
  }
}
