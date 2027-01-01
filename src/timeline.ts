import {
  App,
  Component,
  ItemView,
  MarkdownRenderer,
  Modal,
  Notice,
  setIcon,
  FuzzySuggestModal,
  TFile,
} from "obsidian";
import { Journal, L, day, target } from "./journal";
import { RecentEntry as Entry, FleetingNotesSettings } from "./types";
import { errorText } from "./i18n";
function button(parent: HTMLElement, name: string, action: () => unknown, icon?: string) {
  const b = parent.createEl("button", {
    text: icon ? "" : name,
    attr: { type: "button", "aria-label": name, title: name },
  });
  if (icon) setIcon(b, icon);
  b.onclick = () => {
    void action();
  };
  return b;
}
export class Timeline {
  private search: HTMLInputElement;
  private date: HTMLInputElement;
  private tags: HTMLSelectElement;
  private heat: HTMLElement;
  private undo: HTMLButtonElement;
  private review: Entry;
  private anniversary = false;
  private timer: number;
  private renderer: Component;
  private all: HTMLButtonElement;
  private label: HTMLElement;
  private back: HTMLInputElement;
  private last: Entry[] = [];
  private limit = 40;
  private more = false;
  private extra: HTMLElement;
  private input: HTMLTextAreaElement;
  private status: HTMLElement;
  constructor(
    private view: ItemView,
    private journal: Journal,
    private cfg: FleetingNotesSettings,
    private refresh: () => Promise<void>,
    private range: (r: "all") => Promise<void>,
  ) {}
  reset() {
    this.review = null;
    this.anniversary = false;
    this.limit = 40;
    this.search.value = "";
    this.date.value = "";
    this.tags.value = "";
  }
  focus() {
    this.input?.focus();
    this.input?.scrollIntoView({ block: "center" });
  }
  stop() {
    window.clearTimeout(this.timer);
    if (this.renderer) this.view.removeChild(this.renderer);
    this.renderer = null;
  }
  async run(fn: () => Promise<unknown>) {
    try {
      await fn();
      await this.refresh();
      return true;
    } catch (e) {
      new Notice(errorText(e));
      return false;
    }
  }
  mount(root: HTMLElement, foot: HTMLElement, input: HTMLTextAreaElement) {
    this.input = input;
    foot.addClass("fn-tools");
    this.back = foot.createEl("input", {
      type: "date",
      attr: { "aria-label": L("补记日期，留空为今天", "Backdate, blank for today", "補記日期，留空為今天") },
    });
    const attach = (embed: boolean) => {
      const app = this.view.app;
      const pick = new (class extends FuzzySuggestModal<TFile> {
        getItems() {
          return app.vault.getFiles().filter((f) => (embed ? f.extension !== "md" : f.extension === "md"));
        }
        getItemText(f: TFile) {
          return f.path;
        }
        onChooseItem(f: TFile) {
          const link = app.fileManager.generateMarkdownLink(f, target(cfg, new Date(), app.vault.configDir));
          input.setRangeText(
            (embed && !link.startsWith("!") ? "!" : "") + link,
            input.selectionStart,
            input.selectionEnd,
            "end",
          );
          input.dispatchEvent(new Event("input"));
          input.focus();
        }
      })(app);
      const cfg = this.cfg;
      pick.open();
    };
    button(foot, L("插入双链", "Link note", "插入雙鏈"), () => attach(false), "link");
    button(
      foot,
      L("嵌入库内附件", "Embed vault attachment", "嵌入庫內附件"),
      () => attach(true),
      "paperclip",
    );
    const tools = root.createDiv({ cls: "fn-tools fn-filters" });
    this.search = tools.createEl("input", {
      type: "search",
      placeholder: L("搜索全部记录 / #标签", "Search history / #tag", "搜尋全部記錄 / #標籤"),
    });
    this.all = button(tools, L("全部", "All"), () => {
      this.reset();
      void this.showAll();
    });
    this.undo = button(
      tools,
      L("撤销上次更改", "Undo last change", "復原上次變更"),
      () => this.run(() => this.journal.undo()),
      "undo-2",
    );
    this.extra = root.createEl("details", { cls: "fn-explore" });
    this.extra.createEl("summary", {
      text: L("日期、标签与回顾", "Dates, tags & review", "日期、標籤與回顧"),
    });
    const row = this.extra.createDiv({ cls: "fn-tools" });
    this.date = row.createEl("input", {
      type: "date",
      attr: { "aria-label": L("筛选日期", "Filter date", "篩選日期") },
    });
    this.tags = row.createEl("select", { attr: { "aria-label": L("标签", "Tags", "標籤") } });
    const update = () => {
      this.limit = 40;
      this.review = null;
      this.anniversary = false;
      void this.showAll();
    };
    this.date.onchange = this.tags.onchange = update;
    this.search.oninput = () => {
      window.clearTimeout(this.timer);
      this.timer = window.setTimeout(update, 180);
    };
    button(row, L("随机回顾", "Random", "隨機回顧"), () => {
      this.reset();
      this.review = this.last[Math.floor(Math.random() * this.last.length)];
      void this.showAll();
    });
    button(row, L("往年今日", "On this day"), () => {
      this.reset();
      this.anniversary = true;
      void this.showAll();
    });
    this.heat = this.extra.createDiv({ cls: "fn-heat" });
    this.label = root.createDiv({ cls: "fn-result" });
    this.status = foot.parentElement.createDiv({ cls: "fn-result", attr: { role: "status" } });
  }
  private async showAll() {
    if (this.cfg.displayRange === "all") await this.refresh();
    else await this.range("all");
  }
  capture() {
    const now = new Date();
    if (this.back.validity.badInput) throw Error(L("日期无效", "Invalid date", "日期無效"));
    if (this.back.value) {
      const d = new Date(this.back.value + "T12:00:00");
      now.setFullYear(d.getFullYear(), d.getMonth(), d.getDate());
    }
    return now;
  }
  saved(d: Date) {
    this.back.value = "";
    this.status.setText(L("已写入 ", "Saved to ", "已寫入 ") + target(this.cfg, d));
    this.reset();
  }
  filter(entries: Entry[], base: Entry[]) {
    this.last = entries;
    this.undo.disabled = !this.journal.canUndo;
    this.all.setAttribute("aria-pressed", String(this.cfg.displayRange === "all"));
    if (this.renderer) this.view.removeChild(this.renderer);
    this.renderer = this.view.addChild(new Component());
    const tag = this.tags.value,
      available = new Set<string>(),
      counts = new Map<string, number>();
    const tags = (e: Entry) => e.content.match(/(?:^|\s)#[\p{L}\p{N}_/-]+/gu)?.map((s) => s.trim()) || [];
    for (const e of entries) {
      for (const t of tags(e)) available.add(t);
      counts.set(e.date, (counts.get(e.date) || 0) + 1);
    }
    this.tags.empty();
    this.tags.createEl("option", { text: L("所有标签", "Any tag", "所有標籤"), value: "" });
    for (const t of [...available].sort()) this.tags.createEl("option", { text: t, value: t });
    this.tags.value = available.has(tag) ? tag : "";
    this.heat.empty();
    const today = day(new Date());
    for (let i = 83; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = day(d),
        n = counts.get(key) || 0;
      const cell = button(this.heat, key + " · " + n, () => {
        this.reset();
        this.date.value = key;
        void this.showAll();
      });
      cell.setText("");
      cell.dataset.level = String(Math.min(n, 3));
    }
    const q = this.search.value.trim().toLowerCase(),
      r = this.review;
    const out = base.filter(
      (e) =>
        (!q || (e.date + " " + e.time + " " + e.content).toLowerCase().includes(q)) &&
        (!this.date.value || e.date === this.date.value) &&
        (!this.tags.value || tags(e).includes(this.tags.value)) &&
        (!this.anniversary || (e.date < today && e.date.slice(5) === today.slice(5))) &&
        (!r || (e.filePath === r.filePath && e.line === r.line && e.content === r.content)),
    );
    this.label.setText(
      [
        this.anniversary ? L("往年今日", "On this day") : r ? L("随机回顾", "Random", "隨機回顧") : "",
        this.date.value,
        this.tags.value,
      ]
        .filter(Boolean)
        .join(" · "),
    );
    this.more = out.length > this.limit;
    return out;
  }
  page(entries: Entry[]) {
    return entries.slice(0, this.limit);
  }
  footer(el: HTMLElement) {
    if (this.more)
      button(el, L("加载更多", "Load more", "載入更多"), () => {
        this.limit += 40;
        void this.refresh();
      });
  }
  render(col: HTMLElement, e: Entry) {
    const body = col.createDiv({ cls: "fn-item-content markdown-rendered" });
    void MarkdownRenderer.render(this.view.app, e.content, body, e.filePath, this.renderer).catch(() =>
      body.setText(e.content),
    );
    const tools = col.createDiv({ cls: "fn-row-actions" });
    button(tools, L("编辑", "Edit", "編輯"), () => this.dialog(e, false), "pencil");
    button(tools, L("删除", "Delete", "刪除"), () => this.dialog(e, true), "trash-2");
  }
  private dialog(e: Entry, del: boolean) {
    const self = this,
      dialog = new (class extends Modal {
        busy = false;
        done = false;
        draft: HTMLTextAreaElement;
        until = 0;
        close() {
          if (this.busy) return;
          if (!this.done && this.draft && this.draft.value !== e.content && Date.now() > this.until) {
            this.until = Date.now() + 4000;
            new Notice(L("再关闭一次放弃修改", "Close again to discard edits", "再次關閉放棄修改"));
            return;
          }
          super.close();
        }
      })(this.view.app);
    dialog.open();
    dialog.titleEl.setText(
      (del ? L("确认删除？", "Delete entry?", "確認刪除？") : L("编辑", "Edit", "編輯")) +
        " · " +
        e.date +
        " " +
        e.time,
    );
    const el = dialog.contentEl;
    el.createEl("small", { text: e.filePath });
    if (del) el.createEl("pre", { cls: "fn-preview", text: e.content });
    else {
      dialog.draft = el.createEl("textarea", { cls: "fn-draft" });
      dialog.draft.value = e.content;
      dialog.draft.focus();
    }
    const footer = el.createDiv({ cls: "fn-tools" });
    button(footer, L("取消", "Cancel"), () => dialog.close());
    const submit = button(footer, del ? L("删除", "Delete", "刪除") : L("保存", "Save", "儲存"), async () => {
      if (dialog.busy) return;
      dialog.busy = submit.disabled = true;
      try {
        await self.journal.edit(e, del ? null : dialog.draft.value);
        dialog.done = true;
        self.review = null;
        void self.refresh();
      } catch (err) {
        new Notice(errorText(err));
      } finally {
        dialog.busy = submit.disabled = false;
        if (dialog.done) dialog.close();
      }
    });
    submit.addClass(del ? "mod-warning" : "mod-cta");
  }
}
