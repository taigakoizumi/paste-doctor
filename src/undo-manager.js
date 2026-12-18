import { MarkdownView } from "obsidian";

const MAX_UNDO_PER_FILE = 20;

export class PasteDoctorUndoManager {
  constructor() {
    this.stacks = new Map();
  }

  push(entry) {
    const list = this.stacks.get(entry.filePath) || [];
    list.push(entry);
    if (list.length > MAX_UNDO_PER_FILE) {
      list.shift();
    }
    this.stacks.set(entry.filePath, list);
  }

  peek(filePath) {
    const list = this.stacks.get(filePath);
    if (!list || list.length === 0) return null;
    return list[list.length - 1];
  }

  pop(filePath) {
    const list = this.stacks.get(filePath);
    if (!list || list.length === 0) return null;
    return list.pop();
  }

  count(filePath) {
    const list = this.stacks.get(filePath);
    return list ? list.length : 0;
  }

  clear() {
    this.stacks.clear();
  }
}

export function findSectionRange(text, cursorLine = 0) {
  const lines = String(text || "").split("\n");
  const safeLine = Math.max(0, Math.min(lines.length - 1, cursorLine));

  const offsets = new Array(lines.length);
  let pos = 0;
  for (let i = 0; i < lines.length; i += 1) {
    offsets[i] = pos;
    pos += lines[i].length + 1;
  }

  let headingLine = -1;
  let headingLevel = 0;
  let headingText = "";
  let inFence = false;
  let fenceChar = "";

  for (let i = 0; i <= safeLine; i += 1) {
    const fence = lines[i].match(/^\s*(`{3,}|~{3,})/);
    if (fence) {
      if (!inFence) {
        inFence = true;
        fenceChar = fence[1][0];
      } else if (fence[1][0] === fenceChar) {
        inFence = false;
      }
      continue;
    }
    if (inFence) continue;
    const h = lines[i].match(/^(#{1,6})\s+(.+?)\s*$/);
    if (h) {
      headingLine = i;
      headingLevel = h[1].length;
      headingText = h[2].trim();
    }
  }

  if (headingLine === -1) {
    return {
      startOffset: 0,
      endOffset: text.length,
      startLine: 0,
      endLine: Math.max(0, lines.length - 1),
      lineCount: lines.length,
      heading: "",
    };
  }

  let endLine = lines.length - 1;
  inFence = false;
  fenceChar = "";
  for (let i = headingLine + 1; i < lines.length; i += 1) {
    const fence = lines[i].match(/^\s*(`{3,}|~{3,})/);
    if (fence) {
      if (!inFence) {
        inFence = true;
        fenceChar = fence[1][0];
      } else if (fence[1][0] === fenceChar) {
        inFence = false;
      }
      continue;
    }
    if (inFence) continue;
    const h = lines[i].match(/^(#{1,6})\s+/);
    if (h && h[1].length <= headingLevel) {
      endLine = i - 1;
      break;
    }
  }

  while (endLine > headingLine && lines[endLine].trim() === "") {
    endLine -= 1;
  }

  return {
    startOffset: offsets[headingLine],
    endOffset: offsets[endLine] + lines[endLine].length,
    startLine: headingLine,
    endLine,
    lineCount: endLine - headingLine + 1,
    heading: headingText,
  };
}

export function getActiveEditorForFile(app, file) {
  if (!app || !app.workspace || typeof app.workspace.getActiveViewOfType !== "function") {
    return null;
  }
  const view = app.workspace.getActiveViewOfType(MarkdownView);
  if (!view || !view.file || view.file.path !== file.path || !view.editor) {
    return null;
  }
  if (typeof view.editor.getValue === "function") {
    return view.editor;
  }
  return null;
}

export async function readCurrentFileContent(app, file) {
  const editor = getActiveEditorForFile(app, file);
  if (editor) return editor.getValue();
  return app.vault.read(file);
}

export async function applyRepairToFile(app, undoManager, file, snapshotContent, nextContent, summary) {
  if (nextContent === snapshotContent) {
    return { ok: true, changed: false, content: snapshotContent };
  }

  const activeEditor = getActiveEditorForFile(app, file);
  if (
    activeEditor &&
    typeof activeEditor.replaceRange === "function" &&
    typeof activeEditor.lastLine === "function"
  ) {
    if (activeEditor.getValue() !== snapshotContent) {
      return { ok: false, reason: "conflict" };
    }
    const lastLine = activeEditor.lastLine();
    const lastLineText =
      typeof activeEditor.getLine === "function" ? activeEditor.getLine(lastLine) || "" : "";
    activeEditor.replaceRange(
      nextContent,
      { line: 0, ch: 0 },
      { line: lastLine, ch: lastLineText.length }
    );
    const actualAfter = activeEditor.getValue();
    undoManager.push({
      filePath: file.path,
      beforeContent: snapshotContent,
      afterContent: actualAfter,
      summary,
      timestamp: Date.now(),
    });
    return { ok: true, changed: true, content: actualAfter, via: "editor" };
  }

  let conflict = false;
  await app.vault.process(file, (current) => {
    if (current !== snapshotContent) {
      conflict = true;
      return current;
    }
    return nextContent;
  });

  if (conflict) {
    return { ok: false, reason: "conflict" };
  }

  undoManager.push({
    filePath: file.path,
    beforeContent: snapshotContent,
    afterContent: nextContent,
    summary,
    timestamp: Date.now(),
  });
  return { ok: true, changed: true, content: nextContent, via: "vault" };
}

export async function undoRepairInFile(app, undoManager, file) {
  const entry = undoManager.peek(file.path);
  if (!entry) {
    return { ok: false, reason: "empty" };
  }

  const activeEditor = getActiveEditorForFile(app, file);
  if (
    activeEditor &&
    typeof activeEditor.replaceRange === "function" &&
    typeof activeEditor.lastLine === "function"
  ) {
    if (activeEditor.getValue() !== entry.afterContent) {
      return { ok: false, reason: "conflict" };
    }
    const lastLine = activeEditor.lastLine();
    const lastLineText =
      typeof activeEditor.getLine === "function" ? activeEditor.getLine(lastLine) || "" : "";
    activeEditor.replaceRange(
      entry.beforeContent,
      { line: 0, ch: 0 },
      { line: lastLine, ch: lastLineText.length }
    );
    undoManager.pop(file.path);
    return { ok: true, entry, via: "editor" };
  }

  let conflict = false;
  await app.vault.process(file, (current) => {
    if (current !== entry.afterContent) {
      conflict = true;
      return current;
    }
    return entry.beforeContent;
  });

  if (conflict) {
    return { ok: false, reason: "conflict" };
  }

  undoManager.pop(file.path);
  return { ok: true, entry, via: "vault" };
}
