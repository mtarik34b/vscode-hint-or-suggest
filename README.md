# Hint or Suggest

One key for both suggestions and parameter hints.

By default, VS Code needs two keybindings: Ctrl+Space for suggestions and Ctrl+Shift+Space for parameter hints. I didn't want to use two, so with this extension Ctrl+Space toggles the hints inside a call's parentheses and shows suggestions everywhere else.

![Ctrl+Space shows parameter hints inside a call and suggestions elsewhere](images/demo.gif)

Works with any language that has signature help in VS Code, e.g. Odin (OLS), C/C++, TypeScript, Python, Go, Rust.

## Install

Search for "Hint or Suggest" in the Extensions panel.

Then add to `keybindings.json` (change `key` to whatever you like):

```json
{
	"key": "ctrl+space",
	"command": "hintOrSuggest.trigger",
	"when": "editorTextFocus && !editorReadonly && !suggestWidgetVisible && !parameterHintsVisible"
},
{
	"key": "ctrl+space",
	"command": "closeParameterHints",
	"when": "editorTextFocus && parameterHintsVisible && !suggestWidgetVisible"
},
{
	"key": "ctrl+space",
	"command": "hideSuggestWidget",
	"when": "editorTextFocus && parameterHintsVisible && suggestWidgetVisible"
}
```

## Build (needs Node.js)

```sh
npx @vscode/vsce package
```
