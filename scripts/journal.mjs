import assert from "node:assert/strict";
import { buildSync } from "esbuild";
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
const root = fileURLToPath(new URL("../", import.meta.url));
const js = buildSync({
  entryPoints: [join(root, "src/journal.ts")],
  bundle: true,
  format: "cjs",
  write: false,
  external: ["obsidian"],
}).outputFiles[0].text;
class TFile {
  constructor(path, text) {
    this.path = path;
    this.name = path.split("/").pop();
    this.text = text;
    this.stat = { mtime: 1, size: text.length };
  }
}
class TFolder {}
const m = { exports: {} };
new Function("module", "require", js)(m, () => ({ TFile, TFolder }));
const { Journal, parse, append, infer, target } = m.exports;
const files = new Map();
let reads = 0;
const vault = {
  getAbstractFileByPath: (p) => files.get(p),
  getMarkdownFiles: () => [...files.values()].filter((f) => f instanceof TFile),
  read: async (f) => {
    reads++;
    return f.text;
  },
  create: async (p, t) => {
    assert(!files.has(p));
    const f = new TFile(p, t);
    files.set(p, f);
    return f;
  },
  createFolder: async (p) => files.set(p, new TFolder()),
  process: async (f, fn) => {
    f.text = fn(f.text);
    f.stat.mtime++;
  },
};
const c = {
  configured: true,
  storageFolder: "Demo",
  filePeriod: "month",
  template: "YYYY-MM月复盘",
  heading: "## YYYY-MM-DD",
  layout: "spaces",
};
const j = new Journal({ vault }, c),
  date = new Date(2027, 0, 1, 9, 8, 7),
  path = target(c, date);
assert.equal(path, "Demo/2027-01月复盘.md");
assert.equal(target({ ...c, filePeriod: "week", template: "GGGG-[W]WW" }, date), "Demo/2026-W53.md");
for (const name of ["2027年复盘", "2027-01月复盘", "2027-01-01", "2026-W53", "闪念-2027", "2027年01月笔记"])
  assert.equal(target({ ...c, ...infer(name) }, date), "Demo/" + name + ".md");
for (const template of ["../YYYY-MM", "YYYY", "a/../../YYYY-MM", "YYYY-MM.md", "YYYY-MM-DD", "YYYY-MM:"])
  assert.throws(() => target({ ...c, template }, date));
for (const layout of ["tab", "inline", "spaces"])
  for (const eol of ["\n", "\r\n"]) {
    const t = [
      "---",
      "title: ok",
      "---",
      "## 2027-01-01",
      "- 09:08 first",
      "    second",
      "        nested",
      "## Other",
      "```",
      "## 2027-01-01",
      "- 12:30 fake",
      "```",
      "",
    ].join(eol);
    const next = append(t, path, { ...c, layout, seconds: true }, date, "中文 #tag\n\n![[demo.png]]");
    const r = parse(next, path).rows;
    assert.equal(r.length, 2);
    assert.equal(r[0].content, "first\nsecond\n    nested");
    assert.equal(r[1].time, "09:08:07");
    assert(next.endsWith(t.slice(t.indexOf("## Other"))));
  }
for (const t of ["---\nabc", "## 2027-01-01\n```", "## 2027-01-01\n## 2027-01-01", "unrelated"])
  assert.throws(() => append(t, path, c, date, "x"));
await Promise.all([j.appendEntry("same", date), j.appendEntry("same", date)]);
let rows = await j.getRecentEntries();
assert.equal(rows.length, 2);
const n = reads;
await j.getRecentEntries();
assert.equal(reads, n);
const file = files.get(path),
  orig = file.text;
await j.edit(rows[0], "changed");
await assert.rejects(j.edit(rows[1], null));
await j.undo();
assert.equal(file.text, orig);
await j.edit(rows[0], null);
assert.equal((await j.getRecentEntries()).length, 1);
file.text += "external";
await assert.rejects(j.undo());
await assert.rejects(j.edit(rows[1], "x"));
file.text = orig;
j.clear(path);
const wrong = new Journal({vault}, {...c,template:"YYYY-MM",configured:true});
await assert.rejects(wrong.appendEntry("must not split", date));
assert(!files.has("Demo/2027-01.md"));
assert.equal(file.text,orig);
const queued = j.appendEntry("bad", date);
c.storageFolder = "B";
await assert.rejects(queued);
c.storageFolder = "Demo";
c.filePeriod = "year";
c.template = "YYYY/复盘-YYYY";
await j.appendEntry("annual", date);
assert.equal((await j.getRecentEntries()).length, 3);
assert(files.has("Demo/2027/复盘-2027.md"));
assert(
  append("\uFEFF## 2027-01-01\r\n- 09:08 old", path, c, date, "new").startsWith(
    "\uFEFF## 2027-01-01\r\n- 09:08 old\r\n",
  ),
);
assert.equal((await j.detect(c)).length, 2);
const original = {
  ...c,
  storageFolder: "Demo",
  template: "YYYY-MM月复盘",
  filePeriod: "month",
  acceptedFallbackNames: ["legacy"],
  displayRange: "month",
};
const built = buildSync({
  entryPoints: [join(root, "src/main.ts")],
  bundle: true,
  format: "cjs",
  write: false,
  external: ["obsidian"],
}).outputFiles[0].text;
const controls = [];
class Setting {
  constructor() {
    this.settingEl = { addClass() {} };
    controls.push(this);
  }
  setName(n) {
    this.name = n;
    return this;
  }
  setDesc() {
    return this;
  }
  setHeading() {
    return this;
  }
  addText(fn) {
    this.inputEl = { setAttribute() {} };
    fn(this);
    return this;
  }
  setClass() { return this; }
  addDropdown(fn) {
    this.selectEl = { setAttribute() {} };
    fn(this);
    return this;
  }
  addOptions() {
    return this;
  }
  addOption() {
    return this;
  }
  setValue(v) {
    this.value = v;
    return this;
  }
  onChange(fn) {
    this.change = fn;
    return this;
  }
  addButton(fn) {
    fn(this);
    return this;
  }
  setButtonText(t) {
    this.label = t;
    return this;
  }
  setCta() {
    return this;
  }
  onClick(fn) {
    this.click = fn;
    return this;
  }
  setDisabled() {
    return this;
  }
}
class Tab {
  constructor(app) {
    this.app = app;
    this.containerEl = {
      isConnected: true,
      empty() {},
      createDiv() {
        return this;
      },
      createEl() {
        return this;
      },
      setText() {},
    };
  }
}
const mock = { exports: {} };
new Function("module", "require", built)(mock, () => ({
  TFile,
  TFolder,
  Plugin: class {},
  ItemView: class {},
  PluginSettingTab: Tab,
  Modal: class extends Tab {
    constructor(app) { super(app); this.modalEl = this.titleEl = this.contentEl = this.containerEl; this.contentEl.addClass = this.contentEl.removeClass = () => {}; }
    open() { this.onOpen(); }
    close() { this.contentEl.isConnected = false; }
  },
  Setting,
  Notice: class {},
  getLanguage: () => "zh-CN",
}));
const plugin = new mock.exports.default();
vault.getAllLoadedFiles = () => [];
vault.on = () => {};
Object.assign(plugin, {
  app: { vault, workspace: { on() {} } },
  loadData: async () => original,
  registerView() {},
  registerInterval() {},
  registerEvent() {},
  addCommand() {},
  addRibbonIcon() {},
  addSettingTab(tab) {
    this.tab = tab;
  },
  scheduleRefresh() {},
});
globalThis.window = { setInterval() {} };
await plugin.onload();
plugin.tab.display();
assert.equal(plugin.settings.template, original.template);
assert.equal(controls.length, 6);
assert.match(controls[5].name, /年度归档|Annual archive|年度歸檔/);
assert.equal(typeof controls[5].click, 'function');
assert.match(controls[4].name, /Journal/);
await controls[4].click();
const detect = controls.find((x) => x.label === "识别" || x.label === "Detect");
await detect.click();
assert(controls.some((x) => x.name === "YYYY-MM月复盘.md"));
const updated = { ...original, filePeriod: "year", template: "YYYY年随记" };
plugin.saveData = async () => {
  throw Error("disk");
};
await assert.rejects(plugin.commit(updated));
assert.equal(plugin.settings.filePeriod, "month");
plugin.saveData = async () => {};
await Promise.all([plugin.saveRange("week"), plugin.commit(updated)]);
assert.equal(plugin.settings.displayRange, "week");
assert.equal(plugin.settings.filePeriod, "year");
assert.deepEqual(plugin.settings.acceptedFallbackNames, ["legacy"]);
plugin.onunload();
delete globalThis.window;
console.log(
  "PASS journal: templates, ISO week, markdown, protected writes, cache, mixed periods, settings detection and rollback",
);
if (process.env.JOURNAL_SAMPLE) {
  const folder = process.env.JOURNAL_SAMPLE;
  files.clear();
  j.clear();
  Object.assign(c, { filePeriod: "month", template: "YYYY-MM月复盘" });
  let total = 0;
  for (const name of readdirSync(folder).filter((s) => /^\d{4}-\d{2}月复盘\.md$/.test(s))) {
    const text = readFileSync(join(folder, name), "utf8");
    files.set("Demo/" + name, new TFile("Demo/" + name, text));
    const a = parse(text, name).rows;
    const lines = text.split(/\r?\n/);
    let date = "";
    for (const [i, line] of lines.entries()) {
      if (line.startsWith("## ")) date = line.slice(3).trim();
      if (!line.startsWith("- ")) continue;
      total++;
      const r = a.find((e) => e.line === i);
      let b = [line.slice(7).trim()].filter(Boolean);
      for (let k = i + 1; k < lines.length && !/^(## |- )/.test(lines[k]); k++)
        b.push(lines[k].replace(/^(\t| {4})/, ""));
      if (
        !r ||
        r.date !== date ||
        r.time !== line.slice(2, 7) ||
        r.content.trimEnd() !== b.join("\n").trimEnd()
      )
        throw Error("Mismatch " + name + ":" + i);
    }
  }
  const a = await j.getRecentEntries();
  assert.equal(a.length, total);
  console.log("Read-only matches", total, await j.detect(c));
}
