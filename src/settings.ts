import { App, Modal, Notice, PluginSettingTab, Setting } from "obsidian";
import type Plugin from "./main";
import { L, defaults, target, append, infer } from "./journal";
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
    return [
      { name: tr("settings.range.name"), render: (row: Setting) => {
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
      { name: L("数据与存储","Data and storage","資料與儲存"), render: (row: Setting) => {
        row.settingEl.addClass("fn-destination");
        const refresh = () => {
          try {
            const path = target(p.settings, new Date(), p.app.vault.configDir);
            row.setDesc(p.settings.configured ? path : L("待配置","Not configured","待設定") + ": " + path);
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
    for (const f of this.app.vault.getMarkdownFiles()) {
      if (!infer(f.name)) continue;
      const dir = f.path.slice(0, -f.name.length).replace(/\/$/, "");
      counts.set(dir, 1 + (counts.get(dir) || 0));
    }
    let folderText,
      serial = 0;
    folder.addText((t) => {
      folderText = t;
      t.inputEl.setAttribute("list", list.id);
      t.setValue(c.storageFolder).onChange((v) => {
        serial++;
        results.empty();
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
          d.addOption("", "—");
          for (const [path, n] of [...counts].sort((a, b) => b[1] - a[1]))
            d.addOption("/" + path, `${path || "/"} (${n})`);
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
                `${g.files} ${L("份文件", "files", "份檔案")} · ${g.count} ${L("条记录", "entries", "筆記錄")} · ${g.heading}`,
              )
              .addButton((x) =>
                x.setButtonText(L("填入", "Use", "填入")).onClick(() => {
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
            c[k] = k === "seconds" ? v === "true" : v;
            if (k === "filePeriod") {
              c.template = defaults[v];
              inputs.template.setValue(c.template);
            }
            preview();
          });
      });
    select("filePeriod", tr("settings.period.name"), {
      day: L("按日", "Daily"),
      week: tr("settings.period.week"),
      month: tr("settings.period.month"),
      year: tr("settings.period.year"),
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
    text(
      "heading",
      L("日期标题", "Date heading", "日期標題"),
      "## YYYY-MM-DD · ### YYYY/MM/DD · ## YYYY年MM月DD日",
    );
    select("layout", L("正文格式", "Entry style"), {
      spaces: L("换行 · 四空格", "Four spaces", "換行 · 四空格"),
      tab: L("换行 · Tab", "Tab", "換行 · Tab"),
      inline: L("时间同行", "Inline", "時間同行"),
    });
    select("seconds", L("时间", "Time", "時間"), { false: "HH:mm", true: "HH:mm:ss" });
    const box = root.createEl("pre", { cls: "fn-preview" });
    new Setting(root)
      .setName(L("确认写入位置", "Confirm destination", "確認寫入位置"))
      .setDesc(
        L(
          "保存前不生效。切换周期保留同目录旧记录，不移动原文。",
          "Apply to save. Changing periods leaves old files in place.",
          "儲存後生效。切換週期不移動原文。",
        ),
      );
    const action = new Setting(root);
    function preview() {
      try {
        if (!c.template || !c.heading)
          throw Error(L("请填完整模板", "Complete the templates", "請填完整範本"));
        const now = new Date(),
          path = target(c, now, p.app.vault.configDir);
        box.setText(path + "\n\n" + append("", path, c, now, tr("settings.example.line1")));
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
          if (root.inert || !preview()) return;
          root.inert = true;
          serial++;
          btn.setDisabled(true);
          try {
            const history =
              c.storageFolder === old.storageFolder
                ? [...new Set([...(old.history || []), old.template || defaults[old.filePeriod]])]
                : [];
            await p.commit({ ...c, history, configured: true });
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
