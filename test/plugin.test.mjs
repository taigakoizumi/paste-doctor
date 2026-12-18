import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import vm from "node:vm";

function loadBuiltPlugin(language = "en") {
  const code = readFileSync("main.js", "utf8");
  const notices = [];
  const ribbonIcons = [];
  const commands = [];
  const settingTabs = [];
  const registeredEvents = [];

  class MarkdownView {}
  class Modal {
    constructor(app) {
      this.app = app;
      this.modalEl = { addClass() {} };
      this.contentEl = { addClass() {}, empty() {} };
    }
    open() {}
    close() {}
  }
  class Notice {
    constructor(message) {
      this.message = message;
      notices.push(message);
    }
  }
  class PluginSettingTab {
    constructor(app, plugin) {
      this.app = app;
      this.plugin = plugin;
    }
  }
  class Setting {
    setName() { return this; }
    setDesc() { return this; }
    setHeading() { return this; }
    addDropdown() { return this; }
    addToggle() { return this; }
    addText() { return this; }
    addButton() { return this; }
  }
  class Plugin {
    constructor(app, manifest) {
      this.app = app || {
        workspace: {
          on: (evt, cb) => {
            registeredEvents.push({ evt, cb });
            return { evt, cb };
          },
          getActiveViewOfType: () => null,
          getActiveFile: () => null,
        },
        vault: {
          read: async () => "",
          process: async () => {},
        },
      };
      this.manifest = manifest || { id: "paste-doctor" };
    }
    async loadData() { return null; }
    async saveData() {}
    addRibbonIcon(icon, title, callback) {
      ribbonIcons.push({ icon, title, callback });
    }
    addCommand(cmd) {
      commands.push(cmd);
    }
    addSettingTab(tab) {
      settingTabs.push(tab);
    }
    registerEvent(ref) {
      return ref;
    }
  }

  const moduleObj = { exports: {} };
  const context = {
    require(id) {
      if (id === "obsidian") {
        return {
          MarkdownView,
          Modal,
          Notice,
          Plugin,
          PluginSettingTab,
          Setting,
          getLanguage: () => language,
          setIcon: () => {},
        };
      }
      throw new Error(`Unexpected require: ${id}`);
    },
    module: moduleObj,
    exports: moduleObj.exports,
    console,
    URL,
    URLSearchParams,
    navigator: { language },
  };
  context.globalThis = context;

  vm.runInNewContext(code, context, { filename: "main.js" });

  const PluginClass = moduleObj.exports.default || moduleObj.exports;
  return {
    PluginClass,
    internal: PluginClass._internal,
    MarkdownView,
    notices,
    ribbonIcons,
    commands,
    settingTabs,
    registeredEvents,
  };
}

test("manifest, package, versions, and 5-language dictionaries stay aligned", () => {
  const manifest = JSON.parse(readFileSync("manifest.json", "utf8"));
  const pkg = JSON.parse(readFileSync("package.json", "utf8"));
  const versions = JSON.parse(readFileSync("versions.json", "utf8"));

  assert.equal(manifest.id, "paste-doctor");
  assert.equal(manifest.name, "Paste Doctor");
  assert.equal(manifest.version, pkg.version);
  assert.equal(manifest.minAppVersion, "1.8.7");
  assert.equal(versions[manifest.version], manifest.minAppVersion);
  assert.equal(manifest.isDesktopOnly, false);
  assert.equal(manifest.description.endsWith("."), true);
  assert.equal(/obsidian|plugin/i.test(manifest.description), false);
  assert.equal(pkg.dependencies, undefined);

  const { internal } = loadBuiltPlugin("en");
  assert.deepEqual(Object.keys(internal.MESSAGES).sort(), ["de", "en", "ja", "ru", "zh"]);

  const enKeys = Object.keys(internal.MESSAGES.en).sort();
  for (const locale of internal.SUPPORTED_LOCALES) {
    const dict = internal.MESSAGES[locale];
    assert.deepEqual(Object.keys(dict).sort(), enKeys, `key mismatch for ${locale}`);
    for (const key of enKeys) {
      assert.equal(typeof dict[key], typeof internal.MESSAGES.en[key], `${locale}.${key}`);
      assert.ok(dict[key], `${locale}.${key}`);
    }

    const sample = internal.SAMPLE_DATA[locale];
    assert.ok(sample && sample.text, `sample missing for ${locale}`);
    const plan = internal.buildRepairPlan(sample.text);
    assert.equal(plan.changed, true, `${locale} sample should produce repairs`);
    assert.ok(plan.stats.selectedChanges >= 8, `${locale} sample expected >= 8 repairs, got ${plan.stats.selectedChanges}`);
    assert.ok(plan.stats.protected.codeBlocks >= 1, `${locale} sample protects code block`);
    assert.ok(plan.stats.protected.inlineMath >= 1, `${locale} sample protects inline math`);
  }

  assert.equal(internal.resolveLocale("auto", () => "ja-JP"), "ja");
  assert.equal(internal.resolveLocale("auto", () => "zh-Hans"), "zh");
  assert.equal(internal.resolveLocale("auto", () => "de-DE"), "de");
  assert.equal(internal.resolveLocale("auto", () => "ru"), "ru");
  assert.equal(internal.resolveLocale("auto", () => "fr"), "en");
});

test("core user scenario: repairs Japanese PDF paste (single-line and multi-line) accurately", () => {
  const { internal } = loadBuiltPlugin("ja");

  // 1. Exact single-line example from prompt
  const singleLine =
    "Obsidianは、個人の知識を 管理するためのMarkdown ベースのアプリケーション です。 12 Obsidianの特徴";
  const plan1 = internal.buildRepairPlan(singleLine);

  assert.equal(plan1.stats.detectedLanguage, "ja");
  assert.equal(
    plan1.outputText,
    "Obsidianは、個人の知識を管理するためのMarkdownベースのアプリケーションです。\n\n## Obsidianの特徴"
  );
  assert.equal(plan1.countsByRule["page-numbers"], 1);
  assert.equal(plan1.countsByRule["ai-headings"], 1);
  assert.ok(plan1.countsByRule["unnatural-spaces"] >= 3);

  // 2. Multi-line PDF extraction of the exact same text
  const multiLine = [
    "Obsidianは、個人の知識を",
    "管理するためのMarkdown",
    "ベースのアプリケーション",
    "です。",
    "12",
    "Obsidianの特徴",
  ].join("\n");
  const plan2 = internal.buildRepairPlan(multiLine);

  assert.equal(
    plan2.outputText,
    "Obsidianは、個人の知識を管理するためのMarkdownベースのアプリケーションです。\n\n## Obsidianの特徴"
  );
  assert.equal(plan2.countsByRule["page-numbers"], 1);
  assert.ok(plan2.countsByRule["pdf-linebreaks"] >= 3);
});

test("language-aware handling for Japanese, Chinese (with Pangu spacing), and English (de-hyphenation)", () => {
  const { internal } = loadBuiltPlugin("en");

  // English PDF de-hyphenation + ligature + page number + spacing
  const enInput = [
    "Obsidian is a powerful knowl-",
    "edge base built on local ﬁles  .",
    "Page 14 of 40",
    "Core Architecture",
  ].join("\n");
  const enPlan = internal.buildRepairPlan(enInput);
  assert.equal(enPlan.stats.detectedLanguage, "en");
  assert.equal(
    enPlan.outputText,
    "Obsidian is a powerful knowledge base built on local files.\n\n## Core Architecture"
  );

  // Chinese PDF linebreaks + Hanzi-Hanzi spaces + Pangu CJK-Latin spacing + Chinese page label
  const zhInput = [
    "知识 管理 是 现代工作 中",
    "使用Obsidian管理2026笔记 的 核心能力 。",
    "第 8 页",
    "主要 优势",
  ].join("\n");
  const zhPanguPlan = internal.buildRepairPlan(zhInput, { panguSpacing: true });
  assert.equal(zhPanguPlan.stats.detectedLanguage, "zh");
  assert.equal(
    zhPanguPlan.outputText,
    "知识管理是现代工作中使用 Obsidian 管理 2026 笔记的核心能力。\n\n## 主要优势"
  );

  const zhCompactPlan = internal.buildRepairPlan(zhInput, { panguSpacing: false });
  assert.equal(
    zhCompactPlan.outputText,
    "知识管理是现代工作中使用Obsidian管理2026笔记的核心能力。\n\n## 主要优势"
  );
});

test("list unification, Word/Web formatting cleanup, and safe bold preservation", () => {
  const { internal } = loadBuiltPlugin("en");

  const input = [
    "\uF0B7Word Symbol bullet",
    "•First item",
    "・日本語の項目",
    "   * Nested asterisk",
    "☐ Pending task",
    "☑ Done task",
    "１．全角番号",
    "2) Parenthesis item",
    "",
    "Word “smart quotes” &amp; ** broken bold ** plus **A** and **B**.<br>Next line.",
    "",
    "",
    "",
    "Final paragraph.",
  ].join("\n");

  const plan = internal.buildRepairPlan(input, { enabledRules: { "pdf-linebreaks": false } });
  const out = plan.outputText;

  assert.equal(out.includes("- Word Symbol bullet"), true);
  assert.equal(out.includes("- First item"), true);
  assert.equal(out.includes("- 日本語の項目"), true);
  assert.equal(out.includes("    - Nested asterisk"), true);
  assert.equal(out.includes("- [ ] Pending task"), true);
  assert.equal(out.includes("- [x] Done task"), true);
  assert.equal(out.includes("1. 全角番号"), true);
  assert.equal(out.includes("2. Parenthesis item"), true);
  assert.equal(out.includes('Word "smart quotes" & **broken bold** plus **A** and **B**.'), true);
  assert.equal(out.includes("\nNext line."), true);
  assert.equal(out.includes("\n\n\n"), false, "excess blank lines collapsed");
});

test("AI heading hierarchy normalization and Markdown table repair", () => {
  const { internal } = loadBuiltPlugin("en");

  const input = [
    "### **Overview**",
    "",
    "**Key Takeaways:**",
    "",
    "##### Deep Dive",
    "",
    "| Tool | Notes",
    "| ---",
    "| [[Obsidian|App]] | Fast |",
    "",
    "| Local |",
  ].join("\n");

  const plan = internal.buildRepairPlan(input, { aiBaseHeadingLevel: 2 });
  assert.equal(plan.outputText.includes("## Overview"), true, "H3 **bold** -> H2 plain");
  assert.equal(plan.outputText.includes("## Key Takeaways"), true, "standalone bold promoted");
  assert.equal(plan.outputText.includes("### Deep Dive"), true, "skipped H5 compressed to H3");
  assert.equal(
    plan.outputText.includes(
      [
        "| Tool | Notes |",
        "| --- | --- |",
        "| [[Obsidian|App]] | Fast |",
        "| Local |  |",
      ].join("\n")
    ),
    true,
    "broken table normalized while preserving wikilink alias pipe"
  );
});

test("URL tracking parameter cleaner strips trackers while keeping meaningful params and hashes", () => {
  const { internal } = loadBuiltPlugin("en");

  const input = [
    "Bare: https://example.com/post?id=42&utm_source=twitter&fbclid=abc#sec1.",
    "Link: [Video](https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=90s&si=share123&feature=youtu.be)",
    "Tweet: https://x.com/user/status/12345?s=20&t=xyz987",
    "Wiki: https://en.wikipedia.org/wiki/Markdown_(markup)?utm_medium=email",
  ].join("\n");

  const plan = internal.buildRepairPlan(input, {
    enabledRules: {
      "pdf-linebreaks": false,
      "page-numbers": false,
      "unnatural-spaces": false,
      "unify-lists": false,
      "word-formatting": false,
      "ai-headings": false,
      "repair-tables": false,
      "clean-urls": true,
      "custom-rules": false,
    },
  });

  assert.equal(plan.outputText.includes("https://example.com/post?id=42#sec1."), true);
  assert.equal(
    plan.outputText.includes("[Video](https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=90s)"),
    true,
    "preserves YouTube v and t timestamp while stripping si and feature"
  );
  assert.equal(plan.outputText.includes("https://x.com/user/status/12345"), true);
  assert.equal(plan.outputText.includes("s=20"), false);
  assert.equal(plan.outputText.includes("https://en.wikipedia.org/wiki/Markdown_(markup)"), true);
});

test("protected regions keep YAML frontmatter, fenced code, inline code, and LaTeX math untouched", () => {
  const { internal } = loadBuiltPlugin("ja");

  const input = [
    "---",
    "title: 知識を 管理する  メモ",
    "source: https://example.com/?utm_source=frontmatter",
    "---",
    "",
    "価格は $10 と $20 です。数式 $E = m  c^2$ と `const  a  =  1;` を保護します。",
    "",
    "```python",
    "#   extra   spaces   and  知識を 管理する",
    'url = "https://example.com/?utm_source=code&fbclid=keep"',
    "```",
    "",
    "$$",
    "\\int_0^\\infty   e^{-x^2}   dx = \\frac{\\sqrt{\\pi}}{2}",
    "$$",
  ].join("\n");

  const plan = internal.buildRepairPlan(input, {
    customRules: [
      { id: "r1", name: "replace spaces", pattern: "keep", replacement: "BROKEN", isRegex: false, enabled: true },
    ],
  });

  assert.equal(plan.stats.protected.frontmatter, 1);
  assert.equal(plan.stats.protected.codeBlocks, 1);
  assert.equal(plan.stats.protected.inlineCode, 1);
  assert.equal(plan.stats.protected.mathBlocks, 1);
  assert.equal(plan.stats.protected.inlineMath, 1);

  // Verify every protected block is 100% verbatim
  assert.equal(plan.outputText.includes("title: 知識を 管理する  メモ"), true, "frontmatter untouched");
  assert.equal(plan.outputText.includes("utm_source=frontmatter"), true, "frontmatter URL untouched");
  assert.equal(plan.outputText.includes("$E = m  c^2$"), true, "inline math untouched");
  assert.equal(plan.outputText.includes("`const  a  =  1;`"), true, "inline code untouched");
  assert.equal(plan.outputText.includes("#   extra   spaces   and  知識を 管理する"), true, "code block untouched");
  assert.equal(plan.outputText.includes("utm_source=code&fbclid=keep"), true, "code block URL & custom rule untouched");
  assert.equal(plan.outputText.includes("\\int_0^\\infty   e^{-x^2}   dx"), true, "display math untouched");
  // Currency "$10 と $20" was NOT swallowed as inline math, so JA spacing around it was cleaned!
  assert.equal(plan.outputText.includes("価格は$10と$20です。"), true, "currency prose still cleaned");
});

test("selective preview toggling and saved custom rules work cleanly", () => {
  const { internal } = loadBuiltPlugin("ja");

  const input = "Obsidianは、個人の知識を 管理する です。 12 Obsidianの特徴\n（株）サンプル";
  const customRules = [
    { id: "c1", name: "会社略称", pattern: "（株）", replacement: "株式会社", isRegex: false, enabled: true },
    { id: "c2", name: "壊れた正規表現", pattern: "([unclosed", replacement: "", isRegex: true, flags: "g", enabled: true },
  ];

  const fullPlan = internal.buildRepairPlan(input, { customRules });
  assert.equal(fullPlan.outputText.includes("株式会社サンプル"), true);
  assert.equal(fullPlan.customRuleErrors.length, 1, "invalid regex reported gracefully without throwing");

  // Uncheck the page-number candidate change only
  const pageChange = fullPlan.changes.find((c) => c.ruleId === "page-numbers");
  assert.ok(pageChange && pageChange.isCandidate, "page-number change marked as candidate");

  const partialPlan = internal.buildRepairPlan(input, { customRules }, new Set([pageChange.key]));
  assert.equal(partialPlan.outputText.includes("12"), true, "unchecked page number kept");
  assert.equal(partialPlan.outputText.includes("株式会社サンプル"), true, "other repairs still applied");
  assert.equal(
    partialPlan.changes.find((c) => c.key === pageChange.key).selected,
    false,
    "unchecked item remains visible in preview"
  );

  // Verify line diff helper
  const diff = internal.buildLineDiff(input, fullPlan.outputText);
  assert.ok(diff.some((r) => r.type === "change" || r.type === "add"));
});

test("E2E new-vault flow: onload, quick repair on selection, undo, conflict guard, and optional paste intercept", async () => {
  const { PluginClass, MarkdownView, ribbonIcons, commands, settingTabs, registeredEvents, notices } =
    loadBuiltPlugin("ja");

  let editorText = [
    "# 読書メモ",
    "Obsidianは、個人の知識を 管理するためのMarkdown ベースのアプリケーション です。 12 Obsidianの特徴",
    "",
    "そのまま残す 行 のテスト",
  ].join("\n");

  const fakeFile = { path: "Reading.md", basename: "Reading" };
  const selStart = editorText.indexOf("Obsidianは");
  const selEnd = editorText.indexOf("\n\nそのまま残す");

  const offsetToPos = (offset) => {
    const before = editorText.slice(0, offset).split("\n");
    return { line: before.length - 1, ch: before[before.length - 1].length };
  };
  const posToOffset = (pos) => {
    const lines = editorText.split("\n");
    let off = 0;
    for (let i = 0; i < pos.line; i += 1) off += lines[i].length + 1;
    return off + pos.ch;
  };

  let hasSelection = true;
  const fakeEditor = {
    getValue: () => editorText,
    getLine: (n) => editorText.split("\n")[n] || "",
    lastLine: () => editorText.split("\n").length - 1,
    somethingSelected: () => hasSelection,
    getCursor: (which) => {
      if (!hasSelection) return offsetToPos(editorText.length);
      return which === "to" ? offsetToPos(selEnd) : offsetToPos(selStart);
    },
    posToOffset,
    replaceRange: (text) => {
      editorText = text;
    },
  };

  const fakeView = new MarkdownView();
  fakeView.file = fakeFile;
  fakeView.editor = fakeEditor;

  const fakeApp = {
    workspace: {
      on: (evt, cb) => {
        registeredEvents.push({ evt, cb });
        return { evt, cb };
      },
      getActiveViewOfType: (cls) => (cls === MarkdownView ? fakeView : null),
      getActiveFile: () => fakeFile,
    },
    vault: {
      read: async () => editorText,
      process: async (_f, fn) => {
        editorText = fn(editorText);
      },
    },
  };

  const plugin = new PluginClass(fakeApp, { id: "paste-doctor" });
  await plugin.onload();

  assert.equal(ribbonIcons.length, 1);
  assert.equal(commands.length, 6);
  assert.equal(settingTabs.length, 1);
  assert.equal(registeredEvents.some((e) => e.evt === "editor-menu"), true);
  assert.equal(registeredEvents.some((e) => e.evt === "editor-paste"), true);

  const original = editorText;
  const repairedOk = await plugin.quickRepairActive();
  assert.equal(repairedOk, true);
  assert.equal(
    editorText.includes(
      "Obsidianは、個人の知識を管理するためのMarkdownベースのアプリケーションです。\n\n## Obsidianの特徴"
    ),
    true
  );
  assert.equal(editorText.includes("そのまま残す 行 のテスト"), true, "unselected text untouched");
  assert.equal(plugin.undoManager.count(fakeFile.path), 1);

  // Undo restores exact original text
  const undoOk = await plugin.undoActiveNoteRepair();
  assert.equal(undoOk, true);
  assert.equal(editorText, original);

  // Conflict protection on Undo after external modification
  await plugin.quickRepairActive();
  const externallyEdited = editorText + "\n外部編集";
  editorText = externallyEdited;
  notices.length = 0;
  const undoBlocked = await plugin.undoActiveNoteRepair();
  assert.equal(undoBlocked, false);
  assert.equal(editorText, externallyEdited, "external edit preserved");
  assert.equal(notices.length, 1);

  // Optional editor-paste intercept (OFF by default, works when enabled in auto mode)
  const pasteListener = registeredEvents.find((e) => e.evt === "editor-paste");
  let prevented = false;
  pasteListener.cb(
    {
      defaultPrevented: false,
      preventDefault() { prevented = true; },
      clipboardData: { getData: () => "知識を 管理する テスト" },
    },
    fakeEditor,
    { file: fakeFile }
  );
  assert.equal(prevented, false, "paste interception is OFF by default");

  hasSelection = false;
  plugin.settings.interceptPaste = true;
  plugin.settings.interceptMode = "auto";
  pasteListener.cb(
    {
      defaultPrevented: false,
      preventDefault() { prevented = true; },
      clipboardData: { getData: () => "\n知識を 管理する テスト" },
    },
    fakeEditor,
    { file: fakeFile }
  );
  // Flush microtask from async insert
  await new Promise((r) => setTimeout(r, 10));
  assert.equal(prevented, true, "paste interception triggers when opted in");
  assert.equal(editorText.includes("知識を管理するテスト"), true);
});

test("interactive sample mode repairs and undoes strictly in memory without touching vault", async () => {
  const { PluginClass, internal } = loadBuiltPlugin("ja");
  let vaultWrites = 0;
  const fakeApp = {
    workspace: { on: () => ({}), getActiveViewOfType: () => null, getActiveFile: () => null },
    vault: {
      read: async () => "",
      process: async () => { vaultWrites += 1; },
    },
  };
  const plugin = new PluginClass(fakeApp, { id: "paste-doctor" });
  await plugin.onload();

  const modal = new internal.PasteDoctorModal(fakeApp, plugin, { sampleMode: true });
  modal.render = () => {};
  await modal.onOpen();

  const before = modal.pasteText;
  await modal.handleApply();
  assert.notEqual(modal.pasteText, before);
  assert.equal(modal.pasteText.includes("## Obsidianの特徴"), true);
  assert.equal(modal.pasteText.includes('url = "https://example.com/?utm_source=keep"'), true);
  assert.equal(vaultWrites, 0);

  await modal.handleUndo();
  assert.equal(modal.pasteText, before);
  assert.equal(vaultWrites, 0);
});

test("static review audit passes for JS, CSS, and build artifacts", () => {
  const mainJs = readFileSync("main.js", "utf8");
  const stylesCss = readFileSync("styles.css", "utf8");

  assert.equal(existsSync("src/main.js"), true);
  assert.equal(existsSync("main.js"), true);
  assert.equal(existsSync("styles.css"), true);
  assert.equal(existsSync("manifest.json"), true);

  for (const forbidden of [
    /\bfetch\s*\(/,
    /\bXMLHttpRequest\b/,
    /\brequestUrl\b/,
    /\bWebSocket\b/,
    /\binnerHTML\b/,
    /\bouterHTML\b/,
    /\binsertAdjacentHTML\b/,
    /\beval\s*\(/,
    /\bnew Function\b/,
  ]) {
    assert.equal(forbidden.test(mainJs), false, `Unexpected pattern ${forbidden} in main.js`);
  }

  assert.equal(/\bgetLanguage\b/.test(mainJs), true, "main.js should use Obsidian getLanguage()");
  assert.equal(/\bclip-path\b/.test(stylesCss), false, "styles.css must not use clip-path");
  assert.equal(
    /\bui-(sans-serif|serif|monospace|rounded)\b/.test(stylesCss),
    false,
    "styles.css must not use extended system font keywords"
  );

  const readme = readFileSync("README.md", "utf8");
  assert.equal(readme.includes("docs/screenshot.png"), true, "README must reference docs/screenshot.png");
  assert.equal(existsSync("docs/screenshot.png"), true, "docs/screenshot.png must exist");
  assert.equal(existsSync("docs/screenshot-compare.png"), true, "docs/screenshot-compare.png must exist");
  assert.equal(existsSync("docs/screenshot-ja.png"), true, "docs/screenshot-ja.png must exist");
});
