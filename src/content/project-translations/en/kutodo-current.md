## Overview

KUTODO is a three-person Computer Science graduation project at Konkuk University, completed across the two semesters of 2026. It combines imported eCampus coursework and personal tasks in a local database, with task editing, completion and trash, folders/lists/tags, home filtering, month/week calendars, and Android today/week/month widgets.

Without a public API, the user signs in through WebView before HTML collection. This is a reviewed, selective import into local storage, not two-way synchronization that modifies school records.

## My Contribution

I handled eCampus sessions and HTML collection/parsing, DB redesign, migrations and query measurements, source comparison and selective import, and shared task flows. I connected teammates' home, calendar and widgets to the DB v7/list contracts, integrated main, and documented the work.

Uibin Lee owned the home UI and today/week widgets; Yuhwan Lee owned the app calendar and monthly widget. My widget contribution was data compatibility and integration, not sole authorship. [Semester work and roles](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/docs/학기별%20개발%20성과와%20역할.md) links the supporting history.

## eCampus Import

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

Source keys and original fields distinguish NEW / CHANGED / MISSING items. Preview does not write to the DB; selected changes are applied in one transaction. OS calls such as notification updates run after commit, separating external side effects from storage failures.

Source records are separate from user notes, lists and tags, preserving user edits during re-import. Response completeness and parsing errors are checked before reviewing missing items, so failed collection is not treated as a successful empty response that completes existing tasks.

## Data Model & Migration

The v5→v6 work separated source and user data and added batched relation loading, transactional application, foreign keys and migration records. Fixed inputs reproduced note overwrites, stale completion timestamps and unexpected-HTML handling before and after fixes.

The v6→v7 migration separated a folder's former grouping/storage responsibilities into **folder → list → task**. Every task belongs to one list; tags remain independent. Migration preserves membership, completion, trash and source links, with invalid-membership and rollback checks. These classification/migration changes are distinct from the v5→v6 performance measurement below.

## Query Performance

Per-task relation queries were replaced with batched loading in groups of 500 IDs.

| Synthetic tasks | Query median: v5 → v6 | SELECTs per query: before → after |
| --- | --- | --- |
| 100 | 16.204 → 4.3145 ms | 201 → 3 |
| 1,000 | 96.2755 → 20.5745 ms | 2,001 → 5 |

The same Windows environment and Drift in-memory SQLite setup used three warm-ups and ten measured repetitions per size. The 1,000-task median decreased by approximately 78.6%. This is not an Android app, disk-DB or current-v7 benchmark. [Conditions, raw results and limitations](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/docs/검증%20및%20측정.md) are documented.

## Validation & Results

- The November 28 integration baseline records 316 passing Flutter tests and 23 Android widget tests. After restoring toolbar actions, 61 home tests and analysis were checked separately. These overlapping suites are not added together.
- On a Galaxy S24 with the November 28 build, sign-in → review → selected import was confirmed. Eight existing tasks were preserved, two new tasks were placed in their course list, and DB `integrity_check` returned `ok`. The [sanitized verification record](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/docs/evidence/integration/latest-main-20261128.json) identifies the tested snapshot.
- Published the v0.1.1 Android APK, [final presentation video](https://youtu.be/gma9HP5-IUY) and [presentation PDF](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/docs/materials/final/KUTODO_2026_최종발표.pdf). Demo above is a separate UI walkthrough.

## Limitations

Project completion does not mean every environment is fully verified. The v0.1.1 release records APK build, signature and packaging checks; the S24 import check above used the earlier November 28 build. It does not establish full device regression coverage for the latest APK.

Device session/cookie cleanup, a WebView-dismissal `MissingPluginException`, launcher-specific widget behavior, midnight/power restrictions and actual notification delivery still need follow-up. iOS, web, cross-device sync, OCR and store distribution are outside the completed scope.
