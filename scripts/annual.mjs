import assert from 'node:assert/strict';
import {buildSync} from 'esbuild';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
const entry=fileURLToPath(new URL('../src/journal.ts',import.meta.url));
const code=buildSync({entryPoints:[entry],write:false,bundle:true,format:'cjs',external:['obsidian']}).outputFiles[0].text;
class TFolder{}
class TFile{constructor(path,text){this.path=path;this.text=text;this.stat={mtime:1,size:text.length}}get name(){return this.path.split('/').pop()}}
const mod={exports:{}};new Function('module','require',code)(mod,()=>({TFile,TFolder}));
const {Journal}=mod.exports, year=new Date().getFullYear()-1;
const date=(month)=>new Date(year,month-1,1,13,14);
const src=process.env.JOURNAL_SAMPLE;
const months=Array.from({length:7},(_,i)=>`${year}-${String(i+6).padStart(2,'0')}`);
const corpus=months.map(s=>[s+'月复盘.md',src?readFileSync(join(src,s+'月复盘.md'),'utf8'):`## ${s}-01\n\n- 08:07:12\n    Test\n`]);
function fixture(){
 const files=new Map([['Notes',new TFolder()]]);
 const put=(p,t)=>{assert(!files.has(p));const f=new TFile(p,t);files.set(p,f);return f};
 const originals=corpus.map(([n,t])=>put('Notes/'+n,t));
 const vault={configDir:'.obsidian',getAbstractFileByPath:p=>files.get(p),getMarkdownFiles:()=>[...files.values()].filter(f=>f instanceof TFile&&f.name.endsWith('.md')),read:async f=>f.text,adapter:{exists:async p=>files.has(p)},createFolder:async p=>files.set(p,new TFolder()),create:async(p,t)=>put(p,t),rename:async(f,p)=>{assert(!files.has(p));files.delete(f.path);f.path=p;files.set(p,f)},process:async(f,fn)=>{f.text=fn(f.text);f.stat.mtime++}};
 const c={configured:true,storageFolder:'Notes',filePeriod:'month',template:'YYYY-MM月复盘',heading:'## YYYY-MM-DD',layout:'spaces',seconds:false};
 return {vault,files,originals,c,j:new Journal({vault},c),put};
}
const summary=rows=>rows.map(r=>[r.date,r.time,r.content]);
{
 const {j,files,vault,c}=fixture();assert.deepEqual(j.archiveYears(),[year]);
 const before=await j.getRecentEntries(), plan=await j.previewYear(year);assert.equal(files.size,8);
 await assert.rejects(j.previewYear(year+1));assert.equal(plan.count,before.length);
 const dir=await j.archiveYear(plan);assert.equal(JSON.parse(files.get(dir+'/snapshot.json').text).length,7);
 const reopened=new Journal({vault},c);const after=await reopened.getRecentEntries();
 assert(summary(before).every((v,i)=>JSON.stringify(v)===JSON.stringify(summary(after)[i]))&&before.length===after.length);
 assert.deepEqual(reopened.archiveYears(),[]);await assert.rejects(j.archiveYear(plan));
 assert.equal(reopened.destination(date(7)),plan.path);await reopened.appendEntry('extra',date(7));
 assert.equal((await reopened.getRecentEntries()).length,before.length+1);assert(!files.has('Notes/'+corpus[1][0]));
 assert.match(reopened.destination(new Date()),/月复盘\.md$/);
 console.log('PASS annual',plan.sources.length,plan.count,new Set(after.map(x=>x.date)).size,'dates; exact order, time, content; restart and backdate');
}
for(const name of [`${year}年复盘`,`${year}年度复盘`,`${year}年总结`,`${year}`,`个人成长记录-${year}`]){
 const {j,vault,files,c}=fixture(),p=await j.previewYear(year);assert(!p.text.includes('fleeting-notes:annual:'));
 await j.archiveYear(p);const annual=files.get(p.path),path='Notes/'+name+'.md';
 if(path!==p.path)await vault.rename(annual,path);
 for(const k of [...files.keys()])if(k.includes('Journal-backup'))files.delete(k);
 const fresh=new Journal({vault},c);assert.equal((await fresh.getRecentEntries()).length,p.count);
 await fresh.appendEntry('manual',date(7));assert(annual.text.includes('manual'));assert(!files.has('Notes/'+corpus[1][0]));
}
{
 const {j,files,put}=fixture(),p=await j.previewYear(year);await j.archiveYear(p);
 const other=put(`Notes/${year}年总结.md`,p.text),first=files.get(p.path);
 await assert.rejects(j.appendEntry('unexpected',date(7),async()=>null));
 assert(first.text===p.text&&other.text===p.text);
 await assert.rejects(j.appendEntry('unexpected',date(7),async()=>{other.text+='\nchanged';return other.path}));
 other.text=p.text;
 await j.appendEntry('selected',date(7),async choices=>{assert.equal(choices.length,2);return other.path});
 assert(first.text===p.text&&other.text.includes('selected'));
}
{
 const {j,files,put}=fixture(),p=await j.previewYear(year);await j.archiveYear(p);
 const f=files.get(p.path);f.text=`## ${year-1}-01-01\n- 09:00 wrong`;
 await assert.rejects(j.appendEntry('wrong year',date(7)));assert(!files.has('Notes/'+corpus[1][0]));
 f.text='<!-- legacy -->\n'+p.text;put(`Notes/${year}备份.md`,p.text);put(`Other/${year}.md`,p.text);
 await j.appendEntry('legacy',date(7));assert(f.text.includes('13:14'));
}
console.log('PASS marker-free merge, 5 names, backup removal, cancel, stale selection, conflict, invalid year, legacy');
for(const fault of ['existing','stale','bad snapshot','move','publish','wrong month','concurrent','changed template','malformed']){
 const {j,files,vault,originals,c,put}=fixture(),p=await j.previewYear(year);const move=vault.rename;
 if(fault==='existing')put(p.path,'unchanged');
 if(fault==='stale')originals[1].text+='\nchanged';
 if(fault==='bad snapshot')vault.read=async f=>f.name.endsWith('json')?'x':f.text;
 if(fault==='move'||fault==='publish')vault.rename=async(f,to)=>{if(to.includes('backup')&&fault==='move'&&f===originals[3]||fault==='publish'&&to===p.path)throw Error('io');return move(f,to)};
 if(fault==='wrong month')originals[0].text=originals[1].text;
 if(fault==='malformed')originals[0].text+='\n```\n';
 if(fault==='concurrent')vault.rename=async(f,to)=>{await move(f,to);if(f===originals[1])originals[4].text+='\nnew'};
 if(fault==='changed template')c.template='YYYY-MM';
 await assert.rejects(j.archiveYear(p));assert(!j.busy);for(const [i,[n]] of corpus.entries())assert(files.get('Notes/'+n)===originals[i]);assert.equal(files.get(p.path)?.text,fault==='existing'?'unchanged':undefined);
 console.log('PASS blocked:',fault);
}
