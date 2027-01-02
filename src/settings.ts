import { App, Modal, Notice, PluginSettingTab, Setting } from "obsidian";
import type Plugin from "./main";
import { ArchiveDialog } from "./annual-dialog";
import { L, defaults, target, append, infer, alternative, pattern } from "./journal";
import { tr, errorText } from "./i18n";
export class FleetingSettingTab extends PluginSettingTab {
  constructor(
    app: App,
    public plugin: Plugin,
  ) {
    super(app, plugin);
  }
  getSettingDefinitions() {
    const p = this.plugin;
    const preference = (key:"compact"|"ascending"|"quickRibbon", name:string, off:string, on:string) => ({
      name, render:(row:Setting)=>{
        row.addDropdown(d=>d.addOptions({false:off,true:on}).setValue(String(!!p.settings[key])).onChange(async value=>{
          d.setDisabled(true);
          try { await p.preference(key,value==="true"); }
          catch(e){ d.setValue(String(!!p.settings[key])); new Notice(errorText(e)); }
          finally {d.setDisabled(false);}
        }));
      }
    });
    return [
      { name: tr("settings.range.name"), render: (row: Setting) => {
        row.setDesc(L("与主页范围同步。搜索、日期和标签筛选仅临时查看全部记录。", "Synced with the home view. Search and filters temporarily use all entries.", "與主頁範圍同步。搜尋、日期與標籤篩選僅暫時查看全部記錄。"));
        row.addDropdown(d => {
          d.addOptions({all:L("全部","All"), today:tr("settings.range.today"), week:tr("settings.range.week"), month:tr("settings.range.month")})
            .setValue(p.settings.displayRange).onChange(async v => {
              d.setDisabled(true);
              try { await p.saveRange(v as typeof p.settings.displayRange); }
              catch(e) { d.setValue(p.settings.displayRange); new Notice(errorText(e)); }
              finally { d.setDisabled(false); }
            });
        });
      }},
      preference("quickRibbon",L("快捷栏入口","Ribbon action","快捷欄入口"),L("打开主页","Home","開啟主頁"),L("快速记录","Quick capture","快速記錄")),
      preference("compact",L("主页布局","Home layout","主頁佈局"),L("卡片","Cards"),L("紧凑列表","Compact list","緊湊列表")),
      preference("ascending",L("时间顺序","Time order","時間順序"),L("最新在前","Newest first"),L("最早在前","Oldest first")),
      { name: L("Journal 存储与格式","Journal storage and format","Journal 儲存與格式"), render: (row: Setting) => {
        row.settingEl.addClass("fn-destination");
        const refresh = () => {
          try {
            const path = target(p.settings, new Date(), p.app.vault.configDir);
            const s=p.settings;
            const conflict=s.confirmedPattern!==pattern(s) && alternative(p.app.vault,s,new Date());
            row.setDesc(conflict ? L("暂停新建，请识别并确认文件名：","Creation paused. Check filenames: ","暫停新增，請辨識並確認檔名：")+path+" ↔ "+conflict : "");
          } catch(e) { row.setDesc(errorText(e)); }
        };
        refresh();
        row.addButton(btn => btn.setButtonText(L("更改","Change","變更")).onClick(() => {
          const modal = new (class extends Modal {
            close() { if (!this.contentEl.inert) super.close(); }
            onClose() { this.contentEl.empty(); }
          })(this.app);
          modal.titleEl.setText(L("Journal 存储与格式","Journal storage and format","Journal 儲存與格式"));
          modal.modalEl.addClass("fn-journal-modal");
          modal.contentEl.addClass("fn-config");
          modal.onOpen = () => this.storage(modal, refresh);
          modal.open();
        }));
      }},
      { name: L("年度归档","Annual archive","年度歸檔"), render: (row: Setting) => {
        row.addButton(b => b.setButtonText(L("管理","Manage","管理")).onClick(() => new ArchiveDialog(p).open()));
      }},
    ];
  }
  display() {
    this.containerEl.empty();
    for (const def of this.getSettingDefinitions()) def.render(new Setting(this.containerEl).setName(def.name));
  }
  private storage(modal: Modal, refresh: () => void) {
    const root = modal.contentEl;
    const p = this.plugin, old = p.settings;
    const c = { ...old, template:old.template || defaults[old.filePeriod], heading:old.heading || "## YYYY-MM-DD" };
    const folder = new Setting(root)
      .setName(tr("settings.folder.name"))
      .setDesc(
        L(
          "留空为根目录。更改目录不会移动旧文件。",
          "Blank for root. Existing files stay in place.",
          "留空為根目錄。變更目錄不會移動舊檔案。",
        ),
      );
    const list = root.createEl("datalist");
    list.id = "fn-folders-" + Date.now();
    const folders = new Set<string>();
    const inArchiveBackup=(path:string)=>path.split("/").includes("Journal-backup");
    const archiveFiles=this.app.vault.getMarkdownFiles().filter(f=>!inArchiveBackup(f.path)&&infer(f.name));
    const previewVault={configDir:this.app.vault.configDir,getMarkdownFiles:()=>archiveFiles,getAbstractFileByPath:(path:string)=>this.app.vault.getAbstractFileByPath(path)};
    for (const f of archiveFiles) {
      const dir = f.path.slice(0, -f.name.length).replace(/\/$/, "");
      if (dir) folders.add(dir);
    }
    for (const f of this.app.vault.getAllLoadedFiles())
      if ("children" in f && f.path !== "/" && !inArchiveBackup(f.path)) folders.add(f.path);
    for (const path of folders) list.createEl("option", { value: path });
    let serial = 0;
    folder.addText((t) => {
      t.inputEl.setAttribute("aria-label", tr("settings.folder.name"));
      t.inputEl.setAttribute("list", list.id);
      t.setValue(c.storageFolder).onChange((v) => {
        serial++;
        results.empty();
        c.storageFolder = v.trim().replace(/\\/g, "/").replace(/\/+$/, "");
        preview();
      });
    });
    const templates = new Map<string,string>(Object.entries(old.templates || {}).filter(([,v])=>typeof v==="string"));
    const results = root.createDiv({ cls: "fn-results", attr:{role:"status"} });
    folder.addButton((b) =>
      b.setButtonText(L("识别", "Detect", "辨識")).onClick(async () => {
        const seq = ++serial;
        results.empty();
        b.setDisabled(true);
        try {
          target(
            { ...c, template: defaults[c.filePeriod], heading: "## YYYY-MM-DD" },
            new Date(),
            this.app.vault.configDir,
          );
          const groups = await p.noteManager.detect({ ...c });
          if (seq !== serial || !root.isConnected) return;
          if (!groups.length)
            results.setText(
              L(
                "未找到可识别的记录，可手动设置。",
                "No matching entries. Configure manually.",
                "沒有符合的記錄，可手動設定。",
              ),
            );
          const apply = (g: typeof groups[number]) => {
            if (seq !== serial || root.inert || !root.isConnected) return;
            templates.set(c.filePeriod, c.template);
            for (const k of ["filePeriod", "template", "heading", "seconds", "layout"]) {
              c[k] = g[k];
              inputs[k].setValue(String(g[k]));
            }
            results.setText(L("已填入草稿，保存后生效。", "Draft filled. Save to apply.", "已填入草稿，儲存後生效。"));
            preview();
          };
          if (groups.length === 1) return apply(groups[0]);
          for (const g of groups) {
            new Setting(results)
              .setName(g.template + ".md")
              .setDesc(
                `${g.heading} · ${g.seconds ? "HH:mm:ss":"HH:mm"} · ${g.latest}`,
              )
              .addButton((x) =>
                x.setButtonText(L("填入", "Use", "填入")).onClick(() => apply(g)),
              );
          }
        } catch (e) {
          if (seq === serial && root.isConnected) new Notice(errorText(e));
        } finally {
          b.setDisabled(false);
        }
      }),
    );
    const inputs: any = {};
    const edited = () => {
      serial++;
      results.empty();
      preview();
    };
    let parent: HTMLElement = root;
    const select = (k: string, title: string, options: Record<string, string>) =>
      new Setting(parent).setClass("fn-short").setName(title).addDropdown((el) => {
        el.selectEl.setAttribute("aria-label",title);
        inputs[k] = el;
        el.addOptions(options)
          .setValue(String(c[k] ?? false))
          .onChange((v) => {
            if (k === "filePeriod") templates.set(c.filePeriod,c.template);
            c[k] = k === "seconds" ? v === "true" : v;
            if (k === "filePeriod") {
              c.template = templates.get(v) ?? defaults[v];
              inputs.template.setValue(c.template);
            }
            edited();
          });
      });
    select("filePeriod", L("归档周期", "Period", "歸檔週期"), {
      day: L("按日", "Daily"),
      week: L("按周 · ISO", "Weekly · ISO", "按週 · ISO"),
      month: L("按月", "Monthly"),
      year: L("按年", "Yearly"),
    });
    const text = (k: string, title: string, desc: string) =>
      new Setting(parent)
        .setName(title)
        .setDesc(desc)
        .addText((t) => {
          t.inputEl.setAttribute("aria-label", title);
          inputs[k] = t;
          t.setValue(c[k]).onChange((v) => {
            c[k] = v.trim();
            edited();
          });
        });
    text(
      "template",
      L("文件名模板", "File template", "檔名範本"),
      L(
        "不含 .md，可用 / 分层。",
        "Omit .md; use / for subfolders.",
        "不含 .md，可用 / 分層。",
      ),
    );
    const advanced = root.createEl("details", {cls:"fn-advanced"});
    advanced.createEl("summary", {text:L("高级设置", "Advanced settings", "進階設定")});
    parent = advanced;
    text(
      "heading",
      L("新增日期标题", "New date heading", "新增日期標題"),
      L("仅用于新增日期，已有标题不变。", "Only used for new dates. Existing headings stay intact.", "僅用於新增日期，已有標題不變。"),
    );
    select("layout", L("正文排版", "Layout", "正文排版"), {
      spaces: L("换行 · 四空格", "Four spaces", "換行 · 四空格"),
      tab: L("换行 · Tab", "Tab", "換行 · Tab"),
      inline: L("时间同行", "Inline", "時間同行"),
    });
    select("seconds", L("时间格式", "Time format", "時間格式"), { false: "HH:mm", true: "HH:mm:ss" });
    let approved="";
    const box = root.createEl("div", { cls: "pref-path", attr:{"aria-live":"polite"} });
    const warning=root.createDiv({cls:"fn-warning",attr:{role:"status"}});
    const action = new Setting(root);
    let saveButton: import("obsidian").ButtonComponent;
    action.settingEl.addClass("fn-settings-actions");
    function preview(confirm=false) {
      if (!confirm) approved="";
      saveButton.setButtonText(L("保存","Save","儲存"));
      try {
        if (!c.template) throw Error(L("请填写文件名模板", "Enter a file template", "請填寫檔名範本"));
        if (!c.heading) advanced.open = true;
        if (!c.heading) throw Error(L("请填写日期标题", "Enter a date heading", "請填寫日期標題"));
        const now = new Date(),
          path = target(c, now, p.app.vault.configDir);
        const other=alternative(confirm?p.app.vault:previewVault,c,now);
        const id=JSON.stringify([path,other]);
        if(approved!==id) approved="";
        warning.setText(other?L("发现其他命名：","Other naming found: ","發現其他命名：")+other+L("。建议识别后填入。",". Use Detect to match it.","。建議辨識後填入。") : "");
        // Validate the entry format in memory without displaying sample content.
        append("", path, c, now, "test");
        box.setText(L("今日写入：", "Today’s file: ", "今日寫入：") + path);
        box.removeClass("is-invalid");
        saveButton.setDisabled(false);
        if(confirm && other && approved!==id){
          approved=id;
          saveButton.setButtonText(L("确认另建","Confirm new file","確認另建"));
          warning.scrollIntoView({block:"nearest"});
          new Notice(L("如需另建文件，请点「确认另建」：","Choose Confirm new file to use: ","如需另建檔案，請點「確認另建」：")+path);
          return false;
        }
        return true;
      } catch (e) {
        approved="";
        warning.empty();
        box.addClass("is-invalid");
        box.setText(errorText(e));
        saveButton.setDisabled(true);
        return false;
      }
    }
    action.addButton(b => b.setButtonText(L("取消","Cancel","取消")).onClick(() => modal.close()));
    action.addButton((btn) =>
      (saveButton = btn)
        .setCta()
        .setButtonText(L("保存", "Save", "儲存"))
        .onClick(async () => {
          if (root.inert || !preview(true)) return;
          root.inert = true;
          serial++;
          btn.setDisabled(true);
          try {
            const history =
              c.storageFolder === old.storageFolder
                ? [...new Set([...(old.history || []), old.template || defaults[old.filePeriod]])]
                : [];
            templates.set(c.filePeriod,c.template);
            await p.commit({ ...c, history, templates:Object.fromEntries(templates), confirmedPattern:pattern(c), configured: true });
            new Notice(L("已保存", "Saved", "已儲存"));
            root.inert = false;
            modal.close();
            refresh();
          } catch (e) {
            new Notice(errorText(e));
          } finally {
            root.inert = false;
            btn.setDisabled(false);
          }
        }),
    );
    preview();
  }
}
