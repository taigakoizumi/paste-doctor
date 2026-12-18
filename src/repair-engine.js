// Core Paste Doctor repair orchestrator, diff builder, and preset profiles.

import { extractProtectedRegions, restoreProtectedRegions } from "./protected-regions.js";
import { detectLanguageProfile } from "./language-detect.js";
import { findUrlEdits } from "./url-cleaner.js";
import { findTableEdits } from "./table-repair.js";
import {
  applyEdits,
  computeLineMap,
  findAiHeadingEdits,
  findCustomRuleEdits,
  findPageNumberEdits,
  findPdfLineBreakEdits,
  findUnifyListsEdits,
  findUnnaturalSpacesEdits,
  findWordFormattingEdits,
  offsetToLineNumber,
} from "./repair-rules.js";

export const RULE_IDS = [
  "word-formatting",
  "repair-tables",
  "page-numbers",
  "pdf-linebreaks",
  "unify-lists",
  "ai-headings",
  "unnatural-spaces",
  "clean-urls",
  "custom-rules",
];

export const DEFAULT_ENABLED_RULES = {
  "pdf-linebreaks": true,
  "page-numbers": true,
  "unnatural-spaces": true,
  "unify-lists": true,
  "word-formatting": true,
  "ai-headings": true,
  "repair-tables": true,
  "clean-urls": true,
  "custom-rules": true,
};

export const PRESETS = {
  all: {
    ...DEFAULT_ENABLED_RULES,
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
    "custom-rules": true,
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
    "custom-rules": true,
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
    "custom-rules": true,
  },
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
    afterWithContext: `${prefix}${afterCore}${suffix}`,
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

export function buildRepairPlan(rawInput, options = {}, disabledKeysInput = null) {
  const normalizedInput = String(rawInput || "").replace(/\r\n?/g, "\n");
  const disabledKeys =
    disabledKeysInput && typeof disabledKeysInput.has === "function"
      ? disabledKeysInput
      : new Set(
          disabledKeysInput && typeof disabledKeysInput[Symbol.iterator] === "function"
            ? disabledKeysInput
            : []
        );

  const enabledRules = {
    ...DEFAULT_ENABLED_RULES,
    ...(options.enabledRules || {}),
  };

  const { maskedText, regions, stats: protectedStats } = extractProtectedRegions(normalizedInput);
  const langInfo = detectLanguageProfile(maskedText);
  const requestedLang = options.textLanguage || "auto";
  const effectiveLanguage = requestedLang === "auto" ? langInfo.detected : requestedLang;

  const ctx = {
    detectedLanguage: langInfo.detected,
    effectiveLanguage,
    afterPageBreakTexts: new Set(),
  };

  let working = maskedText;
  const changes = [];
  const countsByRule = {};
  for (const r of RULE_IDS) countsByRule[r] = 0;
  let customRuleErrors = [];

  const occurrenceCounter = new Map();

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
        afterDisplay: ctxSnip.afterWithContext,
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

  // Canonical deterministic pass order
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
      protected: protectedStats,
    },
  };
}

// Compute compact line-level comparison rows for side-by-side Before / After view
export function buildLineDiff(beforeText, afterText) {
  const a = String(beforeText || "").split("\n");
  const b = String(afterText || "").split("\n");

  // Guard LCS table size for very large documents
  if (a.length * b.length > 160000) {
    const maxLen = Math.max(a.length, b.length);
    const rows = [];
    for (let i = 0; i < maxLen; i += 1) {
      const left = i < a.length ? a[i] : null;
      const right = i < b.length ? b[i] : null;
      rows.push({
        type: left === right ? "equal" : left === null ? "add" : right === null ? "remove" : "change",
        leftLine: left !== null ? i + 1 : null,
        rightLine: right !== null ? i + 1 : null,
        leftText: left ?? "",
        rightText: right ?? "",
      });
    }
    return rows;
  }

  // Standard LCS dynamic programming
  const m = a.length;
  const n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Uint16Array(n + 1));

  for (let i = m - 1; i >= 0; i -= 1) {
    for (let j = n - 1; j >= 0; j -= 1) {
      if (a[i] === b[j]) {
        dp[i][j] = dp[i + 1][j + 1] + 1;
      } else {
        dp[i][j] = dp[i + 1][j] >= dp[i][j + 1] ? dp[i + 1][j] : dp[i][j + 1];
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

  // Pair adjacent remove + add blocks into side-by-side "change" rows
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
          rightText: add.rightText,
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
