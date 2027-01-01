import { Notice, Plugin, TFile } from "obsidian";
import type { WorkspaceLeaf } from "obsidian";
import { DEFAULT_SETTINGS, FleetingNotesSettings } from "./types";
import { QuickCapture } from "./quick";
import { Journal, target, L } from './journal';
import { errorText, initLanguage, tr } from "./i18n";
import { HomepageView, VIEW_TYPE_HOMEPAGE } from "./homepage-view";
import { FleetingSettingTab } from "./settings";

export default class FleetingNotesPlugin extends Plugin {
	settings: FleetingNotesSettings = DEFAULT_SETTINGS;
	noteManager!: Journal;
  private saves = Promise.resolve();
  private invalidStorage=false;
  async preference(key: "compact" | "ascending" | "quickRibbon", value:boolean) {
    if(this.noteManager.busy) throw Error(tr("notice.saveSettingsFailed"));
    const job = this.saves.then(async()=>{
      await this.saveData({...this.settings,[key]:value});
      this.settings[key]=value;
      this.scheduleRefresh(0);
    });
    this.saves=job.catch(()=>{});
    return job;
  }
  async saveRange(displayRange: FleetingNotesSettings["displayRange"]) {
    if (this.noteManager.busy) throw Error(tr("notice.saveSettingsFailed"));
    const job = this.saves.then(async () => {
      await this.saveData({...this.settings, displayRange});
      this.settings.displayRange = displayRange;
      for (const leaf of this.app.workspace?.getLeavesOfType?.(VIEW_TYPE_HOMEPAGE) || []) {
        if (leaf.view instanceof HomepageView) leaf.view.timeline?.reset();
      }
      this.scheduleRefresh(0);
    });
    this.saves = job.catch(() => {});
    return job;
  }
  async commit(config:FleetingNotesSettings){
    target(config,new Date(),this.app.vault.configDir);
    const m=this.noteManager;
    if(m.busy&&!this.invalidStorage)throw Error('Busy');
    m.busy=true;
    try {await this.saves; config = {...config, displayRange:this.settings.displayRange,compact:this.settings.compact,ascending:this.settings.ascending,quickRibbon:this.settings.quickRibbon}; await this.saveData(config); Object.assign(this.settings,config); this.invalidStorage=false;m.clear();this.scheduleRefresh(0)}finally{m.busy=this.invalidStorage}
  }
	private _refreshTimer: number | null;
	private _saveTimer: number | null;
	private _saveResolvers: Array<(value?: unknown) => void>;
	private _lastDateStr: string;

  async onload() {
    initLanguage();
    await this.loadSettings();
    this.noteManager = new Journal(this.app, this.settings);
    this.noteManager.busy=this.invalidStorage;
    if(this.invalidStorage)new Notice(tr('notice.saveSettingsFailed'));
    this.registerView(
      VIEW_TYPE_HOMEPAGE,
      (leaf) => new HomepageView(leaf, this.noteManager, this.settings, range => this.saveRange(range), (k,v)=>this.preference(k,v))
    );
    const quick = () => new QuickCapture(this.app,this.noteManager).open();
    this.addCommand({id:"fleeting-notes-quick",name:L("快速记录闪念","Quick capture","快速記錄閃念"),callback:quick});
    this.addRibbonIcon("zap", tr("plugin.name"), () => { if(this.settings.quickRibbon) quick(); else void this.activateHomepage(); });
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
    if(file.extension!=='md')return false;
    this.noteManager.clear(file.path);
    return true;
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
    this.noteManager.clear();
    this.scheduleRefresh(200);
  }
  onunload() {
    if (this._refreshTimer) {
      window.clearTimeout(this._refreshTimer);
      this._refreshTimer = null;
    }
    if(this.noteManager)this.noteManager.closed=true;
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
    if(typeof data.seconds !== "boolean") this.settings.seconds=false;
    for(const k of ["ascending","compact","quickRibbon"] as const) this.settings[k]=data[k]===true;
    if(!["inline","spaces","tab"].includes(data.layout)) this.settings.layout="spaces";
    if(!data.layout)this.settings.layout=data.filePeriod?'tab':'spaces';
    if(!Array.isArray(this.settings.history))this.settings.history=[];
    try{target(this.settings,new Date(),this.app.vault.configDir)}catch{this.invalidStorage=true}
    if (!["month", "week", "today", "all"].includes(this.settings.displayRange)) this.settings.displayRange = DEFAULT_SETTINGS.displayRange;
    if (!Array.isArray(this.settings.acceptedFallbackNames)) {
      this.settings.acceptedFallbackNames = [];
    } else {
      this.settings.acceptedFallbackNames = this.settings.acceptedFallbackNames.filter((n) => typeof n === "string");
    }
  }
  async saveSettings() {
    if(this.noteManager.busy)return;
    const next={...this.settings};
    this.saves=this.saves.then(()=>this.saveData(next)).catch(()=>{new Notice(tr('notice.saveSettingsFailed'))});
    return this.saves;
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
      leaf.view.timeline?.focus();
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
