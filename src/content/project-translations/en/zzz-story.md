## The boundary to keep when moving the system

The project connected room sensors, wearable records, scoring and a dashboard in a four-person team. The local version separated collection, storage, processing and presentation within one project. These were responsibility boundaries for integration and later relocation, not independently operated microservices.

## Keeping sign-in and the dashboard during the move to AWS

Separating ingestion, storage, scoring and presentation in the local version kept MQTT handling out of the web server. I moved storage from SQLite to MySQL on RDS and linked device readings to Google Health sleep records by user ID.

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

Room conditions and activity inform the bedtime risk estimate. In the morning, rules determine the sleep score. My teammates’ explanation module uses generative AI to describe the result.

Sign-in and presentation stayed in Express on EC2, while Lambda handled ingestion and part of the query path. This retained the web path but also left query rules in two places. The date-ordering fix below had to reach both. Selecting AWS services did not by itself ensure consistent data semantics across collection, storage and retrieval.

## Why a late upload displaced a newer score

Suppose the May 1 record arrives after May 2. The original query picked the larger ID, putting May 1 first. The dashboard needed the most recent night of sleep.

I changed [both Express and Lambda on the AWS branch](https://github.com/GIRIBUIN/zzz/commit/23f5dbf0ddf21adf3e9155e6d194ee5e65f87eb4) to use the following order for each user’s scores and analyses. Creation time and ID break ties within a night.

```sql
ORDER BY sleep_date DESC, created_at DESC, id DESC
LIMIT 1
```

In December 2026, an AI tool compared the AWS branch before and after the fix using synthetic records inserted in reverse order in a local in-memory database. Both queries returned May 1 before the change and May 2 afterward. Each table still supplies its own latest row, so the dates can differ if one calculation lags behind.

The class demo covered the path from a physical sensor to a remotely accessed dashboard. We did not evaluate long-term reliability or health outcomes.


## Criteria to carry forward

I would define domain time separately from arrival order, using late records, multiple results for one night and unfinished calculations as concrete examples.

For module boundaries, the useful question is which component produces a value and which readers must preserve its meaning. The current independently selected score and analysis can refer to different nights; how to present that mismatch remains a design question.
