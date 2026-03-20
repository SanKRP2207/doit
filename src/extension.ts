// import * as vscode from 'vscode';
// import { generateCodeCommand } from './commands/generateCode';
// // import { fixCodeCommand } from './commands/fixCode';

// export function activate(context: vscode.ExtensionContext) {
//     console.log('AI Agent is now active 🚀');

//     context.subscriptions.push(generateCodeCommand());
//     // context.subscriptions.push(fixCodeCommand());
// }

// export function deactivate() {}


import { InlineCompletionProvider } from './inlineProvider';
import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
    console.log('AI Agent active 🚀');

    context.subscriptions.push(
        vscode.languages.registerInlineCompletionItemProvider(
            { pattern: "**" },
            new InlineCompletionProvider()
        )
    );
}