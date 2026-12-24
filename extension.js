const vscode = require("vscode");

async function trigger() {
	const editor = vscode.window.activeTextEditor;
	let help;
	if (editor) {
		try {
			help = await vscode.commands.executeCommand(
				"vscode.executeSignatureHelpProvider",
				editor.document.uri,
				editor.selection.active
			);
		} catch (error) {
			console.error(error);
		}
	}
	const inside_call = help && help.signatures.length > 0;
	await vscode.commands.executeCommand(
		inside_call ? "editor.action.triggerParameterHints" : "editor.action.triggerSuggest"
	);
}

function activate(context) {
	context.subscriptions.push(vscode.commands.registerCommand("hintOrSuggest.trigger", trigger));
}

module.exports = { activate };
