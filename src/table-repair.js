// Markdown table detector and repairer (handles broken outer pipes, missing/mismatched
// separator rows, ragged columns, blank lines splitting rows, and pasted TSV tables).

import { BLOCK_SENTINEL_LINE_REGEX, hasSentinel } from "./protected-regions.js";

function splitMarkdownCells(line) {
  let trimmed = line.trim();
  if (trimmed.startsWith("|")) trimmed = trimmed.slice(1);
  if (trimmed.endsWith("|") && !trimmed.endsWith("\\|")) {
    trimmed = trimmed.slice(0, -1);
  }

  const cells = [];
  let current = "";
  let inWiki = false;
  for (let i = 0; i < trimmed.length; i += 1) {
    const ch = trimmed[i];
    if (ch === "\\" && i + 1 < trimmed.length && trimmed[i + 1] === "|") {
      current += "\\|";
      i += 1;
      continue;
    }
    if (ch === "[" && trimmed[i + 1] === "[") {
      inWiki = true;
      current += "[[";
      i += 1;
      continue;
    }
    if (inWiki && ch === "]" && trimmed[i + 1] === "]") {
      inWiki = false;
      current += "]]";
      i += 1;
      continue;
    }
    if (ch === "|" && !inWiki) {
      cells.push(current.trim());
      current = "";
      continue;
    }
    current += ch;
  }
  cells.push(current.trim());
  return cells;
}

function countTablePipes(line) {
  let count = 0;
  let inWiki = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === "\\" && line[i + 1] === "|") {
      i += 1;
      continue;
    }
    if (ch === "[" && line[i + 1] === "[") {
      inWiki = true;
      i += 1;
      continue;
    }
    if (inWiki && ch === "]" && line[i + 1] === "]") {
      inWiki = false;
      i += 1;
      continue;
    }
    if (ch === "|" && !inWiki) {
      count += 1;
    }
  }
  return count;
}

function isSeparatorCell(cell) {
  return /^:?-{2,}:?$/.test(cell.trim()) || /^:?-$/.test(cell.trim());
}

function isSeparatorLine(line) {
  const trimmed = line.trim();
  if (!trimmed || !trimmed.includes("-")) return false;
  if (!trimmed.includes("|") && !/^:?-{3,}:?$/.test(trimmed)) return false;
  const cells = splitMarkdownCells(trimmed);
  if (cells.length === 0) return false;
  return cells.every((c) => c === "" || isSeparatorCell(c)) && cells.some((c) => isSeparatorCell(c));
}

function isPipeTableRowCandidate(line) {
  const trimmed = line.trim();
  if (!trimmed || BLOCK_SENTINEL_LINE_REGEX.test(trimmed)) return false;
  if (/^#{1,6}\s/.test(trimmed)) return false;
  if (/^>\s/.test(trimmed)) return false;
  const pipes = countTablePipes(trimmed);
  if (pipes === 0) return false;
  if (trimmed.startsWith("|")) return true;
  if (pipes >= 2) return true;
  // Single pipe without outer pipes: allow only if adjacent to a separator line (checked in block scanner)
  return false;
}

function isSinglePipeRow(line) {
  const trimmed = line.trim();
  if (!trimmed || BLOCK_SENTINEL_LINE_REGEX.test(trimmed)) return false;
  if (/^#{1,6}\s/.test(trimmed) || /^>\s/.test(trimmed)) return false;
  return countTablePipes(trimmed) === 1;
}

function normalizeAlignment(cell) {
  const t = (cell || "").trim();
  if (!isSeparatorCell(t)) return "---";
  const left = t.startsWith(":");
  const right = t.endsWith(":");
  if (left && right) return ":---:";
  if (left) return ":---";
  if (right) return "---:";
  return "---";
}

function buildNormalizedTable(rawRows) {
  const parsed = rawRows.map((row) => ({
    raw: row,
    isSep: isSeparatorLine(row),
    cells: splitMarkdownCells(row),
  }));

  // Determine separator row index (normally index 1)
  let sepIdx = parsed.findIndex((r, idx) => idx > 0 && r.isSep);
  const dataRows = parsed.filter((_, idx) => idx !== sepIdx);
  if (dataRows.length === 0) return null;

  let colCount = 0;
  for (const r of dataRows) {
    if (r.cells.length > colCount) colCount = r.cells.length;
  }
  if (sepIdx !== -1 && parsed[sepIdx].cells.length > colCount) {
    colCount = parsed[sepIdx].cells.length;
  }
  if (colCount < 2) return null;

  const alignments = [];
  for (let c = 0; c < colCount; c += 1) {
    const sepCell = sepIdx !== -1 ? parsed[sepIdx].cells[c] : "";
    alignments.push(normalizeAlignment(sepCell));
  }

  const formatRow = (cells) => {
    const padded = [];
    for (let c = 0; c < colCount; c += 1) {
      padded.push(cells[c] !== undefined ? cells[c] : "");
    }
    return `| ${padded.join(" | ")} |`;
  };

  const outLines = [];
  outLines.push(formatRow(dataRows[0].cells));
  outLines.push(`| ${alignments.join(" | ")} |`);
  for (let r = 1; r < dataRows.length; r += 1) {
    outLines.push(formatRow(dataRows[r].cells));
  }

  return outLines.join("\n");
}

function isTsvRowCandidate(line) {
  if (!line || !line.includes("\t")) return false;
  if (BLOCK_SENTINEL_LINE_REGEX.test(line)) return false;
  if (/^\s*([-*+]|\d+\.)\s/.test(line)) return false;
  // Must not be only leading tab indentation
  const trimmed = line.trim();
  if (!trimmed.includes("\t")) return false;
  const parts = trimmed.split(/\t+/).map((p) => p.trim());
  return parts.length >= 2 && parts.some((p) => p.length > 0);
}

export function findTableEdits(text) {
  const lines = text.split("\n");
  const lineOffsets = [];
  let offset = 0;
  for (let i = 0; i < lines.length; i += 1) {
    lineOffsets.push(offset);
    offset += lines[i].length + 1;
  }

  const edits = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Check pipe-based table block
    const startsPipeTable =
      isPipeTableRowCandidate(line) ||
      (isSinglePipeRow(line) &&
        ((i + 1 < lines.length && isSeparatorLine(lines[i + 1])) ||
          (i + 1 < lines.length && lines[i + 1].trim() === "" && i + 2 < lines.length && isSeparatorLine(lines[i + 2])) ||
          (i + 1 < lines.length && isSinglePipeRow(lines[i + 1]) && i + 2 < lines.length && isSinglePipeRow(lines[i + 2]))));

    if (startsPipeTable) {
      const startLine = i;
      let endLine = i;
      const nonEmptyRows = [lines[i]];
      let j = i + 1;

      while (j < lines.length) {
        const curr = lines[j];
        if (isPipeTableRowCandidate(curr) || isSeparatorLine(curr) || isSinglePipeRow(curr)) {
          nonEmptyRows.push(curr);
          endLine = j;
          j += 1;
          continue;
        }
        // Allow a single blank line splitting consecutive pipe table rows (common ChatGPT/Web paste bug!)
        if (
          curr.trim() === "" &&
          j + 1 < lines.length &&
          (isPipeTableRowCandidate(lines[j + 1]) || isSeparatorLine(lines[j + 1]) || isSinglePipeRow(lines[j + 1]))
        ) {
          // Verify next row has compatible column structure (at least 1 pipe)
          j += 1;
          continue;
        }
        break;
      }

      if (nonEmptyRows.length >= 2) {
        const hasSep = nonEmptyRows.some((r) => isSeparatorLine(r));
        const allMultiPipe = nonEmptyRows.every((r) => countTablePipes(r) >= 2 || r.trim().startsWith("|"));
        if (hasSep || allMultiPipe) {
          const blockStart = lineOffsets[startLine];
          const blockEnd = lineOffsets[endLine] + lines[endLine].length;
          const before = text.slice(blockStart, blockEnd);
          const repaired = buildNormalizedTable(nonEmptyRows);
          if (repaired && repaired !== before) {
            edits.push({
              ruleId: "repair-tables",
              subtype: "markdown-table",
              start: blockStart,
              end: blockEnd,
              before,
              after: repaired,
              isCandidate: false,
              detail: `${nonEmptyRows.length} rows`,
            });
          }
          i = endLine + 1;
          continue;
        }
      }
    }

    // Check pasted TSV table (2+ consecutive lines with matching >= 2 tab-separated columns)
    if (isTsvRowCandidate(line) && !hasSentinel(line)) {
      const firstCols = line.trim().split(/\t+/).length;
      if (firstCols >= 2) {
        let endLine = i;
        const rows = [line.trim().split(/\t+/).map((c) => c.trim())];
        let j = i + 1;
        while (j < lines.length && isTsvRowCandidate(lines[j]) && !hasSentinel(lines[j])) {
          const cols = lines[j].trim().split(/\t+/).map((c) => c.trim());
          if (Math.abs(cols.length - firstCols) <= 1) {
            rows.push(cols);
            endLine = j;
            j += 1;
          } else {
            break;
          }
        }
        if (rows.length >= 2) {
          const maxCols = Math.max(...rows.map((r) => r.length));
          const sep = `| ${Array(maxCols).fill("---").join(" | ")} |`;
          const mdLines = rows.map((r) => {
            const padded = [...r];
            while (padded.length < maxCols) padded.push("");
            return `| ${padded.join(" | ")} |`;
          });
          mdLines.splice(1, 0, sep);

          const blockStart = lineOffsets[i];
          const blockEnd = lineOffsets[endLine] + lines[endLine].length;
          const before = text.slice(blockStart, blockEnd);
          const after = mdLines.join("\n");
          if (after !== before) {
            edits.push({
              ruleId: "repair-tables",
              subtype: "tsv-table",
              start: blockStart,
              end: blockEnd,
              before,
              after,
              isCandidate: true,
              detail: `TSV → ${rows.length}×${maxCols}`,
            });
          }
          i = endLine + 1;
          continue;
        }
      }
    }

    i += 1;
  }

  return edits;
}
