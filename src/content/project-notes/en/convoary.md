## Organizing chats without changing the originals

The extension reads titles and links from the visible ChatGPT sidebar and open tabs. Renaming a chat or moving it to a folder affects only the extension. Imports depend on the page layout and can miss conversations outside the visible list.

## When two devices edit the same workspace

With Dropbox enabled, the extension encrypts workspace metadata and themes on the device. Chat bodies and the decryption key stay out of the upload. A second device needs the same key, which Dropbox cannot recover.

An unexpected remote revision stops the overwrite. If both copies changed, the user chooses which to keep. Before applying remote data, the extension validates its structure and backs up the local copy.

[Mock Dropbox tests](https://github.com/GIRIBUIN/convoary/blob/main/tests/dropbox.test.ts) cover an existing file on first upload and a revision change during download. Live cross-device sync needs a separate check. The extension requests Full Dropbox access and limits itself to the sync file in application code.
