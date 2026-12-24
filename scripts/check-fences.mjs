// 围栏识别与归档写入回归检查：node scripts/check-fences.mjs
// 从 src/note-manager.ts 转译出模块内的私有函数（fenceMask / applyFleetingAppend 等），
// 验证：既有行为不被破坏 + 1.4.1 修掉的两个写入侧 bug 不回归。
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
const ts = require(join(root, "node_modules", "typescript"));

const src = readFileSync(join(root, "src", "note-manager.ts"), "utf8");
const js = ts.transpileModule(src, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;

const stubRequire = (req) => {
  if (req === "obsidian")
    return { Notice: class {}, TFile: class {}, TFolder: class {}, App: class {}, normalizePath: (p) => p };
  if (req === "./types") return {};
  if (req === "./i18n") return { tr: (k) => k, errorText: (k) => k };
  throw new Error("unexpected require: " + req);
};

const mod = { exports: {} };
new Function(
  "module",
  "exports",
  "require",
  js + "\nmodule.exports.__test = { dayHeader, frontmatterEnd, fenceMask, applyFleetingAppend };"
)(mod, mod.exports, stubRequire);
const { fenceMask, applyFleetingAppend } = mod.exports.__test;

let passed = 0;
function ok(cond, label) {
  assert.ok(cond, label);
  passed++;
  console.log(`  ✓ ${label}`);
}
const maskOf = (text) => fenceMask(text.split("\n")).mask;
const ENTRY = "- 10:30 新闪念";

// 追加结果里，指定行是否被当成代码块内容
function maskedAfterAppend(existing, today, line) {
  const out = applyFleetingAppend(existing, today, ENTRY);
  const lines = out.split("\n");
  const idx = lines.findIndex((l) => l === line);
  return { out, lines, idx, masked: idx >= 0 ? fenceMask(lines).mask[idx] : null };
}

// ---------- 既有行为 ----------
console.log("既有行为：");
{
  const text = ["## 2026-12-24", "```js", "const a = 1;", "```", "- 08:00 已有"].join("\n");
  const m = maskOf(text);
  ok(m[1] && m[2] && m[3], "F1a 顶层围栏与其内容、闭栏都被遮罩");
  ok(!m[0] && !m[4], "F1b 围栏外的标题与闪念不被遮罩");

  const list = ["## 2026-12-23", "- 09:00 昨天", "  ```js", "  code", "## 2026-12-24", "- 08:00 今天"].join("\n");
  const m2 = maskOf(list);
  ok(m2[2] && m2[3], "F2a 列表项里的缩进围栏及其内容被遮罩");
  ok(!m2[4] && !m2[5], "F2b 列表项结束后的日期标题与闪念不被遮罩（缩进围栏随列表项闭合）");

  const fm = ["---", "title: x", "---", "## 2026-12-24"].join("\n");
  const m3 = maskOf(fm);
  ok(m3[0] && m3[1] && m3[2] && !m3[3], "F3 属性区整块遮罩，属性区之后不遮罩");

  const tab = ["## 2026-12-24", "- 09:00 闪念", "\t```js", "\tcode"].join("\n");
  const m4 = maskOf(tab);
  ok(m4.every((v) => !v), "F4 Tab 缩进正文里的围栏不算 opener，不改变分区");

  const tilde = ["## 2026-12-24", "~~~js", "code", "~~~", "- 08:00 已有"].join("\n");
  const m5 = maskOf(tilde);
  ok(m5[1] && m5[2] && m5[3] && !m5[4], "F5 波浪线围栏同样识别");

  const tick = ["## 2026-12-24", "```a`b", "code", "```", "- 08:00 已有"].join("\n");
  const m6 = maskOf(tick);
  ok(!m6[1], "F6 信息串里带反引号的行不算围栏 opener");

  const plain = ["## 2026-12-24", "- 08:00 已有", ""].join("\n");
  const r = applyFleetingAppend(plain, "2026-12-24", ENTRY);
  ok(r.includes("## 2026-12-24") && r.split("## 2026-12-24").length === 2, "F7 无围栏时追加不产生重复日期分区");
  ok(r.includes(ENTRY), "F7b 新闪念写入");
}

// ---------- 1.4.1 修复回归 ----------
console.log("1.4.1 修复回归：");
{
  // Bug 1：顶层围栏（至多 3 空格缩进）的内容里出现 flush-left 标题
  const b1 = ["## 2026-12-24", "", "  ```md", "# Example", "```", ""].join("\n");
  const m = maskOf(b1);
  ok(m[3], "R1a 顶层缩进围栏内的 flush-left 标题被遮罩");
  const r1 = maskedAfterAppend(b1, "2026-12-24", ENTRY);
  ok(r1.idx >= 0 && r1.masked === false, "R1b 新闪念不落在代码块里");
  ok(r1.lines.indexOf("# Example") < r1.lines.indexOf(ENTRY), "R1c 新闪念排在围栏之后");

  // Bug 2：列表项里未闭合的缩进围栏，后接 flush-left 带语言标签的围栏
  const b2 = [
    "## 2026-12-23",
    "- 09:00 昨天的闪念",
    "  ```js",
    "  console.log(1)",
    "```md",
    "内容",
    "```",
    "## 2026-12-24",
    "- 08:00 今天的闪念",
    "",
  ].join("\n");
  const m2 = maskOf(b2);
  ok(!m2[7] && !m2[8], "R2a 今天的日期标题与闪念不被吞进代码块");
  const r2 = maskedAfterAppend(b2, "2026-12-24", ENTRY);
  ok(r2.lines.filter((l) => l === "## 2026-12-24").length === 1, "R2b 追加后不产生重复日期分区");
  ok(r2.idx >= 0 && r2.masked === false, "R2c 新闪念不落在代码块里");
  ok(r2.lines.indexOf("- 08:00 今天的闪念") < r2.idx, "R2d 新闪念接在今天的已有闪念之后");
}

console.log(`围栏检查通过：${passed} 项`);
