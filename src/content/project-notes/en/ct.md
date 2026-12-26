## One command to start or resume a solution

`ct 71A` creates a problem directory and opens the solution in VS Code. If the CLI checked for a file before creating it, another process could create it between those steps.

The [file creation function](https://github.com/GIRIBUIN/ct/blob/main/internal/command/create.go#L20-L48) asks the filesystem to check and create in one operation.

```go
file, err := os.OpenFile(
    target,
    os.O_WRONLY|os.O_CREATE|os.O_EXCL,
    0644,
)
```

If the path exists, ct verifies that it is a regular file and skips the write. An [editor failure test](https://github.com/GIRIBUIN/ct/blob/main/internal/command/command_test.go#L149) checks that the new solution survives a failed launch. Exclusive creation prevents competing writes, though a crash during the initial write can leave a partial file.

## Protecting edits to an existing configuration

Configuration changes require replacing an existing file. [After acquiring a lock](https://github.com/GIRIBUIN/ct/blob/main/internal/registry/storage.go#L103-L187), ct compares the file with the bytes read at startup. It rejects a stale update. Otherwise, it writes a temporary file and renames it into place.

A [registry test](https://github.com/GIRIBUIN/ct/blob/main/internal/registry/registry_test.go#L107-L140) adds Kotlin, then tries to save an older copy. It checks that the write fails and the file remains byte-for-byte identical.

I installed and used ct on Windows during development. An AI tool later ran additional experiments with simultaneous file creation and conflicting configuration updates.

## Why Windows rejected the first language name

A PowerShell test prepended a UTF-8 byte order mark to standard input, so the first language name no longer matched the registry. I [changed the input writer](https://github.com/GIRIBUIN/ct/commit/ca5135bfcf99c446974c0de965a56d69c537bed1) to omit the BOM and added a regression check on the bytes the process received.

GitHub Actions checks Windows input handling. I released v0.3.1 with checksums and three binaries for Windows x64, Linux x64 and Linux ARM64.
