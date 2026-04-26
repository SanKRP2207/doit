    import * as vscode from 'vscode';
    import { sendToAgent } from '../api/agent';
    import * as fs from 'fs';
    import * as path from 'path';

    export function openChatCommand(context: vscode.ExtensionContext) {
 
    return vscode.commands.registerCommand('doit', () => {

        const panel = vscode.window.createWebviewPanel(
        'doit',
        'DoIt Chat',
        vscode.ViewColumn.Beside,
        {
            enableScripts: true
        }
        );

        // ✅ THIS IS WHERE YOU ADD IT
        panel.webview.html = getHtml(panel.webview, context);

        panel.webview.onDidReceiveMessage(async (msg) => {
        if (msg.type === 'ask') {

            const res = await sendToAgent(msg.value);

            panel.webview.postMessage({
            type: 'response',
            value: res
            });
        }
        });

    });
    }


    function getHtml(webview: vscode.Webview, context: vscode.ExtensionContext) {

    const basePath = vscode.Uri.file(
        path.join(context.extensionPath, 'src', 'webview')
    );

    const htmlPath = path.join(basePath.fsPath, 'index.html');
    let html = fs.readFileSync(htmlPath, 'utf8');

    const styleUri = webview.asWebviewUri(
        vscode.Uri.joinPath(basePath, 'style.css')
    );

    const scriptUri = webview.asWebviewUri(
        vscode.Uri.joinPath(basePath, 'main.js')
    );

    html = html.replace('style.css', styleUri.toString());
    html = html.replace('main.js', scriptUri.toString());

    return html;
    }