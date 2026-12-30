## Keeping a personal title when the deadline changes

Suppose a student renames “Assignment 1” to “DB assignment” and the school then changes only the deadline. Comparing the displayed title with the latest school record would make it look like the school changed the title too. KUTODO matches the assignment by `sourceKey` and [compares the previous school record with the new one](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/lib/data/services/ecampus_sync_classifier.dart#L61-L85). Only the deadline appears as a change.

Even when the student chooses to **keep the current deadline** and saves that choice, the app [updates the school record used for comparison](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/lib/data/services/ecampus_sync_apply_service.dart#L190-L232). The next import won’t ask about the same deadline again. If the school moves it a second time, the preview will show the new change.

[Tests for all four title and deadline choices](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/test/data/services/ecampus_review_v6_test.dart#L157-L183) check both the values shown to the student and the school record saved for the next comparison. Notes, tags and list membership survive all four choices.

## When the preview marked missing assignments complete

In the [May implementation](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/commit/a0429f52bf940a507a928c8c8273cff633204b7e), opening the preview marked an assignment complete if it disappeared before its deadline. The list alone couldn’t tell us whether the student had submitted it or the school had removed it. Unexpected HTML could also look like an empty list and trigger the same update.

On [October 30](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/commit/d35b1c0d4e52295e14905c3d9579e7c996a62cb2), the preview became read-only. Missing assignments stay active unless the student chooses to complete or delete them. [The next day](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/commit/55c7cc905dc546126d52c0467cb976f92fb504bd) we added a check for incomplete responses. Students can import assignments from the pages the app managed to read without flagging unseen assignments as missing.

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

Reminders and widgets update after the database commits. In a [write failure test](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/test/data/services/ecampus_review_v6_test.dart#L313-L369), a SQLite trigger aborted the second update. The first rolled back and no import history or reminder changes remained. In a [test where scheduling failed after commit](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/test/data/services/ecampus_review_v6_test.dart#L220-L235), the new deadline remained in place.

## Why each import starts with sign-in

I wondered whether our three-person team could keep running a server that handled school credentials after graduation. Operating costs, the limits of the school integration and the work we could maintain all factored into that question.

In May, we considered [checking once at launch with the user’s consent](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/commit/994e2adf6ea80025996f26523f49cd05c90d20e6). In the shipped app, students start an import by signing in through a WebView. With no public API available, the app reads the school’s HTML using that session and saves selected tasks on the device. It ends the session after the import, so students have to sign in again to check for updates.

## From Kotlin exploration to Flutter improvements

We chose Flutter with the goal of supporting Android and iOS. I explored Kotlin because I wanted to understand code that had grown more complex with AI assistance and was curious about native Android development. Difficulty testing iOS also played a part.

The [comparison of the two versions](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/docs/specifications/DB%20재설계%20비교와%20적용안.md) shows which ideas we carried over from Kotlin into Flutter. We separated school records from user edits, made previews read-only and saved selected changes together. We also had to preserve existing task IDs, priorities and trash state.

## Migrating lists and widgets

In v6, folders grouped lists and also held tasks directly. In v7, each task belongs to one list. The migration converted folders to lists with the same IDs and moved unassigned tasks to a default list, preserving completion status, trash state and links to school records.

I connected my teammates’ Today and Weekly widgets to the new list structure. Moving a task from “Operating Systems” to the inbox should clear its list label even if it still has an “Assignment” tag. [Tests for both widgets](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/test/data/services/widget_list_snapshot_test.dart#L35-L116) check the display data after a list changes name or color and after a task moves.

## Loading 1,000 tasks in five queries

This benchmark compared v5 and v6 before the v7 migration. In v5 the repository fetched the task list once, then looked up tags and source records separately for each task. This N+1 pattern added two SELECT statements per task.

The [new query path](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/lib/data/repositories/drift_task_repository.dart#L86-L104) groups task IDs in batches of 500, fetches tags and source records once per batch and joins them in memory. For 1,000 tasks, that adds four queries to the initial list lookup.

| Version | SELECTs | Median time |
| --- | ---: | ---: |
| [v5 samples](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/docs/evidence/db/task-list-2026-10-29T14-17-14-061288Z.json) | 2,001 | 96.28 ms |
| [v6 samples](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/docs/evidence/db/task-list-2026-10-29T15-37-43-034316Z.json) | 5 | 20.57 ms |

The [benchmark](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/docs/검증%20및%20측정.md) used 1,000 synthetic active personal tasks in Drift with in-memory SQLite on Windows. Each version had 3 warm-ups and 10 timed runs. Median time for `getTasks()`, including model and relationship loading, **fell 78.6%**. The schema and queries changed together, so the timing cannot isolate batching alone. Disk I/O and Android rendering were outside the measurement.


[Team responsibilities](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/docs/학기별%20개발%20성과와%20역할.md) · [Device check](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/docs/evidence/integration/latest-main-20261128.json) · [Final presentation](https://youtu.be/gma9HP5-IUY)

## Device verification

On November 28, 2026, the integration build on a Galaxy S24 preserved 8 tasks, added 2 to a course list and passed the database integrity check after sign-in and import. Full device regression testing of the later v0.1.1 APK remains open. I still need to check on-device notification timing in battery saver mode and whether the widget stays current over extended use.


## Criteria to carry forward

As I worked through the design with AI, I worried about whether I could still explain how the app worked as it grew. My main reason for documenting requirements, data structures and decisions was to understand the complete flow myself.

In future work I want to check whether a user’s choice holds on the next run. The screen can show the right deadline today and still ask the student to review the same change again tomorrow.

The same question applies to performance. The database benchmark can’t tell me how long a student waits. Next time I’d measure from the first read on the device until the tasks appear on screen.
