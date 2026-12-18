import { Modal, Notice, setIcon } from "obsidian";
import {
  DEFAULT_ENABLED_RULES,
  PRESETS,
  RULE_IDS,
  buildLineDiff,
  buildRepairPlan,
} from "./repair-engine.js";
import { validateCustomRule } from "./repair-rules.js";
import {
  applyRepairToFile,
  findSectionRange,
  getActiveEditorForFile,
  readCurrentFileContent,
  undoRepairInFile,
} from "./undo-manager.js";

function renderLucideIcon(el, name) {
  if (typeof setIcon === "function") {
    try {
      setIcon(el, name);
    } catch {
      // Ignore if icon unavailable
    }
  }
}

function visualizeWhitespace(str) {
  if (str === "") return "";
  return str
    .replace(/\n/g, "↵")
    .replace(/\t/g, "→")
    .replace(/\u00A0/g, "⍽")
    .replace(/\u3000/g, "□")
    .replace(/[\u200B\u200C\u200D\uFEFF\u00AD]/g, "◌")
    .replace(/ /g, "·");
}

function truncateDisplay(str, maxLen = 72) {
  const flat = String(str || "").replace(/\n/g, "↵");
  if (flat.length <= maxLen) return flat;
  return `${flat.slice(0, maxLen - 1)}…`;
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

const DISPLAY_RULE_ORDER = [
  "pdf-linebreaks",
  "page-numbers",
  "unnatural-spaces",
  "unify-lists",
  "word-formatting",
  "ai-headings",
  "repair-tables",
  "clean-urls",
  "custom-rules",
];

export class PasteDoctorModal extends Modal {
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

    // Repair configuration (cloned from settings)
    this.activePreset = "all";
    this.enabledRules = { ...DEFAULT_ENABLED_RULES, ...plugin.settings.enabledRules };
    this.textLanguage = plugin.settings.textLanguage || "auto";
    this.aiBaseHeadingLevel = plugin.settings.aiBaseHeadingLevel;
    this.bulletStyle = plugin.settings.bulletStyle || "-";
    this.panguSpacing = Boolean(plugin.settings.panguSpacing);
    this.promoteBoldHeadings = Boolean(plugin.settings.promoteBoldHeadings);
    this.normalizeQuotes = Boolean(plugin.settings.normalizeQuotes);

    // Selection & preview state
    this.disabledKeys = new Set();
    this.previewTab = options.initialTab === "compare" ? "compare" : "changes";
    this.changeFilter = "all"; // "all" | "candidates" | ruleId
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
      customRules: this.plugin.settings.customRules || [],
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
    // Two passes ensure newly exposed downstream keys are also disabled cleanly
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
        // Fallback notice below
      }
    }
    new Notice(t.noticeClipboardEmpty);
    return false;
  }

  async copyRepairedToClipboard() {
    const { t } = this.plugin.getLocaleBundle();
    const out = this.plan ? this.plan.outputText : "";
    if (!out) return false;
    if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        await navigator.clipboard.writeText(out);
        new Notice(t.noticeCopied);
        return true;
      } catch {
        // Fall through
      }
    }
    new Notice(t.noticeCopyFailed);
    return false;
  }

  buildNextNoteContent() {
    const repaired = this.plan ? this.plan.outputText : "";
    if (this.scope === "selection" && this.selectionRange) {
      return (
        this.snapshotContent.slice(0, this.selectionRange.startOffset) +
        repaired +
        this.snapshotContent.slice(this.selectionRange.endOffset)
      );
    }
    if (this.scope === "section" && this.sectionRange) {
      return (
        this.snapshotContent.slice(0, this.sectionRange.startOffset) +
        repaired +
        this.snapshotContent.slice(this.sectionRange.endOffset)
      );
    }
    if (this.scope === "note") {
      return repaired;
    }
    // Paste mode: insert at selection/cursor or append to note
    if (this.selectionRange) {
      return (
        this.snapshotContent.slice(0, this.selectionRange.startOffset) +
        repaired +
        this.snapshotContent.slice(this.selectionRange.endOffset)
      );
    }
    const editor = this.targetFile ? getActiveEditorForFile(this.app, this.targetFile) : null;
    if (editor && typeof editor.getCursor === "function" && typeof editor.posToOffset === "function") {
      const pos = editor.getCursor();
      const offset = editor.posToOffset(pos);
      return (
        this.snapshotContent.slice(0, offset) +
        repaired +
        this.snapshotContent.slice(offset)
      );
    }
    return this.snapshotContent
      ? `${this.snapshotContent}\n\n${repaired}`
      : repaired;
  }

  async handleApply() {
    const { t } = this.plugin.getLocaleBundle();
    if (!this.plan) return;

    // Interactive sample mode: strictly in-memory, zero vault writes
    if (this.sampleMode) {
      if (!this.plan.changed) {
        new Notice(t.noticeNoChangesSelected);
        return;
      }
      this.sampleUndoStack.push(this.pasteText);
      const appliedCount = this.plan.stats.selectedChanges;
      this.pasteText = this.plan.outputText;
      this.disabledKeys.clear();
      this.recomputePlan();
      new Notice(t.noticeSampleApplied(appliedCount));
      this.render();
      return;
    }

    if (!this.targetFile) {
      await this.copyRepairedToClipboard();
      return;
    }

    if (this.scope !== "paste" && !this.plan.changed) {
      new Notice(t.noticeNoChangesSelected);
      return;
    }
    if (this.scope === "paste" && !this.plan.outputText) {
      new Notice(t.noticeNoChangesSelected);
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
      new Notice(t.noticeConflict);
      await this.loadNoteState();
      this.recomputePlan();
      this.render();
      return;
    }

    if (this.scope === "paste") {
      new Notice(t.noticeInserted(appliedCount));
    } else {
      new Notice(t.noticeApplied(appliedCount));
    }
    this.close();
  }

  async handleUndo() {
    const { t } = this.plugin.getLocaleBundle();

    if (this.sampleMode) {
      if (this.sampleUndoStack.length === 0) {
        new Notice(t.noticeUndoEmpty);
        return;
      }
      this.pasteText = this.sampleUndoStack.pop();
      this.disabledKeys.clear();
      this.recomputePlan();
      new Notice(t.noticeUndoOk);
      this.render();
      return;
    }

    if (!this.targetFile) {
      new Notice(t.noticeUndoEmpty);
      return;
    }

    const res = await undoRepairInFile(this.app, this.plugin.undoManager, this.targetFile);
    if (!res.ok) {
      new Notice(res.reason === "conflict" ? t.noticeUndoConflict : t.noticeUndoEmpty);
      return;
    }

    new Notice(t.noticeUndoOk);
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
      enabled: true,
    };

    const check = validateCustomRule(candidate);
    if (!check.valid) {
      new Notice(t.customRuleInvalidError);
      return false;
    }

    this.plugin.settings.customRules.push(candidate);
    this.enabledRules["custom-rules"] = true;
    await this.plugin.saveSettings();
    this.draftRule = { name: "", pattern: "", replacement: "", isRegex: false, flags: "gm" };
    new Notice(t.noticeRuleAdded(candidate.name));
    this.recomputePlan();
    this.render();
    return true;
  }

  render() {
    const { contentEl } = this;
    const { t, sample } = this.plugin.getLocaleBundle();
    contentEl.empty();

    const shell = contentEl.createDiv({ cls: "pd-shell" });

    // ---------- Header ----------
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
        attr: { type: "button" },
      });
      sampleBtn.addEventListener("click", () => {
        this.loadSampleState();
        this.recomputePlan();
        this.render();
      });
    }

    const undoCount = this.sampleMode
      ? this.sampleUndoStack.length
      : this.targetFile
        ? this.plugin.undoManager.count(this.targetFile.path)
        : 0;

    const undoBtn = headerActions.createEl("button", {
      cls: "pd-btn pd-btn-ghost",
      attr: { type: "button", title: t.btnUndoTooltip },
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
      attr: { type: "button" },
    });
    closeBtn.addEventListener("click", () => this.close());

    // ---------- Scrollable Body ----------
    const body = shell.createDiv({ cls: "pd-body" });

    // Sample banner
    if (this.sampleMode) {
      const banner = body.createDiv({ cls: "pd-banner pd-banner-sample" });
      const textWrap = banner.createDiv({ cls: "pd-banner-text" });
      textWrap.createEl("strong", { text: `${t.sampleBannerTitle}: ` });
      textWrap.createSpan({ text: t.sampleBannerDesc });

      const resetBtn = banner.createEl("button", {
        cls: "pd-btn pd-btn-secondary",
        text: t.sampleResetBtn,
        attr: { type: "button" },
      });
      resetBtn.addEventListener("click", () => {
        this.loadSampleState();
        this.recomputePlan();
        this.render();
      });
    }

    // Conflict warning banner
    if (this.conflictDetected) {
      const warn = body.createDiv({ cls: "pd-banner pd-banner-warn" });
      warn.createDiv({ cls: "pd-banner-text", text: t.conflictBanner });
      const reloadBtn = warn.createEl("button", {
        cls: "pd-btn pd-btn-secondary",
        text: t.btnReloadNote,
        attr: { type: "button" },
      });
      reloadBtn.addEventListener("click", async () => {
        await this.loadNoteState();
        this.disabledKeys.clear();
        this.recomputePlan();
        this.render();
      });
    }

    // ---------- Toolbar: Scope + Language + Presets ----------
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
          label: t.scopeSection(this.sectionRange ? this.sectionRange.heading : ""),
        });
        scopes.push({ id: "note", label: t.scopeWholeNote });
      }
      for (const sc of scopes) {
        const btn = scopeSeg.createEl("button", {
          cls: `pd-seg-btn${this.scope === sc.id ? " is-active" : ""}`,
          text: sc.label,
          attr: { type: "button" },
        });
        btn.addEventListener("click", () => {
          this.scope = sc.id;
          this.disabledKeys.clear();
          this.recomputePlan();
          this.render();
        });
      }
    }

    // Language profile segmented control
    const langSeg = toolbar.createDiv({ cls: "pd-segmented" });
    const detectedLang = this.plan ? this.plan.stats.detectedLanguage : "en";
    const langs = [
      { id: "auto", label: t.langAuto(detectedLang) },
      { id: "ja", label: t.langJa },
      { id: "zh", label: t.langZh },
      { id: "en", label: t.langEn },
    ];
    for (const lg of langs) {
      const btn = langSeg.createEl("button", {
        cls: `pd-seg-btn${this.textLanguage === lg.id ? " is-active" : ""}`,
        text: lg.label,
        attr: { type: "button" },
      });
      btn.addEventListener("click", () => {
        this.textLanguage = lg.id;
        this.disabledKeys.clear();
        this.recomputePlan();
        this.render();
      });
    }

    // Source presets
    const presetGroup = toolbar.createDiv({ cls: "pd-preset-group" });
    presetGroup.createSpan({ cls: "pd-field-label", text: t.presetLabel });
    const presetDefs = [
      { id: "all", label: t.presetAll },
      { id: "pdf", label: t.presetPdf },
      { id: "ai", label: t.presetAi },
      { id: "word", label: t.presetWord },
    ];
    for (const pr of presetDefs) {
      const btn = presetGroup.createEl("button", {
        cls: `pd-chip-btn${this.activePreset === pr.id ? " is-active" : ""}`,
        text: pr.label,
        attr: { type: "button" },
      });
      btn.addEventListener("click", () => this.applyPreset(pr.id));
    }

    // ---------- Paste / Source Text Box (shown in Paste & Sample mode) ----------
    if (this.sampleMode || this.scope === "paste") {
      const inputCard = body.createDiv({ cls: "pd-card pd-input-card" });
      const inputHead = inputCard.createDiv({ cls: "pd-card-head" });
      inputHead.createSpan({ cls: "pd-card-title", text: t.stepInput });

      if (!this.sampleMode) {
        const clipBtn = inputHead.createEl("button", {
          cls: "pd-btn pd-btn-secondary pd-btn-xs",
          attr: { type: "button" },
        });
        const clipIcon = clipBtn.createSpan({ cls: "pd-btn-icon" });
        renderLucideIcon(clipIcon, "clipboard-paste");
        clipBtn.createSpan({ text: t.btnPasteClipboard });
        clipBtn.addEventListener("click", () => this.readClipboardIntoInput());
      }

      const textarea = inputCard.createEl("textarea", {
        cls: "pd-source-textarea",
        attr: { rows: "3", placeholder: t.inputPlaceholder },
      });
      textarea.value = this.pasteText;
      textarea.addEventListener("input", () => {
        this.pasteText = textarea.value;
        this.disabledKeys.clear();
        this.recomputePlan();
        this.updatePreviewAndFooter(previewHost, footerEl, rulesHost);
      });
    }

    // ---------- Step 1: Rules & Options Card ----------
    const rulesHost = body.createDiv({ cls: "pd-rules-host" });
    this.renderRulesCard(rulesHost);

    // ---------- Step 2: Preview & Comparison Card ----------
    const previewHost = body.createDiv({ cls: "pd-preview-host" });
    this.renderPreviewCard(previewHost);

    // ---------- Footer ----------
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

    // Protected regions badge (code blocks + inline code + math)
    const prot = this.plan ? this.plan.stats.protected : { codeBlocks: 0, inlineCode: 0, mathBlocks: 0, inlineMath: 0 };
    const mathTotal = (prot.mathBlocks || 0) + (prot.inlineMath || 0);
    const shield = head.createDiv({ cls: "pd-shield-pill" });
    const shieldIcon = shield.createSpan({ cls: "pd-shield-icon" });
    renderLucideIcon(shieldIcon, "shield-check");
    shield.createSpan({ text: t.protectedSummary(prot.codeBlocks || 0, prot.inlineCode || 0, mathTotal) });

    // Rule toggle chips
    const chipRow = card.createDiv({ cls: "pd-rule-chips" });
    const counts = this.plan ? this.plan.countsByRule : {};
    for (const ruleId of DISPLAY_RULE_ORDER) {
      const active = Boolean(this.enabledRules[ruleId]);
      const count = counts[ruleId] || 0;
      const chip = chipRow.createEl("button", {
        cls: `pd-rule-chip pd-rule-${ruleId}${active ? " is-active" : ""}`,
        attr: { type: "button", "aria-pressed": String(active) },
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

    // Compact options bar
    const optBar = card.createDiv({ cls: "pd-options-bar" });

    // AI base heading level
    const headingGroup = optBar.createDiv({ cls: "pd-opt-item" });
    headingGroup.createSpan({ cls: "pd-field-label", text: t.optAiBaseHeading });
    const headingSel = headingGroup.createEl("select", { cls: "pd-select" });
    for (const [val, label] of [
      ["0", t.headingKeep],
      ["1", t.headingH1],
      ["2", t.headingH2],
      ["3", t.headingH3],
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

    // Bullet style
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

    // Boolean toggles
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
      attr: { type: "button" },
    });
    const gearIcon = customToggleBtn.createSpan({ cls: "pd-btn-icon" });
    renderLucideIcon(gearIcon, "sliders-horizontal");
    customToggleBtn.createSpan({
      text: `${t.btnManageCustomRules} (${this.plugin.settings.customRules.length})`,
    });
    customToggleBtn.addEventListener("click", () => {
      this.showCustomDrawer = !this.showCustomDrawer;
      this.render();
    });

    // Collapsible Custom Rules Manager drawer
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
          const expr = rule.isRegex
            ? `/${rule.pattern}/${rule.flags || "gm"}`
            : `"${rule.pattern}"`;
          info.createSpan({
            cls: "pd-custom-row-expr",
            text: `${expr} → "${rule.replacement}"`,
          });

          const delBtn = row.createEl("button", {
            cls: "pd-btn pd-btn-ghost pd-btn-xs",
            text: t.btnDeleteRule,
            attr: { type: "button" },
          });
          delBtn.addEventListener("click", async () => {
            this.plugin.settings.customRules.splice(idx, 1);
            await this.plugin.saveSettings();
            new Notice(t.noticeRuleDeleted);
            this.recomputePlan();
            this.render();
          });
        }
      }

      // Quick add form
      const form = drawer.createDiv({ cls: "pd-custom-form" });
      const nameIn = form.createEl("input", {
        cls: "pd-input",
        type: "text",
        attr: { placeholder: t.customRuleNamePlaceholder, value: this.draftRule.name },
      });
      nameIn.addEventListener("input", () => {
        this.draftRule.name = nameIn.value;
      });

      const patIn = form.createEl("input", {
        cls: "pd-input",
        type: "text",
        attr: { placeholder: t.customRulePatternPlaceholder, value: this.draftRule.pattern },
      });
      patIn.addEventListener("input", () => {
        this.draftRule.pattern = patIn.value;
      });

      const repIn = form.createEl("input", {
        cls: "pd-input",
        type: "text",
        attr: { placeholder: t.customRuleReplacePlaceholder, value: this.draftRule.replacement },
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
        attr: { placeholder: t.customRuleFlagsPlaceholder, value: this.draftRule.flags },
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
        attr: { type: "button" },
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

    // Preview mode tabs: Selectable changes vs Side-by-side comparison
    const tabSeg = head.createDiv({ cls: "pd-segmented" });
    const tabChangesBtn = tabSeg.createEl("button", {
      cls: `pd-seg-btn${this.previewTab === "changes" ? " is-active" : ""}`,
      text: t.tabChanges(selected, total),
      attr: { type: "button" },
    });
    tabChangesBtn.addEventListener("click", () => {
      this.previewTab = "changes";
      this.render();
    });

    const tabCompareBtn = tabSeg.createEl("button", {
      cls: `pd-seg-btn${this.previewTab === "compare" ? " is-active" : ""}`,
      text: t.tabCompare,
      attr: { type: "button" },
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

    // ---------- Selectable Changes List View ----------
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
        attr: { type: "button" },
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
      attr: { type: "button" },
    });
    selAllBtn.addEventListener("click", () => this.selectAllChanges());

    const deselAllBtn = bulkActions.createEl("button", {
      cls: "pd-btn pd-btn-ghost pd-btn-xs",
      text: t.btnDeselectAll,
      attr: { type: "button" },
    });
    deselAllBtn.addEventListener("click", () => this.deselectAllChanges());

    const visibleChanges = this.plan.changes
      .map((ch, idx) => ({ ch, idx }))
      .filter(({ ch }) => {
        if (this.changeFilter === "all") return true;
        if (this.changeFilter === "candidates") return ch.isCandidate;
        return ch.ruleId === this.changeFilter;
      })
      .sort((a, b) => a.ch.line - b.ch.line || a.idx - b.idx)
      .map(({ ch }) => ch);

    const listWrap = card.createDiv({ cls: "pd-changes-list" });
    for (const ch of visibleChanges) {
      const row = listWrap.createDiv({
        cls: `pd-change-row${ch.selected ? "" : " is-unchecked"}${ch.isCandidate ? " is-candidate" : ""}`,
      });

      const cbWrap = row.createDiv({ cls: "pd-change-check" });
      const cb = cbWrap.createEl("input", { type: "checkbox" });
      cb.checked = ch.selected;
      cb.addEventListener("change", () => this.toggleSingleChange(ch.key));

      const meta = row.createDiv({ cls: "pd-change-meta" });
      meta.createSpan({ cls: "pd-line-badge", text: t.linePrefix(ch.line) });
      meta.createSpan({
        cls: `pd-badge pd-badge-${ch.ruleId}`,
        text: getRuleLabel(ch.ruleId, t),
      });
      if (ch.isCandidate) {
        meta.createSpan({ cls: "pd-badge pd-badge-candidate", text: t.badgeCandidate });
      }
      if (ch.detail) {
        meta.createSpan({ cls: "pd-detail-text", text: ch.detail });
      }

      const diffBox = row.createDiv({ cls: "pd-change-diff" });

      // Before snippet with deleted core highlighted
      const beforeEl = diffBox.createDiv({ cls: "pd-diff-side pd-diff-before" });
      if (ch.prefix) beforeEl.createSpan({ cls: "pd-diff-ctx", text: truncateDisplay(ch.prefix, 26) });
      const beforeCoreShown =
        /^\s+$/.test(ch.beforeCore) || ch.beforeCore.includes("\n") || /[\u00A0\u200B\uFEFF\u3000]/.test(ch.beforeCore)
          ? visualizeWhitespace(ch.beforeCore)
          : ch.beforeCore;
      if (beforeCoreShown) {
        beforeEl.createSpan({ cls: "pd-diff-del", text: truncateDisplay(beforeCoreShown, 52) });
      } else {
        beforeEl.createSpan({ cls: "pd-diff-empty-mark", text: "∅" });
      }
      if (ch.suffix) beforeEl.createSpan({ cls: "pd-diff-ctx", text: truncateDisplay(ch.suffix, 26) });

      diffBox.createSpan({ cls: "pd-diff-arrow", text: "→" });

      // After snippet with inserted core highlighted
      const afterEl = diffBox.createDiv({ cls: "pd-diff-side pd-diff-after" });
      if (ch.prefix) afterEl.createSpan({ cls: "pd-diff-ctx", text: truncateDisplay(ch.prefix, 26) });
      const afterCoreShown =
        ch.afterCore === ""
          ? ""
          : /^\s+$/.test(ch.afterCore) || ch.afterCore.includes("\n")
            ? visualizeWhitespace(ch.afterCore)
            : ch.afterCore;
      if (afterCoreShown) {
        afterEl.createSpan({ cls: "pd-diff-ins", text: truncateDisplay(afterCoreShown, 52) });
      } else if (!ch.prefix && !ch.suffix) {
        afterEl.createSpan({ cls: "pd-diff-removed-mark", text: "∅" });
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
        text: row.leftLine !== null ? String(row.leftLine) : "",
      });
      leftCell.createSpan({ cls: "pd-cmp-code", text: row.leftText });

      const rightCell = rEl.createDiv({ cls: "pd-compare-cell pd-compare-right" });
      rightCell.createSpan({
        cls: "pd-cmp-lnum",
        text: row.rightLine !== null ? String(row.rightLine) : "",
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
      attr: { type: "button" },
    });
    const copyIcon = copyBtn.createSpan({ cls: "pd-btn-icon" });
    renderLucideIcon(copyIcon, "copy");
    copyBtn.createSpan({ text: t.btnCopyRepaired });
    copyBtn.disabled = !this.plan || !this.plan.outputText;
    copyBtn.addEventListener("click", () => this.copyRepairedToClipboard());

    const cancelBtn = actions.createEl("button", {
      cls: "pd-btn pd-btn-ghost",
      text: t.btnCancel,
      attr: { type: "button" },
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
      attr: { type: "button" },
    });

    const canApply = this.sampleMode
      ? Boolean(this.plan && this.plan.changed)
      : this.targetFile
        ? this.scope === "paste"
          ? Boolean(this.plan && this.plan.outputText)
          : Boolean(this.plan && this.plan.changed)
        : false;
    applyBtn.disabled = !canApply || this.conflictDetected;
    applyBtn.addEventListener("click", () => this.handleApply());
  }
}
