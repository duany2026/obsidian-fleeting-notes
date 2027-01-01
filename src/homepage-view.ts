import { ItemView, MarkdownView, Notice, TFile, WorkspaceLeaf, setIcon } from "obsidian";
import { NoteManager } from "./note-manager";
import { DisplayRange, FleetingNotesSettings, RecentEntry } from "./types";
import { errorText, I18nKey, tr } from "./i18n";

import {Timeline} from './timeline';
import {Journal} from './journal';
export const VIEW_TYPE_HOMEPAGE = "fleeting-notes-homepage";
export class HomepageView extends ItemView {
	private noteManager: NoteManager;
	private settings: FleetingNotesSettings;
	private onSaveSettings: (() => Promise<unknown>) | null;
	private resizeObserver: ResizeObserver | null;
	private rendering: boolean;
	private submitLocked: boolean;
	private pendingRefresh: boolean;
	private _animateNextTop: boolean;
	private _focusSeq: number;
	private headerDate: HTMLElement | null;
	private todayBadge: HTMLElement | null;
	private weekBadge: HTMLElement | null;
	private monthBadge: HTMLElement | null;
	private listCount: HTMLElement | null;
	private listEl: HTMLElement | null;
	private _openFileTimer: number | null;
	private _inputErrorTimer: number | null;
	private _autoResize: (() => void) | null;

  constructor(leaf: WorkspaceLeaf, noteManager: NoteManager, settings: FleetingNotesSettings, onSaveSettings?: () => Promise<unknown>) {
    super(leaf);
    this.resizeObserver = null;
    this.rendering = false;
    this.submitLocked = false;
    this.pendingRefresh = false;
    this._animateNextTop = false;
    this._focusSeq = 0;
    this.headerDate = null;
    this.todayBadge = null;
    this.weekBadge = null;
    this.monthBadge = null;
    this.listCount = null;
    this.listEl = null;
    this._openFileTimer = null;
    this._inputErrorTimer = null;
    this._autoResize = null;
    this.noteManager = noteManager;
    this.settings = settings;
    this.onSaveSettings = onSaveSettings || null;
  }
  getViewType() {
    return VIEW_TYPE_HOMEPAGE;
  }
  getDisplayText() {
    return tr("plugin.name");
  }
  getIcon() {
    return "zap";
  }
  async onOpen() {
    this.buildSkeleton();
    this.setupResizeObserver();
    await this.refreshContent();
  }
  timeline?:Timeline;
  async onClose() {
    this.timeline?.stop();this.timeline=undefined;
    this._focusSeq++;
    if (this._openFileTimer) {
      window.clearTimeout(this._openFileTimer);
      this._openFileTimer = null;
    }
    if (this._inputErrorTimer) {
      window.clearTimeout(this._inputErrorTimer);
      this._inputErrorTimer = null;
    }
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
      this.resizeObserver = null;
    }
  }
  async refresh() {
    await this.refreshContent();
  }
  setupResizeObserver() {
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
      this.resizeObserver = null;
    }
    const root = this.containerEl.children[1];
    const win = root.ownerDocument.defaultView || window;
    if (win.ResizeObserver) {
      this.resizeObserver = new win.ResizeObserver(() => this.updateNarrowClass(root));
      this.resizeObserver.observe(root);
    }
    this.updateNarrowClass(root);
  }
  updateNarrowClass(root) {
    const width = root.clientWidth;
    if (width > 0 && width < 400) {
      root.addClass("fn-narrow");
    } else {
      root.removeClass("fn-narrow");
    }
  }
  buildSkeleton() {
    const root = this.containerEl.children[1] as HTMLElement;
    root.empty();
    root.addClass("fn-homepage");
    this.updateNarrowClass(root);
    // 只把紧凑顶栏（日期 + 范围胶囊）吸顶；输入卡随页面自然滚动，避免多行输入时占掉大半屏。
    const stickyTop = root.createDiv({ cls: "fn-sticky-top" });
    const topbar = stickyTop.createDiv({ cls: "fn-topbar" });
    const dateWrap = topbar.createDiv({ cls: "fn-topbar-date" });
    this.headerDate = dateWrap.createSpan({ cls: "fn-header-date" });
    const badges = topbar.createDiv({ cls: "fn-badges", attr: { role: "group", "aria-label": tr("settings.range.name") } });
    this.todayBadge = this.createRangePill(badges, "today", tr("view.badge.today", { n: 0 }));
    this.weekBadge = this.createRangePill(badges, "week", tr("view.badge.week", { n: 0 }));
    this.monthBadge = this.createRangePill(badges, "month", tr("view.badge.month", { n: 0 }));

    const composer = root.createDiv({ cls: "fn-composer" });
    const textArea = composer.createEl("textarea", {
      cls: "fn-input",
      attr: { placeholder: tr("view.placeholder"), rows: "2" }
    });
    const composerFoot = composer.createDiv({ cls: "fn-composer-foot" });
    if(this.noteManager instanceof Journal){
      this.timeline=new Timeline(this,this.noteManager,this.settings,()=>this.refreshContent(),r=>this.setDisplayRange(r));
      this.timeline.mount(root,composerFoot,textArea);
    }
    const submitBtn = composerFoot.createEl("button", { cls: "fn-submit-btn", attr: { type: "button" } });
    submitBtn.createSpan({ text: tr("view.submit") });
    const autoResize = () => {
      textArea.style.removeProperty("height");
      const h = textArea.scrollHeight;
      textArea.toggleClass("fn-input-scrollable", h > 150);
      textArea.setCssProps({ height: Math.min(h, 150) + "px" });
    };
    this._autoResize = autoResize;
    submitBtn.addEventListener("click", () => { void this.handleSubmit(textArea); });
    textArea.addEventListener("input", autoResize);
    textArea.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        void this.handleSubmit(textArea);
      }
    });
    autoResize();
    const listSection = root.createDiv({ cls: "fn-list-section" });
    const listHeader = listSection.createDiv({ cls: "fn-list-header" });
    listHeader.createSpan({ cls: "fn-list-label", text: tr("view.recent") });
    this.listCount = listHeader.createSpan({ cls: "fn-list-count fn-hidden" });
    this.listEl = listSection.createDiv({ cls: "fn-list" });
    return root;
  }
  createRangePill(container: HTMLElement, range: DisplayRange, label: string): HTMLElement {
    const cls = range === "today" ? "fn-pill fn-pill-today" : range === "week" ? "fn-pill fn-pill-week" : "fn-pill fn-pill-month";
    const btn = container.createEl("button", { cls, text: label, attr: { type: "button", "aria-pressed": "false" } });
    btn.addEventListener("click", () => { void this.setDisplayRange(range); });
    return btn;
  }
  async setDisplayRange(range: DisplayRange): Promise<void> {
    if(range!=='all')this.timeline?.reset();
    if (this.settings.displayRange === range) return this.refreshContent();
    this.settings.displayRange = range;
    if (this.todayBadge) this.todayBadge.setAttribute("aria-pressed", String(range === "today"));
    if (this.weekBadge) this.weekBadge.setAttribute("aria-pressed", String(range === "week"));
    if (this.monthBadge) this.monthBadge.setAttribute("aria-pressed", String(range === "month"));
    // 先即时刷新列表，设置保存走后台防抖落盘，避免点击后等 300ms 才看到变化。
    await this.refreshContent();
    if (this.onSaveSettings) {
      void Promise.resolve(this.onSaveSettings()).catch((e) => {
        console.error("FleetingNotes save displayRange failed:", e);
      });
    }
  }
  async refreshContent() {
    if (this.rendering) {
      this.pendingRefresh = true;
      return;
    }
    this.rendering = true;
    try {
      const entries = await this.noteManager.getRecentEntries();
      const now = new Date();
      const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
      if (this.headerDate) {
        this.headerDate.setText(tr("view.headerDate", {
          month: tr(`month.${now.getMonth() + 1}` as I18nKey),
          day: now.getDate(),
          weekday: tr(`weekday.${now.getDay()}` as I18nKey)
        }));
      }
      const todayCount = entries.filter((e) => e.date === todayStr).length;
      if (this.todayBadge)
        this.todayBadge.setText(tr("view.badge.today", { n: todayCount }));
      const weekStart = new Date(now);
      const daysFromMonday = now.getDay() === 0 ? 6 : now.getDay() - 1;
      weekStart.setDate(now.getDate() - daysFromMonday);
      const weekStartStr = `${weekStart.getFullYear()}-${String(weekStart.getMonth() + 1).padStart(2, "0")}-${String(weekStart.getDate()).padStart(2, "0")}`;
      const sunday = new Date(weekStart);sunday.setDate(sunday.getDate()+6);
      const weekEndStr=this.noteManager instanceof Journal?this.noteManager.getTodayStr(sunday):todayStr;
      const weekCount = entries.filter((e) => e.date >= weekStartStr && e.date<=weekEndStr).length;
      if (this.weekBadge)
        this.weekBadge.setText(tr("view.badge.week", { n: weekCount }));
      const monthStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
      const monthCount = entries.filter((e) => e.date.startsWith(monthStr)).length;
      if (this.monthBadge)
        this.monthBadge.setText(tr("view.badge.month", { n: monthCount }));
      const activeRange = this.settings.displayRange;
      if (this.todayBadge) {
        this.todayBadge.toggleClass("is-active", activeRange === "today");
        this.todayBadge.setAttribute("aria-pressed", String(activeRange === "today"));
      }
      if (this.weekBadge) {
        this.weekBadge.toggleClass("is-active", activeRange === "week");
        this.weekBadge.setAttribute("aria-pressed", String(activeRange === "week"));
      }
      if (this.monthBadge) {
        this.monthBadge.toggleClass("is-active", activeRange === "month");
        this.monthBadge.setAttribute("aria-pressed", String(activeRange === "month"));
      }
      const base = entries.filter(e=>activeRange==='all'||(activeRange==='today'?e.date===todayStr:activeRange==='week'?e.date>=weekStartStr&&e.date<=weekEndStr:e.date.startsWith(monthStr)));
      const filtered=this.timeline?this.timeline.filter(entries,base):base;
      if (this.listCount) {
        this.listCount.setText(`${filtered.length}`);
        this.listCount.toggleClass("fn-hidden", filtered.length === 0);
      }
      if (!this.listEl) {
        this.rendering = false;
        return;
      }
      this.listEl.empty();
      if (filtered.length === 0) {
        const empty = this.listEl.createDiv({ cls: "fn-empty" });
        const emptyIcon = empty.createDiv({ cls: "fn-empty-icon" });
        setIcon(emptyIcon, "sparkles");
        if (entries.length === 0) {
          empty.createDiv({ cls: "fn-empty-text", text: tr("view.empty.title") });
          empty.createDiv({ cls: "fn-empty-sub", text: tr("view.empty.sub") });
        } else {
          empty.createDiv({ cls: "fn-empty-text", text: tr("view.emptyRange.title") });
          empty.createDiv({ cls: "fn-empty-sub", text: tr("view.emptyRange.sub") });
        }
      } else {
        let lastDate = "";
        let dayBody: HTMLElement | null = null;
        let animateFirst = this._animateNextTop;
        for (const entry of this.timeline?.page(filtered)??filtered) {
          if (entry.date !== lastDate) {
            const day = this.listEl.createDiv({ cls: "fn-day" });
            const dayHead = day.createDiv({ cls: "fn-day-head" });
            const chip = dayHead.createSpan({ cls: "fn-day-chip" });
            const yesterday = new Date(now);
            yesterday.setDate(yesterday.getDate() - 1);
            const yesterdayStr = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, "0")}-${String(yesterday.getDate()).padStart(2, "0")}`;
            if (entry.date === todayStr) {
              day.addClass("fn-day-current");
              chip.createSpan({ cls: "fn-day-rel", text: tr("view.today") });
              chip.createSpan({ cls: "fn-day-date", text: entry.date });
            } else if (entry.date === yesterdayStr) {
              chip.createSpan({ cls: "fn-day-rel", text: tr("view.yesterday") });
              chip.createSpan({ cls: "fn-day-date", text: entry.date });
            } else {
              chip.createSpan({ text: entry.date });
            }
            dayHead.createDiv({ cls: "fn-day-line" });
            dayBody = day.createDiv({ cls: "fn-day-list" });
            lastDate = entry.date;
          }
          if (!dayBody) continue;
          const item = dayBody.createDiv({ cls: animateFirst ? "fn-item fn-item-enter" : "fn-item" });
          animateFirst = false;
          const contentCol = item.createDiv({ cls: "fn-item-content-col" });
          if(this.timeline)this.timeline.render(contentCol,entry);
          else contentCol.createDiv({ cls: "fn-item-content", text: entry.content });
          const rightCol = item.createDiv({ cls: "fn-item-right-col" });
          rightCol.createSpan({ cls: "fn-item-time", text: entry.time });
          const goBtn = rightCol.createEl("button", { cls: "fn-goto-btn", attr: { type: "button" } });
          setIcon(goBtn, "external-link");
          goBtn.setAttribute("aria-label", tr("view.goto"));
          goBtn.setAttribute("title", tr("view.goto"));
          goBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            void this.navigateToEntry(entry.filePath, entry.line, entry);
          });
        }
        this.timeline?.footer(this.listEl);
      }
    } catch (e) {
      console.error("FleetingNotes refreshContent failed:", e);
      if (this.listEl) {
        this.listEl.empty();
        const errDiv = this.listEl.createDiv({ cls: "fn-empty" });
        errDiv.createDiv({ cls: "fn-empty-text", text: tr("view.loadFailed") });
        errDiv.createDiv({ cls: "fn-empty-sub", text: errorText(e, tr("view.reopen")) });
      }
    } finally {
      this._animateNextTop = false;
      this.rendering = false;
      if (this.pendingRefresh) {
        this.pendingRefresh = false;
        void this.refresh();
      }
    }
  }
  async navigateToEntry(filePath: string, line: number, entry?: RecentEntry): Promise<void> {
    const gen = ++this._focusSeq;
    const file = this.app.vault.getAbstractFileByPath(filePath);
    if (!(file instanceof TFile)) {
      new Notice(tr("notice.fileMissing"));
      return;
    }
    try {
      const resolved = await this.resolveEntryLine(file, line, entry);
      if (gen !== this._focusSeq) return;
      if (resolved < 0) {
        new Notice(tr("notice.locateFailed"));
      }
      // 优先复用已经打开该文件的页签，避免重复打开同一归档文件。
      const markdownLeaves: WorkspaceLeaf[] = this.app.workspace.getLeavesOfType("markdown");
      let leaf = markdownLeaves.find((l) => l.view instanceof MarkdownView && l.view.file?.path === filePath);
      if (!leaf) {
        leaf = this.app.workspace.getLeaf(false);
        await leaf.openFile(file);
      }
      await this.app.workspace.revealLeaf(leaf);
      if (gen !== this._focusSeq || resolved < 0) return;
      const view = leaf.view;
      if (view instanceof MarkdownView) {
        await this.focusLineWhenReady(view, resolved, filePath, gen);
      }
    } catch (e) {
      console.error("FleetingNotes navigateToEntry failed:", e);
      new Notice(tr("notice.openCurrentFailed", { msg: errorText(e) }));
    }
  }
  async resolveEntryLine(file: TFile, line: number, entry?: RecentEntry): Promise<number> {
    const entries: RecentEntry[] = [];
    await this.noteManager.parseEntriesFromFile(file, entries);
    if (!entry) return entries.some(item => item.line === line) ? line : -1;
    const match = entries.find(item =>
      item.date === entry.date && item.time === entry.time &&
      item.content === entry.content && item.occurrence === (entry.occurrence ?? 1));
    return match ? match.line : -1;
  }
  async focusLineWhenReady(view: MarkdownView, line: number, filePath?: string, gen?: number): Promise<boolean> {
    let switchedMode = false;
    for (let tries = 0; tries < 20; tries++) {
      if (gen !== undefined && gen !== this._focusSeq) return false;
      if (view && view.containerEl && !view.containerEl.isConnected) return false;
      if (filePath && view.file && view.file.path !== filePath) return false;
      if (line < 0) return false;
      const editor = view && view.editor;
      if (editor && (!filePath || (view.file && view.file.path === filePath)) && editor.lineCount() > line) {
        // 阅读模式下隐藏源码编辑器的光标/滚动，用户看不到定位效果，切到编辑视图再定位。
        if (!switchedMode && typeof view.getMode === "function" && view.getMode() === "preview" && view.leaf) {
          switchedMode = true;
          try {
            const vs = view.leaf.getViewState();
            await view.leaf.setViewState({
              ...vs,
              state: Object.assign({}, vs.state || {}, { mode: "source" })
            });
          } catch (e) {
            console.error("FleetingNotes switch mode failed:", e);
          }
          await new Promise((resolve) => window.setTimeout(resolve, 100));
          continue;
        }
        editor.setCursor({ line, ch: 0 });
        editor.scrollIntoView(
          { from: { line, ch: 0 }, to: { line: line + 1, ch: 0 } },
          true
        );
        return true;
      }
      await new Promise((resolve) => window.setTimeout(resolve, 100));
    }
    return false;
  }
  async handleSubmit(textArea: HTMLTextAreaElement): Promise<void> {
    if (this.submitLocked) return;
    const text = textArea.value.trim();
    if (!text) {
      textArea.addClass("fn-input-error");
      if (this._inputErrorTimer) window.clearTimeout(this._inputErrorTimer);
      this._inputErrorTimer = window.setTimeout(() => {
        this._inputErrorTimer = null;
        textArea.removeClass("fn-input-error");
      }, 1500);
      return;
    }
    this.submitLocked = true;
    textArea.value = "";
    if (this._autoResize) this._autoResize();
    let saved = false;
    try {
      if(this.timeline&&this.noteManager instanceof Journal){const date=this.timeline.capture();await this.noteManager.appendEntry(text,date);saved=true;this.timeline?.saved(date)}else{await this.noteManager.appendEntry(text);saved=true}
    } catch (e) {
      textArea.value = textArea.value ? `${text}\n${textArea.value}` : text;
      if (this._autoResize) this._autoResize();
      new Notice(tr("notice.saveFailed", { msg: errorText(e, tr("notice.retry")) }));
    } finally {
      this.submitLocked = false;
    }
    if (saved) {
      try {
        this._animateNextTop = true;
        await this.refreshContent();
      } catch (e) {
        console.error("FleetingNotes refresh after submit failed:", e);
      }
    }
  }
}
