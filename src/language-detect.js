// Language profile detection & script character classifiers for JA / ZH / EN text.

import { SENTINEL_REGEX } from "./protected-regions.js";

const HIRAGANA_RE = /[\u3040-\u309F]/;
const KATAKANA_RE = /[\u30A0-\u30FF\u31F0-\u31FF\uFF66-\uFF9F]/;
const HANZI_RE = /[\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF]/;
const CJK_CHAR_RE = /[\u3040-\u309F\u30A0-\u30FF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF\u3005\u30FC]/;
const CJK_PUNCT_RE = /[。、！？，；：・「」『』（）【】《》〈〉〔〕〜～…‥]/;
const LATIN_OR_DIGIT_RE = /[A-Za-z0-9]/;
const SENTENCE_END_RE = /[。！？.!?]/;

export function isHiragana(ch) {
  return Boolean(ch) && HIRAGANA_RE.test(ch);
}

export function isKatakana(ch) {
  return Boolean(ch) && KATAKANA_RE.test(ch);
}

export function isKana(ch) {
  return isHiragana(ch) || isKatakana(ch);
}

export function isHanzi(ch) {
  return Boolean(ch) && HANZI_RE.test(ch);
}

export function isCjkChar(ch) {
  return Boolean(ch) && CJK_CHAR_RE.test(ch);
}

export function isCjkPunct(ch) {
  return Boolean(ch) && CJK_PUNCT_RE.test(ch);
}

export function isLatinOrDigit(ch) {
  return Boolean(ch) && LATIN_OR_DIGIT_RE.test(ch);
}

export function isSentenceEnd(ch) {
  return Boolean(ch) && SENTENCE_END_RE.test(ch);
}

export function detectLanguageProfile(text) {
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
    } else if ((ch >= "A" && ch <= "Z") || (ch >= "a" && ch <= "z")) {
      latin += 1;
    }
  }

  const cjk = kana + hanzi;
  let detected = "en";
  if (kana >= 2 || (kana >= 1 && cjk >= 3)) {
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
    counts: { kana, hanzi, cjk, latin },
  };
}
