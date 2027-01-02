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
var import_obsidian9 = require("obsidian");

// src/types.ts
var DEFAULT_SETTINGS = {
  storageFolder: "",
  filePeriod: "month",
  displayRange: "all",
  acceptedFallbackNames: []
};

// src/quick.ts
var import_obsidian4 = require("obsidian");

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
  "view.placeholder": "\u4F60\u73B0\u5728\u5728\u60F3\u4EC0\u4E48\uFF1F",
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
  "view.emptyRange.sub": "\u70B9\u51FB\u4E0A\u65B9\u7684\u8303\u56F4\u540D\u79F0\uFF0C\u5207\u6362\u5230\u5168\u90E8\u95EA\u5FF5",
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
  "view.placeholder": "\u4F60\u73FE\u5728\u5728\u60F3\u4EC0\u9EBC\uFF1F",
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
  "view.emptyRange.sub": "\u9EDE\u64CA\u4E0A\u65B9\u7684\u7BC4\u570D\u540D\u7A31\uFF0C\u5207\u63DB\u5230\u5168\u90E8\u9583\u5FF5",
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
  "view.placeholder": "What\u2019s on your mind?",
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
  "view.emptyRange.sub": "Use the range menu above to see all notes.",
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
function pattern(c) {
  return JSON.stringify([c.storageFolder, c.filePeriod, c.template || defaults[c.filePeriod]]);
}
function alternative(v, c, d) {
  const path = target(c, d, v.configDir);
  const folder = c.storageFolder ? c.storageFolder + "/" : "";
  if (c.configured && v.getAbstractFileByPath(path)) return;
  const plain = (c.template || defaults[c.filePeriod]) === defaults[c.filePeriod];
  let previous;
  for (const f of v.getMarkdownFiles()) {
    if (f.path === path || !f.path.startsWith(folder) || backup(f.path)) continue;
    const rel = f.path.slice(folder.length);
    if (!rel.split("/").slice(0, -1).every((x) => /^\d{4}年?(?:-\d{2})?$/.test(x))) continue;
    const g = infer(f.name);
    if (!g || g.filePeriod !== c.filePeriod) continue;
    if (f.name === format(g.template, d) + ".md") return f.path;
    if (plain && rel === f.name && g.template !== defaults[c.filePeriod]) previous = f.path;
  }
  return previous;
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
    const { displayRange, compact, ascending, quickRibbon, ...rest } = this.cfg;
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
      const r = doc.rows.reduce((a, b) => a.date + a.time > b.date + b.time ? a : b);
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
          heading: (() => {
            var _a;
            const line = (_a = doc.heads.get(r.date)) == null ? void 0 : _a.filter((i) => i < r.line).pop();
            const h = line === void 0 ? null : doc.lines[line].match(header);
            return h ? h[1] + " YYYY" + h[3] + "MM" + h[5] + "DD" + h[7] : doc.heading;
          })(),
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
  // Annual archives are deliberately limited to flat monthly templates.
  yearInfo(year) {
    const c = this.cfg, v = this.host.vault;
    const template = c.template || defaults.month;
    if (!Number.isInteger(year) || year < 1900 || year >= (/* @__PURE__ */ new Date()).getFullYear() || c.filePeriod !== "month" || template.includes("/")) invalid();
    const yearly = template === "YYYY-MM\u6708\u590D\u76D8" ? "YYYY\u5E74\u590D\u76D8" : "YYYY";
    const path = target({ ...c, filePeriod: "year", template: yearly }, new Date(year, 0, 1), v.configDir);
    const folder = (c.storageFolder ? c.storageFolder + "/" : "") + "Journal-backup/" + year;
    return { path, folder };
  }
  // Only consider year-only names in the configured folder, never nested backups.
  annualCandidates(year) {
    var _a;
    const c = this.cfg;
    if (!c.configured || c.filePeriod !== "month" || ((_a = c.template) == null ? void 0 : _a.includes("/")) || year < 1900 || year >= (/* @__PURE__ */ new Date()).getFullYear()) return [];
    const prefix = c.storageFolder ? c.storageFolder + "/" : "";
    return this.host.vault.getMarkdownFiles().filter((f) => {
      var _a2, _b;
      if (f.path !== prefix + f.name || backup(f.path) || ((_a2 = infer(f.name)) == null ? void 0 : _a2.filePeriod) !== "year") return false;
      if (!prefix && !matches(f.name, defaults.year) && !((_b = c.history) == null ? void 0 : _b.some((t) => matches(f.name, t)))) return false;
      const nums = f.name.match(/\d+/g);
      return (nums == null ? void 0 : nums.length) === 1 && nums[0] === String(year);
    }).sort((a, b) => a.path.localeCompare(b.path));
  }
  async validatedAnnual(year, files) {
    const valid = [];
    for (const file of files) {
      const path = file.path, text = await this.host.vault.read(file);
      if (file.path !== path || this.host.vault.getAbstractFileByPath(path) !== file) fail();
      const doc = parse(text, path);
      if (!doc.rows.length || doc.broken || doc.rows.some((r) => r.unsafe || !r.date.startsWith(year + "-"))) continue;
      if ([...doc.heads].some(([date, ids]) => !date.startsWith(year + "-") || ids.length !== 1)) continue;
      const stamps = new Set(doc.rows.map((r) => r.line));
      if (doc.lines.some((line, i) => !doc.mask[i] && (/^\s*[-*+]\s+\d{1,2}:\d\d/.test(line) && !stamps.has(i) || /^ {0,3}#{1,6}\s+\d{4}[-./年]\d/.test(line) && !header.test(line)))) continue;
      valid.push({ file, path, text });
    }
    return valid;
  }
  archiveYears() {
    var _a;
    const c = this.cfg, years = /* @__PURE__ */ new Set();
    if (!c.configured || c.filePeriod !== "month" || ((_a = c.template) == null ? void 0 : _a.includes("/"))) return [];
    const prefix = c.storageFolder ? c.storageFolder + "/" : "";
    for (const f of this.host.vault.getMarkdownFiles()) {
      if (f.path !== prefix + f.name || !matches(f.name, c.template || defaults.month)) continue;
      for (const part of f.name.match(/(?:19|20)\d\d/g) || []) {
        const year = Number(part);
        if (year >= (/* @__PURE__ */ new Date()).getFullYear()) continue;
        if (Array.from({ length: 12 }, (_, i) => target(c, new Date(year, i, 1), this.host.vault.configDir)).includes(f.path)) years.add(year);
      }
    }
    return [...years].sort((a, b) => b - a);
  }
  async previewYear(year) {
    const key = this.key();
    this.guard(key);
    const v = this.host.vault, c = this.cfg, info = this.yearInfo(year);
    if (!c.configured || v.getAbstractFileByPath(info.path)) throw Error(L("\u5E74\u5EA6\u6587\u4EF6\u5DF2\u5B58\u5728\u6216\u76EE\u5F55\u672A\u786E\u8BA4\uFF0C\u4E0D\u4F1A\u8986\u76D6\u3002", "Year file exists or folder is unconfirmed. Nothing overwritten.", "\u5E74\u5EA6\u6A94\u6848\u5DF2\u5B58\u5728\u6216\u76EE\u9304\u672A\u78BA\u8A8D\uFF0C\u4E0D\u6703\u8986\u84CB\u3002"));
    if ((await this.validatedAnnual(year, this.annualCandidates(year))).length)
      throw Error(L("\u53D1\u73B0\u540C\u5E74\u5F52\u6863\uFF0C\u8BF7\u5148\u6838\u5BF9\uFF0C\u672A\u5408\u5E76\u3002", "An archive for that year already exists. Review before merging.", "\u767C\u73FE\u540C\u5E74\u6B78\u6A94\uFF0C\u8ACB\u5148\u6838\u5C0D\uFF0C\u672A\u5408\u4F75\u3002"));
    const sources = [];
    const rows = [];
    for (let i = 0; i < 12; i++) {
      const date = new Date(year, i, 1), path = target(c, date, v.configDir), file = v.getAbstractFileByPath(path);
      if (!file) continue;
      if (!(file instanceof import_obsidian3.TFile) || file.path !== path) fail();
      const text2 = await v.read(file), doc2 = parse(text2, path), month = day(date).slice(0, 7);
      this.guard(key);
      if (doc2.broken || !doc2.rows.length || /^\uFEFF?---\s*$/m.test(text2.split(/\r?\n/, 1)[0]) || doc2.rows.some((r) => r.unsafe || !r.date.startsWith(month)) || [...doc2.heads].some(([date2, ids]) => !date2.startsWith(month) || ids.length !== 1) || doc2.lines.some((line, n) => /^\s*[-*+]\s+\d{1,2}:\d\d/.test(line) && !doc2.rows.some((r) => r.line === n)))
        throw Error(L("\u8BB0\u5F55\u65E5\u671F\u6216\u683C\u5F0F\u9700\u68C0\u67E5\uFF1A", "Review dates or format: ", "\u8A18\u9304\u65E5\u671F\u6216\u683C\u5F0F\u9700\u6AA2\u67E5\uFF1A") + path);
      sources.push({ file, path, text: text2 });
      rows.push(...doc2.rows);
    }
    if (!sources.length) fail();
    const text = sources.map((s) => s.text.replace(/^\uFEFF/, "")).join("\n\n");
    const doc = parse(text, info.path);
    if (doc.broken || doc.rows.length !== rows.length || doc.rows.some((r, i) => r.unsafe || r.date !== rows[i].date || r.time !== rows[i].time || r.content !== rows[i].content)) fail();
    return { ...info, year, key, sources, text, count: rows.length };
  }
  archiveYear(plan) {
    return this.enqueueWrite(async () => {
      this.guard(plan.key);
      const next = await this.previewYear(plan.year);
      this.guard(plan.key);
      if (next.path !== plan.path || next.text !== plan.text || next.sources.length !== plan.sources.length || next.sources.some((s, i) => s.file !== plan.sources[i].file || s.text !== plan.sources[i].text || s.path !== plan.sources[i].path)) fail();
      const v = this.host.vault, { folder, path, text, sources } = next;
      const batch = folder + "/" + Date.now();
      const moved = [];
      const check = () => {
        if (this.closed || plan.key !== this.key()) fail();
      };
      const verify = async (f, p, expected) => {
        if (await v.read(f) !== expected || f.path !== p || v.getAbstractFileByPath(p) !== f) fail();
      };
      const assertFree = async (p) => {
        if (v.getAbstractFileByPath(p) || await v.adapter.exists(p)) fail();
        check();
      };
      this.busy = true;
      try {
        await assertFree(path);
        await assertFree(batch);
        await this.ensureDirectoryExists(batch);
        const snapshot = JSON.stringify(sources.map(({ path: path2, text: text2 }) => ({ path: path2, text: text2 })));
        const copyPath = batch + "/snapshot.json";
        await assertFree(copyPath);
        const copy = await v.create(copyPath, snapshot);
        await verify(copy, copyPath, snapshot);
        const stage = batch + "/merged.md.bak";
        await assertFree(stage);
        const merged = await v.create(stage, text);
        await verify(merged, stage, text);
        for (const s of sources) {
          const dest = batch + "/" + s.file.name;
          await assertFree(dest);
          await verify(s.file, s.path, s.text);
          check();
          moved.push(s);
          await v.rename(s.file, dest);
          await verify(s.file, dest, s.text);
        }
        for (const s of moved) await verify(s.file, batch + "/" + s.path.split("/").pop(), s.text);
        await verify(merged, stage, text);
        await assertFree(path);
        for (let i = 0; i < 12; i++) if (v.getAbstractFileByPath(target(this.cfg, new Date(plan.year, i, 1), v.configDir))) fail();
        if ((await this.validatedAnnual(plan.year, this.annualCandidates(plan.year))).length) fail();
        check();
        await v.rename(merged, path);
        await verify(merged, path, text);
        this.last = void 0;
        return batch;
      } catch (e) {
        let partial = !!v.getAbstractFileByPath(path);
        if (!partial) for (const s of moved.reverse()) {
          try {
            if (s.file.path === s.path) continue;
            if (s.file.path !== batch + "/" + s.path.split("/").pop() || v.getAbstractFileByPath(s.path) || await v.adapter.exists(s.path)) fail();
            await v.rename(s.file, s.path);
            await verify(s.file, s.path, s.text);
          } catch (e2) {
            partial = true;
          }
        }
        throw Error((partial ? L("\u5F52\u6863\u4E2D\u65AD\uFF0C\u8BF7\u6838\u5BF9\u539F\u76EE\u5F55\u4E0E\u5907\u4EFD\uFF1A", "Interrupted. Check source and backup: ", "\u6B78\u6A94\u4E2D\u65B7\uFF0C\u8ACB\u6838\u5C0D\u539F\u76EE\u9304\u8207\u5099\u4EFD\uFF1A") : L("\u5F52\u6863\u505C\u6B62\uFF0C\u539F\u6587\u4EF6\u4ECD\u5728\u539F\u76EE\u5F55\u3002\u8BF7\u68C0\u67E5\uFF1A", "Stopped. Originals remain in place. Check: ", "\u6B78\u6A94\u505C\u6B62\uFF0C\u539F\u6A94\u4ECD\u5728\u539F\u76EE\u9304\u3002\u8ACB\u6AA2\u67E5\uFF1A")) + batch + " \xB7 " + String(e));
      } finally {
        this.busy = false;
        this.clear();
      }
    });
  }
  destination(d) {
    const c = this.cfg, path = target(c, d, this.host.vault.configDir);
    const candidates = this.annualCandidates(d.getFullYear());
    if (candidates.length && !this.host.vault.getAbstractFileByPath(path)) {
      return candidates.length === 1 ? candidates[0].path : path;
    }
    if (!c.configured || c.confirmedPattern !== pattern(c)) {
      const other = alternative(this.host.vault, c, d);
      if (other)
        throw Error(
          L(
            "\u8BF7\u5148\u5728\u8BBE\u7F6E\u4E2D\u8BC6\u522B\u5E76\u786E\u8BA4\u5F52\u6863\u6587\u4EF6\u540D\u3002",
            "Detect and confirm the archive in settings first.",
            "\u8ACB\u5148\u5728\u8A2D\u5B9A\u4E2D\u8FA8\u8B58\u4E26\u78BA\u8A8D\u6B78\u6A94\u6A94\u540D\u3002"
          ) + " " + path + " \u2194 " + other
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
  async appendEntry(content, d = /* @__PURE__ */ new Date(), choose) {
    const key = this.key(), date = /* @__PURE__ */ new Date(+d);
    return this.enqueueWrite(async () => {
      this.guard(key);
      const v = this.host.vault, year = date.getFullYear(), monthly = target(this.cfg, date, v.configDir);
      const candidates = this.annualCandidates(year);
      const monthlyFile = v.getAbstractFileByPath(monthly);
      if (candidates.length) {
        const paths = candidates.map((f) => f.path);
        const valid = await this.validatedAnnual(year, candidates);
        this.guard(key);
        if (!valid.length && !monthlyFile) throw Error(L("\u5E74\u5EA6\u6587\u4EF6\u7684\u65E5\u671F\u6216\u683C\u5F0F\u4E0D\u5339\u914D\uFF0C\u672A\u5199\u5165\u3002", "Annual file dates or format do not match. Nothing saved.", "\u5E74\u5EA6\u6A94\u6848\u7684\u65E5\u671F\u6216\u683C\u5F0F\u4E0D\u7B26\uFF0C\u672A\u5BEB\u5165\u3002"));
        if (valid.length) {
          const options = valid.map((f) => f.path);
          if (monthlyFile instanceof import_obsidian3.TFile) options.push(monthly);
          if (monthlyFile && !(monthlyFile instanceof import_obsidian3.TFile)) fail();
          const path2 = options.length === 1 ? options[0] : await (choose == null ? void 0 : choose(options));
          if (!path2 || !options.includes(path2)) throw Error(L("\u672A\u9009\u62E9\u6587\u4EF6\uFF0C\u8349\u7A3F\u5DF2\u4FDD\u7559\u3002", "No file selected. Draft kept.", "\u672A\u9078\u64C7\u6A94\u6848\uFF0C\u8349\u7A3F\u5DF2\u4FDD\u7559\u3002"));
          this.guard(key);
          const chosen = valid.find((f) => f.path === path2);
          const file2 = (chosen == null ? void 0 : chosen.file) || monthlyFile;
          if (!(file2 instanceof import_obsidian3.TFile)) fail();
          return this.change(file2, path2, key, (t) => {
            const current = this.annualCandidates(year);
            if (current.length !== paths.length || current.some((f, i) => f !== candidates[i] || f.path !== paths[i]) || v.getAbstractFileByPath(monthly) !== monthlyFile || chosen && chosen.text !== t) fail();
            return append(t, path2, this.cfg, date, content);
          });
        }
      }
      const path = this.destination(date);
      if (path !== monthly) fail();
      const file = v.getAbstractFileByPath(path);
      if (file instanceof import_obsidian3.TFile) return this.change(file, path, key, (t) => append(t, path, this.cfg, date, content));
      if (file) fail();
      const after = append("", path, this.cfg, date, content);
      await this.ensureDirectoryExists(path.split("/").slice(0, -1).join("/"));
      this.guard(key);
      if (this.annualCandidates(year).length || this.destination(date) !== path) fail();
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

// src/quick.ts
var sessions = /* @__PURE__ */ new WeakMap();
var active = /* @__PURE__ */ new WeakMap();
var DraftSlot = class {
  constructor(app, kind) {
    this.app = app;
    this.warned = false;
    if (!sessions.has(app)) sessions.set(app, /* @__PURE__ */ new Map());
    if (!active.has(app)) active.set(app, /* @__PURE__ */ new Set());
    this.map = sessions.get(app);
    let i = 0;
    do {
      this.key = "fleeting-notes-capture:" + kind + ":" + i++;
    } while (active.get(app).has(this.key));
    active.get(app).add(this.key);
  }
  read() {
    var _a, _b, _c;
    try {
      const value = (_c = this.map.get(this.key)) != null ? _c : (_b = (_a = this.app).loadLocalStorage) == null ? void 0 : _b.call(_a, this.key);
      if (typeof (value == null ? void 0 : value.text) === "string") return value;
    } catch (e) {
      this.warn();
    }
  }
  write(value) {
    var _a, _b;
    if (value) this.map.set(this.key, value);
    else this.map.delete(this.key);
    try {
      (_b = (_a = this.app).saveLocalStorage) == null ? void 0 : _b.call(_a, this.key, value);
    } catch (e) {
      this.warn();
    }
  }
  warn() {
    if (!this.warned) new import_obsidian4.Notice(L("\u65E0\u6CD5\u8BBF\u95EE\u672C\u673A\u8349\u7A3F\uFF0C\u8BF7\u5148\u590D\u5236\u6B63\u6587", "Local draft unavailable. Copy your text first.", "\u7121\u6CD5\u5B58\u53D6\u672C\u6A5F\u8349\u7A3F\uFF0C\u8ACB\u5148\u8907\u88FD\u6B63\u6587"));
    this.warned = true;
  }
  release() {
    var _a;
    (_a = active.get(this.app)) == null ? void 0 : _a.delete(this.key);
  }
};
var QuickCapture = class extends import_obsidian4.Modal {
  constructor(app, journal) {
    super(app);
    this.journal = journal;
    this.busy = false;
  }
  onOpen() {
    var _a;
    this.slot = new DraftSlot(this.app, "quick");
    this.titleEl.setText(L("\u5FEB\u901F\u8BB0\u5F55\u95EA\u5FF5", "Quick capture", "\u5FEB\u901F\u8A18\u9304\u9583\u5FF5"));
    const input = this.contentEl.createEl("textarea", { cls: "fn-draft", attr: { placeholder: tr("view.placeholder") } });
    input.value = ((_a = this.slot.read()) == null ? void 0 : _a.text) || "";
    input.oninput = () => this.slot.write(input.value ? { text: input.value } : null);
    const row = this.contentEl.createDiv({ cls: "fn-tools" });
    row.createEl("small", { text: typeof this.app.saveLocalStorage === "function" ? L("\u8349\u7A3F\u4FDD\u5B58\u5728\u672C\u673A", "Draft kept on this device", "\u8349\u7A3F\u4FDD\u5B58\u5728\u672C\u6A5F") : L("\u4EC5\u672C\u6B21\u4F1A\u8BDD\u4FDD\u7559\u8349\u7A3F", "Session draft only", "\u50C5\u672C\u6B21\u5DE5\u4F5C\u968E\u6BB5\u4FDD\u7559\u8349\u7A3F") });
    const send = row.createEl("button", { cls: "mod-cta", text: tr("view.submit") });
    send.onclick = async () => {
      if (this.busy || !input.value.trim()) return;
      this.busy = input.readOnly = send.disabled = true;
      try {
        await this.journal.appendEntry(input.value.trim());
      } catch (e) {
        new import_obsidian4.Notice(errorText(e));
        return;
      } finally {
        this.busy = input.readOnly = send.disabled = false;
      }
      this.slot.write(null);
      this.close();
      new import_obsidian4.Notice(L("\u5DF2\u8BB0\u5F55", "Saved", "\u5DF2\u8A18\u9304"));
    };
    input.onkeydown = (e) => {
      if (!e.isComposing && !e.repeat && (e.metaKey || e.ctrlKey) && e.key === "Enter") {
        e.preventDefault();
        send.click();
      }
    };
    input.focus();
  }
  close() {
    if (!this.busy) super.close();
  }
  onClose() {
    var _a;
    (_a = this.slot) == null ? void 0 : _a.release();
    this.contentEl.empty();
  }
};

// src/homepage-view.ts
var import_obsidian7 = require("obsidian");

// src/timeline.ts
var import_obsidian5 = require("obsidian");
function button(parent, name, action, icon) {
  const b = parent.createEl("button", {
    text: icon ? "" : name,
    attr: { type: "button", "aria-label": name, title: name }
  });
  if (icon) (0, import_obsidian5.setIcon)(b, icon);
  b.onclick = () => {
    void action();
  };
  return b;
}
var pendingEdits = /* @__PURE__ */ new WeakMap();
var Timeline = class {
  constructor(view, journal, cfg, refresh, range, pref) {
    this.view = view;
    this.journal = journal;
    this.cfg = cfg;
    this.refresh = refresh;
    this.range = range;
    this.pref = pref;
    this.importing = false;
    this.source = "";
    this.saving = false;
    this.ascending = false;
    this.compact = false;
    this.anniversary = false;
    this.last = [];
    this.limit = 40;
    this.more = false;
  }
  get editing() {
    return !!this.editor;
  }
  finishFirst() {
    if (!this.editor) return false;
    this.editor.focus();
    new import_obsidian5.Notice(L("\u8BF7\u5148\u4FDD\u5B58\u6216\u53D6\u6D88\u6B63\u5728\u7F16\u8F91\u7684\u95EA\u5FF5", "Save or cancel your current edit first", "\u8ACB\u5148\u5132\u5B58\u6216\u53D6\u6D88\u7DE8\u8F2F"));
    return true;
  }
  lock(value) {
    this.saving = value;
    this.input.parentElement.inert = value;
    if (!value && !this.input.isConnected) this.slot.release();
  }
  validateSource(date) {
    if (this.source && (this.input.value.includes("[[") || this.input.value.includes("]("))) {
      const next = this.journal.destination(date);
      if (next.split("/").slice(0, -1).join("/") !== this.source.split("/").slice(0, -1).join("/"))
        throw Error(L("\u5F52\u6863\u76EE\u5F55\u53D8\u5316\uFF0C\u8BF7\u79FB\u9664\u539F\u94FE\u63A5\u518D\u91CD\u65B0\u63D2\u5165", "Archive folder changed. Remove and reinsert links.", "\u6B78\u6A94\u76EE\u9304\u8B8A\u66F4\uFF0C\u8ACB\u79FB\u9664\u539F\u9023\u7D50\u518D\u91CD\u65B0\u63D2\u5165"));
    }
  }
  filtering() {
    return !!(this.search.value.trim() || this.date.value || this.tags.value || this.anniversary || this.review);
  }
  reset() {
    window.clearTimeout(this.timer);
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
    var _a;
    (_a = this.stash) == null ? void 0 : _a.call(this);
    if (!this.saving) this.slot.release();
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
      new import_obsidian5.Notice(errorText(e));
      return false;
    }
  }
  mount(root, foot, input, badges) {
    this.input = input;
    foot.addClass("fn-tools");
    const writing = foot.parentElement.createDiv({ cls: "fn-date-field fn-backdate", attr: { role: "group", "aria-label": L("\u8865\u8BB0", "Backdate", "\u88DC\u8A18") } });
    foot.before(writing);
    writing.hidden = true;
    writing.createSpan({ text: L("\u8865\u8BB0\u81F3", "Backdate", "\u88DC\u8A18\u81F3") });
    this.back = writing.createEl("input", {
      type: "date",
      attr: { "aria-label": L("\u8865\u8BB0\u65E5\u671F\uFF0C\u7559\u7A7A\u4E3A\u4ECA\u5929", "Backdate, blank for today", "\u88DC\u8A18\u65E5\u671F\uFF0C\u7559\u7A7A\u70BA\u4ECA\u5929") }
    });
    this.time = writing.createEl("input", { type: "time", attr: { "aria-label": L("\u8865\u8BB0\u65F6\u95F4\uFF0C\u7559\u7A7A\u4E3A\u5F53\u524D\u65F6\u95F4", "Time, blank for now", "\u88DC\u8A18\u6642\u9593\uFF0C\u7559\u7A7A\u70BA\u76EE\u524D\u6642\u9593") } });
    const app = this.view.app;
    this.slot = new DraftSlot(app, "home");
    const draft = this.slot.read();
    if (draft) {
      input.value = draft.text;
      this.back.value = draft.date || "";
      this.time.value = draft.time || "";
      this.source = draft.source || "";
      writing.hidden = !(this.time.value || this.back.value);
    }
    const persist = () => {
      var _a;
      if (!input.value.includes("[[") && !input.value.includes("](")) this.source = "";
      this.slot.write(input.value ? { text: input.value, date: this.back.value, time: this.time.value, source: this.source } : null);
      (_a = this.status) == null ? void 0 : _a.setText("");
    };
    for (const el of [input, this.back, this.time]) el.addEventListener("input", persist);
    const insertFile = (file, source, embed) => {
      if (!input.isConnected || this.saving || source !== this.journal.destination(this.capture())) throw Error(L("\u5F55\u5165\u76EE\u6807\u5DF2\u53D8\u5316", "Destination changed", "\u9304\u5165\u76EE\u6A19\u5DF2\u8B8A\u66F4"));
      this.validateSource(this.capture());
      this.source = source;
      const link = app.fileManager.generateMarkdownLink(file, source);
      const supported = /^(png|jpe?g|gif|webp|avif|bmp|svg|pdf|mp3|m4a|ogg|wav|flac|webm|mp4|mov|mkv)$/i.test(file.extension);
      input.setRangeText(
        (embed && supported && !link.startsWith("!") ? "!" : "") + link,
        input.selectionStart,
        input.selectionEnd,
        "end"
      );
      input.dispatchEvent(new Event("input"));
      input.focus();
    };
    const attach = (embed) => {
      const app2 = this.view.app;
      let source;
      try {
        source = this.journal.destination(this.capture());
      } catch (e) {
        new import_obsidian5.Notice(errorText(e));
        return;
      }
      try {
        const items = app2.vault.getFiles().filter((f) => f.extension.toLowerCase() !== "md" === embed);
        if (!items.length) {
          new import_obsidian5.Notice(embed ? L("\u5E93\u4E2D\u8FD8\u6CA1\u6709\u9644\u4EF6\uFF0C\u8BF7\u4ECE\u8BBE\u5907\u6DFB\u52A0", "No attachments. Import from device.", "\u5EAB\u4E2D\u9084\u6C92\u6709\u9644\u4EF6\uFF0C\u8ACB\u5F9E\u88DD\u7F6E\u52A0\u5165") : L("\u6CA1\u6709\u53EF\u94FE\u63A5\u7684\u7B14\u8BB0", "No notes found", "\u6C92\u6709\u53EF\u9023\u7D50\u7684\u7B46\u8A18"));
          return;
        }
        const pick = new class extends import_obsidian5.FuzzySuggestModal {
          getItems() {
            return items;
          }
          getItemText(f) {
            return f.path;
          }
          onChooseItem(f) {
            try {
              insertFile(f, source, embed);
            } catch (e) {
              new import_obsidian5.Notice(errorText(e));
            }
          }
        }(app2);
        pick.open();
      } catch (e) {
        new import_obsidian5.Notice(errorText(e));
      }
    };
    button(foot, L("\u63D2\u5165\u6807\u7B7E", "Add tag", "\u63D2\u5165\u6A19\u7C64"), () => {
      const prefix = input.selectionStart && !/\s/.test(input.value[input.selectionStart - 1]) ? " #" : "#";
      input.setRangeText(prefix, input.selectionStart, input.selectionStart, "end");
      input.dispatchEvent(new Event("input"));
      input.focus();
    }, "hash");
    button(foot, L("\u63D2\u5165\u53CC\u94FE", "Link note", "\u63D2\u5165\u96D9\u93C8"), () => attach(false), "link");
    const chooseLocal = (media, supplied) => {
      try {
        const source = this.journal.destination(this.capture());
        this.validateSource(this.capture());
        const picker = input.ownerDocument.createElement("input");
        picker.type = "file";
        picker.multiple = true;
        if (media) picker.accept = "image/*,video/*";
        picker.hidden = true;
        foot.parentElement.appendChild(picker);
        picker.oncancel = () => picker.remove();
        const run = async () => {
          const files = supplied || Array.from(picker.files || []);
          picker.remove();
          if (!files.length || clip.disabled || this.saving) return;
          const original = input.value;
          this.importing = clip.disabled = true;
          input.readOnly = true;
          const submit = foot.querySelector(".fn-submit-btn");
          if (submit) submit.disabled = true;
          let count = 0;
          try {
            for (const file of files) {
              const draft2 = input.value;
              const check = () => {
                if (!input.isConnected || draft2 !== input.value || this.journal.busy || this.journal.closed || source !== this.journal.destination(this.capture()))
                  throw Error(L("\u9875\u9762\u6216\u8BB0\u5F55\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u8BD5", "Draft changed. Try again.", "\u9801\u9762\u6216\u8A18\u9304\u5DF2\u8B8A\u66F4\uFF0C\u8ACB\u91CD\u8A66"));
              };
              let saved;
              try {
                check();
                if (file.size > 64 * 1024 * 1024) throw Error(L("\u5355\u4E2A\u9644\u4EF6\u4E0D\u80FD\u8D85\u8FC7 64 MiB\uFF1A", "64 MiB per attachment: ", "\u55AE\u4E00\u9644\u4EF6\u4E0D\u53EF\u8D85\u904E 64 MiB\uFF1A") + file.name);
                if (!file.size) throw Error(L("\u6587\u4EF6\u4E3A\u7A7A", "Empty file", "\u6A94\u6848\u70BA\u7A7A"));
                const name = file.name.replace(/[\\/:*?"<>|#^\[\]\x00-\x1f]/g, "_").replace(/^\.+/, "_").trim();
                if (!name) throw Error(L("\u6587\u4EF6\u540D\u65E0\u6548", "Invalid filename", "\u6A94\u540D\u7121\u6548"));
                const data = await file.arrayBuffer();
                check();
                const path = await app.fileManager.getAvailablePathForAttachment(name, source);
                check();
                if (path === source || path.split("/").some((part) => !part || part.startsWith(".") || part === app.vault.configDir) || app.vault.getAbstractFileByPath(path))
                  throw Error(L("\u9644\u4EF6\u8DEF\u5F84\u4E0D\u53EF\u7528\uFF0C\u8BF7\u68C0\u67E5\u9644\u4EF6\u76EE\u5F55", "Check attachment location", "\u8ACB\u6AA2\u67E5\u9644\u4EF6\u76EE\u9304"));
                saved = await app.vault.createBinary(path, data);
                check();
                insertFile(saved, source, true);
                count++;
              } catch (e) {
                new import_obsidian5.Notice(saved ? L("\u9644\u4EF6\u5DF2\u4FDD\u5B58\u4F46\u672A\u63D2\u5165\uFF0C\u8BF7\u4ECE\u5E93\u5185\u9009\u62E9\uFF1A", "File saved. Select it in the vault: ", "\u9644\u4EF6\u5DF2\u5132\u5B58\u4F46\u672A\u63D2\u5165\uFF0C\u8ACB\u5F9E\u5EAB\u5167\u9078\u64C7\uFF1A") + saved.path : errorText(e));
                break;
              }
            }
          } finally {
            this.importing = clip.disabled = input.readOnly = false;
            if (submit) submit.disabled = false;
            if (count && input.value !== original) new import_obsidian5.Notice(L("\u5DF2\u5B58\u5165\u5E93\uFF0C\u70B9\u51FB\u8BB0\u5F55\u4FDD\u5B58\u95EA\u5FF5\uFF1A", "Imported. Submit to save: ", "\u5DF2\u5B58\u5165\u5EAB\uFF0C\u9EDE\u64CA\u8A18\u9304\u5132\u5B58\u9583\u5FF5\uFF1A") + count + "/" + files.length);
          }
        };
        picker.onchange = run;
        if (supplied) void run();
        else picker.click();
      } catch (e) {
        new import_obsidian5.Notice(errorText(e));
      }
    };
    const clip = button(foot, L("\u6DFB\u52A0\u9644\u4EF6", "Add attachment", "\u52A0\u5165\u9644\u4EF6"), () => {
      try {
        const menu = new import_obsidian5.Menu();
        menu.addItem((x) => x.setTitle(L("\u7167\u7247\u6216\u89C6\u9891", "Photo or video", "\u7167\u7247\u6216\u5F71\u7247")).setIcon("image").onClick(() => chooseLocal(true)));
        menu.addItem((x) => x.setTitle(L("\u4ECE\u8BBE\u5907\u9009\u62E9\u6587\u4EF6", "Choose file from device", "\u5F9E\u88DD\u7F6E\u9078\u64C7\u6A94\u6848")).setIcon("file-plus").onClick(() => chooseLocal(false)));
        menu.addItem((x) => x.setTitle(L("\u9009\u62E9\u5E93\u5185\u9644\u4EF6", "Existing vault attachment", "\u9078\u64C7\u5EAB\u5167\u9644\u4EF6")).setIcon("folder-open").onClick(() => attach(true)));
        this.showMenu(menu, clip);
      } catch (e) {
        new import_obsidian5.Notice(errorText(e));
      }
    }, "paperclip");
    input.addEventListener("paste", (e) => {
      var _a;
      const files = Array.from(((_a = e.clipboardData) == null ? void 0 : _a.files) || []);
      if (files.length) {
        e.preventDefault();
        chooseLocal(false, files);
      }
    });
    input.addEventListener("dragover", (e) => {
      var _a;
      if ((_a = e.dataTransfer) == null ? void 0 : _a.types.includes("Files")) e.preventDefault();
    });
    input.addEventListener("drop", (e) => {
      var _a;
      const files = Array.from(((_a = e.dataTransfer) == null ? void 0 : _a.files) || []);
      if (files.length) {
        e.preventDefault();
        e.stopPropagation();
        chooseLocal(false, files);
      }
    });
    clip.setAttribute("aria-haspopup", "menu");
    this.backToggle = button(foot, L("\u8865\u8BB0\u65E5\u671F", "Backdate", "\u88DC\u8A18\u65E5\u671F"), () => {
      writing.hidden = !writing.hidden;
      if (writing.hidden) {
        this.time.value = this.back.value = "";
        persist();
      } else this.back.focus();
      this.backToggle.setAttribute("aria-expanded", String(!writing.hidden));
    }, "calendar-days");
    this.backToggle.setAttribute("aria-expanded", String(!writing.hidden));
    button(writing, L("\u53D6\u6D88\u8865\u8BB0", "Cancel backdate", "\u53D6\u6D88\u88DC\u8A18"), () => this.backToggle.click(), "x");
    const tools = root.createDiv({ cls: "fn-tools fn-filters" });
    root.prepend(tools);
    button(tools, L("\u5199\u95EA\u5FF5", "Write", "\u5BEB\u9583\u5FF5"), () => this.focus(), "lightbulb");
    const searchBox = tools.createDiv({ cls: "fn-searchbox" });
    (0, import_obsidian5.setIcon)(searchBox.createSpan(), "search");
    this.search = searchBox.createEl("input", {
      type: "search",
      placeholder: L("\u641C\u7D22\u95EA\u5FF5\u6216\u6807\u7B7E", "Search history / #tag", "\u641C\u5C0B\u9583\u5FF5\u6216\u6A19\u7C64")
    });
    this.all = button(badges, L("\u5168\u90E8\u95EA\u5FF5", "All notes", "\u5168\u90E8\u9583\u5FF5"), () => {
      const menu = new import_obsidian5.Menu();
      for (const key of ["all", "today", "week", "month"]) {
        menu.addItem((item) => item.setTitle(this.rangeName(key)).setChecked(!this.filtering() && this.cfg.displayRange === key).onClick(() => {
          void this.range(key);
        }));
      }
      this.showMenu(menu, this.all);
    });
    this.all.setAttribute("aria-haspopup", "menu");
    this.all.addClass("fn-range");
    const top = badges.parentElement;
    const change = async (k, v) => {
      try {
        if (this.pref) await this.pref(k, v);
        else this.cfg[k] = v;
        this.sync();
        if (k === "ascending") {
          this.limit = 40;
          if (!this.pref) void this.refresh();
        }
      } catch (e) {
        new import_obsidian5.Notice(errorText(e));
      }
    };
    const sort = button(top, L("\u5207\u6362\u65F6\u95F4\u987A\u5E8F", "Reverse order", "\u5207\u63DB\u6642\u9593\u9806\u5E8F"), () => change("ascending", !this.ascending), "arrow-down-wide-narrow");
    const modes = top.createDiv({ cls: "fn-modes" });
    const mode = (compact, name, icon) => button(modes, name, () => change("compact", compact), icon);
    const cards = mode(false, L("\u5361\u7247", "Cards"), "layout-list"), list = mode(true, L("\u7D27\u51D1\u5217\u8868", "Compact list", "\u7DCA\u6E4A\u5217\u8868"), "list");
    this.sync = () => {
      var _a;
      this.ascending = !!this.cfg.ascending;
      this.compact = !!this.cfg.compact;
      (_a = root.parentElement) == null ? void 0 : _a.toggleClass("fn-compact", this.compact);
      cards.setAttribute("aria-pressed", String(!this.compact));
      list.setAttribute("aria-pressed", String(this.compact));
      sort.setAttribute("aria-pressed", String(this.ascending));
      (0, import_obsidian5.setIcon)(sort, this.ascending ? "arrow-up-narrow-wide" : "arrow-down-wide-narrow");
    };
    this.sync();
    button(top, L("\u5237\u65B0", "Refresh", "\u91CD\u65B0\u6574\u7406"), () => {
      this.journal.clear();
      void this.refresh();
    }, "refresh-cw");
    this.search.setAttribute("aria-label", this.search.placeholder);
    this.undo = button(
      foot,
      L("\u64A4\u9500\u4E0A\u6B21\u66F4\u6539", "Undo last change", "\u5FA9\u539F\u4E0A\u6B21\u8B8A\u66F4"),
      () => this.run(() => this.journal.undo()),
      "undo-2"
    );
    this.extra = root.createDiv({ cls: "fn-explore" });
    this.extra.hidden = true;
    const toggle = button(tools, L("\u7B5B\u9009\u4E0E\u56DE\u987E", "Filters and review", "\u7BE9\u9078\u8207\u56DE\u9867"), () => {
      this.extra.hidden = !this.extra.hidden;
      toggle.setAttribute("aria-expanded", String(!this.extra.hidden));
    }, "sliders-horizontal");
    toggle.setAttribute("aria-expanded", "false");
    const row = this.extra.createDiv({ cls: "fn-tools" });
    const looking = row.createEl("label", { cls: "fn-date-field" });
    looking.createSpan({ text: L("\u67E5\u770B", "View", "\u67E5\u770B") });
    this.date = looking.createEl("input", {
      type: "date",
      attr: { "aria-label": L("\u7B5B\u9009\u65E5\u671F", "Filter date", "\u7BE9\u9078\u65E5\u671F") }
    });
    const tagField = row.createEl("label", { cls: "fn-date-field" });
    tagField.createSpan({ text: L("\u6807\u7B7E", "Tags", "\u6A19\u7C64") });
    this.tags = tagField.createEl("select", { attr: { "aria-label": L("\u6807\u7B7E", "Tags", "\u6A19\u7C64") } });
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
    this.label = root.createDiv({ cls: "fn-result" });
    this.status = foot.parentElement.createDiv({ cls: "fn-result", attr: { role: "status" } });
    const showDestination = () => {
      try {
        this.journal.destination(this.capture());
        this.status.setText("");
      } catch (e) {
        this.status.setText(errorText(e));
      }
    };
    this.back.addEventListener("input", showDestination);
    this.time.addEventListener("input", showDestination);
    if (draft) this.status.setText(L("\u5DF2\u6062\u590D\u8349\u7A3F", "Draft restored", "\u5DF2\u6062\u5FA9\u8349\u7A3F"));
  }
  rangeName(key) {
    return { all: L("\u5168\u90E8\u95EA\u5FF5", "All notes", "\u5168\u90E8\u9583\u5FF5"), today: L("\u4ECA\u65E5\u95EA\u5FF5", "Today", "\u4ECA\u65E5\u9583\u5FF5"), week: L("\u672C\u5468\u95EA\u5FF5", "This week", "\u672C\u9031\u9583\u5FF5"), month: L("\u672C\u6708\u95EA\u5FF5", "This month", "\u672C\u6708\u9583\u5FF5") }[key];
  }
  showMenu(menu, button2) {
    const r = button2.getBoundingClientRect();
    menu.showAtPosition({ x: r.left, y: r.bottom });
  }
  async showAll() {
    await this.refresh();
  }
  capture() {
    const now = /* @__PURE__ */ new Date();
    if (this.back.validity.badInput) throw Error(L("\u65E5\u671F\u65E0\u6548", "Invalid date", "\u65E5\u671F\u7121\u6548"));
    if (this.back.value) {
      const d = /* @__PURE__ */ new Date(this.back.value + "T12:00:00");
      now.setFullYear(d.getFullYear(), d.getMonth(), d.getDate());
    }
    if (this.time.validity.badInput) throw Error(L("\u65F6\u95F4\u65E0\u6548", "Invalid time", "\u6642\u9593\u7121\u6548"));
    if (this.time.value) {
      const [h, m] = this.time.value.split(":").map(Number);
      now.setHours(h, m, 0, 0);
      if (now.getHours() !== h || now.getMinutes() !== m) throw Error(L("\u5F53\u5730\u4E0D\u5B58\u5728\u8BE5\u65F6\u95F4", "Invalid local time", "\u7576\u5730\u4E0D\u5B58\u5728\u8A72\u6642\u9593"));
    }
    if (this.back.value && day(now) !== this.back.value) throw Error(L("\u65E5\u671F\u65E0\u6548", "Invalid date", "\u65E5\u671F\u7121\u6548"));
    return now;
  }
  saved(d) {
    this.slot.write(null);
    this.time.value = this.source = "";
    this.back.value = "";
    this.back.parentElement.hidden = true;
    this.backToggle.setAttribute("aria-expanded", "false");
    this.status.setText("");
    this.reset();
  }
  filter(entries, base) {
    this.sync();
    this.last = entries;
    this.undo.disabled = !this.journal.canUndo;
    this.undo.hidden = this.undo.disabled;
    this.all.setText(this.filtering() ? L("\u7B5B\u9009\u7ED3\u679C", "Results", "\u7BE9\u9078\u7D50\u679C") : this.rangeName(this.cfg.displayRange));
    (0, import_obsidian5.setIcon)(this.all.createSpan(), "chevron-down");
    if (this.renderer) this.view.removeChild(this.renderer);
    this.renderer = this.view.addChild(new import_obsidian5.Component());
    const tag = this.tags.value, available = /* @__PURE__ */ new Set();
    const tags = (e) => {
      var _a;
      return ((_a = e.content.match(/(?:^|\s)#[\p{L}\p{N}_/-]+/gu)) == null ? void 0 : _a.map((s) => s.trim())) || [];
    };
    for (const e of entries) {
      for (const t of tags(e)) available.add(t);
    }
    this.tags.empty();
    this.tags.createEl("option", { text: L("\u6240\u6709\u6807\u7B7E", "Any tag", "\u6240\u6709\u6A19\u7C64"), value: "" });
    for (const t of [...available].sort()) this.tags.createEl("option", { text: t, value: t });
    this.tags.value = available.has(tag) ? tag : "";
    const today = day(/* @__PURE__ */ new Date());
    const q = this.search.value.trim().toLowerCase().split(/\s+/).filter(Boolean), r = this.review;
    const out = (this.filtering() ? entries : base).filter(
      (e) => (!q.length || q.every((word) => (e.date + " " + e.time + " " + e.content).toLowerCase().includes(word))) && (!this.date.value || e.date === this.date.value) && (!this.tags.value || tags(e).includes(this.tags.value)) && (!this.anniversary || e.date < today && e.date.slice(5) === today.slice(5)) && (!r || e.filePath === r.filePath && e.line === r.line && e.content === r.content)
    );
    this.label.setText(
      [
        this.filtering() ? L("\u4E34\u65F6\u7B5B\u9009 \xB7 \u5168\u90E8\u8BB0\u5F55", "Filtering all entries", "\u66AB\u6642\u7BE9\u9078 \xB7 \u5168\u90E8\u8A18\u9304") : "",
        this.anniversary ? L("\u5F80\u5E74\u4ECA\u65E5", "On this day") : r ? L("\u968F\u673A\u56DE\u987E", "Random", "\u96A8\u6A5F\u56DE\u9867") : "",
        this.filtering() ? String(out.length) : "",
        this.date.value,
        this.tags.value
      ].filter(Boolean).join(" \xB7 ")
    );
    if (this.filtering()) button(this.label, L("\u6E05\u9664", "Clear", "\u6E05\u9664"), () => {
      this.reset();
      void this.refresh();
    });
    this.more = out.length > this.limit;
    return this.ascending ? out.reverse() : out;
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
  render(col, e, locate) {
    const head = col.createDiv({ cls: "fn-entry-head" });
    head.createSpan({ cls: "fn-item-time", text: e.time });
    const more = button(head, L("\u66F4\u591A\u64CD\u4F5C", "More actions"), () => {
      if (this.finishFirst()) return;
      const menu = new import_obsidian5.Menu();
      menu.addItem((x) => x.setTitle(L("\u7F16\u8F91", "Edit", "\u7DE8\u8F2F")).setIcon("pencil").onClick(() => this.editHere(col, body, more, e)));
      menu.addItem((x) => x.setTitle(L("\u5B9A\u4F4D\u539F\u6587", "Show in file")).setIcon("external-link").onClick(() => {
        void locate();
      }));
      menu.addSeparator();
      menu.addItem((x) => x.setTitle(L("\u5220\u9664", "Delete", "\u522A\u9664")).setIcon("trash-2").onClick(() => this.confirmDelete(e)));
      this.showMenu(menu, more);
    }, "ellipsis");
    more.setAttribute("aria-haspopup", "menu");
    const body = col.createDiv({ cls: "fn-item-content markdown-rendered" });
    void import_obsidian5.MarkdownRenderer.render(this.view.app, e.content, body, e.filePath, this.renderer).catch(
      () => body.setText(e.content)
    );
  }
  editHere(col, body, more, e) {
    var _a;
    if (!col.isConnected || this.finishFirst()) return;
    const app = this.view.app;
    if (!pendingEdits.has(app)) pendingEdits.set(app, /* @__PURE__ */ new Map());
    const drafts = pendingEdits.get(app);
    const key = JSON.stringify([e.filePath, e.date, e.time, e.line, e.content]);
    const box = col.createDiv({ cls: "fn-inline-editor" });
    const input = this.editor = box.createEl("textarea", { cls: "fn-inline-input", attr: { rows: "2", "aria-label": L("\u7F16\u8F91\u95EA\u5FF5", "Edit entry", "\u7DE8\u8F2F\u9583\u5FF5") } });
    input.value = (_a = drafts.get(key)) != null ? _a : e.content;
    this.stash = () => {
      if (input.value !== e.content) drafts.set(key, input.value);
      else drafts.delete(key);
    };
    const error = box.createDiv({ cls: "fn-inline-error", attr: { role: "status" } });
    const actions = box.createDiv({ cls: "fn-inline-actions" });
    const top = col.closest(".fn-homepage");
    const bar = top == null ? void 0 : top.querySelector(".fn-sticky-top");
    if (bar) bar.inert = true;
    col.addClass("fn-editing");
    body.hidden = true;
    more.hidden = true;
    let busy = false, until = 0;
    const close = () => {
      drafts.delete(key);
      this.stash = void 0;
      this.editor = void 0;
      if (bar) bar.inert = false;
      box.remove();
      body.hidden = more.hidden = false;
      col.removeClass("fn-editing");
      if (col.isConnected) void this.refresh();
    };
    const cancel = button(actions, L("\u53D6\u6D88", "Cancel"), () => {
      if (busy) return;
      if (input.value !== e.content && Date.now() > until) {
        until = Date.now() + 4e3;
        error.setText(L("\u518D\u6309\u4E00\u6B21\u53D6\u6D88\uFF0C\u653E\u5F03\u672C\u6B21\u4FEE\u6539", "Cancel again to discard your changes", "\u518D\u6B21\u53D6\u6D88\u4EE5\u653E\u68C4\u4FEE\u6539"));
        return;
      }
      close();
    });
    const save = button(actions, L("\u4FDD\u5B58", "Save", "\u5132\u5B58"), async () => {
      if (busy || !col.isConnected) return;
      if (input.value === e.content) {
        close();
        return;
      }
      if (!input.value.trim()) {
        error.setText(L("\u6B63\u6587\u4E0D\u80FD\u4E3A\u7A7A", "Enter some text", "\u6B63\u6587\u4E0D\u80FD\u70BA\u7A7A"));
        input.focus();
        return;
      }
      busy = input.readOnly = save.disabled = cancel.disabled = true;
      try {
        await this.journal.edit(e, input.value);
      } catch (err) {
        busy = input.readOnly = save.disabled = cancel.disabled = false;
        error.setText(errorText(err));
        input.focus();
        return;
      }
      this.review = null;
      body.setText(input.value);
      close();
    });
    save.addClass("mod-cta");
    const resize = () => {
      var _a2, _b, _c;
      if ((_c = (_b = (_a2 = input.ownerDocument.defaultView) == null ? void 0 : _a2.CSS) == null ? void 0 : _b.supports) == null ? void 0 : _c.call(_b, "field-sizing", "content")) return;
      input.style.height = "auto";
      input.style.height = input.scrollHeight + 1 + "px";
    };
    input.oninput = () => {
      until = 0;
      error.setText("");
      resize();
    };
    input.onkeydown = (ev) => {
      if (ev.isComposing || ev.repeat) return;
      if (ev.key === "Escape" || (ev.ctrlKey || ev.metaKey) && ev.key === "Enter") {
        ev.preventDefault();
        ev.stopPropagation();
        (ev.key === "Escape" ? cancel : save).click();
      }
    };
    resize();
    input.focus({ preventScroll: true });
    input.setSelectionRange(input.value.length, input.value.length);
    box.scrollIntoView({ block: "nearest" });
  }
  confirmDelete(e) {
    const dialog = new class extends import_obsidian5.Modal {
      constructor() {
        super(...arguments);
        this.busy = false;
      }
      close() {
        if (!this.busy) super.close();
      }
    }(this.view.app);
    dialog.open();
    dialog.titleEl.setText(L("\u786E\u8BA4\u5220\u9664\uFF1F", "Delete entry?", "\u78BA\u8A8D\u522A\u9664\uFF1F") + " \xB7 " + e.date + " " + e.time);
    const el = dialog.contentEl;
    el.createEl("small", { text: e.filePath });
    el.createEl("pre", { cls: "fn-preview", text: e.content });
    const footer = el.createDiv({ cls: "fn-tools" });
    button(footer, L("\u53D6\u6D88", "Cancel"), () => dialog.close());
    const submit = button(footer, L("\u5220\u9664", "Delete", "\u522A\u9664"), async () => {
      if (dialog.busy) return;
      dialog.busy = submit.disabled = true;
      try {
        await this.journal.edit(e, null);
      } catch (err) {
        new import_obsidian5.Notice(errorText(err));
        return;
      } finally {
        dialog.busy = submit.disabled = false;
      }
      dialog.close();
      this.review = null;
      void this.refresh();
    });
    submit.addClass("mod-warning");
  }
};

// src/annual-dialog.ts
var import_obsidian6 = require("obsidian");
function chooseArchive(app, paths) {
  return new Promise((resolve) => {
    const dialog = new import_obsidian6.Modal(app);
    dialog.titleEl.setText(L("\u9009\u62E9\u672C\u6B21\u8865\u8BB0\u6587\u4EF6", "Choose a file for this entry", "\u9078\u64C7\u672C\u6B21\u88DC\u8A18\u6A94\u6848"));
    dialog.contentEl.addClass("fn-config");
    dialog.onClose = () => resolve(null);
    for (const path of paths) {
      new import_obsidian6.Setting(dialog.contentEl).setName(path).addButton((b) => b.setButtonText(L("\u9009\u62E9", "Choose", "\u9078\u64C7")).onClick(() => {
        resolve(path);
        dialog.close();
      }));
    }
    new import_obsidian6.Setting(dialog.contentEl).addButton((b) => b.setButtonText(L("\u53D6\u6D88", "Cancel")).onClick(() => dialog.close()));
    dialog.open();
  });
}
var ArchiveDialog = class extends import_obsidian6.Modal {
  constructor(plugin) {
    super(plugin.app);
    this.plugin = plugin;
    this.generation = 0;
    this.running = false;
  }
  close() {
    if (!this.running) super.close();
  }
  onClose() {
    this.generation++;
    this.contentEl.empty();
  }
  onOpen() {
    const root = this.contentEl, journal = this.plugin.noteManager;
    root.addClass("fn-config");
    this.titleEl.setText(L("\u5E74\u5EA6\u5F52\u6863", "Annual archive", "\u5E74\u5EA6\u6B78\u6A94"));
    let years;
    try {
      years = journal.archiveYears();
    } catch (e) {
      root.setText(errorText(e));
      return;
    }
    if (!years.length) {
      root.setText(L("\u6682\u65E0\u53EF\u5F52\u6863\u7684\u5E74\u5EA6\u8BB0\u5F55\u3002", "No years to archive yet.", "\u66AB\u7121\u53EF\u6B78\u6A94\u7684\u5E74\u5EA6\u8A18\u9304\u3002"));
      return;
    }
    let plan, armed = false;
    const yearRow = new import_obsidian6.Setting(root).setName(L("\u5F52\u6863\u5E74\u4EFD", "Year", "\u6B78\u6A94\u5E74\u4EFD"));
    const body = root.createDiv({ cls: "fn-annual", attr: { "aria-live": "polite" } });
    const actions = new import_obsidian6.Setting(root);
    actions.settingEl.addClass("fn-settings-actions");
    const start = L("\u5F00\u59CB\u5F52\u6863", "Archive", "\u958B\u59CB\u6B78\u6A94");
    actions.addButton((b) => b.setButtonText(L("\u53D6\u6D88", "Cancel")).onClick(() => this.close()));
    let submit;
    actions.addButton((b) => {
      submit = b;
      b.setCta().setDisabled(true).setButtonText(start).onClick(async () => {
        if (!plan || this.running) return;
        if (!armed) {
          armed = true;
          body.createEl("strong", { text: L("\u8BF7\u786E\u8BA4\u540C\u6B65\u5DF2\u5B8C\u6210\uFF0C\u5176\u4ED6\u8BBE\u5907\u5DF2\u505C\u6B62\u7F16\u8F91\u3002", "Finish syncing and close other editors first.", "\u8ACB\u78BA\u8A8D\u540C\u6B65\u5DF2\u5B8C\u6210\uFF0C\u5176\u4ED6\u88DD\u7F6E\u5DF2\u505C\u6B62\u7DE8\u8F2F\u3002") });
          b.setButtonText(L("\u786E\u8BA4\u5F52\u6863", "Confirm archive", "\u78BA\u8A8D\u6B78\u6A94"));
          return;
        }
        const current = plan;
        this.running = true;
        root.inert = true;
        b.setDisabled(true);
        b.setButtonText(L("\u5F52\u6863\u4E2D\u2026", "Archiving\u2026", "\u6B78\u6A94\u4E2D\u2026"));
        try {
          const backup2 = await journal.archiveYear(current);
          plan = void 0;
          yearRow.settingEl.remove();
          body.setText(L("\u5F52\u6863\u5B8C\u6210\uFF1A", "Archived: ", "\u6B78\u6A94\u5B8C\u6210\uFF1A") + current.path);
          body.createDiv({ cls: "pref-path", text: L("\u5907\u4EFD\uFF1A", "Backup: ", "\u5099\u4EFD\uFF1A") + backup2 });
          actions.settingEl.remove();
          new import_obsidian6.Setting(root).addButton((done) => done.setCta().setButtonText(L("\u5B8C\u6210", "Done")).onClick(() => this.close()));
        } catch (e) {
          body.setText(errorText(e));
          plan = void 0;
          b.setButtonText(start);
        } finally {
          root.inert = false;
          this.running = false;
          this.plugin.scheduleRefresh(0);
        }
      });
    });
    const preview = async (year) => {
      const id = ++this.generation;
      armed = false;
      plan = void 0;
      submit.setDisabled(true).setButtonText(start);
      body.setText(L("\u6B63\u5728\u6838\u5BF9\u2026", "Checking\u2026", "\u6B63\u5728\u6838\u5C0D\u2026"));
      try {
        const p = await journal.previewYear(year);
        if (id !== this.generation) return;
        body.empty();
        const sources = body.createEl("details");
        sources.createEl("summary", { text: L(`\u6765\u6E90\u6587\u4EF6\uFF08${p.sources.length}\uFF09`, `Source files (${p.sources.length})`, `\u4F86\u6E90\u6A94\u6848\uFF08${p.sources.length}\uFF09`) });
        const list = sources.createEl("ul");
        for (const src of p.sources) list.createEl("li", { text: src.path });
        body.createDiv({ text: L("\u76EE\u6807\u6587\u4EF6\uFF1A", "Target: ", "\u76EE\u6A19\u6A94\u6848\uFF1A") + p.path });
        body.createDiv({ cls: "pref-path", text: L("\u5907\u4EFD\u4F4D\u7F6E\uFF1A", "Backup: ", "\u5099\u4EFD\u4F4D\u7F6E\uFF1A") + p.folder + "/" });
        body.createEl("strong", { text: L("\u26A0\uFE0F \u6B64\u64CD\u4F5C\u975E\u5E38\u5371\u9669\uFF0C\u53EF\u80FD\u5BFC\u81F4\u4E0D\u53EF\u9006\u7684\u6570\u636E\u4E22\u5931\uFF01", "Warning: Moving files may cause irreversible data loss.", "\u8B66\u544A\uFF1A\u6B64\u64CD\u4F5C\u53EF\u80FD\u5C0E\u81F4\u7121\u6CD5\u5FA9\u539F\u7684\u8CC7\u6599\u907A\u5931\uFF01") });
        body.createEl("p", { text: L("\u6821\u9A8C\u5907\u4EFD\u540E\u79FB\u8D70\u539F\u4EF6\uFF0C\u65E7\u94FE\u63A5\u53EF\u80FD\u5931\u6548\u3002\u540C\u6B65\u671F\u95F4\u8BF7\u52FF\u5F52\u6863\u3002", "Originals move after backup verification. Old links may break. Wait for sync to finish.", "\u6838\u5C0D\u5099\u4EFD\u5F8C\u79FB\u8D70\u539F\u6A94\uFF0C\u820A\u9023\u7D50\u53EF\u80FD\u5931\u6548\u3002\u540C\u6B65\u671F\u9593\u8ACB\u52FF\u6B78\u6A94\u3002") });
        plan = p;
        submit.setDisabled(false);
      } catch (e) {
        if (id === this.generation) body.setText(errorText(e));
      }
    };
    yearRow.addDropdown((d) => {
      for (const y of years) d.addOption(String(y), String(y));
      d.setValue(String(years[0])).onChange((y) => void preview(Number(y)));
    });
    void preview(years[0]);
  }
};

// src/homepage-view.ts
var VIEW_TYPE_HOMEPAGE = "fleeting-notes-homepage";
var HomepageView = class extends import_obsidian7.ItemView {
  constructor(leaf, noteManager, settings, onSaveSettings, pref) {
    super(leaf);
    this.pref = pref;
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
    const badges = topbar.createDiv({ cls: "fn-badges", attr: { role: "group", "aria-label": tr("settings.range.name") } });
    if (!(this.noteManager instanceof Journal)) {
      this.todayBadge = this.createRangePill(badges, "today", tr("settings.range.today"));
      this.weekBadge = this.createRangePill(badges, "week", tr("settings.range.week"));
      this.monthBadge = this.createRangePill(badges, "month", tr("settings.range.month"));
    }
    const composer = root.createDiv({ cls: "fn-composer" });
    const textArea = composer.createEl("textarea", {
      cls: "fn-input",
      attr: { placeholder: tr("view.placeholder"), rows: "2" }
    });
    const composerFoot = composer.createDiv({ cls: "fn-composer-foot" });
    if (this.noteManager instanceof Journal) {
      this.timeline = new Timeline(this, this.noteManager, this.settings, () => this.refreshContent(), (r) => this.setDisplayRange(r), this.pref);
      this.timeline.mount(stickyTop, composerFoot, textArea, badges);
    }
    const submitBtn = composerFoot.createEl("button", { cls: "fn-submit-btn", attr: { type: "button" } });
    submitBtn.createSpan({ text: tr("view.submit") });
    const autoResize = () => {
      var _a, _b, _c, _d, _e;
      const win = (_a = textArea.ownerDocument) == null ? void 0 : _a.defaultView;
      if ((_c = (_b = win == null ? void 0 : win.CSS) == null ? void 0 : _b.supports) == null ? void 0 : _c.call(_b, "field-sizing", "content")) return;
      const top = textArea.scrollTop;
      textArea.style.removeProperty("height");
      const h = textArea.scrollHeight;
      const max = parseFloat(((_e = (_d = win == null ? void 0 : win.getComputedStyle) == null ? void 0 : _d.call(win, textArea)) == null ? void 0 : _e.maxHeight) || "") || 150;
      textArea.toggleClass("fn-input-scrollable", h > max);
      textArea.setCssProps({ height: Math.min(h + 1, max) + "px" });
      if (h > max) textArea.scrollTop = top;
    };
    this._autoResize = autoResize;
    submitBtn.addEventListener("click", () => {
      void this.handleSubmit(textArea);
    });
    textArea.addEventListener("input", autoResize);
    textArea.addEventListener("keydown", (e) => {
      if (!e.isComposing && !e.repeat && (e.ctrlKey || e.metaKey) && e.key === "Enter") {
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
    try {
      if (this.onSaveSettings) await this.onSaveSettings(range);
      this.settings.displayRange = range;
      (_a = this.timeline) == null ? void 0 : _a.reset();
    } catch (e) {
      new import_obsidian7.Notice(errorText(e, tr("notice.saveSettingsFailed")));
    }
    await this.refreshContent();
  }
  async refreshContent() {
    var _a, _b, _c, _d, _e, _f, _g;
    if ((_a = this.timeline) == null ? void 0 : _a.editing) return;
    if (this.rendering) {
      this.pendingRefresh = true;
      return;
    }
    this.rendering = true;
    try {
      const entries = await this.noteManager.getRecentEntries();
      if ((_b = this.timeline) == null ? void 0 : _b.editing) return;
      const now = /* @__PURE__ */ new Date();
      const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
      const weekStart = new Date(now);
      const daysFromMonday = now.getDay() === 0 ? 6 : now.getDay() - 1;
      weekStart.setDate(now.getDate() - daysFromMonday);
      const weekStartStr = `${weekStart.getFullYear()}-${String(weekStart.getMonth() + 1).padStart(2, "0")}-${String(weekStart.getDate()).padStart(2, "0")}`;
      const sunday = new Date(weekStart);
      sunday.setDate(sunday.getDate() + 6);
      const weekEndStr = this.noteManager instanceof Journal ? this.noteManager.getTodayStr(sunday) : todayStr;
      const monthStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
      const activeRange = ((_c = this.timeline) == null ? void 0 : _c.filtering()) ? "all" : this.settings.displayRange;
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
        (0, import_obsidian7.setIcon)(emptyIcon, "sparkles");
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
        for (const entry of (_e = (_d = this.timeline) == null ? void 0 : _d.page(filtered)) != null ? _e : filtered) {
          if (entry.date !== lastDate) {
            const day2 = this.listEl.createDiv({ cls: "fn-day" });
            const dayHead = day2.createDiv({ cls: "fn-day-head" });
            const chip = dayHead.createSpan({ cls: "fn-day-chip" });
            const yesterday = new Date(now);
            yesterday.setDate(yesterday.getDate() - 1);
            const yesterdayStr = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, "0")}-${String(yesterday.getDate()).padStart(2, "0")}`;
            const [y, m, d] = entry.date.split("-").map(Number);
            const weekday = tr(`weekday.${new Date(y, m - 1, d).getDay()}`);
            const label = entry.date === todayStr ? tr("view.today") : entry.date === yesterdayStr ? tr("view.yesterday") : L(`${y}\u5E74${m}\u6708${d}\u65E5`, entry.date);
            chip.createSpan({ text: label + " \xB7 " + weekday });
            dayHead.createDiv({ cls: "fn-day-line" });
            dayBody = day2.createDiv({ cls: "fn-day-list" });
            lastDate = entry.date;
          }
          if (!dayBody) continue;
          const item = dayBody.createDiv({ cls: animateFirst ? "fn-item fn-item-enter" : "fn-item" });
          animateFirst = false;
          if (this.timeline) {
            this.timeline.render(item, entry, () => this.navigateToEntry(entry.filePath, entry.line, entry));
            continue;
          }
          const contentCol = item.createDiv({ cls: "fn-item-content-col" });
          contentCol.createDiv({ cls: "fn-item-content", text: entry.content });
          const rightCol = item.createDiv({ cls: "fn-item-right-col" });
          rightCol.createSpan({ cls: "fn-item-time", text: entry.time });
          const goBtn = rightCol.createEl("button", { cls: "fn-goto-btn", attr: { type: "button" } });
          (0, import_obsidian7.setIcon)(goBtn, "external-link");
          goBtn.setAttribute("aria-label", tr("view.goto"));
          goBtn.setAttribute("title", tr("view.goto"));
          goBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            void this.navigateToEntry(entry.filePath, entry.line, entry);
          });
        }
        (_f = this.timeline) == null ? void 0 : _f.footer(this.listEl);
      }
    } catch (e) {
      if ((_g = this.timeline) == null ? void 0 : _g.editing) return;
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
    if (!(file instanceof import_obsidian7.TFile)) {
      new import_obsidian7.Notice(tr("notice.fileMissing"));
      return;
    }
    try {
      const resolved = await this.resolveEntryLine(file, line, entry);
      if (gen !== this._focusSeq) return;
      if (resolved < 0) {
        new import_obsidian7.Notice(tr("notice.locateFailed"));
      }
      const markdownLeaves = this.app.workspace.getLeavesOfType("markdown");
      let leaf = markdownLeaves.find((l) => {
        var _a;
        return l.view instanceof import_obsidian7.MarkdownView && ((_a = l.view.file) == null ? void 0 : _a.path) === filePath;
      });
      if (!leaf) {
        leaf = this.app.workspace.getLeaf(false);
        await leaf.openFile(file);
      }
      await this.app.workspace.revealLeaf(leaf);
      if (gen !== this._focusSeq || resolved < 0) return;
      const view = leaf.view;
      if (view instanceof import_obsidian7.MarkdownView) {
        await this.focusLineWhenReady(view, resolved, filePath, gen);
      }
    } catch (e) {
      console.error("FleetingNotes navigateToEntry failed:", e);
      new import_obsidian7.Notice(tr("notice.openCurrentFailed", { msg: errorText(e) }));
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
    var _a, _b;
    if (this.submitLocked || ((_a = this.timeline) == null ? void 0 : _a.importing)) return;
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
    if (this.timeline && this.noteManager instanceof Journal) {
      const tl = this.timeline;
      this.submitLocked = true;
      tl.lock(true);
      try {
        const date = tl.capture();
        tl.validateSource(date);
        await this.noteManager.appendEntry(text, date, (paths) => chooseArchive(this.app, paths));
        textArea.value = "";
        tl.saved(date);
        (_b = this._autoResize) == null ? void 0 : _b.call(this);
      } catch (e) {
        new import_obsidian7.Notice(errorText(e));
        return;
      } finally {
        this.submitLocked = false;
        tl.lock(false);
      }
      if (this.timeline === tl) await this.refreshContent();
      return;
    }
    this.submitLocked = true;
    textArea.value = "";
    if (this._autoResize) this._autoResize();
    let saved = false;
    try {
      await this.noteManager.appendEntry(text);
      saved = true;
    } catch (e) {
      textArea.value = textArea.value ? `${text}
${textArea.value}` : text;
      if (this._autoResize) this._autoResize();
      new import_obsidian7.Notice(tr("notice.saveFailed", { msg: errorText(e, tr("notice.retry")) }));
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
var import_obsidian8 = require("obsidian");
var FleetingSettingTab = class extends import_obsidian8.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  getSettingDefinitions() {
    const p = this.plugin;
    const preference = (key, name, off, on) => ({
      name,
      render: (row) => {
        row.addDropdown((d) => d.addOptions({ false: off, true: on }).setValue(String(!!p.settings[key])).onChange(async (value) => {
          d.setDisabled(true);
          try {
            await p.preference(key, value === "true");
          } catch (e) {
            d.setValue(String(!!p.settings[key]));
            new import_obsidian8.Notice(errorText(e));
          } finally {
            d.setDisabled(false);
          }
        }));
      }
    });
    return [
      { name: tr("settings.range.name"), render: (row) => {
        row.setDesc(L("\u4E0E\u4E3B\u9875\u8303\u56F4\u540C\u6B65\u3002\u641C\u7D22\u3001\u65E5\u671F\u548C\u6807\u7B7E\u7B5B\u9009\u4EC5\u4E34\u65F6\u67E5\u770B\u5168\u90E8\u8BB0\u5F55\u3002", "Synced with the home view. Search and filters temporarily use all entries.", "\u8207\u4E3B\u9801\u7BC4\u570D\u540C\u6B65\u3002\u641C\u5C0B\u3001\u65E5\u671F\u8207\u6A19\u7C64\u7BE9\u9078\u50C5\u66AB\u6642\u67E5\u770B\u5168\u90E8\u8A18\u9304\u3002"));
        row.addDropdown((d) => {
          d.addOptions({ all: L("\u5168\u90E8", "All"), today: tr("settings.range.today"), week: tr("settings.range.week"), month: tr("settings.range.month") }).setValue(p.settings.displayRange).onChange(async (v) => {
            d.setDisabled(true);
            try {
              await p.saveRange(v);
            } catch (e) {
              d.setValue(p.settings.displayRange);
              new import_obsidian8.Notice(errorText(e));
            } finally {
              d.setDisabled(false);
            }
          });
        });
      } },
      preference("quickRibbon", L("\u5FEB\u6377\u680F\u5165\u53E3", "Ribbon action", "\u5FEB\u6377\u6B04\u5165\u53E3"), L("\u6253\u5F00\u4E3B\u9875", "Home", "\u958B\u555F\u4E3B\u9801"), L("\u5FEB\u901F\u8BB0\u5F55", "Quick capture", "\u5FEB\u901F\u8A18\u9304")),
      preference("compact", L("\u4E3B\u9875\u5E03\u5C40", "Home layout", "\u4E3B\u9801\u4F48\u5C40"), L("\u5361\u7247", "Cards"), L("\u7D27\u51D1\u5217\u8868", "Compact list", "\u7DCA\u6E4A\u5217\u8868")),
      preference("ascending", L("\u65F6\u95F4\u987A\u5E8F", "Time order", "\u6642\u9593\u9806\u5E8F"), L("\u6700\u65B0\u5728\u524D", "Newest first"), L("\u6700\u65E9\u5728\u524D", "Oldest first")),
      { name: L("Journal \u5B58\u50A8\u4E0E\u683C\u5F0F", "Journal storage and format", "Journal \u5132\u5B58\u8207\u683C\u5F0F"), render: (row) => {
        row.settingEl.addClass("fn-destination");
        const refresh = () => {
          try {
            const path = target(p.settings, /* @__PURE__ */ new Date(), p.app.vault.configDir);
            const s = p.settings;
            const conflict = s.confirmedPattern !== pattern(s) && alternative(p.app.vault, s, /* @__PURE__ */ new Date());
            row.setDesc(conflict ? L("\u6682\u505C\u65B0\u5EFA\uFF0C\u8BF7\u8BC6\u522B\u5E76\u786E\u8BA4\u6587\u4EF6\u540D\uFF1A", "Creation paused. Check filenames: ", "\u66AB\u505C\u65B0\u589E\uFF0C\u8ACB\u8FA8\u8B58\u4E26\u78BA\u8A8D\u6A94\u540D\uFF1A") + path + " \u2194 " + conflict : "");
          } catch (e) {
            row.setDesc(errorText(e));
          }
        };
        refresh();
        row.addButton((btn) => btn.setButtonText(L("\u66F4\u6539", "Change", "\u8B8A\u66F4")).onClick(() => {
          const modal = new class extends import_obsidian8.Modal {
            close() {
              if (!this.contentEl.inert) super.close();
            }
            onClose() {
              this.contentEl.empty();
            }
          }(this.app);
          modal.titleEl.setText(L("Journal \u5B58\u50A8\u4E0E\u683C\u5F0F", "Journal storage and format", "Journal \u5132\u5B58\u8207\u683C\u5F0F"));
          modal.modalEl.addClass("fn-journal-modal");
          modal.contentEl.addClass("fn-config");
          modal.onOpen = () => this.storage(modal, refresh);
          modal.open();
        }));
      } },
      { name: L("\u5E74\u5EA6\u5F52\u6863", "Annual archive", "\u5E74\u5EA6\u6B78\u6A94"), render: (row) => {
        row.addButton((b) => b.setButtonText(L("\u7BA1\u7406", "Manage", "\u7BA1\u7406")).onClick(() => new ArchiveDialog(p).open()));
      } }
    ];
  }
  display() {
    this.containerEl.empty();
    for (const def of this.getSettingDefinitions()) def.render(new import_obsidian8.Setting(this.containerEl).setName(def.name));
  }
  storage(modal, refresh) {
    const root = modal.contentEl;
    const p = this.plugin, old = p.settings;
    const c = { ...old, template: old.template || defaults[old.filePeriod], heading: old.heading || "## YYYY-MM-DD" };
    const folder = new import_obsidian8.Setting(root).setName(tr("settings.folder.name")).setDesc(
      L(
        "\u7559\u7A7A\u4E3A\u6839\u76EE\u5F55\u3002\u66F4\u6539\u76EE\u5F55\u4E0D\u4F1A\u79FB\u52A8\u65E7\u6587\u4EF6\u3002",
        "Blank for root. Existing files stay in place.",
        "\u7559\u7A7A\u70BA\u6839\u76EE\u9304\u3002\u8B8A\u66F4\u76EE\u9304\u4E0D\u6703\u79FB\u52D5\u820A\u6A94\u6848\u3002"
      )
    );
    const list = root.createEl("datalist");
    list.id = "fn-folders-" + Date.now();
    const folders = /* @__PURE__ */ new Set();
    const inArchiveBackup = (path) => path.split("/").includes("Journal-backup");
    const archiveFiles = this.app.vault.getMarkdownFiles().filter((f) => !inArchiveBackup(f.path) && infer(f.name));
    const previewVault = { configDir: this.app.vault.configDir, getMarkdownFiles: () => archiveFiles, getAbstractFileByPath: (path) => this.app.vault.getAbstractFileByPath(path) };
    for (const f of archiveFiles) {
      const dir = f.path.slice(0, -f.name.length).replace(/\/$/, "");
      if (dir) folders.add(dir);
    }
    for (const f of this.app.vault.getAllLoadedFiles())
      if ("children" in f && f.path !== "/" && !inArchiveBackup(f.path)) folders.add(f.path);
    for (const path of folders) list.createEl("option", { value: path });
    let serial = 0;
    folder.addText((t) => {
      t.inputEl.setAttribute("aria-label", tr("settings.folder.name"));
      t.inputEl.setAttribute("list", list.id);
      t.setValue(c.storageFolder).onChange((v) => {
        serial++;
        results.empty();
        c.storageFolder = v.trim().replace(/\\/g, "/").replace(/\/+$/, "");
        preview();
      });
    });
    const templates = new Map(Object.entries(old.templates || {}).filter(([, v]) => typeof v === "string"));
    const results = root.createDiv({ cls: "fn-results", attr: { role: "status" } });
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
          const apply = (g) => {
            if (seq !== serial || root.inert || !root.isConnected) return;
            templates.set(c.filePeriod, c.template);
            for (const k of ["filePeriod", "template", "heading", "seconds", "layout"]) {
              c[k] = g[k];
              inputs[k].setValue(String(g[k]));
            }
            results.setText(L("\u5DF2\u586B\u5165\u8349\u7A3F\uFF0C\u4FDD\u5B58\u540E\u751F\u6548\u3002", "Draft filled. Save to apply.", "\u5DF2\u586B\u5165\u8349\u7A3F\uFF0C\u5132\u5B58\u5F8C\u751F\u6548\u3002"));
            preview();
          };
          if (groups.length === 1) return apply(groups[0]);
          for (const g of groups) {
            new import_obsidian8.Setting(results).setName(g.template + ".md").setDesc(
              `${g.heading} \xB7 ${g.seconds ? "HH:mm:ss" : "HH:mm"} \xB7 ${g.latest}`
            ).addButton(
              (x) => x.setButtonText(L("\u586B\u5165", "Use", "\u586B\u5165")).onClick(() => apply(g))
            );
          }
        } catch (e) {
          if (seq === serial && root.isConnected) new import_obsidian8.Notice(errorText(e));
        } finally {
          b.setDisabled(false);
        }
      })
    );
    const inputs = {};
    const edited = () => {
      serial++;
      results.empty();
      preview();
    };
    let parent = root;
    const select = (k, title, options) => new import_obsidian8.Setting(parent).setClass("fn-short").setName(title).addDropdown((el) => {
      var _a;
      el.selectEl.setAttribute("aria-label", title);
      inputs[k] = el;
      el.addOptions(options).setValue(String((_a = c[k]) != null ? _a : false)).onChange((v) => {
        var _a2;
        if (k === "filePeriod") templates.set(c.filePeriod, c.template);
        c[k] = k === "seconds" ? v === "true" : v;
        if (k === "filePeriod") {
          c.template = (_a2 = templates.get(v)) != null ? _a2 : defaults[v];
          inputs.template.setValue(c.template);
        }
        edited();
      });
    });
    select("filePeriod", L("\u5F52\u6863\u5468\u671F", "Period", "\u6B78\u6A94\u9031\u671F"), {
      day: L("\u6309\u65E5", "Daily"),
      week: L("\u6309\u5468 \xB7 ISO", "Weekly \xB7 ISO", "\u6309\u9031 \xB7 ISO"),
      month: L("\u6309\u6708", "Monthly"),
      year: L("\u6309\u5E74", "Yearly")
    });
    const text = (k, title, desc) => new import_obsidian8.Setting(parent).setName(title).setDesc(desc).addText((t) => {
      t.inputEl.setAttribute("aria-label", title);
      inputs[k] = t;
      t.setValue(c[k]).onChange((v) => {
        c[k] = v.trim();
        edited();
      });
    });
    text(
      "template",
      L("\u6587\u4EF6\u540D\u6A21\u677F", "File template", "\u6A94\u540D\u7BC4\u672C"),
      L(
        "\u4E0D\u542B .md\uFF0C\u53EF\u7528 / \u5206\u5C42\u3002",
        "Omit .md; use / for subfolders.",
        "\u4E0D\u542B .md\uFF0C\u53EF\u7528 / \u5206\u5C64\u3002"
      )
    );
    const advanced = root.createEl("details", { cls: "fn-advanced" });
    advanced.createEl("summary", { text: L("\u9AD8\u7EA7\u8BBE\u7F6E", "Advanced settings", "\u9032\u968E\u8A2D\u5B9A") });
    parent = advanced;
    text(
      "heading",
      L("\u65B0\u589E\u65E5\u671F\u6807\u9898", "New date heading", "\u65B0\u589E\u65E5\u671F\u6A19\u984C"),
      L("\u4EC5\u7528\u4E8E\u65B0\u589E\u65E5\u671F\uFF0C\u5DF2\u6709\u6807\u9898\u4E0D\u53D8\u3002", "Only used for new dates. Existing headings stay intact.", "\u50C5\u7528\u65BC\u65B0\u589E\u65E5\u671F\uFF0C\u5DF2\u6709\u6A19\u984C\u4E0D\u8B8A\u3002")
    );
    select("layout", L("\u6B63\u6587\u6392\u7248", "Layout", "\u6B63\u6587\u6392\u7248"), {
      spaces: L("\u6362\u884C \xB7 \u56DB\u7A7A\u683C", "Four spaces", "\u63DB\u884C \xB7 \u56DB\u7A7A\u683C"),
      tab: L("\u6362\u884C \xB7 Tab", "Tab", "\u63DB\u884C \xB7 Tab"),
      inline: L("\u65F6\u95F4\u540C\u884C", "Inline", "\u6642\u9593\u540C\u884C")
    });
    select("seconds", L("\u65F6\u95F4\u683C\u5F0F", "Time format", "\u6642\u9593\u683C\u5F0F"), { false: "HH:mm", true: "HH:mm:ss" });
    let approved = "";
    const box = root.createEl("div", { cls: "pref-path", attr: { "aria-live": "polite" } });
    const warning = root.createDiv({ cls: "fn-warning", attr: { role: "status" } });
    const action = new import_obsidian8.Setting(root);
    let saveButton;
    action.settingEl.addClass("fn-settings-actions");
    function preview(confirm = false) {
      if (!confirm) approved = "";
      saveButton.setButtonText(L("\u4FDD\u5B58", "Save", "\u5132\u5B58"));
      try {
        if (!c.template) throw Error(L("\u8BF7\u586B\u5199\u6587\u4EF6\u540D\u6A21\u677F", "Enter a file template", "\u8ACB\u586B\u5BEB\u6A94\u540D\u7BC4\u672C"));
        if (!c.heading) advanced.open = true;
        if (!c.heading) throw Error(L("\u8BF7\u586B\u5199\u65E5\u671F\u6807\u9898", "Enter a date heading", "\u8ACB\u586B\u5BEB\u65E5\u671F\u6A19\u984C"));
        const now = /* @__PURE__ */ new Date(), path = target(c, now, p.app.vault.configDir);
        const other = alternative(confirm ? p.app.vault : previewVault, c, now);
        const id = JSON.stringify([path, other]);
        if (approved !== id) approved = "";
        warning.setText(other ? L("\u53D1\u73B0\u5176\u4ED6\u547D\u540D\uFF1A", "Other naming found: ", "\u767C\u73FE\u5176\u4ED6\u547D\u540D\uFF1A") + other + L("\u3002\u5EFA\u8BAE\u8BC6\u522B\u540E\u586B\u5165\u3002", ". Use Detect to match it.", "\u3002\u5EFA\u8B70\u8FA8\u8B58\u5F8C\u586B\u5165\u3002") : "");
        append("", path, c, now, "test");
        box.setText(L("\u4ECA\u65E5\u5199\u5165\uFF1A", "Today\u2019s file: ", "\u4ECA\u65E5\u5BEB\u5165\uFF1A") + path);
        box.removeClass("is-invalid");
        saveButton.setDisabled(false);
        if (confirm && other && approved !== id) {
          approved = id;
          saveButton.setButtonText(L("\u786E\u8BA4\u53E6\u5EFA", "Confirm new file", "\u78BA\u8A8D\u53E6\u5EFA"));
          warning.scrollIntoView({ block: "nearest" });
          new import_obsidian8.Notice(L("\u5982\u9700\u53E6\u5EFA\u6587\u4EF6\uFF0C\u8BF7\u70B9\u300C\u786E\u8BA4\u53E6\u5EFA\u300D\uFF1A", "Choose Confirm new file to use: ", "\u5982\u9700\u53E6\u5EFA\u6A94\u6848\uFF0C\u8ACB\u9EDE\u300C\u78BA\u8A8D\u53E6\u5EFA\u300D\uFF1A") + path);
          return false;
        }
        return true;
      } catch (e) {
        approved = "";
        warning.empty();
        box.addClass("is-invalid");
        box.setText(errorText(e));
        saveButton.setDisabled(true);
        return false;
      }
    }
    action.addButton((b) => b.setButtonText(L("\u53D6\u6D88", "Cancel", "\u53D6\u6D88")).onClick(() => modal.close()));
    action.addButton(
      (btn) => (saveButton = btn).setCta().setButtonText(L("\u4FDD\u5B58", "Save", "\u5132\u5B58")).onClick(async () => {
        if (root.inert || !preview(true)) return;
        root.inert = true;
        serial++;
        btn.setDisabled(true);
        try {
          const history = c.storageFolder === old.storageFolder ? [.../* @__PURE__ */ new Set([...old.history || [], old.template || defaults[old.filePeriod]])] : [];
          templates.set(c.filePeriod, c.template);
          await p.commit({ ...c, history, templates: Object.fromEntries(templates), confirmedPattern: pattern(c), configured: true });
          new import_obsidian8.Notice(L("\u5DF2\u4FDD\u5B58", "Saved", "\u5DF2\u5132\u5B58"));
          root.inert = false;
          modal.close();
          refresh();
        } catch (e) {
          new import_obsidian8.Notice(errorText(e));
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
var FleetingNotesPlugin = class extends import_obsidian9.Plugin {
  constructor() {
    super(...arguments);
    this.settings = DEFAULT_SETTINGS;
    this.saves = Promise.resolve();
    this.invalidStorage = false;
  }
  async preference(key, value) {
    if (this.noteManager.busy) throw Error(tr("notice.saveSettingsFailed"));
    const job = this.saves.then(async () => {
      await this.saveData({ ...this.settings, [key]: value });
      this.settings[key] = value;
      this.scheduleRefresh(0);
    });
    this.saves = job.catch(() => {
    });
    return job;
  }
  async saveRange(displayRange) {
    if (this.noteManager.busy) throw Error(tr("notice.saveSettingsFailed"));
    const job = this.saves.then(async () => {
      var _a, _b, _c;
      await this.saveData({ ...this.settings, displayRange });
      this.settings.displayRange = displayRange;
      for (const leaf of ((_b = (_a = this.app.workspace) == null ? void 0 : _a.getLeavesOfType) == null ? void 0 : _b.call(_a, VIEW_TYPE_HOMEPAGE)) || []) {
        if (leaf.view instanceof HomepageView) (_c = leaf.view.timeline) == null ? void 0 : _c.reset();
      }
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
      config = { ...config, displayRange: this.settings.displayRange, compact: this.settings.compact, ascending: this.settings.ascending, quickRibbon: this.settings.quickRibbon };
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
    if (this.invalidStorage) new import_obsidian9.Notice(tr("notice.saveSettingsFailed"));
    this.registerView(
      VIEW_TYPE_HOMEPAGE,
      (leaf) => new HomepageView(leaf, this.noteManager, this.settings, (range) => this.saveRange(range), (k, v) => this.preference(k, v))
    );
    const quick = () => new QuickCapture(this.app, this.noteManager).open();
    this.addCommand({ id: "fleeting-notes-quick", name: L("\u5FEB\u901F\u8BB0\u5F55\u95EA\u5FF5", "Quick capture", "\u5FEB\u901F\u8A18\u9304\u9583\u5FF5"), callback: quick });
    this.addRibbonIcon("zap", tr("plugin.name"), () => {
      if (this.settings.quickRibbon) quick();
      else void this.activateHomepage();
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
        if (file instanceof import_obsidian9.TFile && this.noteManager.consumeSelfWrite(file.path)) return;
        if (this.isRelevantArchiveFile(file)) this.scheduleRefresh(300);
      })
    );
    this.registerEvent(
      this.app.vault.on("create", (file) => {
        if (file instanceof import_obsidian9.TFile && this.noteManager.consumeSelfWrite(file.path)) return;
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
    if (!(file instanceof import_obsidian9.TFile)) return false;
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
        new import_obsidian9.Notice(parts.includes("..") ? tr("notice.folderDotDot") : tr("notice.folderReserved", { dir }));
      }
      return "";
    }
    return String(raw).trim().replace(/\\/g, "/").split("/").filter((seg) => seg !== "" && seg !== ".").join("/");
  }
  async loadSettings() {
    const data = await this.loadData() || {};
    this.settings = Object.assign({}, DEFAULT_SETTINGS, data);
    if (typeof data.seconds !== "boolean") this.settings.seconds = false;
    for (const k of ["ascending", "compact", "quickRibbon"]) this.settings[k] = data[k] === true;
    if (!["inline", "spaces", "tab"].includes(data.layout)) this.settings.layout = "spaces";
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
      new import_obsidian9.Notice(tr("notice.saveSettingsFailed"));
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
      new import_obsidian9.Notice(tr("notice.openCurrentFailed", { msg: errorText(e) }));
    }
  }
};
