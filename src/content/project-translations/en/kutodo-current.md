## Preserving user edits during a school-data import

Our three-person capstone used Flutter with the goal of supporting Android and iOS. It combined eCampus coursework and personal tasks, and I handled imports, the database and integration with teammates’ UI. Separating comparison from persistence let the app update imported coursework while retaining the user’s notes and classification.

When thinking through the approach, I considered the burden of handling school credentials on a separate server, operating costs, maintenance after graduation, school-integration constraints and project scope. The app uses user-initiated WebView sign-in and local imports on the device. The policy requires signing in again for the next import rather than retaining a long-lived login, limiting server operations while leaving a manual step for users.

## Why opening a preview could mark tasks complete

Without a public API, the app reads HTML using a WebView login session. A malformed response could look like an empty list. The old preview could then mark missing tasks complete before the user confirmed anything.

```mermaid
flowchart TB
  accTitle: KUTODO eCampus import flow
  accDescr: A WebView session enables HTML collection and source-field comparison. Read-only review precedes transactional application of selected changes, with notification and widget updates after commit.
  L["WebView · eCampus sign-in"] -->|Cookie session| H["HTTP fetch · HTML parsing"]
  H --> C["Compare source keys / fields"]
  D[("Drift / SQLite · local tasks")] -->|Existing items| C
  C --> P["Read-only preview · review selection"]
  P -->|Transaction · selected changes| D
  D -->|After commit| W["Notification · widget updates"]
```

The importer checks for fetch errors, parsing failures and incomplete pagination before comparing source identifiers and fields. Renaming a task does not break its link to the original assignment. Imports preserve personal notes, tags and list membership, and missing tasks stay in place by default.

[Write failure tests](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/test/data/services/ecampus_review_v6_test.dart#L313-L369) use a SQLite trigger to abort the second of two task completions. Both tasks stayed active, with no import session or notification scheduled. Notifications and widget updates run only after commit.

## From Kotlin exploration to Flutter improvements

My personal interest in Kotlin came from wanting to understand code that had grown more complex with AI assistance, as well as an interest in native Android development. Difficulty testing iOS at the time also played a part.

The documented direction in the [DB comparison record](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/docs/specifications/DB%20재설계%20비교와%20적용안.md) was to retain Flutter and use the Kotlin development version as a reference for database and import rules. Source separation, read-only previews and transactional application were adopted while preserving existing IDs, priorities and trash behavior. The changes required migrations and compatibility with existing screens and widgets.

I also considered the cost of rebuilding existing features, but I do not clearly remember whether that was the decisive reason for retaining Flutter. I distinguish my interest in understanding the code and native development from the comparison and application of data rules recorded in the documents.

## Migrating lists and widgets

In v6, folders grouped lists and also held tasks directly. In v7, each task belongs to one list. I converted existing folders to lists with the same IDs and moved unassigned tasks to a default list. I preserved completion status, trash state and source links, then adapted the widgets to read the new structure. The benchmark below predates this migration.

## Loading 1,000 tasks in five queries

The repository fetched the task list once, then looked up tags and source records separately for each task. This N+1 pattern added two SELECT statements per task.

The [new query path](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/lib/data/repositories/drift_task_repository.dart#L86-L104) groups task IDs in batches of 500, fetches tags and source records once per batch and joins them in memory. For 1,000 tasks, that adds four queries to the initial list lookup.

| Version | SELECTs | Median time |
| --- | ---: | ---: |
| [v5 samples](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/docs/evidence/db/task-list-2026-10-29T14-17-14-061288Z.json) | 2,001 | 96.28 ms |
| [v6 samples](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/docs/evidence/db/task-list-2026-10-29T15-37-43-034316Z.json) | 5 | 20.57 ms |

The [benchmark](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/docs/검증%20및%20측정.md) used 1,000 synthetic active personal tasks in Drift with in-memory SQLite on Windows. Each version had 3 warm-ups and 10 timed runs. Median time for `getTasks()`, including model and relationship loading, **fell 78.6%**. The schema and queries changed together, so the timing cannot isolate batching alone. Disk I/O and Android rendering were outside the measurement.


[Team responsibilities](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/docs/학기별%20개발%20성과와%20역할.md) · [Device check](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/docs/evidence/integration/latest-main-20261128.json) · [Final presentation](https://youtu.be/gma9HP5-IUY)

## Device verification

On November 28, 2026, the integration build on a Galaxy S24 preserved 8 tasks, added 2 to a course list and passed the database integrity check after sign-in and import. Full device regression testing of the later v0.1.1 APK remains open.


## Criteria to carry forward

I developed the design through conversations with AI, but as the code became more complex I worried about whether I could explain the whole system as it grew. My main reason for documenting requirements, data structures and changes was to understand the complete flow myself. That process drew me toward fundamentals and how the technologies actually work.

Looking back, my approach to performance verification in the deployed environment was incomplete. A DB query benchmark does not show the time users wait for real device storage reads and screen presentation. I did not measure that path then; in future work I want to first check whether the measured interval matches the user’s wait.

Even when designing with AI, I want to explain the flow from input through storage to display and the state left after failure in my own words, and take responsibility for judging what has actually been verified.
