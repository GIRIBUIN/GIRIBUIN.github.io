## Organizing conversations without changing the originals

As my ChatGPT history grew, I wanted to group related conversations. I built a separate explorer window where I could select several chats, move them into folders and search by titles I gave them.

I needed the title and a link back to each conversation. The extension reads both from the visible sidebar and open tabs. Folders and renamed titles live in the browser, leaving the original chats intact. This also means an import can miss chats outside the visible list.

## What if I rename a chat on one device and move it on another?

Dropbox sync is optional. If two devices start from the same file and edit it independently, the last upload could erase the other device’s work.

I made each overwrite conditional on the Dropbox revision still matching the one last read. When both copies have changed, the user chooses which to keep. Before applying remote data, the extension validates the structure and backs up the local copy. Keeping both edits still takes manual work because there is no automatic merge.

## What a backup can recover

The extension encrypts folders, titles and themes on the device. Conversation bodies and the decryption key stay out of the upload. A second device needs the same key. Losing it makes the backup unreadable even if the file survives.

[Mock Dropbox tests](https://github.com/GIRIBUIN/convoary/blob/main/tests/dropbox.test.ts) cover an existing file on first upload and a revision change during download. Concurrent edits and recovery across two devices with a live account still need a separate check.

## Criteria to carry forward

I’d start the next sync feature with different edits on two devices and follow them all the way through recovery. I’d also narrow the permission request. The code uses a dedicated file, but users currently grant Full Dropbox access.
