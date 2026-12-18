// Built-in repair rules: Word/Web cleanup, Page number candidates, PDF line breaks,
// List unification, AI heading hierarchy, Language-aware spacing, and Custom rules.

import { BLOCK_SENTINEL_LINE_REGEX, SENTINEL_START, hasSentinel } from "./protected-regions.js";
import { isCjkChar, isCjkPunct, isHanzi, isLatinOrDigit, isSentenceEnd } from "./language-detect.js";

export function computeLineMap(text) {
  const lines = text.split("\n");
  const offsets = new Array(lines.length);
  let pos = 0;
  for (let i = 0; i < lines.length; i += 1) {
    offsets[i] = pos;
    pos += lines[i].length + 1;
  }
  return { lines, offsets };
}

export function offsetToLineNumber(offsets, pos) {
  let lo = 0;
  let hi = offsets.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (offsets[mid] <= pos) {
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  return Math.max(1, hi + 1);
}

export function filterNonOverlappingEdits(edits) {
  if (edits.length <= 1) return edits;
  const sorted = [...edits].sort((a, b) => a.start - b.start || (b.end - b.start) - (a.end - a.start));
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

export function applyEdits(text, edits) {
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

// ---------- Rule 1: Word & Web formatting cleanup ----------

const LIGATURE_MAP = {
  "\uFB00": "ff",
  "\uFB01": "fi",
  "\uFB02": "fl",
  "\uFB03": "ffi",
  "\uFB04": "ffl",
  "\uFB05": "st",
  "\uFB06": "st",
};

const HTML_ENTITY_MAP = {
  "&nbsp;": " ",
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'",
  "&apos;": "'",
  "&mdash;": "—",
  "&ndash;": "–",
};

function findBrokenBoldEditsOnLine(line, lineOffset) {
  const edits = [];
  let pos = 0;
  while (pos < line.length - 3) {
    const open = line.indexOf("**", pos);
    if (open === -1) break;
    // Skip triple asterisks (***bold+italic***)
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
          detail: "**bold**",
        });
      }
    }
    pos = close + 2;
  }
  return edits;
}

export function findWordFormattingEdits(text, options = {}) {
  const edits = [];
  const normalizeQuotes = options.normalizeQuotes !== false;

  // 1. Zero-width & control characters (\u200B-\u200D, \uFEFF, \u00AD)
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
      detail: "zero-width",
    });
  }

  // 2. Word vertical tab / form feed -> newline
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
      detail: "form-feed",
    });
  }

  // 3. Non-breaking spaces (\u00A0, \u202F, \u2009) -> regular space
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
      detail: "NBSP",
    });
  }

  // 4. PDF/Word ligatures (ﬁ, ﬂ, ﬀ, ﬃ, ﬄ, ﬅ, ﬆ)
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
        detail: `${m[0]} → ${rep}`,
      });
    }
  }

  // 5. MS Word Symbol/Wingdings private-use bullets (\uF0B7, \uF0A7, \uF0D8, \uF076, \uF0FC, \uF0A8)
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
      detail: "Word symbol bullet",
    });
  }

  // 6. HTML <br> tags and common HTML entities pasted from Web/Word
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
      detail: "<br>",
    });
  }

  const entityRe = /&(?:nbsp|amp|lt|gt|quot|apos|mdash|ndash|#39);/gi;
  while ((m = entityRe.exec(text)) !== null) {
    const rep = HTML_ENTITY_MAP[m[0].toLowerCase()];
    if (rep !== undefined) {
      edits.push({
        ruleId: "word-formatting",
        subtype: "html-entity",
        start: m.index,
        end: m.index + m[0].length,
        before: m[0],
        after: rep,
        isCandidate: false,
        detail: m[0],
      });
    }
  }

  // 7. Curly/smart quotes -> straight quotes
  if (normalizeQuotes) {
    const quoteRe = /[“”‘’]/g;
    while ((m = quoteRe.exec(text)) !== null) {
      const rep = m[0] === "“" || m[0] === "”" ? '"' : "'";
      edits.push({
        ruleId: "word-formatting",
        subtype: "smart-quotes",
        start: m.index,
        end: m.index + 1,
        before: m[0],
        after: rep,
        isCandidate: false,
        detail: `${m[0]} → ${rep}`,
      });
    }
  }

  // 8. Broken ** bold ** padding on each line
  const { lines, offsets } = computeLineMap(text);
  for (let i = 0; i < lines.length; i += 1) {
    if (lines[i].includes("**") && !BLOCK_SENTINEL_LINE_REGEX.test(lines[i])) {
      edits.push(...findBrokenBoldEditsOnLine(lines[i], offsets[i]));
    }
  }

  // 9. Excessive blank lines (3+ consecutive newlines -> 2 newlines)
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
      detail: "blank lines",
    });
  }

  return filterNonOverlappingEdits(edits);
}

// ---------- Rule 2: Page number removal candidates ----------

const DECORATED_PAGE_RE = /^[-–—|•·]\s*(\d{1,4})\s*[-–—|•·]$|^[\[(]\s*(\d{1,4})\s*[\])]$/;
const LABELED_PAGE_RE =
  /^(?:(?:page|pages|p\.|pp\.|pg\.|seite|стр\.?)\s*\d{1,4}(?:\s*(?:of|\/|-|–)\s*\d{1,4})?|第\s*\d{1,4}\s*[頁页ページ](?:\s*\/\s*共?\s*\d{1,4}\s*[頁页ページ]?)?|\d{1,4}\s*(?:ページ|頁|页))$/i;
const RATIO_PAGE_RE = /^(\d{1,4})\s+\/\s+(\d{1,4})$|^(\d{1,4})\/(\d{1,4})$/;

function isStandalonePageNumberLine(trimmed) {
  if (!trimmed || hasSentinel(trimmed)) return false;
  if (DECORATED_PAGE_RE.test(trimmed)) return true;
  if (LABELED_PAGE_RE.test(trimmed)) return true;

  const ratio = trimmed.match(RATIO_PAGE_RE);
  if (ratio) {
    const a = Number(ratio[1] || ratio[3]);
    const b = Number(ratio[2] || ratio[4]);
    // Avoid mistaking dates like 12/18 for page numbers unless spaced or denominator > 31
    const isSpaced = Boolean(ratio[1]);
    if (a >= 1 && b >= a && (isSpaced || b > 31)) return true;
  }

  if (/^\d{1,4}$/.test(trimmed)) {
    const num = Number(trimmed);
    // Bare integers 1..1500 (exclude likely standalone years like 1995 or 2026)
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
  // Must contain at least 2 letters/CJK chars
  const wordChars = s.match(/[A-Za-z\u3040-\u309F\u30A0-\u30FF\u3400-\u9FFF]/g) || [];
  return wordChars.length >= 2;
}

const UNIT_CONTINUATION_RE =
  /^(?:年|月|日|時|分|秒|回|個|件|名|人|円|ドル|万|億|%|％|px|pt|em|rem|cm|mm|km|kg|mg|GB|MB|KB|TB|ms|items?|days?|weeks?|months?|years?|hours?|minutes?|percent|points?|steps?|[.,、。:：)）\]】%％])/i;

const INLINE_PAGE_RE =
  /([。！？.!?])([ \t]+)((?:[-–—][ \t]*)?(?:(?:Page|p\.|P\.)[ \t]*\d{1,4}(?:[ \t]*(?:of|\/)[ \t]*\d{1,4})?|第[ \t]*\d{1,4}[ \t]*[頁页ページ]|\d{1,4}[ \t]*(?:ページ|頁|页)|\d{1,4})(?:[ \t]*[-–—])?)([ \t]+)([^\n]+)$/;

export function findPageNumberEdits(text, ctx) {
  const { lines, offsets } = computeLineMap(text);
  const edits = [];

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    const trimmed = line.trim();
    if (!trimmed || BLOCK_SENTINEL_LINE_REGEX.test(trimmed)) continue;
    if (/^\|/.test(trimmed)) continue;

    // Pattern A: Standalone page number line
    if (isStandalonePageNumberLine(trimmed)) {
      // Avoid matching a bare number inside a pure numeric sequence
      const prevLine = i > 0 ? lines[i - 1].trim() : "";
      const nextLine = i + 1 < lines.length ? lines[i + 1].trim() : "";
      if (/^\d{1,4}$/.test(trimmed) && (/^\d{1,4}$/.test(prevLine) || /^\d{1,4}$/.test(nextLine))) {
        continue;
      }

      // Find nearest non-empty neighbor lines for clean joining vs paragraph split
      let prevIdx = i - 1;
      while (prevIdx >= 0 && lines[prevIdx].trim() === "") prevIdx -= 1;
      let nextIdx = i + 1;
      while (nextIdx < lines.length && lines[nextIdx].trim() === "") nextIdx += 1;

      const prevText = prevIdx >= 0 ? lines[prevIdx].trim() : "";
      const nextText = nextIdx < lines.length ? lines[nextIdx].trim() : "";

      const prevEndsSentence = prevText.length > 0 && isSentenceEnd(prevText[prevText.length - 1]);
      const nextLooksTitle = looksLikeHeadingCandidateAfterPage(nextText);

      // Compute exact span to remove/replace cleanly
      let start = offsets[i];
      let end = offsets[i] + line.length;
      let replacement = "";

      if (i > 0 && i + 1 < lines.length) {
        // Consume preceding newline and following newline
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
          // Directly between two non-empty lines: keep single newline so pdf-linebreaks can join mid-sentence splits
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
        detail: trimmed,
      });
      continue;
    }

    // Pattern B: Inline PDF page number after sentence punctuation before section heading
    // e.g. "...アプリケーション です。 12 Obsidianの特徴"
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
          detail: pageToken,
        });
      }
    }
  }

  return filterNonOverlappingEdits(edits);
}

// ---------- Rule 3: PDF unwanted line breaks ----------

const STRUCTURAL_LINE_RE =
  /^\s*(?:#{1,6}\s|[•●○■□▪▫‣◦⁃➢➤★☆・☐☑☒]|[-*+–—－＊](?:\s|$)|(?:\d{1,3}|[０-９]{1,3})(?:[)．）]|\.(?:\s|[^\d./]))|\(\d{1,3}\)|（[0-9０-９]{1,3}）|>\s|\||---|___|\*\*\*|\[\^[^\]]+\]:)/;
const METADATA_KV_RE = /^[^:\n：]{1,24}[:：][ \t]+\S+/;
const CLOSING_SENTENCE_END_RE = /[。！？.!?][」』”）)"'】》]*$/;

function getJoinSeparator(prevTrimmed, nextTrimmed, language, panguSpacing) {
  const prevCh = prevTrimmed[prevTrimmed.length - 1];
  const nextCh = nextTrimmed[0];

  const prevIsCjk = isCjkChar(prevCh) || isCjkPunct(prevCh);
  const nextIsCjk = isCjkChar(nextCh) || isCjkPunct(nextCh);

  if (prevIsCjk && nextIsCjk) return "";
  if (prevIsCjk || nextIsCjk) {
    if (
      language === "zh" &&
      panguSpacing &&
      ((isHanzi(prevCh) && isLatinOrDigit(nextCh)) || (isLatinOrDigit(prevCh) && isHanzi(nextCh)))
    ) {
      return " ";
    }
    return "";
  }
  return " ";
}

export function findPdfLineBreakEdits(text, ctx, options = {}) {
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
    // Do not merge a line ending with colon into next line
    if (/[:：]$/.test(currTrim)) continue;

    const nlPos = offsets[i] + curr.length;
    const nextLeadingSpaces = next.length - next.trimStart().length;

    // Case 1: English soft hyphenated word break ("knowl-\nedge" -> "knowledge")
    if (/[A-Za-z]{2,}-$/.test(currTrim) && /^[a-z]/.test(nextTrim)) {
      const trailingSpaces = curr.length - curr.trimEnd().length;
      const hyphenPos = nlPos - trailingSpaces - 1;
      const endPos = nlPos + 1 + nextLeadingSpaces;
      edits.push({
        ruleId: "pdf-linebreaks",
        subtype: "dehyphenate",
        start: hyphenPos,
        end: endPos,
        before: text.slice(hyphenPos, endPos),
        after: "",
        isCandidate: false,
        detail: "de-hyphenate",
      });
      continue;
    }

    // Case 2: Mid-sentence broken line (no sentence-ending punctuation at end of curr)
    if (CLOSING_SENTENCE_END_RE.test(currTrim)) continue;
    // Avoid joining if next line starts with a full-width Japanese paragraph indent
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
      detail: sep === "" ? "CJK join" : "space join",
    });
  }

  return filterNonOverlappingEdits(edits);
}

// ---------- Rule 4: Unify bullet & numbered lists ----------

function normalizeListIndent(rawIndent) {
  if (!rawIndent) return "";
  let spaces = 0;
  for (let i = 0; i < rawIndent.length; i += 1) {
    spaces += rawIndent[i] === "\t" ? 2 : 1;
  }
  const normalized = Math.round(spaces / 2) * 2;
  return " ".repeat(normalized);
}

function toHalfWidthDigits(str) {
  return str.replace(/[０-９]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0xfee0));
}

export function findUnifyListsEdits(text, options = {}) {
  const { lines, offsets } = computeLineMap(text);
  const bullet = options.bulletStyle === "*" ? "*" : "-";
  const edits = [];

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    if (!line.trim() || BLOCK_SENTINEL_LINE_REGEX.test(line)) continue;
    if (/^\s*\|/.test(line)) continue;
    // Skip horizontal rules
    if (/^\s*(?:---|___|\*\*\*)\s*$/.test(line)) continue;

    // 1. Checkbox symbols: ☐ / ☑ / ☒
    const cbMatch = line.match(/^([ \t]*)([☐☑☒])[ \t]*(.+)$/);
    if (cbMatch) {
      const indent = normalizeListIndent(cbMatch[1]);
      const checked = cbMatch[2] !== "☐";
      const prefixEnd = offsets[i] + cbMatch[1].length + cbMatch[2].length + (line.slice(cbMatch[1].length + 1).match(/^[ \t]*/)[0].length);
      const afterPrefix = `${indent}${bullet} [${checked ? "x" : " "}] `;
      edits.push({
        ruleId: "unify-lists",
        subtype: "checkbox",
        start: offsets[i],
        end: prefixEnd,
        before: text.slice(offsets[i], prefixEnd),
        after: afterPrefix,
        isCandidate: false,
        detail: checked ? "☑ → - [x]" : "☐ → - [ ]",
      });
      continue;
    }

    // 2. Unicode bullet glyphs (• ● ○ ■ □ ▪ ▫ ‣ ◦ ⁃ ➢ ➤ ★ ☆ ・)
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
          detail: `${uniBulletMatch[2]} → ${bullet}`,
        });
      }
      continue;
    }

    // 3. Dash/ASCII bullet variants (* + – — － ＊ or non-standard indent/spacing on -)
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
          detail: `${marker} → ${bullet}`,
        });
      }
      continue;
    }

    // 4. Numbered list variants: １． / 1) / (1) / （1） / 1.MissingSpace
    const numMatch =
      line.match(/^([ \t]*)([0-9０-９]{1,3})([）)．])([ \t]*)(.+)$/) ||
      line.match(/^([ \t]*)[(（]([0-9０-９]{1,3})[)）]([ \t]*)(.+)$/) ||
      line.match(/^([ \t]*)([0-9０-９]{1,3})(\.)([ \t]*)([^\s\d./].*)$/);

    if (numMatch) {
      let rawIndent;
      let rawNum;
      let content;
      let prefixLen;
      if (numMatch.length === 5) {
        // Parenthesized form: (1) or （1）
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
          detail: `${beforePrefix.trim()} → ${num}.`,
        });
      }
    }
  }

  return filterNonOverlappingEdits(edits);
}

// ---------- Rule 5: AI heading hierarchy & PDF/pseudo-heading promotion ----------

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

export function findAiHeadingEdits(text, ctx, options = {}) {
  const { lines, offsets } = computeLineMap(text);
  const baseLevel = Number.isInteger(options.aiBaseHeadingLevel) ? options.aiBaseHeadingLevel : 2;
  const promoteBoldHeadings = options.promoteBoldHeadings !== false;
  const promoteLevel = baseLevel > 0 ? Math.min(6, Math.max(1, baseLevel)) : 2;
  const edits = [];

  // 1. Collect all existing ATX headings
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
        title: m[3].trim(),
      });
    }
  }

  if (headings.length > 0) {
    const minLevel = Math.min(...headings.map((h) => h.level));
    const targetTop = baseLevel > 0 ? Math.min(6, Math.max(1, baseLevel)) : minLevel;

    // Normalize hierarchy while preventing skipped levels (e.g., H2 -> H5 becomes H2 -> H3)
    const stack = []; // { origLevel, normLevel }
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
        // Prevent skipping levels: at most parent.normLevel + 1
        normLevel = Math.min(6, Math.min(desired, parent.normLevel + 1));
      }
      stack.push({ origLevel: h.level, normLevel });

      const cleanedTitle = stripOuterBoldWrapper(h.title);
      const nextLine = `${"#".repeat(normLevel)} ${cleanedTitle}`;
      if (nextLine !== h.rawLine) {
        const reasons = [];
        if (normLevel !== h.level) reasons.push(`H${h.level} → H${normLevel}`);
        if (cleanedTitle !== h.title) reasons.push("strip bold");
        edits.push({
          ruleId: "ai-headings",
          subtype: "heading-level",
          start: offsets[h.lineIdx],
          end: offsets[h.lineIdx] + h.rawLine.length,
          before: h.rawLine,
          after: nextLine,
          isCandidate: false,
          detail: reasons.join(", ") || "heading",
        });
      }
    }
  }

  // 2. Promote standalone lines that followed removed PDF page numbers (candidate)
  //    or standalone bold-only AI pseudo-headings (candidate)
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
        detail: `H${promoteLevel} candidate`,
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
            detail: `**bold** → H${promoteLevel}`,
          });
        }
      }
    }
  }

  return filterNonOverlappingEdits(edits);
}

// ---------- Rule 6: Language-aware unnatural spaces ----------

const URL_OR_SENTINEL_RE = /https?:\/\/[^\s<>()[\]"'\uE000\uE001]+|\uE000PD[BI]\d+\uE001/g;

function normalizeProseSegment(segment, language, panguSpacing) {
  let s = segment;

  // 1. Replace internal full-width space \u3000
  s = s.replace(/([\u3040-\u30FF\u3400-\u9FFF])\u3000+([\u3040-\u30FF\u3400-\u9FFF])/g, "$1$2");
  s = s.replace(/\u3000+/g, " ");

  // 2. Remove spaces between CJK characters (loop to handle "知 识 管 理" chains!)
  let prev;
  do {
    prev = s;
    s = s.replace(
      /([\u3040-\u309F\u30A0-\u30FF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\u9FFF\u3005\u30FC])[ \t]+([\u3040-\u309F\u30A0-\u30FF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\u9FFF\u3005\u30FC])/g,
      "$1$2"
    );
  } while (s !== prev);

  // 3. Remove spaces around CJK punctuation
  s = s.replace(/[ \t]+([。、！？，；：）」』】》〉])/g, "$1");
  s = s.replace(/([（「『【《〈])[ \t]+/g, "$1");
  s = s.replace(/([。、！？，；：])[ \t]+([\u3040-\u309F\u30A0-\u30FF\u3400-\u4DBF\u4E00-\u9FFF])/g, "$1$2");

  // 4. CJK <-> Latin/Digit boundary handling
  if (language === "zh" && panguSpacing) {
    // Chinese Pangu spacing: ensure single space between Hanzi and Latin/digit
    s = s.replace(/([\u3400-\u4DBF\u4E00-\u9FFF])[ \t]*([A-Za-z0-9])/g, "$1 $2");
    s = s.replace(/([A-Za-z0-9])[ \t]*([\u3400-\u4DBF\u4E00-\u9FFF])/g, "$1 $2");
  } else {
    // Japanese (or compact Chinese): strip unnatural PDF spaces between CJK and Latin/digit/currency
    s = s.replace(
      /([\u3040-\u309F\u30A0-\u30FF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\u9FFF\u3005\u30FC])[ \t]+([$€£¥]?[A-Za-z0-9])/g,
      "$1$2"
    );
    s = s.replace(
      /([A-Za-z0-9][%％]?)[ \t]+([\u3040-\u309F\u30A0-\u30FF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\u9FFF\u3005\u30FC])/g,
      "$1$2"
    );
  }

  // 5. English/Latin spacing cleanup
  // Collapse 2+ internal spaces
  s = s.replace(/[ \t]{2,}/g, " ");
  // Remove space before Latin punctuation (excluding ellipses/standalone dots)
  s = s.replace(/([A-Za-z0-9)"'\]])[ \t]+([,.;:?!])(?!\.)/g, "$1$2");
  // Remove space right after opening bracket or right before closing bracket
  s = s.replace(/(\()[ \t]+(\S)/g, "$1$2");
  s = s.replace(/(\S)[ \t]+(\))/g, "$1$2");

  return s;
}

function diffSegmentToEdits(rawSeg, fixedSeg, baseOffset, subtype) {
  if (rawSeg === fixedSeg) return [];

  // Extract minimal changed spans using simple diff scan so each space fix is individually toggleable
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

    // Advance until next synchronized anchor (prefer whitespace-only edits)
    if (i < rawSeg.length && (rawSeg[i] === " " || rawSeg[i] === "\t" || rawSeg[i] === "\u3000")) {
      while (i < rawSeg.length && (rawSeg[i] === " " || rawSeg[i] === "\t" || rawSeg[i] === "\u3000")) {
        i += 1;
      }
      while (j < fixedSeg.length && (fixedSeg[j] === " " || fixedSeg[j] === "\t")) {
        j += 1;
      }
    } else if (j < fixedSeg.length && fixedSeg[j] === " ") {
      while (j < fixedSeg.length && fixedSeg[j] === " ") {
        j += 1;
      }
    } else {
      // Fallback: align to end of segment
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
      detail: startI === i ? "insert space" : startJ === j ? "remove space" : "normalize space",
    });
  }

  return edits;
}

export function findUnnaturalSpacesEdits(text, ctx, options = {}) {
  const { lines, offsets } = computeLineMap(text);
  const language = ctx.effectiveLanguage || "en";
  const panguSpacing = Boolean(options.panguSpacing);
  const edits = [];

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    if (!line || BLOCK_SENTINEL_LINE_REGEX.test(line)) continue;
    // Skip Markdown table rows
    if (/^\s*\|/.test(line)) continue;

    // Preserve Markdown structural prefix (indentation, heading hashes, list marker, blockquote)
    const prefixMatch = line.match(
      /^([ \t]*(?:#{1,6}[ \t]+|(?:>[ \t]*)+|(?:[-*+]|\d+\.)[ \t]+(?:\[[ xX]\][ \t]+)?|[ \t]+))/
    );
    const bodyStart = prefixMatch ? prefixMatch[0].length : 0;
    const body = line.slice(bodyStart);
    if (!body) continue;

    // Check trailing spaces separately
    const trimmedRight = body.replace(/[ \t]+$/, "");
    const trailingLen = body.length - trimmedRight.length;

    // Split body around URLs and inline protected sentinels so we NEVER touch inside them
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
        detail: "trailing space",
      });
    }
  }

  return filterNonOverlappingEdits(edits);
}

// ---------- Rule 7: User custom saved rules ----------

const MAX_CUSTOM_MATCHES = 2000;

function unescapeReplacement(str) {
  return String(str || "").replace(/\\([nt\\])/g, (_full, ch) => {
    if (ch === "n") return "\n";
    if (ch === "t") return "\t";
    return "\\";
  });
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function sanitizeRegexFlags(rawFlags) {
  const allowed = new Set(["i", "m", "s", "u"]);
  let flags = "g";
  for (const ch of String(rawFlags || "")) {
    if (allowed.has(ch) && !flags.includes(ch)) {
      flags += ch;
    }
  }
  return flags;
}

export function validateCustomRule(rule) {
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

export function findCustomRuleEdits(text, customRules = []) {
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
        error: err instanceof Error ? err.message : "Invalid regex",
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

      // Never touch protected sentinel regions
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
          detail: rule.name || rule.pattern,
        });
      }
    }
  }

  return {
    edits: filterNonOverlappingEdits(edits),
    errors,
  };
}
