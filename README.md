# <img src="icons/icon48.png" width="32" height="32" alt=""> DiffCheck for Chrome

Compare text, code, and JSON in Chrome’s side panel while keeping the page you’re working on in view. All five tools run locally.

**[Install from the Chrome Web Store](https://chromewebstore.google.com/detail/diffcheck-text-json-diff/odoofppnhpbjfcpacmbgjagicfkfedgi)** · [Official website — DiffCheck.org](https://diffcheck.org/en/) · [Report an issue](https://github.com/dawnaliens/diffcheck-chrome/issues)

![Preview of JSON Diff in the Chrome side panel showing changes to two API responses](docs/json-diff.png)

## Compare two API responses

Click **DiffCheck** in Chrome’s Extensions menu and open **JSON Diff**. Paste these examples into the two fields, then click **Compare**.

**Original JSON**

```json
{"user":"alice","role":"viewer","theme":"light","score":42,"notifications":true,"plan":"free"}
```

**Modified JSON**

```json
{"user":"alice","role":"admin","theme":"dark","score":58,"lastLogin":"2024-03-15","plan":"pro"}
```

You’ll see four changed fields, one addition (`lastLogin`), and one removal (`notifications`). The unchanged `user` field stays out of the results. Reordering object keys has no effect on the comparison.

## Tools

| Tab | What you can do |
| --- | --- |
| **Text Diff** | Compare two snippets by line, word, or character. Use **Swap** to reverse the comparison. |
| **JSON Diff** | Find added, removed, and changed values by path, including nested fields and array indexes. |
| **JSON** | Format JSON with two-space indentation, minify it, or check for syntax errors. |
| **Base64** | Encode UTF-8 text, decode Base64, and copy the result. |
| **Counter** | Count words, characters with and without whitespace, lines, sentences, and paragraphs as you type. |

For a larger workspace, open [DiffCheck in a full browser tab](https://diffcheck.org/en/).

## Privacy and permissions

The extension processes the text you paste in the side panel. It makes no network requests to compare or transform your input, saves no input history, and includes no analytics. Clicking the website link opens DiffCheck.org in a separate tab.

The [manifest](manifest.json) requests only `sidePanel`. The extension has no host permissions or content scripts and does not read the contents of your open tabs.

## Run from source

Use a current desktop version of Google Chrome. The extension uses plain JavaScript, HTML, and CSS. There’s no build step.

```sh
git clone https://github.com/dawnaliens/diffcheck-chrome.git
```

1. Open `chrome://extensions` and enable **Developer mode**.
2. Click **Load unpacked** and select the cloned `diffcheck-chrome` folder containing `manifest.json`.
3. Open **DiffCheck** from the Extensions menu. Pin it for one-click access from the toolbar.
4. After editing the code, click **Reload** on the extension card and reopen the panel.

The toolbar action lives in [background.js](background.js). [sidepanel.js](sidepanel.js) connects the controls to the five tools in [tools/](tools/).

## Comparison limits

- **Text Diff** skips comparisons when the two token counts multiply to more than 4,000,000. If a character comparison is too large, try **Lines** or a smaller excerpt.
- **JSON Diff** matches array elements by position. In version 1.0.0, replacing an object with `null` can prevent results from appearing. Use **Text Diff** for that case.

## Contributing

Issues and pull requests are welcome. For a comparison bug, include the selected tool, a small pair of sample inputs, and the result you expected. Replace any private data or credentials with fictional values before posting.

## License

[MIT](LICENSE) © 2026 dawnaliens
