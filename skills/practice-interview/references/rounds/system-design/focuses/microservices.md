# System Design · Microservices

Select one row. Read its public note before preparing the exercise. Treat these probes as optional directions. Hold later measurements until the candidate makes a prediction. Adapt only what the source and their design support. For short sessions trace one boundary. For longer sessions test a recovery decision and its stop condition. If stalled, return to one user-visible action.

| Key | Topic | Tier 1 | Tier 2 | Tier 3 | Private check |
| --- | --- | --- | --- | --- | --- |
| M01 | Booking | State transition owner | Late authorization | Migration with two dispatchers | A timeout cannot prove absence of a charge. |
| M02 | Scheduled work | Run identity | Lost reply after dispatch | Capacity loss during retries | Distinguish accepted work from completion. Compute drain using surplus throughput. |
| M03 | Ordered delivery | Duplicate sequence | Malformed event | Repair while live traffic continues | Separate transport progress from applied business effects. |
| M04 | Quotas | Last unit race | Retry across time windows | Partitioned admission rights | Bound claims per owner and account for unusable rights. |
