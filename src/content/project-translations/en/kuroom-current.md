## Searching without calling the university server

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

## Finding the next class on Sunday night

A class includes its start time and excludes its end time. After the last class of the week, the search continues into the next week. A room with no classes today is distinct from one with no classes all week.

[Boundary tests](https://github.com/GIRIBUIN/kuroom/blob/main/tests/test_availability.py) cover weekend classes, the same weekday next week and minimum gap length. The web tests compare room status and ordering against the Python reference for identical queries.
