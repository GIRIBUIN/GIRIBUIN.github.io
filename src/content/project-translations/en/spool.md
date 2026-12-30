## What happens when the destination stops and the disk fills up?

Can a buffer delete its oldest undelivered event if the producer already received a success response? In Spool’s design, acknowledged events stay on disk. If the buffer can’t reserve space, it refuses new input and the producer must retry.

I limited the scope to one Linux host and one HTTP destination. The [current implementation](https://github.com/GIRIBUIN/spool/blob/main/cmd/spool/main.go) is a Go CLI scaffold. The storage and recovery rules below are design decisions.

## When to acknowledge an event and when to delete a file

One storage coordinator would serialize changes to the log and progress records. A separate sender would wait for network responses. This makes write ordering easier to follow, though the coordinator could limit throughput.

```mermaid
flowchart TB
  accTitle: Planned Spool acceptance, storage, and forwarding path
  accDescr: Admission and byte reservation precede one storage coordinator. It owns the log and manifest, and supplies bounded batches to a sender that reports delivery completion.
  P["Producer"] --> A["Admission + byte reservation"]
  A --> C["Storage coordinator"]
  C --> L["Segment log + manifest"]
  C --> B["Bounded batch buffer"]
  B --> S["Single sender"]
  S --> T["HTTP destination"]
  S -->|Completion| C
```

1. Reserve space, append the event and sync the log to disk.
2. Write the durable input position to a temporary file and sync it. Acknowledge the producer only after replacing the file and syncing the directory.
3. After a successful destination response, persist a separate delivery position. Delete only sealed log files covered in full by that position.

## What if delivery succeeds just before a crash?

The destination may have processed a batch before the sender records completion. Skipping an unconfirmed batch could lose events, so the design retries it. A destination sensitive to duplicate effects would need a way to recognize repeated events.

## Criteria set before implementation

I’d first kill the process around each sync step and compare the recovered events with receipts kept independently by the producer. Then I’d stop the destination, fill the buffer and reconnect it. A separate destination ledger would let me count missing and duplicate deliveries independently. Recovery and throughput under these conditions remain unmeasured.
