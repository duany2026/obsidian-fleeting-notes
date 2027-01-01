import {App, Modal, Notice} from 'obsidian';
import {Journal,L} from './journal';
import {tr,errorText} from './i18n';

type Draft={text:string,date?:string,time?:string,source?:string};
const sessions=new WeakMap<App,Map<string,Draft>>();
const active=new WeakMap<App,Set<string>>();
export class DraftSlot {
  private key:string;
  private map:Map<string,Draft>;
  private warned=false;
  constructor(private app:App,kind:string){
    if(!sessions.has(app)) sessions.set(app,new Map());
    if(!active.has(app)) active.set(app,new Set());
    this.map=sessions.get(app)!;
    let i=0;
    do {this.key='fleeting-notes-capture:'+kind+':'+i++;} while(active.get(app)!.has(this.key));
    active.get(app)!.add(this.key);
  }
  read():Draft|undefined {
    try {
      const value=this.map.get(this.key) ?? this.app.loadLocalStorage?.(this.key);
      if(typeof value?.text==='string') return value;
    } catch {this.warn();}
  }
  write(value:Draft|null){
    if(value) this.map.set(this.key,value); else this.map.delete(this.key);
    try {this.app.saveLocalStorage?.(this.key,value);} catch {this.warn();}
  }
  private warn(){if(!this.warned)new Notice(L('无法访问本机草稿，请先复制正文','Local draft unavailable. Copy your text first.','無法存取本機草稿，請先複製正文'));this.warned=true;}
  release(){active.get(this.app)?.delete(this.key);}
}
export class QuickCapture extends Modal {
  private busy=false;
  private slot:DraftSlot;
  constructor(app:App,private journal:Journal){super(app);}
  onOpen(){
    this.slot=new DraftSlot(this.app,'quick');
    this.titleEl.setText(L('快速记录闪念','Quick capture','快速記錄閃念'));
    const input=this.contentEl.createEl('textarea',{cls:'fn-draft',attr:{placeholder:tr('view.placeholder')}});
    input.value=this.slot.read()?.text || '';
    input.oninput=()=>this.slot.write(input.value?{text:input.value}:null);
    const row=this.contentEl.createDiv({cls:'fn-tools'});
    row.createEl('small',{text:typeof this.app.saveLocalStorage==='function'?L('草稿保存在本机','Draft kept on this device','草稿保存在本機'):L('仅本次会话保留草稿','Session draft only','僅本次工作階段保留草稿')});
    const send=row.createEl('button',{cls:'mod-cta',text:tr('view.submit')});
    send.onclick=async()=>{
      if(this.busy||!input.value.trim())return;
      this.busy=input.readOnly=send.disabled=true;
      try {await this.journal.appendEntry(input.value.trim());}
      catch(e){new Notice(errorText(e));return;}
      finally {this.busy=input.readOnly=send.disabled=false;}
      this.slot.write(null);this.close();new Notice(L('已记录','Saved','已記錄'));
    };
    input.onkeydown=e=>{if(!e.isComposing && !e.repeat && (e.metaKey||e.ctrlKey)&&e.key==='Enter'){e.preventDefault();send.click();}};
    input.focus();
  }
  close(){if(!this.busy)super.close();}
  onClose(){this.slot?.release();this.contentEl.empty();}
}
