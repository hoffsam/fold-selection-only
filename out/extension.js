"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deactivate = exports.activate = void 0;
const vscode = require("vscode");
function activate(context) {
    const cmd = vscode.commands.registerCommand('foldSelectionOnly.run', async () => {
        const editor = vscode.window.activeTextEditor;
        if (!editor)
            return;
        const doc = editor.document;
        const sel = editor.selection;
        const selStart = Math.min(sel.start.line, sel.end.line);
        const selEnd = Math.max(sel.start.line, sel.end.line);
        const ranges = await vscode.commands.executeCommand('vscode.executeFoldingRangeProvider', doc.uri) || [];
        const inside = ranges.filter(r => r.start >= selStart && r.end <= selEnd);
        if (inside.length === 0)
            return;
        const startLines = Array.from(new Set(inside.map(r => r.start))).sort((a, b) => a - b);
        for (const line of startLines) {
            const pos = new vscode.Position(line, 0);
            editor.selection = new vscode.Selection(pos, pos);
            await vscode.commands.executeCommand('editor.foldRecursively');
        }
        editor.selection = sel;
    });
    context.subscriptions.push(cmd);
}
exports.activate = activate;
function deactivate() { }
exports.deactivate = deactivate;
//# sourceMappingURL=extension.js.map
