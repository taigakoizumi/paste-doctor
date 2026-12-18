# Paste Doctor

Clean and repair messy text copied from **PDFs, websites, Word documents, and AI chats** directly in Obsidian — with **Japanese / Chinese / English script-aware rules**, **selective change-by-change preview**, **Before / After comparison**, **saved custom rules**, **code & LaTeX math protection**, and **Undo**.

Completely **offline and standalone** (zero AI required, zero external plugins, zero network requests), desktop & mobile friendly, and available in **English**, **Simplified Chinese (简体中文)**, **German (Deutsch)**, **Russian (Русский)**, and **Japanese (日本語)**.

![Paste Doctor selective repair preview in dark theme](docs/screenshot.png)

---

## Why Paste Doctor?

Copying notes from academic PDFs, ChatGPT/Claude responses, Word docs, or web articles leaves behind broken mid-sentence line wraps, stray page numbers, unnatural CJK spacing, mixed bullet symbols, broken Markdown tables, oversized headings, and tracking parameters in URLs.

**Paste Doctor** repairs all of these in one deterministic offline pass — while letting you inspect and toggle every single change before applying it, and guaranteeing that your **code blocks, inline code, LaTeX math, and YAML frontmatter** stay 100% untouched.

### Example (Japanese PDF copy)

Copied from a PDF:

```text
Obsidianは、個人の知識を 管理するためのMarkdown ベースのアプリケーション です。 12 Obsidianの特徴
```

Repaired by Paste Doctor:

```markdown
Obsidianは、個人の知識を管理するためのMarkdownベースのアプリケーションです。

## Obsidianの特徴
```

### Side-by-side Before / After comparison

Switch between **Selectable changes** (checkbox per fix, filterable by rule or candidate status) and **Before / After comparison**:

![Paste Doctor side-by-side comparison view](docs/screenshot-compare.png)

---

## Features

- **PDF line-break & hyphenation repair**: Joins broken mid-sentence line wraps cleanly using script-aware rules — CJK lines join without extra spaces, English hyphenated words (`knowl-\nedge`) de-hyphenate to `knowledge`, and real paragraphs, lists, headings, and quotes stay intact.
- **Page number removal candidates**: Detects standalone and inline PDF page numbers (`12`, `- 12 -`, `Page 12 of 40`, `第 12 頁`, `12ページ`) and highlights them clearly as toggleable **Candidates** in the preview.
- **Japanese / Chinese / English-aware spacing**:
  - **Japanese (`JA`)**: Removes unnatural PDF spaces between Kana/Kanji and between CJK and Latin characters, plus spaces around Japanese punctuation.
  - **Chinese (`ZH`)**: Removes spurious Hanzi-to-Hanzi spaces and optionally applies clean CJK-Latin **Pangu spacing**.
  - **English (`EN`)**: Collapses duplicate internal spaces, fixes stray spaces before punctuation, and trims trailing spaces.
- **List unification**: Normalizes mixed bullets (`•`, `●`, `○`, `■`, `・`, `*`, `+`, MS Word Symbol bullets `\uF0B7`), numbered lists (`1)`, `(1)`, `１．`), and checkboxes (`☐`, `☑`, `☒`) into clean Markdown lists (`- `, `1. `, `- [ ] `, `- [x] `).
- **Word & Web formatting cleanup**: Cleans non-breaking spaces (`\u00A0`), zero-width characters, PDF ligatures (`ﬁ` → `fi`, `ﬂ` → `fl`), curly quotes, `<br>` tags, HTML entities (`&amp;`, `&nbsp;`), broken bold markers (`** bold **`), and excessive blank lines.
- **AI heading hierarchy adjustment**: Shifts copied ChatGPT/Claude/Gemini headings to a clean target base level (`Keep`, `H1`, `H2`, or `H3`), strips redundant `### **Bold**` wrappers, repairs skipped heading levels (`H2 → H5` becomes `H2 → H3`), and suggests promoting standalone PDF section titles or bold pseudo-headings.
- **Markdown table repair**: Fixes missing outer pipes, missing or ragged separator rows, blank lines splitting table rows, mismatched column counts, and pasted TSV tables — while preserving `[[Note|Alias]]` wikilink pipes.
- **URL tracking parameter removal**: Strips `utm_*`, `fbclid`, `gclid`, `si`, `ref`, X/Twitter `s`/`t`, and more from bare URLs and Markdown links while preserving meaningful parameters (`id`, `v`, YouTube `t=` timestamps, and `#hash` fragments).
- **Code block & LaTeX math protection**: Automatically masks YAML frontmatter, fenced code blocks (`` ``` `` / `~~~`), inline code (`` `...` ``), display math (`$$...$$`), and inline math (`$...$`) before running any rule — including your custom rules.
- **Saved custom repair rules**: Create, toggle, and delete reusable plain-text or regular-expression replacement rules inside the modal or Settings tab.
- **Undo & external-edit conflict protection**: Works with native editor `Ctrl/Cmd+Z` as well as **`Paste Doctor: Undo last repair`**, refusing to overwrite if the note was modified externally.
- **Interactive sample mode**: Run **`Paste Doctor: Try interactive sample`** to test every repair safely in memory with zero vault modifications.

---

## Commands & Entry Points

- **Ribbon icon**: Click the stethoscope icon in the left ribbon to open Paste Doctor.
- **Editor context menu**: Right-click selected text to choose **Paste Doctor: Repair selected text...**, or right-click anywhere for **Paste Doctor: Paste & repair...**.
- **Optional auto-check on paste**: Disabled by default; enable in **Settings → Paste Doctor** to automatically open the preview modal (or repair inline with Undo) when pasting messy text.
- **Command palette**:

| Command | Action |
| :--- | :--- |
| `Paste Doctor: Open Paste Doctor (repair pasted text or note)` | Open the modal for clipboard/paste input, selection, current section, or whole note |
| `Paste Doctor: Paste from clipboard and repair with preview` | Load clipboard text directly into the selective repair preview |
| `Paste Doctor: Quick repair selection or note` | Immediately apply enabled rules to the current selection or active note |
| `Paste Doctor: Quick paste and repair from clipboard` | Clean clipboard text with enabled rules and insert at the cursor |
| `Paste Doctor: Undo last repair` | Safely revert the most recent Paste Doctor edit in the active note |
| `Paste Doctor: Try interactive sample` | Explore Paste Doctor safely in memory without touching any vault file |

---

## Support development

Paste Doctor is free and open source under the MIT License. If it saves you time cleaning pasted notes, you can support ongoing maintenance here:

- [Buy Me a Coffee](https://buymeacoffee.com/taigakoizumi)

---

## 日本語概要

**Paste Doctor** は、**PDF・Webサイト・Word・ChatGPTなどのAI回答からコピーした文章を、完全オフライン＆日英中対応で整形できるプラグイン**です（AI不要・他プラグイン非依存・モバイル対応・5言語対応）。

![Paste Doctor 日本語ライトテーマ画面](docs/screenshot-ja.png)

- **日・中・英の文章特性に応じた処理**：日本語ではPDF由来の改行結合と不自然な空白（漢字・かな間や英数字前後）を自然に除去し、中国語では漢英スペース（盤古スタイル）切替に対応、英語ではハイフン折り返し（`knowl-\nedge` → `knowledge`）や合字（`ﬁ` → `fi`）を修復します。
- **修復箇所を選択できるプレビュー＆前後比較**：1件ごとにチェックボックスで適用のオン／オフを切り替えられ、ページ番号の除去候補や見出し昇格候補も「候補」バッジで明示します。「修復前後の比較表示」タブで全体の差分も確認できます。
- **コードブロック・数式を自動保護**：YAMLフロントマター、コードブロック（```` ``` ```` / `~~~`）、インラインコード、LaTeX数式（`$$...$$` / `$...$`）はすべてのルール（独自ルール含む）から保護され、一切書き換わりません。
- **AI回答の見出し階層・Markdown表・URL追跡パラメータを一括整理**：`### **見出し**` の階層調整、壊れたMarkdown表の修復、`utm_*`・`fbclid`・`si` などのトラッキングパラメータ除去に対応しています。
- **独自の修復ルール保存＆Undo対応**：よく使う文字列置換・正規表現ルールを設定に保存でき、エディタ標準のUndoと専用Undoコマンド（外部編集競合保護付き）の両方に対応しています。

---

## Development

```bash
npm ci
npm run build
npm test
```

The test suite uses only the Node.js standard library (`node:test`).

## License

[MIT](LICENSE)
