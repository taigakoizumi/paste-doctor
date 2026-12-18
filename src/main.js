import { MarkdownView, Notice, Plugin, getLanguage } from "obsidian";
import {
  MESSAGES,
  SAMPLE_DATA,
  SUPPORTED_LOCALES,
  getLocaleBundle,
  resolveLocale,
} from "./i18n.js";
import {
  extractProtectedRegions,
  restoreProtectedRegions,
} from "./protected-regions.js";
import { detectLanguageProfile } from "./language-detect.js";
import { cleanTrackingUrl, findUrlEdits } from "./url-cleaner.js";
import { findTableEdits } from "./table-repair.js";
import {
  findAiHeadingEdits,
  findCustomRuleEdits,
  findPageNumberEdits,
  findPdfLineBreakEdits,
  findUnifyListsEdits,
  findUnnaturalSpacesEdits,
  findWordFormattingEdits,
  validateCustomRule,
} from "./repair-rules.js";
import {
  DEFAULT_ENABLED_RULES,
  PRESETS,
  RULE_IDS,
  buildLineDiff,
  buildRepairPlan,
} from "./repair-engine.js";
import {
  PasteDoctorUndoManager,
  applyRepairToFile,
  findSectionRange,
  readCurrentFileContent,
  undoRepairInFile,
} from "./undo-manager.js";
import {
  DEFAULT_SETTINGS,
  PasteDoctorSettingTab,
  sanitizeCustomRules,
  sanitizeSettings,
} from "./settings.js";
import { PasteDoctorModal } from "./doctor-modal.js";

function extractSelectionRange(editor) {
  if (
    !editor ||
    typeof editor.somethingSelected !== "function" ||
    !editor.somethingSelected() ||
    typeof editor.getCursor !== "function" ||
    typeof editor.posToOffset !== "function"
  ) {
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
    lineCount: to.line - from.line + 1,
  };
}

export default class PasteDoctorPlugin extends Plugin {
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
      callback: () => this.openDoctorModal(),
    });

    this.addCommand({
      id: "paste-and-repair",
      name: t.cmdPasteAndRepair,
      callback: () => this.openPasteFromClipboardModal(),
    });

    this.addCommand({
      id: "quick-repair",
      name: t.cmdQuickRepair,
      callback: () => this.quickRepairActive(),
    });

    this.addCommand({
      id: "paste-clean-now",
      name: t.cmdQuickPasteRepair,
      callback: () => this.quickPasteFromClipboard(),
    });

    this.addCommand({
      id: "undo-last",
      name: t.cmdUndoLast,
      callback: () => this.undoActiveNoteRepair(),
    });

    this.addCommand({
      id: "try-sample",
      name: t.cmdTrySample,
      callback: () => this.openSampleModal(),
    });

    // Editor right-click context menu
    this.registerEvent(
      this.app.workspace.on("editor-menu", (menu, editor, info) => {
        const file = info && info.file ? info.file : this.app.workspace.getActiveFile();
        if (!file || !editor || typeof editor.getValue !== "function") return;

        const selectionRange = extractSelectionRange(editor);
        const cursor = typeof editor.getCursor === "function" ? editor.getCursor() : { line: 0 };
        const bundle = this.getLocaleBundle();

        if (selectionRange) {
          menu.addItem((item) => {
            item
              .setTitle(bundle.t.contextMenuRepairSelection)
              .setIcon("stethoscope")
              .onClick(() => {
                new PasteDoctorModal(this.app, this, {
                  file,
                  selectionRange,
                  cursorLine: cursor.line,
                  initialScope: "selection",
                }).open();
              });
          });
        }

        menu.addItem((item) => {
          item
            .setTitle(bundle.t.contextMenuPasteRepair)
            .setIcon("clipboard-paste")
            .onClick(() => {
              this.openPasteFromClipboardModal();
            });
        });
      })
    );

    // Optional paste interception (disabled by default in settings)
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
            initialPasteText: rawText,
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
    return getLocaleBundle(this.settings ? this.settings.language : "auto", getLanguage);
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
      customRules: this.settings.customRules || [],
    };
  }

  async saveSettings() {
    await this.saveData(this.settings);
  }

  getActiveContext() {
    const view =
      typeof this.app.workspace.getActiveViewOfType === "function"
        ? this.app.workspace.getActiveViewOfType(MarkdownView)
        : null;
    const file = (view && view.file) || this.app.workspace.getActiveFile();
    const editor = view ? view.editor : null;
    const selectionRange = extractSelectionRange(editor);
    const cursorLine =
      editor && typeof editor.getCursor === "function" ? editor.getCursor().line : 0;
    return { view, file, editor, selectionRange, cursorLine };
  }

  openDoctorModal(extraOptions = {}) {
    const { file, selectionRange, cursorLine } = this.getActiveContext();
    new PasteDoctorModal(this.app, this, {
      file,
      selectionRange,
      cursorLine,
      ...extraOptions,
    }).open();
  }

  async openPasteFromClipboardModal() {
    let initialPasteText = "";
    if (
      typeof navigator !== "undefined" &&
      navigator.clipboard &&
      typeof navigator.clipboard.readText === "function"
    ) {
      try {
        initialPasteText = await navigator.clipboard.readText();
      } catch {
        initialPasteText = "";
      }
    }
    this.openDoctorModal({
      initialScope: "paste",
      initialPasteText,
    });
  }

  openSampleModal() {
    new PasteDoctorModal(this.app, this, { sampleMode: true }).open();
  }

  async insertRepairedTextIntoActive(rawText, existingPlan = null) {
    const { t } = this.getLocaleBundle();
    const { file, editor, selectionRange } = this.getActiveContext();
    if (!file) {
      new Notice(t.noticeQuickNone);
      return false;
    }

    const plan = existingPlan || buildRepairPlan(rawText, this.getRepairOptions());
    const snapshot = await readCurrentFileContent(this.app, file);
    let nextContent;
    if (selectionRange) {
      nextContent =
        snapshot.slice(0, selectionRange.startOffset) +
        plan.outputText +
        snapshot.slice(selectionRange.endOffset);
    } else if (editor && typeof editor.getCursor === "function" && typeof editor.posToOffset === "function") {
      const offset = editor.posToOffset(editor.getCursor());
      nextContent = snapshot.slice(0, offset) + plan.outputText + snapshot.slice(offset);
    } else {
      nextContent = snapshot ? `${snapshot}\n\n${plan.outputText}` : plan.outputText;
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
      new Notice(t.noticeConflict);
      return false;
    }
    new Notice(t.noticeInserted(plan.stats.selectedChanges));
    return true;
  }

  async quickPasteFromClipboard() {
    const { t } = this.getLocaleBundle();
    if (
      typeof navigator === "undefined" ||
      !navigator.clipboard ||
      typeof navigator.clipboard.readText !== "function"
    ) {
      new Notice(t.noticeClipboardEmpty);
      return false;
    }
    let clip = "";
    try {
      clip = await navigator.clipboard.readText();
    } catch {
      new Notice(t.noticeClipboardEmpty);
      return false;
    }
    if (!clip) {
      new Notice(t.noticeClipboardEmpty);
      return false;
    }
    return this.insertRepairedTextIntoActive(clip);
  }

  async quickRepairActive() {
    const { t } = this.getLocaleBundle();
    const { file, selectionRange } = this.getActiveContext();
    if (!file) {
      new Notice(t.noticeQuickNone);
      return false;
    }

    const snapshot = await readCurrentFileContent(this.app, file);
    const targetText = selectionRange
      ? snapshot.slice(selectionRange.startOffset, selectionRange.endOffset)
      : snapshot;

    const plan = buildRepairPlan(targetText, this.getRepairOptions());
    if (!plan.changed || plan.stats.selectedChanges === 0) {
      new Notice(t.noticeQuickNone);
      return false;
    }

    const nextContent = selectionRange
      ? snapshot.slice(0, selectionRange.startOffset) +
        plan.outputText +
        snapshot.slice(selectionRange.endOffset)
      : plan.outputText;

    const res = await applyRepairToFile(
      this.app,
      this.undoManager,
      file,
      snapshot,
      nextContent,
      `quick (${plan.stats.selectedChanges} repairs)`
    );

    if (!res.ok) {
      new Notice(t.noticeConflict);
      return false;
    }

    new Notice(t.noticeApplied(plan.stats.selectedChanges));
    return true;
  }

  async undoActiveNoteRepair() {
    const { t } = this.getLocaleBundle();
    const file = this.app.workspace.getActiveFile();
    if (!file) {
      new Notice(t.noticeUndoEmpty);
      return false;
    }
    const res = await undoRepairInFile(this.app, this.undoManager, file);
    if (!res.ok) {
      new Notice(res.reason === "conflict" ? t.noticeUndoConflict : t.noticeUndoEmpty);
      return false;
    }
    new Notice(t.noticeUndoOk);
    return true;
  }
}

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
  PasteDoctorModal,
};
