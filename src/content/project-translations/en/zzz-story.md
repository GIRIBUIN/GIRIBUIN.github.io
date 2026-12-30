## What could we learn before bedtime?

Most sleep apps I had seen told me in the morning how I had slept. I wondered how changes in bedroom temperature or humidity before bed might affect that night’s sleep. I proposed a service that let people check their room conditions before bed and see their wearable records the next morning.

My teammates’ analysis code uses rules to estimate risk from room conditions and activity before bed, then score sleep from the overnight record. A language model takes the risk estimate and sensor readings as inputs and writes bedtime advice.

## Separating multi-user support from the database migration

The course required us to build a working local system and then move it to AWS. I split collection, storage, processing and web services into modules within one project, taking both our four-person division of work and the migration into account. I used AI to refine the design and generate most of the code for my part of the project.

At first, SQLite held one person’s data. Supporting more people meant identifying which device and Google Health account belonged to each user. We [linked devices to users](https://github.com/GIRIBUIN/zzz/commit/8220eba7726dc27a3053763343f51dab777c1f42) and scoped queries by user in SQLite before moving to RDS.

Our migration plan prioritized limiting schema and query changes. We had little use for PostgreSQL’s advanced JSON queries, so the plan narrowed the options to MySQL and MariaDB. We deployed MySQL.

The [database adapter](https://github.com/GIRIBUIN/zzz/commit/d8b2076ad485fe2fb9935ded582862acdc037e45) kept the existing `get`, `all` and `run` calls intact. For example, it exposed MySQL’s `insertId` as the `lastID` the service already read. SQL syntax still mattered. We had to [add aliases to two subqueries](https://github.com/GIRIBUIN/zzz/commit/f8f834978c7bbdd89ad32d39094b57ad611609d2) for MySQL.

## Why we moved the results endpoint first

Each incoming sensor message triggered a database write, a natural fit for Lambda. For the web APIs, we started with the read-only results endpoint. We could check the full path from API Gateway through Lambda to RDS and back to the dashboard without changing stored records.

```mermaid
flowchart TB
  accTitle: ZZZ AWS system architecture
  accDescr: Raspberry Pi sensors send data through IoT Core and a sensor-ingestion Lambda to RDS. A separate Google Health collector writes to the same database. API Gateway and Lambda APIs provide data to the EC2 Express dashboard.
  subgraph sensor["Environment data"]
    R["Raspberry Pi · DHT11 / MQ-5"] -->|MQTT| I["AWS IoT Core"]
    I --> L["Lambda · sensor ingestion"]
  end
  subgraph health["Wearable data"]
    H["Google Health API"] --> C["OAuth · data collection"]
  end
  L --> D[("Amazon RDS · MySQL")]
  C --> D
  D -->|Query results| A["API Gateway · Lambda APIs"]
  A -->|API responses| W["EC2 · Express dashboard"]
```

Express served the dashboard on EC2 and kept its sign-in and results handlers as a fallback if it could not reach API Gateway. That meant any change to the query rules had to reach both Express and Lambda.

## Why a late upload displaced a newer score

Suppose the May 1 record arrives after May 2. The original query picked the larger ID, putting May 1 first. The dashboard needed the most recent night of sleep.

[Both Express and Lambda on the AWS branch](https://github.com/GIRIBUIN/zzz/commit/23f5dbf0ddf21adf3e9155e6d194ee5e65f87eb4) now use the following order for each user’s scores and analyses. Creation time and ID break ties within a night.

```sql
ORDER BY sleep_date DESC, created_at DESC, id DESC
LIMIT 1
```

In December 2026, an AI tool compared the AWS branch before and after the fix using synthetic records inserted in reverse order in a local in-memory database. Both queries returned May 1 before the change and May 2 afterward. Each table still supplies its own latest row, so the dates can differ if one calculation lags behind.

The class demo covered the path from a physical sensor to a remotely accessed dashboard. We did not evaluate long-term reliability or health outcomes.

## Criteria to carry forward

The next time a requirement says “latest,” I’ll start with a late upload and an analysis that hasn’t finished. Should today’s score appear alongside yesterday’s analysis? The answer determines how the query should work.

I wish I’d tried designing a model myself. My original question about bedroom conditions and sleep remains open. We calculated a risk score but never checked how closely it matched the sleep records. I’d compare each person’s bedtime estimate with their record the next morning to see when the two diverge.
