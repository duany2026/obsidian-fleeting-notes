import { App, Notice, TFile, TFolder, normalizePath } from "obsidian";
import { FleetingNotesSettings, RecentEntry } from "./types";
import { errorText, tr } from "./i18n";

function dayHeader(line: string): string | null {
  const match = line.match(/^ {0,3}##[ \t]+(\d{4})-(\d{1,2})-(\d{1,2})(?=\s|$)/);
  return match ? `${match[1]}-${match[2].padStart(2, "0")}-${match[3].padStart(2, "0")}` : null;
}

// 非日期的 H1/H2 标题是日期分区的边界（H3 及更深标题仍留在当天分区内）。
const HEADING_BOUNDARY = /^ {0,3}#{1,2}(?=[ \t]|\r?$)/;
// 时间条目行允许小时不补零（如 9:05），避免与补零日期一致支持手工编辑。
const TIME_ITEM = /^- (\d{1,2}):(\d{2})(?=[ \t]|\r?$)/;
const FM_OPENER = /^\uFEFF?---[ \t]*\r?$/;

function isFrontmatterOpener(line: string): boolean {
  return FM_OPENER.test(line || "");
}

function isSyncConflictCopy(name: string): boolean {
  return /\s\d+\.md$/i.test(name) || /\s*\(\d+\)\.md$/i.test(name) || /\.sync-conflict-/i.test(name);
}

// 与 Obsidian 的判定一致：首行恰好是 --- 才算属性区开始，结束于下一行行首的 ---（排除 ---- 等分隔线）。
// Obsidian 不校验 YAML 内容是否合法（无效属性同样整块隐藏），... 也不是结束标记。
function frontmatterEnd(lines: string[]) {
  if (!isFrontmatterOpener(lines[0])) return -1;
  for (let i = 1; i < lines.length; i++) {
    if (/^---[ \t]*\r?$/.test(lines[i])) return i;
  }
  return -1;
}

// 列表项起始行：至多 3 空格缩进 + 列表标记 + 空格（或行尾）。
const LIST_ITEM = /^ {0,3}(?:[-*+]|\d{1,9}[.)])(?:\s|$)/;

// 围栏是否位于列表项内部：向前找最近的非空行，遇到列表项起始行即在列表项内；
// 遇到缩进比围栏浅的非空行说明围栏在顶层（顶层围栏的内容不要求保持缩进）。
function fenceInListItem(lines: string[], openIdx: number, start: number, fenceIndent: number) {
  for (let k = openIdx - 1; k >= start; k--) {
    const raw = lines[k].replace(/\r$/, "");
    if (!raw.trim()) continue;
    if (LIST_ITEM.test(raw)) return true;
    const indent = raw.match(/^[ \t]*/)![0].replace(/\t/g, "    ").length;
    if (indent < fenceIndent) return false;
  }
  return false;
}

export function fenceMask(lines: string[]) {
  const fmEnd = frontmatterEnd(lines);
  if (fmEnd === -1 && isFrontmatterOpener(lines[0])) {
    // 未闭合属性区整体视为属性区，防止 YAML 内的示例标题/时间行被当成闪念。
    return { mask: new Array(lines.length).fill(true), openLine: -1, marker: "" };
  }
  const start = fmEnd + 1;
  const mask = new Array(lines.length).fill(false);
  mask.fill(true, 0, start);
  let openLine = -1;
  let marker = "";
  let fenceIndent = 0;
  let inList = false;
  for (let i = start; i < lines.length; i++) {
    // Tab 缩进是闪念正文，里面粘贴的围栏不能改变归档的分区。
    const raw = lines[i].replace(/\r$/, "");
    const match = raw.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);
    if (openLine >= 0) {
      if (match && match[1].startsWith(marker) && !match[2].trim()) {
        mask[i] = true;
        openLine = -1;
        continue;
      }
      const indent = raw.match(/^[ \t]*/)![0].replace(/\t/g, "    ").length;
      // 只有列表项里的缩进围栏才随列表项结束而隐式闭合：更浅缩进的正文行已经结束列表项。
      // 顶层围栏（可带至多 3 空格缩进）的内容不要求保持缩进，dedent 不能让它闭合，
      // 否则围栏里的 flush-left 标题会被当成围栏外，新闪念会被写进代码块。
      if (inList && raw.trim() && indent < fenceIndent) {
        // 该行本身不属于围栏内容（可能是后一天的日期标题），不能遮罩；
        // 它也可能是一个新的顶层围栏 opener，落到下面重新判定。
        openLine = -1;
      } else {
        mask[i] = true;
        continue;
      }
    }
    if (match && !(match[1][0] === "`" && match[2].includes("`"))) {
      marker = match[1];
      openLine = i;
      fenceIndent = raw.match(/^ */)![0].length;
      inList = fenceInListItem(lines, i, start, fenceIndent);
      mask[i] = true;
    }
  }
  return { mask, openLine, marker };
}

function applyFleetingAppend(existing: string, todayStr: string, entry: string): string {
  const eol = existing.includes("\r\n") ? "\r\n" : "\n";
  const entryEol = eol === "\n" ? entry : entry.split("\n").join(eol);
  const lines = existing.split("\n");
  if (frontmatterEnd(lines) === -1 && isFrontmatterOpener(lines[0])) {
    // 属性区未闭合时先补齐闭栏再写正文，否则新闪念会落进 YAML 里被属性面板隐藏。
    const trimmed = existing.replace(/(?:\r?\n)+$/, "");
    return trimmed + eol + "---" + eol + eol + `## ${todayStr}` + eol + eol + entryEol + eol;
  }
  const { mask, openLine, marker } = fenceMask(lines);
  let headerIdx = -1;
  for (let i = 0; i < lines.length; i++) {
    if (!mask[i] && dayHeader(lines[i]) === todayStr) {
      headerIdx = i;
      break;
    }
  }
  let insertIdx = openLine < 0 ? lines.length : openLine;
  if (headerIdx !== -1) {
    for (let j = headerIdx + 1; j < insertIdx; j++) {
      if (!mask[j] && HEADING_BOUNDARY.test(lines[j])) {
        insertIdx = j;
        break;
      }
    }
  }
  // 缩进围栏紧跟新列表项时会嵌入该项，改在原代码块末尾补齐闭栏。
  if (insertIdx === openLine && lines[openLine].startsWith("  ")) {
    const closing = lines[openLine].slice(0, lines[openLine].indexOf(marker)) + marker;
    const separator = existing.endsWith("\n") ? "" : eol;
    const header = headerIdx < 0 ? eol + `## ${todayStr}` + eol + eol : "";
    return existing + separator + closing + eol + header + entryEol + eol;
  }
  const before = lines.slice(0, insertIdx).join("\n").replace(/(?:\r?\n)*\r?$/, "");
  const rest = lines.slice(insertIdx).join("\n");
  const header = headerIdx < 0 ? (before ? eol : "") + `## ${todayStr}` + eol + eol : "";
  const separatorBeforeRest = rest ? eol : "";
  return (before ? before + eol : "") + header + entryEol + eol + separatorBeforeRest + rest;
}

export class NoteManager {
	private app: App;
	private settings: FleetingNotesSettings;
	private persistSettings: (() => void) | null;
	private currentFilePathCache: string | null;
	private currentFilePathCacheKey: string | null;
	private writeQueue: Promise<void>;
	private _acceptedFallbackNames: Set<string>;
	private _selfWriteExpiries: Map<string, number>;
	private static readonly SELF_WRITE_TTL_MS = 2000;

  constructor(app: App, settings: FleetingNotesSettings, persistSettings?: () => void) {
    this.app = app;
    this.settings = settings;
    this._acceptedFallbackNames = new Set(Array.isArray(settings.acceptedFallbackNames) ? settings.acceptedFallbackNames : []);
    this.persistSettings = persistSettings || null;
    this.currentFilePathCache = null;
    this.currentFilePathCacheKey = null;
    this.writeQueue = Promise.resolve();
    this._selfWriteExpiries = new Map();
  }
  // 自写回声登记带有效期：不依赖同步返回时序，异步到达的 modify/create 回声也能被消费一次；
  // 未被消费的标记到期自动失效，后续外部手工编辑不会被误吞。
  _markSelfWrite(path: string, nowMs = Date.now()) {
    for (const [p, exp] of this._selfWriteExpiries) {
      if (exp <= nowMs) this._selfWriteExpiries.delete(p);
    }
    this._selfWriteExpiries.set(path, nowMs + NoteManager.SELF_WRITE_TTL_MS);
  }
  _clearSelfWrite(path: string) {
    this._selfWriteExpiries.delete(path);
  }
  consumeSelfWrite(path: string, nowMs = Date.now()): boolean {
    const exp = this._selfWriteExpiries.get(path);
    if (exp === undefined) return false;
    this._selfWriteExpiries.delete(path);
    return exp > nowMs;
  }
  enqueueWrite<T>(task: () => Promise<T>): Promise<T> {
    const run = this.writeQueue.then(task, task);
    this.writeQueue = run.then(() => {}, () => {});
    return run;
  }
  updateSettings(settings) {
    this.settings = settings;
  }
  invalidateFilePathCache() {
    this.currentFilePathCache = null;
    this.currentFilePathCacheKey = null;
  }
  getMonthStr(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
  }
  getISOWeekStr(d) {
    const date = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    const dayNum = date.getDay() || 7;
    date.setDate(date.getDate() + 4 - dayNum);
    const year = date.getFullYear();
    const jan1 = new Date(year, 0, 1);
    // 按日历天数计算 ISO 周，夏令时切换会令毫秒差多一小时。
    const dayDiff = Math.round((date.getTime() - jan1.getTime()) / 864e5);
    const weekNum = Math.ceil((dayDiff + 1) / 7);
    return `${year}-W${String(weekNum).padStart(2, "0")}`;
  }
  getYearStr(d) {
    return `${d.getFullYear()}`;
  }
  getTodayStr(now = new Date()) {
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  }
  getTimeStr(now = new Date()) {
    return `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  }
  // 先匹配更具体的周期，防止日文件被月或年规则截获。
  getScanRegexes() {
    return [
      /^(\d{4}-\d{2}-\d{2}).*\.md$/i,
      /^(\d{4}-\d{2}).*\.md$/i,
      /^(\d{4}-W\d{2}).*\.md$/i,
      /^(\d{4}).*\.md$/i
    ];
  }
  getCurrentPeriodId(now = new Date()) {
    switch (this.settings.filePeriod) {
      case "week":
        return this.getISOWeekStr(now);
      case "year":
        return this.getYearStr(now);
      default:
        return this.getMonthStr(now);
    }
  }
  matchArchiveName(name) {
    for (const regex of this.getScanRegexes()) {
      const m = name.match(regex);
      if (m) return m[1];
    }
    return null;
  }
  async looksLikeArchive(file) {
    const content = await this.app.vault.cachedRead(file);
    const lines = content.split("\n");
    const { mask } = fenceMask(lines);
    const body = lines.filter((_, i) => !mask[i]).join("\n");
    return /^ {0,3}##[ \t]+\d{4}-\d{1,2}-\d{1,2}(?:\s|$)/m.test(body) && /^- \d{1,2}:\d{2}\r?\n(?:\t| {2})/m.test(body);
  }
  async getCurrentFilePath(currentId = this.getCurrentPeriodId()) {
    const cacheKey = `${this.settings.filePeriod}|${this.settings.storageFolder}|${currentId}`;
    if (this.currentFilePathCacheKey === cacheKey && this.currentFilePathCache) {
      return this.currentFilePathCache;
    }
    const folder = this.settings.storageFolder;
    const defaultFileName = `${currentId}.md`;
    const defaultPath = folder ? normalizePath(`${folder}/${defaultFileName}`) : normalizePath(defaultFileName);
    let result = null;
    const directHit = this.app.vault.getAbstractFileByPath(defaultPath);
    if (directHit instanceof TFile) {
      result = directHit.path;
    } else {
      const allFiles = folder ? this.app.vault.getFiles().filter((f) => f.path.startsWith(folder + "/")) : this.app.vault.getFiles();
      let fallback = null;
      for (const f of allFiles) {
        if (this.matchArchiveName(f.name) !== currentId) continue;
        if (f.name === defaultFileName) {
          result = f.path;
          break;
        }
        // 同步冲突副本只用于读取合并，绝不作为写入目标。
        if (isSyncConflictCopy(f.name)) continue;
        if (!fallback && await this.looksLikeArchive(f)) {
          fallback = f.path;
        }
      }
      result = result || fallback;
    }
    if (!result) {
      result = defaultPath;
    }
    this.currentFilePathCache = result;
    this.currentFilePathCacheKey = cacheKey;
    return result;
  }
  async ensureDirectoryExists(dirPath) {
    if (!dirPath)
      return;
    if (this.app.vault.getAbstractFileByPath(dirPath) instanceof TFolder)
      return;
    const parent = dirPath.substring(0, dirPath.lastIndexOf("/"));
    if (parent)
      await this.ensureDirectoryExists(parent);
    if (!this.app.vault.getAbstractFileByPath(dirPath)) {
      try {
        await this.app.vault.createFolder(dirPath);
      } catch (e) {
        if (!(this.app.vault.getAbstractFileByPath(dirPath) instanceof TFolder)) {
          throw e;
        }
      }
    }
  }
  async ensureFileExists(filePath, initialContent) {
    const existing = this.app.vault.getAbstractFileByPath(filePath);
    if (existing instanceof TFile)
      return { file: existing, created: false };
    const dir = filePath.substring(0, filePath.lastIndexOf("/"));
    await this.ensureDirectoryExists(dir);
    try {
      const file = await this.app.vault.create(filePath, initialContent);
      return { file, created: true };
    } catch (e) {
      const retry = this.app.vault.getAbstractFileByPath(filePath);
      if (retry instanceof TFile) return { file: retry, created: false };
      throw e;
    }
  }
  async ensureCurrentFile() {
    const filePath = await this.getCurrentFilePath();
    const { file } = await this.ensureFileExists(filePath, "");
    return file;
  }
  async appendEntry(content: string) {
    const now = new Date();
    return this.enqueueWrite(() => this._appendEntryUnchecked(content, now));
  }

  async _appendEntryUnchecked(content: string, now: Date) {
    const period = this.getCurrentPeriodId(now);
    const filePath = await this.getCurrentFilePath(period);
    const todayStr = this.getTodayStr(now);
    const indented = content.split(/\r?\n/).map(line => "\t" + line).join("\n");
    const entry = `- ${this.getTimeStr(now)}\n${indented}`;
    const append = (existing: string) => applyFleetingAppend(existing, todayStr, entry);
    this._markSelfWrite(normalizePath(filePath));
    let ensured;
    try {
      ensured = await this.ensureFileExists(filePath, append(""));
    } catch (e) {
      this._clearSelfWrite(normalizePath(filePath));
      throw new Error(tr("error.openFile", { path: String(filePath), msg: errorText(e) }));
    }
    const { file, created } = ensured;
    this._markSelfWrite(file.path);
    if (!created) {
      try {
        await this.app.vault.process(file, append);
      } catch (e) {
        this._clearSelfWrite(file.path);
        throw new Error(tr("error.writeFile", { path: String(file.path), msg: errorText(e) }));
      }
    }
    const defaultName = `${period}.md`;
    if (file.name !== defaultName && !this._acceptedFallbackNames.has(file.name)) {
      this._acceptedFallbackNames.add(file.name);
      this.settings.acceptedFallbackNames = [...this._acceptedFallbackNames];
      if (this.persistSettings) this.persistSettings();
      new Notice(tr("notice.writeTarget", { name: String(file.name) }));
    }
  }
  async getRecentEntries() {
    const files = await this.collectRecentFiles();
    const entries: RecentEntry[] = [];
    for (const file of files) {
      await this.parseEntriesFromFile(file, entries);
    }
    entries.sort((a, b) => {
      const c = b.date.localeCompare(a.date);
      if (c !== 0) return c;
      const t = b.time.localeCompare(a.time);
      if (t !== 0) return t;
      // 同一分钟多条闪念按文件内先后倒序（后写的排在上面），与其他条目「最新在前」一致。
      return (b.seq ?? 0) - (a.seq ?? 0);
    });
    // 文件内用出现序号区分重复记录，跨文件合并时按相同序号去重。
    const seen = /* @__PURE__ */ new Set();
    return entries.filter((e) => {
      const key = `${e.date}|${e.time}|${e.content}|${e.occurrence || 1}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }
  async collectRecentFiles() {
    const folder = this.settings.storageFolder;
    const now = new Date();
    const periods = this.getRecentPeriodIds(now, this.settings.filePeriod);
    const keep = [];
    const seen = /* @__PURE__ */ new Set();
    const tryAdd = (file) => {
      if (file instanceof TFile && !seen.has(file.path)) {
        keep.push(file);
        seen.add(file.path);
      }
    };
    for (const id of periods) {
      const fileName = `${id}.md`;
      const path = folder ? normalizePath(`${folder}/${fileName}`) : normalizePath(fileName);
      tryAdd(this.app.vault.getAbstractFileByPath(path));
    }
    if (keep.length < periods.length) {
      const allFiles = folder ? this.app.vault.getFiles().filter((f) => f.path.startsWith(folder + "/")) : this.app.vault.getFiles();
      for (const f of allFiles) {
        if (seen.has(f.path)) continue;
        const captured = this.matchArchiveName(f.name);
        if (!captured || !periods.includes(captured)) continue;
        if (f.name !== `${captured}.md` && !(await this.looksLikeArchive(f))) continue;
        tryAdd(f);
      }
    }
    return keep;
  }
  getRecentPeriodIds(now, filePeriod) {
    const ids = [];
    const seen = /* @__PURE__ */ new Set();
    const push = (d) => {
      let id;
      switch (filePeriod) {
        case "week":
          id = this.getISOWeekStr(d);
          break;
        case "year":
          id = this.getYearStr(d);
          break;
        default:
          id = this.getMonthStr(d);
          break;
      }
      if (!seen.has(id)) {
        seen.add(id);
        ids.push(id);
      }
    };
    const base = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const weekStart = new Date(base);
    weekStart.setDate(base.getDate() - (base.getDay() === 0 ? 6 : base.getDay() - 1));
    const monthStart = new Date(base.getFullYear(), base.getMonth(), 1);
    const start = weekStart < monthStart ? weekStart : monthStart;
    for (let d = new Date(start); d <= base; d.setDate(d.getDate() + 1)) {
      push(d);
    }
    return ids;
  }
  async parseEntriesFromFile(file: TFile, entries: RecentEntry[]): Promise<void> {
    if (!(file instanceof TFile)) return;
    const content = await this.app.vault.cachedRead(file);
    const lines = content.split("\n");
    const { mask } = fenceMask(lines);
    let currentDate = "";
    const localSeen = /* @__PURE__ */ new Map();
    for (let i = 0; i < lines.length; i++) {
      if (mask[i]) continue;
      const header = dayHeader(lines[i]);
      if (header) {
        currentDate = header;
        continue;
      }
      if (HEADING_BOUNDARY.test(lines[i])) {
        currentDate = "";
        continue;
      }
      const timeMatch = lines[i].match(TIME_ITEM);
      if (timeMatch && currentDate) {
        const time = `${timeMatch[1].padStart(2, "0")}:${timeMatch[2]}`;
        const startLine = i;
        const textLines: string[] = [];
        let j = i + 1;
        while (j < lines.length) {
          if (mask[j]) break;
          const next = lines[j];
          if (TIME_ITEM.test(next) || dayHeader(next) || HEADING_BOUNDARY.test(next))
            break;
          if (next.trim() === "") {
            textLines.push("");
          } else {
            // 正文支持 Tab 或空格缩进（手工编辑、编辑器 Tab 转空格时不会丢内容），至少 2 空格缩进防误吞正文。
            const bodyMatch = next.match(/^(?:\t| {2})(.*)/);
            if (!bodyMatch) break;
            textLines.push(bodyMatch[1].replace(/\r$/, ""));
          }
          j++;
        }
        const text = textLines.join("\n").trimEnd().replace(/\n{3,}/g, "\n\n");
        if (text) {
          const key = `${currentDate}|${time}|${text}`;
          const occurrence = (localSeen.get(key) || 0) + 1;
          localSeen.set(key, occurrence);
          entries.push({
            date: currentDate,
            time,
            content: text,
            filePath: file.path,
            line: startLine,
            occurrence,
            seq: entries.length
          });
        }
      }
    }
  }
}
