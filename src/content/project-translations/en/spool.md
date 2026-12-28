## When is it safe to acknowledge a write?

A memory-only queue loses data on restart, while an unbounded disk queue can exhaust the host. The plan narrows the problem to one Linux host and one destination with externally checkable acceptance, forwarding and reclamation contracts. It also incurs the cost of building and operating another storage format.

An immediate response after a file write could acknowledge an event that disappears on restart. One coordinator would manage the log and progress records. A separate sender would keep network waits out of the write path.

One coordinator makes storage ordering easier to track but can serialize work. The intended first step is to establish recovery of acknowledged events before adding parallelism. No performance benefit has been measured.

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

1. Reserve space, append the event and sync the log.
2. Write and sync the new acceptance position in a temporary file. Replace the previous file and sync its directory before acknowledging the event.
3. After the destination confirms success, persist the delivery position. Delete only log segments fully covered by that position.

## Why a lost response can mean a duplicate

If the destination processes a batch but the sender stops before recording completion, the sender would retry the batch. Skipping it could lose events. Destinations sensitive to duplicates would need their own safeguards.

## Planned failure tests

I plan to stop the process around each sync and simulate a full disk. Comparing producer receipts with an independent destination log would expose both lost and repeated events. The [current CLI](https://github.com/GIRIBUIN/spool/blob/main/cmd/spool/main.go) has no storage, recovery or delivery implementation yet.


## Criteria set before implementation

I would define when preservation is promised and what evidence permits deletion before expanding features. Destination deduplication and rejected input carry costs that should be visible. Comparisons need equal durability contracts. What exists now is this design and validation plan, not an operational recovery result.
