import * as vscode from 'vscode';
import { sendToAgent } from '../api/agent';

let timeout: NodeJS.Timeout;

export class InlineCompletionProvider implements vscode.InlineCompletionItemProvider {

    provideInlineCompletionItems(
        document: vscode.TextDocument,
        position: vscode.Position,
        context: vscode.InlineCompletionContext,
        token: vscode.CancellationToken
    ): vscode.ProviderResult<vscode.InlineCompletionItem[]> {

        return new Promise((resolve) => {
            clearTimeout(timeout);

            timeout = setTimeout(async () => {
                try {
                    const line = document.lineAt(position).text;

                    if (line.trim().length < 5) {
                        return resolve([]);
                    }

                    const response = await sendToAgent(
                        `Continue this code:\n${line}`
                    );

                    resolve([
                        new vscode.InlineCompletionItem(
                            response,
                            new vscode.Range(position, position)
                        )
                    ]);
                } catch (err) {
                    console.error(err);
                    resolve([]);
                }
            }, 500);
        });
    }
}