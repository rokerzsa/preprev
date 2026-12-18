# System Design · Platform Engineering

Select one row. Read its public note before preparing the exercise. Treat these probes as optional directions. Hold later measurements until the candidate makes a prediction. Adapt only what the source and their design support. For short sessions trace one boundary. For longer sessions test a recovery decision and its stop condition. If stalled, return to one user-visible action.

| Key | Topic | Tier 1 | Tier 2 | Tier 3 | Private check |
| --- | --- | --- | --- | --- | --- |
| P01 | Autoscaling | Service rate per ready worker | Readiness delay | Partial provisioning | Recompute queue growth during startup, then drain before deadline. Round workers and machines separately. |
| P02 | Rollout | Availability floor | Repeated success event | Stale controller on rollback | Count unknown operations and identify revision authority. |
| P03 | Saturation | Distinguishing measurement | Pool ceiling versus actual demand | Shared limits across releases | Acquisition wait differs from query time. Potential demand alone does not prove saturation. |
| P04 | Failover | Balanced load | Unequal transfer | Amplification by retries | Check per-region and total headroom with consistent units. |
