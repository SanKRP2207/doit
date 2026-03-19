import * as vscode from "vscode";
import { sendToAgent } from "../api";

export function fixCodeCommand() {
    return vscode.commands.registerCommand("ai.fix", async () => {
        const editor = vscode.window.activeTextEditor;

        if (!editor) {
            vscode.window.showErrorMessage("No active editor");
            return;
        }

        const selected = editor.document.getText(editor.selection);

        if (!selected) {
            vscode.window.showErrorMessage("Select code first!");
            return;
        }

        const result = await sendToAgent(`Fix this code:\n${selected}`);

        editor.edit(editBuilder => {
            editBuilder.replace(editor.selection, result);
        });
    });
}