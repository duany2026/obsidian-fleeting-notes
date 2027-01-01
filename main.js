var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target2, all) => {
  for (var name in all)
    __defProp(target2, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/main.ts
var main_exports = {};
__export(main_exports, {
  default: () => FleetingNotesPlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian7 = require("obsidian");

// src/types.ts
var DEFAULT_SETTINGS = {
  storageFolder: "",
  filePeriod: "month",
  displayRange: "month",
  acceptedFallbackNames: []
};

// src/journal.ts
var import_obsidian3 = require("obsidian");

// src/note-manager.ts
var import_obsidian2 = require("obsidian");

// src/i18n.ts
var import_obsidian = require("obsidian");
var zhCN = {
  "plugin.name": "\u95EA\u5FF5\u7B14\u8BB0",
  "cmd.openHomepage": "\u6253\u5F00\u95EA\u5FF5\u7B14\u8BB0\u4E3B\u9875",
  "cmd.openCurrent": "\u6253\u5F00\u5F53\u524D\u5F52\u6863\u6587\u4EF6",
  "notice.folderDotDot": "\u5B58\u50A8\u76EE\u5F55\u4E0D\u5141\u8BB8\u5305\u542B .. \u6BB5",
  "notice.folderReserved": "\u5B58\u50A8\u76EE\u5F55\u4E0D\u80FD\u6307\u5411\u914D\u7F6E\u76EE\u5F55\uFF08{dir}\uFF09",
  "notice.saveSettingsFailed": "\u95EA\u5FF5\u7B14\u8BB0\uFF1A\u8BBE\u7F6E\u4FDD\u5B58\u5931\u8D25",
  "notice.openCurrentFailed": "\u6253\u5F00\u5F52\u6863\u6587\u4EF6\u5931\u8D25\uFF1A{msg}",
  "notice.writeTarget": "\u95EA\u5FF5\u7B14\u8BB0\uFF1A\u672C\u6B21\u53CA\u4E4B\u540E\u7684\u8BB0\u5F55\u5C06\u5199\u5165\u300C{name}\u300D",
  "notice.fileMissing": "\u5F52\u6863\u6587\u4EF6\u4E0D\u5B58\u5728\u6216\u5DF2\u88AB\u79FB\u52A8",
  "notice.locateFailed": "\u672A\u80FD\u5B9A\u4F4D\u5230\u8BE5\u6761\u8BB0\u5F55\uFF0C\u6587\u4EF6\u5185\u5BB9\u53EF\u80FD\u5DF2\u53D8\u5316",
  "notice.saveFailed": "\u4FDD\u5B58\u5931\u8D25\uFF1A{msg}",
  "notice.retry": "\u8BF7\u91CD\u8BD5",
  "error.openFile": "\u6253\u5F00\u6587\u4EF6\u5931\u8D25\uFF1A{path} \u2014 {msg}",
  "error.writeFile": "\u5199\u5165\u6587\u4EF6\u5931\u8D25\uFF1A{path} \u2014 {msg}",
  "view.placeholder": "\u8BB0\u4E0B\u6B64\u523B\u7684\u60F3\u6CD5\u2026",
  "view.submit": "\u8BB0\u5F55",
  "view.recent": "\u6700\u8FD1\u8BB0\u5F55",
  "view.headerDate": "{month}{day}\u65E5 {weekday}",
  "view.badge.today": "\u4ECA\u65E5 {n}",
  "view.badge.week": "\u672C\u5468 {n}",
  "view.badge.month": "\u672C\u6708 {n}",
  "view.today": "\u4ECA\u5929",
  "view.yesterday": "\u6628\u5929",
  "view.empty.title": "\u8FD8\u6CA1\u6709\u8BB0\u5F55",
  "view.empty.sub": "\u5199\u4E0B\u4F60\u7684\u7B2C\u4E00\u4E2A\u60F3\u6CD5\u5427",
  "view.emptyRange.title": "\u5F53\u524D\u8303\u56F4\u65E0\u8BB0\u5F55",
  "view.emptyRange.sub": "\u53EF\u70B9\u51FB\u9876\u90E8\u300C\u4ECA\u65E5 / \u672C\u5468 / \u672C\u6708\u300D\u5207\u6362\u8303\u56F4",
  "view.goto": "\u5B9A\u4F4D\u5230\u539F\u6587\u4EF6",
  "view.loadFailed": "\u52A0\u8F7D\u5931\u8D25",
  "view.reopen": "\u8BF7\u91CD\u65B0\u6253\u5F00\u4E3B\u9875",
  "weekday.0": "\u5468\u65E5",
  "weekday.1": "\u5468\u4E00",
  "weekday.2": "\u5468\u4E8C",
  "weekday.3": "\u5468\u4E09",
  "weekday.4": "\u5468\u56DB",
  "weekday.5": "\u5468\u4E94",
  "weekday.6": "\u5468\u516D",
  "month.1": "1\u6708",
  "month.2": "2\u6708",
  "month.3": "3\u6708",
  "month.4": "4\u6708",
  "month.5": "5\u6708",
  "month.6": "6\u6708",
  "month.7": "7\u6708",
  "month.8": "8\u6708",
  "month.9": "9\u6708",
  "month.10": "10\u6708",
  "month.11": "11\u6708",
  "month.12": "12\u6708",
  "settings.heading": "\u95EA\u5FF5\u7B14\u8BB0\u8BBE\u7F6E",
  "settings.folder.name": "\u5B58\u50A8\u76EE\u5F55",
  "settings.folder.desc": "\u95EA\u5FF5\u7B14\u8BB0\u6587\u4EF6\u6240\u5728\u7684\u6587\u4EF6\u5939\u8DEF\u5F84\u3002\u4F8B\u5982\uFF1A\u8BBE\u4E3A\u300C\u95EA\u5FF5\u7B14\u8BB0\u300D\uFF0C\u6587\u4EF6\u5C06\u4FDD\u5B58\u5728 \u95EA\u5FF5\u7B14\u8BB0/2026-06.md\u3002\u7559\u7A7A\u5219\u653E\u5728\u4ED3\u5E93\u6839\u76EE\u5F55\u3002\u4FEE\u6539\u76EE\u5F55\u4E0D\u4F1A\u81EA\u52A8\u8FC1\u79FB\u5DF2\u6709\u6587\u4EF6\u3002",
  "settings.folder.placeholder": "\u7559\u7A7A = \u4ED3\u5E93\u6839\u76EE\u5F55",
  "settings.period.name": "\u6587\u4EF6\u5F52\u6863\u5468\u671F",
  "settings.period.desc": "\u65B0\u8BB0\u5F55\u7684\u5F52\u6863\u65B9\u5F0F\u3002\u5207\u6362\u53EA\u5F71\u54CD\u65B0\u8BB0\u5F55\u5199\u5165\u54EA\u4E2A\u6587\u4EF6\uFF0C\u5DF2\u6709\u6587\u4EF6\u4FDD\u6301\u4E0D\u53D8\uFF1B\u300C\u6700\u8FD1\u8BB0\u5F55\u300D\u4EC5\u8BFB\u53D6\u6309\u5F53\u524D\u5468\u671F\u5F52\u6863\u7684\u6587\u4EF6\u3002",
  "settings.period.month": "\u6309\u6708\uFF082026-06.md\uFF09",
  "settings.period.week": "\u6309\u5468\uFF082026-W23.md\uFF09",
  "settings.period.year": "\u6309\u5E74\uFF082026.md\uFF09",
  "settings.range.name": "\u4E3B\u9875\u663E\u793A\u8303\u56F4",
  "settings.range.desc": "\u300C\u6700\u8FD1\u8BB0\u5F55\u300D\u533A\u57DF\u5C55\u793A\u7684\u65F6\u95F4\u8303\u56F4\uFF0C\u4E5F\u53EF\u76F4\u63A5\u70B9\u51FB\u4E3B\u9875\u9876\u90E8\u7684\u80F6\u56CA\u5207\u6362\u3002",
  "settings.range.month": "\u672C\u6708",
  "settings.range.week": "\u672C\u5468",
  "settings.range.today": "\u4ECA\u65E5",
  "settings.help.heading": "\u4F7F\u7528\u8BF4\u660E",
  "settings.help.p1": "\u5728\u4E3B\u9875\u8F93\u5165\u6846\u4E2D\u5199\u5165\u5185\u5BB9\uFF0C\u70B9\u51FB\u300C\u8BB0\u5F55\u300D\u6216\u6309 Ctrl+Enter \u4FDD\u5B58\u3002\u8BB0\u5F55\u6309\u6708\uFF08/\u5468/\u5E74\uFF09\u5F52\u6863\u5230\u4E00\u4E2A Markdown \u6587\u4EF6\u4E2D\uFF0C\u6309\u65E5\u671F\u5206\u7EC4\u3001\u6309\u65F6\u95F4\u6392\u5E8F\u3002",
  "settings.help.p2": "\u4F60\u53EF\u4EE5\u70B9\u51FB\u6BCF\u6761\u8BB0\u5F55\u53F3\u4FA7\u7684\u7BAD\u5934\u56FE\u6807\u5B9A\u4F4D\u5230\u539F\u6587\u4EF6\u5BF9\u5E94\u4F4D\u7F6E\uFF0C\u4E5F\u53EF\u4EE5\u76F4\u63A5\u6253\u5F00\u5F52\u6863\u6587\u4EF6\u624B\u5DE5\u7F16\u8F91\u3002\u6587\u4EF6\u91CD\u547D\u540D\u540E\u63D2\u4EF6\u4ECD\u80FD\u6B63\u786E\u8BC6\u522B\u3002",
  "settings.example.heading": "\u6587\u4EF6\u683C\u5F0F\u793A\u4F8B",
  "settings.example.line1": "\u5185\u5BB9\u7B2C\u4E00\u884C",
  "settings.example.line2": "\u7B2C\u4E8C\u884C",
  "settings.example.evening": "\u665A\u4E0A\u7684\u8BB0\u5F55",
  "settings.example.morning": "\u65E9\u4E0A\u5199\u7684"
};
var zhTW = {
  "plugin.name": "\u9583\u5FF5\u7B46\u8A18",
  "cmd.openHomepage": "\u958B\u555F\u9583\u5FF5\u7B46\u8A18\u4E3B\u9801",
  "cmd.openCurrent": "\u958B\u555F\u76EE\u524D\u7684\u6B78\u6A94\u6A94\u6848",
  "notice.folderDotDot": "\u5132\u5B58\u76EE\u9304\u4E0D\u5141\u8A31\u5305\u542B .. \u6BB5",
  "notice.folderReserved": "\u5132\u5B58\u76EE\u9304\u4E0D\u80FD\u6307\u5411\u8A2D\u5B9A\u76EE\u9304\uFF08{dir}\uFF09",
  "notice.saveSettingsFailed": "\u9583\u5FF5\u7B46\u8A18\uFF1A\u8A2D\u5B9A\u5132\u5B58\u5931\u6557",
  "notice.openCurrentFailed": "\u958B\u555F\u6B78\u6A94\u6A94\u6848\u5931\u6557\uFF1A{msg}",
  "notice.writeTarget": "\u9583\u5FF5\u7B46\u8A18\uFF1A\u672C\u6B21\u53CA\u4E4B\u5F8C\u7684\u8A18\u9304\u5C07\u5BEB\u5165\u300C{name}\u300D",
  "notice.fileMissing": "\u6B78\u6A94\u6A94\u6848\u4E0D\u5B58\u5728\u6216\u5DF2\u88AB\u79FB\u52D5",
  "notice.locateFailed": "\u672A\u80FD\u5B9A\u4F4D\u5230\u8A72\u7B46\u8A18\u9304\uFF0C\u6A94\u6848\u5167\u5BB9\u53EF\u80FD\u5DF2\u8B8A\u66F4",
  "notice.saveFailed": "\u5132\u5B58\u5931\u6557\uFF1A{msg}",
  "notice.retry": "\u8ACB\u91CD\u8A66",
  "error.openFile": "\u958B\u555F\u6A94\u6848\u5931\u6557\uFF1A{path} \u2014 {msg}",
  "error.writeFile": "\u5BEB\u5165\u6A94\u6848\u5931\u6557\uFF1A{path} \u2014 {msg}",
  "view.placeholder": "\u8A18\u4E0B\u6B64\u523B\u7684\u60F3\u6CD5\u2026",
  "view.submit": "\u8A18\u9304",
  "view.recent": "\u6700\u8FD1\u8A18\u9304",
  "view.headerDate": "{month}{day}\u65E5 {weekday}",
  "view.badge.today": "\u4ECA\u65E5 {n}",
  "view.badge.week": "\u672C\u9031 {n}",
  "view.badge.month": "\u672C\u6708 {n}",
  "view.today": "\u4ECA\u5929",
  "view.yesterday": "\u6628\u5929",
  "view.empty.title": "\u9084\u6C92\u6709\u8A18\u9304",
  "view.empty.sub": "\u5BEB\u4E0B\u4F60\u7684\u7B2C\u4E00\u500B\u60F3\u6CD5\u5427",
  "view.emptyRange.title": "\u76EE\u524D\u7BC4\u570D\u6C92\u6709\u8A18\u9304",
  "view.emptyRange.sub": "\u53EF\u9EDE\u64CA\u9802\u90E8\u300C\u4ECA\u65E5 / \u672C\u9031 / \u672C\u6708\u300D\u5207\u63DB\u7BC4\u570D",
  "view.goto": "\u5B9A\u4F4D\u5230\u539F\u59CB\u6A94\u6848",
  "view.loadFailed": "\u8F09\u5165\u5931\u6557",
  "view.reopen": "\u8ACB\u91CD\u65B0\u958B\u555F\u4E3B\u9801",
  "weekday.0": "\u9031\u65E5",
  "weekday.1": "\u9031\u4E00",
  "weekday.2": "\u9031\u4E8C",
  "weekday.3": "\u9031\u4E09",
  "weekday.4": "\u9031\u56DB",
  "weekday.5": "\u9031\u4E94",
  "weekday.6": "\u9031\u516D",
  "month.1": "1\u6708",
  "month.2": "2\u6708",
  "month.3": "3\u6708",
  "month.4": "4\u6708",
  "month.5": "5\u6708",
  "month.6": "6\u6708",
  "month.7": "7\u6708",
  "month.8": "8\u6708",
  "month.9": "9\u6708",
  "month.10": "10\u6708",
  "month.11": "11\u6708",
  "month.12": "12\u6708",
  "settings.heading": "\u9583\u5FF5\u7B46\u8A18\u8A2D\u5B9A",
  "settings.folder.name": "\u5132\u5B58\u76EE\u9304",
  "settings.folder.desc": "\u9583\u5FF5\u7B46\u8A18\u6A94\u6848\u6240\u5728\u7684\u8CC7\u6599\u593E\u8DEF\u5F91\u3002\u4F8B\u5982\uFF1A\u8A2D\u70BA\u300C\u9583\u5FF5\u7B46\u8A18\u300D\uFF0C\u6A94\u6848\u5C07\u5132\u5B58\u5728 \u9583\u5FF5\u7B46\u8A18/2026-06.md\u3002\u7559\u7A7A\u5247\u653E\u5728\u5132\u5B58\u5EAB\u6839\u76EE\u9304\u3002\u4FEE\u6539\u76EE\u9304\u4E0D\u6703\u81EA\u52D5\u642C\u79FB\u5DF2\u6709\u6A94\u6848\u3002",
  "settings.folder.placeholder": "\u7559\u7A7A = \u5132\u5B58\u5EAB\u6839\u76EE\u9304",
  "settings.period.name": "\u6A94\u6848\u6B78\u6A94\u9031\u671F",
  "settings.period.desc": "\u65B0\u8A18\u9304\u7684\u6B78\u6A94\u65B9\u5F0F\u3002\u5207\u63DB\u53EA\u5F71\u97FF\u65B0\u8A18\u9304\u5BEB\u5165\u54EA\u500B\u6A94\u6848\uFF0C\u5DF2\u6709\u6A94\u6848\u4FDD\u6301\u4E0D\u8B8A\uFF1B\u300C\u6700\u8FD1\u8A18\u9304\u300D\u50C5\u8B80\u53D6\u6309\u76EE\u524D\u9031\u671F\u6B78\u6A94\u7684\u6A94\u6848\u3002",
  "settings.period.month": "\u6309\u6708\uFF082026-06.md\uFF09",
  "settings.period.week": "\u6309\u9031\uFF082026-W23.md\uFF09",
  "settings.period.year": "\u6309\u5E74\uFF082026.md\uFF09",
  "settings.range.name": "\u4E3B\u9801\u986F\u793A\u7BC4\u570D",
  "settings.range.desc": "\u300C\u6700\u8FD1\u8A18\u9304\u300D\u5340\u57DF\u986F\u793A\u7684\u6642\u9593\u7BC4\u570D\uFF0C\u4E5F\u53EF\u76F4\u63A5\u9EDE\u64CA\u4E3B\u9801\u9802\u90E8\u7684\u81A0\u56CA\u5207\u63DB\u3002",
  "settings.range.month": "\u672C\u6708",
  "settings.range.week": "\u672C\u9031",
  "settings.range.today": "\u4ECA\u65E5",
  "settings.help.heading": "\u4F7F\u7528\u8AAA\u660E",
  "settings.help.p1": "\u5728\u4E3B\u9801\u8F38\u5165\u6846\u4E2D\u5BEB\u5165\u5167\u5BB9\uFF0C\u9EDE\u64CA\u300C\u8A18\u9304\u300D\u6216\u6309 Ctrl+Enter \u5132\u5B58\u3002\u8A18\u9304\u6309\u6708\uFF08/\u9031/\u5E74\uFF09\u6B78\u6A94\u5230\u4E00\u500B Markdown \u6A94\u6848\u4E2D\uFF0C\u6309\u65E5\u671F\u5206\u7D44\u3001\u6309\u6642\u9593\u6392\u5E8F\u3002",
  "settings.help.p2": "\u4F60\u53EF\u4EE5\u9EDE\u64CA\u6BCF\u7B46\u8A18\u9304\u53F3\u5074\u7684\u7BAD\u982D\u5716\u793A\u5B9A\u4F4D\u5230\u539F\u59CB\u6A94\u6848\u5C0D\u61C9\u4F4D\u7F6E\uFF0C\u4E5F\u53EF\u4EE5\u76F4\u63A5\u958B\u555F\u6B78\u6A94\u6A94\u6848\u624B\u52D5\u7DE8\u8F2F\u3002\u6A94\u6848\u91CD\u65B0\u547D\u540D\u5F8C\u5916\u639B\u4ECD\u80FD\u6B63\u78BA\u8B58\u5225\u3002",
  "settings.example.heading": "\u6A94\u6848\u683C\u5F0F\u7BC4\u4F8B",
  "settings.example.line1": "\u5167\u5BB9\u7B2C\u4E00\u884C",
  "settings.example.line2": "\u7B2C\u4E8C\u884C",
  "settings.example.evening": "\u665A\u4E0A\u7684\u8A18\u9304",
  "settings.example.morning": "\u65E9\u4E0A\u5BEB\u7684"
};
var en = {
  "plugin.name": "Fleeting notes",
  "cmd.openHomepage": "Open fleeting notes",
  "cmd.openCurrent": "Open current archive file",
  "notice.folderDotDot": 'The storage folder cannot contain ".." segments',
  "notice.folderReserved": "The storage folder cannot point to the config folder ({dir})",
  "notice.saveSettingsFailed": "Fleeting notes: failed to save settings",
  "notice.openCurrentFailed": "Failed to open the archive file: {msg}",
  "notice.writeTarget": 'Fleeting notes: this and future entries go to "{name}"',
  "notice.fileMissing": "The archive file doesn't exist or was moved",
  "notice.locateFailed": "Couldn't find this entry \u2014 the file may have changed",
  "notice.saveFailed": "Failed to save: {msg}",
  "notice.retry": "try again",
  "error.openFile": "Failed to open file: {path} \u2014 {msg}",
  "error.writeFile": "Failed to write file: {path} \u2014 {msg}",
  "view.placeholder": "Capture the thought on your mind\u2026",
  "view.submit": "Save",
  "view.recent": "Recent entries",
  "view.headerDate": "{weekday}, {month} {day}",
  "view.badge.today": "Today {n}",
  "view.badge.week": "This week {n}",
  "view.badge.month": "This month {n}",
  "view.today": "Today",
  "view.yesterday": "Yesterday",
  "view.empty.title": "No entries yet",
  "view.empty.sub": "Write down your first idea",
  "view.emptyRange.title": "No entries in this range",
  "view.emptyRange.sub": "Switch range using Today / This week / This month above",
  "view.goto": "Show in file",
  "view.loadFailed": "Failed to load",
  "view.reopen": "Please reopen the home view",
  "weekday.0": "Sun",
  "weekday.1": "Mon",
  "weekday.2": "Tue",
  "weekday.3": "Wed",
  "weekday.4": "Thu",
  "weekday.5": "Fri",
  "weekday.6": "Sat",
  "month.1": "Jan",
  "month.2": "Feb",
  "month.3": "Mar",
  "month.4": "Apr",
  "month.5": "May",
  "month.6": "Jun",
  "month.7": "Jul",
  "month.8": "Aug",
  "month.9": "Sep",
  "month.10": "Oct",
  "month.11": "Nov",
  "month.12": "Dec",
  "settings.heading": "Fleeting notes",
  "settings.folder.name": "Storage folder",
  "settings.folder.desc": 'Folder that holds the archive files. For example, set it to "Fleeting" and entries are saved in Fleeting/2026-06.md. Leave empty to use the vault root. Changing the folder does not move existing files.',
  "settings.folder.placeholder": "Empty = vault root",
  "settings.period.name": "Archive period",
  "settings.period.desc": 'How new entries are archived. Switching only changes which file new entries go to; existing files stay as they are. "Recent entries" only reads files of the current period.',
  "settings.period.month": "Monthly (2026-06.md)",
  "settings.period.week": "Weekly (2026-W23.md)",
  "settings.period.year": "Yearly (2026.md)",
  "settings.range.name": "Home display range",
  "settings.range.desc": 'Time range shown in "Recent entries". You can also click the pills at the top of the home view to switch.',
  "settings.range.month": "This month",
  "settings.range.week": "This week",
  "settings.range.today": "Today",
  "settings.help.heading": "How to use",
  "settings.help.p1": 'Type in the input box on the home view, then click "Save" or press Ctrl+Enter. Entries are archived into one Markdown file per month (or week / year), grouped by date and sorted by time.',
  "settings.help.p2": "Click the arrow on an entry to jump to it in the archive file, or open the file and edit by hand. Renamed archive files are still recognized.",
  "settings.example.heading": "File format example",
  "settings.example.line1": "First line of the entry",
  "settings.example.line2": "Second line",
  "settings.example.evening": "An evening note",
  "settings.example.morning": "Written in the morning"
};
var I18N = { "zh-CN": zhCN, "zh-TW": zhTW, en };
var I18N_LANG = "zh-CN";
function resolveLanguage(code) {
  if (!code || typeof code !== "string") return "en";
  const lower = code.toLowerCase();
  if (lower.startsWith("zh")) {
    return /hant|tw|hk|mo/.test(lower) ? "zh-TW" : "zh-CN";
  }
  return "en";
}
function initLanguage() {
  let code;
  try {
    code = (0, import_obsidian.requireApiVersion)("1.8.7") ? (0, import_obsidian.getLanguage)() : import_obsidian.moment.locale();
  } catch (e) {
    code = void 0;
  }
  I18N_LANG = resolveLanguage(code);
  return I18N_LANG;
}
function tr(key, vars) {
  var _a, _b, _c;
  const s = (_c = (_b = (_a = I18N[I18N_LANG]) == null ? void 0 : _a[key]) != null ? _b : I18N["zh-CN"][key]) != null ? _c : key;
  if (!vars) return s;
  return s.replace(/\{(\w+)\}/g, (m0, name) => vars[name] === void 0 || vars[name] === null ? m0 : String(vars[name]));
}
function errorText(e, fallback) {
  var _a;
  const m = e == null ? void 0 : e.message;
  if (typeof m === "string" && m) return m;
  if (fallback !== void 0) return fallback;
  return typeof e === "string" || typeof e === "number" ? String(e) : (_a = JSON.stringify(e)) != null ? _a : "";
}

// src/note-manager.ts
function dayHeader(line) {
  const match = line.match(/^ {0,3}##[ \t]+(\d{4})-(\d{1,2})-(\d{1,2})(?=\s|$)/);
  return match ? `${match[1]}-${match[2].padStart(2, "0")}-${match[3].padStart(2, "0")}` : null;
}
var HEADING_BOUNDARY = /^ {0,3}#{1,2}(?=[ \t]|\r?$)/;
var TIME_ITEM = /^- (\d{1,2}):(\d{2})(?=[ \t]|\r?$)/;
var FM_OPENER = /^\uFEFF?---[ \t]*\r?$/;
function isFrontmatterOpener(line) {
  return FM_OPENER.test(line || "");
}
function isSyncConflictCopy(name) {
  return /\s\d+\.md$/i.test(name) || /\s*\(\d+\)\.md$/i.test(name) || /\.sync-conflict-/i.test(name);
}
function frontmatterEnd(lines) {
  if (!isFrontmatterOpener(lines[0])) return -1;
  for (let i = 1; i < lines.length; i++) {
    if (/^---[ \t]*\r?$/.test(lines[i])) return i;
  }
  return -1;
}
var LIST_ITEM = /^ {0,3}(?:[-*+]|\d{1,9}[.)])(?:\s|$)/;
function fenceInListItem(lines, openIdx, start, fenceIndent) {
  for (let k = openIdx - 1; k >= start; k--) {
    const raw = lines[k].replace(/\r$/, "");
    if (!raw.trim()) continue;
    if (LIST_ITEM.test(raw)) return true;
    const indent = raw.match(/^[ \t]*/)[0].replace(/\t/g, "    ").length;
    if (indent < fenceIndent) return false;
  }
  return false;
}
function fenceMask(lines) {
  const fmEnd = frontmatterEnd(lines);
  if (fmEnd === -1 && isFrontmatterOpener(lines[0])) {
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
    const raw = lines[i].replace(/\r$/, "");
    const match = raw.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);
    if (openLine >= 0) {
      if (match && match[1].startsWith(marker) && !match[2].trim()) {
        mask[i] = true;
        openLine = -1;
        continue;
      }
      const indent = raw.match(/^[ \t]*/)[0].replace(/\t/g, "    ").length;
      if (inList && raw.trim() && indent < fenceIndent) {
        openLine = -1;
      } else {
        mask[i] = true;
        continue;
      }
    }
    if (match && !(match[1][0] === "`" && match[2].includes("`"))) {
      marker = match[1];
      openLine = i;
      fenceIndent = raw.match(/^ */)[0].length;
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
  if (frontmatterEnd(lines) === -1 && isFrontmatterOpener(lines[0])) {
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
  if (insertIdx === openLine && lines[openLine].startsWith("  ")) {
    const closing = lines[openLine].slice(0, lines[openLine].indexOf(marker)) + marker;
    const separator = existing.endsWith("\n") ? "" : eol;
    const header3 = headerIdx < 0 ? eol + `## ${todayStr}` + eol + eol : "";
    return existing + separator + closing + eol + header3 + entryEol + eol;
  }
  const before = lines.slice(0, insertIdx).join("\n").replace(/(?:\r?\n)*\r?$/, "");
  const rest = lines.slice(insertIdx).join("\n");
  const header2 = headerIdx < 0 ? (before ? eol : "") + `## ${todayStr}` + eol + eol : "";
  const separatorBeforeRest = rest ? eol : "";
  return (before ? before + eol : "") + header2 + entryEol + eol + separatorBeforeRest + rest;
}
var _NoteManager = class _NoteManager {
  constructor(app, settings, persistSettings) {
    this.app = app;
    this.settings = settings;
    this._acceptedFallbackNames = new Set(Array.isArray(settings.acceptedFallbackNames) ? settings.acceptedFallbackNames : []);
    this.persistSettings = persistSettings || null;
    this.currentFilePathCache = null;
    this.currentFilePathCacheKey = null;
    this.writeQueue = Promise.resolve();
    this._selfWriteExpiries = /* @__PURE__ */ new Map();
  }
  // 自写回声登记带有效期：不依赖同步返回时序，异步到达的 modify/create 回声也能被消费一次；
  // 未被消费的标记到期自动失效，后续外部手工编辑不会被误吞。
  _markSelfWrite(path, nowMs = Date.now()) {
    for (const [p, exp] of this._selfWriteExpiries) {
      if (exp <= nowMs) this._selfWriteExpiries.delete(p);
    }
    this._selfWriteExpiries.set(path, nowMs + _NoteManager.SELF_WRITE_TTL_MS);
  }
  _clearSelfWrite(path) {
    this._selfWriteExpiries.delete(path);
  }
  consumeSelfWrite(path, nowMs = Date.now()) {
    const exp = this._selfWriteExpiries.get(path);
    if (exp === void 0) return false;
    this._selfWriteExpiries.delete(path);
    return exp > nowMs;
  }
  enqueueWrite(task) {
    const run = this.writeQueue.then(task, task);
    this.writeQueue = run.then(() => {
    }, () => {
    });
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
    const dayDiff = Math.round((date.getTime() - jan1.getTime()) / 864e5);
    const weekNum = Math.ceil((dayDiff + 1) / 7);
    return `${year}-W${String(weekNum).padStart(2, "0")}`;
  }
  getYearStr(d) {
    return `${d.getFullYear()}`;
  }
  getTodayStr(now = /* @__PURE__ */ new Date()) {
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  }
  getTimeStr(now = /* @__PURE__ */ new Date()) {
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
  getCurrentPeriodId(now = /* @__PURE__ */ new Date()) {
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
    const defaultPath = folder ? (0, import_obsidian2.normalizePath)(`${folder}/${defaultFileName}`) : (0, import_obsidian2.normalizePath)(defaultFileName);
    let result = null;
    const directHit = this.app.vault.getAbstractFileByPath(defaultPath);
    if (directHit instanceof import_obsidian2.TFile) {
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
    if (this.app.vault.getAbstractFileByPath(dirPath) instanceof import_obsidian2.TFolder)
      return;
    const parent = dirPath.substring(0, dirPath.lastIndexOf("/"));
    if (parent)
      await this.ensureDirectoryExists(parent);
    if (!this.app.vault.getAbstractFileByPath(dirPath)) {
      try {
        await this.app.vault.createFolder(dirPath);
      } catch (e) {
        if (!(this.app.vault.getAbstractFileByPath(dirPath) instanceof import_obsidian2.TFolder)) {
          throw e;
        }
      }
    }
  }
  async ensureFileExists(filePath, initialContent) {
    const existing = this.app.vault.getAbstractFileByPath(filePath);
    if (existing instanceof import_obsidian2.TFile)
      return { file: existing, created: false };
    const dir = filePath.substring(0, filePath.lastIndexOf("/"));
    await this.ensureDirectoryExists(dir);
    try {
      const file = await this.app.vault.create(filePath, initialContent);
      return { file, created: true };
    } catch (e) {
      const retry = this.app.vault.getAbstractFileByPath(filePath);
      if (retry instanceof import_obsidian2.TFile) return { file: retry, created: false };
      throw e;
    }
  }
  async ensureCurrentFile() {
    const filePath = await this.getCurrentFilePath();
    const { file } = await this.ensureFileExists(filePath, "");
    return file;
  }
  async appendEntry(content) {
    const now = /* @__PURE__ */ new Date();
    return this.enqueueWrite(() => this._appendEntryUnchecked(content, now));
  }
  async _appendEntryUnchecked(content, now) {
    const period = this.getCurrentPeriodId(now);
    const filePath = await this.getCurrentFilePath(period);
    const todayStr = this.getTodayStr(now);
    const indented = content.split(/\r?\n/).map((line) => "	" + line).join("\n");
    const entry = `- ${this.getTimeStr(now)}
${indented}`;
    const append2 = (existing) => applyFleetingAppend(existing, todayStr, entry);
    this._markSelfWrite((0, import_obsidian2.normalizePath)(filePath));
    let ensured;
    try {
      ensured = await this.ensureFileExists(filePath, append2(""));
    } catch (e) {
      this._clearSelfWrite((0, import_obsidian2.normalizePath)(filePath));
      throw new Error(tr("error.openFile", { path: String(filePath), msg: errorText(e) }));
    }
    const { file, created } = ensured;
    this._markSelfWrite(file.path);
    if (!created) {
      try {
        await this.app.vault.process(file, append2);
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
      new import_obsidian2.Notice(tr("notice.writeTarget", { name: String(file.name) }));
    }
  }
  async getRecentEntries() {
    const files = await this.collectRecentFiles();
    const entries = [];
    for (const file of files) {
      await this.parseEntriesFromFile(file, entries);
    }
    entries.sort((a, b) => {
      var _a, _b;
      const c = b.date.localeCompare(a.date);
      if (c !== 0) return c;
      const t = b.time.localeCompare(a.time);
      if (t !== 0) return t;
      return ((_a = b.seq) != null ? _a : 0) - ((_b = a.seq) != null ? _b : 0);
    });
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
    const now = /* @__PURE__ */ new Date();
    const periods = this.getRecentPeriodIds(now, this.settings.filePeriod);
    const keep = [];
    const seen = /* @__PURE__ */ new Set();
    const tryAdd = (file) => {
      if (file instanceof import_obsidian2.TFile && !seen.has(file.path)) {
        keep.push(file);
        seen.add(file.path);
      }
    };
    for (const id of periods) {
      const fileName = `${id}.md`;
      const path = folder ? (0, import_obsidian2.normalizePath)(`${folder}/${fileName}`) : (0, import_obsidian2.normalizePath)(fileName);
      tryAdd(this.app.vault.getAbstractFileByPath(path));
    }
    if (keep.length < periods.length) {
      const allFiles = folder ? this.app.vault.getFiles().filter((f) => f.path.startsWith(folder + "/")) : this.app.vault.getFiles();
      for (const f of allFiles) {
        if (seen.has(f.path)) continue;
        const captured = this.matchArchiveName(f.name);
        if (!captured || !periods.includes(captured)) continue;
        if (f.name !== `${captured}.md` && !await this.looksLikeArchive(f)) continue;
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
  async parseEntriesFromFile(file, entries) {
    if (!(file instanceof import_obsidian2.TFile)) return;
    const content = await this.app.vault.cachedRead(file);
    const lines = content.split("\n");
    const { mask } = fenceMask(lines);
    let currentDate = "";
    const localSeen = /* @__PURE__ */ new Map();
    for (let i = 0; i < lines.length; i++) {
      if (mask[i]) continue;
      const header2 = dayHeader(lines[i]);
      if (header2) {
        currentDate = header2;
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
        const textLines = [];
        let j = i + 1;
        while (j < lines.length) {
          if (mask[j]) break;
          const next = lines[j];
          if (TIME_ITEM.test(next) || dayHeader(next) || HEADING_BOUNDARY.test(next))
            break;
          if (next.trim() === "") {
            textLines.push("");
          } else {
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
};
_NoteManager.SELF_WRITE_TTL_MS = 2e3;
var NoteManager = _NoteManager;

// src/journal.ts
var L = (cn, en2, tw = cn) => I18N_LANG === "en" ? en2 : I18N_LANG === "zh-TW" ? tw : cn;
var defaults = { day: "YYYY-MM-DD", week: "GGGG-[W]WW", month: "YYYY-MM", year: "YYYY" };
var pad = (n) => String(n).padStart(2, "0");
var day = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
var tokens = /\[W\]|YYYY|GGGG|MM|DD|WW/g;
function format(t, d) {
  const th = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 4 - (d.getDay() || 7));
  const y = th.getFullYear(), w = 1 + Math.floor(Math.round((+th - +new Date(y, 0, 1)) / 864e5) / 7);
  const values = {
    "[W]": "W",
    GGGG: String(y),
    WW: pad(w),
    YYYY: String(d.getFullYear()),
    MM: pad(d.getMonth() + 1),
    DD: pad(d.getDate())
  };
  return t.replace(tokens, (k) => values[k]);
}
function fail() {
  throw Error(
    L(
      "\u6587\u4EF6\u6216\u8BBE\u7F6E\u5DF2\u53D8\u5316\uFF0C\u6216\u8BB0\u5F55\u8FB9\u754C\u4E0D\u660E\u786E\u3002\u8BF7\u5237\u65B0\u5E76\u68C0\u67E5\u539F\u6587\u3002",
      "File or settings changed, or ambiguous record. Refresh and check the source.",
      "\u6A94\u6848\u6216\u8A2D\u5B9A\u5DF2\u8B8A\u66F4\uFF0C\u6216\u8A18\u9304\u908A\u754C\u4E0D\u660E\u3002\u8ACB\u91CD\u65B0\u6574\u7406\u4E26\u6AA2\u67E5\u539F\u6587\u3002"
    )
  );
}
function invalid() {
  throw Error(
    L(
      "\u8BF7\u68C0\u67E5\u76F8\u5BF9\u8DEF\u5F84\u3001\u65E5\u671F\u6807\u9898\u548C\u6587\u4EF6\u540D\u4E2D\u7684\u5468\u671F\u6807\u8BB0\u3002",
      "Check the relative path, heading and period tokens.",
      "\u8ACB\u6AA2\u67E5\u76F8\u5C0D\u8DEF\u5F91\u3001\u65E5\u671F\u6A19\u984C\u8207\u6A94\u540D\u4E2D\u7684\u9031\u671F\u6A19\u8A18\u3002"
    )
  );
}
function target(c, d, dir = ".obsidian") {
  var _a, _b;
  const t = c.template || defaults[c.filePeriod], parts = (t == null ? void 0 : t.match(tokens)) || [];
  const want = (_b = (_a = defaults[c.filePeriod]) == null ? void 0 : _a.match(tokens)) == null ? void 0 : _b.filter((x) => x !== "[W]");
  if (!want || !Number.isFinite(+d) || want.some((x) => !parts.includes(x)) || parts.some((x) => x !== "[W]" && !want.includes(x)) || /\.md$/i.test(t))
    invalid();
  if (c.heading && !/^#{1,6} YYYY([-./年])MM[-./月]DD日?$/.test(c.heading)) invalid();
  const path = (c.storageFolder ? c.storageFolder + "/" : "") + format(t, d) + ".md";
  if (path.split("/").some(
    (s) => !s || s.startsWith(".") || s.trim() !== s || /[. ]$|[\\:*?"<>|#\[\]\x00-\x1f]|^(con|prn|aux|nul|com\d|lpt\d)(\.|$)/i.test(s)
  ) || path.toLowerCase().startsWith(dir.toLowerCase() + "/") || backup(path))
    invalid();
  return path;
}
var backup = (p) => /(备份|備份|冲突|衝突|副本|backup|conflict|\.bak\.|\(\d+\)\.md$|\bcopy\b)/i.test(p);
function infer(name) {
  const base = name.replace(/\.md$/i, "");
  const m = base.match(/(?:19|20)\d\d(?:(?:-?W\d\d)|(?:[-.年]?\d\d(?:[-.月]?\d\d)?))?/i);
  if (!m) return null;
  const raw = m[0], week = /W/i.test(raw), n = raw.replace(/\D/g, "").length;
  const period = week ? "week" : n === 8 ? "day" : n === 6 ? "month" : "year";
  let k = 0;
  const keys = week ? ["GGGG", "WW"] : ["YYYY", "MM", "DD"];
  const template = base.replace(raw, raw.replace(/\d{4}|\d\d/g, () => keys[k++]).replace(/W(?=WW)/, "[W]"));
  return { filePeriod: period, template };
}
function matches(name, t) {
  const pat = t.split(/(\[W\]|YYYY|GGGG|MM|DD|WW)/).map(
    (x) => x === "[W]" ? "W" : /^(YYYY|GGGG)$/.test(x) ? "\\d{4}" : /^(MM|DD|WW)$/.test(x) ? "\\d{2}" : x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  ).join("");
  return new RegExp("^" + pat + "\\.md$", "i").test(name);
}
var header = /^ {0,3}(#{1,6})[ \t]+(\d{4})([-./年])(\d{1,2})([-./月])(\d{1,2})(日?)(?=\s|$)/;
var stamp = /^- ([01]?\d|2[0-3]):([0-5]\d)(:[0-5]\d)?(?:[ \t]+(.*))?$/;
function parse(text, filePath) {
  var _a, _b, _c;
  const lines = text.replace(/^\uFEFF/, "").split(/\r?\n/), { mask, openLine } = fenceMask(lines);
  const broken = openLine >= 0 || /^---\s*$/.test(lines[0]) && !lines.slice(1).some((s) => /^---\s*$/.test(s));
  const rows = [], heads = /* @__PURE__ */ new Map(), occ = /* @__PURE__ */ new Map();
  let date = "", heading = "";
  for (let i = 0; i < lines.length; i++) {
    if (mask[i]) continue;
    const s = lines[i], h = s.match(header);
    if (/^ {0,3}#{1,6}(\s|$)/.test(s)) date = "";
    if (h) {
      date = `${h[2]}-${pad(+h[4])}-${pad(+h[6])}`;
      if (day(/* @__PURE__ */ new Date(date + "T12:00:00")) !== date) {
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
    let end = i + 1, j = end;
    while (j < lines.length) {
      if (!lines[j].trim()) {
        j++;
        continue;
      }
      if (!/^(\t| {2})/.test(lines[j])) break;
      end = ++j;
    }
    const body = lines.slice(i + 1, end), indent = ((_b = (_a = body.find((l) => l.trim())) == null ? void 0 : _a.match(/^(\t| {4}| {2})/)) == null ? void 0 : _b[1]) || "    ";
    const inline = !!m[4], content = [
      ...inline ? [m[4]] : [],
      ...body.map((l) => l.startsWith(indent) ? l.slice(indent.length) : l)
    ].join("\n");
    if (!content.trim()) continue;
    const time = pad(+m[1]) + ":" + m[2] + (m[3] || ""), key = JSON.stringify([date, time, content]);
    const unsafe = broken || body.some((l) => l.trim() && !l.startsWith(indent)) || !!(((_c = lines[end]) == null ? void 0 : _c.trim()) && !/^(?:[-*+] |#{1,6} )/.test(lines[end]));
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
      occurrence: occ.get(key) || 0
    });
    occ.set(key, (occ.get(key) || 0) + 1);
    i = end - 1;
  }
  return { rows, lines, heads, heading, broken, mask };
}
function encode(time, content, inline, indent, eol) {
  if (!content.trim()) fail();
  const b = content.replace(/\r\n/g, "\n").split("\n");
  return ["- " + time + (inline && b[0].trim() ? " " + b.shift() : ""), ...b.map((l) => indent + l)].join(
    eol
  );
}
function append(text, path, c, d, body) {
  if (text.startsWith("\uFEFF")) return "\uFEFF" + append(text.slice(1), path, c, d, body);
  const doc = parse(text, path), date = day(d), ids = doc.heads.get(date) || [], eol = text.includes("\r\n") ? "\r\n" : "\n";
  if (doc.broken || ids.length > 1 || !doc.heads.size && text.trim()) fail();
  const time = pad(d.getHours()) + ":" + pad(d.getMinutes()) + (c.seconds ? ":" + pad(d.getSeconds()) : "");
  let pos = doc.lines.length;
  if (ids.length) {
    pos = ids[0] + 1;
    while (pos < doc.lines.length && (doc.mask[pos] || !/^ {0,3}#{1,6}(\s|$)/.test(doc.lines[pos]))) pos++;
  }
  while (pos > 0 && !doc.lines[pos - 1].trim()) pos--;
  const off = text.split("\n").slice(0, pos).reduce((a, l) => a + l.length + 1, 0), left = text.slice(0, off), right = text.slice(off);
  const head = ids.length ? "" : (left.trim() ? eol : "") + format(c.heading || "## YYYY-MM-DD", d) + eol + eol;
  const next = left + (left && !left.endsWith("\n") ? eol : "") + head + encode(time, body, c.layout === "inline", c.layout === "tab" ? "	" : "    ", eol) + eol + right;
  const check = parse(next, path);
  const added = check.rows.findIndex(
    (r) => r.date === date && r.time === time && r.content === body && r.line === pos + (head ? head.split(eol).length - 1 : 0)
  );
  if (added < 0 || check.rows.length !== doc.rows.length + 1) fail();
  check.rows.splice(added, 1);
  if (doc.rows.some(
    (r, i) => r.date !== check.rows[i].date || r.time !== check.rows[i].time || r.content !== check.rows[i].content
  ))
    fail();
  return next;
}
var Journal = class extends NoteManager {
  constructor(host, cfg) {
    super(host, cfg);
    this.host = host;
    this.cfg = cfg;
    this.cache = /* @__PURE__ */ new Map();
    this.source = /* @__PURE__ */ new WeakMap();
    this.generation = 0;
    this.busy = false;
    this.closed = false;
  }
  key() {
    const { displayRange, ...rest } = this.cfg;
    return JSON.stringify(rest);
  }
  clear(path) {
    this.generation++;
    if (path) this.cache.delete(path);
    else this.cache.clear();
  }
  files(c, scan = false) {
    const prefix = c.storageFolder ? c.storageFolder + "/" : "";
    return this.host.vault.getMarkdownFiles().filter((f) => {
      if (!f.path.startsWith(prefix) || backup(f.path)) return false;
      const rel = f.path.slice(prefix.length), parts = rel.split("/");
      const dateTree = parts.slice(0, -1).every((x) => /^\d{4}年?(?:-\d{2})?$/.test(x));
      return dateTree && !!infer(f.name) && (scan || !!prefix || Object.values(defaults).some((t) => matches(rel, t))) || [c.template || defaults[c.filePeriod], ...c.history || []].some((t) => matches(rel, t));
    });
  }
  async load(f) {
    const p = f.path, stamp2 = f.stat.mtime + ":" + f.stat.size, old = this.cache.get(p);
    if ((old == null ? void 0 : old.file) === f && old.stamp === stamp2) return old.doc;
    const gen = this.generation, text = await this.host.vault.read(f), doc = parse(text, p);
    if (gen === this.generation && p === f.path) this.cache.set(p, { file: f, text, doc, stamp: stamp2 });
    return doc;
  }
  async detect(c) {
    const groups = /* @__PURE__ */ new Map();
    for (const f of this.files(c, true)) {
      const guess = infer(f.name);
      if (!guess) continue;
      const doc = await this.load(f);
      if (!doc.rows.length || doc.broken) continue;
      const r = doc.rows[doc.rows.length - 1];
      const folder = f.path.slice(c.storageFolder ? c.storageFolder.length + 1 : 0, -f.name.length);
      const prefix = folder.split("/").map(
        (seg) => seg.replace(/^\d{4}(?=年?$|-)/, guess.filePeriod === "week" ? "GGGG" : "YYYY").replace(/-\d{2}$/, "-MM")
      ).join("/");
      const template = prefix + guess.template;
      const group = groups.get(template) || { ...guess, template, count: 0, files: 0, latest: "" };
      group.count += doc.rows.length;
      group.files++;
      if (group.latest < r.date)
        Object.assign(group, {
          latest: r.date,
          heading: doc.heading,
          layout: r.inline ? "inline" : r.indent === "	" ? "tab" : "spaces",
          seconds: r.time.length > 5
        });
      groups.set(template, group);
    }
    return [...groups.values()].sort((a, b) => b.count - a.count);
  }
  async getRecentEntries() {
    const key = this.key(), out = [], files = this.files(this.cfg);
    for (let i = 0; i < files.length; i += 6) {
      await Promise.all(
        files.slice(i, i + 6).map(async (f) => {
          const path = f.path, doc = await this.load(f), cache = this.cache.get(path);
          if ((cache == null ? void 0 : cache.doc) !== doc || key !== this.key()) return;
          for (const row of doc.rows) {
            const entry = { ...row };
            this.source.set(entry, { file: f, text: cache.text, key, row, path });
            out.push(entry);
          }
        })
      );
    }
    return out.sort(
      (a, b) => b.date.localeCompare(a.date) || b.time.localeCompare(a.time) || a.filePath.localeCompare(b.filePath) || b.line - a.line
    );
  }
  async parseEntriesFromFile(file, entries) {
    entries.push(...(await this.load(file)).rows);
  }
  guard(key) {
    if (this.busy || this.closed || key !== this.key()) fail();
  }
  async change(file, path, key, fn, remember = true) {
    const v = this.host.vault;
    let before = "", after = "";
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
    this.last = remember ? { file, path, before, after, key } : void 0;
  }
  destination(d) {
    const c = this.cfg, path = target(c, d, this.host.vault.configDir);
    if (!c.configured) {
      const alternatives = this.files(c, true).filter((f) => {
        const g = infer(f.name);
        return g && g.filePeriod === c.filePeriod && f.name === format(g.template, d) + ".md" && f.path !== path;
      });
      if (alternatives.length)
        throw Error(
          L(
            "\u8BF7\u5148\u5728\u8BBE\u7F6E\u4E2D\u8BC6\u522B\u5E76\u786E\u8BA4\u5F52\u6863\u6587\u4EF6\u540D\u3002",
            "Detect and confirm the archive in settings first.",
            "\u8ACB\u5148\u5728\u8A2D\u5B9A\u4E2D\u8FA8\u8B58\u4E26\u78BA\u8A8D\u6B78\u6A94\u6A94\u540D\u3002"
          )
        );
    }
    return path;
  }
  async ensureCurrentFile() {
    const key = this.key();
    return this.enqueueWrite(async () => {
      this.guard(key);
      const path = this.destination(/* @__PURE__ */ new Date());
      await this.ensureDirectoryExists(path.split("/").slice(0, -1).join("/"));
      this.guard(key);
      const file = this.host.vault.getAbstractFileByPath(path);
      if (file && !(file instanceof import_obsidian3.TFile)) fail();
      return file instanceof import_obsidian3.TFile ? file : await this.host.vault.create(path, "");
    });
  }
  async appendEntry(content, d = /* @__PURE__ */ new Date()) {
    const key = this.key(), date = /* @__PURE__ */ new Date(+d);
    return this.enqueueWrite(async () => {
      this.guard(key);
      const path = this.destination(date), v = this.host.vault;
      const file = v.getAbstractFileByPath(path);
      if (file instanceof import_obsidian3.TFile)
        return this.change(file, path, key, (t) => append(t, path, this.cfg, date, content));
      if (file) fail();
      const after = append("", path, this.cfg, date, content);
      await this.ensureDirectoryExists(path.split("/").slice(0, -1).join("/"));
      this.guard(key);
      const created = await v.create(path, after);
      this.clear(path);
      this.last = { file: created, path, key, before: "", after };
    });
  }
  edit(entry, value) {
    return this.enqueueWrite(async () => {
      const s = this.source.get(entry);
      if (!s || s.row.unsafe) fail();
      const { file, text, path, row, key } = s;
      await this.change(file, path, key, (current) => {
        if (current !== text) fail();
        const lines = text.split("\n"), eol = lines[row.line].endsWith("\r") ? "\r\n" : "\n";
        const replacement = value === null ? [] : [
          encode(row.time, value, row.inline, row.indent, eol) + (lines[row.end - 1].endsWith("\r") ? "\r" : "")
        ];
        lines.splice(row.line, row.end - row.line, ...replacement);
        const next = lines.join("\n");
        const expected = parse(text, path).rows.flatMap(
          (r) => r.line !== row.line ? [r] : value === null ? [] : [{ ...r, content: value }]
        );
        const summary = (rs) => JSON.stringify(rs.map((r) => [r.date, r.time, r.content]));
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
        false
      );
    });
  }
};

// src/homepage-view.ts
var import_obsidian5 = require("obsidian");

// src/timeline.ts
var import_obsidian4 = require("obsidian");
function button(parent, name, action, icon) {
  const b = parent.createEl("button", {
    text: icon ? "" : name,
    attr: { type: "button", "aria-label": name, title: name }
  });
  if (icon) (0, import_obsidian4.setIcon)(b, icon);
  b.onclick = () => {
    void action();
  };
  return b;
}
var Timeline = class {
  constructor(view, journal, cfg, refresh, range) {
    this.view = view;
    this.journal = journal;
    this.cfg = cfg;
    this.refresh = refresh;
    this.range = range;
    this.anniversary = false;
    this.last = [];
    this.limit = 40;
    this.more = false;
  }
  reset() {
    this.review = null;
    this.anniversary = false;
    this.limit = 40;
    this.search.value = "";
    this.date.value = "";
    this.tags.value = "";
  }
  focus() {
    var _a, _b;
    (_a = this.input) == null ? void 0 : _a.focus();
    (_b = this.input) == null ? void 0 : _b.scrollIntoView({ block: "center" });
  }
  stop() {
    window.clearTimeout(this.timer);
    if (this.renderer) this.view.removeChild(this.renderer);
    this.renderer = null;
  }
  async run(fn) {
    try {
      await fn();
      await this.refresh();
      return true;
    } catch (e) {
      new import_obsidian4.Notice(errorText(e));
      return false;
    }
  }
  mount(root, foot, input) {
    this.input = input;
    foot.addClass("fn-tools");
    this.back = foot.createEl("input", {
      type: "date",
      attr: { "aria-label": L("\u8865\u8BB0\u65E5\u671F\uFF0C\u7559\u7A7A\u4E3A\u4ECA\u5929", "Backdate, blank for today", "\u88DC\u8A18\u65E5\u671F\uFF0C\u7559\u7A7A\u70BA\u4ECA\u5929") }
    });
    const attach = (embed) => {
      const app = this.view.app;
      const pick = new class extends import_obsidian4.FuzzySuggestModal {
        getItems() {
          return app.vault.getFiles().filter((f) => embed ? f.extension !== "md" : f.extension === "md");
        }
        getItemText(f) {
          return f.path;
        }
        onChooseItem(f) {
          const link = app.fileManager.generateMarkdownLink(f, target(cfg, /* @__PURE__ */ new Date(), app.vault.configDir));
          input.setRangeText(
            (embed && !link.startsWith("!") ? "!" : "") + link,
            input.selectionStart,
            input.selectionEnd,
            "end"
          );
          input.dispatchEvent(new Event("input"));
          input.focus();
        }
      }(app);
      const cfg = this.cfg;
      pick.open();
    };
    button(foot, L("\u63D2\u5165\u53CC\u94FE", "Link note", "\u63D2\u5165\u96D9\u93C8"), () => attach(false), "link");
    button(
      foot,
      L("\u5D4C\u5165\u5E93\u5185\u9644\u4EF6", "Embed vault attachment", "\u5D4C\u5165\u5EAB\u5167\u9644\u4EF6"),
      () => attach(true),
      "paperclip"
    );
    const tools = root.createDiv({ cls: "fn-tools fn-filters" });
    this.search = tools.createEl("input", {
      type: "search",
      placeholder: L("\u641C\u7D22\u5168\u90E8\u8BB0\u5F55 / #\u6807\u7B7E", "Search history / #tag", "\u641C\u5C0B\u5168\u90E8\u8A18\u9304 / #\u6A19\u7C64")
    });
    this.all = button(tools, L("\u5168\u90E8", "All"), () => {
      this.reset();
      void this.showAll();
    });
    this.undo = button(
      tools,
      L("\u64A4\u9500\u4E0A\u6B21\u66F4\u6539", "Undo last change", "\u5FA9\u539F\u4E0A\u6B21\u8B8A\u66F4"),
      () => this.run(() => this.journal.undo()),
      "undo-2"
    );
    this.extra = root.createEl("details", { cls: "fn-explore" });
    this.extra.createEl("summary", {
      text: L("\u65E5\u671F\u3001\u6807\u7B7E\u4E0E\u56DE\u987E", "Dates, tags & review", "\u65E5\u671F\u3001\u6A19\u7C64\u8207\u56DE\u9867")
    });
    const row = this.extra.createDiv({ cls: "fn-tools" });
    this.date = row.createEl("input", {
      type: "date",
      attr: { "aria-label": L("\u7B5B\u9009\u65E5\u671F", "Filter date", "\u7BE9\u9078\u65E5\u671F") }
    });
    this.tags = row.createEl("select", { attr: { "aria-label": L("\u6807\u7B7E", "Tags", "\u6A19\u7C64") } });
    const update = () => {
      this.limit = 40;
      this.review = null;
      this.anniversary = false;
      void this.showAll();
    };
    this.date.onchange = this.tags.onchange = update;
    this.search.oninput = () => {
      window.clearTimeout(this.timer);
      this.timer = window.setTimeout(update, 180);
    };
    button(row, L("\u968F\u673A\u56DE\u987E", "Random", "\u96A8\u6A5F\u56DE\u9867"), () => {
      this.reset();
      this.review = this.last[Math.floor(Math.random() * this.last.length)];
      void this.showAll();
    });
    button(row, L("\u5F80\u5E74\u4ECA\u65E5", "On this day"), () => {
      this.reset();
      this.anniversary = true;
      void this.showAll();
    });
    this.heat = this.extra.createDiv({ cls: "fn-heat" });
    this.label = root.createDiv({ cls: "fn-result" });
    this.status = foot.parentElement.createDiv({ cls: "fn-result", attr: { role: "status" } });
  }
  async showAll() {
    if (this.cfg.displayRange === "all") await this.refresh();
    else await this.range("all");
  }
  capture() {
    const now = /* @__PURE__ */ new Date();
    if (this.back.validity.badInput) throw Error(L("\u65E5\u671F\u65E0\u6548", "Invalid date", "\u65E5\u671F\u7121\u6548"));
    if (this.back.value) {
      const d = /* @__PURE__ */ new Date(this.back.value + "T12:00:00");
      now.setFullYear(d.getFullYear(), d.getMonth(), d.getDate());
    }
    return now;
  }
  saved(d) {
    this.back.value = "";
    this.status.setText(L("\u5DF2\u5199\u5165 ", "Saved to ", "\u5DF2\u5BEB\u5165 ") + target(this.cfg, d));
    this.reset();
  }
  filter(entries, base) {
    this.last = entries;
    this.undo.disabled = !this.journal.canUndo;
    this.all.setAttribute("aria-pressed", String(this.cfg.displayRange === "all"));
    if (this.renderer) this.view.removeChild(this.renderer);
    this.renderer = this.view.addChild(new import_obsidian4.Component());
    const tag = this.tags.value, available = /* @__PURE__ */ new Set(), counts = /* @__PURE__ */ new Map();
    const tags = (e) => {
      var _a;
      return ((_a = e.content.match(/(?:^|\s)#[\p{L}\p{N}_/-]+/gu)) == null ? void 0 : _a.map((s) => s.trim())) || [];
    };
    for (const e of entries) {
      for (const t of tags(e)) available.add(t);
      counts.set(e.date, (counts.get(e.date) || 0) + 1);
    }
    this.tags.empty();
    this.tags.createEl("option", { text: L("\u6240\u6709\u6807\u7B7E", "Any tag", "\u6240\u6709\u6A19\u7C64"), value: "" });
    for (const t of [...available].sort()) this.tags.createEl("option", { text: t, value: t });
    this.tags.value = available.has(tag) ? tag : "";
    this.heat.empty();
    const today = day(/* @__PURE__ */ new Date());
    for (let i = 83; i >= 0; i--) {
      const d = /* @__PURE__ */ new Date();
      d.setDate(d.getDate() - i);
      const key = day(d), n = counts.get(key) || 0;
      const cell = button(this.heat, key + " \xB7 " + n, () => {
        this.reset();
        this.date.value = key;
        void this.showAll();
      });
      cell.setText("");
      cell.dataset.level = String(Math.min(n, 3));
    }
    const q = this.search.value.trim().toLowerCase(), r = this.review;
    const out = base.filter(
      (e) => (!q || (e.date + " " + e.time + " " + e.content).toLowerCase().includes(q)) && (!this.date.value || e.date === this.date.value) && (!this.tags.value || tags(e).includes(this.tags.value)) && (!this.anniversary || e.date < today && e.date.slice(5) === today.slice(5)) && (!r || e.filePath === r.filePath && e.line === r.line && e.content === r.content)
    );
    this.label.setText(
      [
        this.anniversary ? L("\u5F80\u5E74\u4ECA\u65E5", "On this day") : r ? L("\u968F\u673A\u56DE\u987E", "Random", "\u96A8\u6A5F\u56DE\u9867") : "",
        this.date.value,
        this.tags.value
      ].filter(Boolean).join(" \xB7 ")
    );
    this.more = out.length > this.limit;
    return out;
  }
  page(entries) {
    return entries.slice(0, this.limit);
  }
  footer(el) {
    if (this.more)
      button(el, L("\u52A0\u8F7D\u66F4\u591A", "Load more", "\u8F09\u5165\u66F4\u591A"), () => {
        this.limit += 40;
        void this.refresh();
      });
  }
  render(col, e) {
    const body = col.createDiv({ cls: "fn-item-content markdown-rendered" });
    void import_obsidian4.MarkdownRenderer.render(this.view.app, e.content, body, e.filePath, this.renderer).catch(
      () => body.setText(e.content)
    );
    const tools = col.createDiv({ cls: "fn-row-actions" });
    button(tools, L("\u7F16\u8F91", "Edit", "\u7DE8\u8F2F"), () => this.dialog(e, false), "pencil");
    button(tools, L("\u5220\u9664", "Delete", "\u522A\u9664"), () => this.dialog(e, true), "trash-2");
  }
  dialog(e, del) {
    const self = this, dialog = new class extends import_obsidian4.Modal {
      constructor() {
        super(...arguments);
        this.busy = false;
        this.done = false;
        this.until = 0;
      }
      close() {
        if (this.busy) return;
        if (!this.done && this.draft && this.draft.value !== e.content && Date.now() > this.until) {
          this.until = Date.now() + 4e3;
          new import_obsidian4.Notice(L("\u518D\u5173\u95ED\u4E00\u6B21\u653E\u5F03\u4FEE\u6539", "Close again to discard edits", "\u518D\u6B21\u95DC\u9589\u653E\u68C4\u4FEE\u6539"));
          return;
        }
        super.close();
      }
    }(this.view.app);
    dialog.open();
    dialog.titleEl.setText(
      (del ? L("\u786E\u8BA4\u5220\u9664\uFF1F", "Delete entry?", "\u78BA\u8A8D\u522A\u9664\uFF1F") : L("\u7F16\u8F91", "Edit", "\u7DE8\u8F2F")) + " \xB7 " + e.date + " " + e.time
    );
    const el = dialog.contentEl;
    el.createEl("small", { text: e.filePath });
    if (del) el.createEl("pre", { cls: "fn-preview", text: e.content });
    else {
      dialog.draft = el.createEl("textarea", { cls: "fn-draft" });
      dialog.draft.value = e.content;
      dialog.draft.focus();
    }
    const footer = el.createDiv({ cls: "fn-tools" });
    button(footer, L("\u53D6\u6D88", "Cancel"), () => dialog.close());
    const submit = button(footer, del ? L("\u5220\u9664", "Delete", "\u522A\u9664") : L("\u4FDD\u5B58", "Save", "\u5132\u5B58"), async () => {
      if (dialog.busy) return;
      dialog.busy = submit.disabled = true;
      try {
        await self.journal.edit(e, del ? null : dialog.draft.value);
        dialog.done = true;
        self.review = null;
        void self.refresh();
      } catch (err) {
        new import_obsidian4.Notice(errorText(err));
      } finally {
        dialog.busy = submit.disabled = false;
        if (dialog.done) dialog.close();
      }
    });
    submit.addClass(del ? "mod-warning" : "mod-cta");
  }
};

// src/homepage-view.ts
var VIEW_TYPE_HOMEPAGE = "fleeting-notes-homepage";
var HomepageView = class extends import_obsidian5.ItemView {
  constructor(leaf, noteManager, settings, onSaveSettings) {
    super(leaf);
    this.resizeObserver = null;
    this.rendering = false;
    this.submitLocked = false;
    this.pendingRefresh = false;
    this._animateNextTop = false;
    this._focusSeq = 0;
    this.headerDate = null;
    this.todayBadge = null;
    this.weekBadge = null;
    this.monthBadge = null;
    this.listCount = null;
    this.listEl = null;
    this._openFileTimer = null;
    this._inputErrorTimer = null;
    this._autoResize = null;
    this.noteManager = noteManager;
    this.settings = settings;
    this.onSaveSettings = onSaveSettings || null;
  }
  getViewType() {
    return VIEW_TYPE_HOMEPAGE;
  }
  getDisplayText() {
    return tr("plugin.name");
  }
  getIcon() {
    return "zap";
  }
  async onOpen() {
    this.buildSkeleton();
    this.setupResizeObserver();
    await this.refreshContent();
  }
  async onClose() {
    var _a;
    (_a = this.timeline) == null ? void 0 : _a.stop();
    this.timeline = void 0;
    this._focusSeq++;
    if (this._openFileTimer) {
      window.clearTimeout(this._openFileTimer);
      this._openFileTimer = null;
    }
    if (this._inputErrorTimer) {
      window.clearTimeout(this._inputErrorTimer);
      this._inputErrorTimer = null;
    }
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
      this.resizeObserver = null;
    }
  }
  async refresh() {
    await this.refreshContent();
  }
  setupResizeObserver() {
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
      this.resizeObserver = null;
    }
    const root = this.containerEl.children[1];
    const win = root.ownerDocument.defaultView || window;
    if (win.ResizeObserver) {
      this.resizeObserver = new win.ResizeObserver(() => this.updateNarrowClass(root));
      this.resizeObserver.observe(root);
    }
    this.updateNarrowClass(root);
  }
  updateNarrowClass(root) {
    const width = root.clientWidth;
    if (width > 0 && width < 400) {
      root.addClass("fn-narrow");
    } else {
      root.removeClass("fn-narrow");
    }
  }
  buildSkeleton() {
    const root = this.containerEl.children[1];
    root.empty();
    root.addClass("fn-homepage");
    this.updateNarrowClass(root);
    const stickyTop = root.createDiv({ cls: "fn-sticky-top" });
    const topbar = stickyTop.createDiv({ cls: "fn-topbar" });
    const dateWrap = topbar.createDiv({ cls: "fn-topbar-date" });
    this.headerDate = dateWrap.createSpan({ cls: "fn-header-date" });
    const badges = topbar.createDiv({ cls: "fn-badges", attr: { role: "group", "aria-label": tr("settings.range.name") } });
    this.todayBadge = this.createRangePill(badges, "today", tr("view.badge.today", { n: 0 }));
    this.weekBadge = this.createRangePill(badges, "week", tr("view.badge.week", { n: 0 }));
    this.monthBadge = this.createRangePill(badges, "month", tr("view.badge.month", { n: 0 }));
    const composer = root.createDiv({ cls: "fn-composer" });
    const textArea = composer.createEl("textarea", {
      cls: "fn-input",
      attr: { placeholder: tr("view.placeholder"), rows: "2" }
    });
    const composerFoot = composer.createDiv({ cls: "fn-composer-foot" });
    if (this.noteManager instanceof Journal) {
      this.timeline = new Timeline(this, this.noteManager, this.settings, () => this.refreshContent(), (r) => this.setDisplayRange(r));
      this.timeline.mount(root, composerFoot, textArea);
    }
    const submitBtn = composerFoot.createEl("button", { cls: "fn-submit-btn", attr: { type: "button" } });
    submitBtn.createSpan({ text: tr("view.submit") });
    const autoResize = () => {
      textArea.style.removeProperty("height");
      const h = textArea.scrollHeight;
      textArea.toggleClass("fn-input-scrollable", h > 150);
      textArea.setCssProps({ height: Math.min(h, 150) + "px" });
    };
    this._autoResize = autoResize;
    submitBtn.addEventListener("click", () => {
      void this.handleSubmit(textArea);
    });
    textArea.addEventListener("input", autoResize);
    textArea.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        void this.handleSubmit(textArea);
      }
    });
    autoResize();
    const listSection = root.createDiv({ cls: "fn-list-section" });
    const listHeader = listSection.createDiv({ cls: "fn-list-header" });
    listHeader.createSpan({ cls: "fn-list-label", text: tr("view.recent") });
    this.listCount = listHeader.createSpan({ cls: "fn-list-count fn-hidden" });
    this.listEl = listSection.createDiv({ cls: "fn-list" });
    return root;
  }
  createRangePill(container, range, label) {
    const cls = range === "today" ? "fn-pill fn-pill-today" : range === "week" ? "fn-pill fn-pill-week" : "fn-pill fn-pill-month";
    const btn = container.createEl("button", { cls, text: label, attr: { type: "button", "aria-pressed": "false" } });
    btn.addEventListener("click", () => {
      void this.setDisplayRange(range);
    });
    return btn;
  }
  async setDisplayRange(range) {
    var _a;
    if (range !== "all") (_a = this.timeline) == null ? void 0 : _a.reset();
    if (this.settings.displayRange === range) return this.refreshContent();
    this.settings.displayRange = range;
    if (this.todayBadge) this.todayBadge.setAttribute("aria-pressed", String(range === "today"));
    if (this.weekBadge) this.weekBadge.setAttribute("aria-pressed", String(range === "week"));
    if (this.monthBadge) this.monthBadge.setAttribute("aria-pressed", String(range === "month"));
    await this.refreshContent();
    if (this.onSaveSettings) {
      void Promise.resolve(this.onSaveSettings()).catch((e) => {
        console.error("FleetingNotes save displayRange failed:", e);
      });
    }
  }
  async refreshContent() {
    var _a, _b, _c;
    if (this.rendering) {
      this.pendingRefresh = true;
      return;
    }
    this.rendering = true;
    try {
      const entries = await this.noteManager.getRecentEntries();
      const now = /* @__PURE__ */ new Date();
      const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
      if (this.headerDate) {
        this.headerDate.setText(tr("view.headerDate", {
          month: tr(`month.${now.getMonth() + 1}`),
          day: now.getDate(),
          weekday: tr(`weekday.${now.getDay()}`)
        }));
      }
      const todayCount = entries.filter((e) => e.date === todayStr).length;
      if (this.todayBadge)
        this.todayBadge.setText(tr("view.badge.today", { n: todayCount }));
      const weekStart = new Date(now);
      const daysFromMonday = now.getDay() === 0 ? 6 : now.getDay() - 1;
      weekStart.setDate(now.getDate() - daysFromMonday);
      const weekStartStr = `${weekStart.getFullYear()}-${String(weekStart.getMonth() + 1).padStart(2, "0")}-${String(weekStart.getDate()).padStart(2, "0")}`;
      const sunday = new Date(weekStart);
      sunday.setDate(sunday.getDate() + 6);
      const weekEndStr = this.noteManager instanceof Journal ? this.noteManager.getTodayStr(sunday) : todayStr;
      const weekCount = entries.filter((e) => e.date >= weekStartStr && e.date <= weekEndStr).length;
      if (this.weekBadge)
        this.weekBadge.setText(tr("view.badge.week", { n: weekCount }));
      const monthStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
      const monthCount = entries.filter((e) => e.date.startsWith(monthStr)).length;
      if (this.monthBadge)
        this.monthBadge.setText(tr("view.badge.month", { n: monthCount }));
      const activeRange = this.settings.displayRange;
      if (this.todayBadge) {
        this.todayBadge.toggleClass("is-active", activeRange === "today");
        this.todayBadge.setAttribute("aria-pressed", String(activeRange === "today"));
      }
      if (this.weekBadge) {
        this.weekBadge.toggleClass("is-active", activeRange === "week");
        this.weekBadge.setAttribute("aria-pressed", String(activeRange === "week"));
      }
      if (this.monthBadge) {
        this.monthBadge.toggleClass("is-active", activeRange === "month");
        this.monthBadge.setAttribute("aria-pressed", String(activeRange === "month"));
      }
      const base = entries.filter((e) => activeRange === "all" || (activeRange === "today" ? e.date === todayStr : activeRange === "week" ? e.date >= weekStartStr && e.date <= weekEndStr : e.date.startsWith(monthStr)));
      const filtered = this.timeline ? this.timeline.filter(entries, base) : base;
      if (this.listCount) {
        this.listCount.setText(`${filtered.length}`);
        this.listCount.toggleClass("fn-hidden", filtered.length === 0);
      }
      if (!this.listEl) {
        this.rendering = false;
        return;
      }
      this.listEl.empty();
      if (filtered.length === 0) {
        const empty = this.listEl.createDiv({ cls: "fn-empty" });
        const emptyIcon = empty.createDiv({ cls: "fn-empty-icon" });
        (0, import_obsidian5.setIcon)(emptyIcon, "sparkles");
        if (entries.length === 0) {
          empty.createDiv({ cls: "fn-empty-text", text: tr("view.empty.title") });
          empty.createDiv({ cls: "fn-empty-sub", text: tr("view.empty.sub") });
        } else {
          empty.createDiv({ cls: "fn-empty-text", text: tr("view.emptyRange.title") });
          empty.createDiv({ cls: "fn-empty-sub", text: tr("view.emptyRange.sub") });
        }
      } else {
        let lastDate = "";
        let dayBody = null;
        let animateFirst = this._animateNextTop;
        for (const entry of (_b = (_a = this.timeline) == null ? void 0 : _a.page(filtered)) != null ? _b : filtered) {
          if (entry.date !== lastDate) {
            const day2 = this.listEl.createDiv({ cls: "fn-day" });
            const dayHead = day2.createDiv({ cls: "fn-day-head" });
            const chip = dayHead.createSpan({ cls: "fn-day-chip" });
            const yesterday = new Date(now);
            yesterday.setDate(yesterday.getDate() - 1);
            const yesterdayStr = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, "0")}-${String(yesterday.getDate()).padStart(2, "0")}`;
            if (entry.date === todayStr) {
              day2.addClass("fn-day-current");
              chip.createSpan({ cls: "fn-day-rel", text: tr("view.today") });
              chip.createSpan({ cls: "fn-day-date", text: entry.date });
            } else if (entry.date === yesterdayStr) {
              chip.createSpan({ cls: "fn-day-rel", text: tr("view.yesterday") });
              chip.createSpan({ cls: "fn-day-date", text: entry.date });
            } else {
              chip.createSpan({ text: entry.date });
            }
            dayHead.createDiv({ cls: "fn-day-line" });
            dayBody = day2.createDiv({ cls: "fn-day-list" });
            lastDate = entry.date;
          }
          if (!dayBody) continue;
          const item = dayBody.createDiv({ cls: animateFirst ? "fn-item fn-item-enter" : "fn-item" });
          animateFirst = false;
          const contentCol = item.createDiv({ cls: "fn-item-content-col" });
          if (this.timeline) this.timeline.render(contentCol, entry);
          else contentCol.createDiv({ cls: "fn-item-content", text: entry.content });
          const rightCol = item.createDiv({ cls: "fn-item-right-col" });
          rightCol.createSpan({ cls: "fn-item-time", text: entry.time });
          const goBtn = rightCol.createEl("button", { cls: "fn-goto-btn", attr: { type: "button" } });
          (0, import_obsidian5.setIcon)(goBtn, "external-link");
          goBtn.setAttribute("aria-label", tr("view.goto"));
          goBtn.setAttribute("title", tr("view.goto"));
          goBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            void this.navigateToEntry(entry.filePath, entry.line, entry);
          });
        }
        (_c = this.timeline) == null ? void 0 : _c.footer(this.listEl);
      }
    } catch (e) {
      console.error("FleetingNotes refreshContent failed:", e);
      if (this.listEl) {
        this.listEl.empty();
        const errDiv = this.listEl.createDiv({ cls: "fn-empty" });
        errDiv.createDiv({ cls: "fn-empty-text", text: tr("view.loadFailed") });
        errDiv.createDiv({ cls: "fn-empty-sub", text: errorText(e, tr("view.reopen")) });
      }
    } finally {
      this._animateNextTop = false;
      this.rendering = false;
      if (this.pendingRefresh) {
        this.pendingRefresh = false;
        void this.refresh();
      }
    }
  }
  async navigateToEntry(filePath, line, entry) {
    const gen = ++this._focusSeq;
    const file = this.app.vault.getAbstractFileByPath(filePath);
    if (!(file instanceof import_obsidian5.TFile)) {
      new import_obsidian5.Notice(tr("notice.fileMissing"));
      return;
    }
    try {
      const resolved = await this.resolveEntryLine(file, line, entry);
      if (gen !== this._focusSeq) return;
      if (resolved < 0) {
        new import_obsidian5.Notice(tr("notice.locateFailed"));
      }
      const markdownLeaves = this.app.workspace.getLeavesOfType("markdown");
      let leaf = markdownLeaves.find((l) => {
        var _a;
        return l.view instanceof import_obsidian5.MarkdownView && ((_a = l.view.file) == null ? void 0 : _a.path) === filePath;
      });
      if (!leaf) {
        leaf = this.app.workspace.getLeaf(false);
        await leaf.openFile(file);
      }
      await this.app.workspace.revealLeaf(leaf);
      if (gen !== this._focusSeq || resolved < 0) return;
      const view = leaf.view;
      if (view instanceof import_obsidian5.MarkdownView) {
        await this.focusLineWhenReady(view, resolved, filePath, gen);
      }
    } catch (e) {
      console.error("FleetingNotes navigateToEntry failed:", e);
      new import_obsidian5.Notice(tr("notice.openCurrentFailed", { msg: errorText(e) }));
    }
  }
  async resolveEntryLine(file, line, entry) {
    const entries = [];
    await this.noteManager.parseEntriesFromFile(file, entries);
    if (!entry) return entries.some((item) => item.line === line) ? line : -1;
    const match = entries.find((item) => {
      var _a;
      return item.date === entry.date && item.time === entry.time && item.content === entry.content && item.occurrence === ((_a = entry.occurrence) != null ? _a : 1);
    });
    return match ? match.line : -1;
  }
  async focusLineWhenReady(view, line, filePath, gen) {
    let switchedMode = false;
    for (let tries = 0; tries < 20; tries++) {
      if (gen !== void 0 && gen !== this._focusSeq) return false;
      if (view && view.containerEl && !view.containerEl.isConnected) return false;
      if (filePath && view.file && view.file.path !== filePath) return false;
      if (line < 0) return false;
      const editor = view && view.editor;
      if (editor && (!filePath || view.file && view.file.path === filePath) && editor.lineCount() > line) {
        if (!switchedMode && typeof view.getMode === "function" && view.getMode() === "preview" && view.leaf) {
          switchedMode = true;
          try {
            const vs = view.leaf.getViewState();
            await view.leaf.setViewState({
              ...vs,
              state: Object.assign({}, vs.state || {}, { mode: "source" })
            });
          } catch (e) {
            console.error("FleetingNotes switch mode failed:", e);
          }
          await new Promise((resolve) => window.setTimeout(resolve, 100));
          continue;
        }
        editor.setCursor({ line, ch: 0 });
        editor.scrollIntoView(
          { from: { line, ch: 0 }, to: { line: line + 1, ch: 0 } },
          true
        );
        return true;
      }
      await new Promise((resolve) => window.setTimeout(resolve, 100));
    }
    return false;
  }
  async handleSubmit(textArea) {
    var _a;
    if (this.submitLocked) return;
    const text = textArea.value.trim();
    if (!text) {
      textArea.addClass("fn-input-error");
      if (this._inputErrorTimer) window.clearTimeout(this._inputErrorTimer);
      this._inputErrorTimer = window.setTimeout(() => {
        this._inputErrorTimer = null;
        textArea.removeClass("fn-input-error");
      }, 1500);
      return;
    }
    this.submitLocked = true;
    textArea.value = "";
    if (this._autoResize) this._autoResize();
    let saved = false;
    try {
      if (this.timeline && this.noteManager instanceof Journal) {
        const date = this.timeline.capture();
        await this.noteManager.appendEntry(text, date);
        saved = true;
        (_a = this.timeline) == null ? void 0 : _a.saved(date);
      } else {
        await this.noteManager.appendEntry(text);
        saved = true;
      }
    } catch (e) {
      textArea.value = textArea.value ? `${text}
${textArea.value}` : text;
      if (this._autoResize) this._autoResize();
      new import_obsidian5.Notice(tr("notice.saveFailed", { msg: errorText(e, tr("notice.retry")) }));
    } finally {
      this.submitLocked = false;
    }
    if (saved) {
      try {
        this._animateNextTop = true;
        await this.refreshContent();
      } catch (e) {
        console.error("FleetingNotes refresh after submit failed:", e);
      }
    }
  }
};

// src/settings.ts
var import_obsidian6 = require("obsidian");
var FleetingSettingTab = class extends import_obsidian6.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  getSettingDefinitions() {
    const p = this.plugin;
    return [
      { name: tr("settings.range.name"), render: (row) => {
        row.addDropdown((d) => {
          d.addOptions({ all: L("\u5168\u90E8", "All"), today: tr("settings.range.today"), week: tr("settings.range.week"), month: tr("settings.range.month") }).setValue(p.settings.displayRange).onChange(async (v) => {
            d.setDisabled(true);
            try {
              await p.saveRange(v);
            } catch (e) {
              d.setValue(p.settings.displayRange);
              new import_obsidian6.Notice(errorText(e));
            } finally {
              d.setDisabled(false);
            }
          });
        });
      } },
      { name: L("\u6570\u636E\u4E0E\u5B58\u50A8", "Data and storage", "\u8CC7\u6599\u8207\u5132\u5B58"), render: (row) => {
        row.settingEl.addClass("fn-destination");
        const refresh = () => {
          try {
            const path = target(p.settings, /* @__PURE__ */ new Date(), p.app.vault.configDir);
            row.setDesc(p.settings.configured ? path : L("\u5F85\u914D\u7F6E", "Not configured", "\u5F85\u8A2D\u5B9A") + ": " + path);
          } catch (e) {
            row.setDesc(errorText(e));
          }
        };
        refresh();
        row.addButton((btn) => btn.setButtonText(L("\u66F4\u6539", "Change", "\u8B8A\u66F4")).onClick(() => {
          const modal = new class extends import_obsidian6.Modal {
            close() {
              if (!this.contentEl.inert) super.close();
            }
            onClose() {
              this.contentEl.empty();
            }
          }(this.app);
          modal.titleEl.setText(L("\u914D\u7F6E Journal", "Configure Journal", "\u8A2D\u5B9A Journal"));
          modal.contentEl.addClass("fn-config");
          modal.onOpen = () => this.storage(modal, refresh);
          modal.open();
        }));
      } }
    ];
  }
  display() {
    this.containerEl.empty();
    for (const def of this.getSettingDefinitions()) def.render(new import_obsidian6.Setting(this.containerEl).setName(def.name));
  }
  storage(modal, refresh) {
    const root = modal.contentEl;
    const p = this.plugin, old = p.settings;
    const c = { ...old, template: old.template || defaults[old.filePeriod], heading: old.heading || "## YYYY-MM-DD" };
    const folder = new import_obsidian6.Setting(root).setName(tr("settings.folder.name")).setDesc(
      L(
        "\u4ED3\u5E93\u5185\u76F8\u5BF9\u8DEF\u5F84\uFF0C\u7559\u7A7A\u4E3A\u6839\u76EE\u5F55\u3002\u8BC6\u522B\u53EA\u8BFB\uFF0C\u4E0D\u4F1A\u8FC1\u79FB\u6587\u4EF6\u3002",
        "Vault-relative path. Blank = root. Detection never moves files.",
        "\u5EAB\u5167\u76F8\u5C0D\u8DEF\u5F91\uFF0C\u7559\u7A7A\u70BA\u6839\u76EE\u9304\u3002\u8FA8\u8B58\u4E0D\u79FB\u52D5\u6A94\u6848\u3002"
      )
    );
    const list = root.createEl("datalist");
    list.id = "fn-folders-" + Date.now();
    for (const f of this.app.vault.getAllLoadedFiles())
      if ("children" in f && f.path !== "/") list.createEl("option", { value: f.path });
    const counts = /* @__PURE__ */ new Map();
    for (const f of this.app.vault.getMarkdownFiles()) {
      if (!infer(f.name)) continue;
      const dir = f.path.slice(0, -f.name.length).replace(/\/$/, "");
      counts.set(dir, 1 + (counts.get(dir) || 0));
    }
    let folderText, serial = 0;
    folder.addText((t) => {
      folderText = t;
      t.inputEl.setAttribute("list", list.id);
      t.setValue(c.storageFolder).onChange((v) => {
        serial++;
        results.empty();
        c.storageFolder = v.trim().replace(/\\/g, "/").replace(/\/+$/, "");
        preview();
      });
    });
    if (counts.size)
      new import_obsidian6.Setting(root).setName(L("\u5019\u9009\u76EE\u5F55", "Candidate folders", "\u5019\u9078\u76EE\u9304")).setDesc(
        L(
          "\u6309\u65E5\u671F\u6587\u4EF6\u540D\u7EDF\u8BA1\uFF0C\u9009\u62E9\u540E\u70B9\u8BC6\u522B\u6838\u5BF9\u6B63\u6587\u683C\u5F0F\u3002",
          "Based on filenames. Select a folder, then use Detect.",
          "\u6309\u65E5\u671F\u6A94\u540D\u7D71\u8A08\uFF0C\u9078\u53D6\u5F8C\u9EDE\u8FA8\u8B58\u3002"
        )
      ).addDropdown((d) => {
        d.addOption("", "\u2014");
        for (const [path, n] of [...counts].sort((a, b) => b[1] - a[1]))
          d.addOption("/" + path, `${path || "/"} (${n})`);
        d.onChange((v) => {
          if (v) {
            serial++;
            results.empty();
            c.storageFolder = v.slice(1);
            folderText.setValue(c.storageFolder);
            preview();
          }
        });
      });
    const results = root.createDiv({ cls: "fn-results" });
    folder.addButton(
      (b) => b.setButtonText(L("\u8BC6\u522B", "Detect", "\u8FA8\u8B58")).onClick(async () => {
        const seq = ++serial;
        results.empty();
        b.setDisabled(true);
        try {
          target(
            { ...c, template: defaults[c.filePeriod], heading: "## YYYY-MM-DD" },
            /* @__PURE__ */ new Date(),
            this.app.vault.configDir
          );
          const groups = await p.noteManager.detect({ ...c });
          if (seq !== serial || !root.isConnected) return;
          if (!groups.length)
            results.setText(
              L(
                "\u672A\u627E\u5230\u53EF\u8BC6\u522B\u7684\u8BB0\u5F55\uFF0C\u53EF\u624B\u52A8\u8BBE\u7F6E\u3002",
                "No matching entries. Configure manually.",
                "\u6C92\u6709\u7B26\u5408\u7684\u8A18\u9304\uFF0C\u53EF\u624B\u52D5\u8A2D\u5B9A\u3002"
              )
            );
          for (const g of groups) {
            new import_obsidian6.Setting(results).setName(g.template + ".md").setDesc(
              `${g.files} ${L("\u4EFD\u6587\u4EF6", "files", "\u4EFD\u6A94\u6848")} \xB7 ${g.count} ${L("\u6761\u8BB0\u5F55", "entries", "\u7B46\u8A18\u9304")} \xB7 ${g.heading}`
            ).addButton(
              (x) => x.setButtonText(L("\u586B\u5165", "Use", "\u586B\u5165")).onClick(() => {
                for (const k of ["filePeriod", "template", "heading", "seconds", "layout"]) {
                  c[k] = g[k];
                  inputs[k].setValue(String(g[k]));
                }
                preview();
              })
            );
          }
        } catch (e) {
          new import_obsidian6.Notice(errorText(e));
        } finally {
          b.setDisabled(false);
        }
      })
    );
    const inputs = {};
    const select = (k, title, options) => new import_obsidian6.Setting(root).setName(title).addDropdown((el) => {
      var _a;
      inputs[k] = el;
      el.addOptions(options).setValue(String((_a = c[k]) != null ? _a : false)).onChange((v) => {
        c[k] = k === "seconds" ? v === "true" : v;
        if (k === "filePeriod") {
          c.template = defaults[v];
          inputs.template.setValue(c.template);
        }
        preview();
      });
    });
    select("filePeriod", tr("settings.period.name"), {
      day: L("\u6309\u65E5", "Daily"),
      week: tr("settings.period.week"),
      month: tr("settings.period.month"),
      year: tr("settings.period.year")
    });
    const text = (k, title, desc) => new import_obsidian6.Setting(root).setName(title).setDesc(desc).addText((t) => {
      inputs[k] = t;
      t.setValue(c[k]).onChange((v) => {
        c[k] = v.trim();
        preview();
      });
    });
    text(
      "template",
      L("\u6587\u4EF6\u540D\u6A21\u677F", "File template", "\u6A94\u540D\u7BC4\u672C"),
      L(
        "\u4E0D\u542B .md\uFF0C\u53EF\u7528 / \u5206\u5C42\u3002\u793A\u4F8B\uFF1A",
        "Omit .md; use / for subfolders. Examples: ",
        "\u4E0D\u542B .md\uFF0C\u53EF\u7528 / \u5206\u5C64\u3002\u7BC4\u4F8B\uFF1A"
      ) + " YYYY-MM\u6708\u590D\u76D8 \xB7 YYYY/\u7B14\u8BB0-YYYY \xB7 GGGG-[W]WW"
    );
    text(
      "heading",
      L("\u65E5\u671F\u6807\u9898", "Date heading", "\u65E5\u671F\u6A19\u984C"),
      "## YYYY-MM-DD \xB7 ### YYYY/MM/DD \xB7 ## YYYY\u5E74MM\u6708DD\u65E5"
    );
    select("layout", L("\u6B63\u6587\u683C\u5F0F", "Entry style"), {
      spaces: L("\u6362\u884C \xB7 \u56DB\u7A7A\u683C", "Four spaces", "\u63DB\u884C \xB7 \u56DB\u7A7A\u683C"),
      tab: L("\u6362\u884C \xB7 Tab", "Tab", "\u63DB\u884C \xB7 Tab"),
      inline: L("\u65F6\u95F4\u540C\u884C", "Inline", "\u6642\u9593\u540C\u884C")
    });
    select("seconds", L("\u65F6\u95F4", "Time", "\u6642\u9593"), { false: "HH:mm", true: "HH:mm:ss" });
    const box = root.createEl("pre", { cls: "fn-preview" });
    new import_obsidian6.Setting(root).setName(L("\u786E\u8BA4\u5199\u5165\u4F4D\u7F6E", "Confirm destination", "\u78BA\u8A8D\u5BEB\u5165\u4F4D\u7F6E")).setDesc(
      L(
        "\u4FDD\u5B58\u524D\u4E0D\u751F\u6548\u3002\u5207\u6362\u5468\u671F\u4FDD\u7559\u540C\u76EE\u5F55\u65E7\u8BB0\u5F55\uFF0C\u4E0D\u79FB\u52A8\u539F\u6587\u3002",
        "Apply to save. Changing periods leaves old files in place.",
        "\u5132\u5B58\u5F8C\u751F\u6548\u3002\u5207\u63DB\u9031\u671F\u4E0D\u79FB\u52D5\u539F\u6587\u3002"
      )
    );
    const action = new import_obsidian6.Setting(root);
    function preview() {
      try {
        if (!c.template || !c.heading)
          throw Error(L("\u8BF7\u586B\u5B8C\u6574\u6A21\u677F", "Complete the templates", "\u8ACB\u586B\u5B8C\u6574\u7BC4\u672C"));
        const now = /* @__PURE__ */ new Date(), path = target(c, now, p.app.vault.configDir);
        box.setText(path + "\n\n" + append("", path, c, now, tr("settings.example.line1")));
        return true;
      } catch (e) {
        box.setText(errorText(e));
        return false;
      }
    }
    action.addButton((b) => b.setButtonText(L("\u53D6\u6D88", "Cancel", "\u53D6\u6D88")).onClick(() => modal.close()));
    action.addButton(
      (btn) => btn.setCta().setButtonText(L("\u4FDD\u5B58", "Save", "\u5132\u5B58")).onClick(async () => {
        if (root.inert || !preview()) return;
        root.inert = true;
        serial++;
        btn.setDisabled(true);
        try {
          const history = c.storageFolder === old.storageFolder ? [.../* @__PURE__ */ new Set([...old.history || [], old.template || defaults[old.filePeriod]])] : [];
          await p.commit({ ...c, history, configured: true });
          new import_obsidian6.Notice(L("\u5DF2\u4FDD\u5B58", "Saved", "\u5DF2\u5132\u5B58"));
          root.inert = false;
          modal.close();
          refresh();
        } catch (e) {
          new import_obsidian6.Notice(errorText(e));
        } finally {
          root.inert = false;
          btn.setDisabled(false);
        }
      })
    );
    preview();
  }
};

// src/main.ts
var FleetingNotesPlugin = class extends import_obsidian7.Plugin {
  constructor() {
    super(...arguments);
    this.settings = DEFAULT_SETTINGS;
    this.saves = Promise.resolve();
    this.invalidStorage = false;
  }
  async saveRange(displayRange) {
    if (this.noteManager.busy) throw Error(tr("notice.saveSettingsFailed"));
    const job = this.saves.then(async () => {
      await this.saveData({ ...this.settings, displayRange });
      this.settings.displayRange = displayRange;
      this.scheduleRefresh(0);
    });
    this.saves = job.catch(() => {
    });
    return job;
  }
  async commit(config) {
    target(config, /* @__PURE__ */ new Date(), this.app.vault.configDir);
    const m = this.noteManager;
    if (m.busy && !this.invalidStorage) throw Error("Busy");
    m.busy = true;
    try {
      await this.saves;
      config = { ...config, displayRange: this.settings.displayRange };
      await this.saveData(config);
      Object.assign(this.settings, config);
      this.invalidStorage = false;
      m.clear();
      this.scheduleRefresh(0);
    } finally {
      m.busy = this.invalidStorage;
    }
  }
  async onload() {
    initLanguage();
    await this.loadSettings();
    this.noteManager = new Journal(this.app, this.settings);
    this.noteManager.busy = this.invalidStorage;
    if (this.invalidStorage) new import_obsidian7.Notice(tr("notice.saveSettingsFailed"));
    this.registerView(
      VIEW_TYPE_HOMEPAGE,
      (leaf) => new HomepageView(leaf, this.noteManager, this.settings, () => this.saveSettings())
    );
    this.addRibbonIcon("zap", tr("plugin.name"), () => {
      void this.activateHomepage();
    });
    this.addCommand({
      id: "fleeting-notes-open-homepage",
      name: tr("cmd.openHomepage"),
      callback: () => {
        void this.activateHomepage();
      }
    });
    this.addCommand({
      id: "fleeting-notes-open-current",
      name: tr("cmd.openCurrent"),
      callback: () => {
        void this.openCurrentFile();
      }
    });
    this.registerEvent(
      this.app.workspace.on("active-leaf-change", (leaf) => {
        if (leaf && leaf.view instanceof HomepageView) {
          void leaf.view.refresh();
        }
      })
    );
    this.registerEvent(
      this.app.vault.on("modify", (file) => {
        if (file instanceof import_obsidian7.TFile && this.noteManager.consumeSelfWrite(file.path)) return;
        if (this.isRelevantArchiveFile(file)) this.scheduleRefresh(300);
      })
    );
    this.registerEvent(
      this.app.vault.on("create", (file) => {
        if (file instanceof import_obsidian7.TFile && this.noteManager.consumeSelfWrite(file.path)) return;
        if (this.isRelevantArchiveFile(file, true)) this.scheduleRefresh(200);
      })
    );
    this.registerEvent(
      this.app.vault.on("delete", (file) => {
        if (this.isRelevantArchiveFile(file, true)) this.scheduleRefresh(200);
      })
    );
    this.registerEvent(
      this.app.vault.on("rename", (file, oldPath) => this.handleFileRename(file, oldPath))
    );
    this._lastDateStr = this.noteManager.getTodayStr();
    this.registerInterval(window.setInterval(() => {
      const today = this.noteManager.getTodayStr();
      if (today !== this._lastDateStr) {
        this._lastDateStr = today;
        this.noteManager.invalidateFilePathCache();
        this.scheduleRefresh(0);
      }
    }, 60 * 1e3));
    this.addSettingTab(new FleetingSettingTab(this.app, this));
  }
  scheduleRefresh(delay) {
    if (this._refreshTimer) {
      window.clearTimeout(this._refreshTimer);
    }
    this._refreshTimer = window.setTimeout(() => {
      this._refreshTimer = null;
      for (const leaf of this.app.workspace.getLeavesOfType(VIEW_TYPE_HOMEPAGE)) {
        if (leaf.view instanceof HomepageView) {
          void leaf.view.refresh();
        }
      }
    }, delay);
  }
  isRelevantArchiveFile(file, invalidateCache = false) {
    if (!(file instanceof import_obsidian7.TFile)) return false;
    const folder = this.settings.storageFolder;
    if (folder && !file.path.startsWith(folder + "/")) return false;
    if (file.extension !== "md") return false;
    this.noteManager.clear(file.path);
    return true;
  }
  handleFileRename(file, oldPath) {
    const folder = this.settings.storageFolder;
    const affected = (path) => {
      if (!path) return false;
      if (!folder) return true;
      if (path.startsWith(folder + "/")) return true;
      if ((folder + "/").startsWith(path + "/")) return true;
      return false;
    };
    if (!affected(file == null ? void 0 : file.path) && !affected(oldPath)) return;
    this.noteManager.clear();
    this.scheduleRefresh(200);
  }
  onunload() {
    if (this._refreshTimer) {
      window.clearTimeout(this._refreshTimer);
      this._refreshTimer = null;
    }
    if (this.noteManager) this.noteManager.closed = true;
  }
  isInvalidFolder(raw) {
    const parts = String(raw || "").trim().replace(/\\/g, "/").split("/").filter(Boolean);
    if (parts.some((seg) => seg === "..")) return true;
    const cleaned = parts.filter((seg) => seg !== ".").join("/").toLowerCase();
    const cfg = String(this.app && this.app.vault && this.app.vault.configDir || "").replace(/^\/+|\/+$/g, "").toLowerCase();
    return !!cfg && (cleaned === cfg || cleaned.startsWith(cfg + "/"));
  }
  sanitizeFolder(raw, notify = true) {
    if (!raw) return "";
    if (this.isInvalidFolder(raw)) {
      if (notify) {
        const parts = String(raw).replace(/\\/g, "/").split("/");
        const dir = String(this.app && this.app.vault && this.app.vault.configDir || "");
        new import_obsidian7.Notice(parts.includes("..") ? tr("notice.folderDotDot") : tr("notice.folderReserved", { dir }));
      }
      return "";
    }
    return String(raw).trim().replace(/\\/g, "/").split("/").filter((seg) => seg !== "" && seg !== ".").join("/");
  }
  async loadSettings() {
    const data = await this.loadData() || {};
    this.settings = Object.assign({}, DEFAULT_SETTINGS, data);
    if (!data.displayRange) this.settings.displayRange = "all";
    if (!data.layout) this.settings.layout = data.filePeriod ? "tab" : "spaces";
    if (!Array.isArray(this.settings.history)) this.settings.history = [];
    try {
      target(this.settings, /* @__PURE__ */ new Date(), this.app.vault.configDir);
    } catch (e) {
      this.invalidStorage = true;
    }
    if (!["month", "week", "today", "all"].includes(this.settings.displayRange)) this.settings.displayRange = DEFAULT_SETTINGS.displayRange;
    if (!Array.isArray(this.settings.acceptedFallbackNames)) {
      this.settings.acceptedFallbackNames = [];
    } else {
      this.settings.acceptedFallbackNames = this.settings.acceptedFallbackNames.filter((n) => typeof n === "string");
    }
  }
  async saveSettings() {
    if (this.noteManager.busy) return;
    const next = { ...this.settings };
    this.saves = this.saves.then(() => this.saveData(next)).catch(() => {
      new import_obsidian7.Notice(tr("notice.saveSettingsFailed"));
    });
    return this.saves;
  }
  async activateHomepage() {
    var _a;
    const leaves = this.app.workspace.getLeavesOfType(VIEW_TYPE_HOMEPAGE);
    let leaf;
    if (leaves.length > 0) {
      leaf = leaves[0];
    } else {
      leaf = this.app.workspace.getLeaf(false);
      await leaf.setViewState({ type: VIEW_TYPE_HOMEPAGE, active: true });
    }
    await this.app.workspace.revealLeaf(leaf);
    if (leaf.view instanceof HomepageView) {
      await leaf.view.refresh();
      (_a = leaf.view.timeline) == null ? void 0 : _a.focus();
    }
  }
  async openCurrentFile() {
    try {
      const file = await this.noteManager.ensureCurrentFile();
      const leaf = this.app.workspace.getLeaf(false);
      await leaf.openFile(file);
      await this.app.workspace.revealLeaf(leaf);
    } catch (e) {
      console.error("FleetingNotes openCurrentFile failed:", e);
      new import_obsidian7.Notice(tr("notice.openCurrentFailed", { msg: errorText(e) }));
    }
  }
};
