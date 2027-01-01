import {
  App,
  Component,
  ItemView,
  MarkdownRenderer, Menu,
  Modal,
  Notice,
  setIcon,
  FuzzySuggestModal,
  TFile,
} from "obsidian";
import { DraftSlot } from "./quick";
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
const pendingEdits = new WeakMap<App,Map<string,string>>();
export class Timeline {
  private editor?:HTMLTextAreaElement;
  private stash?:()=>void;
  get editing(){return !!this.editor;}
  private finishFirst(){
    if(!this.editor)return false;
    this.editor.focus();
    new Notice(L("请先保存或取消正在编辑的闪念","Save or cancel your current edit first","請先儲存或取消編輯"));
    return true;
  }
  private search: HTMLInputElement;
  private date: HTMLInputElement;
  private tags: HTMLSelectElement;
  importing=false;
  private time:HTMLInputElement;
  private slot:DraftSlot;
  private source="";
  private sync:()=>void;
  private saving=false;
  lock(value:boolean){
    this.saving=value;
    this.input.parentElement.inert=value;
    if(!value && !this.input.isConnected) this.slot.release();
  }
  validateSource(date:Date){
    if(this.source && (this.input.value.includes("[[") || this.input.value.includes("]("))){
      const next=target(this.cfg,date,this.view.app.vault.configDir);
      if(next.split("/").slice(0,-1).join("/")!==this.source.split("/").slice(0,-1).join("/"))
        throw Error(L("归档目录变化，请移除原链接再重新插入","Archive folder changed. Remove and reinsert links.","歸檔目錄變更，請移除原連結再重新插入"));
    }
  }
  private ascending = false;
  private compact = false;
  private undo: HTMLButtonElement;
  private review: Entry;
  private anniversary = false;
  private timer: number;
  private renderer: Component;
  private all: HTMLButtonElement;
  private backToggle: HTMLButtonElement;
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
    private range: (r: FleetingNotesSettings["displayRange"]) => Promise<void>,
    private pref?:(key:"ascending"|"compact",value:boolean)=>Promise<void>,
  ) {}
  filtering() {
    return !!(this.search.value.trim() || this.date.value || this.tags.value || this.anniversary || this.review);
  }
  reset() {
    window.clearTimeout(this.timer);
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
    this.stash?.();
    if(!this.saving)this.slot.release();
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
  mount(root: HTMLElement, foot: HTMLElement, input: HTMLTextAreaElement, badges: HTMLElement) {
    this.input = input;
    foot.addClass("fn-tools");
    const writing = foot.parentElement.createDiv({ cls: "fn-date-field fn-backdate", attr:{role:"group","aria-label":L("补记","Backdate","補記")} });
    foot.before(writing);
    writing.hidden = true;
    writing.createSpan({text:L("补记至", "Backdate", "補記至")});
    this.back = writing.createEl("input", {
      type: "date",
      attr: { "aria-label": L("补记日期，留空为今天", "Backdate, blank for today", "補記日期，留空為今天") },
    });
    this.time=writing.createEl("input",{type:"time",attr:{"aria-label":L("补记时间，留空为当前时间","Time, blank for now","補記時間，留空為目前時間")}});
    const app = this.view.app;
    this.slot=new DraftSlot(app,"home");
    const draft=this.slot.read();
    if(draft){
      input.value=draft.text; this.back.value=draft.date||"";this.time.value=draft.time||"";
      this.source=draft.source||"";writing.hidden=!(this.time.value||this.back.value);
    }
    const persist=()=>{
      if(!input.value.includes("[[")&&!input.value.includes("]("))this.source="";
      this.slot.write(input.value?{text:input.value,date:this.back.value,time:this.time.value,source:this.source}:null);
      this.status?.setText("");
    };
    for(const el of [input,this.back,this.time])el.addEventListener("input",persist);
    const insertFile = (file: TFile, source: string, embed: boolean) => {
      if(!input.isConnected || this.saving || source!==this.journal.destination(this.capture()))throw Error(L("录入目标已变化","Destination changed","錄入目標已變更"));
      this.validateSource(this.capture());
      this.source=source;
      const link = app.fileManager.generateMarkdownLink(file, source);
      const supported = /^(png|jpe?g|gif|webp|avif|bmp|svg|pdf|mp3|m4a|ogg|wav|flac|webm|mp4|mov|mkv)$/i.test(file.extension);
      input.setRangeText((embed && supported && !link.startsWith("!") ? "!" : "") + link,
        input.selectionStart, input.selectionEnd, "end");
      input.dispatchEvent(new Event("input"));
      input.focus();
    };
    const attach = (embed: boolean) => {
      const app = this.view.app;
      let source: string;
      try { source = this.journal.destination(this.capture()); }
      catch (e) { new Notice(errorText(e)); return; }
      try {
        const items = app.vault.getFiles().filter(f => (f.extension.toLowerCase() !== "md") === embed);
        if (!items.length) {
          new Notice(embed ? L("库中还没有附件，请从设备添加", "No attachments. Import from device.", "庫中還沒有附件，請從裝置加入") : L("没有可链接的笔记", "No notes found", "沒有可連結的筆記"));
          return;
        }
        const pick = new (class extends FuzzySuggestModal<TFile> {
          getItems() { return items; }
          getItemText(f: TFile) { return f.path; }
          onChooseItem(f: TFile) {
            try { insertFile(f, source, embed); } catch (e) { new Notice(errorText(e)); }
          }
        })(app);
        pick.open();
      } catch (e) { new Notice(errorText(e)); }
    };
    button(foot, L("插入标签", "Add tag", "插入標籤"), () => {
      const prefix = input.selectionStart && !/\s/.test(input.value[input.selectionStart-1]) ? " #" : "#";
      input.setRangeText(prefix, input.selectionStart, input.selectionStart, "end");
      input.dispatchEvent(new Event("input")); input.focus();
    }, "hash");
    button(foot, L("插入双链", "Link note", "插入雙鏈"), () => attach(false), "link");
    const chooseLocal = (media: boolean, supplied?:File[]) => {
      try {
        const source = this.journal.destination(this.capture());
        this.validateSource(this.capture());
        const picker = input.ownerDocument.createElement("input");
        picker.type = "file"; picker.multiple=true;
        if (media) picker.accept = "image/*,video/*";
        picker.hidden = true;
        foot.parentElement.appendChild(picker);
        picker.oncancel = () => picker.remove();
        const run = async () => {
          const files=supplied || Array.from(picker.files || []);
          picker.remove();
          if(!files.length || clip.disabled || this.saving)return;
          const original=input.value;
          this.importing=clip.disabled=true;
          input.readOnly=true;
          const submit=foot.querySelector<HTMLButtonElement>(".fn-submit-btn");
          if(submit)submit.disabled=true;
          let count=0;
          try {for(const file of files){
          const draft = input.value;
          const check = () => {
            if (!input.isConnected || draft !== input.value || this.journal.busy || this.journal.closed || source !== target(this.cfg, this.capture(), app.vault.configDir))
              throw Error(L("页面或记录已变化，请重试", "Draft changed. Try again.", "頁面或記錄已變更，請重試"));
          };
          let saved: TFile | undefined;

          try {
            check();
            if(file.size>64*1024*1024)throw Error(L("单个附件不能超过 64 MiB：","64 MiB per attachment: ","單一附件不可超過 64 MiB：")+file.name);
            if (!file.size) throw Error(L("文件为空", "Empty file", "檔案為空"));
            const name = file.name.replace(/[\\/:*?"<>|#^\[\]\x00-\x1f]/g, "_").replace(/^\.+/, "_").trim();
            if (!name) throw Error(L("文件名无效", "Invalid filename", "檔名無效"));
            const data = await file.arrayBuffer();
            check();
            const path = await app.fileManager.getAvailablePathForAttachment(name, source);
            check();
            if (path === source || path.split("/").some(part => !part || part.startsWith(".") || part === app.vault.configDir) || app.vault.getAbstractFileByPath(path))
              throw Error(L("附件路径不可用，请检查附件目录", "Check attachment location", "請檢查附件目錄"));
            saved = await app.vault.createBinary(path, data);
            check();
            insertFile(saved, source, true);
            count++;
          } catch (e) {
            new Notice(saved ? L("附件已保存但未插入，请从库内选择：", "File saved. Select it in the vault: ", "附件已儲存但未插入，請從庫內選擇：") + saved.path : errorText(e));
            break;
          }
          }}finally{
            this.importing=clip.disabled=input.readOnly=false;
            if(submit)submit.disabled=false;
            if(count && input.value!==original)new Notice(L("已存入库，点击记录保存闪念：","Imported. Submit to save: ","已存入庫，點擊記錄儲存閃念：")+count+"/"+files.length);
          }
        };
        picker.onchange=run;
        if(supplied)void run();else picker.click();
      } catch (e) { new Notice(errorText(e)); }
    };
    const clip = button(foot, L("添加附件", "Add attachment", "加入附件"), () => {
      try {
        const menu = new Menu();
        menu.addItem(x => x.setTitle(L("照片或视频", "Photo or video", "照片或影片")).setIcon("image").onClick(() => chooseLocal(true)));
        menu.addItem(x => x.setTitle(L("从设备选择文件", "Choose file from device", "從裝置選擇檔案")).setIcon("file-plus").onClick(() => chooseLocal(false)));
        menu.addItem(x => x.setTitle(L("选择库内附件", "Existing vault attachment", "選擇庫內附件")).setIcon("folder-open").onClick(() => attach(true)));
        this.showMenu(menu, clip);
      } catch (e) { new Notice(errorText(e)); }
    }, "paperclip");
    input.addEventListener("paste",e=>{
      const files=Array.from(e.clipboardData?.files||[]);
      if(files.length){e.preventDefault();chooseLocal(false,files);}
    });
    input.addEventListener("dragover",e=>{if(e.dataTransfer?.types.includes("Files"))e.preventDefault();});
    input.addEventListener("drop",e=>{
      const files=Array.from(e.dataTransfer?.files||[]);
      if(files.length){e.preventDefault();e.stopPropagation();chooseLocal(false,files);}
    });
    clip.setAttribute("aria-haspopup", "menu");
    this.backToggle = button(foot,L("补记日期", "Backdate", "補記日期"),()=>{
      writing.hidden = !writing.hidden;
      if (writing.hidden) {this.time.value=this.back.value="";persist();}
      else this.back.focus();
      this.backToggle.setAttribute("aria-expanded",String(!writing.hidden));
    },"calendar-days");
    this.backToggle.setAttribute("aria-expanded",String(!writing.hidden));
    button(writing,L("取消补记","Cancel backdate","取消補記"),()=>this.backToggle.click(),"x");
    const tools = root.createDiv({ cls: "fn-tools fn-filters" });
    root.prepend(tools);
    button(tools,L("写闪念","Write","寫閃念"),()=>this.focus(),"lightbulb");
    const searchBox=tools.createDiv({cls:"fn-searchbox"});
    setIcon(searchBox.createSpan(),"search");
    this.search = searchBox.createEl("input", {
      type: "search",
      placeholder: L("搜索闪念或标签", "Search history / #tag", "搜尋閃念或標籤"),
    });
    this.all = button(badges, L("全部闪念", "All notes", "全部閃念"), () => {
      const menu = new Menu();
      for (const key of ["all","today","week","month"] as const) {
        menu.addItem(item=>item.setTitle(this.rangeName(key)).setChecked(!this.filtering() && this.cfg.displayRange===key).onClick(()=>{void this.range(key)}));
      }
      this.showMenu(menu,this.all);
    });
    this.all.setAttribute("aria-haspopup","menu");
    this.all.addClass("fn-range");
    const top=badges.parentElement;
    const change=async(k:"compact"|"ascending",v:boolean)=>{
      try {
        if(this.pref)await this.pref(k,v);else this.cfg[k]=v;
        this.sync();if(k==="ascending"){this.limit=40;if(!this.pref)void this.refresh();}
      }catch(e){new Notice(errorText(e));}
    };
    const sort=button(top,L("切换时间顺序","Reverse order","切換時間順序"),()=>change("ascending",!this.ascending),"arrow-down-wide-narrow");
    const modes=top.createDiv({cls:"fn-modes"});
    const mode=(compact:boolean,name:string,icon:string)=>button(modes,name,()=>change("compact",compact),icon);
    const cards=mode(false,L("卡片","Cards"),"layout-list"), list=mode(true,L("紧凑列表","Compact list","緊湊列表"),"list");
    this.sync=()=>{
      this.ascending=!!this.cfg.ascending;this.compact=!!this.cfg.compact;
      root.parentElement?.toggleClass("fn-compact",this.compact);
      cards.setAttribute("aria-pressed",String(!this.compact));list.setAttribute("aria-pressed",String(this.compact));
      sort.setAttribute("aria-pressed",String(this.ascending));setIcon(sort,this.ascending?"arrow-up-narrow-wide":"arrow-down-wide-narrow");
    };
    this.sync();
    button(top,L("刷新","Refresh","重新整理"),()=>{this.journal.clear();void this.refresh()},"refresh-cw");
    this.search.setAttribute("aria-label", this.search.placeholder);
    this.undo = button(
      foot,
      L("撤销上次更改", "Undo last change", "復原上次變更"),
      () => this.run(() => this.journal.undo()),
      "undo-2",
    );
    this.extra = root.createDiv({cls:"fn-explore"});
    this.extra.hidden=true;
    const toggle=button(tools,L("筛选与回顾","Filters and review","篩選與回顧"),()=>{
      this.extra.hidden=!this.extra.hidden;
      toggle.setAttribute("aria-expanded",String(!this.extra.hidden));
    },"sliders-horizontal");
    toggle.setAttribute("aria-expanded","false");
    const row = this.extra.createDiv({ cls: "fn-tools" });
    const looking = row.createEl("label", {cls:"fn-date-field"});
    looking.createSpan({text:L("查看", "View", "查看")});
    this.date = looking.createEl("input", {
      type: "date",
      attr: { "aria-label": L("筛选日期", "Filter date", "篩選日期") },
    });
    const tagField=row.createEl("label",{cls:"fn-date-field"});
    tagField.createSpan({text:L("标签", "Tags", "標籤")});
    this.tags = tagField.createEl("select", { attr: { "aria-label": L("标签", "Tags", "標籤") } });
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

    this.label = root.createDiv({ cls: "fn-result" });
    this.status = foot.parentElement.createDiv({ cls: "fn-result", attr: { role: "status" } });
    const showDestination=()=>{
      try { this.status.setText(target(this.cfg,this.capture(),app.vault.configDir)); }
      catch(e){this.status.setText(errorText(e));}
    };
    this.back.addEventListener("input",showDestination);
    this.time.addEventListener("input",showDestination);
    if(draft) this.status.setText(L("已恢复草稿","Draft restored","已恢復草稿"));
  }
  private rangeName(key:FleetingNotesSettings["displayRange"]) {
    return {all:L("全部闪念","All notes","全部閃念"),today:L("今日闪念","Today","今日閃念"),week:L("本周闪念","This week","本週閃念"),month:L("本月闪念","This month","本月閃念")}[key];
  }
  private showMenu(menu:Menu, button:HTMLElement) {
    const r=button.getBoundingClientRect(); menu.showAtPosition({x:r.left,y:r.bottom});
  }
  private async showAll() {
    await this.refresh();
  }
  capture() {
    const now = new Date();
    if (this.back.validity.badInput) throw Error(L("日期无效", "Invalid date", "日期無效"));
    if (this.back.value) {
      const d = new Date(this.back.value + "T12:00:00");
      now.setFullYear(d.getFullYear(), d.getMonth(), d.getDate());
    }
    if(this.time.validity.badInput)throw Error(L("时间无效","Invalid time","時間無效"));
    if(this.time.value){
      const [h,m]=this.time.value.split(":").map(Number);
      now.setHours(h,m,0,0);
      if(now.getHours()!==h||now.getMinutes()!==m)throw Error(L("当地不存在该时间","Invalid local time","當地不存在該時間"));
    }
    if(this.back.value && day(now)!==this.back.value)throw Error(L("日期无效","Invalid date","日期無效"));
    return now;
  }
  saved(d: Date) {
    this.slot.write(null);this.time.value=this.source="";
    this.back.value = "";
    this.back.parentElement.hidden=true;
    this.backToggle.setAttribute("aria-expanded","false");
    this.status.setText(L("已写入 ", "Saved to ", "已寫入 ") + target(this.cfg, d));
    this.reset();
  }
  filter(entries: Entry[], base: Entry[]) {
    this.sync();
    this.last = entries;
    this.undo.disabled = !this.journal.canUndo;
    this.undo.hidden = this.undo.disabled;
    this.all.setText(this.filtering()?L("筛选结果","Results","篩選結果"):this.rangeName(this.cfg.displayRange));
    setIcon(this.all.createSpan(),"chevron-down");
    if (this.renderer) this.view.removeChild(this.renderer);
    this.renderer = this.view.addChild(new Component());
    const tag = this.tags.value,
      available = new Set<string>();
    const tags = (e: Entry) => e.content.match(/(?:^|\s)#[\p{L}\p{N}_/-]+/gu)?.map((s) => s.trim()) || [];
    for (const e of entries) {
      for (const t of tags(e)) available.add(t);

    }
    this.tags.empty();
    this.tags.createEl("option", { text: L("所有标签", "Any tag", "所有標籤"), value: "" });
    for (const t of [...available].sort()) this.tags.createEl("option", { text: t, value: t });
    this.tags.value = available.has(tag) ? tag : "";
    const today = day(new Date());
    const q = this.search.value.trim().toLowerCase().split(/\s+/).filter(Boolean),
      r = this.review;
    const out = (this.filtering() ? entries : base).filter(
      (e) =>
        (!q.length || q.every(word=>(e.date + " " + e.time + " " + e.content).toLowerCase().includes(word))) &&
        (!this.date.value || e.date === this.date.value) &&
        (!this.tags.value || tags(e).includes(this.tags.value)) &&
        (!this.anniversary || (e.date < today && e.date.slice(5) === today.slice(5))) &&
        (!r || (e.filePath === r.filePath && e.line === r.line && e.content === r.content)),
    );
    this.label.setText(
      [
        this.filtering() ? L("临时筛选 · 全部记录", "Filtering all entries", "暫時篩選 · 全部記錄") : "",
        this.anniversary ? L("往年今日", "On this day") : r ? L("随机回顾", "Random", "隨機回顧") : "",
        this.filtering()?String(out.length):"",
        this.date.value,
        this.tags.value,
      ]
        .filter(Boolean)
        .join(" · "),
    );
    if (this.filtering()) button(this.label, L("清除", "Clear", "清除"), () => { this.reset(); void this.refresh(); });
    this.more = out.length > this.limit;
    return this.ascending ? out.reverse() : out;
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
  render(col: HTMLElement, e: Entry, locate:()=>Promise<void>) {
    const head=col.createDiv({cls:"fn-entry-head"});
    head.createSpan({cls:"fn-item-time",text:e.time});
    const more=button(head,L("更多操作","More actions"),()=>{
      if(this.finishFirst())return;
      const menu=new Menu();
      menu.addItem(x=>x.setTitle(L("编辑","Edit","編輯")).setIcon("pencil").onClick(()=>this.editHere(col,body,more,e)));
      menu.addItem(x=>x.setTitle(L("定位原文","Show in file")).setIcon("external-link").onClick(()=>{void locate()}));
      menu.addSeparator();
      menu.addItem(x=>x.setTitle(L("删除","Delete","刪除")).setIcon("trash-2").onClick(()=>this.confirmDelete(e)));
      this.showMenu(menu,more);
    },"ellipsis");
    more.setAttribute("aria-haspopup","menu");
    const body = col.createDiv({ cls: "fn-item-content markdown-rendered" });
    void MarkdownRenderer.render(this.view.app, e.content, body, e.filePath, this.renderer).catch(() =>
      body.setText(e.content),
    );
  }
  private editHere(col:HTMLElement,body:HTMLElement,more:HTMLButtonElement,e:Entry){
    if(!col.isConnected || this.finishFirst())return;
    const app=this.view.app;
    if(!pendingEdits.has(app)) pendingEdits.set(app,new Map());
    const drafts=pendingEdits.get(app)!;
    const key=JSON.stringify([e.filePath,e.date,e.time,e.line,e.content]);
    const box=col.createDiv({cls:"fn-inline-editor"});
    const input=this.editor=box.createEl("textarea",{cls:"fn-inline-input",attr:{rows:"2","aria-label":L("编辑闪念","Edit entry","編輯閃念")}});
    input.value=drafts.get(key)??e.content;
    this.stash=()=>{if(input.value!==e.content)drafts.set(key,input.value);else drafts.delete(key);};
    const error=box.createDiv({cls:"fn-inline-error",attr:{role:"status"}});
    const actions=box.createDiv({cls:"fn-inline-actions"});
    const top=col.closest<HTMLElement>(".fn-homepage");
    const bar=top?.querySelector<HTMLElement>(".fn-sticky-top");
    if(bar)bar.inert=true;
    col.addClass("fn-editing");body.hidden=true;more.hidden=true;
    let busy=false,until=0;
    const close=()=>{
      drafts.delete(key);this.stash=undefined;this.editor=undefined;
      if(bar)bar.inert=false;
      box.remove();body.hidden=more.hidden=false;col.removeClass("fn-editing");
      if(col.isConnected)void this.refresh();
    };
    const cancel=button(actions,L("取消","Cancel"),()=>{
      if(busy)return;
      if(input.value!==e.content && Date.now()>until){
        until=Date.now()+4000;
        error.setText(L("再按一次取消，放弃本次修改","Cancel again to discard your changes","再次取消以放棄修改"));return;
      }
      close();
    });
    const save=button(actions,L("保存","Save","儲存"),async()=>{
      if(busy||!col.isConnected)return;
      if(input.value===e.content){close();return;}
      if(!input.value.trim()){error.setText(L("正文不能为空","Enter some text","正文不能為空"));input.focus();return;}
      busy=input.readOnly=save.disabled=cancel.disabled=true;
      try {await this.journal.edit(e,input.value);}
      catch(err){
        busy=input.readOnly=save.disabled=cancel.disabled=false;
        error.setText(errorText(err));input.focus();return;
      }
      this.review=null;body.setText(input.value);close();
    });
    save.addClass("mod-cta");
    const resize=()=>{
      if(input.ownerDocument.defaultView?.CSS?.supports?.("field-sizing","content"))return;
      input.style.height="auto";input.style.height=(input.scrollHeight+1)+"px";
    };
    input.oninput=()=>{until=0;error.setText("");resize();};
    input.onkeydown=ev=>{
      if(ev.isComposing||ev.repeat)return;
      if(ev.key==="Escape"||((ev.ctrlKey||ev.metaKey)&&ev.key==="Enter")){
        ev.preventDefault();ev.stopPropagation();(ev.key==="Escape"?cancel:save).click();
      }
    };
    resize();input.focus({preventScroll:true});input.setSelectionRange(input.value.length,input.value.length);
    box.scrollIntoView({block:"nearest"});
  }
  private confirmDelete(e: Entry) {
    const dialog = new (class extends Modal {
      busy=false;
      close(){if(!this.busy)super.close();}
    })(this.view.app);
    dialog.open();
    dialog.titleEl.setText(L("确认删除？","Delete entry?","確認刪除？")+" · "+e.date+" "+e.time);
    const el=dialog.contentEl;
    el.createEl("small",{text:e.filePath});
    el.createEl("pre",{cls:"fn-preview",text:e.content});
    const footer=el.createDiv({cls:"fn-tools"});
    button(footer,L("取消","Cancel"),()=>dialog.close());
    const submit=button(footer,L("删除","Delete","刪除"),async()=>{
      if(dialog.busy)return;
      dialog.busy=submit.disabled=true;
      try {await this.journal.edit(e,null);}
      catch(err){new Notice(errorText(err));return;}
      finally {dialog.busy=submit.disabled=false;}
      dialog.close();this.review=null;void this.refresh();
    });
    submit.addClass("mod-warning");
  }
}
