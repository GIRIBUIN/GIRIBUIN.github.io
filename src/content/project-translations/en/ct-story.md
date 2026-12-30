## Starting a solution with just a problem ID

Every time I practiced for a coding test, I created a directory, prepared the starter code and opened my workspace in VS Code. I wanted to start with one command, `ct <problem ID>`. On the first run, ct saves the platform, language and workspace path I use most.

With the defaults, `ct 71A` creates and opens `main.cpp` in the Codeforces folder for problem 71A. To try the same problem in Python, I run `ct 71A -l py`. It creates `main.py` alongside my C++ file and [leaves the default language unchanged](https://github.com/GIRIBUIN/ct/blob/main/internal/command/command_test.go#L105-L147). Running `ct 71A` again takes me back to my C++ solution.

Even within C++, the starting point depends on the platform. The Codeforces template calls `solve()` from `main()`. The Programmers template provides a `solution()` function for submission. [Tests across two platforms and four languages](https://github.com/GIRIBUIN/ct/blob/main/internal/command/command_test.go#L46-L103) edit a solution, add a notes file and check that a second run preserves both files.

## Keeping the solution when the editor fails

If VS Code fails to launch after ct creates a file, the command reports an error and [leaves the file in place](https://github.com/GIRIBUIN/ct/blob/main/internal/command/command_test.go#L149-L162). I can fix the editor configuration and run the same command to open the existing file.

Checking whether a path exists before writing would give another process time to create the file between those steps. The [creation function](https://github.com/GIRIBUIN/ct/blob/main/internal/command/create.go#L20-L48) asks the filesystem to check and create in one operation.

```go
file, err := os.OpenFile(
    target,
    os.O_WRONLY|os.O_CREATE|os.O_EXCL,
    0644,
)
```

If a regular file already exists, ct skips the template write. This protects the creation step. A crash during the initial write can still leave a partial file.

## Keeping a newly registered language

As I used ct, I added support for registering platforms and languages beyond the built-in C++, Python, Java and Rust templates. For example, in a [test that registers Baekjoon and Kotlin](https://github.com/GIRIBUIN/ct/blob/main/internal/command/registry_test.go#L115-L146), `ct 1000 -p boj -l kt` opens `baekjoon/1000/Main.kt`.

Registering a language requires updating an existing file, `registry.json`. If two commands read the same file and one adds Kotlin, the other could erase that addition by saving its older copy.

[After acquiring a lock](https://github.com/GIRIBUIN/ct/blob/main/internal/registry/storage.go#L103-L187), ct compares the file with the bytes it originally read. If they match, it writes a temporary file and renames it into place. Otherwise, it rejects the write and the user has to retry with the latest settings. A [conflict test](https://github.com/GIRIBUIN/ct/blob/main/internal/registry/registry_test.go#L107-L140) checks that the file containing Kotlin remains byte-for-byte intact after a stale save attempt.

## Checking the environment before installing tools

Opening a file doesn’t tell me whether the compiler or VS Code extensions are ready. `ct doctor` checks the environment. `ct setup --dry-run` previews the work. [The setup command shows the plan and asks for approval](https://github.com/GIRIBUIN/ct/blob/main/internal/command/setup_test.go#L47-L95) before installing anything.

If the extension lookup fails, ct can’t tell which extensions are installed. It [leaves those extensions out of the plan](https://github.com/GIRIBUIN/ct/blob/main/internal/installer/installer_test.go#L55-L96). The user has to resolve the lookup failure, but ct won’t reinstall an extension that might already be present.

## Why only the first input failed on Windows

A PowerShell test prepended a UTF-8 byte order mark to standard input, so the first language name no longer matched the registry. I [changed the input writer](https://github.com/GIRIBUIN/ct/commit/ca5135bfcf99c446974c0de965a56d69c537bed1) to omit the BOM. The Windows regression test in GitHub Actions reads the received bytes and checks that the first input is exactly `kotlin`.

I installed and used ct on Windows. I addressed friction in my own workflow, but I didn’t check whether others ran into the same issues or measure time saved. Automated tests used a stand-in for the editor to check the paths passed to it and simulate launch failures. An AI tool later ran additional experiments with simultaneous file creation and conflicting registry updates.

I published Windows x64, Linux x64 and Linux ARM64 binaries with checksums in [v0.3.1](https://github.com/GIRIBUIN/ct/releases/tag/v0.3.1). They run without a Go installation or a clone of the repository.

## Criteria to carry forward

What a repeat run should do depends on the operation. Opening a solution again should preserve my work. Saving settings again should first check for intervening edits. For my next tool, I’d test the first run and a retry immediately after a failure.
