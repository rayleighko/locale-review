# Locale Review by Oddhatch

[Open the free tool](https://rayleighko.github.io/locale-review/) · [Share feedback](https://github.com/rayleighko/locale-review/issues/new)

A shipping threshold changed from $50 to $80. The translation still says $50. Compare two source versions and check the existing translation before shipping.

1. Try the built-in example. Paste examples/ko.patch.json into Review patch, approve each line and save the reviewed JSON.
2. For your project, choose Start over. Load your old source, new source and previous translation. Check the target language.
3. Edit inline or export a brief for a translation tool you trust. Check for sensitive content before sharing it. Imported changes require review. Check numbers and meaning yourself.

### Prepare a release review from Git

Optional. Use [the Node helper](prepare-review.mjs) with index.html from the same revision. The three standard pickers also work without Node or Git.

From your own Git repository root, substitute the helper path, the last translated commit or tag, the current source and translation paths, and the target language.

    node /path/to/prepare-review.mjs v1.0 locales/en.json locales/fr.json fr

Use forward slashes in repository paths. If the source moved, append its old path as a fifth argument. The helper reads the old source without switching branches and copies the current files including uncommitted edits saved to disk. Open **Review files from Git in one selection**, click **Load Git set** and select all three JSON copies from the printed folder. Check the preview before exporting. Delete the temporary folder when finished. For sensitive files use the regular pickers if your storage policy restricts temporary copies.

Try the included files from this repository root using:

    node prepare-review.mjs HEAD examples/en.current.json examples/ko.previous.json ko examples/en.previous.json

### Protect work in progress

When a patch changes a draft, compare both versions and check only the lines you want to replace. Unchecked drafts stay intact. Changing the patch resets these choices. Approved keys are outside the import queue.

### Hand off a partial review

After approving your first edit, use **Download edits** to save a nested JSON patch while the rest of the queue stays open. It includes only approved values that differ from the original translation, across all filters. Editing an approved line removes it from the patch until you approve it again. Merge the keys by path. Never overwrite a full locale with an edits-only file. For the entire translation, clear the review queue first.

Files are processed in the browser. No AI requests or autosave. You can also download index.html and open locally. English and Korean UI.

Use UTF-8 JSON with string leaves, up to 3 MB per file and 20,000 keys. Checks double-brace placeholders like `{{name}}` and simple single-brace tokens like `{name}`, including their delimiter style and repetition count. Literal braces may be flagged. Export includes only current source string paths. Avoid divergent plural keys or ICU syntax. Diff before deploying.

The single-language tool is free to use for personal and commercial projects. Your files and translations remain yours. A $19 one-time multi-language edition is under consideration. No payment is being collected.

## Optional usage counts

On the hosted page only, Allow enables a random browser ID for 30 days and daily visit, sample interaction, custom-file check, ready, download request and successful Save as flags. Change your choice in Usage settings. Turning this off stops future reports. Offline copies never report. No file contents, filenames or translations are sent. The collector stores a hashed ID and daily flags, clearing days older than 30 days on the next accepted report. Hosting providers may process normal network metadata. Download requests do not prove that a file was written.
