import { App, TFile } from "obsidian";
import { NoteManager, fenceMask } from "./note-manager";
import { FleetingNotesSettings as Config, RecentEntry, FilePeriod } from "./types";
import { I18N_LANG } from "./i18n";
export const L = (cn: string, en: string, tw = cn) =>
  I18N_LANG === "en" ? en : I18N_LANG === "zh-TW" ? tw : cn;
export const defaults = { day: "YYYY-MM-DD", week: "GGGG-[W]WW", month: "YYYY-MM", year: "YYYY" };
const pad = (n: number) => String(n).padStart(2, "0");
export const day = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const tokens = /\[W\]|YYYY|GGGG|MM|DD|WW/g;
function format(t: string, d: Date) {
  const th = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 4 - (d.getDay() || 7));
  const y = th.getFullYear(),
    w = 1 + Math.floor(Math.round((+th - +new Date(y, 0, 1)) / 86400000) / 7);
  const values = {
    "[W]": "W",
    GGGG: String(y),
    WW: pad(w),
    YYYY: String(d.getFullYear()),
    MM: pad(d.getMonth() + 1),
    DD: pad(d.getDate()),
  };
  return t.replace(tokens, (k) => values[k]);
}
function fail(): never {
  throw Error(
    L(
      "文件或设置已变化，或记录边界不明确。请刷新并检查原文。",
      "File or settings changed, or ambiguous record. Refresh and check the source.",
      "檔案或設定已變更，或記錄邊界不明。請重新整理並檢查原文。",
    ),
  );
}
function invalid(): never {
  throw Error(
    L(
      "请检查相对路径、日期标题和文件名中的周期标记。",
      "Check the relative path, heading and period tokens.",
      "請檢查相對路徑、日期標題與檔名中的週期標記。",
    ),
  );
}
export function pattern(c: Config) {
  return JSON.stringify([c.storageFolder,c.filePeriod,c.template || defaults[c.filePeriod]]);
}
// Filenames only: never silently redirect a write to a guessed journal.
export function alternative(v: Pick<App["vault"],"configDir"|"getMarkdownFiles"|"getAbstractFileByPath">, c: Config, d: Date) {
  const path = target(c,d,v.configDir);
  const folder = c.storageFolder ? c.storageFolder + "/" : "";
  if (c.configured && v.getAbstractFileByPath(path)) return;
  const plain = (c.template || defaults[c.filePeriod]) === defaults[c.filePeriod];
  let previous: string | undefined;
  for (const f of v.getMarkdownFiles()) {
    if (f.path === path || !f.path.startsWith(folder) || backup(f.path)) continue;
    const rel = f.path.slice(folder.length);
    if (!rel.split("/").slice(0,-1).every(x=>/^\d{4}年?(?:-\d{2})?$/.test(x))) continue;
    const g = infer(f.name);
    if (!g || g.filePeriod !== c.filePeriod) continue;
    if (f.name === format(g.template,d) + ".md") return f.path;
    if (plain && rel === f.name && g.template !== defaults[c.filePeriod]) previous = f.path;
  }
  return previous;
}
export function target(c: Config, d: Date, dir = ".obsidian") {
  const t = c.template || defaults[c.filePeriod],
    parts: string[] = t?.match(tokens) || [];
  const want = defaults[c.filePeriod]?.match(tokens)?.filter((x) => x !== "[W]");
  if (
    !want ||
    !Number.isFinite(+d) ||
    want.some((x) => !parts.includes(x)) ||
    parts.some((x) => x !== "[W]" && !want.includes(x)) ||
    /\.md$/i.test(t)
  )
    invalid();
  if (c.heading && !/^#{1,6} YYYY([-./年])MM[-./月]DD日?$/.test(c.heading)) invalid();
  const path = (c.storageFolder ? c.storageFolder + "/" : "") + format(t, d) + ".md";
  if (
    path
      .split("/")
      .some(
        (s) =>
          !s ||
          s.startsWith(".") ||
          s.trim() !== s ||
          /[. ]$|[\\:*?"<>|#\[\]\x00-\x1f]|^(con|prn|aux|nul|com\d|lpt\d)(\.|$)/i.test(s),
      ) ||
    path.toLowerCase().startsWith(dir.toLowerCase() + "/") ||
    backup(path)
  )
    invalid();
  return path;
}
const backup = (p: string) =>
  /(备份|備份|冲突|衝突|副本|backup|conflict|\.bak\.|\(\d+\)\.md$|\bcopy\b)/i.test(p);
export function infer(name: string) {
  const base = name.replace(/\.md$/i, "");
  const m = base.match(/(?:19|20)\d\d(?:(?:-?W\d\d)|(?:[-.年]?\d\d(?:[-.月]?\d\d)?))?/i);
  if (!m) return null;
  const raw = m[0],
    week = /W/i.test(raw),
    n = raw.replace(/\D/g, "").length;
  const period: FilePeriod = week ? "week" : n === 8 ? "day" : n === 6 ? "month" : "year";
  let k = 0;
  const keys = week ? ["GGGG", "WW"] : ["YYYY", "MM", "DD"];
  const template = base.replace(raw, raw.replace(/\d{4}|\d\d/g, () => keys[k++]).replace(/W(?=WW)/, "[W]"));
  return { filePeriod: period, template };
}
function matches(name: string, t: string) {
  const pat = t
    .split(/(\[W\]|YYYY|GGGG|MM|DD|WW)/)
    .map((x) =>
      x === "[W]"
        ? "W"
        : /^(YYYY|GGGG)$/.test(x)
          ? "\\d{4}"
          : /^(MM|DD|WW)$/.test(x)
            ? "\\d{2}"
            : x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
    )
    .join("");
  return new RegExp("^" + pat + "\\.md$", "i").test(name);
}
const header = /^ {0,3}(#{1,6})[ \t]+(\d{4})([-./年])(\d{1,2})([-./月])(\d{1,2})(日?)(?=\s|$)/;
const stamp = /^- ([01]?\d|2[0-3]):([0-5]\d)(:[0-5]\d)?(?:[ \t]+(.*))?$/;
interface Row extends RecentEntry {
  end: number;
  indent: string;
  inline: boolean;
  unsafe: boolean;
}
export function parse(text: string, filePath: string) {
  const lines = text.replace(/^\uFEFF/, "").split(/\r?\n/),
    { mask, openLine } = fenceMask(lines);
  const broken =
    openLine >= 0 || (/^---\s*$/.test(lines[0]) && !lines.slice(1).some((s) => /^---\s*$/.test(s)));
  const rows: Row[] = [],
    heads = new Map<string, number[]>(),
    occ = new Map<string, number>();
  let date = "",
    heading = "";
  for (let i = 0; i < lines.length; i++) {
    if (mask[i]) continue;
    const s = lines[i],
      h = s.match(header);
    if (/^ {0,3}#{1,6}(\s|$)/.test(s)) date = "";
    if (h) {
      date = `${h[2]}-${pad(+h[4])}-${pad(+h[6])}`;
      if (day(new Date(date + "T12:00:00")) !== date) {
        date = "";
        continue;
      }
      heading = h[1] + " YYYY" + h[3] + "MM" + h[5] + "DD" + h[7];
      if (!heads.has(date)) heads.set(date, []);
      heads.get(date).push(i);
      continue;
    }
    const m = s.match(stamp);
    if (!m || !date) continue;
    let end = i + 1,
      j = end;
    while (j < lines.length) {
      if (!lines[j].trim()) {
        j++;
        continue;
      }
      if (!/^(\t| {2})/.test(lines[j])) break;
      end = ++j;
    }
    const body = lines.slice(i + 1, end),
      indent = body.find((l) => l.trim())?.match(/^(\t| {4}| {2})/)?.[1] || "    ";
    const inline = !!m[4],
      content = [
        ...(inline ? [m[4]] : []),
        ...body.map((l) => (l.startsWith(indent) ? l.slice(indent.length) : l)),
      ].join("\n");
    if (!content.trim()) continue;
    const time = pad(+m[1]) + ":" + m[2] + (m[3] || ""),
      key = JSON.stringify([date, time, content]);
    const unsafe =
      broken ||
      body.some((l) => l.trim() && !l.startsWith(indent)) ||
      !!(lines[end]?.trim() && !/^(?:[-*+] |#{1,6} )/.test(lines[end]));
    rows.push({
      date,
      time,
      content,
      filePath,
      line: i,
      end,
      indent,
      inline,
      unsafe,
      occurrence: occ.get(key) || 0,
    });
    occ.set(key, (occ.get(key) || 0) + 1);
    i = end - 1;
  }
  return { rows, lines, heads, heading, broken, mask };
}
function encode(time: string, content: string, inline: boolean, indent: string, eol: string) {
  if (!content.trim()) fail();
  const b = content.replace(/\r\n/g, "\n").split("\n");
  return ["- " + time + (inline && b[0].trim() ? " " + b.shift() : ""), ...b.map((l) => indent + l)].join(
    eol,
  );
}
export function append(text: string, path: string, c: Config, d: Date, body: string) {
  if (text.startsWith("\uFEFF")) return "\uFEFF" + append(text.slice(1), path, c, d, body);
  const doc = parse(text, path),
    date = day(d),
    ids = doc.heads.get(date) || [],
    eol = text.includes("\r\n") ? "\r\n" : "\n";
  if (doc.broken || ids.length > 1 || (!doc.heads.size && text.trim())) fail();
  const time = pad(d.getHours()) + ":" + pad(d.getMinutes()) + (c.seconds ? ":" + pad(d.getSeconds()) : "");
  let pos = doc.lines.length;
  if (ids.length) {
    pos = ids[0] + 1;
    while (pos < doc.lines.length && (doc.mask[pos] || !/^ {0,3}#{1,6}(\s|$)/.test(doc.lines[pos]))) pos++;
  }
  while (pos > 0 && !doc.lines[pos - 1].trim()) pos--;
  const off = text
      .split("\n")
      .slice(0, pos)
      .reduce((a, l) => a + l.length + 1, 0),
    left = text.slice(0, off),
    right = text.slice(off);
  const head = ids.length
    ? ""
    : (left.trim() ? eol : "") + format(c.heading || "## YYYY-MM-DD", d) + eol + eol;
  const next =
    left +
    (left && !left.endsWith("\n") ? eol : "") +
    head +
    encode(time, body, c.layout === "inline", c.layout === "tab" ? "\t" : "    ", eol) +
    eol +
    right;
  const check = parse(next, path);
  const added = check.rows.findIndex(
    (r) =>
      r.date === date &&
      r.time === time &&
      r.content === body &&
      r.line === pos + (head ? head.split(eol).length - 1 : 0),
  );
  if (added < 0 || check.rows.length !== doc.rows.length + 1) fail();
  check.rows.splice(added, 1);
  if (
    doc.rows.some(
      (r, i) =>
        r.date !== check.rows[i].date || r.time !== check.rows[i].time || r.content !== check.rows[i].content,
    )
  )
    fail();
  return next;
}
export class Journal extends NoteManager {
  private cache = new Map<
    string,
    { file: TFile; text: string; doc: ReturnType<typeof parse>; stamp: string }
  >();
  private source = new WeakMap<
    RecentEntry,
    { file: TFile; text: string; key: string; row: Row; path: string }
  >();
  private last?: { file: TFile; path: string; before: string; after: string; key: string };
  private generation = 0;
  busy = false;
  closed = false;
  constructor(
    private host: App,
    private cfg: Config,
  ) {
    super(host, cfg);
  }
  private key() {
    const { displayRange, compact, ascending, quickRibbon, ...rest } = this.cfg;
    return JSON.stringify(rest);
  }
  clear(path?: string) {
    this.generation++;
    if (path) this.cache.delete(path);
    else this.cache.clear();
  }
  private files(c: Config, scan = false) {
    const prefix = c.storageFolder ? c.storageFolder + "/" : "";
    return this.host.vault.getMarkdownFiles().filter((f) => {
      if (!f.path.startsWith(prefix) || backup(f.path)) return false;
      const rel = f.path.slice(prefix.length),
        parts = rel.split("/");
      const dateTree = parts.slice(0, -1).every((x) => /^\d{4}年?(?:-\d{2})?$/.test(x));
      return (
        (dateTree &&
          !!infer(f.name) &&
          (scan || !!prefix || Object.values(defaults).some((t) => matches(rel, t)))) ||
        [c.template || defaults[c.filePeriod], ...(c.history || [])].some((t) => matches(rel, t))
      );
    });
  }
  private async load(f: TFile) {
    const p = f.path,
      stamp = f.stat.mtime + ":" + f.stat.size,
      old = this.cache.get(p);
    if (old?.file === f && old.stamp === stamp) return old.doc;
    const gen = this.generation,
      text = await this.host.vault.read(f),
      doc = parse(text, p);
    if (gen === this.generation && p === f.path) this.cache.set(p, { file: f, text, doc, stamp });
    return doc;
  }
  async detect(c: Config) {
    const groups = new Map<string, any>();
    for (const f of this.files(c, true)) {
      const guess = infer(f.name);
      if (!guess) continue;
      const doc = await this.load(f);
      if (!doc.rows.length || doc.broken) continue;
      const r = doc.rows.reduce((a,b) => a.date + a.time > b.date + b.time ? a : b);
      const folder = f.path.slice(c.storageFolder ? c.storageFolder.length + 1 : 0, -f.name.length);
      const prefix = folder
        .split("/")
        .map((seg) =>
          seg
            .replace(/^\d{4}(?=年?$|-)/, guess.filePeriod === "week" ? "GGGG" : "YYYY")
            .replace(/-\d{2}$/, "-MM"),
        )
        .join("/");
      const template = prefix + guess.template;
      const group = groups.get(template) || { ...guess, template, count: 0, files: 0, latest: "" };
      group.count += doc.rows.length;
      group.files++;
      if (group.latest < r.date)
        Object.assign(group, {
          latest: r.date,
          heading: (()=>{
            const line=doc.heads.get(r.date)?.filter(i=>i<r.line).pop();
            const h=line===undefined?null:doc.lines[line].match(header);
            return h ? h[1]+" YYYY"+h[3]+"MM"+h[5]+"DD"+h[7] : doc.heading;
          })(),
          layout: r.inline ? "inline" : r.indent === "\t" ? "tab" : "spaces",
          seconds: r.time.length > 5,
        });
      groups.set(template, group);
    }
    return [...groups.values()].sort((a, b) => b.count - a.count);
  }
  async getRecentEntries() {
    const key = this.key(),
      out: RecentEntry[] = [],
      files = this.files(this.cfg);
    for (let i = 0; i < files.length; i += 6) {
      await Promise.all(
        files.slice(i, i + 6).map(async (f) => {
          const path = f.path,
            doc = await this.load(f),
            cache = this.cache.get(path);
          if (cache?.doc !== doc || key !== this.key()) return;
          for (const row of doc.rows) {
            const entry = { ...row };
            this.source.set(entry, { file: f, text: cache.text, key, row, path });
            out.push(entry);
          }
        }),
      );
    }
    return out.sort(
      (a, b) =>
        b.date.localeCompare(a.date) ||
        b.time.localeCompare(a.time) ||
        a.filePath.localeCompare(b.filePath) ||
        b.line - a.line,
    );
  }
  async parseEntriesFromFile(file: TFile, entries: RecentEntry[]) {
    entries.push(...(await this.load(file)).rows);
  }
  private guard(key: string) {
    if (this.busy || this.closed || key !== this.key()) fail();
  }
  private async change(
    file: TFile,
    path: string,
    key: string,
    fn: (text: string) => string,
    remember = true,
  ) {
    const v = this.host.vault;
    let before = "",
      after = "";
    const check = () => {
      this.guard(key);
      if (file.path !== path || v.getAbstractFileByPath(path) !== file) fail();
    };
    check();
    await v.process(file, (text) => {
      check();
      before = text;
      after = fn(text);
      return after;
    });
    this.clear(path);
    this.last = remember ? { file, path, before, after, key } : undefined;
  }
  // Annual archives are deliberately limited to flat monthly templates.
  private yearInfo(year: number) {
    const c = this.cfg, v = this.host.vault;
    const template = c.template || defaults.month;
    if (!Number.isInteger(year) || year < 1900 || year >= new Date().getFullYear() ||
        c.filePeriod !== "month" || template.includes("/")) invalid();
    const yearly = template === "YYYY-MM月复盘" ? "YYYY年复盘" : "YYYY";
    const path = target({...c,filePeriod:"year",template:yearly},new Date(year,0,1),v.configDir);
    const folder = (c.storageFolder ? c.storageFolder + "/" : "") + "Journal-backup/" + year;
    return {path,folder};
  }
  // Only consider year-only names in the configured folder, never nested backups.
  private annualCandidates(year:number) {
    const c=this.cfg;
    if (!c.configured || c.filePeriod!=="month" || c.template?.includes("/") ||
        year<1900 || year>=new Date().getFullYear()) return [];
    const prefix=c.storageFolder?c.storageFolder+"/":"";
    return this.host.vault.getMarkdownFiles().filter(f=>{
      if (f.path!==prefix+f.name || backup(f.path) || infer(f.name)?.filePeriod!=="year") return false;
      // At vault root only use names the normal reader would also display.
      if (!prefix && !matches(f.name,defaults.year) && !c.history?.some(t=>matches(f.name,t))) return false;
      const nums=f.name.match(/\d+/g);
      return nums?.length===1 && nums[0]===String(year);
    }).sort((a,b)=>a.path.localeCompare(b.path));
  }
  private async validatedAnnual(year:number, files:TFile[]) {
    const valid:{path:string;file:TFile;text:string}[]=[];
    for(const file of files){
      const path=file.path, text=await this.host.vault.read(file);
      if(file.path!==path || this.host.vault.getAbstractFileByPath(path)!==file) fail();
      const doc=parse(text,path);
      if (!doc.rows.length || doc.broken || doc.rows.some(r=>r.unsafe || !r.date.startsWith(year+"-"))) continue;
      if ([...doc.heads].some(([date,ids])=>!date.startsWith(year+"-")||ids.length!==1)) continue;
      const stamps=new Set(doc.rows.map(r=>r.line));
      if(doc.lines.some((line,i)=>!doc.mask[i] && (
        (/^\s*[-*+]\s+\d{1,2}:\d\d/.test(line)&&!stamps.has(i)) ||
        (/^ {0,3}#{1,6}\s+\d{4}[-./年]\d/.test(line)&&!header.test(line))))) continue;
      valid.push({file,path,text});
    }
    return valid;
  }
  archiveYears() {
    const c=this.cfg, years=new Set<number>();
    if (!c.configured || c.filePeriod!=="month" || c.template?.includes("/")) return [];
    const prefix=c.storageFolder ? c.storageFolder + "/" : "";
    for (const f of this.host.vault.getMarkdownFiles()) {
      if (f.path!==prefix+f.name || !matches(f.name,c.template || defaults.month)) continue;
      for (const part of f.name.match(/(?:19|20)\d\d/g) || []) {
        const year=Number(part);
        if (year>=new Date().getFullYear()) continue;
        if (Array.from({length:12},(_,i)=>target(c,new Date(year,i,1),this.host.vault.configDir)).includes(f.path)) years.add(year);
      }
    }
    return [...years].sort((a,b)=>b-a);
  }
  async previewYear(year:number) {
    const key=this.key();this.guard(key);
    const v=this.host.vault, c=this.cfg, info=this.yearInfo(year);
    if (!c.configured || v.getAbstractFileByPath(info.path)) throw Error(L("年度文件已存在或目录未确认，不会覆盖。","Year file exists or folder is unconfirmed. Nothing overwritten.","年度檔案已存在或目錄未確認，不會覆蓋。"));
    if ((await this.validatedAnnual(year,this.annualCandidates(year))).length)
      throw Error(L("发现同年归档，请先核对，未合并。","An archive for that year already exists. Review before merging.","發現同年歸檔，請先核對，未合併。"));
    const sources:{file:TFile;path:string;text:string}[]=[];
    const rows:Row[]=[];
    for(let i=0;i<12;i++) {
      const date=new Date(year,i,1), path=target(c,date,v.configDir), file=v.getAbstractFileByPath(path);
      if (!file) continue;
      if (!(file instanceof TFile) || file.path!==path) fail();
      const text=await v.read(file), doc=parse(text,path), month=day(date).slice(0,7);
      this.guard(key);
      if (doc.broken || !doc.rows.length || /^\uFEFF?---\s*$/m.test(text.split(/\r?\n/,1)[0]) ||
          doc.rows.some(r=>r.unsafe || !r.date.startsWith(month)) ||
          [...doc.heads].some(([date,ids])=>!date.startsWith(month)||ids.length!==1) ||
          doc.lines.some((line,n)=>/^\s*[-*+]\s+\d{1,2}:\d\d/.test(line)&&!doc.rows.some(r=>r.line===n)))
        throw Error(L("记录日期或格式需检查：","Review dates or format: ","記錄日期或格式需檢查：")+path);
      sources.push({file,path,text});rows.push(...doc.rows);
    }
    if (!sources.length) fail();
    const text=sources.map(s=>s.text.replace(/^\uFEFF/,"")).join("\n\n");
    const doc=parse(text,info.path);
    if (doc.broken || doc.rows.length!==rows.length || doc.rows.some((r,i)=>r.unsafe || r.date!==rows[i].date || r.time!==rows[i].time || r.content!==rows[i].content)) fail();
    return {...info,year,key,sources,text,count:rows.length};
  }
  archiveYear(plan:Awaited<ReturnType<Journal["previewYear"]>>) {
    return this.enqueueWrite(async()=>{
      this.guard(plan.key);
      const next=await this.previewYear(plan.year);
      this.guard(plan.key);
      if (next.path!==plan.path || next.text!==plan.text || next.sources.length!==plan.sources.length ||
          next.sources.some((s,i)=>s.file!==plan.sources[i].file || s.text!==plan.sources[i].text || s.path!==plan.sources[i].path)) fail();
      const v=this.host.vault, {folder,path,text,sources}=next;
      const batch=folder+"/"+Date.now();
      const moved:typeof sources=[];
      const check=()=>{if(this.closed || plan.key!==this.key()) fail();};
      const verify=async(f:TFile,p:string,expected:string)=>{
        if(await v.read(f)!==expected || f.path!==p || v.getAbstractFileByPath(p)!==f) fail();
      };
      const assertFree=async(p:string)=>{if(v.getAbstractFileByPath(p)||await v.adapter.exists(p)) fail();check();};
      this.busy=true;
      try {
        await assertFree(path);
        await assertFree(batch);
        await this.ensureDirectoryExists(batch);
        const snapshot=JSON.stringify(sources.map(({path,text})=>({path,text})));
        const copyPath=batch+"/snapshot.json";
        await assertFree(copyPath);
        const copy=await v.create(copyPath,snapshot);
        await verify(copy,copyPath,snapshot);
        const stage=batch+"/merged.md.bak";
        await assertFree(stage);
        const merged=await v.create(stage,text);
        await verify(merged,stage,text);
        for(const s of sources){
          const dest=batch+"/"+s.file.name;
          await assertFree(dest);
          await verify(s.file,s.path,s.text);check();
          moved.push(s);
          await v.rename(s.file,dest);
          await verify(s.file,dest,s.text);
        }
        for(const s of moved) await verify(s.file,batch+"/"+s.path.split("/").pop(),s.text);
        await verify(merged,stage,text);
        await assertFree(path);
        for(let i=0;i<12;i++)if(v.getAbstractFileByPath(target(this.cfg,new Date(plan.year,i,1),v.configDir)))fail();
        if ((await this.validatedAnnual(plan.year,this.annualCandidates(plan.year))).length) fail();
        check();
        await v.rename(merged,path);
        await verify(merged,path,text);
        this.last=undefined;
        return batch;
      } catch(e) {
        let partial=!!v.getAbstractFileByPath(path);
        if (!partial) for(const s of moved.reverse()) {
          try {
            if(s.file.path===s.path) continue;
            if(s.file.path!==batch+"/"+s.path.split("/").pop() || v.getAbstractFileByPath(s.path) || await v.adapter.exists(s.path)) fail();
            await v.rename(s.file,s.path);
            await verify(s.file,s.path,s.text);
          } catch {partial=true;}
        }
        throw Error((partial?L("归档中断，请核对原目录与备份：","Interrupted. Check source and backup: ","歸檔中斷，請核對原目錄與備份："):L("归档停止，原文件仍在原目录。请检查：","Stopped. Originals remain in place. Check: ","歸檔停止，原檔仍在原目錄。請檢查："))+batch+" · "+String(e));
      } finally {this.busy=false;this.clear();}
    });
  }
  destination(d: Date) {
    const c = this.cfg,
      path = target(c, d, this.host.vault.configDir);
    const candidates=this.annualCandidates(d.getFullYear());
    if (candidates.length && !this.host.vault.getAbstractFileByPath(path)) {
      // Synchronous attachment context only. The write itself validates the full text.
      return candidates.length===1 ? candidates[0].path : path;
    }
    if (!c.configured || c.confirmedPattern !== pattern(c)) {
      const other = alternative(this.host.vault,c,d);
      if (other)
        throw Error(
          L(
            "请先在设置中识别并确认归档文件名。",
            "Detect and confirm the archive in settings first.",
            "請先在設定中辨識並確認歸檔檔名。",
          ) + " " + path + " ↔ " + other,
        );
    }
    return path;
  }
  async ensureCurrentFile() {
    const key = this.key();
    return this.enqueueWrite(async () => {
      this.guard(key);
      const path = this.destination(new Date());
      await this.ensureDirectoryExists(path.split("/").slice(0, -1).join("/"));
      this.guard(key);
      const file = this.host.vault.getAbstractFileByPath(path);
      if (file && !(file instanceof TFile)) fail();
      return file instanceof TFile ? file : await this.host.vault.create(path, "");
    });
  }
  async appendEntry(content: string, d = new Date(), choose?:(paths:string[])=>Promise<string|null>) {
    const key = this.key(),
      date = new Date(+d);
    return this.enqueueWrite(async () => {
      this.guard(key);
      const v=this.host.vault, year=date.getFullYear(), monthly=target(this.cfg,date,v.configDir);
      const candidates=this.annualCandidates(year);
      const monthlyFile=v.getAbstractFileByPath(monthly);
      if (candidates.length) {
        const paths=candidates.map(f=>f.path);
        const valid=await this.validatedAnnual(year,candidates);
        this.guard(key);
        if (!valid.length && !monthlyFile) throw Error(L("年度文件的日期或格式不匹配，未写入。","Annual file dates or format do not match. Nothing saved.","年度檔案的日期或格式不符，未寫入。"));
        if (valid.length) {
          const options=valid.map(f=>f.path);
          if(monthlyFile instanceof TFile) options.push(monthly);
          if(monthlyFile && !(monthlyFile instanceof TFile)) fail();
          const path=options.length===1?options[0]:await choose?.(options);
          if (!path || !options.includes(path)) throw Error(L("未选择文件，草稿已保留。","No file selected. Draft kept.","未選擇檔案，草稿已保留。"));
          this.guard(key);
          const chosen=valid.find(f=>f.path===path);
          const file=chosen?.file || monthlyFile;
          if (!(file instanceof TFile)) fail();
          return this.change(file,path,key,t=>{
            const current=this.annualCandidates(year);
            if (current.length!==paths.length || current.some((f,i)=>f!==candidates[i] || f.path!==paths[i]) ||
                v.getAbstractFileByPath(monthly)!==monthlyFile || (chosen && chosen.text!==t)) fail();
            return append(t,path,this.cfg,date,content);
          });
        }
      }
      const path=this.destination(date);
      if (path!==monthly) fail();
      const file=v.getAbstractFileByPath(path);
      if (file instanceof TFile) return this.change(file,path,key,t=>append(t,path,this.cfg,date,content));
      if (file) fail();
      const after = append("", path, this.cfg, date, content);
      await this.ensureDirectoryExists(path.split("/").slice(0, -1).join("/"));
      this.guard(key);
      if (this.annualCandidates(year).length || this.destination(date)!==path) fail();
      const created = await v.create(path, after);
      this.clear(path);
      this.last = { file: created, path, key, before: "", after };
    });
  }
  edit(entry: RecentEntry, value: string | null) {
    return this.enqueueWrite(async () => {
      const s = this.source.get(entry);
      if (!s || s.row.unsafe) fail();
      const { file, text, path, row, key } = s;
      await this.change(file, path, key, (current) => {
        if (current !== text) fail();
        const lines = text.split("\n"),
          eol = lines[row.line].endsWith("\r") ? "\r\n" : "\n";
        const replacement =
          value === null
            ? []
            : [
                encode(row.time, value, row.inline, row.indent, eol) +
                  (lines[row.end - 1].endsWith("\r") ? "\r" : ""),
              ];
        lines.splice(row.line, row.end - row.line, ...replacement);
        const next = lines.join("\n");
        const expected = parse(text, path).rows.flatMap((r) =>
          r.line !== row.line ? [r] : value === null ? [] : [{ ...r, content: value }],
        );
        const summary = (rs: Row[]) => JSON.stringify(rs.map((r) => [r.date, r.time, r.content]));
        if (summary(expected) !== summary(parse(next, path).rows)) fail();
        return next;
      });
    });
  }
  get canUndo() {
    return !!this.last && this.last.key === this.key();
  }
  undo() {
    const token = this.last;
    return this.enqueueWrite(async () => {
      if (!token || token !== this.last) fail();
      await this.change(
        token.file,
        token.path,
        token.key,
        (t) => {
          if (t !== token.after) fail();
          return token.before;
        },
        false,
      );
    });
  }
}
