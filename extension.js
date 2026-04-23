const vscode = require('vscode');
const { translateError } = require('./errorTranslator');

function activate(context) {

    let disposable = vscode.commands.registerCommand(
        'blame-the-data.translateError',
        function () {

            const editor = vscode.window.activeTextEditor;

            if (!editor) {
                vscode.window.showErrorMessage(
                    "No text selected!"
                );
                return;
            }

            const selection = editor.selection;
            const selectedText =
                editor.document.getText(selection);

            if (!selectedText) {
                vscode.window.showInformationMessage(
                    "Select an error message first!"
                );
                return;
            }

            const result =
                translateError(selectedText);

            vscode.window.showInformationMessage(
                result
            );
        }
    );

    context.subscriptions.push(disposable);
}

function deactivate() {}

module.exports = {
    activate,
    deactivate
};