## Searching without calling the university server

The goal was to reduce repeated timetable lookup. Inputs are semester class schedules, not occupancy sensors, so the app describes gaps in scheduled classes rather than guaranteed room access.

I normalized different names for the same building and room and separated room records from class schedules. Changing the search time uses the same static files in the browser. A new timetable requires rebuilding those files.

```mermaid
flowchart TB
  accTitle: KUROOM data preparation and browser lookup
  accDescr: Python collects campus timetables, normalizes buildings and rooms, and generates semester JSON. The TypeScript web app loads this static data for room lookup and weekly timetables.
  subgraph preparation["Data preparation · Python"]
    S["Campus course timetables"] --> P["Collection · room normalization"]
    P --> J["Semester JSON · rooms / schedules"]
  end
  subgraph browser["Browser · TypeScript / Vite"]
    Q["Room lookup · interval calculations"] --> U["Weekly timetable UI"]
  end
  J -->|Load static data| Q
```

Static JSON avoids a continuously operated query server and DB, at the cost of rebuilding data when timetables change. The update policy and the promise made by the UI belong to the same design decision.

## Finding the next class on Sunday night

A class includes its start time and excludes its end time. After the last class of the week, the search continues into the next week. A room with no classes today is distinct from one with no classes all week.

[Boundary tests](https://github.com/GIRIBUIN/kuroom/blob/main/tests/test_availability.py) cover weekend classes, the same weekday next week and minimum gap length. The web tests compare room status and ordering against the Python reference for identical queries.


Data preparation stayed in Python while browser queries moved to TypeScript. Maintaining two implementations adds work, so identical queries compare status and ordering. Agreement alone cannot rule out a shared mistaken assumption; boundary tests also state expected results.

## Criteria to carry forward

I would separate source facts from interface interpretation: scheduled gaps are not observed occupancy, and repeating weekly time is not a calendar date. Even a small lookup service needs explicit data provenance, freshness and time-boundary rules.
