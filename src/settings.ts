import { App, Modal, Notice, PluginSettingTab, Setting } from "obsidian";
import type Plugin from "./main";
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
          modal.titleEl.setText(L("配置 Journal","Configure Journal","設定 Journal"));
          modal.contentEl.addClass("fn-config");
          modal.onOpen = () => this.storage(modal, refresh);
          modal.open();
        }));
      }},
      preference("quickRibbon",L("快捷栏入口","Ribbon action","快捷欄入口"),L("打开主页","Home","開啟主頁"),L("快速记录","Quick capture","快速記錄")),
      preference("compact",L("主页布局","Home layout","主頁佈局"),L("卡片","Cards"),L("紧凑列表","Compact list","緊湊列表")),
      preference("ascending",L("时间顺序","Time order","時間順序"),L("最新在前","Newest first"),L("最早在前","Oldest first")),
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
    const section=(name:string)=>new Setting(root).setName(name).setHeading();
    section(L("存储位置与识别","Location and detection","儲存位置與辨識"));
    const folder = new Setting(root)
      .setName(tr("settings.folder.name"))
      .setDesc(
        L(
          "仓库内相对路径，留空为根目录。识别只读，不会迁移文件。",
          "Vault-relative path. Blank = root. Detection never moves files.",
          "庫內相對路徑，留空為根目錄。辨識不移動檔案。",
        ),
      );
    const list = root.createEl("datalist");
    list.id = "fn-folders-" + Date.now();
    for (const f of this.app.vault.getAllLoadedFiles())
      if ("children" in f && f.path !== "/") list.createEl("option", { value: f.path });
    const counts = new Map<string, number>();
    const archiveFiles=this.app.vault.getMarkdownFiles().filter(f=>infer(f.name));
    const previewVault={configDir:this.app.vault.configDir,getMarkdownFiles:()=>archiveFiles,getAbstractFileByPath:(path:string)=>this.app.vault.getAbstractFileByPath(path)};
    for (const f of archiveFiles) {
      if (!infer(f.name)) continue;
      const dir = f.path.slice(0, -f.name.length).replace(/\/$/, "");
      counts.set(dir, 1 + (counts.get(dir) || 0));
    }
    let candidates, folderText,
      serial = 0;
    folder.addText((t) => {
      folderText = t;
      t.inputEl.setAttribute("list", list.id);
      t.setValue(c.storageFolder).onChange((v) => {
        serial++;
        results.empty();
        candidates?.setValue("");
        c.storageFolder = v.trim().replace(/\\/g, "/").replace(/\/+$/, "");
        preview();
      });
    });
    if (counts.size)
      new Setting(root)
        .setName(L("候选目录", "Candidate folders", "候選目錄"))
        .setDesc(
          L(
            "按日期文件名统计，选择后点识别核对正文格式。",
            "Based on filenames. Select a folder, then use Detect.",
            "按日期檔名統計，選取後點辨識。",
          ),
        )
        .addDropdown((d) => {
          candidates = d;
          d.addOption("", "—");
          for (const [path] of [...counts].sort((a, b) => b[1] - a[1]))
            d.addOption("/" + path, path || "/");
          d.onChange((v) => {
            if (v) {
              serial++;
              results.empty();
              c.storageFolder = v.slice(1);
              folderText.setValue(c.storageFolder);
              preview();
            }
          });
        });
    const templates = new Map<string,string>(Object.entries(old.templates || {}).filter(([,v])=>typeof v==="string"));
    const results = root.createDiv({ cls: "fn-results" });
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
          for (const g of groups) {
            new Setting(results)
              .setName(g.template + ".md")
              .setDesc(
                `${g.files} ${L("份文件", "files", "份檔案")} · ${g.count} ${L("条记录", "entries", "筆記錄")} · ${g.heading} · ${g.seconds ? "HH:mm:ss":"HH:mm"} · ${g.latest}`,
              )
              .addButton((x) =>
                x.setButtonText(L("填入", "Use", "填入")).onClick(() => {
                  templates.set(c.filePeriod, c.template);
                  for (const k of ["filePeriod", "template", "heading", "seconds", "layout"]) {
                    c[k] = g[k];
                    inputs[k].setValue(String(g[k]));
                  }
                  preview();
                }),
              );
          }
        } catch (e) {
          new Notice(errorText(e));
        } finally {
          b.setDisabled(false);
        }
      }),
    );
    const inputs: any = {};
    const select = (k: string, title: string, options: Record<string, string>) =>
      new Setting(root).setName(title).addDropdown((el) => {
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
            preview();
          });
      });
    section(L("归档与命名","Archive and naming","歸檔與命名"));
    select("filePeriod", tr("settings.period.name"), {
      day: L("按日", "Daily"),
      week: L("按周 · ISO", "Weekly · ISO", "按週 · ISO"),
      month: L("按月", "Monthly"),
      year: L("按年", "Yearly"),
    });
    const text = (k: string, title: string, desc: string) =>
      new Setting(root)
        .setName(title)
        .setDesc(desc)
        .addText((t) => {
          inputs[k] = t;
          t.setValue(c[k]).onChange((v) => {
            c[k] = v.trim();
            preview();
          });
        });
    text(
      "template",
      L("文件名模板", "File template", "檔名範本"),
      L(
        "不含 .md，可用 / 分层。示例：",
        "Omit .md; use / for subfolders. Examples: ",
        "不含 .md，可用 / 分層。範例：",
      ) + " YYYY-MM月复盘 · YYYY/笔记-YYYY · GGGG-[W]WW",
    );
    section(L("新记录格式","New entries","新記錄格式"));
    text(
      "heading",
      L("新增日期标题", "New date heading", "新增日期標題"),
      "## YYYY-MM-DD · ### YYYY/MM/DD · ## YYYY年MM月DD日",
    );
    select("layout", L("新记录正文格式", "New entry style", "新記錄正文格式"), {
      spaces: L("换行 · 四空格", "Four spaces", "換行 · 四空格"),
      tab: L("换行 · Tab", "Tab", "換行 · Tab"),
      inline: L("时间同行", "Inline", "時間同行"),
    });
    select("seconds", L("新记录时间格式", "New entry time format", "新記錄時間格式"), { false: "HH:mm", true: "HH:mm:ss" });
    section(L("今日写入预览 · 新文件示例","Today’s destination · new file example","今日寫入預覽 · 新檔案範例"));
    let approved="";
    const warning=root.createDiv({cls:"fn-warning"});
    const box = root.createEl("pre", { cls: "fn-preview" });
    new Setting(root)
      .setName(L("确认写入位置", "Confirm destination", "確認寫入位置"))
      .setDesc(
        L(
          "保存后生效。已有日期沿用原标题。更换目录后不再读取原目录，不迁移文件。",
          "Applies on save. Existing headings stay intact. Switching folders does not move files or read the old folder.",
          "儲存後生效。已有日期沿用原標題。更換目錄後不再讀取原目錄，不搬移檔案。",
        ),
      );
    const action = new Setting(root);
    action.settingEl.addClass("fn-settings-actions");
    function preview(confirm=false) {
      try {
        if (!c.template || !c.heading)
          throw Error(L("请填完整模板", "Complete the templates", "請填完整範本"));
        const now = new Date(),
          path = target(c, now, p.app.vault.configDir);
        const other=alternative(confirm?p.app.vault:previewVault,c,now);
        const id=JSON.stringify([path,other]);
        if(approved!==id) approved="";
        warning.setText(other?L("发现其他命名：","Other naming found: ","發現其他命名：")+other+L("。建议识别后填入。",". Use Detect to match it.","。建議辨識後填入。") : "");
        box.setText(path + "\n\n" + append("", path, c, now, tr("settings.example.line1")));
        if(confirm && other && approved!==id){
          approved=id;
          new Notice(L("将另建文件，再按保存确认：","Press Save again to create a separate file: ","將另建檔案，再按儲存確認：")+path);
          return false;
        }
        return true;
      } catch (e) {
        box.setText(errorText(e));
        return false;
      }
    }
    action.addButton(b => b.setButtonText(L("取消","Cancel","取消")).onClick(() => modal.close()));
    action.addButton((btn) =>
      btn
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
