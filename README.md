# Locale Review by Oddhatch

[Open the free tool](https://rayleighko.github.io/locale-review/) · [Share feedback](https://github.com/rayleighko/locale-review/issues/new)

A shipping threshold changed from $50 to $80. The translation still says $50. Compare two source versions and check the existing translation before shipping.

1. Try the built-in example. Paste examples/ko.patch.json into Review patch, approve each line and save the reviewed JSON.
2. For your project, choose Start over. Load your old source, new source and previous translation. Check the target language.
3. Edit inline or export a brief for a translation tool you trust. Check for sensitive content before sharing it. Imported changes require review. Check numbers and meaning yourself.

### Protect work in progress

When a patch changes a draft, compare both versions and check only the lines you want to replace. Unchecked drafts stay intact. Changing the patch resets these choices. Approved keys are outside the import queue.

### Hand off a partial review

After approving your first edit, use **Download edits** to save a nested JSON patch while the rest of the queue stays open. It includes only approved values that differ from the original translation, across all filters. Editing an approved line removes it from the patch until you approve it again. Merge the keys by path. Never overwrite a full locale with an edits-only file. For the entire translation, clear the review queue first.

Files are processed in the browser. No AI requests or autosave. You can also download index.html and open locally. English and Korean UI.

Use UTF-8 JSON with string leaves, up to 3 MB per file and 20,000 keys. Checks double-brace placeholders like `{{name}}` and simple single-brace tokens like `{name}`, including their delimiter style and repetition count. Literal braces may be flagged. Export includes only current source string paths. Avoid divergent plural keys or ICU syntax. Diff before deploying.

The single-language tool is free to use for personal and commercial projects. Your files and translations remain yours. A $19 one-time multi-language edition is under consideration. No payment is being collected.

## Optional usage counts

On the hosted page only, Allow enables a random browser ID for 30 days and daily visit, sample interaction, custom-file check, ready, download request and successful Save as flags. Change your choice in Usage settings. Turning this off stops future reports. Offline copies never report. No file contents, filenames or translations are sent. The collector stores a hashed ID and daily flags, clearing days older than 30 days on the next accepted report. Hosting providers may process normal network metadata. Download requests do not prove that a file was written.
