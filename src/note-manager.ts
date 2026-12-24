import { App, Notice, TFile, TFolder, normalizePath } from "obsidian";
import { FleetingNotesSettings, RecentEntry } from "./types";
import { errorText, tr } from "./i18n";

function dayHeader(line: string): string | null {
  const match = line.match(/^## (\d{4})-(\d{1,2})-(\d{1,2})(?=\s|$)/);
  return match ? `${match[1]}-${match[2].padStart(2, "0")}-${match[3].padStart(2, "0")}` : null;
}

// 与 Obsidian 的判定一致：首行恰好是 --- 才算属性区开始，结束于下一行行首的 ---。
// Obsidian 不校验 YAML 内容是否合法（无效属性同样整块隐藏），... 也不是结束标记。
function frontmatterEnd(lines: string[]) {
  if (!/^\uFEFF?---\r?$/.test(lines[0] || "")) return -1;
  for (let i = 1; i < lines.length; i++) {
    if (/^---/.test(lines[i])) return i;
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

function fenceMask(lines: string[]) {
  const start = frontmatterEnd(lines) + 1;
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

function applyFleetingAppend(existing, todayStr, entry) {
  const eol = existing.includes("\r\n") ? "\r\n" : "\n";
  const entryEol = eol === "\n" ? entry : entry.split("\n").join(eol);
  const lines = existing.split("\n");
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
      if (!mask[j] && /^#{1,2} /.test(lines[j])) {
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
  return (before ? before + eol : "") + header + entryEol + eol + rest;
}

export class NoteManager {
	private app: App;
	private settings: FleetingNotesSettings;
	private persistSettings: (() => void) | null;
	private currentFilePathCache: string | null;
	private currentFilePathCacheKey: string | null;
	private writeQueue: Promise<void>;
	private _acceptedFallbackNames: Set<string>;
	lastWritePath: string | null;

  constructor(app: App, settings: FleetingNotesSettings, persistSettings?: () => void) {
    this.app = app;
    this.settings = settings;
    this._acceptedFallbackNames = new Set(Array.isArray(settings.acceptedFallbackNames) ? settings.acceptedFallbackNames : []);
    this.persistSettings = persistSettings || null;
    this.currentFilePathCache = null;
    this.currentFilePathCacheKey = null;
    this.writeQueue = Promise.resolve();
  }
  enqueueWrite(task) {
    const run = this.writeQueue.then(task, task);
    this.writeQueue = run.catch(() => {});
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
    return /^## \d{4}-\d{1,2}-\d{1,2}(?:\s|$)/m.test(body) && /^- \d{2}:\d{2}\r?\n\t/m.test(body);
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
        // 同步冲突副本只用于读取。
        if (/\s\d+\.md$/i.test(f.name)) continue;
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
    let ensured;
    try {
      ensured = await this.ensureFileExists(filePath, append(""));
    } catch (e) {
      throw new Error(tr("error.openFile", { path: String(filePath), msg: errorText(e) }));
    }
    const { file, created } = ensured;
    if (!created) {
      this.lastWritePath = file.path;
      try {
        await this.app.vault.process(file, append);
      } catch (e) {
        throw new Error(tr("error.writeFile", { path: String(file.path), msg: errorText(e) }));
      } finally {
        this.lastWritePath = null;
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
      return c !== 0 ? c : b.time.localeCompare(a.time);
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
      if (/^#{1,2} /.test(lines[i])) {
        currentDate = "";
        continue;
      }
      const timeMatch = lines[i].match(/^- (\d{2}:\d{2})/);
      if (timeMatch && currentDate) {
        const time = timeMatch[1];
        const startLine = i;
        let textLines = [];
        let j = i + 1;
        while (j < lines.length) {
          const next = lines[j];
          if (/^- \d{2}:\d{2}/.test(next) || /^## /.test(next))
            break;
          if (next.startsWith("	")) {
            textLines.push(next.replace(/^\t/, "").replace(/\r$/, ""));
          } else if (next.trim() === "") {
            textLines.push("");
          } else {
            break;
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
            occurrence
          });
        }
      }
    }
  }
}
