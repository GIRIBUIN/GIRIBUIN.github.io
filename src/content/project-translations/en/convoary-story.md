## A workspace around the source conversation

I built the extension to organize a growing set of conversations by topic. It manages titles, links and folder relationships rather than conversation bodies. Organization edits stay inside the extension instead of modifying the original service.

## Organizing chats without changing the originals

The extension reads titles and links from the visible ChatGPT sidebar and open tabs. Renaming a chat or moving it to a folder affects only the extension. Imports depend on the page layout and can miss conversations outside the visible list.

Local storage keeps organization usable without a Dropbox connection or a required sync account. It also leaves replica conflicts, backups and recovery to the extension rather than removing that responsibility.

## When two devices edit the same workspace

With Dropbox enabled, the extension encrypts workspace metadata and themes on the device. Chat bodies and the decryption key stay out of the upload. A second device needs the same key, which Dropbox cannot recover.

An unexpected remote revision stops the overwrite. If both copies changed, the user chooses which to keep. Before applying remote data, the extension validates its structure and backs up the local copy.

[Mock Dropbox tests](https://github.com/GIRIBUIN/convoary/blob/main/tests/dropbox.test.ts) cover an existing file on first upload and a revision change during download. Live cross-device sync needs a separate check. The extension requests Full Dropbox access and limits itself to the sync file in application code.


Accepting the last upload unconditionally could erase another device’s edits. Revision preconditions reject stale writes, but do not automatically merge conflicting workspaces; the user may still need to choose. Keeping the decryption key out of cloud storage also requires separate key transfer and safekeeping.

## Criteria to carry forward

Local-first storage still needs an explicit conflict policy. I would define which copy survives stale revisions, intervening edits, wrong keys and failed restores before optimizing successful uploads. Application-enforced restrictions also need to be distinguished from the permissions actually granted by the provider.
