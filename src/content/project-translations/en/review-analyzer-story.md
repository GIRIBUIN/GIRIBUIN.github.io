## Two people save the same summary. One deletes it.

Our three-person team built a tool to summarize the pros and cons of a product by keyword. I connected my teammates’ crawler and Gemini analysis module to Flask and handled authentication and the personal library.

If two people save the same summary, each should be able to remove it independently. I kept the analysis in MySQL’s `ANALYSES` table and recorded each person’s link to it in `LIBRARY`.

After [login](https://youtu.be/Dqj01tUyWdQ), Flask gets the user ID from the session. Pairing it with the analysis ID as a composite primary key prevents duplicate saves. Deletion removes only that pair. This rule applies to library entries. Repeating a product analysis can still trigger another Gemini call.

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

## Collection failed in the deployment environment

In class we opened Chrome on Windows, collected live reviews and generated summaries. When we integrated the crawler on Ubuntu in NHN Cloud, Chrome had trouble starting and workers exited. We checked the container’s Chrome installation, headless options and instance resources. We never isolated a single cause or achieved a stable deployment.

[Demo mode](https://github.com/GIRIBUIN/Review-Analyzer#readme) replaces collection with a fixed set of de-identified barley tea reviews. The URL identifies the saved input. Keyword extraction, summarization and storage still run, so the demo needs Gemini and MySQL. It can still run into the API token limits we encountered repeatedly during testing.

## Can the library read back what the screen showed?

Earlier SQL referred to a missing `recommended_info` column. The current [queries](https://github.com/GIRIBUIN/Review-Analyzer/blob/main/review_analyzer/db/db.py) and [schema](https://github.com/GIRIBUIN/Review-Analyzer/blob/main/review_analyzer/db/schema.sql) agree on omitting it. A full save and read on a fresh database still needs verification.

## Criteria to carry forward

I’d test one live product in the deployment environment early. Separately, I’d save a fixed analysis under two accounts, delete it from one and read it from the other. That would let me check the storage rule I owned even on days when collection failed.
