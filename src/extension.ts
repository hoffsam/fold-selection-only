import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
  const cmd = vscode.commands.registerCommand('foldSelectionOnly.run', async () => {
    const editor = vscode.window.activeTextEditor;
    if (!editor) return;

    const doc = editor.document;
    const sel = editor.selection;
    const selStart = Math.min(sel.start.line, sel.end.line);
    const selEnd = Math.max(sel.start.line, sel.end.line);

    // Ask VS Code for all foldable ranges in this document
    const ranges: { start: number; end: number; kind?: string }[] =
      await vscode.commands.executeCommand('vscode.executeFoldingRangeProvider', doc.uri) || [];

    // Keep only ranges fully inside the selection
    const inside = ranges.filter(r => r.start >= selStart && r.end <= selEnd);

    if (inside.length === 0) return;

    // Dedupe by start line (one fold command per start line is enough)
    const startLines = Array.from(new Set(inside.map(r => r.start))).sort((a, b) => a - b);

    // Fold recursively at each start line
    for (const line of startLines) {
      const pos = new vscode.Position(line, 0);
      editor.selection = new vscode.Selection(pos, pos);
      // Recursively fold from this line (handles nested regions)
      await vscode.commands.executeCommand('editor.foldRecursively');
    }

    // Restore original selection
    editor.selection = sel;
  });

  context.subscriptions.push(cmd);
}

export function deactivate() {}
