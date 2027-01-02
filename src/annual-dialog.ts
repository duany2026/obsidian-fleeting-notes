import {Modal,Setting} from "obsidian";
import type Plugin from "./main";
import {L,Journal} from "./journal";
import {errorText} from "./i18n";

export function chooseArchive(app:import("obsidian").App,paths:string[]):Promise<string|null>{
  return new Promise(resolve=>{
    const dialog=new Modal(app);
    dialog.titleEl.setText(L("选择本次补记文件","Choose a file for this entry","選擇本次補記檔案"));
    dialog.contentEl.addClass("fn-config");
    dialog.onClose=()=>resolve(null);
    for(const path of paths){
      new Setting(dialog.contentEl).setName(path).addButton(b=>b.setButtonText(L("选择","Choose","選擇")).onClick(()=>{
        resolve(path);dialog.close();
      }));
    }
    new Setting(dialog.contentEl).addButton(b=>b.setButtonText(L("取消","Cancel")).onClick(()=>dialog.close()));
    dialog.open();
  });
}

type Plan = Awaited<ReturnType<Journal["previewYear"]>>;
export class ArchiveDialog extends Modal {
  private generation=0;
  private running=false;
  constructor(private plugin:Plugin){super(plugin.app);}
  close(){if(!this.running)super.close();}
  onClose(){this.generation++;this.contentEl.empty();}
  onOpen(){
    const root=this.contentEl, journal=this.plugin.noteManager;
    root.addClass("fn-config");
    this.titleEl.setText(L("年度归档","Annual archive","年度歸檔"));
    let years:number[];
    try { years=journal.archiveYears(); } catch(e) { root.setText(errorText(e));return; }
    if(!years.length){
      root.setText(L("暂无可归档的年度记录。","No years to archive yet.","暫無可歸檔的年度記錄。"));return;
    }
    let plan:Plan|undefined,armed=false;
    const yearRow=new Setting(root).setName(L("归档年份","Year","歸檔年份"));
    const body=root.createDiv({cls:"fn-annual",attr:{"aria-live":"polite"}});
    const actions=new Setting(root);actions.settingEl.addClass("fn-settings-actions");
    const start=L("开始归档","Archive","開始歸檔");
    actions.addButton(b=>b.setButtonText(L("取消","Cancel")).onClick(()=>this.close()));
    let submit:import("obsidian").ButtonComponent;
    actions.addButton(b=>{
      submit=b;b.setCta().setDisabled(true).setButtonText(start).onClick(async()=>{
        if(!plan||this.running)return;
        if(!armed){
          armed=true;
          body.createEl("strong",{text:L("请确认同步已完成，其他设备已停止编辑。","Finish syncing and close other editors first.","請確認同步已完成，其他裝置已停止編輯。")});
          b.setButtonText(L("确认归档","Confirm archive","確認歸檔"));return;
        }
        const current=plan;
        this.running=true;root.inert=true;b.setDisabled(true);b.setButtonText(L("归档中…","Archiving…","歸檔中…"));
        try{
          const backup=await journal.archiveYear(current);
          plan=undefined;
          yearRow.settingEl.remove();
          body.setText(L("归档完成：","Archived: ","歸檔完成：")+current.path);
          body.createDiv({cls:"pref-path",text:L("备份：","Backup: ","備份：")+backup});
          actions.settingEl.remove();
          new Setting(root).addButton(done=>done.setCta().setButtonText(L("完成","Done")).onClick(()=>this.close()));
        }catch(e){body.setText(errorText(e));plan=undefined;b.setButtonText(start);}
        finally{root.inert=false;this.running=false;this.plugin.scheduleRefresh(0);}
      });
    });
    const preview=async(year:number)=>{
      const id=++this.generation;armed=false;plan=undefined;
      submit.setDisabled(true).setButtonText(start);body.setText(L("正在核对…","Checking…","正在核對…"));
      try{
        const p=await journal.previewYear(year);if(id!==this.generation)return;
        body.empty();
        const sources=body.createEl("details");
        sources.createEl("summary",{text:L(`来源文件（${p.sources.length}）`, `Source files (${p.sources.length})`, `來源檔案（${p.sources.length}）`)});
        const list=sources.createEl("ul");
        for(const src of p.sources)list.createEl("li",{text:src.path});
        body.createDiv({text:L("目标文件：","Target: ","目標檔案：")+p.path});
        body.createDiv({cls:"pref-path",text:L("备份位置：","Backup: ","備份位置：")+p.folder+"/"});
        body.createEl("strong",{text:L("\u26a0\ufe0f 此操作非常危险，可能导致不可逆的数据丢失！","Warning: Moving files may cause irreversible data loss.","警告：此操作可能導致無法復原的資料遺失！")});
        body.createEl("p",{text:L("校验备份后移走原件，旧链接可能失效。同步期间请勿归档。","Originals move after backup verification. Old links may break. Wait for sync to finish.","核對備份後移走原檔，舊連結可能失效。同步期間請勿歸檔。")});
        plan=p;submit.setDisabled(false);
      }catch(e){if(id===this.generation)body.setText(errorText(e));}
    };
    yearRow.addDropdown(d=>{for(const y of years)d.addOption(String(y),String(y));d.setValue(String(years[0])).onChange(y=>void preview(Number(y)));});
    void preview(years[0]);
  }
}
