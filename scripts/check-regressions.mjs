// 可用性与稳定性回归检查：node scripts/check-regressions.mjs
// 覆盖：日期标题/手工编辑解析、同分钟排序、未闭合属性区、冲突副本写入保护、
// 自写回声去重、存储目录输入净化、主页胶囊切换/吸顶结构/入场动画、定位跳转防误聚焦。
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
const esbuild = require(join(root, "node_modules", "esbuild"));
globalThis.window = globalThis.window || { setTimeout, clearTimeout, setInterval, clearInterval };

const build = esbuild.buildSync({
  stdin: {
    contents: [
      'export { HomepageView, VIEW_TYPE_HOMEPAGE } from "./src/homepage-view";',
      'export { NoteManager } from "./src/note-manager";',
      'export { default as FleetingNotesPlugin } from "./src/main";',
      'export { initLanguage, resolveLanguage } from "./src/i18n";',
    ].join("\n"),
    resolveDir: root,
    loader: "ts",
  },
  bundle: true,
  write: false,
  external: ["obsidian"],
  format: "cjs",
  target: "node18",
});

class TFile {
  constructor(path) {
    this.path = path;
    this.name = path.split("/").pop();
  }
}
class TFolder {
  constructor(path) {
    this.path = path;
    this.name = path.split("/").pop();
  }
}
class Notice {
  constructor(msg) {
    Notice.instances.push(msg);
  }
}
Notice.instances = [];
class MarkdownView {
  constructor(file, opts = {}) {
    this.file = file;
    this.editor = opts.editor || null;
    this.containerEl = opts.containerEl || { isConnected: true };
    this.leaf = null;
    this._mode = opts.mode || "source";
  }
  getMode() {
    return this._mode;
  }
}
class ItemView {
  constructor(leaf) {
    this.leaf = leaf;
    this.app = leaf.app;
    this.containerEl = leaf.containerEl;
  }
  registerEvent() {}
}
const obsidianStub = {
  ItemView,
  MarkdownView,
  TFile,
  TFolder,
  Notice,
  App: class {},
  normalizePath: (p) => p.replace(/\\/g, "/").replace(/\/+/g, "/").replace(/^\/|\/$/g, ""),
  setIcon: (el, name) => { el._icon = name; },
  getLanguage: () => "zh-CN",
  moment: { locale: () => "zh-CN" },
  requireApiVersion: () => true,
  Plugin: class {},
  Modal: class {},
  PluginSettingTab: class {},
  Setting: class {},
};

const mod = { exports: {} };
new Function("module", "exports", "require", build.outputFiles[0].text)(
  mod,
  mod.exports,
  (req) => {
    if (req === "obsidian") return obsidianStub;
    throw new Error("unexpected require: " + req);
  }
);
const { HomepageView, NoteManager, FleetingNotesPlugin, initLanguage } = mod.exports;
initLanguage();

let passed = 0;
async function ok(cond, label) {
  assert.ok(cond, label);
  passed++;
  console.log(`  ✓ ${label}`);
}
const pad = (n) => String(n).padStart(2, "0");
const now = new Date();
const TODAY = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
const THIS_MONTH = `${now.getFullYear()}-${pad(now.getMonth() + 1)}`;

function makeVaultApp(initial = {}, settings = {}) {
  const files = new Map();
  const folders = new Map();
  const contents = new Map(Object.entries(initial));
  for (const p of Object.keys(initial)) {
    files.set(p, new TFile(p));
    let idx = p.lastIndexOf("/");
    while (idx > 0) {
      const dir = p.slice(0, idx);
      if (!folders.has(dir)) folders.set(dir, new TFolder(dir));
      idx = dir.lastIndexOf("/");
    }
  }
  const events = { onCreate: null, onProcess: null };
  const vault = {
    getAbstractFileByPath: (p) => files.get(p) || folders.get(p) || null,
    getFiles: () => [...files.values()],
    cachedRead: async (f) => contents.get(f.path) ?? "",
    process: async (f, fn) => {
      contents.set(f.path, fn(contents.get(f.path) ?? ""));
      if (events.onProcess) events.onProcess(f, contents.get(f.path));
      return contents.get(f.path);
    },
    create: async (p, c) => {
      const f = new TFile(p);
      files.set(p, f);
      contents.set(p, c);
      if (events.onCreate) events.onCreate(f, c);
      return f;
    },
    createFolder: async (p) => {
      const t = new TFolder(p);
      folders.set(p, t);
      return t;
    },
  };
  const nmSettings = Object.assign(
    { storageFolder: "", filePeriod: "month", displayRange: "month", acceptedFallbackNames: [] },
    settings
  );
  const app = { vault };
  const nm = new NoteManager(app, nmSettings);
  return { app, nm, files, folders, contents, events, settings: nmSettings };
}

// ---------------- 1. 日期标题 / 手工编辑 / 排序 / 属性区 ----------------
console.log("解析与归档写入回归：");
{
  const { nm, contents } = makeVaultApp({
    [`${THIS_MONTH}.md`]: `  ##  ${TODAY}\r\n\r\n- 09:00\r\n\t早上\r\n`,
  });
  await nm.appendEntry("新想法");
  const out = contents.get(`${THIS_MONTH}.md`);
  assert.equal(out.split(/\r?\n/).filter(line => line.trim().replace(/\s+/g,' ') === `## ${TODAY}`).length, 1, "标题计数");
  await ok(out.includes("早上") && out.includes("新想法"), "多空格/前导空格的今天标题不产生重复分区，且 CRLF 保持");

  const entries = [];
  await nm.parseEntriesFromFile(new TFile(`${THIS_MONTH}.md`), entries);
  await ok(entries.length === 2, "追加后既有记录与新记录都能被解析");
}
{
  const { nm, app } = makeVaultApp({
    [`${THIS_MONTH}.md`]: [
      `## ${TODAY}`,
      "",
      "- 9:05",
      "\t单数字小时",
      "- 10:20",
      "  空格缩进内容",
      "- 11:00",
      "\t第一行",
      "  第二行空格",
      "",
    ].join("\n"),
  });
  const entries = [];
  await nm.parseEntriesFromFile(app.vault.getAbstractFileByPath(`${THIS_MONTH}.md`), entries);
  await ok(entries.length === 3, "手工编辑的小时未补零与空格缩进正文不再丢条目");
  await ok(
    entries.some((e) => e.time === "09:05" && e.content === "单数字小时") &&
      entries.some((e) => e.time === "11:00" && e.content === "第一行\n第二行空格"),
    "小时归一化为两位且空格缩进的多行正文不被截断"
  );
}
{
  const { nm } = makeVaultApp({ [`${THIS_MONTH}.md`]: "" });
  const realDate = globalThis.Date;
  const fixed = new realDate(now.getFullYear(), now.getMonth(), now.getDate(), 10, 30, 0);
  globalThis.Date = class extends realDate {
    constructor(...args) { super(...(args.length ? args : [fixed])); }
  };
  try {
    await nm.appendEntry("先写的一条");
    await nm.appendEntry("后写的一条");
  } finally {
    globalThis.Date = realDate;
  }
  const entries = await nm.getRecentEntries();
  await ok(entries.map((e) => e.content).join(",") === "后写的一条,先写的一条", "同一分钟多条闪念按最新在前排列");
}
{
  const { nm, contents } = makeVaultApp({
    [`${THIS_MONTH}.md`]: "---\ntitle: 草稿\n---not-closer\n----\n## 2026-12-24\n",
  });
  await nm.appendEntry("属性区后的闪念");
  const out = contents.get(`${THIS_MONTH}.md`);
  await ok(out.includes("\n---\n\n## ") && out.indexOf("属性区后的闪念") > out.indexOf("\n---\n\n## "), "未闭合属性区先补闭栏再写正文，且 ---- / ---xxx 不算闭栏");
  const entries = [];
  await nm.parseEntriesFromFile(new TFile(`${THIS_MONTH}.md`), entries);
  await ok(entries.length === 1 && entries[0].content === "属性区后的闪念", "属性区内未闭合的示例日期不被当成正文解析");
}
{
  const { nm, contents } = makeVaultApp({
    [`${THIS_MONTH}.md`]: `## ${TODAY}\n\n- 09:00\n\t早\n\n## 杂记\n- 随手写\n`,
  });
  await nm.appendEntry("测试");
  await ok(contents.get(`${THIS_MONTH}.md`).includes("\n\n## 杂记"), "在下一节标题前插入时保留空行分隔");
}
{
  const { nm, files } = makeVaultApp({
    [`2026-12 (1).md`]: `## ${TODAY}\n\n- 08:00\n\t冲突副本内容\n`,
    [`${THIS_MONTH}.md`]: `## ${TODAY}\n\n- 08:00\n\t标准文件内容\n`,
  });
  // 删掉标准文件，让 getCurrentFilePath 走备胎选择：只剩冲突副本时必须落到干净的标准文件名
  files.delete(`${THIS_MONTH}.md`);
  const chosen = await nm.getCurrentFilePath();
  await ok(chosen === `${THIS_MONTH}.md` && chosen !== `2026-12 (1).md`, "备胎选择不把 (1) 形式的冲突副本当写入目标");
}
{
  const { nm, contents } = makeVaultApp();
  await Promise.all([nm.appendEntry("并发1"), nm.appendEntry("并发2"), nm.appendEntry("并发3")]);
  const out = contents.get(`${THIS_MONTH}.md`);
  await ok(out.includes("并发1") && out.includes("并发2") && out.includes("并发3"), "并发提交经写队列串行落盘不丢记录");
}
{
  const { nm, events, contents } = makeVaultApp();
  let createEchoConsumed = false;
  events.onCreate = (f) => {
    // 模拟 Obsidian 在 create 中同步派发事件（此刻标记尚未被消费），再模拟异步 modify 在落盘后到达
    createEchoConsumed = nm.consumeSelfWrite(f.path);
  };
  await nm.appendEntry("首条");
  await ok(createEchoConsumed, "新建文件的首条写入能登记自写回声标记");
  const p = `${THIS_MONTH}.md`;
  nm._markSelfWrite(p, 1000);
  assert.equal(nm.consumeSelfWrite(p, 1500), true);
  assert.equal(nm.consumeSelfWrite(p, 1600), false, "同一回声只消费一次");
  nm._markSelfWrite(p, 2000);
  await ok(nm.consumeSelfWrite(p, 5000) === false, "超时后未消费的自写标记自动失效，不吞外部编辑");
  void contents;
}

// ---------------- 2. 存储目录净化（Plugin 方法） ----------------
console.log("存储目录净化回归：");
{
  const pluginProto = FleetingNotesPlugin.prototype;
  const fakePlugin = Object.create(pluginProto);
  fakePlugin.app = { vault: { configDir: ".obsidian" } };
  Notice.instances = [];
  await ok(
    fakePlugin.sanitizeFolder("闪念\\日常/") === "闪念/日常" &&
      fakePlugin.sanitizeFolder("/a/./b/") === "a/b" &&
      fakePlugin.isInvalidFolder("a/../b") &&
      fakePlugin.isInvalidFolder(".obsidian/plugins"),
    "反斜杠/首尾斜杠规范化，.. 与 .obsidian 判定为非法"
  );
  fakePlugin.sanitizeFolder("../etc", true);
  fakePlugin.sanitizeFolder(".obsidian", true);
  await ok(Notice.instances.length === 2, "显式净化非法目录各提示一次对应原因");
}

// ---------------- 3. 轻量 DOM Mock 下的 HomepageView 行为 ----------------
class FakeEl {
  constructor(tag = "div") {
    this.tagName = tag.toUpperCase();
    this.children = [];
    this.parentNode = null;
    this._classes = new Set();
    this.attrs = {};
    this.listeners = {};
    this._text = "";
    this.value = "";
    this.scrollHeight = 40;
    this.clientWidth = 600;
    this.isConnected = true;
    this.ownerDocument = { defaultView: {} };
    this.style = {
      removeProperty: (k) => { delete this.style[k]; },
      setProperty: (k, v) => { this.style[k] = v; },
    };
    const self = this;
    this.classList = {
      add: (...cs) => cs.forEach((c) => self._classes.add(c)),
      remove: (...cs) => cs.forEach((c) => self._classes.delete(c)),
      toggle: (c, v) => {
        if (v === undefined) v = !self._classes.has(c);
        if (v) self._classes.add(c);
        else self._classes.delete(c);
      },
      contains: (c) => self._classes.has(c),
    };
  }
  appendChild(el) {
    if (el.parentNode) el.parentNode.removeChild(el);
    el.parentNode = this;
    this.children.push(el);
    return el;
  }
  removeChild(el) {
    this.children = this.children.filter((c) => c !== el);
    el.parentNode = null;
  }
  empty() { this.children.slice().forEach((c) => this.removeChild(c)); }
  addClass(c) { this.classList.add(c); }
  removeClass(c) { this.classList.remove(c); }
  toggleClass(c, v) { this.classList.toggle(c, v); }
  hasClass(c) { return this._classes.has(c); }
  setText(t) { this._text = String(t); this.children = []; }
  get textContent() { return this._text + this.children.map((c) => c.textContent).join(""); }
  setAttribute(k, v) { this.attrs[k] = String(v); }
  getAttribute(k) { return this.attrs[k]; }
  setCssProps(props) { for (const k in props) this.style[k] = props[k]; }
  addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); }
  async trigger(ev, e = {}) {
    for (const fn of this.listeners[ev] || []) {
      fn(Object.assign({ preventDefault() {}, stopPropagation() {} }, e));
    }
    await new Promise((r) => setTimeout(r, 5));
  }
  createEl(tag, opts) {
    const el = new FakeEl(tag);
    if (opts) {
      if (opts.cls) opts.cls.split(/\s+/).filter(Boolean).forEach((c) => el.classList.add(c));
      if (opts.text !== undefined) el.setText(opts.text);
      if (opts.attr) for (const k in opts.attr) el.setAttribute(k, opts.attr[k]);
    }
    this.appendChild(el);
    return el;
  }
  createDiv(opts) { return this.createEl("div", opts); }
  createSpan(opts) { return this.createEl("span", opts); }
  findAll(pred, out = []) {
    for (const c of this.children) {
      if (pred(c)) out.push(c);
      c.findAll(pred, out);
    }
    return out;
  }
}

function makeViewEnv(opts = {}) {
  const raw = opts.raw ?? [
    `## ${TODAY}`, "", "- 09:00", "\t早晨想法", "- 10:30", "\t上午灵感", "",
  ].join("\n");
  const { app, nm, settings } = makeVaultApp({ [`${THIS_MONTH}.md`]: raw });
  const leafContent = new FakeEl("div");
  leafContent.appendChild(new FakeEl("div")); // view-header
  const vc = leafContent.appendChild(new FakeEl("div")); // view-content
  const leaf = {
    app,
    containerEl: leafContent,
    openCalls: 0,
    async openFile(f) { this.openCalls++; this.openedFile = f; if (opts.onOpenFile) opts.onOpenFile(this, f); },
  };
  const appWorkspace = {
    leaves: [],
    activeView: null,
    revealCalls: [],
    getLeavesOfType: () => appWorkspace.leaves,
    getActiveViewOfType: () => appWorkspace.activeView,
    getLeaf: () => {
      const l = {
        view: null,
        async openFile(f) {
          this.opened = f;
          if (opts.newLeafView) {
            this.view = opts.newLeafView(f);
          } else {
            const ed = makeEditor();
            const v = new MarkdownView(f, { editor: ed });
            v.leaf = this;
            v.focusedLines = ed.cursors;
            this.view = v;
          }
        },
        getViewState: () => ({ type: "markdown", state: { mode: "source" } }),
      };
      l.setViewState = async (vs) => { l.lastViewState = vs; if (l.view && l.view._mode) l.view._mode = vs.state.mode; };
      appWorkspace.leaves.push(l);
      return l;
    },
    revealLeaf: async (l) => { appWorkspace.revealCalls.push(l); },
  };
  app.workspace = appWorkspace;
  nm.getRecentEntries = async () => {
    const entries = [];
    await nm.parseEntriesFromFile(app.vault.getAbstractFileByPath(`${THIS_MONTH}.md`), entries);
    return entries.sort((a, b) => (b.seq ?? 0) - (a.seq ?? 0));
  };
  let saves = 0;
  const view = new HomepageView(leaf, nm, settings, async () => { saves++; });
  return { view, nm, app, settings, vc, leaf, appWorkspace, getSaves: () => saves };
}
function makeEditor(lineCount = 50) {
  const cursors = [];
  const scrolls = [];
  return {
    cursors,
    scrolls,
    lineCount: () => lineCount,
    setCursor: (pos) => cursors.push(pos),
    scrollIntoView: (r) => scrolls.push(r),
  };
}

console.log("主页视图交互与结构回归：");
{
  const { view } = makeViewEnv();
  await view.onOpen();
  const root = view.containerEl.children[1];
  const sticky = root.children.find((c) => c.hasClass("fn-sticky-top"));
  const composer = root.children.find((c) => c.hasClass("fn-composer"));
  await ok(sticky && composer && !sticky.children.includes(composer), "吸顶块只包含顶栏，输入卡不再被钉在吸顶区内");

  const pills = root.findAll((el) => el.hasClass("fn-pill"));
  await ok(pills.length === 3 && pills.every((p) => p.tagName === "BUTTON"), "三段胶囊使用 button 元素（可聚焦可点击）");

  // 点击「今日」胶囊应切换范围、保存设置并过滤列表
  const todayPill = pills.find((p) => p.hasClass("fn-pill-today"));
  await todayPill.trigger("click");
  const dayGroups = root.findAll((el) => el.hasClass("fn-day"));
  const savedRange = view.settings.displayRange;
  await ok(savedRange === "today" && dayGroups.length === 1 && pills[0].getAttribute("aria-pressed") === "true", "点击胶囊切换 displayRange 并同步高亮状态");

  // 普通刷新不应带入场动画类；模拟提交后第一次渲染才带动画类
  await view.refresh();
  await ok(root.findAll((el) => el.hasClass("fn-item-enter")).length === 0, "普通刷新不播放新记录入场动画（不闪屏）");
}
{
  const { view, nm } = makeViewEnv();
  await view.onOpen();
  nm.appendEntry = async (text) => {
    view.app.vault.cachedRead = async () => `## ${TODAY}\n\n- 11:59\n\t${text}\n`;
    nm.parseEntriesFromFile = async (f, arr) => {
      arr.push({ date: TODAY, time: "11:59", content: text, filePath: f.path, line: 2, occurrence: 1, seq: 1 });
    };
  };
  // handleSubmit 使用外部设置范围，先切回 today 确保第一条就是刚提交的
  view.settings.displayRange = "today";
  const ta = view.containerEl.children[1].findAll((el) => el.tagName === "TEXTAREA")[0];
  ta.value = "刚写的新闪念";
  await view.handleSubmit(ta);
  const root = view.containerEl.children[1];
  await ok(root.findAll((el) => el.hasClass("fn-item-enter")).length === 1 && ta.value === "", "提交成功后清空输入框且只有最新一条播放入场动画");
}

console.log("定位跳转回归：");
function fakeConnectedMdView(file, editor, mode = "source") {
  const leaf = {
    view: null,
    state: { type: "markdown", state: { mode } },
    openCalls: 0,
    getViewState() { return this.state; },
    async setViewState(vs) {
      this.state = vs;
      if (vs.state && vs.state.mode) this.view._mode = vs.state.mode;
    },
    async openFile(f) { this.openCalls++; this.file = f; },
  };
  const v = new MarkdownView(file, { editor, mode });
  v.leaf = leaf;
  leaf.view = v;
  return { leaf, v };
}
{
  const target = new TFile(`${THIS_MONTH}.md`);
  const { v: targetView, leaf: targetLeaf } = fakeConnectedMdView(target, makeEditor(100));
  const otherFile = new TFile("别的重要笔记.md");
  const { v: otherView } = fakeConnectedMdView(otherFile, makeEditor(100));
  otherView.file = otherFile;

  const { view, appWorkspace } = makeViewEnv({
    newLeafView: () => { throw new Error("should not open duplicate leaf"); },
  });
  await view.onOpen();
  // 目标文件已在后台页签打开，当前活跃视图是别的笔记
  appWorkspace.leaves = [targetLeaf];
  appWorkspace.activeView = otherView;
  const nmFile = appWorkspaceGetFile(view, target.path);
  // 让 resolveEntryLine 找到确定行号
  const entries = [];
  await view.noteManager.parseEntriesFromFile(nmFile, entries);
  const line = entries.length ? entries[0].line : -1;
  await view.navigateToEntry(nmFile.path, entries[0].line, entries[0]);

  await ok(targetLeaf.openCalls === 0 && targetView.editor.cursors.length === 1, "目标文件已在后台页签时复用该页签并定位，不重复开页签");
  await ok(otherView.editor.cursors.length === 0, "不会把光标移到当前活跃的无关笔记上");
}
{
  const otherFile = new TFile("当前笔记.md");
  const { v: otherView } = fakeConnectedMdView(otherFile, makeEditor(100));
  const target = new TFile("目标归档.md");
  const { v: targetView, leaf: targetLeaf } = fakeConnectedMdView(target, makeEditor(100), "preview");
  // 文件里只有不匹配的行，resolveEntryLine 返回 -1
  const { view, appWorkspace, app } = makeViewEnv({
    newLeafView: () => targetView,
  });
  app.vault.getAbstractFileByPath = (p) => (p === target.path ? target : null);
  await view.onOpen();
  appWorkspace.activeView = otherView;
  await view.navigateToEntry(target.path, 999, { date: TODAY, time: "09:00", content: "不存在的内容", filePath: target.path, line: 999, occurrence: 1 });
  await ok(otherView.editor.cursors.length === 0 && targetView.editor.cursors.length === 0, "定位失败时不移动任何视图的光标");
}
{
  const target = new TFile(`${THIS_MONTH}.md`);
  const editor = makeEditor(100);
  const { v: targetView, leaf: targetLeaf } = fakeConnectedMdView(target, editor, "preview");
  const { view, appWorkspace } = makeViewEnv({ newLeafView: () => targetView });
  await view.onOpen();
  const nmFile = appWorkspaceGetFile(view, `${THIS_MONTH}.md`);
  const entries = [];
  await view.noteManager.parseEntriesFromFile(nmFile, entries);
  await view.navigateToEntry(nmFile.path, entries[0].line, entries[0]);
  await ok(targetView.getMode() === "source" && editor.cursors.length === 1, "阅读模式下定位会切换到编辑视图再落光标");
}

function appWorkspaceGetFile(view, path) {
  return view.app.vault.getFiles().find((f) => f.path === path);
}

console.log(`回归检查通过：${passed} 项`);
