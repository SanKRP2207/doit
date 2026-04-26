// // 



// import * as vscode from "vscode";
// import { sendToAgent } from "../api/agent";

// export function fixCodeCommand() {
//     return vscode.commands.registerCommand("ai.fix", async () => {
//         const editor = vscode.window.activeTextEditor;
//         if (!editor) return;

//         const selected = editor.document.getText(editor.selection);

//         const result = await sendToAgent(`Fix this code:\n${selected}`);

//         // if backend returns diff
//         if (result.type === "diff") {
//             editor.edit(editBuilder => {
//                 result.changes.forEach((c: any) => {
//                     const range = new vscode.Range(
//                         c.start, 0,
//                         c.end, 0
//                     );
//                     editBuilder.replace(range, c.newText);
//                 });
//             });
//         } else {
//             // fallback
//             editor.edit(editBuilder => {
//                 editBuilder.replace(editor.selection, result);
//             });
//         }
//     });
// }