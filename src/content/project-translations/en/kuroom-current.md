## From finding gaps to showing a room’s week

I was tired of checking classroom timetables one at a time. My first experiment searched for rooms with a long enough gap after a given time.

A room with no scheduled class can still be reserved or occupied. I shifted the focus to selecting a building and room and seeing the week’s classes directly. A gap measures the time between scheduled classes.

## Preparing a semester once and querying it many ways

I used Python to normalize building names and room numbers and separate room records from class schedules. The `2026_B01012` dataset contains 404 rooms and 3,087 scheduled entries.

The browser loads static JSON and uses TypeScript to calculate schedules in Seoul time. Changing the day or time requires no further request to the university. Timetable changes after collection only appear once I regenerate and publish the data.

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

## A one-hour search should include 60 minutes and exclude 59

A class includes its start time and excludes its end. A room with exactly 60 minutes until the next class qualifies for a one-hour search. One with 59 minutes left does not. After the last class of the week, the search continues into the following week. An empty weekly schedule has no invented next class.

When I moved lookup to the browser, I ran the same queries in Python and TypeScript and compared room states and result order. Both implementations could share a mistake, so the [boundary tests](https://github.com/GIRIBUIN/kuroom/blob/main/tests/test_availability.py) also specify expected answers for class boundaries, weekends, weekly rollover and minimum durations.

## Criteria to carry forward

The biggest change was what a search result meant. A timetable can tell me when the next class starts. In future projects I’d make the scope of the source data and its last update visible alongside each result.
