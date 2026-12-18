// Protected region tokenizer — guarantees code blocks, inline code,
// LaTeX math blocks, inline math, and YAML frontmatter are never modified.

export const SENTINEL_START = "\uE000";
export const SENTINEL_END = "\uE001";
export const SENTINEL_REGEX = /\uE000PD([BI])(\d+)\uE001/g;
export const BLOCK_SENTINEL_LINE_REGEX = /^\s*\uE000PDB\d+\uE001\s*$/;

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
  // Must be at start of line
  if (idx > 0 && text[idx - 1] !== "\n") return -1;
  const lineEndIdx = text.indexOf("\n", idx);
  const firstLine = text.slice(idx, lineEndIdx === -1 ? text.length : lineEndIdx).replace(/\r$/, "");
  const openMatch = firstLine.match(/^([ \t]{0,3})(`{3,}|~{3,})(.*)$/);
  if (!openMatch) return -1;

  const fenceChar = openMatch[2][0];
  const fenceLen = openMatch[2].length;
  // Backtick info strings cannot contain backticks in CommonMark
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

  // Determine whether this is a block-level $$ or inline $$...$$
  const atLineStart = idx === 0 || text[idx - 1] === "\n" || /^[ \t]*$/.test(text.slice(text.lastIndexOf("\n", idx - 1) + 1, idx));

  // Search for closing $$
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
  // Find matching exact run of ticks (do not cross double blank line)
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
  // Disallow leading/trailing whitespace (Obsidian/Pandoc inline math rule)
  if (/^\s/.test(body) || /\s$/.test(body)) return false;
  // Avoid false positives on currency ranges like "$10 and $20"
  if (/^\d[\d,.]*(?:\s+\w+|\s*$)/.test(body) && !/[\\^_{}=+\-*/<>]/.test(body)) {
    return false;
  }
  return true;
}

function tryMatchInlineMath(text, idx) {
  if (text[idx] !== "$" || text[idx + 1] === "$" || isEscaped(text, idx)) return -1;
  // Previous char should not be a backslash or digit/alphanumeric right before currency? Keep simple: not escaped, not followed by whitespace
  if (idx + 1 >= text.length || /\s/.test(text[idx + 1])) return -1;

  let pos = idx + 1;
  while (pos < text.length) {
    const ch = text[pos];
    if (ch === "\n") return -1; // Inline math stays on one line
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

export function extractProtectedRegions(inputText) {
  const text = String(inputText || "");
  const regions = [];
  const stats = {
    total: 0,
    frontmatter: 0,
    codeBlocks: 0,
    inlineCode: 0,
    mathBlocks: 0,
    inlineMath: 0,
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

  // 1. Check YAML frontmatter at offset 0
  const fmEnd = tryMatchFrontmatter(text, 0);
  if (fmEnd > 0) {
    pushRegion("frontmatter", text.slice(0, fmEnd), true);
    // Keep a newline after frontmatter token if raw ended with newline
    if (text[fmEnd - 1] === "\n") {
      regions[regions.length - 1].raw = text.slice(0, fmEnd - 1);
      out += "\n";
    }
    i = fmEnd;
  }

  while (i < text.length) {
    // 2. Fenced code block at line start
    const codeEnd = tryMatchFencedCode(text, i);
    if (codeEnd > i) {
      pushRegion("code-block", text.slice(i, codeEnd), true);
      i = codeEnd;
      continue;
    }

    // 3. Display math $$...$$
    if (text[i] === "$" && text[i + 1] === "$") {
      const dm = tryMatchDisplayMath(text, i);
      if (dm !== -1) {
        pushRegion("math-block", text.slice(i, dm.end), dm.isBlock);
        i = dm.end;
        continue;
      }
    }

    // 4. Inline code `...`
    if (text[i] === "`") {
      const icEnd = tryMatchInlineCode(text, i);
      if (icEnd > i) {
        pushRegion("inline-code", text.slice(i, icEnd), false);
        i = icEnd;
        continue;
      }
    }

    // 5. Inline math $...$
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
    stats,
  };
}

export function restoreProtectedRegions(maskedText, regions) {
  if (!regions || regions.length === 0) return maskedText;
  return String(maskedText).replace(SENTINEL_REGEX, (full, _type, idxStr) => {
    const idx = Number(idxStr);
    return regions[idx] ? regions[idx].raw : full;
  });
}

export function hasSentinel(text) {
  return typeof text === "string" && text.includes(SENTINEL_START);
}
