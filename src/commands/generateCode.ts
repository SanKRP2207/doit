import * as vscode from "vscode";
import { sendToAgent } from "../api/agent";

export function generateCodeCommand() {
    return vscode.commands.registerCommand("ai.generate", async () => {
        const input = await vscode.window.showInputBox({
            prompt: "What do you want to build?"
        });

        if (!input) return;

        const result = await sendToAgent(input); 

        const editor = vscode.window.activeTextEditor;
        if (editor) {
            editor.edit(editBuilder => {
                editBuilder.insert(editor.selection.active, result);
            });
        }
    });
}