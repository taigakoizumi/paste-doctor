// Offline URL tracking parameter cleaner — preserves meaningful params & hash fragments.

import { hasSentinel } from "./protected-regions.js";

const TRACKING_PREFIXES = [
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
  "_hs",
];

const TRACKING_EXACT = new Set([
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
  "_gl",
]);

const AMAZON_HOST_RE = /(^|\.)amazon\.[a-z.]+$/i;
const TWITTER_HOST_RE = /(^|\.)(twitter|x)\.com$/i;
const GOOGLE_HOST_RE = /(^|\.)google\.[a-z.]+$/i;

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

export function cleanTrackingUrl(rawUrl) {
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

export function findUrlEdits(text) {
  const edits = [];
  const mdLinkSpans = [];

  // 1. Markdown links: [text](https://...)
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
        detail: removedParams.join(", "),
      });
    }
  }

  // 2. Bare URLs outside Markdown links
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
        detail: removedParams.join(", "),
      });
    }
  }

  edits.sort((a, b) => a.start - b.start);
  return edits;
}
