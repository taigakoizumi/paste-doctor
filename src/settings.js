import { Notice, PluginSettingTab, Setting } from "obsidian";
import { DEFAULT_ENABLED_RULES } from "./repair-engine.js";
import { validateCustomRule } from "./repair-rules.js";

export const DEFAULT_SETTINGS = {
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
  customRules: [],
};

export function sanitizeCustomRules(rawList) {
  if (!Array.isArray(rawList)) return [];
  const result = [];
  const seenIds = new Set();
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
      enabled: item.enabled !== false,
    });
  }
  return result;
}

export function sanitizeSettings(raw) {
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
  const aiBaseHeadingLevel =
    Number.isInteger(parsedLevel) && parsedLevel >= 0 && parsedLevel <= 3
      ? parsedLevel
      : DEFAULT_SETTINGS.aiBaseHeadingLevel;

  return {
    language: validLangs.includes(src.language) ? src.language : DEFAULT_SETTINGS.language,
    textLanguage: validTextLangs.includes(src.textLanguage)
      ? src.textLanguage
      : DEFAULT_SETTINGS.textLanguage,
    enabledRules,
    aiBaseHeadingLevel,
    bulletStyle: validBullets.includes(src.bulletStyle)
      ? src.bulletStyle
      : DEFAULT_SETTINGS.bulletStyle,
    panguSpacing:
      typeof src.panguSpacing === "boolean" ? src.panguSpacing : DEFAULT_SETTINGS.panguSpacing,
    promoteBoldHeadings:
      typeof src.promoteBoldHeadings === "boolean"
        ? src.promoteBoldHeadings
        : DEFAULT_SETTINGS.promoteBoldHeadings,
    normalizeQuotes:
      typeof src.normalizeQuotes === "boolean"
        ? src.normalizeQuotes
        : DEFAULT_SETTINGS.normalizeQuotes,
    interceptPaste:
      typeof src.interceptPaste === "boolean"
        ? src.interceptPaste
        : DEFAULT_SETTINGS.interceptPaste,
    interceptMode: validInterceptModes.includes(src.interceptMode)
      ? src.interceptMode
      : DEFAULT_SETTINGS.interceptMode,
    customRules: sanitizeCustomRules(src.customRules),
  };
}

export class PasteDoctorSettingTab extends PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
    this.draftRule = {
      name: "",
      pattern: "",
      replacement: "",
      isRegex: false,
      flags: "gm",
    };
  }

  display() {
    const { containerEl } = this;
    const { t } = this.plugin.getLocaleBundle();
    containerEl.empty();

    new Setting(containerEl).setName(t.settingsGeneralHeading).setHeading();

    new Setting(containerEl)
      .setName(t.settingsLanguageName)
      .setDesc(t.settingsLanguageDesc)
      .addDropdown((dd) =>
        dd
          .addOption("auto", t.settingsLanguageAuto)
          .addOption("en", "English")
          .addOption("zh", "简体中文")
          .addOption("de", "Deutsch")
          .addOption("ru", "Русский")
          .addOption("ja", "日本語")
          .setValue(this.plugin.settings.language)
          .onChange(async (value) => {
            this.plugin.settings.language = value;
            await this.plugin.saveSettings();
            this.display();
          })
      );

    new Setting(containerEl)
      .setName(t.settingsTextLanguageName)
      .setDesc(t.settingsTextLanguageDesc)
      .addDropdown((dd) =>
        dd
          .addOption("auto", t.settingsTextLanguageAuto)
          .addOption("ja", t.langJa)
          .addOption("zh", t.langZh)
          .addOption("en", t.langEn)
          .setValue(this.plugin.settings.textLanguage)
          .onChange(async (value) => {
            this.plugin.settings.textLanguage = value;
            await this.plugin.saveSettings();
          })
      );

    new Setting(containerEl).setName(t.settingsRulesHeading).setHeading();

    new Setting(containerEl)
      .setName(t.settingsAiHeadingLevelName)
      .setDesc(t.settingsAiHeadingLevelDesc)
      .addDropdown((dd) =>
        dd
          .addOption("0", t.headingKeep)
          .addOption("1", t.headingH1)
          .addOption("2", t.headingH2)
          .addOption("3", t.headingH3)
          .setValue(String(this.plugin.settings.aiBaseHeadingLevel))
          .onChange(async (value) => {
            this.plugin.settings.aiBaseHeadingLevel = Number(value);
            await this.plugin.saveSettings();
          })
      );

    new Setting(containerEl)
      .setName(t.settingsBulletStyleName)
      .setDesc(t.settingsBulletStyleDesc)
      .addDropdown((dd) =>
        dd
          .addOption("-", "- (hyphen)")
          .addOption("*", "* (asterisk)")
          .setValue(this.plugin.settings.bulletStyle)
          .onChange(async (value) => {
            this.plugin.settings.bulletStyle = value;
            await this.plugin.saveSettings();
          })
      );

    new Setting(containerEl)
      .setName(t.settingsPanguSpacingName)
      .setDesc(t.settingsPanguSpacingDesc)
      .addToggle((toggle) =>
        toggle.setValue(this.plugin.settings.panguSpacing).onChange(async (value) => {
          this.plugin.settings.panguSpacing = value;
          await this.plugin.saveSettings();
        })
      );

    new Setting(containerEl)
      .setName(t.settingsPromoteBoldName)
      .setDesc(t.settingsPromoteBoldDesc)
      .addToggle((toggle) =>
        toggle.setValue(this.plugin.settings.promoteBoldHeadings).onChange(async (value) => {
          this.plugin.settings.promoteBoldHeadings = value;
          await this.plugin.saveSettings();
        })
      );

    new Setting(containerEl)
      .setName(t.settingsNormalizeQuotesName)
      .setDesc(t.settingsNormalizeQuotesDesc)
      .addToggle((toggle) =>
        toggle.setValue(this.plugin.settings.normalizeQuotes).onChange(async (value) => {
          this.plugin.settings.normalizeQuotes = value;
          await this.plugin.saveSettings();
        })
      );

    new Setting(containerEl).setName(t.settingsPasteHeading).setHeading();

    new Setting(containerEl)
      .setName(t.settingsInterceptPasteName)
      .setDesc(t.settingsInterceptPasteDesc)
      .addToggle((toggle) =>
        toggle.setValue(this.plugin.settings.interceptPaste).onChange(async (value) => {
          this.plugin.settings.interceptPaste = value;
          await this.plugin.saveSettings();
          this.display();
        })
      );

    if (this.plugin.settings.interceptPaste) {
      new Setting(containerEl)
        .setName(t.settingsInterceptModeName)
        .setDesc(t.settingsInterceptModeDesc)
        .addDropdown((dd) =>
          dd
            .addOption("preview", t.interceptModePreview)
            .addOption("auto", t.interceptModeAuto)
            .setValue(this.plugin.settings.interceptMode)
            .onChange(async (value) => {
              this.plugin.settings.interceptMode = value;
              await this.plugin.saveSettings();
            })
        );
    }

    // Saved custom repair rules manager
    new Setting(containerEl).setName(t.settingsCustomRulesHeading).setHeading();

    const descEl = containerEl.createDiv({ cls: "pd-settings-desc" });
    descEl.setText(t.settingsCustomRulesDesc);

    const rules = this.plugin.settings.customRules;
    if (rules.length === 0) {
      const emptyEl = containerEl.createDiv({ cls: "pd-settings-empty" });
      emptyEl.setText(t.customRulesEmpty);
    } else {
      for (let i = 0; i < rules.length; i += 1) {
        const rule = rules[i];
        const summary = `${rule.isRegex ? `/${rule.pattern}/${rule.flags || "gm"}` : `"${rule.pattern}"`} → "${rule.replacement}"`;
        new Setting(containerEl)
          .setName(rule.name || rule.pattern)
          .setDesc(summary)
          .addToggle((toggle) =>
            toggle.setValue(rule.enabled).onChange(async (val) => {
              rule.enabled = val;
              await this.plugin.saveSettings();
            })
          )
          .addButton((btn) =>
            btn
              .setButtonText(t.btnDeleteRule)
              .setWarning()
              .onClick(async () => {
                this.plugin.settings.customRules.splice(i, 1);
                await this.plugin.saveSettings();
                new Notice(t.noticeRuleDeleted);
                this.display();
              })
          );
      }
    }

    // Add new custom rule form
    const form = containerEl.createDiv({ cls: "pd-settings-rule-form" });

    const nameInput = form.createEl("input", {
      cls: "pd-input",
      type: "text",
      attr: { placeholder: t.customRuleNamePlaceholder, value: this.draftRule.name },
    });
    nameInput.addEventListener("input", () => {
      this.draftRule.name = nameInput.value;
    });

    const patInput = form.createEl("input", {
      cls: "pd-input",
      type: "text",
      attr: { placeholder: t.customRulePatternPlaceholder, value: this.draftRule.pattern },
    });
    patInput.addEventListener("input", () => {
      this.draftRule.pattern = patInput.value;
    });

    const repInput = form.createEl("input", {
      cls: "pd-input",
      type: "text",
      attr: { placeholder: t.customRuleReplacePlaceholder, value: this.draftRule.replacement },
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
      attr: { placeholder: t.customRuleFlagsPlaceholder, value: this.draftRule.flags },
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
      attr: { type: "button" },
    });
    addBtn.addEventListener("click", async () => {
      const candidate = {
        id: `custom-${Date.now().toString(36)}`,
        name: this.draftRule.name.trim() || this.draftRule.pattern,
        pattern: this.draftRule.pattern,
        replacement: this.draftRule.replacement,
        isRegex: this.draftRule.isRegex,
        flags: this.draftRule.flags || "gm",
        enabled: true,
      };
      const check = validateCustomRule(candidate);
      if (!check.valid) {
        new Notice(t.customRuleInvalidError);
        return;
      }
      this.plugin.settings.customRules.push(candidate);
      await this.plugin.saveSettings();
      this.draftRule = { name: "", pattern: "", replacement: "", isRegex: false, flags: "gm" };
      new Notice(t.noticeRuleAdded(candidate.name));
      this.display();
    });
  }
}
