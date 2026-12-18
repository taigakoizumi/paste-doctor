var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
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

// src/main.js
var main_exports = {};
__export(main_exports, {
  default: () => PasteDoctorPlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian4 = require("obsidian");

// src/i18n.js
var SUPPORTED_LOCALES = ["en", "zh", "de", "ru", "ja"];
var MESSAGES = {
  en: {
    pluginName: "Paste Doctor",
    cmdOpenModal: "Open Paste Doctor (repair pasted text or note)",
    cmdPasteAndRepair: "Paste from clipboard and repair with preview",
    cmdQuickRepair: "Quick repair selection or note",
    cmdQuickPasteRepair: "Quick paste and repair from clipboard",
    cmdUndoLast: "Undo last repair",
    cmdTrySample: "Try interactive sample",
    ribbonTooltip: "Paste Doctor: Clean and repair pasted text",
    contextMenuRepairSelection: "Paste Doctor: Repair selected text...",
    contextMenuPasteRepair: "Paste Doctor: Paste & repair...",
    modalSubtitle: "Clean pasted text from PDFs, Word, web pages, and AI chats \u2014 offline & language-aware",
    sampleBannerTitle: "Interactive sample mode",
    sampleBannerDesc: "Test repairs safely in memory. No note in your vault will be modified.",
    sampleResetBtn: "Reset sample",
    btnTrySample: "Try sample",
    btnUndo: "Undo",
    btnUndoTooltip: "Undo the last Paste Doctor repair in this note",
    btnClose: "Close",
    btnCancel: "Cancel",
    btnCopyRepaired: "Copy repaired",
    btnPasteClipboard: "Paste from clipboard",
    btnApplyNote: "Apply repairs",
    btnInsertNote: "Insert into note",
    btnReplaceSelection: "Replace selection",
    btnApplySample: "Preview repaired sample",
    btnReloadNote: "Reload note",
    scopePaste: "Paste / Clipboard",
    scopeSelection: (lines) => `Selection (${lines} ${lines === 1 ? "line" : "lines"})`,
    scopeSection: (heading) => heading ? `Section: ${heading}` : "Current section",
    scopeWholeNote: "Whole note",
    langAuto: (detected) => `Auto (${String(detected || "en").toUpperCase()})`,
    langJa: "JA",
    langZh: "ZH",
    langEn: "EN",
    presetLabel: "Preset",
    presetAll: "All rules",
    presetPdf: "PDF",
    presetAi: "AI Chat",
    presetWord: "Word / Web",
    stepInput: "Source text",
    inputPlaceholder: "Paste copied text from a PDF, website, Word document, or AI chat here...",
    stepRules: "1. Repair rules & options",
    rulePdfLinebreaks: "PDF line breaks",
    rulePageNumbers: "Page numbers",
    ruleUnnaturalSpaces: "Unnatural spaces",
    ruleUnifyLists: "Unify lists",
    ruleWordFormatting: "Word / Web cleanup",
    ruleAiHeadings: "AI heading levels",
    ruleRepairTables: "Markdown tables",
    ruleCleanUrls: "Tracking URLs",
    ruleCustomRules: "Custom rules",
    optAiBaseHeading: "Top heading",
    headingKeep: "Keep level",
    headingH1: "H1 (#)",
    headingH2: "H2 (##)",
    headingH3: "H3 (###)",
    optBulletStyle: "Bullet",
    optPanguSpacing: "ZH CJK-Latin spacing",
    optPromoteBoldHeadings: "Bold lines \u2192 headings",
    optNormalizeQuotes: "Smart quotes",
    btnManageCustomRules: "Manage custom rules",
    customRulesTitle: "Saved custom repair rules",
    customRulesEmpty: "No custom rules saved yet. Add a plain-text or regex rule below.",
    customRuleNamePlaceholder: "Rule name (e.g. Remove header)",
    customRulePatternPlaceholder: "Find text or regex pattern",
    customRuleReplacePlaceholder: "Replacement (empty to remove, supports \\n, $1)",
    customRuleRegexLabel: "Regex",
    customRuleFlagsPlaceholder: "Flags (gm)",
    btnAddRule: "Add & save rule",
    btnDeleteRule: "Delete",
    customRuleInvalidError: "Pattern is required and regex syntax must be valid.",
    protectedSummary: (code, inlineCode, math) => {
      const parts = [];
      if (code > 0) parts.push(`${code} ${code === 1 ? "code block" : "code blocks"}`);
      if (inlineCode > 0) parts.push(`${inlineCode} inline code`);
      if (math > 0) parts.push(`${math} math`);
      return parts.length > 0 ? `Protected: ${parts.join(" \xB7 ")}` : "Code & math protection active";
    },
    stepPreview: "2. Repair preview & comparison",
    tabChanges: (selected, total) => `Selectable changes (${selected}/${total})`,
    tabCompare: "Before / After comparison",
    filterAll: "All",
    filterCandidates: "Candidates only",
    btnSelectAll: "Select all",
    btnDeselectAll: "Deselect all",
    badgeCandidate: "Candidate",
    colBefore: "Original",
    colAfter: "Repaired",
    linePrefix: (n) => `L${n}`,
    emptyInputTitle: "Paste text or choose a note scope",
    emptyInputDesc: "Paste raw text above, switch to Selection / Section / Whole note, or open the interactive sample.",
    noRepairsFound: "Text looks clean \u2014 no repairs needed with the currently enabled rules.",
    footerSummary: (selected, total) => selected > 0 ? `${selected} of ${total} ${total === 1 ? "repair" : "repairs"} selected` : "No repairs selected",
    conflictBanner: "This note was modified externally while Paste Doctor was open. Reload before applying.",
    noticeApplied: (count) => `Applied ${count} ${count === 1 ? "repair" : "repairs"}.`,
    noticeInserted: (count) => count > 0 ? `Inserted repaired text (${count} ${count === 1 ? "repair" : "repairs"} applied).` : "Inserted text into note.",
    noticeCopied: "Copied repaired text to clipboard.",
    noticeCopyFailed: "Could not access the clipboard in this environment.",
    noticeClipboardEmpty: "Clipboard is empty or unavailable. Paste directly into the input box.",
    noticeSampleApplied: (count) => `Sample repaired in memory (${count} ${count === 1 ? "repair" : "repairs"} applied; no vault file changed).`,
    noticeQuickNone: "No repairs needed for the current selection or note.",
    noticeNoChangesSelected: "Select at least one repair or switch to Paste mode to insert.",
    noticeConflict: "Aborted because the note changed externally. Reloaded latest content.",
    noticeUndoOk: "Reverted the last Paste Doctor repair.",
    noticeUndoEmpty: "No Paste Doctor undo history for this note.",
    noticeUndoConflict: "Could not undo because the note was modified after the repair.",
    noticeRuleAdded: (name) => `Saved custom rule: ${name}`,
    noticeRuleDeleted: "Deleted custom rule.",
    settingsGeneralHeading: "General",
    settingsLanguageName: "Interface language",
    settingsLanguageDesc: "Choose a display language or follow your app language automatically.",
    settingsLanguageAuto: "Auto (follow app language)",
    settingsTextLanguageName: "Default text language mode",
    settingsTextLanguageDesc: "Auto-detects Japanese, Chinese, and English characteristics, or pin a specific script.",
    settingsTextLanguageAuto: "Auto-detect (JA / ZH / EN)",
    settingsRulesHeading: "Default repair rules",
    settingsAiHeadingLevelName: "Default AI heading base level",
    settingsAiHeadingLevelDesc: "Shift copied AI headings so the top heading starts cleanly at this level.",
    settingsBulletStyleName: "Unified bullet marker",
    settingsBulletStyleDesc: "Markdown bullet symbol used when unifying copied lists.",
    settingsPanguSpacingName: "Chinese CJK-Latin spacing (Pangu)",
    settingsPanguSpacingDesc: "Add a clean single space between Chinese Hanzi and Latin letters/digits in ZH mode.",
    settingsPromoteBoldName: "Promote standalone bold lines to headings",
    settingsPromoteBoldDesc: "Suggest turning standalone **Bold** lines from AI chats into Markdown headings.",
    settingsNormalizeQuotesName: "Normalize smart curly quotes",
    settingsNormalizeQuotesDesc: "Convert Word/PDF curly quotes (\u201C \u201D \u2018 \u2019) to straight quotes.",
    settingsPasteHeading: "Editor paste behavior",
    settingsInterceptPasteName: "Auto-check pasted text in editor (optional)",
    settingsInterceptPasteDesc: "When enabled, pasting messy text automatically offers Paste Doctor preview or repairs it inline.",
    settingsInterceptModeName: "Auto-check paste action",
    settingsInterceptModeDesc: "Choose whether to open the selectable preview modal or apply enabled rules immediately.",
    interceptModePreview: "Open selective preview modal",
    interceptModeAuto: "Repair automatically with Undo",
    settingsCustomRulesHeading: "Saved custom repair rules",
    settingsCustomRulesDesc: "Define reusable plain-text or regular-expression replacements. Protected code blocks and math stay untouched."
  },
  ja: {
    pluginName: "Paste Doctor",
    cmdOpenModal: "Paste Doctor\u3092\u958B\u304F\uFF08\u30B3\u30D4\u30FC\u6587\u7AE0\u30FB\u30CE\u30FC\u30C8\u3092\u4FEE\u5FA9\uFF09",
    cmdPasteAndRepair: "\u30AF\u30EA\u30C3\u30D7\u30DC\u30FC\u30C9\u304B\u3089\u8CBC\u308A\u4ED8\u3051\u3066\u30D7\u30EC\u30D3\u30E5\u30FC\u4FEE\u5FA9",
    cmdQuickRepair: "\u9078\u629E\u7BC4\u56F2\u30FB\u30CE\u30FC\u30C8\u3092\u5373\u6642\u4FEE\u5FA9",
    cmdQuickPasteRepair: "\u30AF\u30EA\u30C3\u30D7\u30DC\u30FC\u30C9\u304B\u3089\u5373\u6642\u4FEE\u5FA9\u3057\u3066\u8CBC\u308A\u4ED8\u3051",
    cmdUndoLast: "\u76F4\u524D\u306E\u4FEE\u5FA9\u3092\u5143\u306B\u623B\u3059\uFF08Undo\uFF09",
    cmdTrySample: "\u4F53\u9A13\u30B5\u30F3\u30D7\u30EB\u3092\u8A66\u3059",
    ribbonTooltip: "Paste Doctor\uFF1APDF\u30FBWeb\u30FBWord\u30FBAI\u306E\u30B3\u30D4\u30FC\u6587\u7AE0\u3092\u4FEE\u5FA9",
    contextMenuRepairSelection: "Paste Doctor\uFF1A\u9078\u629E\u30C6\u30AD\u30B9\u30C8\u3092\u4FEE\u5FA9...",
    contextMenuPasteRepair: "Paste Doctor\uFF1A\u8CBC\u308A\u4ED8\u3051\u3066\u4FEE\u5FA9...",
    modalSubtitle: "PDF\u30FBWeb\u30FBWord\u30FBAI\u56DE\u7B54\u306E\u30B3\u30D4\u30FC\u6587\u7AE0\u3092\u5B8C\u5168\u30AA\u30D5\u30E9\u30A4\u30F3\uFF06\u65E5\u82F1\u4E2D\u5BFE\u5FDC\u3067\u6574\u5F62",
    sampleBannerTitle: "\u4F53\u9A13\u30B5\u30F3\u30D7\u30EB\u30E2\u30FC\u30C9",
    sampleBannerDesc: "\u30E1\u30E2\u30EA\u4E0A\u3067\u5B89\u5168\u306B\u8A66\u305B\u307E\u3059\u3002Vault\u5185\u306E\u30CE\u30FC\u30C8\u306F\u4E00\u5207\u5909\u66F4\u3055\u308C\u307E\u305B\u3093\u3002",
    sampleResetBtn: "\u30B5\u30F3\u30D7\u30EB\u3092\u521D\u671F\u5316",
    btnTrySample: "\u4F53\u9A13\u30B5\u30F3\u30D7\u30EB",
    btnUndo: "\u5143\u306B\u623B\u3059",
    btnUndoTooltip: "\u3053\u306E\u30CE\u30FC\u30C8\u3067\u306E\u76F4\u524D\u306E\u4FEE\u5FA9\u3092\u53D6\u308A\u6D88\u3057\u307E\u3059",
    btnClose: "\u9589\u3058\u308B",
    btnCancel: "\u30AD\u30E3\u30F3\u30BB\u30EB",
    btnCopyRepaired: "\u4FEE\u5FA9\u5F8C\u3092\u30B3\u30D4\u30FC",
    btnPasteClipboard: "\u30AF\u30EA\u30C3\u30D7\u30DC\u30FC\u30C9\u304B\u3089\u8AAD\u8FBC",
    btnApplyNote: "\u4FEE\u5FA9\u3092\u9069\u7528",
    btnInsertNote: "\u30CE\u30FC\u30C8\u306B\u633F\u5165",
    btnReplaceSelection: "\u9078\u629E\u7BC4\u56F2\u3092\u7F6E\u63DB",
    btnApplySample: "\u30B5\u30F3\u30D7\u30EB\u306B\u9069\u7528\u3057\u3066\u78BA\u8A8D",
    btnReloadNote: "\u30CE\u30FC\u30C8\u3092\u518D\u8AAD\u8FBC",
    scopePaste: "\u8CBC\u308A\u4ED8\u3051 / \u30AF\u30EA\u30C3\u30D7\u30DC\u30FC\u30C9",
    scopeSelection: (lines) => `\u9078\u629E\u7BC4\u56F2\uFF08${lines}\u884C\uFF09`,
    scopeSection: (heading) => heading ? `\u30BB\u30AF\u30B7\u30E7\u30F3\uFF1A${heading}` : "\u73FE\u5728\u306E\u30BB\u30AF\u30B7\u30E7\u30F3",
    scopeWholeNote: "\u30CE\u30FC\u30C8\u5168\u4F53",
    langAuto: (detected) => `\u81EA\u52D5\uFF08${String(detected || "ja").toUpperCase()}\uFF09`,
    langJa: "\u65E5\u672C\u8A9E",
    langZh: "\u4E2D\u56FD\u8A9E",
    langEn: "\u82F1\u8A9E",
    presetLabel: "\u30D7\u30EA\u30BB\u30C3\u30C8",
    presetAll: "\u3059\u3079\u3066",
    presetPdf: "PDF",
    presetAi: "AI\u56DE\u7B54",
    presetWord: "Word / Web",
    stepInput: "\u5143\u306E\u6587\u7AE0\uFF08\u8CBC\u308A\u4ED8\u3051\u5165\u529B\uFF09",
    inputPlaceholder: "PDF\u30FBWeb\u30B5\u30A4\u30C8\u30FBWord\u30FBChatGPT\u306A\u3069\u304B\u3089\u30B3\u30D4\u30FC\u3057\u305F\u6587\u7AE0\u3092\u3053\u3053\u306B\u8CBC\u308A\u4ED8\u3051\u3066\u304F\u3060\u3055\u3044...",
    stepRules: "1. \u4FEE\u5FA9\u30EB\u30FC\u30EB\u3068\u30AA\u30D7\u30B7\u30E7\u30F3",
    rulePdfLinebreaks: "PDF\u6539\u884C\u306E\u9664\u53BB",
    rulePageNumbers: "\u30DA\u30FC\u30B8\u756A\u53F7\u5019\u88DC",
    ruleUnnaturalSpaces: "\u4E0D\u81EA\u7136\u306A\u7A7A\u767D",
    ruleUnifyLists: "\u7B87\u6761\u66F8\u304D\u7D71\u4E00",
    ruleWordFormatting: "Word / Web\u66F8\u5F0F",
    ruleAiHeadings: "AI\u898B\u51FA\u3057\u968E\u5C64",
    ruleRepairTables: "Markdown\u8868\u4FEE\u5FA9",
    ruleCleanUrls: "URL\u8FFD\u8DE1\u9664\u53BB",
    ruleCustomRules: "\u72EC\u81EA\u30EB\u30FC\u30EB",
    optAiBaseHeading: "\u57FA\u6E96\u898B\u51FA\u3057",
    headingKeep: "\u968E\u5C64\u7DAD\u6301",
    headingH1: "H1 (#)",
    headingH2: "H2 (##)",
    headingH3: "H3 (###)",
    optBulletStyle: "\u7B87\u6761\u66F8\u304D\u8A18\u53F7",
    optPanguSpacing: "\u4E2D\u56FD\u8A9E\u306E\u6F22\u82F1\u30B9\u30DA\u30FC\u30B9",
    optPromoteBoldHeadings: "\u592A\u5B57\u884C\u2192\u898B\u51FA\u3057\u5019\u88DC",
    optNormalizeQuotes: "\u5F15\u7528\u7B26\u306E\u7D71\u4E00",
    btnManageCustomRules: "\u72EC\u81EA\u30EB\u30FC\u30EB\u3092\u7BA1\u7406",
    customRulesTitle: "\u4FDD\u5B58\u6E08\u307F\u306E\u72EC\u81EA\u4FEE\u5FA9\u30EB\u30FC\u30EB",
    customRulesEmpty: "\u4FDD\u5B58\u6E08\u307F\u306E\u72EC\u81EA\u30EB\u30FC\u30EB\u306F\u3042\u308A\u307E\u305B\u3093\u3002\u4E0B\u304B\u3089\u30C6\u30AD\u30B9\u30C8\u7F6E\u63DB\u3084\u6B63\u898F\u8868\u73FE\u30EB\u30FC\u30EB\u3092\u8FFD\u52A0\u3067\u304D\u307E\u3059\u3002",
    customRuleNamePlaceholder: "\u30EB\u30FC\u30EB\u540D\uFF08\u4F8B\uFF1A\u30D5\u30C3\u30BF\u30FC\u9664\u53BB\uFF09",
    customRulePatternPlaceholder: "\u691C\u7D22\u6587\u5B57\u5217 \u307E\u305F\u306F \u6B63\u898F\u8868\u73FE\u30D1\u30BF\u30FC\u30F3",
    customRuleReplacePlaceholder: "\u7F6E\u63DB\u5F8C\uFF08\u7A7A\u6B04\u3067\u524A\u9664\u3001\\n \u3084 $1 \u5BFE\u5FDC\uFF09",
    customRuleRegexLabel: "\u6B63\u898F\u8868\u73FE",
    customRuleFlagsPlaceholder: "\u30D5\u30E9\u30B0 (gm)",
    btnAddRule: "\u30EB\u30FC\u30EB\u3092\u8FFD\u52A0\u30FB\u4FDD\u5B58",
    btnDeleteRule: "\u524A\u9664",
    customRuleInvalidError: "\u30D1\u30BF\u30FC\u30F3\u3092\u5165\u529B\u3057\u3001\u6B63\u898F\u8868\u73FE\u304C\u6B63\u3057\u3044\u69CB\u6587\u304B\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    protectedSummary: (code, inlineCode, math) => {
      const parts = [];
      if (code > 0) parts.push(`\u30B3\u30FC\u30C9\u30D6\u30ED\u30C3\u30AF ${code}\u4EF6`);
      if (inlineCode > 0) parts.push(`\u30A4\u30F3\u30E9\u30A4\u30F3\u30B3\u30FC\u30C9 ${inlineCode}\u4EF6`);
      if (math > 0) parts.push(`\u6570\u5F0F ${math}\u4EF6`);
      return parts.length > 0 ? `\u4FDD\u8B77\u4E2D\uFF1A${parts.join("\u30FB")}` : "\u30B3\u30FC\u30C9\u30FB\u6570\u5F0F\u4FDD\u8B77 \u6709\u52B9";
    },
    stepPreview: "2. \u4FEE\u5FA9\u30D7\u30EC\u30D3\u30E5\u30FC\u3068\u6BD4\u8F03\u8868\u793A",
    tabChanges: (selected, total) => `\u4FEE\u5FA9\u7B87\u6240\u306E\u9078\u629E\uFF08${selected}/${total}\u4EF6\uFF09`,
    tabCompare: "\u4FEE\u5FA9\u524D\u5F8C\u306E\u6BD4\u8F03\u8868\u793A",
    filterAll: "\u3059\u3079\u3066",
    filterCandidates: "\u5019\u88DC\u306E\u307F",
    btnSelectAll: "\u3059\u3079\u3066\u9078\u629E",
    btnDeselectAll: "\u3059\u3079\u3066\u89E3\u9664",
    badgeCandidate: "\u5019\u88DC",
    colBefore: "\u4FEE\u5FA9\u524D",
    colAfter: "\u4FEE\u5FA9\u5F8C",
    linePrefix: (n) => `${n}\u884C\u76EE`,
    emptyInputTitle: "\u6587\u7AE0\u3092\u8CBC\u308A\u4ED8\u3051\u308B\u304B\u3001\u5BFE\u8C61\u7BC4\u56F2\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044",
    emptyInputDesc: "\u4E0A\u306E\u5165\u529B\u6B04\u306B\u6587\u7AE0\u3092\u8CBC\u308A\u4ED8\u3051\u308B\u304B\u3001\u9078\u629E\u7BC4\u56F2\u30FB\u30BB\u30AF\u30B7\u30E7\u30F3\u30FB\u30CE\u30FC\u30C8\u5168\u4F53\u3001\u307E\u305F\u306F\u4F53\u9A13\u30B5\u30F3\u30D7\u30EB\u3092\u958B\u3051\u307E\u3059\u3002",
    noRepairsFound: "\u6709\u52B9\u306A\u30EB\u30FC\u30EB\u3067\u4FEE\u5FA9\u304C\u5FC5\u8981\u306A\u7B87\u6240\u306F\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",
    footerSummary: (selected, total) => selected > 0 ? `${total}\u4EF6\u4E2D ${selected}\u4EF6\u306E\u4FEE\u5FA9\u3092\u9069\u7528\u4E88\u5B9A` : "\u9069\u7528\u3059\u308B\u4FEE\u5FA9\u304C\u9078\u629E\u3055\u308C\u3066\u3044\u307E\u305B\u3093",
    conflictBanner: "\u753B\u9762\u3092\u958B\u3044\u3066\u3044\u308B\u9593\u306B\u30CE\u30FC\u30C8\u304C\u5916\u90E8\u5909\u66F4\u3055\u308C\u307E\u3057\u305F\u3002\u9069\u7528\u524D\u306B\u518D\u8AAD\u8FBC\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    noticeApplied: (count) => `${count}\u4EF6\u306E\u4FEE\u5FA9\u3092\u9069\u7528\u3057\u307E\u3057\u305F\u3002`,
    noticeInserted: (count) => count > 0 ? `\u4FEE\u5FA9\u6E08\u307F\u30C6\u30AD\u30B9\u30C8\u3092\u633F\u5165\u3057\u307E\u3057\u305F\uFF08${count}\u4EF6\u4FEE\u5FA9\uFF09\u3002` : "\u30C6\u30AD\u30B9\u30C8\u3092\u30CE\u30FC\u30C8\u306B\u633F\u5165\u3057\u307E\u3057\u305F\u3002",
    noticeCopied: "\u4FEE\u5FA9\u6E08\u307F\u30C6\u30AD\u30B9\u30C8\u3092\u30AF\u30EA\u30C3\u30D7\u30DC\u30FC\u30C9\u306B\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F\u3002",
    noticeCopyFailed: "\u3053\u306E\u74B0\u5883\u3067\u306F\u30AF\u30EA\u30C3\u30D7\u30DC\u30FC\u30C9\u3078\u30A2\u30AF\u30BB\u30B9\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002",
    noticeClipboardEmpty: "\u30AF\u30EA\u30C3\u30D7\u30DC\u30FC\u30C9\u304C\u7A7A\u304B\u8AAD\u307F\u53D6\u308C\u307E\u305B\u3093\u3002\u5165\u529B\u6B04\u3078\u76F4\u63A5\u8CBC\u308A\u4ED8\u3051\u3066\u304F\u3060\u3055\u3044\u3002",
    noticeSampleApplied: (count) => `\u30B5\u30F3\u30D7\u30EB\u3092\u30E1\u30E2\u30EA\u4E0A\u3067\u4FEE\u5FA9\u3057\u307E\u3057\u305F\uFF08${count}\u4EF6\u9069\u7528\u30FBVault\u306E\u30D5\u30A1\u30A4\u30EB\u306F\u672A\u5909\u66F4\uFF09\u3002`,
    noticeQuickNone: "\u9078\u629E\u7BC4\u56F2\u307E\u305F\u306F\u30CE\u30FC\u30C8\u306B\u4FEE\u5FA9\u5BFE\u8C61\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",
    noticeNoChangesSelected: "\u9069\u7528\u3059\u308B\u4FEE\u5FA9\u7B87\u6240\u30921\u4EF6\u4EE5\u4E0A\u9078\u629E\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    noticeConflict: "\u30CE\u30FC\u30C8\u304C\u5916\u90E8\u5909\u66F4\u3055\u308C\u305F\u305F\u3081\u4E2D\u65AD\u3057\u3001\u6700\u65B0\u5185\u5BB9\u3092\u518D\u8AAD\u8FBC\u3057\u307E\u3057\u305F\u3002",
    noticeUndoOk: "\u76F4\u524D\u306E Paste Doctor \u4FEE\u5FA9\u3092\u5143\u306B\u623B\u3057\u307E\u3057\u305F\u3002",
    noticeUndoEmpty: "\u3053\u306E\u30CE\u30FC\u30C8\u306B\u306F\u5143\u306B\u623B\u305B\u308B\u4FEE\u5FA9\u5C65\u6B74\u304C\u3042\u308A\u307E\u305B\u3093\u3002",
    noticeUndoConflict: "\u4FEE\u5FA9\u5F8C\u306B\u30CE\u30FC\u30C8\u304C\u5909\u66F4\u3055\u308C\u305F\u305F\u3081\u5143\u306B\u623B\u305B\u307E\u305B\u3093\u3067\u3057\u305F\u3002",
    noticeRuleAdded: (name) => `\u72EC\u81EA\u30EB\u30FC\u30EB\u3092\u4FDD\u5B58\u3057\u307E\u3057\u305F\uFF1A${name}`,
    noticeRuleDeleted: "\u72EC\u81EA\u30EB\u30FC\u30EB\u3092\u524A\u9664\u3057\u307E\u3057\u305F\u3002",
    settingsGeneralHeading: "\u4E00\u822C",
    settingsLanguageName: "\u8868\u793A\u8A00\u8A9E",
    settingsLanguageDesc: "UI\u306E\u8868\u793A\u8A00\u8A9E\u3092\u9078\u3073\u307E\u3059\u3002\u81EA\u52D5\u3067\u306F\u30A2\u30D7\u30EA\u306E\u8868\u793A\u8A00\u8A9E\u306B\u8FFD\u5F93\u3057\u307E\u3059\u3002",
    settingsLanguageAuto: "\u81EA\u52D5\uFF08\u30A2\u30D7\u30EA\u8A00\u8A9E\u306B\u8FFD\u5F93\uFF09",
    settingsTextLanguageName: "\u6587\u7AE0\u8A00\u8A9E\u30E2\u30FC\u30C9\u306E\u521D\u671F\u8A2D\u5B9A",
    settingsTextLanguageDesc: "\u65E5\u672C\u8A9E\u30FB\u4E2D\u56FD\u8A9E\u30FB\u82F1\u8A9E\u306E\u6587\u7AE0\u7279\u6027\u3092\u81EA\u52D5\u5224\u5B9A\u3059\u308B\u304B\u3001\u56FA\u5B9A\u30E2\u30FC\u30C9\u3092\u6307\u5B9A\u3057\u307E\u3059\u3002",
    settingsTextLanguageAuto: "\u81EA\u52D5\u5224\u5B9A\uFF08\u65E5\u672C\u8A9E / \u4E2D\u56FD\u8A9E / \u82F1\u8A9E\uFF09",
    settingsRulesHeading: "\u4FEE\u5FA9\u30EB\u30FC\u30EB\u306E\u521D\u671F\u8A2D\u5B9A",
    settingsAiHeadingLevelName: "AI\u898B\u51FA\u3057\u306E\u57FA\u6E96\u968E\u5C64",
    settingsAiHeadingLevelDesc: "AI\u56DE\u7B54\u304B\u3089\u30B3\u30D4\u30FC\u3057\u305F\u898B\u51FA\u3057\u306E\u6700\u4E0A\u4F4D\u30EC\u30D9\u30EB\u3092\u63C3\u3048\u307E\u3059\u3002",
    settingsBulletStyleName: "\u7B87\u6761\u66F8\u304D\u306E\u7D71\u4E00\u8A18\u53F7",
    settingsBulletStyleDesc: "\u7B87\u6761\u66F8\u304D\u3092\u7D71\u4E00\u3059\u308B\u3068\u304D\u306B\u4F7F\u3046Markdown\u8A18\u53F7\u3092\u6307\u5B9A\u3057\u307E\u3059\u3002",
    settingsPanguSpacingName: "\u4E2D\u56FD\u8A9E\u30E2\u30FC\u30C9\u306E\u6F22\u82F1\u30B9\u30DA\u30FC\u30B9\u6574\u5F62",
    settingsPanguSpacingDesc: "\u4E2D\u56FD\u8A9E\u6587\u7AE0\u3067\u6F22\u5B57\u3068\u82F1\u6570\u5B57\u306E\u9593\u306B\u534A\u89D2\u30B9\u30DA\u30FC\u30B9\u3092\u88DC\u3044\u307E\u3059\u3002",
    settingsPromoteBoldName: "\u5358\u72EC\u306E\u592A\u5B57\u884C\u3092\u898B\u51FA\u3057\u5019\u88DC\u306B\u3059\u308B",
    settingsPromoteBoldDesc: "AI\u56DE\u7B54\u306E **\u592A\u5B57\u898B\u51FA\u3057** \u3092Markdown\u898B\u51FA\u3057\u5019\u88DC\u3068\u3057\u3066\u63D0\u6848\u3057\u307E\u3059\u3002",
    settingsNormalizeQuotesName: "\u30B9\u30DE\u30FC\u30C8\u5F15\u7528\u7B26\u3092\u534A\u89D2\u306B\u7D71\u4E00",
    settingsNormalizeQuotesDesc: "Word\u3084PDF\u7531\u6765\u306E\u30AB\u30FC\u30EA\u30FC\u5F15\u7528\u7B26\uFF08\u201C \u201D \u2018 \u2019\uFF09\u3092\u6A19\u6E96\u306E\u5F15\u7528\u7B26\u3078\u5909\u63DB\u3057\u307E\u3059\u3002",
    settingsPasteHeading: "\u30A8\u30C7\u30A3\u30BF\u8CBC\u308A\u4ED8\u3051\u6642\u306E\u52D5\u4F5C",
    settingsInterceptPasteName: "\u8CBC\u308A\u4ED8\u3051\u6642\u306E\u81EA\u52D5\u30C1\u30A7\u30C3\u30AF\u3092\u6709\u52B9\u5316\uFF08\u4EFB\u610F\uFF09",
    settingsInterceptPasteDesc: "\u6709\u52B9\u306B\u3059\u308B\u3068\u3001\u4FEE\u5FA9\u7B87\u6240\u3092\u542B\u3080\u6587\u7AE0\u3092\u8CBC\u308A\u4ED8\u3051\u305F\u969B\u306B\u30D7\u30EC\u30D3\u30E5\u30FC\u8868\u793A\u307E\u305F\u306F\u81EA\u52D5\u4FEE\u5FA9\u3092\u884C\u3044\u307E\u3059\u3002",
    settingsInterceptModeName: "\u81EA\u52D5\u30C1\u30A7\u30C3\u30AF\u6642\u306E\u52D5\u4F5C",
    settingsInterceptModeDesc: "\u4FEE\u5FA9\u7B87\u6240\u3092\u9078\u3079\u308B\u30D7\u30EC\u30D3\u30E5\u30FC\u3092\u958B\u304F\u304B\u3001\u305D\u306E\u307E\u307E\u81EA\u52D5\u4FEE\u5FA9\u3059\u308B\u304B\u9078\u3073\u307E\u3059\u3002",
    interceptModePreview: "\u4FEE\u5FA9\u30D7\u30EC\u30D3\u30E5\u30FC\u3092\u958B\u304F",
    interceptModeAuto: "\u81EA\u52D5\u3067\u4FEE\u5FA9\u3057\u3066\u8CBC\u308A\u4ED8\u3051\uFF08Undo\u5BFE\u5FDC\uFF09",
    settingsCustomRulesHeading: "\u4FDD\u5B58\u6E08\u307F\u306E\u72EC\u81EA\u4FEE\u5FA9\u30EB\u30FC\u30EB",
    settingsCustomRulesDesc: "\u3088\u304F\u4F7F\u3046\u6587\u5B57\u5217\u7F6E\u63DB\u3084\u6B63\u898F\u8868\u73FE\u30EB\u30FC\u30EB\u3092\u4FDD\u5B58\u3067\u304D\u307E\u3059\u3002\u30B3\u30FC\u30C9\u30D6\u30ED\u30C3\u30AF\u3084\u6570\u5F0F\u306F\u4FDD\u8B77\u3055\u308C\u307E\u3059\u3002"
  },
  zh: {
    pluginName: "Paste Doctor",
    cmdOpenModal: "\u6253\u5F00 Paste Doctor\uFF08\u4FEE\u590D\u7C98\u8D34\u6587\u672C\u6216\u7B14\u8BB0\uFF09",
    cmdPasteAndRepair: "\u4ECE\u526A\u8D34\u677F\u7C98\u8D34\u5E76\u9884\u89C8\u4FEE\u590D",
    cmdQuickRepair: "\u5FEB\u901F\u4FEE\u590D\u9009\u4E2D\u5185\u5BB9\u6216\u7B14\u8BB0",
    cmdQuickPasteRepair: "\u4ECE\u526A\u8D34\u677F\u5FEB\u901F\u4FEE\u590D\u5E76\u7C98\u8D34",
    cmdUndoLast: "\u64A4\u9500\u4E0A\u6B21\u4FEE\u590D",
    cmdTrySample: "\u4F53\u9A8C\u4EA4\u4E92\u793A\u4F8B",
    ribbonTooltip: "Paste Doctor\uFF1A\u6E05\u7406\u5E76\u4FEE\u590D\u7C98\u8D34\u6587\u672C",
    contextMenuRepairSelection: "Paste Doctor\uFF1A\u4FEE\u590D\u9009\u4E2D\u6587\u672C...",
    contextMenuPasteRepair: "Paste Doctor\uFF1A\u7C98\u8D34\u5E76\u4FEE\u590D...",
    modalSubtitle: "\u5B8C\u5168\u79BB\u7EBF\u6574\u7406\u6765\u81EA PDF\u3001\u7F51\u9875\u3001Word \u4E0E AI \u5BF9\u8BDD\u7684\u7C98\u8D34\u6587\u672C\uFF0C\u652F\u6301\u4E2D\u65E5\u82F1\u7279\u6027",
    sampleBannerTitle: "\u4EA4\u4E92\u793A\u4F8B\u6A21\u5F0F",
    sampleBannerDesc: "\u4EC5\u5728\u5185\u5B58\u4E2D\u5B89\u5168\u6F14\u7EC3\uFF0C\u4E0D\u4F1A\u4FEE\u6539\u4ED3\u5E93\u4E2D\u7684\u4EFB\u4F55\u7B14\u8BB0\u3002",
    sampleResetBtn: "\u91CD\u7F6E\u793A\u4F8B",
    btnTrySample: "\u4F53\u9A8C\u793A\u4F8B",
    btnUndo: "\u64A4\u9500",
    btnUndoTooltip: "\u64A4\u9500\u5F53\u524D\u7B14\u8BB0\u4E2D\u7684\u4E0A\u4E00\u6B21\u4FEE\u590D",
    btnClose: "\u5173\u95ED",
    btnCancel: "\u53D6\u6D88",
    btnCopyRepaired: "\u590D\u5236\u4FEE\u590D\u7ED3\u679C",
    btnPasteClipboard: "\u8BFB\u53D6\u526A\u8D34\u677F",
    btnApplyNote: "\u5E94\u7528\u4FEE\u590D",
    btnInsertNote: "\u63D2\u5165\u5230\u7B14\u8BB0",
    btnReplaceSelection: "\u66FF\u6362\u9009\u4E2D\u5185\u5BB9",
    btnApplySample: "\u9884\u89C8\u4FEE\u590D\u540E\u7684\u793A\u4F8B",
    btnReloadNote: "\u91CD\u65B0\u52A0\u8F7D\u7B14\u8BB0",
    scopePaste: "\u7C98\u8D34 / \u526A\u8D34\u677F",
    scopeSelection: (lines) => `\u9009\u4E2D\u8303\u56F4\uFF08${lines} \u884C\uFF09`,
    scopeSection: (heading) => heading ? `\u7AE0\u8282\uFF1A${heading}` : "\u5F53\u524D\u7AE0\u8282",
    scopeWholeNote: "\u6574\u7BC7\u7B14\u8BB0",
    langAuto: (detected) => `\u81EA\u52A8\uFF08${String(detected || "zh").toUpperCase()}\uFF09`,
    langJa: "\u65E5\u8BED",
    langZh: "\u4E2D\u6587",
    langEn: "\u82F1\u8BED",
    presetLabel: "\u9884\u8BBE",
    presetAll: "\u5168\u90E8\u89C4\u5219",
    presetPdf: "PDF",
    presetAi: "AI \u56DE\u590D",
    presetWord: "Word / \u7F51\u9875",
    stepInput: "\u539F\u59CB\u6587\u672C",
    inputPlaceholder: "\u8BF7\u5728\u6B64\u7C98\u8D34\u4ECE PDF\u3001\u7F51\u9875\u3001Word \u6587\u6863\u6216 AI \u5BF9\u8BDD\u590D\u5236\u7684\u6587\u672C...",
    stepRules: "1. \u4FEE\u590D\u89C4\u5219\u4E0E\u9009\u9879",
    rulePdfLinebreaks: "\u53BB\u9664 PDF \u65AD\u884C",
    rulePageNumbers: "\u9875\u7801\u5019\u9009\u6E05\u7406",
    ruleUnnaturalSpaces: "\u4FEE\u6B63\u5F02\u5E38\u7A7A\u683C",
    ruleUnifyLists: "\u7EDF\u4E00\u5217\u8868\u683C\u5F0F",
    ruleWordFormatting: "Word / \u7F51\u9875\u683C\u5F0F",
    ruleAiHeadings: "AI \u6807\u9898\u5C42\u7EA7",
    ruleRepairTables: "\u4FEE\u590D Markdown \u8868\u683C",
    ruleCleanUrls: "\u79FB\u9664\u94FE\u63A5\u8FFD\u8E2A\u53C2\u6570",
    ruleCustomRules: "\u81EA\u5B9A\u4E49\u89C4\u5219",
    optAiBaseHeading: "\u57FA\u51C6\u6807\u9898",
    headingKeep: "\u4FDD\u6301\u5C42\u7EA7",
    headingH1: "H1 (#)",
    headingH2: "H2 (##)",
    headingH3: "H3 (###)",
    optBulletStyle: "\u5217\u8868\u7B26\u53F7",
    optPanguSpacing: "\u4E2D\u82F1\u6587\u95F4\u7A7A\u683C\uFF08\u76D8\u53E4\uFF09",
    optPromoteBoldHeadings: "\u72EC\u7ACB\u52A0\u7C97\u884C\u2192\u6807\u9898",
    optNormalizeQuotes: "\u7EDF\u4E00\u5F2F\u5F15\u53F7",
    btnManageCustomRules: "\u7BA1\u7406\u81EA\u5B9A\u4E49\u89C4\u5219",
    customRulesTitle: "\u5DF2\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u4FEE\u590D\u89C4\u5219",
    customRulesEmpty: "\u5C1A\u672A\u4FDD\u5B58\u81EA\u5B9A\u4E49\u89C4\u5219\uFF0C\u53EF\u5728\u4E0B\u65B9\u6DFB\u52A0\u7EAF\u6587\u672C\u6216\u6B63\u5219\u66FF\u6362\u89C4\u5219\u3002",
    customRuleNamePlaceholder: "\u89C4\u5219\u540D\u79F0\uFF08\u5982\uFF1A\u79FB\u9664\u9875\u7709\uFF09",
    customRulePatternPlaceholder: "\u67E5\u627E\u6587\u672C\u6216\u6B63\u5219\u8868\u8FBE\u5F0F",
    customRuleReplacePlaceholder: "\u66FF\u6362\u4E3A\uFF08\u7559\u7A7A\u5219\u5220\u9664\uFF0C\u652F\u6301 \\n\u3001$1\uFF09",
    customRuleRegexLabel: "\u6B63\u5219",
    customRuleFlagsPlaceholder: "\u6807\u5FD7 (gm)",
    btnAddRule: "\u6DFB\u52A0\u5E76\u4FDD\u5B58\u89C4\u5219",
    btnDeleteRule: "\u5220\u9664",
    customRuleInvalidError: "\u8BF7\u586B\u5199\u6709\u6548\u7684\u67E5\u627E\u6A21\u5F0F\u6216\u6B63\u5219\u8868\u8FBE\u5F0F\u3002",
    protectedSummary: (code, inlineCode, math) => {
      const parts = [];
      if (code > 0) parts.push(`${code} \u4E2A\u4EE3\u7801\u5757`);
      if (inlineCode > 0) parts.push(`${inlineCode} \u5904\u884C\u5185\u4EE3\u7801`);
      if (math > 0) parts.push(`${math} \u5904\u516C\u5F0F`);
      return parts.length > 0 ? `\u5DF2\u4FDD\u62A4\uFF1A${parts.join(" \xB7 ")}` : "\u4EE3\u7801\u4E0E\u6570\u5B66\u516C\u5F0F\u4FDD\u62A4\u5DF2\u5F00\u542F";
    },
    stepPreview: "2. \u4FEE\u590D\u9884\u89C8\u4E0E\u524D\u540E\u5BF9\u6BD4",
    tabChanges: (selected, total) => `\u53EF\u9009\u4FEE\u590D\u9879\uFF08${selected}/${total}\uFF09`,
    tabCompare: "\u4FEE\u590D\u524D\u540E\u5BF9\u6BD4",
    filterAll: "\u5168\u90E8",
    filterCandidates: "\u4EC5\u5019\u9009\u9879",
    btnSelectAll: "\u5168\u9009",
    btnDeselectAll: "\u5168\u4E0D\u9009",
    badgeCandidate: "\u5019\u9009",
    colBefore: "\u4FEE\u590D\u524D",
    colAfter: "\u4FEE\u590D\u540E",
    linePrefix: (n) => `\u7B2C ${n} \u884C`,
    emptyInputTitle: "\u8BF7\u7C98\u8D34\u6587\u672C\u6216\u9009\u62E9\u7B14\u8BB0\u8303\u56F4",
    emptyInputDesc: "\u5728\u4E0A\u65B9\u8F93\u5165\u6846\u7C98\u8D34\u6587\u672C\uFF0C\u6216\u5207\u6362\u81F3\u9009\u4E2D\u8303\u56F4 / \u7AE0\u8282 / \u6574\u7BC7\u7B14\u8BB0\uFF0C\u4E5F\u53EF\u6253\u5F00\u4EA4\u4E92\u793A\u4F8B\u3002",
    noRepairsFound: "\u5F53\u524D\u542F\u7528\u7684\u89C4\u5219\u672A\u68C0\u6D4B\u5230\u9700\u8981\u4FEE\u590D\u7684\u5185\u5BB9\u3002",
    footerSummary: (selected, total) => selected > 0 ? `\u5C06\u5E94\u7528 ${total} \u9879\u4E2D\u7684 ${selected} \u9879\u4FEE\u590D` : "\u672A\u9009\u62E9\u4EFB\u4F55\u4FEE\u590D\u9879",
    conflictBanner: "\u6253\u5F00\u671F\u95F4\u8BE5\u7B14\u8BB0\u5DF2\u88AB\u5916\u90E8\u4FEE\u6539\uFF0C\u8BF7\u5148\u91CD\u65B0\u52A0\u8F7D\u518D\u5E94\u7528\u3002",
    noticeApplied: (count) => `\u5DF2\u5E94\u7528 ${count} \u9879\u4FEE\u590D\u3002`,
    noticeInserted: (count) => count > 0 ? `\u5DF2\u63D2\u5165\u4FEE\u590D\u540E\u7684\u6587\u672C\uFF08\u5E94\u7528 ${count} \u9879\u4FEE\u590D\uFF09\u3002` : "\u5DF2\u5C06\u6587\u672C\u63D2\u5165\u7B14\u8BB0\u3002",
    noticeCopied: "\u5DF2\u590D\u5236\u4FEE\u590D\u540E\u7684\u6587\u672C\u5230\u526A\u8D34\u677F\u3002",
    noticeCopyFailed: "\u5F53\u524D\u73AF\u5883\u65E0\u6CD5\u8BBF\u95EE\u526A\u8D34\u677F\u3002",
    noticeClipboardEmpty: "\u526A\u8D34\u677F\u4E3A\u7A7A\u6216\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u8BF7\u76F4\u63A5\u7C98\u8D34\u5230\u8F93\u5165\u6846\u4E2D\u3002",
    noticeSampleApplied: (count) => `\u5DF2\u5728\u5185\u5B58\u4E2D\u4FEE\u590D\u793A\u4F8B\uFF08\u5E94\u7528 ${count} \u9879\uFF0C\u672A\u6539\u52A8\u4EFB\u4F55\u6587\u4EF6\uFF09\u3002`,
    noticeQuickNone: "\u5F53\u524D\u8303\u56F4\u65E0\u9700\u4FEE\u590D\u3002",
    noticeNoChangesSelected: "\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u9879\u4FEE\u590D\u3002",
    noticeConflict: "\u68C0\u6D4B\u5230\u7B14\u8BB0\u5916\u90E8\u4FEE\u6539\uFF0C\u5DF2\u4E2D\u6B62\u5E76\u91CD\u65B0\u52A0\u8F7D\u6700\u65B0\u5185\u5BB9\u3002",
    noticeUndoOk: "\u5DF2\u64A4\u9500\u4E0A\u4E00\u6B21 Paste Doctor \u4FEE\u590D\u3002",
    noticeUndoEmpty: "\u5F53\u524D\u7B14\u8BB0\u6CA1\u6709\u53EF\u64A4\u9500\u7684\u4FEE\u590D\u8BB0\u5F55\u3002",
    noticeUndoConflict: "\u4FEE\u590D\u540E\u7B14\u8BB0\u5DF2\u88AB\u4FEE\u6539\uFF0C\u65E0\u6CD5\u81EA\u52A8\u64A4\u9500\u3002",
    noticeRuleAdded: (name) => `\u5DF2\u4FDD\u5B58\u81EA\u5B9A\u4E49\u89C4\u5219\uFF1A${name}`,
    noticeRuleDeleted: "\u5DF2\u5220\u9664\u81EA\u5B9A\u4E49\u89C4\u5219\u3002",
    settingsGeneralHeading: "\u5E38\u89C4",
    settingsLanguageName: "\u754C\u9762\u8BED\u8A00",
    settingsLanguageDesc: "\u9009\u62E9\u663E\u793A\u8BED\u8A00\uFF0C\u6216\u81EA\u52A8\u8DDF\u968F\u5E94\u7528\u8BED\u8A00\u3002",
    settingsLanguageAuto: "\u81EA\u52A8\uFF08\u8DDF\u968F\u5E94\u7528\u8BED\u8A00\uFF09",
    settingsTextLanguageName: "\u9ED8\u8BA4\u6587\u672C\u8BED\u8A00\u6A21\u5F0F",
    settingsTextLanguageDesc: "\u81EA\u52A8\u8BC6\u522B\u65E5\u8BED\u3001\u4E2D\u6587\u4E0E\u82F1\u8BED\u7279\u6027\uFF0C\u6216\u6307\u5B9A\u56FA\u5B9A\u8BED\u8A00\u3002",
    settingsTextLanguageAuto: "\u81EA\u52A8\u8BC6\u522B\uFF08\u65E5 / \u4E2D / \u82F1\uFF09",
    settingsRulesHeading: "\u9ED8\u8BA4\u4FEE\u590D\u89C4\u5219",
    settingsAiHeadingLevelName: "\u9ED8\u8BA4 AI \u6807\u9898\u57FA\u51C6\u5C42\u7EA7",
    settingsAiHeadingLevelDesc: "\u5C06\u590D\u5236\u7684 AI \u6807\u9898\u6700\u9876\u5C42\u5BF9\u9F50\u5230\u6B64\u7EA7\u522B\u3002",
    settingsBulletStyleName: "\u7EDF\u4E00\u65E0\u5E8F\u5217\u8868\u7B26\u53F7",
    settingsBulletStyleDesc: "\u7EDF\u4E00\u5217\u8868\u65F6\u4F7F\u7528\u7684 Markdown \u7B26\u53F7\u3002",
    settingsPanguSpacingName: "\u4E2D\u6587\u6A21\u5F0F\u4E2D\u82F1\u6587\u95F4\u52A0\u7A7A\u683C",
    settingsPanguSpacingDesc: "\u5728\u4E2D\u6587\u6A21\u5F0F\u4E0B\u4E8E\u6C49\u5B57\u4E0E\u82F1\u6587\u5B57\u6BCD/\u6570\u5B57\u95F4\u4FDD\u7559\u5355\u4E2A\u7A7A\u683C\u3002",
    settingsPromoteBoldName: "\u5C06\u72EC\u7ACB\u52A0\u7C97\u884C\u63D0\u8BAE\u4E3A\u6807\u9898",
    settingsPromoteBoldDesc: "\u5C06 AI \u56DE\u590D\u4E2D\u7684\u72EC\u7ACB **\u52A0\u7C97\u884C** \u4F5C\u4E3A Markdown \u6807\u9898\u5019\u9009\u3002",
    settingsNormalizeQuotesName: "\u89C4\u8303\u667A\u80FD\u5F2F\u5F15\u53F7",
    settingsNormalizeQuotesDesc: "\u5C06 Word/PDF \u590D\u5236\u7684\u5F2F\u5F15\u53F7\uFF08\u201C \u201D \u2018 \u2019\uFF09\u8F6C\u6362\u4E3A\u76F4\u5F15\u53F7\u3002",
    settingsPasteHeading: "\u7F16\u8F91\u5668\u7C98\u8D34\u884C\u4E3A",
    settingsInterceptPasteName: "\u7C98\u8D34\u65F6\u81EA\u52A8\u68C0\u67E5\uFF08\u53EF\u9009\uFF09",
    settingsInterceptPasteDesc: "\u5F00\u542F\u540E\uFF0C\u5728\u7F16\u8F91\u5668\u7C98\u8D34\u6742\u4E71\u6587\u672C\u65F6\u5C06\u81EA\u52A8\u5F39\u51FA\u9884\u89C8\u6216\u76F4\u63A5\u4FEE\u590D\u3002",
    settingsInterceptModeName: "\u81EA\u52A8\u68C0\u67E5\u52A8\u4F5C",
    settingsInterceptModeDesc: "\u9009\u62E9\u6253\u5F00\u53EF\u52FE\u9009\u9884\u89C8\u7A97\u53E3\uFF0C\u6216\u76F4\u63A5\u5E94\u7528\u542F\u7528\u89C4\u5219\u3002",
    interceptModePreview: "\u6253\u5F00\u53EF\u9009\u4FEE\u590D\u9884\u89C8",
    interceptModeAuto: "\u81EA\u52A8\u4FEE\u590D\u5E76\u652F\u6301\u64A4\u9500",
    settingsCustomRulesHeading: "\u5DF2\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u4FEE\u590D\u89C4\u5219",
    settingsCustomRulesDesc: "\u7BA1\u7406\u53EF\u590D\u7528\u7684\u6587\u672C\u6216\u6B63\u5219\u66FF\u6362\u89C4\u5219\u3002\u4EE3\u7801\u5757\u548C\u6570\u5B66\u516C\u5F0F\u59CB\u7EC8\u53D7\u5230\u4FDD\u62A4\u3002"
  },
  de: {
    pluginName: "Paste Doctor",
    cmdOpenModal: "Paste Doctor \xF6ffnen (eingef\xFCgten Text oder Notiz bereinigen)",
    cmdPasteAndRepair: "Aus Zwischenablage einf\xFCgen und mit Vorschau reparieren",
    cmdQuickRepair: "Auswahl oder Notiz sofort reparieren",
    cmdQuickPasteRepair: "Sofort aus Zwischenablage reparieren und einf\xFCgen",
    cmdUndoLast: "Letzte Reparatur r\xFCckg\xE4ngig machen",
    cmdTrySample: "Interaktives Beispiel testen",
    ribbonTooltip: "Paste Doctor: Kopierten Text bereinigen und reparieren",
    contextMenuRepairSelection: "Paste Doctor: Markierten Text reparieren...",
    contextMenuPasteRepair: "Paste Doctor: Einf\xFCgen & reparieren...",
    modalSubtitle: "Kopierte Texte aus PDF, Word, Web und KI-Chats offline & sprachbewusst reparieren",
    sampleBannerTitle: "Interaktiver Beispielmodus",
    sampleBannerDesc: "Sicher im Speicher testen. Keine Notiz in deinem Vault wird ver\xE4ndert.",
    sampleResetBtn: "Beispiel zur\xFCcksetzen",
    btnTrySample: "Beispiel testen",
    btnUndo: "R\xFCckg\xE4ngig",
    btnUndoTooltip: "Letzte Paste-Doctor-Reparatur in dieser Notiz r\xFCckg\xE4ngig machen",
    btnClose: "Schlie\xDFen",
    btnCancel: "Abbrechen",
    btnCopyRepaired: "Repariert kopieren",
    btnPasteClipboard: "Aus Zwischenablage",
    btnApplyNote: "Reparaturen anwenden",
    btnInsertNote: "In Notiz einf\xFCgen",
    btnReplaceSelection: "Auswahl ersetzen",
    btnApplySample: "Beispiel-Vorschau anwenden",
    btnReloadNote: "Notiz neu laden",
    scopePaste: "Einf\xFCgen / Ablage",
    scopeSelection: (lines) => `Auswahl (${lines} ${lines === 1 ? "Zeile" : "Zeilen"})`,
    scopeSection: (heading) => heading ? `Abschnitt: ${heading}` : "Aktueller Abschnitt",
    scopeWholeNote: "Ganze Notiz",
    langAuto: (detected) => `Auto (${String(detected || "en").toUpperCase()})`,
    langJa: "JA",
    langZh: "ZH",
    langEn: "EN",
    presetLabel: "Profil",
    presetAll: "Alle Regeln",
    presetPdf: "PDF",
    presetAi: "KI-Chat",
    presetWord: "Word / Web",
    stepInput: "Quelltext",
    inputPlaceholder: "Kopierten Text aus PDF, Webseite, Word oder KI-Chat hier einf\xFCgen...",
    stepRules: "1. Reparaturregeln & Optionen",
    rulePdfLinebreaks: "PDF-Zeilenumbr\xFCche",
    rulePageNumbers: "Seitenzahlen",
    ruleUnnaturalSpaces: "Leerzeichen-Fehler",
    ruleUnifyLists: "Listen vereinheitlichen",
    ruleWordFormatting: "Word / Web-Format",
    ruleAiHeadings: "KI-\xDCberschriften",
    ruleRepairTables: "Markdown-Tabellen",
    ruleCleanUrls: "Tracking-URLs",
    ruleCustomRules: "Eigene Regeln",
    optAiBaseHeading: "Basis-Ebene",
    headingKeep: "Beibehalten",
    headingH1: "H1 (#)",
    headingH2: "H2 (##)",
    headingH3: "H3 (###)",
    optBulletStyle: "Listenpunkt",
    optPanguSpacing: "ZH CJK-Latein-Abstand",
    optPromoteBoldHeadings: "Fettzeilen \u2192 \xDCberschrift",
    optNormalizeQuotes: "Anf\xFChrungszeichen",
    btnManageCustomRules: "Eigene Regeln verwalten",
    customRulesTitle: "Gespeicherte eigene Reparaturregeln",
    customRulesEmpty: "Noch keine eigenen Regeln gespeichert. Unten Text- oder Regex-Regel hinzuf\xFCgen.",
    customRuleNamePlaceholder: "Regelname (z. B. Kopfzeile entfernen)",
    customRulePatternPlaceholder: "Suchtext oder Regex-Muster",
    customRuleReplacePlaceholder: "Ersetzung (leer zum Entfernen, unterst\xFCtzt \\n, $1)",
    customRuleRegexLabel: "Regex",
    customRuleFlagsPlaceholder: "Flags (gm)",
    btnAddRule: "Regel speichern",
    btnDeleteRule: "L\xF6schen",
    customRuleInvalidError: "Muster erforderlich und Regex-Syntax muss g\xFCltig sein.",
    protectedSummary: (code, inlineCode, math) => {
      const parts = [];
      if (code > 0) parts.push(`${code} Codebl\xF6cke`);
      if (inlineCode > 0) parts.push(`${inlineCode} Inline-Code`);
      if (math > 0) parts.push(`${math} Formeln`);
      return parts.length > 0 ? `Gesch\xFCtzt: ${parts.join(" \xB7 ")}` : "Code- & Formelschutz aktiv";
    },
    stepPreview: "2. Vorschau & Vorher/Nachher-Vergleich",
    tabChanges: (selected, total) => `W\xE4hlbare \xC4nderungen (${selected}/${total})`,
    tabCompare: "Vorher / Nachher",
    filterAll: "Alle",
    filterCandidates: "Nur Kandidaten",
    btnSelectAll: "Alle ausw\xE4hlen",
    btnDeselectAll: "Alle abw\xE4hlen",
    badgeCandidate: "Kandidat",
    colBefore: "Original",
    colAfter: "Repariert",
    linePrefix: (n) => `Z${n}`,
    emptyInputTitle: "Text einf\xFCgen oder Notizbereich w\xE4hlen",
    emptyInputDesc: "Rohtext oben einf\xFCgen, zu Auswahl / Abschnitt / Ganze Notiz wechseln oder Beispiel \xF6ffnen.",
    noRepairsFound: "Text ist sauber \u2014 keine Reparaturen mit den aktiven Regeln n\xF6tig.",
    footerSummary: (selected, total) => selected > 0 ? `${selected} von ${total} Reparaturen ausgew\xE4hlt` : "Keine Reparaturen ausgew\xE4hlt",
    conflictBanner: "Diese Notiz wurde extern ge\xE4ndert. Bitte vor dem Anwenden neu laden.",
    noticeApplied: (count) => `${count} ${count === 1 ? "Reparatur" : "Reparaturen"} angewendet.`,
    noticeInserted: (count) => count > 0 ? `Reparierten Text eingef\xFCgt (${count} Reparaturen).` : "Text in Notiz eingef\xFCgt.",
    noticeCopied: "Reparierten Text in die Zwischenablage kopiert.",
    noticeCopyFailed: "Kein Zugriff auf die Zwischenablage in dieser Umgebung.",
    noticeClipboardEmpty: "Zwischenablage leer oder nicht lesbar. Bitte direkt ins Feld einf\xFCgen.",
    noticeSampleApplied: (count) => `Beispiel im Speicher repariert (${count} \xC4nderungen; keine Datei ver\xE4ndert).`,
    noticeQuickNone: "Keine Reparaturen im aktuellen Bereich gefunden.",
    noticeNoChangesSelected: "W\xE4hle mindestens eine Reparatur aus.",
    noticeConflict: "Abgebrochen wegen externer \xC4nderung. Aktueller Inhalt wurde geladen.",
    noticeUndoOk: "Letzte Paste-Doctor-Reparatur r\xFCckg\xE4ngig gemacht.",
    noticeUndoEmpty: "Kein R\xFCckg\xE4ngig-Verlauf f\xFCr diese Notiz vorhanden.",
    noticeUndoConflict: "R\xFCckg\xE4ngig nicht m\xF6glich, da die Notiz nachtr\xE4glich ge\xE4ndert wurde.",
    noticeRuleAdded: (name) => `Eigene Regel gespeichert: ${name}`,
    noticeRuleDeleted: "Eigene Regel gel\xF6scht.",
    settingsGeneralHeading: "Allgemein",
    settingsLanguageName: "Oberfl\xE4chensprache",
    settingsLanguageDesc: "Anzeigesprache w\xE4hlen oder automatisch der App-Sprache folgen.",
    settingsLanguageAuto: "Automatisch (App-Sprache)",
    settingsTextLanguageName: "Standard-Textsprache",
    settingsTextLanguageDesc: "Erkennt Japanisch, Chinesisch und Englisch automatisch oder fixiert eine Sprache.",
    settingsTextLanguageAuto: "Automatisch (JA / ZH / EN)",
    settingsRulesHeading: "Standard-Reparaturregeln",
    settingsAiHeadingLevelName: "Standard-Basis\xFCberschrift f\xFCr KI-Antworten",
    settingsAiHeadingLevelDesc: "Verschiebt kopierte KI-\xDCberschriften sauber auf diese oberste Ebene.",
    settingsBulletStyleName: "Einheitliches Aufz\xE4hlungszeichen",
    settingsBulletStyleDesc: "Markdown-Symbol zum Vereinheitlichen kopierter Listen.",
    settingsPanguSpacingName: "Chinesischer CJK-Latein-Abstand",
    settingsPanguSpacingDesc: "F\xFCgt im ZH-Modus ein einzelnes Leerzeichen zwischen Hanzi und lateinischen Zeichen ein.",
    settingsPromoteBoldName: "Einzelne Fettzeilen als \xDCberschrift vorschlagen",
    settingsPromoteBoldDesc: "Schl\xE4gt vor, freistehende **Fettzeilen** aus KI-Chats in \xDCberschriften umzuwandeln.",
    settingsNormalizeQuotesName: "Typografische Anf\xFChrungszeichen gl\xE4tten",
    settingsNormalizeQuotesDesc: "Wandelt geschwungene Anf\xFChrungszeichen (\u201C \u201D \u2018 \u2019) in gerade Zeichen um.",
    settingsPasteHeading: "Verhalten beim Einf\xFCgen",
    settingsInterceptPasteName: "Eingef\xFCgten Text automatisch pr\xFCfen (optional)",
    settingsInterceptPasteDesc: "Pr\xFCft eingef\xFCgten Text im Editor und \xF6ffnet die Vorschau oder repariert direkt.",
    settingsInterceptModeName: "Aktion bei automatischer Pr\xFCfung",
    settingsInterceptModeDesc: "Entweder w\xE4hlbare Vorschau \xF6ffnen oder aktivierte Regeln direkt anwenden.",
    interceptModePreview: "Auswahl-Vorschau \xF6ffnen",
    interceptModeAuto: "Automatisch reparieren (mit Undo)",
    settingsCustomRulesHeading: "Gespeicherte eigene Reparaturregeln",
    settingsCustomRulesDesc: "Wiederverwendbare Text- oder Regex-Ersetzungen. Codebl\xF6cke und Formeln bleiben gesch\xFCtzt."
  },
  ru: {
    pluginName: "Paste Doctor",
    cmdOpenModal: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C Paste Doctor (\u043E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u0432\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u043D\u044B\u0439 \u0442\u0435\u043A\u0441\u0442 \u0438\u043B\u0438 \u0437\u0430\u043C\u0435\u0442\u043A\u0443)",
    cmdPasteAndRepair: "\u0412\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0438\u0437 \u0431\u0443\u0444\u0435\u0440\u0430 \u043E\u0431\u043C\u0435\u043D\u0430 \u0441 \u043F\u0440\u0435\u0434\u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u043E\u043C",
    cmdQuickRepair: "\u0411\u044B\u0441\u0442\u0440\u043E \u043E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u0432\u044B\u0434\u0435\u043B\u0435\u043D\u0438\u0435 \u0438\u043B\u0438 \u0437\u0430\u043C\u0435\u0442\u043A\u0443",
    cmdQuickPasteRepair: "\u0411\u044B\u0441\u0442\u0440\u043E \u043E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u0438 \u0432\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0438\u0437 \u0431\u0443\u0444\u0435\u0440\u0430 \u043E\u0431\u043C\u0435\u043D\u0430",
    cmdUndoLast: "\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0435 \u0438\u0441\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435",
    cmdTrySample: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0438\u043D\u0442\u0435\u0440\u0430\u043A\u0442\u0438\u0432\u043D\u044B\u0439 \u043F\u0440\u0438\u043C\u0435\u0440",
    ribbonTooltip: "Paste Doctor: \u043E\u0447\u0438\u0441\u0442\u043A\u0430 \u0438 \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u043E\u0433\u043E \u0442\u0435\u043A\u0441\u0442\u0430",
    contextMenuRepairSelection: "Paste Doctor: \u043E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u0432\u044B\u0434\u0435\u043B\u0435\u043D\u043D\u044B\u0439 \u0442\u0435\u043A\u0441\u0442...",
    contextMenuPasteRepair: "Paste Doctor: \u0432\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0438 \u043E\u0447\u0438\u0441\u0442\u0438\u0442\u044C...",
    modalSubtitle: "\u041E\u0444\u043B\u0430\u0439\u043D-\u043E\u0447\u0438\u0441\u0442\u043A\u0430 \u0442\u0435\u043A\u0441\u0442\u0430 \u0438\u0437 PDF, Word, \u0432\u0435\u0431\u0430 \u0438 \u0418\u0418-\u0447\u0430\u0442\u043E\u0432 \u0441 \u0443\u0447\u0451\u0442\u043E\u043C JA/ZH/EN",
    sampleBannerTitle: "\u0418\u043D\u0442\u0435\u0440\u0430\u043A\u0442\u0438\u0432\u043D\u044B\u0439 \u043F\u0440\u0438\u043C\u0435\u0440",
    sampleBannerDesc: "\u0411\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u0430\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u0432 \u043F\u0430\u043C\u044F\u0442\u0438. \u0424\u0430\u0439\u043B\u044B \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0430 \u043D\u0435 \u0438\u0437\u043C\u0435\u043D\u044F\u044E\u0442\u0441\u044F.",
    sampleResetBtn: "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u043F\u0440\u0438\u043C\u0435\u0440",
    btnTrySample: "\u041F\u0440\u0438\u043C\u0435\u0440",
    btnUndo: "\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C",
    btnUndoTooltip: "\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0435 \u0438\u0441\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 Paste Doctor \u0432 \u044D\u0442\u043E\u0439 \u0437\u0430\u043C\u0435\u0442\u043A\u0435",
    btnClose: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
    btnCancel: "\u041E\u0442\u043C\u0435\u043D\u0430",
    btnCopyRepaired: "\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442",
    btnPasteClipboard: "\u0418\u0437 \u0431\u0443\u0444\u0435\u0440\u0430 \u043E\u0431\u043C\u0435\u043D\u0430",
    btnApplyNote: "\u041F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C \u0438\u0441\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F",
    btnInsertNote: "\u0412\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0432 \u0437\u0430\u043C\u0435\u0442\u043A\u0443",
    btnReplaceSelection: "\u0417\u0430\u043C\u0435\u043D\u0438\u0442\u044C \u0432\u044B\u0434\u0435\u043B\u0435\u043D\u0438\u0435",
    btnApplySample: "\u041F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C \u043A \u043F\u0440\u0438\u043C\u0435\u0440\u0443",
    btnReloadNote: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0437\u0430\u043C\u0435\u0442\u043A\u0443",
    scopePaste: "\u0412\u0441\u0442\u0430\u0432\u043A\u0430 / \u0411\u0443\u0444\u0435\u0440",
    scopeSelection: (lines) => `\u0412\u044B\u0434\u0435\u043B\u0435\u043D\u0438\u0435 (${lines} \u0441\u0442\u0440.)`,
    scopeSection: (heading) => heading ? `\u0420\u0430\u0437\u0434\u0435\u043B: ${heading}` : "\u0422\u0435\u043A\u0443\u0449\u0438\u0439 \u0440\u0430\u0437\u0434\u0435\u043B",
    scopeWholeNote: "\u0412\u0441\u044F \u0437\u0430\u043C\u0435\u0442\u043A\u0430",
    langAuto: (detected) => `\u0410\u0432\u0442\u043E (${String(detected || "en").toUpperCase()})`,
    langJa: "JA",
    langZh: "ZH",
    langEn: "EN",
    presetLabel: "\u041F\u0440\u0435\u0441\u0435\u0442",
    presetAll: "\u0412\u0441\u0435 \u043F\u0440\u0430\u0432\u0438\u043B\u0430",
    presetPdf: "PDF",
    presetAi: "\u0418\u0418-\u0447\u0430\u0442",
    presetWord: "Word / \u0412\u0435\u0431",
    stepInput: "\u0418\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u0442\u0435\u043A\u0441\u0442",
    inputPlaceholder: "\u0412\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u0441\u044E\u0434\u0430 \u0442\u0435\u043A\u0441\u0442, \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0439 \u0438\u0437 PDF, \u0441\u0430\u0439\u0442\u0430, Word \u0438\u043B\u0438 \u0418\u0418-\u0447\u0430\u0442\u0430...",
    stepRules: "1. \u041F\u0440\u0430\u0432\u0438\u043B\u0430 \u043E\u0447\u0438\u0441\u0442\u043A\u0438 \u0438 \u043F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B",
    rulePdfLinebreaks: "\u041F\u0435\u0440\u0435\u043D\u043E\u0441\u044B PDF",
    rulePageNumbers: "\u041D\u043E\u043C\u0435\u0440\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446",
    ruleUnnaturalSpaces: "\u041B\u0438\u0448\u043D\u0438\u0435 \u043F\u0440\u043E\u0431\u0435\u043B\u044B",
    ruleUnifyLists: "\u0415\u0434\u0438\u043D\u044B\u0435 \u0441\u043F\u0438\u0441\u043A\u0438",
    ruleWordFormatting: "\u0424\u043E\u0440\u043C\u0430\u0442 Word / \u0412\u0435\u0431",
    ruleAiHeadings: "\u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u0438 \u0418\u0418",
    ruleRepairTables: "\u0422\u0430\u0431\u043B\u0438\u0446\u044B Markdown",
    ruleCleanUrls: "\u0422\u0440\u0435\u043A\u0438\u043D\u0433 \u0432 URL",
    ruleCustomRules: "\u0421\u0432\u043E\u0438 \u043F\u0440\u0430\u0432\u0438\u043B\u0430",
    optAiBaseHeading: "\u0411\u0430\u0437\u043E\u0432\u044B\u0439 \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A",
    headingKeep: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
    headingH1: "H1 (#)",
    headingH2: "H2 (##)",
    headingH3: "H3 (###)",
    optBulletStyle: "\u041C\u0430\u0440\u043A\u0435\u0440 \u0441\u043F\u0438\u0441\u043A\u0430",
    optPanguSpacing: "\u041F\u0440\u043E\u0431\u0435\u043B\u044B ZH CJK-Latin",
    optPromoteBoldHeadings: "\u0416\u0438\u0440\u043D\u044B\u0435 \u0441\u0442\u0440\u043E\u043A\u0438 \u2192 \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u0438",
    optNormalizeQuotes: "\u041A\u0430\u0432\u044B\u0447\u043A\u0438-\u0451\u043B\u043E\u0447\u043A\u0438/\u043B\u0430\u043F\u043A\u0438",
    btnManageCustomRules: "\u0421\u0432\u043E\u0438 \u043F\u0440\u0430\u0432\u0438\u043B\u0430",
    customRulesTitle: "\u0421\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0435 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u0441\u043A\u0438\u0435 \u043F\u0440\u0430\u0432\u0438\u043B\u0430",
    customRulesEmpty: "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u0441\u043A\u0438\u0445 \u043F\u0440\u0430\u0432\u0438\u043B \u043F\u043E\u043A\u0430 \u043D\u0435\u0442. \u0414\u043E\u0431\u0430\u0432\u044C\u0442\u0435 \u0442\u0435\u043A\u0441\u0442\u043E\u0432\u0443\u044E \u0438\u043B\u0438 regex-\u0437\u0430\u043C\u0435\u043D\u0443 \u043D\u0438\u0436\u0435.",
    customRuleNamePlaceholder: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043F\u0440\u0430\u0432\u0438\u043B\u0430",
    customRulePatternPlaceholder: "\u0422\u0435\u043A\u0441\u0442 \u0438\u043B\u0438 \u0440\u0435\u0433\u0443\u043B\u044F\u0440\u043D\u043E\u0435 \u0432\u044B\u0440\u0430\u0436\u0435\u043D\u0438\u0435",
    customRuleReplacePlaceholder: "\u0417\u0430\u043C\u0435\u043D\u0430 (\u043F\u0443\u0441\u0442\u043E \u2014 \u0443\u0434\u0430\u043B\u0438\u0442\u044C; \\n, $1)",
    customRuleRegexLabel: "Regex",
    customRuleFlagsPlaceholder: "\u0424\u043B\u0430\u0433\u0438 (gm)",
    btnAddRule: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
    btnDeleteRule: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
    customRuleInvalidError: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u0439 \u0448\u0430\u0431\u043B\u043E\u043D \u0438\u043B\u0438 \u0440\u0435\u0433\u0443\u043B\u044F\u0440\u043D\u043E\u0435 \u0432\u044B\u0440\u0430\u0436\u0435\u043D\u0438\u0435.",
    protectedSummary: (code, inlineCode, math) => {
      const parts = [];
      if (code > 0) parts.push(`\u0431\u043B\u043E\u043A\u0438 \u043A\u043E\u0434\u0430: ${code}`);
      if (inlineCode > 0) parts.push(`\u0438\u043D\u043B\u0430\u0439\u043D-\u043A\u043E\u0434: ${inlineCode}`);
      if (math > 0) parts.push(`\u0444\u043E\u0440\u043C\u0443\u043B\u044B: ${math}`);
      return parts.length > 0 ? `\u0417\u0430\u0449\u0438\u0449\u0435\u043D\u043E: ${parts.join(" \xB7 ")}` : "\u0417\u0430\u0449\u0438\u0442\u0430 \u043A\u043E\u0434\u0430 \u0438 \u0444\u043E\u0440\u043C\u0443\u043B \u0430\u043A\u0442\u0438\u0432\u043D\u0430";
    },
    stepPreview: "2. \u041F\u0440\u0435\u0434\u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u0438 \u0441\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u0435",
    tabChanges: (selected, total) => `\u0412\u044B\u0431\u043E\u0440 \u0438\u0441\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0439 (${selected}/${total})`,
    tabCompare: "\u0421\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u0435 \u0414\u043E / \u041F\u043E\u0441\u043B\u0435",
    filterAll: "\u0412\u0441\u0435",
    filterCandidates: "\u0422\u043E\u043B\u044C\u043A\u043E \u043A\u0430\u043D\u0434\u0438\u0434\u0430\u0442\u044B",
    btnSelectAll: "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0432\u0441\u0435",
    btnDeselectAll: "\u0421\u043D\u044F\u0442\u044C \u0432\u0441\u0435",
    badgeCandidate: "\u041A\u0430\u043D\u0434\u0438\u0434\u0430\u0442",
    colBefore: "\u0414\u043E",
    colAfter: "\u041F\u043E\u0441\u043B\u0435",
    linePrefix: (n) => `\u0421\u0442\u0440. ${n}`,
    emptyInputTitle: "\u0412\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u0442\u0435\u043A\u0441\u0442 \u0438\u043B\u0438 \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043E\u0431\u043B\u0430\u0441\u0442\u044C \u0437\u0430\u043C\u0435\u0442\u043A\u0438",
    emptyInputDesc: "\u0412\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u0442\u0435\u043A\u0441\u0442 \u0432\u044B\u0448\u0435, \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0438\u0442\u0435 \u043E\u0431\u043B\u0430\u0441\u0442\u044C \u0437\u0430\u043C\u0435\u0442\u043A\u0438 \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0438\u043D\u0442\u0435\u0440\u0430\u043A\u0442\u0438\u0432\u043D\u044B\u0439 \u043F\u0440\u0438\u043C\u0435\u0440.",
    noRepairsFound: "\u0422\u0435\u043A\u0441\u0442 \u0432\u044B\u0433\u043B\u044F\u0434\u0438\u0442 \u0447\u0438\u0441\u0442\u043E \u2014 \u0438\u0441\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F \u043F\u043E \u0430\u043A\u0442\u0438\u0432\u043D\u044B\u043C \u043F\u0440\u0430\u0432\u0438\u043B\u0430\u043C \u043D\u0435 \u0442\u0440\u0435\u0431\u0443\u044E\u0442\u0441\u044F.",
    footerSummary: (selected, total) => selected > 0 ? `\u0412\u044B\u0431\u0440\u0430\u043D\u043E ${selected} \u0438\u0437 ${total} \u0438\u0441\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0439` : "\u0418\u0441\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F \u043D\u0435 \u0432\u044B\u0431\u0440\u0430\u043D\u044B",
    conflictBanner: "\u0417\u0430\u043C\u0435\u0442\u043A\u0430 \u0431\u044B\u043B\u0430 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0430 \u0438\u0437\u0432\u043D\u0435. \u041F\u0435\u0440\u0435\u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u0435 \u0435\u0451 \u043F\u0435\u0440\u0435\u0434 \u043F\u0440\u0438\u043C\u0435\u043D\u0435\u043D\u0438\u0435\u043C.",
    noticeApplied: (count) => `\u041F\u0440\u0438\u043C\u0435\u043D\u0435\u043D\u043E \u0438\u0441\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0439: ${count}.`,
    noticeInserted: (count) => count > 0 ? `\u041E\u0447\u0438\u0449\u0435\u043D\u043D\u044B\u0439 \u0442\u0435\u043A\u0441\u0442 \u0432\u0441\u0442\u0430\u0432\u043B\u0435\u043D (\u0438\u0441\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0439: ${count}).` : "\u0422\u0435\u043A\u0441\u0442 \u0432\u0441\u0442\u0430\u0432\u043B\u0435\u043D \u0432 \u0437\u0430\u043C\u0435\u0442\u043A\u0443.",
    noticeCopied: "\u041E\u0447\u0438\u0449\u0435\u043D\u043D\u044B\u0439 \u0442\u0435\u043A\u0441\u0442 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D \u0432 \u0431\u0443\u0444\u0435\u0440 \u043E\u0431\u043C\u0435\u043D\u0430.",
    noticeCopyFailed: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u0434\u043E\u0441\u0442\u0443\u043F \u043A \u0431\u0443\u0444\u0435\u0440\u0443 \u043E\u0431\u043C\u0435\u043D\u0430.",
    noticeClipboardEmpty: "\u0411\u0443\u0444\u0435\u0440 \u043E\u0431\u043C\u0435\u043D\u0430 \u043F\u0443\u0441\u0442 \u0438\u043B\u0438 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D. \u0412\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u0442\u0435\u043A\u0441\u0442 \u043F\u0440\u044F\u043C\u043E \u0432 \u043F\u043E\u043B\u0435.",
    noticeSampleApplied: (count) => `\u041F\u0440\u0438\u043C\u0435\u0440 \u043E\u0447\u0438\u0449\u0435\u043D \u0432 \u043F\u0430\u043C\u044F\u0442\u0438 (\u0438\u0441\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0439: ${count}; \u0444\u0430\u0439\u043B\u044B \u043D\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u044B).`,
    noticeQuickNone: "\u0418\u0441\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F \u0434\u043B\u044F \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u0433\u043E \u0442\u0435\u043A\u0441\u0442\u0430 \u043D\u0435 \u0442\u0440\u0435\u0431\u0443\u044E\u0442\u0441\u044F.",
    noticeNoChangesSelected: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u043E \u0438\u0441\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435.",
    noticeConflict: "\u041E\u043F\u0435\u0440\u0430\u0446\u0438\u044F \u043E\u0442\u043C\u0435\u043D\u0435\u043D\u0430 \u0438\u0437-\u0437\u0430 \u0432\u043D\u0435\u0448\u043D\u0435\u0433\u043E \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F. \u0417\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u0430 \u0441\u0432\u0435\u0436\u0430\u044F \u0432\u0435\u0440\u0441\u0438\u044F.",
    noticeUndoOk: "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0435 \u0438\u0441\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 Paste Doctor \u043E\u0442\u043C\u0435\u043D\u0435\u043D\u043E.",
    noticeUndoEmpty: "\u041D\u0435\u0442 \u0438\u0441\u0442\u043E\u0440\u0438\u0438 \u0438\u0441\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0439 \u0434\u043B\u044F \u044D\u0442\u043E\u0439 \u0437\u0430\u043C\u0435\u0442\u043A\u0438.",
    noticeUndoConflict: "\u041E\u0442\u043C\u0435\u043D\u0430 \u043D\u0435\u0432\u043E\u0437\u043C\u043E\u0436\u043D\u0430: \u0437\u0430\u043C\u0435\u0442\u043A\u0430 \u0431\u044B\u043B\u0430 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0430 \u043F\u043E\u0441\u043B\u0435 \u0438\u0441\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F.",
    noticeRuleAdded: (name) => `\u041F\u0440\u0430\u0432\u0438\u043B\u043E \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E: ${name}`,
    noticeRuleDeleted: "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u0441\u043A\u043E\u0435 \u043F\u0440\u0430\u0432\u0438\u043B\u043E \u0443\u0434\u0430\u043B\u0435\u043D\u043E.",
    settingsGeneralHeading: "\u041E\u0441\u043D\u043E\u0432\u043D\u044B\u0435",
    settingsLanguageName: "\u042F\u0437\u044B\u043A \u0438\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u0430",
    settingsLanguageDesc: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u044F\u0437\u044B\u043A \u0438\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u0430 \u0438\u043B\u0438 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0435 \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u0438\u0435 \u043F\u043E \u044F\u0437\u044B\u043A\u0443 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u044F.",
    settingsLanguageAuto: "\u0410\u0432\u0442\u043E (\u044F\u0437\u044B\u043A \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u044F)",
    settingsTextLanguageName: "\u042F\u0437\u044B\u043A \u0442\u0435\u043A\u0441\u0442\u0430 \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E",
    settingsTextLanguageDesc: "\u0410\u0432\u0442\u043E\u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u0438\u0435 \u044F\u043F\u043E\u043D\u0441\u043A\u043E\u0433\u043E, \u043A\u0438\u0442\u0430\u0439\u0441\u043A\u043E\u0433\u043E \u0438 \u0430\u043D\u0433\u043B\u0438\u0439\u0441\u043A\u043E\u0433\u043E \u0438\u043B\u0438 \u0444\u0438\u043A\u0441\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0439 \u0440\u0435\u0436\u0438\u043C.",
    settingsTextLanguageAuto: "\u0410\u0432\u0442\u043E\u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u0438\u0435 (JA / ZH / EN)",
    settingsRulesHeading: "\u041F\u0440\u0430\u0432\u0438\u043B\u0430 \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E",
    settingsAiHeadingLevelName: "\u0411\u0430\u0437\u043E\u0432\u044B\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u043E\u0432 \u0418\u0418",
    settingsAiHeadingLevelDesc: "\u041F\u0440\u0438\u0432\u043E\u0434\u0438\u0442 \u0432\u0435\u0440\u0445\u043D\u0438\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u043E\u0432 \u0438\u0437 \u043E\u0442\u0432\u0435\u0442\u043E\u0432 \u0418\u0418 \u043A \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u043C\u0443.",
    settingsBulletStyleName: "\u041C\u0430\u0440\u043A\u0435\u0440 \u043C\u0430\u0440\u043A\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0445 \u0441\u043F\u0438\u0441\u043A\u043E\u0432",
    settingsBulletStyleDesc: "\u0421\u0438\u043C\u0432\u043E\u043B Markdown \u0434\u043B\u044F \u0443\u043D\u0438\u0444\u0438\u043A\u0430\u0446\u0438\u0438 \u0441\u043F\u0438\u0441\u043A\u043E\u0432.",
    settingsPanguSpacingName: "\u041F\u0440\u043E\u0431\u0435\u043B\u044B CJK-\u043B\u0430\u0442\u0438\u043D\u0438\u0446\u0430 \u0434\u043B\u044F \u043A\u0438\u0442\u0430\u0439\u0441\u043A\u043E\u0433\u043E",
    settingsPanguSpacingDesc: "\u0414\u043E\u0431\u0430\u0432\u043B\u044F\u0435\u0442 \u043E\u0434\u0438\u043D\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0431\u0435\u043B \u043C\u0435\u0436\u0434\u0443 \u0438\u0435\u0440\u043E\u0433\u043B\u0438\u0444\u0430\u043C\u0438 \u0438 \u043B\u0430\u0442\u0438\u043D\u0438\u0446\u0435\u0439/\u0446\u0438\u0444\u0440\u0430\u043C\u0438 \u0432 \u0440\u0435\u0436\u0438\u043C\u0435 ZH.",
    settingsPromoteBoldName: "\u041F\u0440\u0435\u0434\u043B\u0430\u0433\u0430\u0442\u044C \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0435 \u0436\u0438\u0440\u043D\u044B\u0435 \u0441\u0442\u0440\u043E\u043A\u0438 \u043A\u0430\u043A \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u0438",
    settingsPromoteBoldDesc: "\u041F\u0440\u0435\u043E\u0431\u0440\u0430\u0437\u0443\u0435\u0442 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0435 \u0441\u0442\u0440\u043E\u043A\u0438 **\u0416\u0438\u0440\u043D\u044B\u0439 \u0442\u0435\u043A\u0441\u0442** \u0438\u0437 \u0418\u0418-\u0447\u0430\u0442\u043E\u0432 \u0432 \u043A\u0430\u043D\u0434\u0438\u0434\u0430\u0442\u044B \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u043E\u0432.",
    settingsNormalizeQuotesName: "\u041F\u0440\u0435\u043E\u0431\u0440\u0430\u0437\u043E\u0432\u044B\u0432\u0430\u0442\u044C \u0444\u0438\u0433\u0443\u0440\u043D\u044B\u0435 \u043A\u0430\u0432\u044B\u0447\u043A\u0438",
    settingsNormalizeQuotesDesc: "\u0417\u0430\u043C\u0435\u043D\u044F\u0435\u0442 \u0444\u0438\u0433\u0443\u0440\u043D\u044B\u0435 \u043A\u0430\u0432\u044B\u0447\u043A\u0438 (\u201C \u201D \u2018 \u2019) \u043D\u0430 \u043F\u0440\u044F\u043C\u044B\u0435.",
    settingsPasteHeading: "\u041F\u043E\u0432\u0435\u0434\u0435\u043D\u0438\u0435 \u043F\u0440\u0438 \u0432\u0441\u0442\u0430\u0432\u043A\u0435",
    settingsInterceptPasteName: "\u0410\u0432\u0442\u043E\u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043F\u0440\u0438 \u0432\u0441\u0442\u0430\u0432\u043A\u0435 \u0432 \u0440\u0435\u0434\u0430\u043A\u0442\u043E\u0440 (\u043D\u0435\u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u043E)",
    settingsInterceptPasteDesc: "\u041F\u0440\u0438 \u0432\u0441\u0442\u0430\u0432\u043A\u0435 \u0442\u0435\u043A\u0441\u0442\u0430 \u0441 \u0430\u0440\u0442\u0435\u0444\u0430\u043A\u0442\u0430\u043C\u0438 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u043F\u0440\u0435\u0434\u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u0438\u043B\u0438 \u0441\u0440\u0430\u0437\u0443 \u043E\u0447\u0438\u0449\u0430\u0435\u0442 \u0435\u0433\u043E.",
    settingsInterceptModeName: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u0435 \u043F\u0440\u0438 \u0430\u0432\u0442\u043E\u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0435",
    settingsInterceptModeDesc: "\u041E\u0442\u043A\u0440\u044B\u0432\u0430\u0442\u044C \u043E\u043A\u043D\u043E \u0432\u044B\u0431\u043E\u0440\u0430 \u0438\u0441\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0439 \u0438\u043B\u0438 \u043F\u0440\u0438\u043C\u0435\u043D\u044F\u0442\u044C \u043F\u0440\u0430\u0432\u0438\u043B\u0430 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438.",
    interceptModePreview: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043E\u043A\u043D\u043E \u043F\u0440\u0435\u0434\u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0430",
    interceptModeAuto: "\u0418\u0441\u043F\u0440\u0430\u0432\u043B\u044F\u0442\u044C \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438 (\u0441 \u043E\u0442\u043C\u0435\u043D\u043E\u0439)",
    settingsCustomRulesHeading: "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u0441\u043A\u0438\u0435 \u043F\u0440\u0430\u0432\u0438\u043B\u0430 \u043E\u0447\u0438\u0441\u0442\u043A\u0438",
    settingsCustomRulesDesc: "\u0421\u043E\u0445\u0440\u0430\u043D\u044F\u0439\u0442\u0435 \u0442\u0435\u043A\u0441\u0442\u043E\u0432\u044B\u0435 \u0438 regex-\u0437\u0430\u043C\u0435\u043D\u044B. \u0411\u043B\u043E\u043A\u0438 \u043A\u043E\u0434\u0430 \u0438 \u0444\u043E\u0440\u043C\u0443\u043B\u044B \u0432\u0441\u0435\u0433\u0434\u0430 \u0437\u0430\u0449\u0438\u0449\u0435\u043D\u044B."
  }
};
var SAMPLE_DATA = {
  ja: {
    label: "PDF\u30FBAI\u30FBWord \u6DF7\u5728\u30B5\u30F3\u30D7\u30EB",
    text: [
      "Obsidian\u306F\u3001\u500B\u4EBA\u306E\u77E5\u8B58\u3092 \u7BA1\u7406\u3059\u308B\u305F\u3081\u306EMarkdown \u30D9\u30FC\u30B9\u306E\u30A2\u30D7\u30EA\u30B1\u30FC\u30B7\u30E7\u30F3 \u3067\u3059\u3002 12 Obsidian\u306E\u7279\u5FB4",
      "",
      "PDF\u3084Word\u304B\u3089\u30B3\u30D4\u30FC\u3057\u305F",
      "\u6587\u7AE0\u306F\u6539\u884C\u3084\u4F59\u5206\u306A\u7A7A\u767D\u304C",
      "\u5165\u308A\u3084\u3059\u304F\u3001\u6574\u7406\u306B\u624B\u9593\u304C\u304B\u304B\u308A\u307E\u3059\u3002",
      "",
      "### **\u4E3B\u306A\u6A5F\u80FD**",
      "\u2022PDF\u7531\u6765\u306E\u6539\u884C\u3092\u7D50\u5408",
      "\u30FB\u7B87\u6761\u66F8\u304D\u306E\u7D71\u4E00\u3068 ** \u5F37\u8ABF ** \u306E\u6574\u5F62",
      "\u2610 \u78BA\u8A8D\u7528\u30BF\u30B9\u30AF\u306E\u5909\u63DB",
      "",
      "##### \u6BD4\u8F03\u8868",
      "| \u9805\u76EE | \u72B6\u614B",
      "| ---",
      "| \u30AA\u30D5\u30E9\u30A4\u30F3 | \u5BFE\u5FDC |",
      "",
      "| \u6570\u5F0F\u4FDD\u8B77 | \u5BFE\u5FDC |",
      "",
      "\u53C2\u8003\u30EA\u30F3\u30AF: [\u516C\u5F0F\u30AC\u30A4\u30C9](https://example.com/guide?id=42&utm_source=chatgpt.com&fbclid=xyz#intro)",
      "",
      "\u6570\u5F0F $E = m c^2$ \u3068 `const  x  =  1;` \u306F\u5909\u66F4\u3055\u308C\u307E\u305B\u3093\u3002",
      "",
      "```python",
      "# \u30B3\u30FC\u30C9\u5185\u306E\u7A7A\u767D\u3084 URL \u306F\u305D\u306E\u307E\u307E\u4FDD\u8B77\u3055\u308C\u307E\u3059",
      'url = "https://example.com/?utm_source=keep"',
      "```"
    ].join("\n")
  },
  en: {
    label: "PDF, AI Chat & Word sample",
    text: [
      "Obsidian is a local-first knowl-",
      "edge base built on plain text \uFB01les  .",
      "- 12 -",
      "Core Highlights",
      "",
      "### **Why Clean Pastes Matter**",
      "\u2022Removes broken PDF line breaks",
      "\u2022 Normalizes Word \u201Csmart quotes\u201D &amp; ** broken bold **",
      "\u2610 Converts Unicode checkboxes cleanly",
      "",
      "##### Quick Matrix",
      "| Feature | Status",
      "| ---",
      "| Offline | Ready |",
      "",
      "| Math Safe | Ready |",
      "",
      "Reference: [Guide](https://example.com/docs?id=42&utm_source=newsletter&fbclid=abc123#start)",
      "",
      "Inline math $E = m c^2$ and `const  x  =  1;` stay untouched.",
      "",
      "```js",
      "// Code blocks and tracking params inside code are protected",
      'const link = "https://example.com/?utm_source=keep";',
      "```"
    ].join("\n")
  },
  zh: {
    label: "PDF\u3001AI \u5BF9\u8BDD\u4E0E Word \u793A\u4F8B",
    text: [
      "\u77E5\u8BC6 \u7BA1\u7406 \u662F \u73B0\u4EE3\u5DE5\u4F5C \u4E2D",
      "\u4E0D\u53EF \u6216\u7F3A \u7684 \u6838\u5FC3\u80FD\u529B \u3002",
      "\u7B2C 12 \u9875",
      "\u6838\u5FC3\u7279\u70B9",
      "",
      "### **\u4E3B\u8981\u529F\u80FD**",
      "\u2022\u81EA\u52A8\u5408\u5E76 PDF \u590D\u5236\u65AD\u884C",
      "\u30FB\u7EDF\u4E00\u5217\u8868\u7B26\u53F7\u4E0E ** \u5F3A\u8C03 ** \u683C\u5F0F",
      "\u2610 \u81EA\u52A8\u8F6C\u6362\u5F85\u529E\u590D\u9009\u6846",
      "",
      "##### \u529F\u80FD\u5BF9\u6BD4",
      "| \u9879\u76EE | \u72B6\u6001",
      "| ---",
      "| \u5B8C\u5168\u79BB\u7EBF | \u652F\u6301 |",
      "",
      "| \u516C\u5F0F\u4FDD\u62A4 | \u652F\u6301 |",
      "",
      "\u53C2\u8003\u94FE\u63A5\uFF1A[\u4F7F\u7528\u6307\u5357](https://example.com/guide?id=42&utm_source=share&fbclid=xyz#intro)",
      "",
      "\u884C\u5185\u516C\u5F0F $E = m c^2$ \u4E0E `const  x  =  1;` \u4FDD\u6301\u539F\u6837\u3002",
      "",
      "```python",
      "# \u4EE3\u7801\u5757\u4E2D\u7684\u7A7A\u683C\u4E0E\u94FE\u63A5\u59CB\u7EC8\u53D7\u5230\u4FDD\u62A4",
      'url = "https://example.com/?utm_source=keep"',
      "```"
    ].join("\n")
  },
  de: {
    label: "PDF-, KI- & Word-Beispiel",
    text: [
      "Obsidian ist eine lokale Wis-",
      "sensbasis aus reinen Textdateien  .",
      "- 12 -",
      "Zentrale Vorteile",
      "",
      "### **Wichtige Funktionen**",
      "\u2022Entfernt fehlerhafte PDF-Umbr\xFCche",
      "\u2022 Vereinheitlicht Listen &amp; ** fette W\xF6rter **",
      "\u2610 Wandelt Aufgaben-Symbole sauber um",
      "",
      "##### \xDCbersicht",
      "| Funktion | Status",
      "| ---",
      "| Offline | Aktiv |",
      "",
      "| Formelschutz | Aktiv |",
      "",
      "Quelle: [Handbuch](https://example.com/guide?id=42&utm_source=mail&fbclid=abc#start)",
      "",
      "Formel $E = m c^2$ und `const  x  =  1;` bleiben unver\xE4ndert.",
      "",
      "```ts",
      "// Codebl\xF6cke bleiben vollst\xE4ndig gesch\xFCtzt",
      'const url = "https://example.com/?utm_source=keep";',
      "```"
    ].join("\n")
  },
  ru: {
    label: "\u041F\u0440\u0438\u043C\u0435\u0440 PDF, \u0418\u0418 \u0438 Word",
    text: [
      "Obsidian \u2014 \u044D\u0442\u043E \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u0430\u044F \u0431\u0430\u0437\u0430 \u0437\u043D\u0430-",
      "\u043D\u0438\u0439 \u043D\u0430 \u043E\u0441\u043D\u043E\u0432\u0435 \u043E\u0431\u044B\u0447\u043D\u044B\u0445 Markdown-\u0444\u0430\u0439\u043B\u043E\u0432  .",
      "\u0421\u0442\u0440. 12",
      "\u041A\u043B\u044E\u0447\u0435\u0432\u044B\u0435 \u043E\u0441\u043E\u0431\u0435\u043D\u043D\u043E\u0441\u0442\u0438",
      "",
      "### **\u041E\u0441\u043D\u043E\u0432\u043D\u044B\u0435 \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E\u0441\u0442\u0438**",
      "\u2022\u0423\u0431\u0438\u0440\u0430\u0435\u0442 \u043B\u0438\u0448\u043D\u0438\u0435 \u043F\u0435\u0440\u0435\u043D\u043E\u0441\u044B \u0441\u0442\u0440\u043E\u043A \u0438\u0437 PDF",
      "\u2022 \u041F\u0440\u0438\u0432\u043E\u0434\u0438\u0442 \u0441\u043F\u0438\u0441\u043A\u0438 \u0438 ** \u0432\u044B\u0434\u0435\u043B\u0435\u043D\u0438\u0435 ** \u043A \u0435\u0434\u0438\u043D\u043E\u043C\u0443 \u0432\u0438\u0434\u0443",
      "\u2610 \u041F\u0440\u0435\u043E\u0431\u0440\u0430\u0437\u0443\u0435\u0442 \u0447\u0435\u043A\u0431\u043E\u043A\u0441\u044B \u0432 \u0437\u0430\u0434\u0430\u0447\u0438 Markdown",
      "",
      "##### \u0421\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u0435",
      "| \u0424\u0443\u043D\u043A\u0446\u0438\u044F | \u0421\u0442\u0430\u0442\u0443\u0441",
      "| ---",
      "| \u041E\u0444\u043B\u0430\u0439\u043D | \u0413\u043E\u0442\u043E\u0432\u043E |",
      "",
      "| \u0417\u0430\u0449\u0438\u0442\u0430 \u043A\u043E\u0434\u0430 | \u0413\u043E\u0442\u043E\u0432\u043E |",
      "",
      "\u0421\u0441\u044B\u043B\u043A\u0430: [\u0420\u0443\u043A\u043E\u0432\u043E\u0434\u0441\u0442\u0432\u043E](https://example.com/guide?id=42&utm_source=chat&fbclid=xyz#top)",
      "",
      "\u0424\u043E\u0440\u043C\u0443\u043B\u0430 $E = m c^2$ \u0438 `const  x  =  1;` \u043D\u0435 \u0438\u0437\u043C\u0435\u043D\u044F\u044E\u0442\u0441\u044F.",
      "",
      "```python",
      "# \u0411\u043B\u043E\u043A\u0438 \u043A\u043E\u0434\u0430 \u043F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E \u0437\u0430\u0449\u0438\u0449\u0435\u043D\u044B",
      'url = "https://example.com/?utm_source=keep"',
      "```"
    ].join("\n")
  }
};
function resolveLocale(settingLanguage, getObsidianLanguage) {
  if (settingLanguage && settingLanguage !== "auto" && SUPPORTED_LOCALES.includes(settingLanguage)) {
    return settingLanguage;
  }
  let raw = "";
  if (typeof getObsidianLanguage === "function") {
    try {
      raw = String(getObsidianLanguage() || "");
    } catch {
      raw = "";
    }
  }
  if (!raw && typeof navigator !== "undefined" && navigator.language) {
    raw = String(navigator.language);
  }
  const lower = raw.toLowerCase();
  if (lower.startsWith("ja")) return "ja";
  if (lower.startsWith("zh")) return "zh";
  if (lower.startsWith("de")) return "de";
  if (lower.startsWith("ru")) return "ru";
  return "en";
}
function getLocaleBundle(settingLanguage, getObsidianLanguage) {
  const locale = resolveLocale(settingLanguage, getObsidianLanguage);
  return {
    locale,
    t: MESSAGES[locale] || MESSAGES.en,
    sample: SAMPLE_DATA[locale] || SAMPLE_DATA.en
  };
}

// src/protected-regions.js
var SENTINEL_START = "\uE000";
var SENTINEL_END = "\uE001";
var SENTINEL_REGEX = /\uE000PD([BI])(\d+)\uE001/g;
var BLOCK_SENTINEL_LINE_REGEX = /^\s*\uE000PDB\d+\uE001\s*$/;
function isEscaped(text, idx) {
  let backslashes = 0;
  let pos = idx - 1;
  while (pos >= 0 && text[pos] === "\\") {
    backslashes += 1;
    pos -= 1;
  }
  return backslashes % 2 === 1;
}
function tryMatchFrontmatter(text, idx) {
  if (idx !== 0) return -1;
  const openMatch = text.match(/^---[ \t]*\r?\n/);
  if (!openMatch) return -1;
  let pos = openMatch[0].length;
  while (pos < text.length) {
    const nextNl = text.indexOf("\n", pos);
    const lineEnd = nextNl === -1 ? text.length : nextNl;
    const rawLine = text.slice(pos, lineEnd).replace(/\r$/, "");
    if (rawLine === "---" || rawLine === "...") {
      return nextNl === -1 ? text.length : nextNl + 1;
    }
    if (nextNl === -1) break;
    pos = nextNl + 1;
  }
  return -1;
}
function tryMatchFencedCode(text, idx) {
  if (idx > 0 && text[idx - 1] !== "\n") return -1;
  const lineEndIdx = text.indexOf("\n", idx);
  const firstLine = text.slice(idx, lineEndIdx === -1 ? text.length : lineEndIdx).replace(/\r$/, "");
  const openMatch = firstLine.match(/^([ \t]{0,3})(`{3,}|~{3,})(.*)$/);
  if (!openMatch) return -1;
  const fenceChar = openMatch[2][0];
  const fenceLen = openMatch[2].length;
  if (fenceChar === "`" && openMatch[3].includes("`")) return -1;
  if (lineEndIdx === -1) return text.length;
  let pos = lineEndIdx + 1;
  const closeRegex = new RegExp(`^[ \\t]{0,3}${fenceChar}{${fenceLen},}[ \\t]*$`);
  while (pos < text.length) {
    const nl = text.indexOf("\n", pos);
    const rawLine = text.slice(pos, nl === -1 ? text.length : nl).replace(/\r$/, "");
    if (closeRegex.test(rawLine)) {
      return nl === -1 ? text.length : nl;
    }
    if (nl === -1) break;
    pos = nl + 1;
  }
  return text.length;
}
function tryMatchDisplayMath(text, idx) {
  if (text[idx] !== "$" || text[idx + 1] !== "$" || isEscaped(text, idx)) return -1;
  const atLineStart = idx === 0 || text[idx - 1] === "\n" || /^[ \t]*$/.test(text.slice(text.lastIndexOf("\n", idx - 1) + 1, idx));
  let pos = idx + 2;
  while (pos < text.length - 1) {
    if (text[pos] === "$" && text[pos + 1] === "$" && !isEscaped(text, pos)) {
      const end = pos + 2;
      const body = text.slice(idx + 2, pos);
      const isMultiLine = body.includes("\n");
      return { end, isBlock: atLineStart && isMultiLine };
    }
    pos += 1;
  }
  return -1;
}
function tryMatchInlineCode(text, idx) {
  if (text[idx] !== "`" || isEscaped(text, idx)) return -1;
  let ticks = 0;
  while (idx + ticks < text.length && text[idx + ticks] === "`") {
    ticks += 1;
  }
  let pos = idx + ticks;
  while (pos < text.length) {
    if (text[pos] === "\n" && text[pos + 1] === "\n") return -1;
    if (text[pos] === "`") {
      let run = 0;
      while (pos + run < text.length && text[pos + run] === "`") {
        run += 1;
      }
      if (run === ticks) {
        return pos + run;
      }
      pos += run;
      continue;
    }
    pos += 1;
  }
  return -1;
}
function looksLikeInlineMathBody(body) {
  if (!body || !body.trim()) return false;
  if (/^\s/.test(body) || /\s$/.test(body)) return false;
  if (/^\d[\d,.]*(?:\s+\w+|\s*$)/.test(body) && !/[\\^_{}=+\-*/<>]/.test(body)) {
    return false;
  }
  return true;
}
function tryMatchInlineMath(text, idx) {
  if (text[idx] !== "$" || text[idx + 1] === "$" || isEscaped(text, idx)) return -1;
  if (idx + 1 >= text.length || /\s/.test(text[idx + 1])) return -1;
  let pos = idx + 1;
  while (pos < text.length) {
    const ch = text[pos];
    if (ch === "\n") return -1;
    if (ch === "$" && !isEscaped(text, pos)) {
      if (text[pos + 1] === "$") return -1;
      const body = text.slice(idx + 1, pos);
      if (looksLikeInlineMathBody(body)) {
        return pos + 1;
      }
      return -1;
    }
    pos += 1;
  }
  return -1;
}
function extractProtectedRegions(inputText) {
  const text = String(inputText || "");
  const regions = [];
  const stats = {
    total: 0,
    frontmatter: 0,
    codeBlocks: 0,
    inlineCode: 0,
    mathBlocks: 0,
    inlineMath: 0
  };
  let out = "";
  let i = 0;
  const pushRegion = (kind, raw, isBlock) => {
    const index = regions.length;
    const token = `${SENTINEL_START}PD${isBlock ? "B" : "I"}${index}${SENTINEL_END}`;
    regions.push({ index, kind, raw, token, isBlock });
    stats.total += 1;
    if (kind === "frontmatter") stats.frontmatter += 1;
    else if (kind === "code-block") stats.codeBlocks += 1;
    else if (kind === "inline-code") stats.inlineCode += 1;
    else if (kind === "math-block") stats.mathBlocks += 1;
    else if (kind === "inline-math") stats.inlineMath += 1;
    out += token;
  };
  const fmEnd = tryMatchFrontmatter(text, 0);
  if (fmEnd > 0) {
    pushRegion("frontmatter", text.slice(0, fmEnd), true);
    if (text[fmEnd - 1] === "\n") {
      regions[regions.length - 1].raw = text.slice(0, fmEnd - 1);
      out += "\n";
    }
    i = fmEnd;
  }
  while (i < text.length) {
    const codeEnd = tryMatchFencedCode(text, i);
    if (codeEnd > i) {
      pushRegion("code-block", text.slice(i, codeEnd), true);
      i = codeEnd;
      continue;
    }
    if (text[i] === "$" && text[i + 1] === "$") {
      const dm = tryMatchDisplayMath(text, i);
      if (dm !== -1) {
        pushRegion("math-block", text.slice(i, dm.end), dm.isBlock);
        i = dm.end;
        continue;
      }
    }
    if (text[i] === "`") {
      const icEnd = tryMatchInlineCode(text, i);
      if (icEnd > i) {
        pushRegion("inline-code", text.slice(i, icEnd), false);
        i = icEnd;
        continue;
      }
    }
    if (text[i] === "$") {
      const imEnd = tryMatchInlineMath(text, i);
      if (imEnd > i) {
        pushRegion("inline-math", text.slice(i, imEnd), false);
        i = imEnd;
        continue;
      }
    }
    out += text[i];
    i += 1;
  }
  return {
    maskedText: out,
    regions,
    stats
  };
}
function restoreProtectedRegions(maskedText, regions) {
  if (!regions || regions.length === 0) return maskedText;
  return String(maskedText).replace(SENTINEL_REGEX, (full, _type, idxStr) => {
    const idx = Number(idxStr);
    return regions[idx] ? regions[idx].raw : full;
  });
}
function hasSentinel(text) {
  return typeof text === "string" && text.includes(SENTINEL_START);
}

// src/language-detect.js
var HIRAGANA_RE = /[\u3040-\u309F]/;
var KATAKANA_RE = /[\u30A0-\u30FF\u31F0-\u31FF\uFF66-\uFF9F]/;
var HANZI_RE = /[\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF]/;
var CJK_CHAR_RE = /[\u3040-\u309F\u30A0-\u30FF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF\u3005\u30FC]/;
var CJK_PUNCT_RE = /[。、！？，；：・「」『』（）【】《》〈〉〔〕〜～…‥]/;
var LATIN_OR_DIGIT_RE = /[A-Za-z0-9]/;
var SENTENCE_END_RE = /[。！？.!?]/;
function isHanzi(ch) {
  return Boolean(ch) && HANZI_RE.test(ch);
}
function isCjkChar(ch) {
  return Boolean(ch) && CJK_CHAR_RE.test(ch);
}
function isCjkPunct(ch) {
  return Boolean(ch) && CJK_PUNCT_RE.test(ch);
}
function isLatinOrDigit(ch) {
  return Boolean(ch) && LATIN_OR_DIGIT_RE.test(ch);
}
function isSentenceEnd(ch) {
  return Boolean(ch) && SENTENCE_END_RE.test(ch);
}
function detectLanguageProfile(text) {
  const clean = String(text || "").replace(SENTINEL_REGEX, "");
  let kana = 0;
  let hanzi = 0;
  let latin = 0;
  for (let i = 0; i < clean.length; i += 1) {
    const ch = clean[i];
    if (HIRAGANA_RE.test(ch) || KATAKANA_RE.test(ch)) {
      kana += 1;
    } else if (HANZI_RE.test(ch)) {
      hanzi += 1;
    } else if (ch >= "A" && ch <= "Z" || ch >= "a" && ch <= "z") {
      latin += 1;
    }
  }
  const cjk = kana + hanzi;
  let detected = "en";
  if (kana >= 2 || kana >= 1 && cjk >= 3) {
    detected = "ja";
  } else if (hanzi >= 3 && kana === 0) {
    detected = "zh";
  } else if (latin > 0) {
    detected = "en";
  } else if (hanzi > 0) {
    detected = "zh";
  }
  return {
    detected,
    counts: { kana, hanzi, cjk, latin }
  };
}

// src/url-cleaner.js
var TRACKING_PREFIXES = [
  "utm_",
  "pk_",
  "mtm_",
  "matomo_",
  "hsa_",
  "mc_",
  "oly_",
  "vero_",
  "pf_rd_",
  "pd_rd_",
  "sc_",
  "wt.",
  "fb_action_",
  "ga_",
  "_ga",
  "guce_",
  "__hs",
  "_hs"
];
var TRACKING_EXACT = /* @__PURE__ */ new Set([
  "fbclid",
  "gclid",
  "gclsrc",
  "dclid",
  "gbraid",
  "wbraid",
  "msclkid",
  "twclid",
  "ttclid",
  "li_fat_id",
  "igshid",
  "igsh",
  "yclid",
  "wickedid",
  "mkt_tok",
  "hsctatracking",
  "hsformkey",
  "ref_src",
  "ref_url",
  "ref",
  "ref_",
  "spm",
  "scm",
  "guccounter",
  "ocid",
  "cvid",
  "si",
  "pp",
  "feature",
  "fb_source",
  "fb_ref",
  "trk",
  "trkinfo",
  "lipi",
  "midtoken",
  "midemail",
  "otptoken",
  "share_id",
  "share_token",
  "ad_id",
  "adset_id",
  "campaign_id",
  "click_id",
  "clickid",
  "aff_id",
  "affiliate_id",
  "partner_id",
  "icid",
  "cmpid",
  "ncid",
  "sr_share",
  "sxsrf",
  "sca_esv",
  "gs_lcrp",
  "aqs",
  "sourceid",
  "rlz",
  "ved",
  "ei",
  "dib",
  "dib_tag",
  "sp_csd",
  "crid",
  "_gl"
]);
var AMAZON_HOST_RE = /(^|\.)amazon\.[a-z.]+$/i;
var TWITTER_HOST_RE = /(^|\.)(twitter|x)\.com$/i;
var GOOGLE_HOST_RE = /(^|\.)google\.[a-z.]+$/i;
function isTrackingParam(key, hostname) {
  const lower = key.toLowerCase();
  if (TRACKING_EXACT.has(lower)) return true;
  for (const prefix of TRACKING_PREFIXES) {
    if (lower.startsWith(prefix)) return true;
  }
  if (TWITTER_HOST_RE.test(hostname) && (lower === "s" || lower === "t")) {
    return true;
  }
  if (AMAZON_HOST_RE.test(hostname) && (lower === "tag" || lower === "qid" || lower === "sr" || lower === "psc")) {
    return true;
  }
  if (GOOGLE_HOST_RE.test(hostname) && (lower === "oq" || lower === "uact" || lower === "bih" || lower === "biw")) {
    return true;
  }
  return false;
}
function splitTrailingUrlPunctuation(raw) {
  let url = raw;
  let suffix = "";
  while (url.length > 0) {
    const last = url[url.length - 1];
    if (/[.,;:!?。、！？』」》】〉"'’”]/.test(last)) {
      suffix = last + suffix;
      url = url.slice(0, -1);
      continue;
    }
    if (last === ")") {
      const opens = (url.match(/\(/g) || []).length;
      const closes = (url.match(/\)/g) || []).length;
      if (closes > opens) {
        suffix = last + suffix;
        url = url.slice(0, -1);
        continue;
      }
    }
    if (last === "]") {
      const opens = (url.match(/\[/g) || []).length;
      const closes = (url.match(/\]/g) || []).length;
      if (closes > opens) {
        suffix = last + suffix;
        url = url.slice(0, -1);
        continue;
      }
    }
    break;
  }
  return { url, suffix };
}
function cleanTrackingUrl(rawUrl) {
  if (!rawUrl || !rawUrl.includes("?")) {
    return { cleanedUrl: rawUrl, removedParams: [] };
  }
  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return { cleanedUrl: rawUrl, removedParams: [] };
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    return { cleanedUrl: rawUrl, removedParams: [] };
  }
  const hostname = parsed.hostname.toLowerCase();
  const kept = [];
  const removedParams = [];
  for (const [key, value] of parsed.searchParams.entries()) {
    if (isTrackingParam(key, hostname)) {
      removedParams.push(key);
    } else {
      kept.push([key, value]);
    }
  }
  if (removedParams.length === 0) {
    return { cleanedUrl: rawUrl, removedParams: [] };
  }
  const nextSearch = new URLSearchParams();
  for (const [k, v] of kept) {
    nextSearch.append(k, v);
  }
  const base = `${parsed.origin}${parsed.pathname}`;
  const queryStr = nextSearch.toString();
  const cleanedUrl = `${base}${queryStr ? `?${queryStr}` : ""}${parsed.hash}`;
  return { cleanedUrl, removedParams };
}
function findUrlEdits(text) {
  const edits = [];
  const mdLinkSpans = [];
  const mdLinkRe = /(!?\[[^\]\n]*\]\()(\s*)(https?:\/\/[^\s)<>]+)(\s*(?:"[^"]*"|'[^']*')?\))/g;
  let m;
  while ((m = mdLinkRe.exec(text)) !== null) {
    const rawUrl = m[3];
    if (hasSentinel(rawUrl)) continue;
    const urlStart = m.index + m[1].length + m[2].length;
    const urlEnd = urlStart + rawUrl.length;
    mdLinkSpans.push([m.index, m.index + m[0].length]);
    const { cleanedUrl, removedParams } = cleanTrackingUrl(rawUrl);
    if (removedParams.length > 0 && cleanedUrl !== rawUrl) {
      edits.push({
        ruleId: "clean-urls",
        subtype: "markdown-link",
        start: urlStart,
        end: urlEnd,
        before: rawUrl,
        after: cleanedUrl,
        isCandidate: false,
        detail: removedParams.join(", ")
      });
    }
  }
  const bareUrlRe = /https?:\/\/[^\s<>()[\]"'\uE000\uE001]+(?:\([^\s<>()]*\)[^\s<>()[\]"'\uE000\uE001]*)*/g;
  while ((m = bareUrlRe.exec(text)) !== null) {
    const start = m.index;
    const end = start + m[0].length;
    const insideMd = mdLinkSpans.some(([s, e]) => start >= s && end <= e);
    if (insideMd) continue;
    const { url, suffix } = splitTrailingUrlPunctuation(m[0]);
    if (!url || hasSentinel(url)) continue;
    const { cleanedUrl, removedParams } = cleanTrackingUrl(url);
    if (removedParams.length > 0 && cleanedUrl !== url) {
      edits.push({
        ruleId: "clean-urls",
        subtype: "bare-url",
        start,
        end: end - suffix.length,
        before: url,
        after: cleanedUrl,
        isCandidate: false,
        detail: removedParams.join(", ")
      });
    }
  }
  edits.sort((a, b) => a.start - b.start);
  return edits;
}

// src/table-repair.js
function splitMarkdownCells(line) {
  let trimmed = line.trim();
  if (trimmed.startsWith("|")) trimmed = trimmed.slice(1);
  if (trimmed.endsWith("|") && !trimmed.endsWith("\\|")) {
    trimmed = trimmed.slice(0, -1);
  }
  const cells = [];
  let current = "";
  let inWiki = false;
  for (let i = 0; i < trimmed.length; i += 1) {
    const ch = trimmed[i];
    if (ch === "\\" && i + 1 < trimmed.length && trimmed[i + 1] === "|") {
      current += "\\|";
      i += 1;
      continue;
    }
    if (ch === "[" && trimmed[i + 1] === "[") {
      inWiki = true;
      current += "[[";
      i += 1;
      continue;
    }
    if (inWiki && ch === "]" && trimmed[i + 1] === "]") {
      inWiki = false;
      current += "]]";
      i += 1;
      continue;
    }
    if (ch === "|" && !inWiki) {
      cells.push(current.trim());
      current = "";
      continue;
    }
    current += ch;
  }
  cells.push(current.trim());
  return cells;
}
function countTablePipes(line) {
  let count = 0;
  let inWiki = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === "\\" && line[i + 1] === "|") {
      i += 1;
      continue;
    }
    if (ch === "[" && line[i + 1] === "[") {
      inWiki = true;
      i += 1;
      continue;
    }
    if (inWiki && ch === "]" && line[i + 1] === "]") {
      inWiki = false;
      i += 1;
      continue;
    }
    if (ch === "|" && !inWiki) {
      count += 1;
    }
  }
  return count;
}
function isSeparatorCell(cell) {
  return /^:?-{2,}:?$/.test(cell.trim()) || /^:?-$/.test(cell.trim());
}
function isSeparatorLine(line) {
  const trimmed = line.trim();
  if (!trimmed || !trimmed.includes("-")) return false;
  if (!trimmed.includes("|") && !/^:?-{3,}:?$/.test(trimmed)) return false;
  const cells = splitMarkdownCells(trimmed);
  if (cells.length === 0) return false;
  return cells.every((c) => c === "" || isSeparatorCell(c)) && cells.some((c) => isSeparatorCell(c));
}
function isPipeTableRowCandidate(line) {
  const trimmed = line.trim();
  if (!trimmed || BLOCK_SENTINEL_LINE_REGEX.test(trimmed)) return false;
  if (/^#{1,6}\s/.test(trimmed)) return false;
  if (/^>\s/.test(trimmed)) return false;
  const pipes = countTablePipes(trimmed);
  if (pipes === 0) return false;
  if (trimmed.startsWith("|")) return true;
  if (pipes >= 2) return true;
  return false;
}
function isSinglePipeRow(line) {
  const trimmed = line.trim();
  if (!trimmed || BLOCK_SENTINEL_LINE_REGEX.test(trimmed)) return false;
  if (/^#{1,6}\s/.test(trimmed) || /^>\s/.test(trimmed)) return false;
  return countTablePipes(trimmed) === 1;
}
function normalizeAlignment(cell) {
  const t = (cell || "").trim();
  if (!isSeparatorCell(t)) return "---";
  const left = t.startsWith(":");
  const right = t.endsWith(":");
  if (left && right) return ":---:";
  if (left) return ":---";
  if (right) return "---:";
  return "---";
}
function buildNormalizedTable(rawRows) {
  const parsed = rawRows.map((row) => ({
    raw: row,
    isSep: isSeparatorLine(row),
    cells: splitMarkdownCells(row)
  }));
  let sepIdx = parsed.findIndex((r, idx) => idx > 0 && r.isSep);
  const dataRows = parsed.filter((_, idx) => idx !== sepIdx);
  if (dataRows.length === 0) return null;
  let colCount = 0;
  for (const r of dataRows) {
    if (r.cells.length > colCount) colCount = r.cells.length;
  }
  if (sepIdx !== -1 && parsed[sepIdx].cells.length > colCount) {
    colCount = parsed[sepIdx].cells.length;
  }
  if (colCount < 2) return null;
  const alignments = [];
  for (let c = 0; c < colCount; c += 1) {
    const sepCell = sepIdx !== -1 ? parsed[sepIdx].cells[c] : "";
    alignments.push(normalizeAlignment(sepCell));
  }
  const formatRow = (cells) => {
    const padded = [];
    for (let c = 0; c < colCount; c += 1) {
      padded.push(cells[c] !== void 0 ? cells[c] : "");
    }
    return `| ${padded.join(" | ")} |`;
  };
  const outLines = [];
  outLines.push(formatRow(dataRows[0].cells));
  outLines.push(`| ${alignments.join(" | ")} |`);
  for (let r = 1; r < dataRows.length; r += 1) {
    outLines.push(formatRow(dataRows[r].cells));
  }
  return outLines.join("\n");
}
function isTsvRowCandidate(line) {
  if (!line || !line.includes("	")) return false;
  if (BLOCK_SENTINEL_LINE_REGEX.test(line)) return false;
  if (/^\s*([-*+]|\d+\.)\s/.test(line)) return false;
  const trimmed = line.trim();
  if (!trimmed.includes("	")) return false;
  const parts = trimmed.split(/\t+/).map((p) => p.trim());
  return parts.length >= 2 && parts.some((p) => p.length > 0);
}
function findTableEdits(text) {
  const lines = text.split("\n");
  const lineOffsets = [];
  let offset = 0;
  for (let i2 = 0; i2 < lines.length; i2 += 1) {
    lineOffsets.push(offset);
    offset += lines[i2].length + 1;
  }
  const edits = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const startsPipeTable = isPipeTableRowCandidate(line) || isSinglePipeRow(line) && (i + 1 < lines.length && isSeparatorLine(lines[i + 1]) || i + 1 < lines.length && lines[i + 1].trim() === "" && i + 2 < lines.length && isSeparatorLine(lines[i + 2]) || i + 1 < lines.length && isSinglePipeRow(lines[i + 1]) && i + 2 < lines.length && isSinglePipeRow(lines[i + 2]));
    if (startsPipeTable) {
      const startLine = i;
      let endLine = i;
      const nonEmptyRows = [lines[i]];
      let j = i + 1;
      while (j < lines.length) {
        const curr = lines[j];
        if (isPipeTableRowCandidate(curr) || isSeparatorLine(curr) || isSinglePipeRow(curr)) {
          nonEmptyRows.push(curr);
          endLine = j;
          j += 1;
          continue;
        }
        if (curr.trim() === "" && j + 1 < lines.length && (isPipeTableRowCandidate(lines[j + 1]) || isSeparatorLine(lines[j + 1]) || isSinglePipeRow(lines[j + 1]))) {
          j += 1;
          continue;
        }
        break;
      }
      if (nonEmptyRows.length >= 2) {
        const hasSep = nonEmptyRows.some((r) => isSeparatorLine(r));
        const allMultiPipe = nonEmptyRows.every((r) => countTablePipes(r) >= 2 || r.trim().startsWith("|"));
        if (hasSep || allMultiPipe) {
          const blockStart = lineOffsets[startLine];
          const blockEnd = lineOffsets[endLine] + lines[endLine].length;
          const before = text.slice(blockStart, blockEnd);
          const repaired = buildNormalizedTable(nonEmptyRows);
          if (repaired && repaired !== before) {
            edits.push({
              ruleId: "repair-tables",
              subtype: "markdown-table",
              start: blockStart,
              end: blockEnd,
              before,
              after: repaired,
              isCandidate: false,
              detail: `${nonEmptyRows.length} rows`
            });
          }
          i = endLine + 1;
          continue;
        }
      }
    }
    if (isTsvRowCandidate(line) && !hasSentinel(line)) {
      const firstCols = line.trim().split(/\t+/).length;
      if (firstCols >= 2) {
        let endLine = i;
        const rows = [line.trim().split(/\t+/).map((c) => c.trim())];
        let j = i + 1;
        while (j < lines.length && isTsvRowCandidate(lines[j]) && !hasSentinel(lines[j])) {
          const cols = lines[j].trim().split(/\t+/).map((c) => c.trim());
          if (Math.abs(cols.length - firstCols) <= 1) {
            rows.push(cols);
            endLine = j;
            j += 1;
          } else {
            break;
          }
        }
        if (rows.length >= 2) {
          const maxCols = Math.max(...rows.map((r) => r.length));
          const sep = `| ${Array(maxCols).fill("---").join(" | ")} |`;
          const mdLines = rows.map((r) => {
            const padded = [...r];
            while (padded.length < maxCols) padded.push("");
            return `| ${padded.join(" | ")} |`;
          });
          mdLines.splice(1, 0, sep);
          const blockStart = lineOffsets[i];
          const blockEnd = lineOffsets[endLine] + lines[endLine].length;
          const before = text.slice(blockStart, blockEnd);
          const after = mdLines.join("\n");
          if (after !== before) {
            edits.push({
              ruleId: "repair-tables",
              subtype: "tsv-table",
              start: blockStart,
              end: blockEnd,
              before,
              after,
              isCandidate: true,
              detail: `TSV \u2192 ${rows.length}\xD7${maxCols}`
            });
          }
          i = endLine + 1;
          continue;
        }
      }
    }
    i += 1;
  }
  return edits;
}

// src/repair-rules.js
function computeLineMap(text) {
  const lines = text.split("\n");
  const offsets = new Array(lines.length);
  let pos = 0;
  for (let i = 0; i < lines.length; i += 1) {
    offsets[i] = pos;
    pos += lines[i].length + 1;
  }
  return { lines, offsets };
}
function offsetToLineNumber(offsets, pos) {
  let lo = 0;
  let hi = offsets.length - 1;
  while (lo <= hi) {
    const mid = lo + hi >> 1;
    if (offsets[mid] <= pos) {
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  return Math.max(1, hi + 1);
}
function filterNonOverlappingEdits(edits) {
  if (edits.length <= 1) return edits;
  const sorted = [...edits].sort((a, b) => a.start - b.start || b.end - b.start - (a.end - a.start));
  const result = [];
  let cursor = -1;
  for (const edit of sorted) {
    if (edit.start >= cursor) {
      result.push(edit);
      cursor = edit.end;
    }
  }
  return result;
}
function applyEdits(text, edits) {
  if (!edits || edits.length === 0) return text;
  const clean = filterNonOverlappingEdits(edits);
  let out = "";
  let pos = 0;
  for (const e of clean) {
    out += text.slice(pos, e.start);
    out += e.after;
    pos = e.end;
  }
  out += text.slice(pos);
  return out;
}
var LIGATURE_MAP = {
  "\uFB00": "ff",
  "\uFB01": "fi",
  "\uFB02": "fl",
  "\uFB03": "ffi",
  "\uFB04": "ffl",
  "\uFB05": "st",
  "\uFB06": "st"
};
var HTML_ENTITY_MAP = {
  "&nbsp;": " ",
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'",
  "&apos;": "'",
  "&mdash;": "\u2014",
  "&ndash;": "\u2013"
};
function findBrokenBoldEditsOnLine(line, lineOffset) {
  const edits = [];
  let pos = 0;
  while (pos < line.length - 3) {
    const open = line.indexOf("**", pos);
    if (open === -1) break;
    if (line[open + 2] === "*") {
      pos = open + 3;
      continue;
    }
    const close = line.indexOf("**", open + 2);
    if (close === -1) break;
    if (line[close + 2] === "*") {
      pos = close + 3;
      continue;
    }
    const inner = line.slice(open + 2, close);
    if (inner.length > 0 && inner.trim().length > 0 && !inner.includes("\n") && !hasSentinel(inner)) {
      const trimmed = inner.trim();
      if (trimmed !== inner) {
        edits.push({
          ruleId: "word-formatting",
          subtype: "broken-bold",
          start: lineOffset + open,
          end: lineOffset + close + 2,
          before: `**${inner}**`,
          after: `**${trimmed}**`,
          isCandidate: false,
          detail: "**bold**"
        });
      }
    }
    pos = close + 2;
  }
  return edits;
}
function findWordFormattingEdits(text, options = {}) {
  const edits = [];
  const normalizeQuotes = options.normalizeQuotes !== false;
  const invisibleRe = /[\u200B\u200C\u200D\uFEFF\u00AD]+/g;
  let m;
  while ((m = invisibleRe.exec(text)) !== null) {
    edits.push({
      ruleId: "word-formatting",
      subtype: "invisible-chars",
      start: m.index,
      end: m.index + m[0].length,
      before: m[0],
      after: "",
      isCandidate: false,
      detail: "zero-width"
    });
  }
  const ctrlBreakRe = /[\u000B\u000C]+/g;
  while ((m = ctrlBreakRe.exec(text)) !== null) {
    edits.push({
      ruleId: "word-formatting",
      subtype: "control-break",
      start: m.index,
      end: m.index + m[0].length,
      before: m[0],
      after: "\n",
      isCandidate: false,
      detail: "form-feed"
    });
  }
  const nbspRe = /[\u00A0\u202F\u2009]+/g;
  while ((m = nbspRe.exec(text)) !== null) {
    edits.push({
      ruleId: "word-formatting",
      subtype: "nbsp",
      start: m.index,
      end: m.index + m[0].length,
      before: m[0],
      after: " ".repeat(m[0].length),
      isCandidate: false,
      detail: "NBSP"
    });
  }
  const ligatureRe = /[\uFB00-\uFB06]/g;
  while ((m = ligatureRe.exec(text)) !== null) {
    const rep = LIGATURE_MAP[m[0]];
    if (rep) {
      edits.push({
        ruleId: "word-formatting",
        subtype: "ligature",
        start: m.index,
        end: m.index + 1,
        before: m[0],
        after: rep,
        isCandidate: false,
        detail: `${m[0]} \u2192 ${rep}`
      });
    }
  }
  const puaBulletRe = /^([ \t]*)[\uF0B7\uF0A7\uF0D8\uF076\uF0FC\uF0A8][ \t]*/gm;
  while ((m = puaBulletRe.exec(text)) !== null) {
    edits.push({
      ruleId: "word-formatting",
      subtype: "word-bullet",
      start: m.index,
      end: m.index + m[0].length,
      before: m[0],
      after: `${m[1]}- `,
      isCandidate: false,
      detail: "Word symbol bullet"
    });
  }
  const brRe = /<br\s*\/?>/gi;
  while ((m = brRe.exec(text)) !== null) {
    edits.push({
      ruleId: "word-formatting",
      subtype: "html-br",
      start: m.index,
      end: m.index + m[0].length,
      before: m[0],
      after: "\n",
      isCandidate: false,
      detail: "<br>"
    });
  }
  const entityRe = /&(?:nbsp|amp|lt|gt|quot|apos|mdash|ndash|#39);/gi;
  while ((m = entityRe.exec(text)) !== null) {
    const rep = HTML_ENTITY_MAP[m[0].toLowerCase()];
    if (rep !== void 0) {
      edits.push({
        ruleId: "word-formatting",
        subtype: "html-entity",
        start: m.index,
        end: m.index + m[0].length,
        before: m[0],
        after: rep,
        isCandidate: false,
        detail: m[0]
      });
    }
  }
  if (normalizeQuotes) {
    const quoteRe = /[“”‘’]/g;
    while ((m = quoteRe.exec(text)) !== null) {
      const rep = m[0] === "\u201C" || m[0] === "\u201D" ? '"' : "'";
      edits.push({
        ruleId: "word-formatting",
        subtype: "smart-quotes",
        start: m.index,
        end: m.index + 1,
        before: m[0],
        after: rep,
        isCandidate: false,
        detail: `${m[0]} \u2192 ${rep}`
      });
    }
  }
  const { lines, offsets } = computeLineMap(text);
  for (let i = 0; i < lines.length; i += 1) {
    if (lines[i].includes("**") && !BLOCK_SENTINEL_LINE_REGEX.test(lines[i])) {
      edits.push(...findBrokenBoldEditsOnLine(lines[i], offsets[i]));
    }
  }
  const excessBlankRe = /\n[ \t]*\n(?:[ \t]*\n)+/g;
  while ((m = excessBlankRe.exec(text)) !== null) {
    edits.push({
      ruleId: "word-formatting",
      subtype: "excess-blanks",
      start: m.index,
      end: m.index + m[0].length,
      before: m[0],
      after: "\n\n",
      isCandidate: false,
      detail: "blank lines"
    });
  }
  return filterNonOverlappingEdits(edits);
}
var DECORATED_PAGE_RE = /^[-–—|•·]\s*(\d{1,4})\s*[-–—|•·]$|^[\[(]\s*(\d{1,4})\s*[\])]$/;
var LABELED_PAGE_RE = /^(?:(?:page|pages|p\.|pp\.|pg\.|seite|стр\.?)\s*\d{1,4}(?:\s*(?:of|\/|-|–)\s*\d{1,4})?|第\s*\d{1,4}\s*[頁页ページ](?:\s*\/\s*共?\s*\d{1,4}\s*[頁页ページ]?)?|\d{1,4}\s*(?:ページ|頁|页))$/i;
var RATIO_PAGE_RE = /^(\d{1,4})\s+\/\s+(\d{1,4})$|^(\d{1,4})\/(\d{1,4})$/;
function isStandalonePageNumberLine(trimmed) {
  if (!trimmed || hasSentinel(trimmed)) return false;
  if (DECORATED_PAGE_RE.test(trimmed)) return true;
  if (LABELED_PAGE_RE.test(trimmed)) return true;
  const ratio = trimmed.match(RATIO_PAGE_RE);
  if (ratio) {
    const a = Number(ratio[1] || ratio[3]);
    const b = Number(ratio[2] || ratio[4]);
    const isSpaced = Boolean(ratio[1]);
    if (a >= 1 && b >= a && (isSpaced || b > 31)) return true;
  }
  if (/^\d{1,4}$/.test(trimmed)) {
    const num = Number(trimmed);
    if (num >= 1 && num <= 1500) return true;
  }
  return false;
}
function looksLikeHeadingCandidateAfterPage(str) {
  const s = (str || "").trim();
  if (s.length < 2 || s.length > 55) return false;
  if (BLOCK_SENTINEL_LINE_REGEX.test(s) || hasSentinel(s)) return false;
  if (/^#{1,6}\s|^[-*+•・]\s|^\d+[.)．]\s|^>\s|^\|/.test(s)) return false;
  if (/https?:\/\//i.test(s)) return false;
  if (/[。！？.!?、,;；]$/.test(s)) return false;
  const wordChars = s.match(/[A-Za-z\u3040-\u309F\u30A0-\u30FF\u3400-\u9FFF]/g) || [];
  return wordChars.length >= 2;
}
var UNIT_CONTINUATION_RE = /^(?:年|月|日|時|分|秒|回|個|件|名|人|円|ドル|万|億|%|％|px|pt|em|rem|cm|mm|km|kg|mg|GB|MB|KB|TB|ms|items?|days?|weeks?|months?|years?|hours?|minutes?|percent|points?|steps?|[.,、。:：)）\]】%％])/i;
var INLINE_PAGE_RE = /([。！？.!?])([ \t]+)((?:[-–—][ \t]*)?(?:(?:Page|p\.|P\.)[ \t]*\d{1,4}(?:[ \t]*(?:of|\/)[ \t]*\d{1,4})?|第[ \t]*\d{1,4}[ \t]*[頁页ページ]|\d{1,4}[ \t]*(?:ページ|頁|页)|\d{1,4})(?:[ \t]*[-–—])?)([ \t]+)([^\n]+)$/;
function findPageNumberEdits(text, ctx) {
  const { lines, offsets } = computeLineMap(text);
  const edits = [];
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    const trimmed = line.trim();
    if (!trimmed || BLOCK_SENTINEL_LINE_REGEX.test(trimmed)) continue;
    if (/^\|/.test(trimmed)) continue;
    if (isStandalonePageNumberLine(trimmed)) {
      const prevLine = i > 0 ? lines[i - 1].trim() : "";
      const nextLine = i + 1 < lines.length ? lines[i + 1].trim() : "";
      if (/^\d{1,4}$/.test(trimmed) && (/^\d{1,4}$/.test(prevLine) || /^\d{1,4}$/.test(nextLine))) {
        continue;
      }
      let prevIdx = i - 1;
      while (prevIdx >= 0 && lines[prevIdx].trim() === "") prevIdx -= 1;
      let nextIdx = i + 1;
      while (nextIdx < lines.length && lines[nextIdx].trim() === "") nextIdx += 1;
      const prevText = prevIdx >= 0 ? lines[prevIdx].trim() : "";
      const nextText = nextIdx < lines.length ? lines[nextIdx].trim() : "";
      const prevEndsSentence = prevText.length > 0 && isSentenceEnd(prevText[prevText.length - 1]);
      const nextLooksTitle = looksLikeHeadingCandidateAfterPage(nextText);
      let start = offsets[i];
      let end = offsets[i] + line.length;
      let replacement = "";
      if (i > 0 && i + 1 < lines.length) {
        start = offsets[i] - 1;
        end = offsets[i] + line.length + 1;
        if (prevEndsSentence && nextLooksTitle) {
          replacement = "\n\n";
          ctx.afterPageBreakTexts.add(nextText);
        } else if (prevLine === "" && nextLine === "") {
          replacement = "\n";
        } else if (prevLine === "" || nextLine === "") {
          replacement = "\n";
        } else {
          replacement = prevEndsSentence ? "\n\n" : "\n";
          if (nextLooksTitle) {
            ctx.afterPageBreakTexts.add(nextText);
          }
        }
      } else if (i === 0 && i + 1 < lines.length) {
        end = offsets[i] + line.length + 1;
        replacement = "";
      } else if (i > 0 && i === lines.length - 1) {
        start = offsets[i] - 1;
        replacement = "";
      }
      edits.push({
        ruleId: "page-numbers",
        subtype: "standalone-page",
        start,
        end,
        before: text.slice(start, end),
        after: replacement,
        isCandidate: true,
        detail: trimmed
      });
      continue;
    }
    if (/^#{1,6}\s|^[-*+•・]\s|^\d+[.)．]\s|^>\s/.test(trimmed)) continue;
    const inlineMatch = line.match(INLINE_PAGE_RE);
    if (inlineMatch) {
      const pageToken = inlineMatch[3].trim();
      const afterText = inlineMatch[5].trim();
      const isExplicitLabel = /Page|p\.|P\.|第|ページ|頁|页|[-–—]/i.test(pageToken);
      let valid = true;
      if (!isExplicitLabel) {
        const num = Number(pageToken);
        if (!Number.isFinite(num) || num < 1 || num > 1500) valid = false;
        if (UNIT_CONTINUATION_RE.test(afterText)) valid = false;
        if (!looksLikeHeadingCandidateAfterPage(afterText)) valid = false;
      } else if (afterText.length < 2) {
        valid = false;
      }
      if (valid) {
        const punctEnd = offsets[i] + inlineMatch.index + inlineMatch[1].length;
        const pageBlockEnd = punctEnd + inlineMatch[2].length + inlineMatch[3].length + inlineMatch[4].length;
        const shouldPromote = looksLikeHeadingCandidateAfterPage(afterText);
        if (shouldPromote) {
          ctx.afterPageBreakTexts.add(afterText);
        }
        edits.push({
          ruleId: "page-numbers",
          subtype: "inline-page",
          start: punctEnd,
          end: pageBlockEnd,
          before: text.slice(punctEnd, pageBlockEnd),
          after: "\n\n",
          isCandidate: true,
          detail: pageToken
        });
      }
    }
  }
  return filterNonOverlappingEdits(edits);
}
var STRUCTURAL_LINE_RE = /^\s*(?:#{1,6}\s|[•●○■□▪▫‣◦⁃➢➤★☆・☐☑☒]|[-*+–—－＊](?:\s|$)|(?:\d{1,3}|[０-９]{1,3})(?:[)．）]|\.(?:\s|[^\d./]))|\(\d{1,3}\)|（[0-9０-９]{1,3}）|>\s|\||---|___|\*\*\*|\[\^[^\]]+\]:)/;
var METADATA_KV_RE = /^[^:\n：]{1,24}[:：][ \t]+\S+/;
var CLOSING_SENTENCE_END_RE = /[。！？.!?][」』”）)"'】》]*$/;
function getJoinSeparator(prevTrimmed, nextTrimmed, language, panguSpacing) {
  const prevCh = prevTrimmed[prevTrimmed.length - 1];
  const nextCh = nextTrimmed[0];
  const prevIsCjk = isCjkChar(prevCh) || isCjkPunct(prevCh);
  const nextIsCjk = isCjkChar(nextCh) || isCjkPunct(nextCh);
  if (prevIsCjk && nextIsCjk) return "";
  if (prevIsCjk || nextIsCjk) {
    if (language === "zh" && panguSpacing && (isHanzi(prevCh) && isLatinOrDigit(nextCh) || isLatinOrDigit(prevCh) && isHanzi(nextCh))) {
      return " ";
    }
    return "";
  }
  return " ";
}
function findPdfLineBreakEdits(text, ctx, options = {}) {
  const { lines, offsets } = computeLineMap(text);
  const language = ctx.effectiveLanguage || "en";
  const panguSpacing = Boolean(options.panguSpacing);
  const edits = [];
  for (let i = 0; i < lines.length - 1; i += 1) {
    const curr = lines[i];
    const next = lines[i + 1];
    const currTrim = curr.trim();
    const nextTrim = next.trim();
    if (!currTrim || !nextTrim) continue;
    if (BLOCK_SENTINEL_LINE_REGEX.test(currTrim) || BLOCK_SENTINEL_LINE_REGEX.test(nextTrim)) continue;
    if (STRUCTURAL_LINE_RE.test(curr) || STRUCTURAL_LINE_RE.test(next)) continue;
    if (ctx.afterPageBreakTexts.has(currTrim) || ctx.afterPageBreakTexts.has(nextTrim)) continue;
    if (/^\*\*[^*\n]{2,60}\*\*[:：]?$/.test(currTrim) || /^\*\*[^*\n]{2,60}\*\*[:：]?$/.test(nextTrim)) continue;
    if (METADATA_KV_RE.test(currTrim) && METADATA_KV_RE.test(nextTrim)) continue;
    if (/[:：]$/.test(currTrim)) continue;
    const nlPos = offsets[i] + curr.length;
    const nextLeadingSpaces = next.length - next.trimStart().length;
    if (/[A-Za-z]{2,}-$/.test(currTrim) && /^[a-z]/.test(nextTrim)) {
      const trailingSpaces2 = curr.length - curr.trimEnd().length;
      const hyphenPos = nlPos - trailingSpaces2 - 1;
      const endPos2 = nlPos + 1 + nextLeadingSpaces;
      edits.push({
        ruleId: "pdf-linebreaks",
        subtype: "dehyphenate",
        start: hyphenPos,
        end: endPos2,
        before: text.slice(hyphenPos, endPos2),
        after: "",
        isCandidate: false,
        detail: "de-hyphenate"
      });
      continue;
    }
    if (CLOSING_SENTENCE_END_RE.test(currTrim)) continue;
    if (next.startsWith("\u3000")) continue;
    const trailingSpaces = curr.length - curr.trimEnd().length;
    const startPos = nlPos - trailingSpaces;
    const endPos = nlPos + 1 + nextLeadingSpaces;
    const sep = getJoinSeparator(currTrim, nextTrim, language, panguSpacing);
    edits.push({
      ruleId: "pdf-linebreaks",
      subtype: "join-line",
      start: startPos,
      end: endPos,
      before: text.slice(startPos, endPos),
      after: sep,
      isCandidate: false,
      detail: sep === "" ? "CJK join" : "space join"
    });
  }
  return filterNonOverlappingEdits(edits);
}
function normalizeListIndent(rawIndent) {
  if (!rawIndent) return "";
  let spaces = 0;
  for (let i = 0; i < rawIndent.length; i += 1) {
    spaces += rawIndent[i] === "	" ? 2 : 1;
  }
  const normalized = Math.round(spaces / 2) * 2;
  return " ".repeat(normalized);
}
function toHalfWidthDigits(str) {
  return str.replace(/[０-９]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 65248));
}
function findUnifyListsEdits(text, options = {}) {
  const { lines, offsets } = computeLineMap(text);
  const bullet = options.bulletStyle === "*" ? "*" : "-";
  const edits = [];
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    if (!line.trim() || BLOCK_SENTINEL_LINE_REGEX.test(line)) continue;
    if (/^\s*\|/.test(line)) continue;
    if (/^\s*(?:---|___|\*\*\*)\s*$/.test(line)) continue;
    const cbMatch = line.match(/^([ \t]*)([☐☑☒])[ \t]*(.+)$/);
    if (cbMatch) {
      const indent = normalizeListIndent(cbMatch[1]);
      const checked = cbMatch[2] !== "\u2610";
      const prefixEnd = offsets[i] + cbMatch[1].length + cbMatch[2].length + line.slice(cbMatch[1].length + 1).match(/^[ \t]*/)[0].length;
      const afterPrefix = `${indent}${bullet} [${checked ? "x" : " "}] `;
      edits.push({
        ruleId: "unify-lists",
        subtype: "checkbox",
        start: offsets[i],
        end: prefixEnd,
        before: text.slice(offsets[i], prefixEnd),
        after: afterPrefix,
        isCandidate: false,
        detail: checked ? "\u2611 \u2192 - [x]" : "\u2610 \u2192 - [ ]"
      });
      continue;
    }
    const uniBulletMatch = line.match(/^([ \t]*)([•●○■□▪▫‣◦⁃➢➤★☆・])([ \t]*)(.+)$/);
    if (uniBulletMatch) {
      const indent = normalizeListIndent(uniBulletMatch[1]);
      const prefixLen = uniBulletMatch[1].length + uniBulletMatch[2].length + uniBulletMatch[3].length;
      const afterPrefix = `${indent}${bullet} `;
      const beforePrefix = line.slice(0, prefixLen);
      if (beforePrefix !== afterPrefix) {
        edits.push({
          ruleId: "unify-lists",
          subtype: "unicode-bullet",
          start: offsets[i],
          end: offsets[i] + prefixLen,
          before: beforePrefix,
          after: afterPrefix,
          isCandidate: false,
          detail: `${uniBulletMatch[2]} \u2192 ${bullet}`
        });
      }
      continue;
    }
    const asciiBulletMatch = line.match(/^([ \t]*)([-*+–—－＊])([ \t]+)(.+)$/);
    if (asciiBulletMatch) {
      const rawIndent = asciiBulletMatch[1];
      const marker = asciiBulletMatch[2];
      const rawSpace = asciiBulletMatch[3];
      const indent = normalizeListIndent(rawIndent);
      const prefixLen = rawIndent.length + marker.length + rawSpace.length;
      const afterPrefix = `${indent}${bullet} `;
      const beforePrefix = line.slice(0, prefixLen);
      if (beforePrefix !== afterPrefix) {
        edits.push({
          ruleId: "unify-lists",
          subtype: "bullet-marker",
          start: offsets[i],
          end: offsets[i] + prefixLen,
          before: beforePrefix,
          after: afterPrefix,
          isCandidate: false,
          detail: `${marker} \u2192 ${bullet}`
        });
      }
      continue;
    }
    const numMatch = line.match(/^([ \t]*)([0-9０-９]{1,3})([）)．])([ \t]*)(.+)$/) || line.match(/^([ \t]*)[(（]([0-9０-９]{1,3})[)）]([ \t]*)(.+)$/) || line.match(/^([ \t]*)([0-9０-９]{1,3})(\.)([ \t]*)([^\s\d./].*)$/);
    if (numMatch) {
      let rawIndent;
      let rawNum;
      let content;
      let prefixLen;
      if (numMatch.length === 5) {
        rawIndent = numMatch[1];
        rawNum = numMatch[2];
        content = numMatch[4];
        prefixLen = line.length - content.length;
      } else {
        rawIndent = numMatch[1];
        rawNum = numMatch[2];
        content = numMatch[5];
        prefixLen = line.length - content.length;
      }
      const num = toHalfWidthDigits(rawNum);
      const indent = normalizeListIndent(rawIndent);
      const beforePrefix = line.slice(0, prefixLen);
      const afterPrefix = `${indent}${num}. `;
      if (beforePrefix !== afterPrefix) {
        edits.push({
          ruleId: "unify-lists",
          subtype: "numbered-list",
          start: offsets[i],
          end: offsets[i] + prefixLen,
          before: beforePrefix,
          after: afterPrefix,
          isCandidate: false,
          detail: `${beforePrefix.trim()} \u2192 ${num}.`
        });
      }
    }
  }
  return filterNonOverlappingEdits(edits);
}
function stripOuterBoldWrapper(title) {
  const t = title.trim();
  if (t.startsWith("**") && t.endsWith("**") && t.length > 4) {
    const inner = t.slice(2, -2);
    if (!inner.includes("**")) return inner.trim();
  }
  if (t.startsWith("__") && t.endsWith("__") && t.length > 4) {
    const inner = t.slice(2, -2);
    if (!inner.includes("__")) return inner.trim();
  }
  return t;
}
function findAiHeadingEdits(text, ctx, options = {}) {
  const { lines, offsets } = computeLineMap(text);
  const baseLevel = Number.isInteger(options.aiBaseHeadingLevel) ? options.aiBaseHeadingLevel : 2;
  const promoteBoldHeadings = options.promoteBoldHeadings !== false;
  const promoteLevel = baseLevel > 0 ? Math.min(6, Math.max(1, baseLevel)) : 2;
  const edits = [];
  const headings = [];
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    if (BLOCK_SENTINEL_LINE_REGEX.test(line)) continue;
    const m = line.match(/^(#{1,6})([ \t]+)(.+?)[ \t]*#*[ \t]*$/);
    if (m) {
      headings.push({
        lineIdx: i,
        rawLine: line,
        level: m[1].length,
        title: m[3].trim()
      });
    }
  }
  if (headings.length > 0) {
    const minLevel = Math.min(...headings.map((h) => h.level));
    const targetTop = baseLevel > 0 ? Math.min(6, Math.max(1, baseLevel)) : minLevel;
    const stack = [];
    for (const h of headings) {
      while (stack.length > 0 && stack[stack.length - 1].origLevel >= h.level) {
        stack.pop();
      }
      let normLevel;
      if (stack.length === 0) {
        normLevel = targetTop;
      } else {
        const parent = stack[stack.length - 1];
        const desired = Math.min(6, parent.normLevel + (h.level - parent.origLevel));
        normLevel = Math.min(6, Math.min(desired, parent.normLevel + 1));
      }
      stack.push({ origLevel: h.level, normLevel });
      const cleanedTitle = stripOuterBoldWrapper(h.title);
      const nextLine = `${"#".repeat(normLevel)} ${cleanedTitle}`;
      if (nextLine !== h.rawLine) {
        const reasons = [];
        if (normLevel !== h.level) reasons.push(`H${h.level} \u2192 H${normLevel}`);
        if (cleanedTitle !== h.title) reasons.push("strip bold");
        edits.push({
          ruleId: "ai-headings",
          subtype: "heading-level",
          start: offsets[h.lineIdx],
          end: offsets[h.lineIdx] + h.rawLine.length,
          before: h.rawLine,
          after: nextLine,
          isCandidate: false,
          detail: reasons.join(", ") || "heading"
        });
      }
    }
  }
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    const trimmed = line.trim();
    if (!trimmed || BLOCK_SENTINEL_LINE_REGEX.test(trimmed)) continue;
    if (/^#{1,6}\s|^[-*+]\s|^\d+\.\s|^>\s|^\|/.test(trimmed)) continue;
    if (ctx.afterPageBreakTexts.has(trimmed) && looksLikeHeadingCandidateAfterPage(trimmed)) {
      const nextLine = `${"#".repeat(promoteLevel)} ${trimmed}`;
      edits.push({
        ruleId: "ai-headings",
        subtype: "pdf-heading",
        start: offsets[i],
        end: offsets[i] + line.length,
        before: line,
        after: nextLine,
        isCandidate: true,
        detail: `H${promoteLevel} candidate`
      });
      continue;
    }
    if (promoteBoldHeadings) {
      const boldMatch = trimmed.match(/^\*\*([^*\n]{2,60})\*\*([:：])?$/);
      if (boldMatch) {
        const title = boldMatch[1].trim();
        const prevEmpty = i === 0 || lines[i - 1].trim() === "";
        const nextExists = i + 1 < lines.length;
        const nextLine = nextExists ? lines[i + 1].trim() : "";
        const surroundedOrLeadsContent = prevEmpty && (nextLine === "" || nextLine.length > 0);
        if (surroundedOrLeadsContent && !/[。！？.!?]$/.test(title) && !hasSentinel(title)) {
          const nextHeading = `${"#".repeat(promoteLevel)} ${title}`;
          edits.push({
            ruleId: "ai-headings",
            subtype: "bold-heading",
            start: offsets[i],
            end: offsets[i] + line.length,
            before: line,
            after: nextHeading,
            isCandidate: true,
            detail: `**bold** \u2192 H${promoteLevel}`
          });
        }
      }
    }
  }
  return filterNonOverlappingEdits(edits);
}
var URL_OR_SENTINEL_RE = /https?:\/\/[^\s<>()[\]"'\uE000\uE001]+|\uE000PD[BI]\d+\uE001/g;
function normalizeProseSegment(segment, language, panguSpacing) {
  let s = segment;
  s = s.replace(/([\u3040-\u30FF\u3400-\u9FFF])\u3000+([\u3040-\u30FF\u3400-\u9FFF])/g, "$1$2");
  s = s.replace(/\u3000+/g, " ");
  let prev;
  do {
    prev = s;
    s = s.replace(
      /([\u3040-\u309F\u30A0-\u30FF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\u9FFF\u3005\u30FC])[ \t]+([\u3040-\u309F\u30A0-\u30FF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\u9FFF\u3005\u30FC])/g,
      "$1$2"
    );
  } while (s !== prev);
  s = s.replace(/[ \t]+([。、！？，；：）」』】》〉])/g, "$1");
  s = s.replace(/([（「『【《〈])[ \t]+/g, "$1");
  s = s.replace(/([。、！？，；：])[ \t]+([\u3040-\u309F\u30A0-\u30FF\u3400-\u4DBF\u4E00-\u9FFF])/g, "$1$2");
  if (language === "zh" && panguSpacing) {
    s = s.replace(/([\u3400-\u4DBF\u4E00-\u9FFF])[ \t]*([A-Za-z0-9])/g, "$1 $2");
    s = s.replace(/([A-Za-z0-9])[ \t]*([\u3400-\u4DBF\u4E00-\u9FFF])/g, "$1 $2");
  } else {
    s = s.replace(
      /([\u3040-\u309F\u30A0-\u30FF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\u9FFF\u3005\u30FC])[ \t]+([$€£¥]?[A-Za-z0-9])/g,
      "$1$2"
    );
    s = s.replace(
      /([A-Za-z0-9][%％]?)[ \t]+([\u3040-\u309F\u30A0-\u30FF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\u9FFF\u3005\u30FC])/g,
      "$1$2"
    );
  }
  s = s.replace(/[ \t]{2,}/g, " ");
  s = s.replace(/([A-Za-z0-9)"'\]])[ \t]+([,.;:?!])(?!\.)/g, "$1$2");
  s = s.replace(/(\()[ \t]+(\S)/g, "$1$2");
  s = s.replace(/(\S)[ \t]+(\))/g, "$1$2");
  return s;
}
function diffSegmentToEdits(rawSeg, fixedSeg, baseOffset, subtype) {
  if (rawSeg === fixedSeg) return [];
  const edits = [];
  let i = 0;
  let j = 0;
  while (i < rawSeg.length || j < fixedSeg.length) {
    if (i < rawSeg.length && j < fixedSeg.length && rawSeg[i] === fixedSeg[j]) {
      i += 1;
      j += 1;
      continue;
    }
    const startI = i;
    const startJ = j;
    if (i < rawSeg.length && (rawSeg[i] === " " || rawSeg[i] === "	" || rawSeg[i] === "\u3000")) {
      while (i < rawSeg.length && (rawSeg[i] === " " || rawSeg[i] === "	" || rawSeg[i] === "\u3000")) {
        i += 1;
      }
      while (j < fixedSeg.length && (fixedSeg[j] === " " || fixedSeg[j] === "	")) {
        j += 1;
      }
    } else if (j < fixedSeg.length && fixedSeg[j] === " ") {
      while (j < fixedSeg.length && fixedSeg[j] === " ") {
        j += 1;
      }
    } else {
      i = rawSeg.length;
      j = fixedSeg.length;
    }
    edits.push({
      ruleId: "unnatural-spaces",
      subtype,
      start: baseOffset + startI,
      end: baseOffset + i,
      before: rawSeg.slice(startI, i),
      after: fixedSeg.slice(startJ, j),
      isCandidate: false,
      detail: startI === i ? "insert space" : startJ === j ? "remove space" : "normalize space"
    });
  }
  return edits;
}
function findUnnaturalSpacesEdits(text, ctx, options = {}) {
  const { lines, offsets } = computeLineMap(text);
  const language = ctx.effectiveLanguage || "en";
  const panguSpacing = Boolean(options.panguSpacing);
  const edits = [];
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    if (!line || BLOCK_SENTINEL_LINE_REGEX.test(line)) continue;
    if (/^\s*\|/.test(line)) continue;
    const prefixMatch = line.match(
      /^([ \t]*(?:#{1,6}[ \t]+|(?:>[ \t]*)+|(?:[-*+]|\d+\.)[ \t]+(?:\[[ xX]\][ \t]+)?|[ \t]+))/
    );
    const bodyStart = prefixMatch ? prefixMatch[0].length : 0;
    const body = line.slice(bodyStart);
    if (!body) continue;
    const trimmedRight = body.replace(/[ \t]+$/, "");
    const trailingLen = body.length - trimmedRight.length;
    let cursor = 0;
    URL_OR_SENTINEL_RE.lastIndex = 0;
    let m;
    while ((m = URL_OR_SENTINEL_RE.exec(trimmedRight)) !== null) {
      if (m.index > cursor) {
        const seg = trimmedRight.slice(cursor, m.index);
        const fixed = normalizeProseSegment(seg, language, panguSpacing);
        if (fixed !== seg) {
          edits.push(
            ...diffSegmentToEdits(seg, fixed, offsets[i] + bodyStart + cursor, `${language}-space`)
          );
        }
      }
      cursor = m.index + m[0].length;
    }
    if (cursor < trimmedRight.length) {
      const seg = trimmedRight.slice(cursor);
      const fixed = normalizeProseSegment(seg, language, panguSpacing);
      if (fixed !== seg) {
        edits.push(
          ...diffSegmentToEdits(seg, fixed, offsets[i] + bodyStart + cursor, `${language}-space`)
        );
      }
    }
    if (trailingLen > 0) {
      const trailStart = offsets[i] + bodyStart + trimmedRight.length;
      edits.push({
        ruleId: "unnatural-spaces",
        subtype: "trailing-space",
        start: trailStart,
        end: trailStart + trailingLen,
        before: body.slice(trimmedRight.length),
        after: "",
        isCandidate: false,
        detail: "trailing space"
      });
    }
  }
  return filterNonOverlappingEdits(edits);
}
var MAX_CUSTOM_MATCHES = 2e3;
function unescapeReplacement(str) {
  return String(str || "").replace(/\\([nt\\])/g, (_full, ch) => {
    if (ch === "n") return "\n";
    if (ch === "t") return "	";
    return "\\";
  });
}
function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function sanitizeRegexFlags(rawFlags) {
  const allowed = /* @__PURE__ */ new Set(["i", "m", "s", "u"]);
  let flags = "g";
  for (const ch of String(rawFlags || "")) {
    if (allowed.has(ch) && !flags.includes(ch)) {
      flags += ch;
    }
  }
  return flags;
}
function validateCustomRule(rule) {
  if (!rule || typeof rule !== "object") return { valid: false, error: "Invalid rule" };
  const pattern = String(rule.pattern || "");
  if (!pattern) return { valid: false, error: "Empty pattern" };
  if (rule.isRegex) {
    try {
      const flags = sanitizeRegexFlags(rule.flags);
      new RegExp(pattern, flags);
      return { valid: true, error: null };
    } catch (err) {
      return { valid: false, error: err instanceof Error ? err.message : "Invalid regex" };
    }
  }
  return { valid: true, error: null };
}
function findCustomRuleEdits(text, customRules = []) {
  const edits = [];
  const errors = [];
  for (const rule of customRules) {
    if (!rule || !rule.enabled || !rule.pattern) continue;
    let regex;
    try {
      if (rule.isRegex) {
        regex = new RegExp(rule.pattern, sanitizeRegexFlags(rule.flags));
      } else {
        regex = new RegExp(escapeRegExp(rule.pattern), "g");
      }
    } catch (err) {
      errors.push({
        ruleId: rule.id,
        name: rule.name || rule.pattern,
        error: err instanceof Error ? err.message : "Invalid regex"
      });
      continue;
    }
    const repTemplate = unescapeReplacement(rule.replacement);
    let matches = 0;
    let m;
    while ((m = regex.exec(text)) !== null) {
      matches += 1;
      if (matches > MAX_CUSTOM_MATCHES) break;
      const matchedText = m[0];
      if (matchedText.length === 0) {
        regex.lastIndex += 1;
        continue;
      }
      if (matchedText.includes(SENTINEL_START)) {
        continue;
      }
      let after;
      if (rule.isRegex) {
        after = matchedText.replace(new RegExp(rule.pattern, sanitizeRegexFlags(rule.flags).replace("g", "")), repTemplate);
      } else {
        after = repTemplate;
      }
      if (after !== matchedText) {
        edits.push({
          ruleId: "custom-rules",
          subtype: `custom:${rule.id || rule.name || "rule"}`,
          start: m.index,
          end: m.index + matchedText.length,
          before: matchedText,
          after,
          isCandidate: false,
          detail: rule.name || rule.pattern
        });
      }
    }
  }
  return {
    edits: filterNonOverlappingEdits(edits),
    errors
  };
}

// src/repair-engine.js
var RULE_IDS = [
  "word-formatting",
  "repair-tables",
  "page-numbers",
  "pdf-linebreaks",
  "unify-lists",
  "ai-headings",
  "unnatural-spaces",
  "clean-urls",
  "custom-rules"
];
var DEFAULT_ENABLED_RULES = {
  "pdf-linebreaks": true,
  "page-numbers": true,
  "unnatural-spaces": true,
  "unify-lists": true,
  "word-formatting": true,
  "ai-headings": true,
  "repair-tables": true,
  "clean-urls": true,
  "custom-rules": true
};
var PRESETS = {
  all: {
    ...DEFAULT_ENABLED_RULES
  },
  pdf: {
    "pdf-linebreaks": true,
    "page-numbers": true,
    "unnatural-spaces": true,
    "unify-lists": true,
    "word-formatting": true,
    "ai-headings": true,
    "repair-tables": true,
    "clean-urls": false,
    "custom-rules": true
  },
  ai: {
    "pdf-linebreaks": false,
    "page-numbers": false,
    "unnatural-spaces": true,
    "unify-lists": true,
    "word-formatting": true,
    "ai-headings": true,
    "repair-tables": true,
    "clean-urls": true,
    "custom-rules": true
  },
  word: {
    "pdf-linebreaks": false,
    "page-numbers": true,
    "unnatural-spaces": true,
    "unify-lists": true,
    "word-formatting": true,
    "ai-headings": false,
    "repair-tables": true,
    "clean-urls": true,
    "custom-rules": true
  }
};
function makeSnippetContext(text, start, end, after, regions) {
  const lineStart = text.lastIndexOf("\n", Math.max(0, start - 1)) + 1;
  const lineEndIdx = text.indexOf("\n", end);
  const lineEnd = lineEndIdx === -1 ? text.length : lineEndIdx;
  const prefixRaw = text.slice(Math.max(lineStart, start - 18), start);
  const suffixRaw = text.slice(end, Math.min(lineEnd, end + 18));
  const prefix = restoreProtectedRegions(prefixRaw, regions);
  const suffix = restoreProtectedRegions(suffixRaw, regions);
  const beforeCore = restoreProtectedRegions(text.slice(start, end), regions);
  const afterCore = restoreProtectedRegions(after, regions);
  return {
    prefix,
    suffix,
    beforeCore,
    afterCore,
    beforeWithContext: `${prefix}${beforeCore}${suffix}`,
    afterWithContext: `${prefix}${afterCore}${suffix}`
  };
}
function fingerprintText(str) {
  const s = String(str || "");
  let hash = 2166136261;
  for (let i = 0; i < s.length; i += 1) {
    hash ^= s.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36);
}
function buildRepairPlan(rawInput, options = {}, disabledKeysInput = null) {
  const normalizedInput = String(rawInput || "").replace(/\r\n?/g, "\n");
  const disabledKeys = disabledKeysInput && typeof disabledKeysInput.has === "function" ? disabledKeysInput : new Set(
    disabledKeysInput && typeof disabledKeysInput[Symbol.iterator] === "function" ? disabledKeysInput : []
  );
  const enabledRules = {
    ...DEFAULT_ENABLED_RULES,
    ...options.enabledRules || {}
  };
  const { maskedText, regions, stats: protectedStats } = extractProtectedRegions(normalizedInput);
  const langInfo = detectLanguageProfile(maskedText);
  const requestedLang = options.textLanguage || "auto";
  const effectiveLanguage = requestedLang === "auto" ? langInfo.detected : requestedLang;
  const ctx = {
    detectedLanguage: langInfo.detected,
    effectiveLanguage,
    afterPageBreakTexts: /* @__PURE__ */ new Set()
  };
  let working = maskedText;
  const changes = [];
  const countsByRule = {};
  for (const r of RULE_IDS) countsByRule[r] = 0;
  let customRuleErrors = [];
  const occurrenceCounter = /* @__PURE__ */ new Map();
  const runPass = (ruleId, collector) => {
    if (!enabledRules[ruleId]) return;
    const rawEdits = collector(working);
    if (!rawEdits || rawEdits.length === 0) return;
    const { offsets } = computeLineMap(working);
    const toApply = [];
    for (const edit of rawEdits) {
      const ctxSnip = makeSnippetContext(working, edit.start, edit.end, edit.after, regions);
      const baseSig = `${edit.ruleId}::${edit.subtype}::${fingerprintText(ctxSnip.beforeWithContext)}::${fingerprintText(edit.after)}`;
      const occIdx = occurrenceCounter.get(baseSig) || 0;
      occurrenceCounter.set(baseSig, occIdx + 1);
      const key = `${baseSig}::${occIdx}`;
      const selected = !disabledKeys.has(key);
      const line = offsetToLineNumber(offsets, edit.start);
      const changeItem = {
        key,
        ruleId: edit.ruleId,
        subtype: edit.subtype,
        line,
        isCandidate: Boolean(edit.isCandidate),
        detail: edit.detail || "",
        selected,
        beforeCore: ctxSnip.beforeCore,
        afterCore: ctxSnip.afterCore,
        prefix: ctxSnip.prefix,
        suffix: ctxSnip.suffix,
        beforeDisplay: ctxSnip.beforeWithContext,
        afterDisplay: ctxSnip.afterWithContext
      };
      changes.push(changeItem);
      countsByRule[edit.ruleId] = (countsByRule[edit.ruleId] || 0) + 1;
      if (selected) {
        toApply.push(edit);
      }
    }
    if (toApply.length > 0) {
      working = applyEdits(working, toApply);
    }
  };
  runPass("word-formatting", (txt) => findWordFormattingEdits(txt, options));
  runPass("repair-tables", (txt) => findTableEdits(txt));
  runPass("page-numbers", (txt) => findPageNumberEdits(txt, ctx));
  runPass("pdf-linebreaks", (txt) => findPdfLineBreakEdits(txt, ctx, options));
  runPass("unify-lists", (txt) => findUnifyListsEdits(txt, options));
  runPass("ai-headings", (txt) => findAiHeadingEdits(txt, ctx, options));
  runPass("unnatural-spaces", (txt) => findUnnaturalSpacesEdits(txt, ctx, options));
  runPass("clean-urls", (txt) => findUrlEdits(txt));
  runPass("custom-rules", (txt) => {
    const res = findCustomRuleEdits(txt, options.customRules || []);
    customRuleErrors = res.errors;
    return res.edits;
  });
  const outputText = restoreProtectedRegions(working, regions);
  let selectedCount = 0;
  let candidateCount = 0;
  for (const c of changes) {
    if (c.selected) selectedCount += 1;
    if (c.isCandidate) candidateCount += 1;
  }
  return {
    inputText: normalizedInput,
    outputText,
    changed: outputText !== normalizedInput,
    changes,
    countsByRule,
    customRuleErrors,
    stats: {
      totalChanges: changes.length,
      selectedChanges: selectedCount,
      candidateChanges: candidateCount,
      detectedLanguage: langInfo.detected,
      effectiveLanguage,
      languageCounts: langInfo.counts,
      protected: protectedStats
    }
  };
}
function buildLineDiff(beforeText, afterText) {
  const a = String(beforeText || "").split("\n");
  const b = String(afterText || "").split("\n");
  if (a.length * b.length > 16e4) {
    const maxLen = Math.max(a.length, b.length);
    const rows2 = [];
    for (let i2 = 0; i2 < maxLen; i2 += 1) {
      const left = i2 < a.length ? a[i2] : null;
      const right = i2 < b.length ? b[i2] : null;
      rows2.push({
        type: left === right ? "equal" : left === null ? "add" : right === null ? "remove" : "change",
        leftLine: left !== null ? i2 + 1 : null,
        rightLine: right !== null ? i2 + 1 : null,
        leftText: left ?? "",
        rightText: right ?? ""
      });
    }
    return rows2;
  }
  const m = a.length;
  const n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Uint16Array(n + 1));
  for (let i2 = m - 1; i2 >= 0; i2 -= 1) {
    for (let j2 = n - 1; j2 >= 0; j2 -= 1) {
      if (a[i2] === b[j2]) {
        dp[i2][j2] = dp[i2 + 1][j2 + 1] + 1;
      } else {
        dp[i2][j2] = dp[i2 + 1][j2] >= dp[i2][j2 + 1] ? dp[i2 + 1][j2] : dp[i2][j2 + 1];
      }
    }
  }
  const rawOps = [];
  let i = 0;
  let j = 0;
  while (i < m && j < n) {
    if (a[i] === b[j]) {
      rawOps.push({ type: "equal", leftLine: i + 1, rightLine: j + 1, leftText: a[i], rightText: b[j] });
      i += 1;
      j += 1;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      rawOps.push({ type: "remove", leftLine: i + 1, rightLine: null, leftText: a[i], rightText: "" });
      i += 1;
    } else {
      rawOps.push({ type: "add", leftLine: null, rightLine: j + 1, leftText: "", rightText: b[j] });
      j += 1;
    }
  }
  while (i < m) {
    rawOps.push({ type: "remove", leftLine: i + 1, rightLine: null, leftText: a[i], rightText: "" });
    i += 1;
  }
  while (j < n) {
    rawOps.push({ type: "add", leftLine: null, rightLine: j + 1, leftText: "", rightText: b[j] });
    j += 1;
  }
  const rows = [];
  let idx = 0;
  while (idx < rawOps.length) {
    if (rawOps[idx].type === "equal") {
      rows.push(rawOps[idx]);
      idx += 1;
      continue;
    }
    const removes = [];
    const adds = [];
    while (idx < rawOps.length && rawOps[idx].type !== "equal") {
      if (rawOps[idx].type === "remove") removes.push(rawOps[idx]);
      else adds.push(rawOps[idx]);
      idx += 1;
    }
    const pairs = Math.max(removes.length, adds.length);
    for (let k = 0; k < pairs; k += 1) {
      const rem = removes[k];
      const add = adds[k];
      if (rem && add) {
        rows.push({
          type: "change",
          leftLine: rem.leftLine,
          rightLine: add.rightLine,
          leftText: rem.leftText,
          rightText: add.rightText
        });
      } else if (rem) {
        rows.push(rem);
      } else if (add) {
        rows.push(add);
      }
    }
  }
  return rows;
}

// src/undo-manager.js
var import_obsidian = require("obsidian");
var MAX_UNDO_PER_FILE = 20;
var PasteDoctorUndoManager = class {
  constructor() {
    this.stacks = /* @__PURE__ */ new Map();
  }
  push(entry) {
    const list = this.stacks.get(entry.filePath) || [];
    list.push(entry);
    if (list.length > MAX_UNDO_PER_FILE) {
      list.shift();
    }
    this.stacks.set(entry.filePath, list);
  }
  peek(filePath) {
    const list = this.stacks.get(filePath);
    if (!list || list.length === 0) return null;
    return list[list.length - 1];
  }
  pop(filePath) {
    const list = this.stacks.get(filePath);
    if (!list || list.length === 0) return null;
    return list.pop();
  }
  count(filePath) {
    const list = this.stacks.get(filePath);
    return list ? list.length : 0;
  }
  clear() {
    this.stacks.clear();
  }
};
function findSectionRange(text, cursorLine = 0) {
  const lines = String(text || "").split("\n");
  const safeLine = Math.max(0, Math.min(lines.length - 1, cursorLine));
  const offsets = new Array(lines.length);
  let pos = 0;
  for (let i = 0; i < lines.length; i += 1) {
    offsets[i] = pos;
    pos += lines[i].length + 1;
  }
  let headingLine = -1;
  let headingLevel = 0;
  let headingText = "";
  let inFence = false;
  let fenceChar = "";
  for (let i = 0; i <= safeLine; i += 1) {
    const fence = lines[i].match(/^\s*(`{3,}|~{3,})/);
    if (fence) {
      if (!inFence) {
        inFence = true;
        fenceChar = fence[1][0];
      } else if (fence[1][0] === fenceChar) {
        inFence = false;
      }
      continue;
    }
    if (inFence) continue;
    const h = lines[i].match(/^(#{1,6})\s+(.+?)\s*$/);
    if (h) {
      headingLine = i;
      headingLevel = h[1].length;
      headingText = h[2].trim();
    }
  }
  if (headingLine === -1) {
    return {
      startOffset: 0,
      endOffset: text.length,
      startLine: 0,
      endLine: Math.max(0, lines.length - 1),
      lineCount: lines.length,
      heading: ""
    };
  }
  let endLine = lines.length - 1;
  inFence = false;
  fenceChar = "";
  for (let i = headingLine + 1; i < lines.length; i += 1) {
    const fence = lines[i].match(/^\s*(`{3,}|~{3,})/);
    if (fence) {
      if (!inFence) {
        inFence = true;
        fenceChar = fence[1][0];
      } else if (fence[1][0] === fenceChar) {
        inFence = false;
      }
      continue;
    }
    if (inFence) continue;
    const h = lines[i].match(/^(#{1,6})\s+/);
    if (h && h[1].length <= headingLevel) {
      endLine = i - 1;
      break;
    }
  }
  while (endLine > headingLine && lines[endLine].trim() === "") {
    endLine -= 1;
  }
  return {
    startOffset: offsets[headingLine],
    endOffset: offsets[endLine] + lines[endLine].length,
    startLine: headingLine,
    endLine,
    lineCount: endLine - headingLine + 1,
    heading: headingText
  };
}
function getActiveEditorForFile(app, file) {
  if (!app || !app.workspace || typeof app.workspace.getActiveViewOfType !== "function") {
    return null;
  }
  const view = app.workspace.getActiveViewOfType(import_obsidian.MarkdownView);
  if (!view || !view.file || view.file.path !== file.path || !view.editor) {
    return null;
  }
  if (typeof view.editor.getValue === "function") {
    return view.editor;
  }
  return null;
}
async function readCurrentFileContent(app, file) {
  const editor = getActiveEditorForFile(app, file);
  if (editor) return editor.getValue();
  return app.vault.read(file);
}
async function applyRepairToFile(app, undoManager, file, snapshotContent, nextContent, summary) {
  if (nextContent === snapshotContent) {
    return { ok: true, changed: false, content: snapshotContent };
  }
  const activeEditor = getActiveEditorForFile(app, file);
  if (activeEditor && typeof activeEditor.replaceRange === "function" && typeof activeEditor.lastLine === "function") {
    if (activeEditor.getValue() !== snapshotContent) {
      return { ok: false, reason: "conflict" };
    }
    const lastLine = activeEditor.lastLine();
    const lastLineText = typeof activeEditor.getLine === "function" ? activeEditor.getLine(lastLine) || "" : "";
    activeEditor.replaceRange(
      nextContent,
      { line: 0, ch: 0 },
      { line: lastLine, ch: lastLineText.length }
    );
    const actualAfter = activeEditor.getValue();
    undoManager.push({
      filePath: file.path,
      beforeContent: snapshotContent,
      afterContent: actualAfter,
      summary,
      timestamp: Date.now()
    });
    return { ok: true, changed: true, content: actualAfter, via: "editor" };
  }
  let conflict = false;
  await app.vault.process(file, (current) => {
    if (current !== snapshotContent) {
      conflict = true;
      return current;
    }
    return nextContent;
  });
  if (conflict) {
    return { ok: false, reason: "conflict" };
  }
  undoManager.push({
    filePath: file.path,
    beforeContent: snapshotContent,
    afterContent: nextContent,
    summary,
    timestamp: Date.now()
  });
  return { ok: true, changed: true, content: nextContent, via: "vault" };
}
async function undoRepairInFile(app, undoManager, file) {
  const entry = undoManager.peek(file.path);
  if (!entry) {
    return { ok: false, reason: "empty" };
  }
  const activeEditor = getActiveEditorForFile(app, file);
  if (activeEditor && typeof activeEditor.replaceRange === "function" && typeof activeEditor.lastLine === "function") {
    if (activeEditor.getValue() !== entry.afterContent) {
      return { ok: false, reason: "conflict" };
    }
    const lastLine = activeEditor.lastLine();
    const lastLineText = typeof activeEditor.getLine === "function" ? activeEditor.getLine(lastLine) || "" : "";
    activeEditor.replaceRange(
      entry.beforeContent,
      { line: 0, ch: 0 },
      { line: lastLine, ch: lastLineText.length }
    );
    undoManager.pop(file.path);
    return { ok: true, entry, via: "editor" };
  }
  let conflict = false;
  await app.vault.process(file, (current) => {
    if (current !== entry.afterContent) {
      conflict = true;
      return current;
    }
    return entry.beforeContent;
  });
  if (conflict) {
    return { ok: false, reason: "conflict" };
  }
  undoManager.pop(file.path);
  return { ok: true, entry, via: "vault" };
}

// src/settings.js
var import_obsidian2 = require("obsidian");
var DEFAULT_SETTINGS = {
  language: "auto",
  textLanguage: "auto",
  enabledRules: { ...DEFAULT_ENABLED_RULES },
  aiBaseHeadingLevel: 2,
  bulletStyle: "-",
  panguSpacing: true,
  promoteBoldHeadings: true,
  normalizeQuotes: true,
  interceptPaste: false,
  interceptMode: "preview",
  customRules: []
};
function sanitizeCustomRules(rawList) {
  if (!Array.isArray(rawList)) return [];
  const result = [];
  const seenIds = /* @__PURE__ */ new Set();
  for (let i = 0; i < rawList.length; i += 1) {
    const item = rawList[i];
    if (!item || typeof item !== "object") continue;
    const pattern = String(item.pattern || "");
    if (!pattern) continue;
    let id = String(item.id || `rule-${i + 1}`);
    while (seenIds.has(id)) {
      id = `${id}-${i + 1}`;
    }
    seenIds.add(id);
    result.push({
      id,
      name: String(item.name || pattern).slice(0, 80),
      pattern,
      replacement: String(item.replacement ?? ""),
      isRegex: Boolean(item.isRegex),
      flags: String(item.flags || "gm").slice(0, 8),
      enabled: item.enabled !== false
    });
  }
  return result;
}
function sanitizeSettings(raw) {
  const src = raw && typeof raw === "object" ? raw : {};
  const validLangs = ["auto", "en", "zh", "de", "ru", "ja"];
  const validTextLangs = ["auto", "ja", "zh", "en"];
  const validBullets = ["-", "*"];
  const validInterceptModes = ["preview", "auto"];
  const enabledRules = { ...DEFAULT_ENABLED_RULES };
  if (src.enabledRules && typeof src.enabledRules === "object") {
    for (const key of Object.keys(DEFAULT_ENABLED_RULES)) {
      if (typeof src.enabledRules[key] === "boolean") {
        enabledRules[key] = src.enabledRules[key];
      }
    }
  }
  const parsedLevel = Number(src.aiBaseHeadingLevel);
  const aiBaseHeadingLevel = Number.isInteger(parsedLevel) && parsedLevel >= 0 && parsedLevel <= 3 ? parsedLevel : DEFAULT_SETTINGS.aiBaseHeadingLevel;
  return {
    language: validLangs.includes(src.language) ? src.language : DEFAULT_SETTINGS.language,
    textLanguage: validTextLangs.includes(src.textLanguage) ? src.textLanguage : DEFAULT_SETTINGS.textLanguage,
    enabledRules,
    aiBaseHeadingLevel,
    bulletStyle: validBullets.includes(src.bulletStyle) ? src.bulletStyle : DEFAULT_SETTINGS.bulletStyle,
    panguSpacing: typeof src.panguSpacing === "boolean" ? src.panguSpacing : DEFAULT_SETTINGS.panguSpacing,
    promoteBoldHeadings: typeof src.promoteBoldHeadings === "boolean" ? src.promoteBoldHeadings : DEFAULT_SETTINGS.promoteBoldHeadings,
    normalizeQuotes: typeof src.normalizeQuotes === "boolean" ? src.normalizeQuotes : DEFAULT_SETTINGS.normalizeQuotes,
    interceptPaste: typeof src.interceptPaste === "boolean" ? src.interceptPaste : DEFAULT_SETTINGS.interceptPaste,
    interceptMode: validInterceptModes.includes(src.interceptMode) ? src.interceptMode : DEFAULT_SETTINGS.interceptMode,
    customRules: sanitizeCustomRules(src.customRules)
  };
}
var PasteDoctorSettingTab = class extends import_obsidian2.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
    this.draftRule = {
      name: "",
      pattern: "",
      replacement: "",
      isRegex: false,
      flags: "gm"
    };
  }
  display() {
    const { containerEl } = this;
    const { t } = this.plugin.getLocaleBundle();
    containerEl.empty();
    new import_obsidian2.Setting(containerEl).setName(t.settingsGeneralHeading).setHeading();
    new import_obsidian2.Setting(containerEl).setName(t.settingsLanguageName).setDesc(t.settingsLanguageDesc).addDropdown(
      (dd) => dd.addOption("auto", t.settingsLanguageAuto).addOption("en", "English").addOption("zh", "\u7B80\u4F53\u4E2D\u6587").addOption("de", "Deutsch").addOption("ru", "\u0420\u0443\u0441\u0441\u043A\u0438\u0439").addOption("ja", "\u65E5\u672C\u8A9E").setValue(this.plugin.settings.language).onChange(async (value) => {
        this.plugin.settings.language = value;
        await this.plugin.saveSettings();
        this.display();
      })
    );
    new import_obsidian2.Setting(containerEl).setName(t.settingsTextLanguageName).setDesc(t.settingsTextLanguageDesc).addDropdown(
      (dd) => dd.addOption("auto", t.settingsTextLanguageAuto).addOption("ja", t.langJa).addOption("zh", t.langZh).addOption("en", t.langEn).setValue(this.plugin.settings.textLanguage).onChange(async (value) => {
        this.plugin.settings.textLanguage = value;
        await this.plugin.saveSettings();
      })
    );
    new import_obsidian2.Setting(containerEl).setName(t.settingsRulesHeading).setHeading();
    new import_obsidian2.Setting(containerEl).setName(t.settingsAiHeadingLevelName).setDesc(t.settingsAiHeadingLevelDesc).addDropdown(
      (dd) => dd.addOption("0", t.headingKeep).addOption("1", t.headingH1).addOption("2", t.headingH2).addOption("3", t.headingH3).setValue(String(this.plugin.settings.aiBaseHeadingLevel)).onChange(async (value) => {
        this.plugin.settings.aiBaseHeadingLevel = Number(value);
        await this.plugin.saveSettings();
      })
    );
    new import_obsidian2.Setting(containerEl).setName(t.settingsBulletStyleName).setDesc(t.settingsBulletStyleDesc).addDropdown(
      (dd) => dd.addOption("-", "- (hyphen)").addOption("*", "* (asterisk)").setValue(this.plugin.settings.bulletStyle).onChange(async (value) => {
        this.plugin.settings.bulletStyle = value;
        await this.plugin.saveSettings();
      })
    );
    new import_obsidian2.Setting(containerEl).setName(t.settingsPanguSpacingName).setDesc(t.settingsPanguSpacingDesc).addToggle(
      (toggle) => toggle.setValue(this.plugin.settings.panguSpacing).onChange(async (value) => {
        this.plugin.settings.panguSpacing = value;
        await this.plugin.saveSettings();
      })
    );
    new import_obsidian2.Setting(containerEl).setName(t.settingsPromoteBoldName).setDesc(t.settingsPromoteBoldDesc).addToggle(
      (toggle) => toggle.setValue(this.plugin.settings.promoteBoldHeadings).onChange(async (value) => {
        this.plugin.settings.promoteBoldHeadings = value;
        await this.plugin.saveSettings();
      })
    );
    new import_obsidian2.Setting(containerEl).setName(t.settingsNormalizeQuotesName).setDesc(t.settingsNormalizeQuotesDesc).addToggle(
      (toggle) => toggle.setValue(this.plugin.settings.normalizeQuotes).onChange(async (value) => {
        this.plugin.settings.normalizeQuotes = value;
        await this.plugin.saveSettings();
      })
    );
    new import_obsidian2.Setting(containerEl).setName(t.settingsPasteHeading).setHeading();
    new import_obsidian2.Setting(containerEl).setName(t.settingsInterceptPasteName).setDesc(t.settingsInterceptPasteDesc).addToggle(
      (toggle) => toggle.setValue(this.plugin.settings.interceptPaste).onChange(async (value) => {
        this.plugin.settings.interceptPaste = value;
        await this.plugin.saveSettings();
        this.display();
      })
    );
    if (this.plugin.settings.interceptPaste) {
      new import_obsidian2.Setting(containerEl).setName(t.settingsInterceptModeName).setDesc(t.settingsInterceptModeDesc).addDropdown(
        (dd) => dd.addOption("preview", t.interceptModePreview).addOption("auto", t.interceptModeAuto).setValue(this.plugin.settings.interceptMode).onChange(async (value) => {
          this.plugin.settings.interceptMode = value;
          await this.plugin.saveSettings();
        })
      );
    }
    new import_obsidian2.Setting(containerEl).setName(t.settingsCustomRulesHeading).setHeading();
    const descEl = containerEl.createDiv({ cls: "pd-settings-desc" });
    descEl.setText(t.settingsCustomRulesDesc);
    const rules = this.plugin.settings.customRules;
    if (rules.length === 0) {
      const emptyEl = containerEl.createDiv({ cls: "pd-settings-empty" });
      emptyEl.setText(t.customRulesEmpty);
    } else {
      for (let i = 0; i < rules.length; i += 1) {
        const rule = rules[i];
        const summary = `${rule.isRegex ? `/${rule.pattern}/${rule.flags || "gm"}` : `"${rule.pattern}"`} \u2192 "${rule.replacement}"`;
        new import_obsidian2.Setting(containerEl).setName(rule.name || rule.pattern).setDesc(summary).addToggle(
          (toggle) => toggle.setValue(rule.enabled).onChange(async (val) => {
            rule.enabled = val;
            await this.plugin.saveSettings();
          })
        ).addButton(
          (btn) => btn.setButtonText(t.btnDeleteRule).setWarning().onClick(async () => {
            this.plugin.settings.customRules.splice(i, 1);
            await this.plugin.saveSettings();
            new import_obsidian2.Notice(t.noticeRuleDeleted);
            this.display();
          })
        );
      }
    }
    const form = containerEl.createDiv({ cls: "pd-settings-rule-form" });
    const nameInput = form.createEl("input", {
      cls: "pd-input",
      type: "text",
      attr: { placeholder: t.customRuleNamePlaceholder, value: this.draftRule.name }
    });
    nameInput.addEventListener("input", () => {
      this.draftRule.name = nameInput.value;
    });
    const patInput = form.createEl("input", {
      cls: "pd-input",
      type: "text",
      attr: { placeholder: t.customRulePatternPlaceholder, value: this.draftRule.pattern }
    });
    patInput.addEventListener("input", () => {
      this.draftRule.pattern = patInput.value;
    });
    const repInput = form.createEl("input", {
      cls: "pd-input",
      type: "text",
      attr: { placeholder: t.customRuleReplacePlaceholder, value: this.draftRule.replacement }
    });
    repInput.addEventListener("input", () => {
      this.draftRule.replacement = repInput.value;
    });
    const row = form.createDiv({ cls: "pd-settings-rule-row" });
    const regexLabel = row.createEl("label", { cls: "pd-checkbox-label" });
    const regexCb = regexLabel.createEl("input", { type: "checkbox" });
    regexCb.checked = this.draftRule.isRegex;
    regexLabel.createSpan({ text: t.customRuleRegexLabel });
    const flagsInput = row.createEl("input", {
      cls: "pd-input pd-input-sm",
      type: "text",
      attr: { placeholder: t.customRuleFlagsPlaceholder, value: this.draftRule.flags }
    });
    flagsInput.disabled = !this.draftRule.isRegex;
    regexCb.addEventListener("change", () => {
      this.draftRule.isRegex = regexCb.checked;
      flagsInput.disabled = !this.draftRule.isRegex;
    });
    flagsInput.addEventListener("input", () => {
      this.draftRule.flags = flagsInput.value;
    });
    const addBtn = row.createEl("button", {
      cls: "pd-btn pd-btn-primary",
      text: t.btnAddRule,
      attr: { type: "button" }
    });
    addBtn.addEventListener("click", async () => {
      const candidate = {
        id: `custom-${Date.now().toString(36)}`,
        name: this.draftRule.name.trim() || this.draftRule.pattern,
        pattern: this.draftRule.pattern,
        replacement: this.draftRule.replacement,
        isRegex: this.draftRule.isRegex,
        flags: this.draftRule.flags || "gm",
        enabled: true
      };
      const check = validateCustomRule(candidate);
      if (!check.valid) {
        new import_obsidian2.Notice(t.customRuleInvalidError);
        return;
      }
      this.plugin.settings.customRules.push(candidate);
      await this.plugin.saveSettings();
      this.draftRule = { name: "", pattern: "", replacement: "", isRegex: false, flags: "gm" };
      new import_obsidian2.Notice(t.noticeRuleAdded(candidate.name));
      this.display();
    });
  }
};

// src/doctor-modal.js
var import_obsidian3 = require("obsidian");
function renderLucideIcon(el, name) {
  if (typeof import_obsidian3.setIcon === "function") {
    try {
      (0, import_obsidian3.setIcon)(el, name);
    } catch {
    }
  }
}
function visualizeWhitespace(str) {
  if (str === "") return "";
  return str.replace(/\n/g, "\u21B5").replace(/\t/g, "\u2192").replace(/\u00A0/g, "\u237D").replace(/\u3000/g, "\u25A1").replace(/[\u200B\u200C\u200D\uFEFF\u00AD]/g, "\u25CC").replace(/ /g, "\xB7");
}
function truncateDisplay(str, maxLen = 72) {
  const flat = String(str || "").replace(/\n/g, "\u21B5");
  if (flat.length <= maxLen) return flat;
  return `${flat.slice(0, maxLen - 1)}\u2026`;
}
function getRuleLabel(ruleId, t) {
  switch (ruleId) {
    case "pdf-linebreaks":
      return t.rulePdfLinebreaks;
    case "page-numbers":
      return t.rulePageNumbers;
    case "unnatural-spaces":
      return t.ruleUnnaturalSpaces;
    case "unify-lists":
      return t.ruleUnifyLists;
    case "word-formatting":
      return t.ruleWordFormatting;
    case "ai-headings":
      return t.ruleAiHeadings;
    case "repair-tables":
      return t.ruleRepairTables;
    case "clean-urls":
      return t.ruleCleanUrls;
    case "custom-rules":
      return t.ruleCustomRules;
    default:
      return ruleId;
  }
}
var DISPLAY_RULE_ORDER = [
  "pdf-linebreaks",
  "page-numbers",
  "unnatural-spaces",
  "unify-lists",
  "word-formatting",
  "ai-headings",
  "repair-tables",
  "clean-urls",
  "custom-rules"
];
var PasteDoctorModal = class extends import_obsidian3.Modal {
  constructor(app, plugin, options = {}) {
    super(app);
    this.plugin = plugin;
    this.options = options;
    this.sampleMode = Boolean(options.sampleMode);
    this.targetFile = options.file || null;
    this.selectionRange = options.selectionRange || null;
    this.cursorLine = typeof options.cursorLine === "number" ? options.cursorLine : 0;
    this.snapshotContent = "";
    this.sectionRange = null;
    this.pasteText = typeof options.initialPasteText === "string" ? options.initialPasteText : "";
    if (this.sampleMode) {
      this.scope = "sample";
    } else if (options.initialScope) {
      this.scope = options.initialScope;
    } else if (this.pasteText) {
      this.scope = "paste";
    } else if (this.selectionRange) {
      this.scope = "selection";
    } else {
      this.scope = "paste";
    }
    this.sampleUndoStack = [];
    this.conflictDetected = false;
    this.activePreset = "all";
    this.enabledRules = { ...DEFAULT_ENABLED_RULES, ...plugin.settings.enabledRules };
    this.textLanguage = plugin.settings.textLanguage || "auto";
    this.aiBaseHeadingLevel = plugin.settings.aiBaseHeadingLevel;
    this.bulletStyle = plugin.settings.bulletStyle || "-";
    this.panguSpacing = Boolean(plugin.settings.panguSpacing);
    this.promoteBoldHeadings = Boolean(plugin.settings.promoteBoldHeadings);
    this.normalizeQuotes = Boolean(plugin.settings.normalizeQuotes);
    this.disabledKeys = /* @__PURE__ */ new Set();
    this.previewTab = options.initialTab === "compare" ? "compare" : "changes";
    this.changeFilter = "all";
    this.showCustomDrawer = Boolean(options.showCustomDrawer);
    this.draftRule = { name: "", pattern: "", replacement: "", isRegex: false, flags: "gm" };
    this.plan = null;
    this.lineDiff = [];
  }
  async onOpen() {
    this.modalEl.addClass("pd-modal");
    this.contentEl.addClass("pd-modal-content");
    if (this.sampleMode) {
      this.loadSampleState();
    } else if (this.targetFile) {
      await this.loadNoteState();
    }
    this.recomputePlan();
    this.render();
  }
  onClose() {
    this.contentEl.empty();
  }
  loadSampleState() {
    const { sample } = this.plugin.getLocaleBundle();
    this.sampleMode = true;
    this.scope = "sample";
    this.conflictDetected = false;
    this.pasteText = sample.text;
    this.sampleUndoStack = [];
    this.disabledKeys.clear();
  }
  async loadNoteState() {
    if (!this.targetFile) {
      this.snapshotContent = "";
      this.sectionRange = null;
      return;
    }
    this.conflictDetected = false;
    this.snapshotContent = await readCurrentFileContent(this.app, this.targetFile);
    this.sectionRange = findSectionRange(this.snapshotContent, this.cursorLine);
  }
  getSourceText() {
    if (this.sampleMode || this.scope === "paste") {
      return this.pasteText;
    }
    if (this.scope === "selection" && this.selectionRange) {
      return this.snapshotContent.slice(this.selectionRange.startOffset, this.selectionRange.endOffset);
    }
    if (this.scope === "section" && this.sectionRange) {
      return this.snapshotContent.slice(this.sectionRange.startOffset, this.sectionRange.endOffset);
    }
    return this.snapshotContent;
  }
  buildPlanOptions() {
    return {
      enabledRules: this.enabledRules,
      textLanguage: this.textLanguage,
      aiBaseHeadingLevel: this.aiBaseHeadingLevel,
      bulletStyle: this.bulletStyle,
      panguSpacing: this.panguSpacing,
      promoteBoldHeadings: this.promoteBoldHeadings,
      normalizeQuotes: this.normalizeQuotes,
      customRules: this.plugin.settings.customRules || []
    };
  }
  recomputePlan() {
    const source = this.getSourceText();
    this.plan = buildRepairPlan(source, this.buildPlanOptions(), this.disabledKeys);
    this.lineDiff = buildLineDiff(this.plan.inputText, this.plan.outputText);
  }
  applyPreset(presetId) {
    const preset = PRESETS[presetId];
    if (!preset) return;
    this.activePreset = presetId;
    this.enabledRules = { ...preset };
    this.disabledKeys.clear();
    this.recomputePlan();
    this.render();
  }
  selectAllChanges() {
    this.disabledKeys.clear();
    this.recomputePlan();
    this.render();
  }
  deselectAllChanges() {
    if (!this.plan) return;
    for (let pass = 0; pass < 3; pass += 1) {
      let added = false;
      for (const ch of this.plan.changes) {
        if (!this.disabledKeys.has(ch.key)) {
          this.disabledKeys.add(ch.key);
          added = true;
        }
      }
      if (!added) break;
      this.recomputePlan();
    }
    this.render();
  }
  toggleSingleChange(changeKey) {
    if (this.disabledKeys.has(changeKey)) {
      this.disabledKeys.delete(changeKey);
    } else {
      this.disabledKeys.add(changeKey);
    }
    this.recomputePlan();
    this.render();
  }
  async readClipboardIntoInput() {
    const { t } = this.plugin.getLocaleBundle();
    if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.readText === "function") {
      try {
        const clip = await navigator.clipboard.readText();
        if (clip) {
          this.pasteText = clip;
          if (!this.sampleMode) this.scope = "paste";
          this.disabledKeys.clear();
          this.recomputePlan();
          this.render();
          return true;
        }
      } catch {
      }
    }
    new import_obsidian3.Notice(t.noticeClipboardEmpty);
    return false;
  }
  async copyRepairedToClipboard() {
    const { t } = this.plugin.getLocaleBundle();
    const out = this.plan ? this.plan.outputText : "";
    if (!out) return false;
    if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        await navigator.clipboard.writeText(out);
        new import_obsidian3.Notice(t.noticeCopied);
        return true;
      } catch {
      }
    }
    new import_obsidian3.Notice(t.noticeCopyFailed);
    return false;
  }
  buildNextNoteContent() {
    const repaired = this.plan ? this.plan.outputText : "";
    if (this.scope === "selection" && this.selectionRange) {
      return this.snapshotContent.slice(0, this.selectionRange.startOffset) + repaired + this.snapshotContent.slice(this.selectionRange.endOffset);
    }
    if (this.scope === "section" && this.sectionRange) {
      return this.snapshotContent.slice(0, this.sectionRange.startOffset) + repaired + this.snapshotContent.slice(this.sectionRange.endOffset);
    }
    if (this.scope === "note") {
      return repaired;
    }
    if (this.selectionRange) {
      return this.snapshotContent.slice(0, this.selectionRange.startOffset) + repaired + this.snapshotContent.slice(this.selectionRange.endOffset);
    }
    const editor = this.targetFile ? getActiveEditorForFile(this.app, this.targetFile) : null;
    if (editor && typeof editor.getCursor === "function" && typeof editor.posToOffset === "function") {
      const pos = editor.getCursor();
      const offset = editor.posToOffset(pos);
      return this.snapshotContent.slice(0, offset) + repaired + this.snapshotContent.slice(offset);
    }
    return this.snapshotContent ? `${this.snapshotContent}

${repaired}` : repaired;
  }
  async handleApply() {
    const { t } = this.plugin.getLocaleBundle();
    if (!this.plan) return;
    if (this.sampleMode) {
      if (!this.plan.changed) {
        new import_obsidian3.Notice(t.noticeNoChangesSelected);
        return;
      }
      this.sampleUndoStack.push(this.pasteText);
      const appliedCount2 = this.plan.stats.selectedChanges;
      this.pasteText = this.plan.outputText;
      this.disabledKeys.clear();
      this.recomputePlan();
      new import_obsidian3.Notice(t.noticeSampleApplied(appliedCount2));
      this.render();
      return;
    }
    if (!this.targetFile) {
      await this.copyRepairedToClipboard();
      return;
    }
    if (this.scope !== "paste" && !this.plan.changed) {
      new import_obsidian3.Notice(t.noticeNoChangesSelected);
      return;
    }
    if (this.scope === "paste" && !this.plan.outputText) {
      new import_obsidian3.Notice(t.noticeNoChangesSelected);
      return;
    }
    const nextNoteContent = this.buildNextNoteContent();
    const appliedCount = this.plan.stats.selectedChanges;
    const summary = `${this.scope} (${appliedCount} repairs)`;
    const res = await applyRepairToFile(
      this.app,
      this.plugin.undoManager,
      this.targetFile,
      this.snapshotContent,
      nextNoteContent,
      summary
    );
    if (!res.ok) {
      this.conflictDetected = true;
      new import_obsidian3.Notice(t.noticeConflict);
      await this.loadNoteState();
      this.recomputePlan();
      this.render();
      return;
    }
    if (this.scope === "paste") {
      new import_obsidian3.Notice(t.noticeInserted(appliedCount));
    } else {
      new import_obsidian3.Notice(t.noticeApplied(appliedCount));
    }
    this.close();
  }
  async handleUndo() {
    const { t } = this.plugin.getLocaleBundle();
    if (this.sampleMode) {
      if (this.sampleUndoStack.length === 0) {
        new import_obsidian3.Notice(t.noticeUndoEmpty);
        return;
      }
      this.pasteText = this.sampleUndoStack.pop();
      this.disabledKeys.clear();
      this.recomputePlan();
      new import_obsidian3.Notice(t.noticeUndoOk);
      this.render();
      return;
    }
    if (!this.targetFile) {
      new import_obsidian3.Notice(t.noticeUndoEmpty);
      return;
    }
    const res = await undoRepairInFile(this.app, this.plugin.undoManager, this.targetFile);
    if (!res.ok) {
      new import_obsidian3.Notice(res.reason === "conflict" ? t.noticeUndoConflict : t.noticeUndoEmpty);
      return;
    }
    new import_obsidian3.Notice(t.noticeUndoOk);
    await this.loadNoteState();
    this.disabledKeys.clear();
    this.recomputePlan();
    this.render();
  }
  async addCustomRuleFromDrawer() {
    const { t } = this.plugin.getLocaleBundle();
    const candidate = {
      id: `custom-${Date.now().toString(36)}`,
      name: this.draftRule.name.trim() || this.draftRule.pattern,
      pattern: this.draftRule.pattern,
      replacement: this.draftRule.replacement,
      isRegex: Boolean(this.draftRule.isRegex),
      flags: this.draftRule.flags || "gm",
      enabled: true
    };
    const check = validateCustomRule(candidate);
    if (!check.valid) {
      new import_obsidian3.Notice(t.customRuleInvalidError);
      return false;
    }
    this.plugin.settings.customRules.push(candidate);
    this.enabledRules["custom-rules"] = true;
    await this.plugin.saveSettings();
    this.draftRule = { name: "", pattern: "", replacement: "", isRegex: false, flags: "gm" };
    new import_obsidian3.Notice(t.noticeRuleAdded(candidate.name));
    this.recomputePlan();
    this.render();
    return true;
  }
  render() {
    const { contentEl } = this;
    const { t, sample } = this.plugin.getLocaleBundle();
    contentEl.empty();
    const shell = contentEl.createDiv({ cls: "pd-shell" });
    const header = shell.createDiv({ cls: "pd-header" });
    const titleGroup = header.createDiv({ cls: "pd-title-group" });
    const titleRow = titleGroup.createDiv({ cls: "pd-title-row" });
    const iconWrap = titleRow.createSpan({ cls: "pd-title-icon" });
    renderLucideIcon(iconWrap, "stethoscope");
    titleRow.createSpan({ cls: "pd-title-text", text: t.pluginName });
    if (this.sampleMode) {
      titleRow.createSpan({ cls: "pd-note-pill pd-pill-accent", text: sample.label });
    } else if (this.targetFile) {
      titleRow.createSpan({ cls: "pd-note-pill", text: this.targetFile.basename || this.targetFile.path });
    } else {
      titleRow.createSpan({ cls: "pd-note-pill", text: t.scopePaste });
    }
    titleGroup.createDiv({ cls: "pd-subtitle", text: t.modalSubtitle });
    const headerActions = header.createDiv({ cls: "pd-header-actions" });
    if (!this.sampleMode) {
      const sampleBtn = headerActions.createEl("button", {
        cls: "pd-btn pd-btn-ghost",
        text: t.btnTrySample,
        attr: { type: "button" }
      });
      sampleBtn.addEventListener("click", () => {
        this.loadSampleState();
        this.recomputePlan();
        this.render();
      });
    }
    const undoCount = this.sampleMode ? this.sampleUndoStack.length : this.targetFile ? this.plugin.undoManager.count(this.targetFile.path) : 0;
    const undoBtn = headerActions.createEl("button", {
      cls: "pd-btn pd-btn-ghost",
      attr: { type: "button", title: t.btnUndoTooltip }
    });
    const undoIcon = undoBtn.createSpan({ cls: "pd-btn-icon" });
    renderLucideIcon(undoIcon, "undo-2");
    undoBtn.createSpan({ text: undoCount > 0 ? `${t.btnUndo} (${undoCount})` : t.btnUndo });
    undoBtn.disabled = undoCount === 0;
    undoBtn.addEventListener("click", () => {
      this.handleUndo();
    });
    const closeBtn = headerActions.createEl("button", {
      cls: "pd-btn pd-btn-ghost",
      text: t.btnClose,
      attr: { type: "button" }
    });
    closeBtn.addEventListener("click", () => this.close());
    const body = shell.createDiv({ cls: "pd-body" });
    if (this.sampleMode) {
      const banner = body.createDiv({ cls: "pd-banner pd-banner-sample" });
      const textWrap = banner.createDiv({ cls: "pd-banner-text" });
      textWrap.createEl("strong", { text: `${t.sampleBannerTitle}: ` });
      textWrap.createSpan({ text: t.sampleBannerDesc });
      const resetBtn = banner.createEl("button", {
        cls: "pd-btn pd-btn-secondary",
        text: t.sampleResetBtn,
        attr: { type: "button" }
      });
      resetBtn.addEventListener("click", () => {
        this.loadSampleState();
        this.recomputePlan();
        this.render();
      });
    }
    if (this.conflictDetected) {
      const warn = body.createDiv({ cls: "pd-banner pd-banner-warn" });
      warn.createDiv({ cls: "pd-banner-text", text: t.conflictBanner });
      const reloadBtn = warn.createEl("button", {
        cls: "pd-btn pd-btn-secondary",
        text: t.btnReloadNote,
        attr: { type: "button" }
      });
      reloadBtn.addEventListener("click", async () => {
        await this.loadNoteState();
        this.disabledKeys.clear();
        this.recomputePlan();
        this.render();
      });
    }
    const toolbar = body.createDiv({ cls: "pd-toolbar" });
    if (!this.sampleMode) {
      const scopeSeg = toolbar.createDiv({ cls: "pd-segmented" });
      const scopes = [{ id: "paste", label: t.scopePaste }];
      if (this.targetFile) {
        if (this.selectionRange) {
          scopes.push({ id: "selection", label: t.scopeSelection(this.selectionRange.lineCount) });
        }
        scopes.push({
          id: "section",
          label: t.scopeSection(this.sectionRange ? this.sectionRange.heading : "")
        });
        scopes.push({ id: "note", label: t.scopeWholeNote });
      }
      for (const sc of scopes) {
        const btn = scopeSeg.createEl("button", {
          cls: `pd-seg-btn${this.scope === sc.id ? " is-active" : ""}`,
          text: sc.label,
          attr: { type: "button" }
        });
        btn.addEventListener("click", () => {
          this.scope = sc.id;
          this.disabledKeys.clear();
          this.recomputePlan();
          this.render();
        });
      }
    }
    const langSeg = toolbar.createDiv({ cls: "pd-segmented" });
    const detectedLang = this.plan ? this.plan.stats.detectedLanguage : "en";
    const langs = [
      { id: "auto", label: t.langAuto(detectedLang) },
      { id: "ja", label: t.langJa },
      { id: "zh", label: t.langZh },
      { id: "en", label: t.langEn }
    ];
    for (const lg of langs) {
      const btn = langSeg.createEl("button", {
        cls: `pd-seg-btn${this.textLanguage === lg.id ? " is-active" : ""}`,
        text: lg.label,
        attr: { type: "button" }
      });
      btn.addEventListener("click", () => {
        this.textLanguage = lg.id;
        this.disabledKeys.clear();
        this.recomputePlan();
        this.render();
      });
    }
    const presetGroup = toolbar.createDiv({ cls: "pd-preset-group" });
    presetGroup.createSpan({ cls: "pd-field-label", text: t.presetLabel });
    const presetDefs = [
      { id: "all", label: t.presetAll },
      { id: "pdf", label: t.presetPdf },
      { id: "ai", label: t.presetAi },
      { id: "word", label: t.presetWord }
    ];
    for (const pr of presetDefs) {
      const btn = presetGroup.createEl("button", {
        cls: `pd-chip-btn${this.activePreset === pr.id ? " is-active" : ""}`,
        text: pr.label,
        attr: { type: "button" }
      });
      btn.addEventListener("click", () => this.applyPreset(pr.id));
    }
    if (this.sampleMode || this.scope === "paste") {
      const inputCard = body.createDiv({ cls: "pd-card pd-input-card" });
      const inputHead = inputCard.createDiv({ cls: "pd-card-head" });
      inputHead.createSpan({ cls: "pd-card-title", text: t.stepInput });
      if (!this.sampleMode) {
        const clipBtn = inputHead.createEl("button", {
          cls: "pd-btn pd-btn-secondary pd-btn-xs",
          attr: { type: "button" }
        });
        const clipIcon = clipBtn.createSpan({ cls: "pd-btn-icon" });
        renderLucideIcon(clipIcon, "clipboard-paste");
        clipBtn.createSpan({ text: t.btnPasteClipboard });
        clipBtn.addEventListener("click", () => this.readClipboardIntoInput());
      }
      const textarea = inputCard.createEl("textarea", {
        cls: "pd-source-textarea",
        attr: { rows: "3", placeholder: t.inputPlaceholder }
      });
      textarea.value = this.pasteText;
      textarea.addEventListener("input", () => {
        this.pasteText = textarea.value;
        this.disabledKeys.clear();
        this.recomputePlan();
        this.updatePreviewAndFooter(previewHost, footerEl, rulesHost);
      });
    }
    const rulesHost = body.createDiv({ cls: "pd-rules-host" });
    this.renderRulesCard(rulesHost);
    const previewHost = body.createDiv({ cls: "pd-preview-host" });
    this.renderPreviewCard(previewHost);
    const footerEl = shell.createDiv({ cls: "pd-footer" });
    this.renderFooter(footerEl);
  }
  updatePreviewAndFooter(previewHost, footerEl, rulesHost) {
    this.renderRulesCard(rulesHost);
    this.renderPreviewCard(previewHost);
    this.renderFooter(footerEl);
  }
  renderRulesCard(host) {
    const { t } = this.plugin.getLocaleBundle();
    host.empty();
    const card = host.createDiv({ cls: "pd-card" });
    const head = card.createDiv({ cls: "pd-card-head" });
    head.createSpan({ cls: "pd-card-title", text: t.stepRules });
    const prot = this.plan ? this.plan.stats.protected : { codeBlocks: 0, inlineCode: 0, mathBlocks: 0, inlineMath: 0 };
    const mathTotal = (prot.mathBlocks || 0) + (prot.inlineMath || 0);
    const shield = head.createDiv({ cls: "pd-shield-pill" });
    const shieldIcon = shield.createSpan({ cls: "pd-shield-icon" });
    renderLucideIcon(shieldIcon, "shield-check");
    shield.createSpan({ text: t.protectedSummary(prot.codeBlocks || 0, prot.inlineCode || 0, mathTotal) });
    const chipRow = card.createDiv({ cls: "pd-rule-chips" });
    const counts = this.plan ? this.plan.countsByRule : {};
    for (const ruleId of DISPLAY_RULE_ORDER) {
      const active = Boolean(this.enabledRules[ruleId]);
      const count = counts[ruleId] || 0;
      const chip = chipRow.createEl("button", {
        cls: `pd-rule-chip pd-rule-${ruleId}${active ? " is-active" : ""}`,
        attr: { type: "button", "aria-pressed": String(active) }
      });
      chip.createSpan({ cls: "pd-rule-dot" });
      chip.createSpan({ text: getRuleLabel(ruleId, t) });
      if (count > 0) {
        chip.createSpan({ cls: "pd-rule-count", text: String(count) });
      } else if (ruleId === "custom-rules" && this.plugin.settings.customRules.length > 0) {
        chip.createSpan({ cls: "pd-rule-count", text: String(this.plugin.settings.customRules.length) });
      }
      chip.addEventListener("click", () => {
        this.enabledRules[ruleId] = !this.enabledRules[ruleId];
        this.activePreset = "custom";
        this.disabledKeys.clear();
        this.recomputePlan();
        this.render();
      });
    }
    const optBar = card.createDiv({ cls: "pd-options-bar" });
    const headingGroup = optBar.createDiv({ cls: "pd-opt-item" });
    headingGroup.createSpan({ cls: "pd-field-label", text: t.optAiBaseHeading });
    const headingSel = headingGroup.createEl("select", { cls: "pd-select" });
    for (const [val, label] of [
      ["0", t.headingKeep],
      ["1", t.headingH1],
      ["2", t.headingH2],
      ["3", t.headingH3]
    ]) {
      const opt = headingSel.createEl("option", { value: val, text: label });
      if (String(this.aiBaseHeadingLevel) === val) opt.selected = true;
    }
    headingSel.addEventListener("change", () => {
      this.aiBaseHeadingLevel = Number(headingSel.value);
      this.disabledKeys.clear();
      this.recomputePlan();
      this.render();
    });
    const bulletGroup = optBar.createDiv({ cls: "pd-opt-item" });
    bulletGroup.createSpan({ cls: "pd-field-label", text: t.optBulletStyle });
    const bulletSel = bulletGroup.createEl("select", { cls: "pd-select" });
    for (const val of ["-", "*"]) {
      const opt = bulletSel.createEl("option", { value: val, text: val });
      if (this.bulletStyle === val) opt.selected = true;
    }
    bulletSel.addEventListener("change", () => {
      this.bulletStyle = bulletSel.value;
      this.disabledKeys.clear();
      this.recomputePlan();
      this.render();
    });
    const makeToggle = (label, checked, onChange) => {
      const lbl = optBar.createEl("label", { cls: "pd-checkbox-label" });
      const cb = lbl.createEl("input", { type: "checkbox" });
      cb.checked = checked;
      lbl.createSpan({ text: label });
      cb.addEventListener("change", () => {
        onChange(cb.checked);
        this.disabledKeys.clear();
        this.recomputePlan();
        this.render();
      });
    };
    makeToggle(t.optPromoteBoldHeadings, this.promoteBoldHeadings, (v) => {
      this.promoteBoldHeadings = v;
    });
    makeToggle(t.optPanguSpacing, this.panguSpacing, (v) => {
      this.panguSpacing = v;
    });
    makeToggle(t.optNormalizeQuotes, this.normalizeQuotes, (v) => {
      this.normalizeQuotes = v;
    });
    const customToggleBtn = optBar.createEl("button", {
      cls: `pd-btn pd-btn-secondary pd-btn-xs pd-custom-toggle${this.showCustomDrawer ? " is-active" : ""}`,
      attr: { type: "button" }
    });
    const gearIcon = customToggleBtn.createSpan({ cls: "pd-btn-icon" });
    renderLucideIcon(gearIcon, "sliders-horizontal");
    customToggleBtn.createSpan({
      text: `${t.btnManageCustomRules} (${this.plugin.settings.customRules.length})`
    });
    customToggleBtn.addEventListener("click", () => {
      this.showCustomDrawer = !this.showCustomDrawer;
      this.render();
    });
    if (this.showCustomDrawer) {
      const drawer = card.createDiv({ cls: "pd-custom-drawer" });
      drawer.createDiv({ cls: "pd-custom-drawer-title", text: t.customRulesTitle });
      const rules = this.plugin.settings.customRules;
      if (rules.length === 0) {
        drawer.createDiv({ cls: "pd-empty-inline", text: t.customRulesEmpty });
      } else {
        const listEl = drawer.createDiv({ cls: "pd-custom-list" });
        for (let idx = 0; idx < rules.length; idx += 1) {
          const rule = rules[idx];
          const row = listEl.createDiv({ cls: "pd-custom-row" });
          const cb = row.createEl("input", { type: "checkbox" });
          cb.checked = rule.enabled;
          cb.addEventListener("change", async () => {
            rule.enabled = cb.checked;
            await this.plugin.saveSettings();
            this.recomputePlan();
            this.render();
          });
          const info = row.createDiv({ cls: "pd-custom-row-info" });
          info.createSpan({ cls: "pd-custom-row-name", text: rule.name || rule.pattern });
          const expr = rule.isRegex ? `/${rule.pattern}/${rule.flags || "gm"}` : `"${rule.pattern}"`;
          info.createSpan({
            cls: "pd-custom-row-expr",
            text: `${expr} \u2192 "${rule.replacement}"`
          });
          const delBtn = row.createEl("button", {
            cls: "pd-btn pd-btn-ghost pd-btn-xs",
            text: t.btnDeleteRule,
            attr: { type: "button" }
          });
          delBtn.addEventListener("click", async () => {
            this.plugin.settings.customRules.splice(idx, 1);
            await this.plugin.saveSettings();
            new import_obsidian3.Notice(t.noticeRuleDeleted);
            this.recomputePlan();
            this.render();
          });
        }
      }
      const form = drawer.createDiv({ cls: "pd-custom-form" });
      const nameIn = form.createEl("input", {
        cls: "pd-input",
        type: "text",
        attr: { placeholder: t.customRuleNamePlaceholder, value: this.draftRule.name }
      });
      nameIn.addEventListener("input", () => {
        this.draftRule.name = nameIn.value;
      });
      const patIn = form.createEl("input", {
        cls: "pd-input",
        type: "text",
        attr: { placeholder: t.customRulePatternPlaceholder, value: this.draftRule.pattern }
      });
      patIn.addEventListener("input", () => {
        this.draftRule.pattern = patIn.value;
      });
      const repIn = form.createEl("input", {
        cls: "pd-input",
        type: "text",
        attr: { placeholder: t.customRuleReplacePlaceholder, value: this.draftRule.replacement }
      });
      repIn.addEventListener("input", () => {
        this.draftRule.replacement = repIn.value;
      });
      const formActions = form.createDiv({ cls: "pd-custom-form-actions" });
      const rxLabel = formActions.createEl("label", { cls: "pd-checkbox-label" });
      const rxCb = rxLabel.createEl("input", { type: "checkbox" });
      rxCb.checked = this.draftRule.isRegex;
      rxLabel.createSpan({ text: t.customRuleRegexLabel });
      const flIn = formActions.createEl("input", {
        cls: "pd-input pd-input-sm",
        type: "text",
        attr: { placeholder: t.customRuleFlagsPlaceholder, value: this.draftRule.flags }
      });
      flIn.disabled = !this.draftRule.isRegex;
      rxCb.addEventListener("change", () => {
        this.draftRule.isRegex = rxCb.checked;
        flIn.disabled = !this.draftRule.isRegex;
      });
      flIn.addEventListener("input", () => {
        this.draftRule.flags = flIn.value;
      });
      const addBtn = formActions.createEl("button", {
        cls: "pd-btn pd-btn-primary pd-btn-xs",
        text: t.btnAddRule,
        attr: { type: "button" }
      });
      addBtn.addEventListener("click", () => this.addCustomRuleFromDrawer());
    }
  }
  renderPreviewCard(host) {
    const { t } = this.plugin.getLocaleBundle();
    host.empty();
    const card = host.createDiv({ cls: "pd-card pd-preview-card" });
    const head = card.createDiv({ cls: "pd-card-head" });
    head.createSpan({ cls: "pd-card-title", text: t.stepPreview });
    const total = this.plan ? this.plan.stats.totalChanges : 0;
    const selected = this.plan ? this.plan.stats.selectedChanges : 0;
    const tabSeg = head.createDiv({ cls: "pd-segmented" });
    const tabChangesBtn = tabSeg.createEl("button", {
      cls: `pd-seg-btn${this.previewTab === "changes" ? " is-active" : ""}`,
      text: t.tabChanges(selected, total),
      attr: { type: "button" }
    });
    tabChangesBtn.addEventListener("click", () => {
      this.previewTab = "changes";
      this.render();
    });
    const tabCompareBtn = tabSeg.createEl("button", {
      cls: `pd-seg-btn${this.previewTab === "compare" ? " is-active" : ""}`,
      text: t.tabCompare,
      attr: { type: "button" }
    });
    tabCompareBtn.addEventListener("click", () => {
      this.previewTab = "compare";
      this.render();
    });
    const source = this.getSourceText();
    if (!source || !source.trim()) {
      const empty = card.createDiv({ cls: "pd-empty-state" });
      empty.createDiv({ cls: "pd-empty-title", text: t.emptyInputTitle });
      empty.createDiv({ cls: "pd-empty-desc", text: t.emptyInputDesc });
      return;
    }
    if (this.previewTab === "compare") {
      this.renderCompareView(card, t);
      return;
    }
    if (!this.plan || this.plan.changes.length === 0) {
      card.createDiv({ cls: "pd-empty-inline", text: t.noRepairsFound });
      return;
    }
    const controlsRow = card.createDiv({ cls: "pd-preview-controls" });
    const filterBar = controlsRow.createDiv({ cls: "pd-filter-bar" });
    const addFilterBtn = (id, label) => {
      const btn = filterBar.createEl("button", {
        cls: `pd-chip-btn${this.changeFilter === id ? " is-active" : ""}`,
        text: label,
        attr: { type: "button" }
      });
      btn.addEventListener("click", () => {
        this.changeFilter = id;
        this.render();
      });
    };
    addFilterBtn("all", `${t.filterAll} (${total})`);
    if (this.plan.stats.candidateChanges > 0) {
      addFilterBtn("candidates", `${t.filterCandidates} (${this.plan.stats.candidateChanges})`);
    }
    for (const r of DISPLAY_RULE_ORDER) {
      const cnt = this.plan.countsByRule[r] || 0;
      if (cnt > 0) {
        addFilterBtn(r, `${getRuleLabel(r, t)} (${cnt})`);
      }
    }
    const bulkActions = controlsRow.createDiv({ cls: "pd-bulk-actions" });
    const selAllBtn = bulkActions.createEl("button", {
      cls: "pd-btn pd-btn-ghost pd-btn-xs",
      text: t.btnSelectAll,
      attr: { type: "button" }
    });
    selAllBtn.addEventListener("click", () => this.selectAllChanges());
    const deselAllBtn = bulkActions.createEl("button", {
      cls: "pd-btn pd-btn-ghost pd-btn-xs",
      text: t.btnDeselectAll,
      attr: { type: "button" }
    });
    deselAllBtn.addEventListener("click", () => this.deselectAllChanges());
    const visibleChanges = this.plan.changes.map((ch, idx) => ({ ch, idx })).filter(({ ch }) => {
      if (this.changeFilter === "all") return true;
      if (this.changeFilter === "candidates") return ch.isCandidate;
      return ch.ruleId === this.changeFilter;
    }).sort((a, b) => a.ch.line - b.ch.line || a.idx - b.idx).map(({ ch }) => ch);
    const listWrap = card.createDiv({ cls: "pd-changes-list" });
    for (const ch of visibleChanges) {
      const row = listWrap.createDiv({
        cls: `pd-change-row${ch.selected ? "" : " is-unchecked"}${ch.isCandidate ? " is-candidate" : ""}`
      });
      const cbWrap = row.createDiv({ cls: "pd-change-check" });
      const cb = cbWrap.createEl("input", { type: "checkbox" });
      cb.checked = ch.selected;
      cb.addEventListener("change", () => this.toggleSingleChange(ch.key));
      const meta = row.createDiv({ cls: "pd-change-meta" });
      meta.createSpan({ cls: "pd-line-badge", text: t.linePrefix(ch.line) });
      meta.createSpan({
        cls: `pd-badge pd-badge-${ch.ruleId}`,
        text: getRuleLabel(ch.ruleId, t)
      });
      if (ch.isCandidate) {
        meta.createSpan({ cls: "pd-badge pd-badge-candidate", text: t.badgeCandidate });
      }
      if (ch.detail) {
        meta.createSpan({ cls: "pd-detail-text", text: ch.detail });
      }
      const diffBox = row.createDiv({ cls: "pd-change-diff" });
      const beforeEl = diffBox.createDiv({ cls: "pd-diff-side pd-diff-before" });
      if (ch.prefix) beforeEl.createSpan({ cls: "pd-diff-ctx", text: truncateDisplay(ch.prefix, 26) });
      const beforeCoreShown = /^\s+$/.test(ch.beforeCore) || ch.beforeCore.includes("\n") || /[\u00A0\u200B\uFEFF\u3000]/.test(ch.beforeCore) ? visualizeWhitespace(ch.beforeCore) : ch.beforeCore;
      if (beforeCoreShown) {
        beforeEl.createSpan({ cls: "pd-diff-del", text: truncateDisplay(beforeCoreShown, 52) });
      } else {
        beforeEl.createSpan({ cls: "pd-diff-empty-mark", text: "\u2205" });
      }
      if (ch.suffix) beforeEl.createSpan({ cls: "pd-diff-ctx", text: truncateDisplay(ch.suffix, 26) });
      diffBox.createSpan({ cls: "pd-diff-arrow", text: "\u2192" });
      const afterEl = diffBox.createDiv({ cls: "pd-diff-side pd-diff-after" });
      if (ch.prefix) afterEl.createSpan({ cls: "pd-diff-ctx", text: truncateDisplay(ch.prefix, 26) });
      const afterCoreShown = ch.afterCore === "" ? "" : /^\s+$/.test(ch.afterCore) || ch.afterCore.includes("\n") ? visualizeWhitespace(ch.afterCore) : ch.afterCore;
      if (afterCoreShown) {
        afterEl.createSpan({ cls: "pd-diff-ins", text: truncateDisplay(afterCoreShown, 52) });
      } else if (!ch.prefix && !ch.suffix) {
        afterEl.createSpan({ cls: "pd-diff-removed-mark", text: "\u2205" });
      }
      if (ch.suffix) afterEl.createSpan({ cls: "pd-diff-ctx", text: truncateDisplay(ch.suffix, 26) });
    }
  }
  renderCompareView(card, t) {
    const grid = card.createDiv({ cls: "pd-compare-grid" });
    const headRow = grid.createDiv({ cls: "pd-compare-head" });
    headRow.createDiv({ cls: "pd-compare-col-title", text: t.colBefore });
    headRow.createDiv({ cls: "pd-compare-col-title", text: t.colAfter });
    const rowsWrap = grid.createDiv({ cls: "pd-compare-rows" });
    for (const row of this.lineDiff) {
      const rEl = rowsWrap.createDiv({ cls: `pd-compare-row pd-cmp-${row.type}` });
      const leftCell = rEl.createDiv({ cls: "pd-compare-cell pd-compare-left" });
      leftCell.createSpan({
        cls: "pd-cmp-lnum",
        text: row.leftLine !== null ? String(row.leftLine) : ""
      });
      leftCell.createSpan({ cls: "pd-cmp-code", text: row.leftText });
      const rightCell = rEl.createDiv({ cls: "pd-compare-cell pd-compare-right" });
      rightCell.createSpan({
        cls: "pd-cmp-lnum",
        text: row.rightLine !== null ? String(row.rightLine) : ""
      });
      rightCell.createSpan({ cls: "pd-cmp-code", text: row.rightText });
    }
  }
  renderFooter(footerEl) {
    const { t } = this.plugin.getLocaleBundle();
    footerEl.empty();
    const total = this.plan ? this.plan.stats.totalChanges : 0;
    const selected = this.plan ? this.plan.stats.selectedChanges : 0;
    const summaryEl = footerEl.createDiv({ cls: "pd-footer-summary" });
    summaryEl.setText(t.footerSummary(selected, total));
    const actions = footerEl.createDiv({ cls: "pd-footer-actions" });
    const copyBtn = actions.createEl("button", {
      cls: "pd-btn pd-btn-secondary",
      attr: { type: "button" }
    });
    const copyIcon = copyBtn.createSpan({ cls: "pd-btn-icon" });
    renderLucideIcon(copyIcon, "copy");
    copyBtn.createSpan({ text: t.btnCopyRepaired });
    copyBtn.disabled = !this.plan || !this.plan.outputText;
    copyBtn.addEventListener("click", () => this.copyRepairedToClipboard());
    const cancelBtn = actions.createEl("button", {
      cls: "pd-btn pd-btn-ghost",
      text: t.btnCancel,
      attr: { type: "button" }
    });
    cancelBtn.addEventListener("click", () => this.close());
    let primaryLabel = t.btnApplyNote;
    if (this.sampleMode) {
      primaryLabel = t.btnApplySample;
    } else if (this.scope === "paste") {
      primaryLabel = this.selectionRange ? t.btnReplaceSelection : t.btnInsertNote;
    }
    const applyBtn = actions.createEl("button", {
      cls: "pd-btn pd-btn-primary",
      text: primaryLabel,
      attr: { type: "button" }
    });
    const canApply = this.sampleMode ? Boolean(this.plan && this.plan.changed) : this.targetFile ? this.scope === "paste" ? Boolean(this.plan && this.plan.outputText) : Boolean(this.plan && this.plan.changed) : false;
    applyBtn.disabled = !canApply || this.conflictDetected;
    applyBtn.addEventListener("click", () => this.handleApply());
  }
};

// src/main.js
function extractSelectionRange(editor) {
  if (!editor || typeof editor.somethingSelected !== "function" || !editor.somethingSelected() || typeof editor.getCursor !== "function" || typeof editor.posToOffset !== "function") {
    return null;
  }
  const from = editor.getCursor("from");
  const to = editor.getCursor("to");
  if (!from || !to) return null;
  const startOffset = editor.posToOffset(from);
  const endOffset = editor.posToOffset(to);
  if (endOffset <= startOffset) return null;
  return {
    startOffset,
    endOffset,
    startLine: from.line,
    endLine: to.line,
    lineCount: to.line - from.line + 1
  };
}
var PasteDoctorPlugin = class extends import_obsidian4.Plugin {
  async onload() {
    this.settings = sanitizeSettings(await this.loadData());
    this.undoManager = new PasteDoctorUndoManager();
    const { t } = this.getLocaleBundle();
    this.addRibbonIcon("stethoscope", t.ribbonTooltip, () => {
      this.openDoctorModal();
    });
    this.addCommand({
      id: "open-modal",
      name: t.cmdOpenModal,
      callback: () => this.openDoctorModal()
    });
    this.addCommand({
      id: "paste-and-repair",
      name: t.cmdPasteAndRepair,
      callback: () => this.openPasteFromClipboardModal()
    });
    this.addCommand({
      id: "quick-repair",
      name: t.cmdQuickRepair,
      callback: () => this.quickRepairActive()
    });
    this.addCommand({
      id: "paste-clean-now",
      name: t.cmdQuickPasteRepair,
      callback: () => this.quickPasteFromClipboard()
    });
    this.addCommand({
      id: "undo-last",
      name: t.cmdUndoLast,
      callback: () => this.undoActiveNoteRepair()
    });
    this.addCommand({
      id: "try-sample",
      name: t.cmdTrySample,
      callback: () => this.openSampleModal()
    });
    this.registerEvent(
      this.app.workspace.on("editor-menu", (menu, editor, info) => {
        const file = info && info.file ? info.file : this.app.workspace.getActiveFile();
        if (!file || !editor || typeof editor.getValue !== "function") return;
        const selectionRange = extractSelectionRange(editor);
        const cursor = typeof editor.getCursor === "function" ? editor.getCursor() : { line: 0 };
        const bundle = this.getLocaleBundle();
        if (selectionRange) {
          menu.addItem((item) => {
            item.setTitle(bundle.t.contextMenuRepairSelection).setIcon("stethoscope").onClick(() => {
              new PasteDoctorModal(this.app, this, {
                file,
                selectionRange,
                cursorLine: cursor.line,
                initialScope: "selection"
              }).open();
            });
          });
        }
        menu.addItem((item) => {
          item.setTitle(bundle.t.contextMenuPasteRepair).setIcon("clipboard-paste").onClick(() => {
            this.openPasteFromClipboardModal();
          });
        });
      })
    );
    this.registerEvent(
      this.app.workspace.on("editor-paste", (evt, editor, info) => {
        if (!this.settings || !this.settings.interceptPaste) return;
        if (!evt || evt.defaultPrevented || !evt.clipboardData) return;
        const rawText = evt.clipboardData.getData("text/plain");
        if (!rawText || rawText.trim().length < 8) return;
        const plan = buildRepairPlan(rawText, this.getRepairOptions());
        if (!plan.changed || plan.stats.selectedChanges === 0) return;
        evt.preventDefault();
        const file = info && info.file ? info.file : this.app.workspace.getActiveFile();
        const selectionRange = extractSelectionRange(editor);
        const cursor = typeof editor.getCursor === "function" ? editor.getCursor() : { line: 0 };
        if (this.settings.interceptMode === "auto") {
          this.insertRepairedTextIntoActive(rawText, plan);
        } else {
          new PasteDoctorModal(this.app, this, {
            file,
            selectionRange,
            cursorLine: cursor.line,
            initialScope: "paste",
            initialPasteText: rawText
          }).open();
        }
      })
    );
    this.addSettingTab(new PasteDoctorSettingTab(this.app, this));
  }
  onunload() {
    if (this.undoManager) {
      this.undoManager.clear();
    }
  }
  getLocaleBundle() {
    return getLocaleBundle(this.settings ? this.settings.language : "auto", import_obsidian4.getLanguage);
  }
  getRepairOptions() {
    return {
      enabledRules: this.settings.enabledRules,
      textLanguage: this.settings.textLanguage,
      aiBaseHeadingLevel: this.settings.aiBaseHeadingLevel,
      bulletStyle: this.settings.bulletStyle,
      panguSpacing: this.settings.panguSpacing,
      promoteBoldHeadings: this.settings.promoteBoldHeadings,
      normalizeQuotes: this.settings.normalizeQuotes,
      customRules: this.settings.customRules || []
    };
  }
  async saveSettings() {
    await this.saveData(this.settings);
  }
  getActiveContext() {
    const view = typeof this.app.workspace.getActiveViewOfType === "function" ? this.app.workspace.getActiveViewOfType(import_obsidian4.MarkdownView) : null;
    const file = view && view.file || this.app.workspace.getActiveFile();
    const editor = view ? view.editor : null;
    const selectionRange = extractSelectionRange(editor);
    const cursorLine = editor && typeof editor.getCursor === "function" ? editor.getCursor().line : 0;
    return { view, file, editor, selectionRange, cursorLine };
  }
  openDoctorModal(extraOptions = {}) {
    const { file, selectionRange, cursorLine } = this.getActiveContext();
    new PasteDoctorModal(this.app, this, {
      file,
      selectionRange,
      cursorLine,
      ...extraOptions
    }).open();
  }
  async openPasteFromClipboardModal() {
    let initialPasteText = "";
    if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.readText === "function") {
      try {
        initialPasteText = await navigator.clipboard.readText();
      } catch {
        initialPasteText = "";
      }
    }
    this.openDoctorModal({
      initialScope: "paste",
      initialPasteText
    });
  }
  openSampleModal() {
    new PasteDoctorModal(this.app, this, { sampleMode: true }).open();
  }
  async insertRepairedTextIntoActive(rawText, existingPlan = null) {
    const { t } = this.getLocaleBundle();
    const { file, editor, selectionRange } = this.getActiveContext();
    if (!file) {
      new import_obsidian4.Notice(t.noticeQuickNone);
      return false;
    }
    const plan = existingPlan || buildRepairPlan(rawText, this.getRepairOptions());
    const snapshot = await readCurrentFileContent(this.app, file);
    let nextContent;
    if (selectionRange) {
      nextContent = snapshot.slice(0, selectionRange.startOffset) + plan.outputText + snapshot.slice(selectionRange.endOffset);
    } else if (editor && typeof editor.getCursor === "function" && typeof editor.posToOffset === "function") {
      const offset = editor.posToOffset(editor.getCursor());
      nextContent = snapshot.slice(0, offset) + plan.outputText + snapshot.slice(offset);
    } else {
      nextContent = snapshot ? `${snapshot}

${plan.outputText}` : plan.outputText;
    }
    const res = await applyRepairToFile(
      this.app,
      this.undoManager,
      file,
      snapshot,
      nextContent,
      `paste (${plan.stats.selectedChanges} repairs)`
    );
    if (!res.ok) {
      new import_obsidian4.Notice(t.noticeConflict);
      return false;
    }
    new import_obsidian4.Notice(t.noticeInserted(plan.stats.selectedChanges));
    return true;
  }
  async quickPasteFromClipboard() {
    const { t } = this.getLocaleBundle();
    if (typeof navigator === "undefined" || !navigator.clipboard || typeof navigator.clipboard.readText !== "function") {
      new import_obsidian4.Notice(t.noticeClipboardEmpty);
      return false;
    }
    let clip = "";
    try {
      clip = await navigator.clipboard.readText();
    } catch {
      new import_obsidian4.Notice(t.noticeClipboardEmpty);
      return false;
    }
    if (!clip) {
      new import_obsidian4.Notice(t.noticeClipboardEmpty);
      return false;
    }
    return this.insertRepairedTextIntoActive(clip);
  }
  async quickRepairActive() {
    const { t } = this.getLocaleBundle();
    const { file, selectionRange } = this.getActiveContext();
    if (!file) {
      new import_obsidian4.Notice(t.noticeQuickNone);
      return false;
    }
    const snapshot = await readCurrentFileContent(this.app, file);
    const targetText = selectionRange ? snapshot.slice(selectionRange.startOffset, selectionRange.endOffset) : snapshot;
    const plan = buildRepairPlan(targetText, this.getRepairOptions());
    if (!plan.changed || plan.stats.selectedChanges === 0) {
      new import_obsidian4.Notice(t.noticeQuickNone);
      return false;
    }
    const nextContent = selectionRange ? snapshot.slice(0, selectionRange.startOffset) + plan.outputText + snapshot.slice(selectionRange.endOffset) : plan.outputText;
    const res = await applyRepairToFile(
      this.app,
      this.undoManager,
      file,
      snapshot,
      nextContent,
      `quick (${plan.stats.selectedChanges} repairs)`
    );
    if (!res.ok) {
      new import_obsidian4.Notice(t.noticeConflict);
      return false;
    }
    new import_obsidian4.Notice(t.noticeApplied(plan.stats.selectedChanges));
    return true;
  }
  async undoActiveNoteRepair() {
    const { t } = this.getLocaleBundle();
    const file = this.app.workspace.getActiveFile();
    if (!file) {
      new import_obsidian4.Notice(t.noticeUndoEmpty);
      return false;
    }
    const res = await undoRepairInFile(this.app, this.undoManager, file);
    if (!res.ok) {
      new import_obsidian4.Notice(res.reason === "conflict" ? t.noticeUndoConflict : t.noticeUndoEmpty);
      return false;
    }
    new import_obsidian4.Notice(t.noticeUndoOk);
    return true;
  }
};
PasteDoctorPlugin._internal = {
  MESSAGES,
  SAMPLE_DATA,
  SUPPORTED_LOCALES,
  DEFAULT_SETTINGS,
  DEFAULT_ENABLED_RULES,
  PRESETS,
  RULE_IDS,
  resolveLocale,
  getLocaleBundle,
  sanitizeSettings,
  sanitizeCustomRules,
  extractProtectedRegions,
  restoreProtectedRegions,
  detectLanguageProfile,
  cleanTrackingUrl,
  findUrlEdits,
  findTableEdits,
  findWordFormattingEdits,
  findPageNumberEdits,
  findPdfLineBreakEdits,
  findUnifyListsEdits,
  findAiHeadingEdits,
  findUnnaturalSpacesEdits,
  findCustomRuleEdits,
  validateCustomRule,
  buildRepairPlan,
  buildLineDiff,
  findSectionRange,
  PasteDoctorUndoManager,
  applyRepairToFile,
  readCurrentFileContent,
  undoRepairInFile,
  PasteDoctorModal
};
