## Separating an analysis from a saved item

In this three-person review-summary project, I handled authentication, the database, personal libraries and web integration. Beyond connecting collection and analysis, I needed to distinguish shared result content from each user’s decision to save it.

## Removing a link from a library

Flask identifies the user from the session. The text lives in `ANALYSES`. Saving adds the two IDs to `LIBRARY`, where the key prevents duplicate saves. Deleting removes only that user’s link. The [sign-in demo](https://youtu.be/Dqj01tUyWdQ) shows how a session starts.

The design keeps the analysis once and stores user membership separately. Deletion has a clearer boundary, but every lookup and removal must enforce the user/analysis relationship. This storage structure does not establish a request-time cache for every new analysis.

```mermaid
flowchart TB
  accTitle: Review Analyzer web application architecture
  accDescr: The JavaScript UI calls Flask routes. A Facade coordinates review collection and Gemini analysis. Flask session and library features connect to MySQL.
  U["JavaScript · input / results"] <-->|HTTP| F["Flask · routes / session"]
  F --> A["Facade · collection / analysis"]
  A <-->|Review collection| C["Selenium / Demo JSON"]
  A <-->|Keyword analysis| G["Gemini"]
  F <-->|Users · analyses · library| D[("MySQL")]
```

## Checking the schema against the queries

An earlier snapshot referenced a missing `recommended_info` column. Neither the published [queries](https://github.com/GIRIBUIN/Review-Analyzer/blob/main/review_analyzer/db/db.py) nor the [table definitions](https://github.com/GIRIBUIN/Review-Analyzer/blob/main/review_analyzer/db/schema.sql) require it today. Saving and retrieving a result on a fresh database still needs a new end-to-end check.

## Repeating the demo with a fixed input

[Demo mode](https://github.com/GIRIBUIN/Review-Analyzer#readme) uses the URL as an identifier and reads anonymized reviews of a barley tea product from a fixture. Keyword extraction, summarization and storage still run, so the demo requires Gemini API access and MySQL. This makes the input to the analysis stage repeatable.


Fixed input separates external collection reliability from the internal analysis/storage path. It cannot establish reliable live collection or summary quality for every product. The local GUI demonstration also did not resolve the headless Linux deployment constraints.

## Criteria to carry forward

For future integrations, I would distinguish the path reproducible with fixed input from the path requiring the live external system. Checking connected routes and screens should be followed by fresh-schema save, retrieval and user-scoped deletion checks.
