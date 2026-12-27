import { Notice, Plugin, TFile } from "obsidian";
import type { WorkspaceLeaf } from "obsidian";
import { DEFAULT_SETTINGS, FleetingNotesSettings } from "./types";
import { NoteManager } from "./note-manager";
import { errorText, initLanguage, tr } from "./i18n";
import { HomepageView, VIEW_TYPE_HOMEPAGE } from "./homepage-view";
import { FleetingSettingTab } from "./settings";

export default class FleetingNotesPlugin extends Plugin {
	settings: FleetingNotesSettings = DEFAULT_SETTINGS;
	noteManager!: NoteManager;
	private _refreshTimer: number | null;
	private _saveTimer: number | null;
	private _saveResolvers: Array<(value?: unknown) => void>;
	private _lastDateStr: string;

  async onload() {
    initLanguage();
    await this.loadSettings();
    this.noteManager = new NoteManager(this.app, this.settings, () => {
      void this.saveSettings();
    });
    this.registerView(
      VIEW_TYPE_HOMEPAGE,
      (leaf) => new HomepageView(leaf, this.noteManager, this.settings, () => this.saveSettings())
    );
    this.addRibbonIcon("zap", tr("plugin.name"), () => { void this.activateHomepage(); });
    this.addCommand({
      id: "fleeting-notes-open-homepage",
      name: tr("cmd.openHomepage"),
      callback: () => { void this.activateHomepage(); }
    });
    this.addCommand({
      id: "fleeting-notes-open-current",
      name: tr("cmd.openCurrent"),
      callback: () => { void this.openCurrentFile(); }
    });
    this.registerEvent(
      this.app.workspace.on("active-leaf-change", (leaf) => {
        if (leaf && leaf.view instanceof HomepageView) {
          void leaf.view.refresh();
        }
      })
    );
    this.registerEvent(
      this.app.vault.on("modify", (file) => {
        if (file instanceof TFile && this.noteManager.consumeSelfWrite(file.path)) return;
        if (this.isRelevantArchiveFile(file)) this.scheduleRefresh(300);
      })
    );
    this.registerEvent(
      this.app.vault.on("create", (file) => {
        if (file instanceof TFile && this.noteManager.consumeSelfWrite(file.path)) return;
        if (this.isRelevantArchiveFile(file, true)) this.scheduleRefresh(200);
      })
    );
    this.registerEvent(
      this.app.vault.on("delete", (file) => {
        if (this.isRelevantArchiveFile(file, true)) this.scheduleRefresh(200);
      })
    );
    this.registerEvent(
      this.app.vault.on("rename", (file, oldPath) => this.handleFileRename(file, oldPath))
    );
    this._lastDateStr = this.noteManager.getTodayStr();
    this.registerInterval(window.setInterval(() => {
      const today = this.noteManager.getTodayStr();
      if (today !== this._lastDateStr) {
        this._lastDateStr = today;
        this.noteManager.invalidateFilePathCache();
        this.scheduleRefresh(0);
      }
    }, 60 * 1000));
    this.addSettingTab(new FleetingSettingTab(this.app, this));
  }
  scheduleRefresh(delay: number) {
    if (this._refreshTimer) {
      window.clearTimeout(this._refreshTimer);
    }
    this._refreshTimer = window.setTimeout(() => {
      this._refreshTimer = null;
      for (const leaf of this.app.workspace.getLeavesOfType(VIEW_TYPE_HOMEPAGE)) {
        if (leaf.view instanceof HomepageView) {
          void leaf.view.refresh();
        }
      }
    }, delay);
  }
  isRelevantArchiveFile(file, invalidateCache = false) {
    if (!(file instanceof TFile)) return false;
    const folder = this.settings.storageFolder;
    if (folder && !file.path.startsWith(folder + "/")) return false;
    const capturedId = this.noteManager.matchArchiveName(file.name);
    if (!capturedId) return false;
    if (invalidateCache) {
      this.noteManager.invalidateFilePathCache();
    }
    const relevant = new Set(this.noteManager.getRecentPeriodIds(new Date(), this.settings.filePeriod));
    relevant.add(this.noteManager.getCurrentPeriodId());
    return relevant.has(capturedId);
  }
  handleFileRename(file, oldPath) {
    const folder = this.settings.storageFolder;
    const affected = (path) => {
      if (!path) return false;
      if (!folder) return true;
      if (path.startsWith(folder + "/")) return true;
      if ((folder + "/").startsWith(path + "/")) return true;
      return false;
    };
    if (!affected(file == null ? void 0 : file.path) && !affected(oldPath)) return;
    this.noteManager.invalidateFilePathCache();
    this.scheduleRefresh(200);
  }
  onunload() {
    if (this._refreshTimer) {
      window.clearTimeout(this._refreshTimer);
      this._refreshTimer = null;
    }
    if (this._saveTimer) {
      window.clearTimeout(this._saveTimer);
      this._saveTimer = null;
      const resolvers = this._saveResolvers || [];
      this._saveResolvers = [];
      void this.saveData(this.settings).catch((e) => console.error("FleetingNotes saveData on unload failed:", e)).finally(() => {
        for (const r of resolvers) r();
      });
    }
  }
  isInvalidFolder(raw: unknown): boolean {
    const parts = String(raw || "").trim().replace(/\\/g, "/").split("/").filter(Boolean);
    if (parts.some((seg) => seg === "..")) return true;
    const cleaned = parts.filter((seg) => seg !== ".").join("/").toLowerCase();
    const cfg = String((this.app && this.app.vault && this.app.vault.configDir) || "")
      .replace(/^\/+|\/+$/g, "").toLowerCase();
    return !!cfg && (cleaned === cfg || cleaned.startsWith(cfg + "/"));
  }
  sanitizeFolder(raw: unknown, notify = true): string {
    if (!raw) return "";
    if (this.isInvalidFolder(raw)) {
      if (notify) {
        const parts = String(raw).replace(/\\/g, "/").split("/");
        const dir = String((this.app && this.app.vault && this.app.vault.configDir) || "");
        new Notice(parts.includes("..") ? tr("notice.folderDotDot") : tr("notice.folderReserved", { dir }));
      }
      return "";
    }
    return String(raw).trim().replace(/\\/g, "/").split("/")
      .filter((seg) => seg !== "" && seg !== ".")
      .join("/");
  }
  async loadSettings() {
    const data = (await this.loadData()) || {};
    this.settings = Object.assign({}, DEFAULT_SETTINGS, data);
    if (this.settings.storageFolder) {
      this.settings.storageFolder = this.isInvalidFolder(this.settings.storageFolder)
        ? ""
        : this.sanitizeFolder(this.settings.storageFolder, false);
    }
    if (!["month", "week", "year"].includes(this.settings.filePeriod)) this.settings.filePeriod = DEFAULT_SETTINGS.filePeriod;
    if (!["month", "week", "today"].includes(this.settings.displayRange)) this.settings.displayRange = DEFAULT_SETTINGS.displayRange;
    if (!Array.isArray(this.settings.acceptedFallbackNames)) {
      this.settings.acceptedFallbackNames = [];
    } else {
      this.settings.acceptedFallbackNames = this.settings.acceptedFallbackNames.filter((n) => typeof n === "string");
    }
  }
  async saveSettings() {
    this.noteManager.updateSettings(this.settings);
    this.scheduleRefresh(0);
    if (this._saveTimer) {
      window.clearTimeout(this._saveTimer);
    }
    this._saveResolvers = this._saveResolvers || [];
    return new Promise((resolve) => {
      this._saveResolvers.push(resolve);
      this._saveTimer = window.setTimeout(() => {
        this._saveTimer = null;
        const resolvers = this._saveResolvers;
        this._saveResolvers = [];
        void (async () => {
          try {
            await this.saveData(this.settings);
          } catch (e) {
            console.error("FleetingNotes saveData failed:", e);
            new Notice(tr("notice.saveSettingsFailed"));
          }
          for (const r of resolvers) r();
        })();
      }, 300);
    });
  }
  async activateHomepage() {
    const leaves = this.app.workspace.getLeavesOfType(VIEW_TYPE_HOMEPAGE);
    let leaf: WorkspaceLeaf;
    if (leaves.length > 0) {
      leaf = leaves[0];
    } else {
      leaf = this.app.workspace.getLeaf(false);
      await leaf.setViewState({ type: VIEW_TYPE_HOMEPAGE, active: true });
    }
    // revealLeaf 需 await：延迟加载的视图在揭示完成后才保证完全初始化。
    await this.app.workspace.revealLeaf(leaf);
    if (leaf.view instanceof HomepageView) {
      await leaf.view.refresh();
    }
  }
  async openCurrentFile() {
    try {
      const file = await this.noteManager.ensureCurrentFile();
      const leaf = this.app.workspace.getLeaf(false);
      await leaf.openFile(file);
      await this.app.workspace.revealLeaf(leaf);
    } catch (e) {
      console.error("FleetingNotes openCurrentFile failed:", e);
      new Notice(tr("notice.openCurrentFailed", { msg: errorText(e) }));
    }
  }
}
