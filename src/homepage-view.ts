import { ItemView, MarkdownView, Notice, TFile, WorkspaceLeaf, setIcon } from "obsidian";
import { NoteManager } from "./note-manager";
import { FleetingNotesSettings, RecentEntry } from "./types";
import { errorText, I18nKey, tr } from "./i18n";

export const VIEW_TYPE_HOMEPAGE = "fleeting-notes-homepage";
export class HomepageView extends ItemView {
	private noteManager: NoteManager;
	private settings: FleetingNotesSettings;
	private resizeObserver: ResizeObserver | null;
	private rendering: boolean;
	private submitLocked: boolean;
	private pendingRefresh: boolean;
	private headerDate: HTMLElement | null;
	private todayBadge: HTMLElement | null;
	private weekBadge: HTMLElement | null;
	private monthBadge: HTMLElement | null;
	private listCount: HTMLElement | null;
	private listEl: HTMLElement | null;
	private _openFileTimer: number | null;
	private _inputErrorTimer: number | null;
	private _autoResize: (() => void) | null;

  constructor(leaf: WorkspaceLeaf, noteManager: NoteManager, settings: FleetingNotesSettings) {
    super(leaf);
    this.resizeObserver = null;
    this.rendering = false;
    this.submitLocked = false;
    this.headerDate = null;
    this.todayBadge = null;
    this.weekBadge = null;
    this.monthBadge = null;
    this.listCount = null;
    this.listEl = null;
    this.noteManager = noteManager;
    this.settings = settings;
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
  async onClose() {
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
    const root = this.containerEl.children[1];
    root.empty();
    root.addClass("fn-homepage");
    this.updateNarrowClass(root);
    const stickyTop = root.createDiv({ cls: "fn-sticky-top" });
    const topbar = stickyTop.createDiv({ cls: "fn-topbar" });
    const dateWrap = topbar.createDiv({ cls: "fn-topbar-date" });
    this.headerDate = dateWrap.createSpan({ cls: "fn-header-date" });
    const badges = topbar.createDiv({ cls: "fn-badges" });
    this.todayBadge = badges.createSpan({ cls: "fn-pill fn-pill-today" });
    this.weekBadge = badges.createSpan({ cls: "fn-pill fn-pill-week" });
    this.monthBadge = badges.createSpan({ cls: "fn-pill fn-pill-month" });
    const composer = stickyTop.createDiv({ cls: "fn-composer" });
    const textArea = composer.createEl("textarea", {
      cls: "fn-input",
      attr: { placeholder: tr("view.placeholder"), rows: "3" }
    });
    const composerFoot = composer.createDiv({ cls: "fn-composer-foot" });
    const submitBtn = composerFoot.createEl("button", { cls: "fn-submit-btn" });
    submitBtn.createSpan({ text: tr("view.submit") });
    const autoResize = () => {
      textArea.setCssProps({ height: "auto" });
      textArea.setCssProps({ height: Math.min(textArea.scrollHeight, 150) + "px" });
    };
    this._autoResize = autoResize;
    submitBtn.addEventListener("click", () => { void this.handleSubmit(textArea); });
    textArea.addEventListener("input", autoResize);
    textArea.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        this.handleSubmit(textArea);
      }
    });
    const listSection = root.createDiv({ cls: "fn-list-section" });
    const listHeader = listSection.createDiv({ cls: "fn-list-header" });
    listHeader.createSpan({ cls: "fn-list-label", text: tr("view.recent") });
    this.listCount = listHeader.createSpan({ cls: "fn-list-count fn-hidden" });
    this.listEl = listSection.createDiv({ cls: "fn-list" });
    return root;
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
      const weekCount = entries.filter((e) => e.date >= weekStartStr).length;
      if (this.weekBadge)
        this.weekBadge.setText(tr("view.badge.week", { n: weekCount }));
      const monthStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
      const monthCount = entries.filter((e) => e.date.startsWith(monthStr)).length;
      if (this.monthBadge)
        this.monthBadge.setText(tr("view.badge.month", { n: monthCount }));
      const activeRange = this.settings.displayRange;
      if (this.todayBadge) this.todayBadge.toggleClass("is-active", activeRange === "today");
      if (this.weekBadge) this.weekBadge.toggleClass("is-active", activeRange === "week");
      if (this.monthBadge) this.monthBadge.toggleClass("is-active", activeRange === "month");
      const filtered = entries.filter((e) => {
        switch (this.settings.displayRange) {
          case "today":
            return e.date === todayStr;
          case "week":
            return e.date >= weekStartStr;
          default:
            return e.date.startsWith(monthStr);
        }
      });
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
        for (const entry of filtered) {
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
          const item = dayBody.createDiv({ cls: "fn-item" });
          const contentCol = item.createDiv({ cls: "fn-item-content-col" });
          contentCol.createDiv({ cls: "fn-item-content", text: entry.content });
          const rightCol = item.createDiv({ cls: "fn-item-right-col" });
          rightCol.createSpan({ cls: "fn-item-time", text: entry.time });
          const goBtn = rightCol.createDiv({ cls: "fn-goto-btn" });
          setIcon(goBtn, "external-link");
          goBtn.setAttribute("aria-label", tr("view.goto"));
          goBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            this.navigateToEntry(entry.filePath, entry.line, entry);
          });
        }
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
      this.rendering = false;
      if (this.pendingRefresh) {
        this.pendingRefresh = false;
        this.refresh();
      }
    }
  }
  async navigateToEntry(filePath: string, line: number, entry?: RecentEntry): Promise<void> {
    const file = this.app.vault.getAbstractFileByPath(filePath);
    if (!(file instanceof TFile)) {
      new Notice(tr("notice.fileMissing"));
      return;
    }
    const resolved = await this.resolveEntryLine(file, line, entry);
    if (resolved < 0) {
      new Notice(tr("notice.locateFailed"));
    }
    const activeView = this.app.workspace.getActiveViewOfType(MarkdownView);
    if (activeView && activeView.file && activeView.file.path === filePath) {
      await this.focusLineWhenReady(activeView, resolved);
      return;
    }
    const leaf = this.app.workspace.getLeaf(false);
    let cleaned = false;
    let focused = false;
    const tryFocus = (view) => {
      if (focused || !view) return;
      void this.focusLineWhenReady(view, resolved).then((ok) => {
        if (ok) focused = true;
      });
    };
    const cleanup = () => {
      if (cleaned) return;
      cleaned = true;
      if (ref) this.app.workspace.offref(ref);
      if (timeout) window.clearTimeout(timeout);
    };
    const ref = this.app.workspace.on("file-open", (opened) => {
      if (opened && opened.path !== filePath)
        return;
      cleanup();
      tryFocus(this.app.workspace.getActiveViewOfType(MarkdownView));
    });
    this.registerEvent(ref);
    const timeout = window.setTimeout(cleanup, 5e3);
    this._openFileTimer = timeout;
    try {
      await leaf.openFile(file);
    } catch (e) {
      cleanup();
      throw e;
    }
    tryFocus(this.app.workspace.getActiveViewOfType(MarkdownView));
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
  async focusLineWhenReady(view, line) {
    for (let tries = 0; tries < 20; tries++) {
      if (view && view.containerEl && !view.containerEl.isConnected) return false;
      const editor = view && view.editor;
      if (editor && line >= 0 && editor.lineCount() > line) {
        editor.setCursor({ line, ch: 0 });
        editor.scrollIntoView(
          { from: { line, ch: 0 }, to: { line: line + 1, ch: 0 } },
          true
        );
        return true;
      }
      if (line < 0) return false;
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
      await this.noteManager.appendEntry(text);
      saved = true;
    } catch (e) {
      textArea.value = textArea.value ? `${text}\n${textArea.value}` : text;
      if (this._autoResize) this._autoResize();
      new Notice(tr("notice.saveFailed", { msg: errorText(e, tr("notice.retry")) }));
    } finally {
      this.submitLocked = false;
    }
    if (saved) {
      try {
        await this.refreshContent();
      } catch (e) {
        console.error("FleetingNotes refresh after submit failed:", e);
      }
    }
  }
}
