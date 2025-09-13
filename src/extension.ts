import * as vscode from 'vscode';

type Action = 'fold' | 'unfold';
const lastActionBySelection = new Map<string, Action>();
const CONTEXT_KEY = 'foldSelectionOnly.injectRightClickSubmenu';

function selectionKey(editor: vscode.TextEditor) {
  const sel = editor.selection;
  const a = sel.anchor, aLine = a.line, aChar = a.character;
  const a2 = sel.active, bLine = a2.line, bChar = a2.character;
  return `${editor.document.uri.toString()}::${Math.min(aLine,bLine)}:${Math.min(aChar,bChar)}-${Math.max(aLine,bLine)}:${Math.max(aChar,bChar)}`;
}

async function foldOrUnfoldSelection(unfold: boolean) {
  const editor = vscode.window.activeTextEditor;
  if (!editor) return;

  const doc = editor.document;
  const sel = editor.selection;
  const selStart = Math.min(sel.start.line, sel.end.line);
  const selEnd = Math.max(sel.start.line, sel.end.line);

  const ranges: { start: number; end: number; kind?: string }[] =
    (await vscode.commands.executeCommand('vscode.executeFoldingRangeProvider', doc.uri)) || [];

  const inside = ranges.filter(r => r.start >= selStart && r.end <= selEnd);
  if (inside.length === 0) return;

  const startLines = Array.from(new Set(inside.map(r => r.start))).sort((a, b) => a - b);

  for (const line of startLines) {
    const pos = new vscode.Position(line, 0);
    editor.selection = new vscode.Selection(pos, pos);
    await vscode.commands.executeCommand(unfold ? 'editor.unfoldRecursively' : 'editor.foldRecursively');
  }

  editor.selection = sel; // restore
}

async function toggleFoldSelection() {
  const editor = vscode.window.activeTextEditor;
  if (!editor) return;

  const key = selectionKey(editor);
  const last = lastActionBySelection.get(key);

  // Decide next action: default to "fold" if unknown
  const next: Action = last === 'fold' ? 'unfold' : 'fold';
  await foldOrUnfoldSelection(next === 'unfold');
  lastActionBySelection.set(key, next);
}

async function updateContextForSubmenuInjection() {
  // Detect whether ooiks.rightclickcodefolding is installed
  const other = vscode.extensions.getExtension('ooiks.rightclickcodefolding');
  // Show our submenu only if theirs is not present
  await vscode.commands.executeCommand('setContext', CONTEXT_KEY, !other);
}

export async function activate(context: vscode.ExtensionContext) {
  context.subscriptions.push(
    vscode.commands.registerCommand('foldSelectionOnly.fold', async () => {
      await foldOrUnfoldSelection(false);
      const ed = vscode.window.activeTextEditor;
      if (ed) lastActionBySelection.set(selectionKey(ed), 'fold');
    }),

    vscode.commands.registerCommand('foldSelectionOnly.unfold', async () => {
      await foldOrUnfoldSelection(true);
      const ed = vscode.window.activeTextEditor;
      if (ed) lastActionBySelection.set(selectionKey(ed), 'unfold');
    }),

    vscode.commands.registerCommand('foldSelectionOnly.toggle', toggleFoldSelection)
  );

  // Set initial context
  await updateContextForSubmenuInjection();

  // Update context if extensions are added/removed/enabled/disabled
  const disp = vscode.extensions.onDidChange(() => {
    void updateContextForSubmenuInjection();
  });
  context.subscriptions.push(disp);
}

export function deactivate() {}

