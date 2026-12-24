# Fleeting Notes Capture

An Obsidian plugin for capturing fleeting ideas from a home panel and archiving them into monthly, weekly, or yearly Markdown files. Entries are grouped by date, recent notes show on the home view, and it works on mobile.

- **Quick capture** — type in the home panel, then click Save or press `Ctrl+Enter` (desktop).
- **Automatic archiving** — entries are written into one Markdown file per month, week, or year, grouped by date and ordered by time.
- **Flexible period** — archive monthly (`2026-06.md`), weekly (`2026-W23.md`), or yearly (`2026.md`).
- **Recent entries** — the home view lists this month / week / today, with count badges.
- **Jump to source** — click the arrow on an entry to open the archive file at that exact line. Renamed archive files are still recognized.
- **Robust parsing** — date headings with notes (e.g. `## 2026-06-01 meeting`) are still appended and parsed correctly.
- **Mobile ready** — `isDesktopOnly: false`, with a layout adapted for phones.
- **UI languages** — follows Obsidian's language setting: Simplified Chinese, Traditional Chinese, or English; anything else falls back to English. No separate setting.
- **Archive format is language-neutral** (`2026-06.md`, `## 2026-06-01`, `- 13:40`), so switching the interface language never affects existing notes.

Install from Obsidian's Community Plugins directory (search **Fleeting Notes Capture**), or see [安装](#安装) below for manual / BRAT installation. MIT license — see [LICENSE](./LICENSE).

---

# 闪念笔记

一个 Obsidian 插件：在主页面板内快速记录零散想法（闪念），自动按周期归档到 Markdown 文件，按日期分组展示，支持手机端。

安装：Obsidian 设置 → 第三方插件 → 浏览，搜「Fleeting Notes Capture」→ 安装启用。手动安装 / BRAT 方式见[安装](#安装)。

## 功能特性

- **快速记录** — 主页输入框写入内容，点击「记录」或按 `Ctrl+Enter`（桌面端）保存
- **自动归档** — 记录按周期写入一个归档文件，按日期分组、同日条目按时间正序追加（主页列表最新在前）
- **灵活周期** — 支持按月（`2026-06.md`）、按周（`2026-W23.md`）、按年（`2026.md`）归档
- **最近记录** — 主页展示本月 / 本周 / 今日记录，带计数徽章
- **定位原文** — 点击条目右侧箭头图标，直接跳转到归档文件中对应位置
- **容错性强** — 归档文件重命名后仍可识别；日期标题带备注（如 `## 2026-06-01 会议`）也能正确追加与解析
- **手机端可用** — `isDesktopOnly: false`，含移动端布局适配
- **简体 / 繁体 / English** — 界面跟随 Obsidian 语言设置；其他语言显示英文

---

## 使用方法

- 点击左侧功能区闪电图标，或运行命令 **打开闪念笔记主页**
- 在输入框中写入内容，点击「记录」或按 `Ctrl+Enter` 保存
- 记录右侧箭头图标可定位到原文件对应行
- 命令 **打开当前归档文件** 可直接打开正在写入的归档文件

## 数据文件

归档文件示例：

```markdown
## 2026-06-01

- 13:40
	内容第一行
	第二行
- 19:30
	晚上的记录

## 2026-06-02

- 08:15
	早上写的
```

格式约定：

- `## YYYY-MM-DD` 为日期分区标题，可在日期后附加备注，**备注与日期之间需以空格分隔**（`## 2026-06-01 会议`；写成 `## 2026-06-01会议` 会被视为一个新的日期分区，追加与解析两侧判定一致）
- `- HH:MM` 为条目时间戳，内容以 Tab 缩进，支持多行
- 手写的日期标题支持不补零（如 `## 2026-9-5`），插件会自动归入对应日期

归档格式只用日期和时间、与语言无关——切换界面语言后，原来的文件照常读写，不会改动。

## 设置项

| 设置 | 说明 |
| --- | --- |
| 存储目录 | 归档文件所在文件夹，留空为库根目录。修改后不会迁移已有文件 |
| 文件归档周期 | 新记录按 月 / 周 / 年 归档，切换不影响已有文件 |
| 主页显示范围 | 「最近记录」区域展示 本月 / 本周 / 今日 |

> 界面语言不提供单独选项：始终跟随 Obsidian 的界面语言（简体中文 / 繁体中文 / English，其他语言显示英文）。

## 行为说明

- 归档文件名可重命名（如加后缀），插件优先使用标准名 `2026-06.md`；找不到标准名时，只有文件名以同周期开头**且内容符合归档格式**的文件才会被当作备胎，普通笔记不会被误认或误写。使用非标准命名的归档文件时，插件会在首次写入时提示一次记录的写入位置并记住该文件名，之后不再重复提示
- 修改存储目录不会自动迁移已有文件，可手动移动后由插件重新识别
- 同一周期内若存在多个可识别文件，写入目标以标准文件名为准

---

## 安装

**社区市场（推荐）**：Obsidian 设置 → 第三方插件 → 浏览 → 搜「Fleeting Notes Capture」→ 安装启用。

**手动安装**：

1. 打开本仓库的 [Releases 页面](https://github.com/duany2026/obsidian-fleeting-notes/releases)，下载最新版本的 `main.js`、`manifest.json`、`styles.css` 三个文件（Obsidian 只认这三份文件，Release 不再附带 ZIP 包）
2. 在笔记库的 `.obsidian/plugins/` 下新建文件夹 `fleeting-notes-capture`，把三个文件放进去
3. 重启 Obsidian → 设置 → 第三方插件 → 启用「Fleeting Notes Capture」

**BRAT**：安装 [BRAT](https://github.com/TfTHacker/obsidian42-brat) 插件，添加仓库地址 `https://github.com/duany2026/obsidian-fleeting-notes`，可自动更新。

---

## 版本记录

### 1.4.1（2026-12-24）

- 修复：新闪念不再被写进代码块。日期标题下若有带缩进的顶层代码围栏、且围栏内容里有顶格标题，原先会把围栏误判为已结束，新闪念插到该标题之前、落进代码块里
- 修复：列表项里未闭合的代码围栏后面紧跟一个顶格围栏时，当天的日期标题与闪念会被整段当成代码内容，「最近」列表里看不到当天记录；再记一条还会在文件里写出一个重复的日期分区。现在顶格围栏会被正确识别，新闪念回到当天标题下
- 内部：只有列表项里的缩进围栏才随列表项结束而闭合，顶层围栏不再因缩进变浅而提前结束；新增围栏识别与归档写入的回归检查（17 项），发布流程自动执行

### 1.4.0（2026-12-24）

- 界面焕新（仅外观，功能与操作方式不变）：顶栏改为「大号日期 + 今日/本周/本月三段胶囊」，当前显示范围高亮（纯展示，点击无效、不改设置）
- 输入区改为悬浮圆角输入卡：聚焦时主色描边并带光晕，「记录」按钮改为胶囊形落在卡片右下角
- 最近记录改为按天分组的卡片流：日期小标签（今天/昨天主色）+ 渐隐细线，同一天的记录收进一组；记录卡片改为柔和浅底 + 发丝描边，悬停轻微上浮，定位按钮改为圆形；日期区块与卡片宽度在宽面板中居中、最宽 780px
- 空状态改为虚线圆角占位卡 + 主色淡底图标；最新一条记录入场有淡入上移动效（系统开启「减少动态效果」时不播放）
- 颜色全部取自 Obsidian 主题变量，浅色 / 深色 / 社区主题自动跟随；未新增任何按钮、设置、命令或文案

### 1.3.2（2026-12-24）

- 上架修复：界面语言读取改用带版本判断的官方接口（`requireApiVersion("1.8.7")`），不再触发「使用了高于最低支持版本的接口」的审核错误；最低支持版本仍为 Obsidian 1.7.2，旧版本自动走兼容回退，界面与行为不变
- 上架整理：README 首屏改为英文说明在前，满足社区目录的英文说明要求；Release 附件只保留 `main.js`、`manifest.json`、`styles.css` 三个 Obsidian 识别的文件，不再附带 ZIP 包
- 内部：定时器改用 `window.setTimeout` / `window.clearTimeout`，兼容弹出窗口

### 1.3.1（2026-12-13）

- 修复：同一分钟连写多条闪念时，点击最近列表跳转不再跳错行
- 修复：跨零点写闪念时，归档文件、日期标题和时间现在一定属于同一天
- 修复：闪念里粘贴过大段代码后，后续新闪念不再偶尔被显示成代码块内容
- 修复：属性写法特殊的归档文件，写入闪念不再破坏笔记属性区

### 1.3.0（2026-11-25）

- 新增：界面支持简体中文、繁体中文和英文三种语言，自动跟随 Obsidian 的界面语言，不需要另外设置；其他语言的 Obsidian 显示英文
- 简体中文界面的文字和以前完全一样
- 归档文件的格式不变（文件名、日期标题、时间行都只用数字），切换语言后原有记录照常显示、新记录照常写入同一个文件

### 1.2.8（2026-11-24）

- 上架合规：打开主页改用官方推荐的 `revealLeaf` 接口（最低 Obsidian 版本相应调整为 1.7.2）
- 发布工作流改为从 TypeScript 源码现场构建 main.js，保证发行版与源码一致
- 功能、数据格式和操作方式不变

### 1.2.7（2026-11-24）

- 上架合规：动态样式改用 Obsidian 推荐的 CSS 属性接口与类名，设置页标题统一使用原生设置组件
- 上架合规：卸载时不再强制移动用户的主页分页，打开主页改用兼容旧版的激活接口
- 最低 Obsidian 版本调整为 1.4.0，以使用创建归档目录所需的官方接口
- 功能、数据格式和操作方式不变

### 1.2.6（2026-11-24）

- 上架合规：把当前版本的 TypeScript 源码纳入仓库，补回可复现的 esbuild 构建配置
- 上架合规：manifest 描述改用完整英文句子，README 增加英文概述
- 清理样式中重复的 CSS 属性声明
- 功能、数据格式和操作方式不变

### 1.2.5（2026-11-24）

- 上架合规：目录显示名改为 `Fleeting Notes Capture`（中文名仍为「闪念笔记」），符合 Obsidian 仅允许 Basic Latin 字符的命名规则
- 功能、数据格式和操作方式不变

### 1.2.4（2026-11-17）

问题修复与发版方式调整。**界面和操作方式都没有变化**。

- 改进：发版方式与其他插件统一——发行版现在带 `main.js`/`manifest.json`/`styles.css` 三个独立文件，Obsidian 客户端可直接更新（以前只发压缩包，客户端认不到）
- 加固：保存后插件自己的写入事件现在一定被识别，不再偶发多刷一次页面
- 内部：几个界面定时器改为跟踪管理，关闭面板或重载插件时不再残留

### 1.2.3（2026-11-16）

- 修复：在归档文件里手写其他标题小节（如 `## 杂记`）时，其下的时间记录不再被算进上一个日期，主页列表不再出现「不属于那天」的条目
- 修复：归档文件被手工编辑后，「定位到原文件」可能跳到另一条时间相近的记录——现在会核对时间，对不上就重新搜索
- 修复：归档文件中代码块（``` 围栏）里的示例日期标题和时间行不再被误当成真实分区与记录，新记录也不会被写进代码块里
- 修复：页面开着过夜后「今日/本周/本月」徽标仍停在昨天——现在跨零点自动刷新；跨月/跨周/跨年后新记录也会正确写入新的归档文件
- 修复：同步盘产生的冲突副本（如 `2026-06 1.md`）不再被选作写入目标，避免新记录写进迟早被清理的残片文件
- 改进：记录一条闪念后主页只刷新一次，不再重复渲染
- 修复：连续快速修改设置时，偶发「设置已保存」的提示先于真实落盘

### 1.2.2（2026-10-24）

- 修复：向 CRLF 行尾的归档文件追加记录时，新增行混入裸 LF——现新增行全部跟随文件已有行尾（与「重要日子」插件同口径）；解析侧同步剥离内容行尾的 `\r`，LF 原件与 CRLF 备份副本这类跨行尾风格的重复记录也能正确合并为一条
- 改进：禁用/卸载插件时关闭主页视图，不再残留死视图
- 文案：「文件归档周期」设置说明更正——切换周期后「最近记录」仅读取按当前周期归档的文件，旧周期文件中的历史不会出现在列表（原文案「历史记录仍可在列表中查看」言过其实）

### 1.2.1（2026-09-02）

- 修复：同一分钟内记录的两条完全相同内容，主页列表只显示一条（去重键现附带条目在文件内的出现序号；跨文件的备份副本仍会正确合并为一条）
- 修复：解析侧日期分区标题补齐边界判定，`## 2026-09-051` 这类畸形标题不再被静默归入 2026-09-05，与追加侧行为一致
- 修复：归档备胎的内容识别收紧为「时间戳行后紧跟 Tab 缩进内容行」，带时间清单的普通笔记（如会议纪要）不再被误认为归档文件
- 修复：同时打开多个主页视图（拆分页签）时，文件变更事件现会刷新全部主页视图，而非仅第一个
- 修复：主页视图重建时旧 ResizeObserver 未断开，可能产生滞留的冗余回调
- 修复：存储目录输入含非法值（如 `..` 段）被净化后，输入框现会立即回显净化结果
- 体验：同分钟同内容的重复记录正确显示；带时间清单的普通笔记不再被误认成归档文件；拆分多开的主页视图实时同步刷新；长期使用不再积累冗余回调

> 1.2.0 及更早版本的变更未单独记录版本日志。

---

## 开发

插件由 `src/` 下的 TypeScript 源码经 esbuild 打包为 `main.js`，源码随仓库保存。运行 `npm install` 后执行 `npm run build` 可重新生成 `main.js`；发行版只包含运行所需文件，不携带 `src/` 与开发依赖。

发布打包时只包含 `main.js`、`manifest.json`、`styles.css`（可选 `versions.json`），**不要携带本地 `data.json`**——其中存的是作者本机的个人设置（如存储目录），会干扰新用户的初始化。

## License

MIT — 见 [LICENSE](./LICENSE)。作者：**duany**（[@duany2026](https://github.com/duany2026)）
