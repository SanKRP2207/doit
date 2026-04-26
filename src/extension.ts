// import * as vscode from 'vscode';
// import { generateCodeCommand } from './commands/generateCode';
// // import { fixCodeCommand } from './commands/fixCode';

// export function activate(context: vscode.ExtensionContext) {
//     console.log('AI Agent is now active 🚀');

//     context.subscriptions.push(generateCodeCommand());
//     // context.subscriptions.push(fixCodeCommand());
// }

// export function deactivate() {}


// import { InlineCompletionProvider } from './providers/inlineProvider';
// import * as vscode from 'vscode';

// export function activate(context: vscode.ExtensionContext) {
//     console.log('AI Agent active 🚀');

//     context.subscriptions.push(
//         vscode.languages.registerInlineCompletionItemProvider(
//             { pattern: "**" },
//             new InlineCompletionProvider()
//         )
//     );
// }


import * as vscode from 'vscode';
import { openChatCommand } from './commands/openChat';
import { generateCodeCommand } from './commands/generateCode';
import { InlineCompletionProvider } from './providers/inlineProvider';

export function activate(context: vscode.ExtensionContext) {

    console.log("🔥 DOIT EXTENSION ACTIVATED");

    vscode.window.showInformationMessage("DOIT WORKING 🚀");


    context.subscriptions.push(openChatCommand(context));
    context.subscriptions.push(generateCodeCommand());

    context.subscriptions.push(
        vscode.languages.registerInlineCompletionItemProvider(
            { pattern: "**" },
            new InlineCompletionProvider()
        )
    );
}