# High-Level Design coverage and prompt review

[Ranked questions](<SDE II High-Level Design - Ranked Questions.md>) · [Progress](<SDE II Interview Revision - Progress.md>)

## Selection decisions

The opening cases establish workload, admission and data ownership. Cover the 22 scenarios in the delivery plan and revisit the existing worked cases with migration, freshness, partial failure and regional recovery. The first and last questions change the ticketing failure boundary. Use diagrams and arithmetic for architecture decisions. Java implementations belong to the linked LLD material where appropriate.

## Verification strategy

Trace each example through a changed constraint. Recalculate estimates with explicit units, then check ranked prompts, answer structure and local links offline. Defer site rendering until all documentation is ready.

| ID | Rank | Topic | Required demonstration |
| --- | ---: | --- | --- |
| [HLD-008](<SDE II High-Level Design - Ranked Questions.md#hld-008>) | 1 | Commerce and booking | Separate admission, browsing, reservations and recovery after late payment. |
| [HLD-015](<SDE II High-Level Design - Ranked Questions.md#hld-015>) | 2 | Storage and distribution | Size reads and writes, enforce uniqueness and support revocation. |
| [HLD-001](<SDE II High-Level Design - Ranked Questions.md#hld-001>) | 3 | Requirements and capacity | Narrow scope and state measurable success and failure conditions. |
| [HLD-016](<SDE II High-Level Design - Ranked Questions.md#hld-016>) | 4 | Storage and distribution | Compare a central decision with leased quota and define outage behavior. |
| [HLD-023](<SDE II High-Level Design - Ranked Questions.md#hld-023>) | 5 | Messaging and collaboration | Trace acknowledgement, fan-out, replay and ordering scope. |
| [HLD-002](<SDE II High-Level Design - Ranked Questions.md#hld-002>) | 6 | Requirements and capacity | Translate assumptions into capacity and challenge the peak model. |
| [HLD-009](<SDE II High-Level Design - Ranked Questions.md#hld-009>) | 7 | Commerce and booking | Give the attempt, provider and ledger distinct responsibilities. |
| [HLD-029](<SDE II High-Level Design - Ranked Questions.md#hld-029>) | 8 | Media and discovery | Quantify write amplification and choose a hybrid read path. |
| [HLD-024](<SDE II High-Level Design - Ranked Questions.md#hld-024>) | 9 | Messaging and collaboration | Separate priorities, preferences, provider budgets and delivery receipts. |
| [HLD-017](<SDE II High-Level Design - Ranked Questions.md#hld-017>) | 10 | Storage and distribution | Choose placement, consistency, hot-key protection and fallback limits. |
| [HLD-010](<SDE II High-Level Design - Ranked Questions.md#hld-010>) | 11 | Commerce and booking | Show an order state machine and compensation path. |
| [HLD-003](<SDE II High-Level Design - Ranked Questions.md#hld-003>) | 12 | Requirements and capacity | Map access patterns and invariants to authoritative and derived records. |
| [HLD-030](<SDE II High-Level Design - Ranked Questions.md#hld-030>) | 13 | Media and discovery | Estimate egress and trace transcoding, CDN delivery and failures. |
| [HLD-025](<SDE II High-Level Design - Ranked Questions.md#hld-025>) | 14 | Messaging and collaboration | Separate content chunks, version commits, deltas and conflicts. |
| [HLD-018](<SDE II High-Level Design - Ranked Questions.md#hld-018>) | 15 | Storage and distribution | Explain locality, skew and incremental repartitioning. |
| [HLD-031](<SDE II High-Level Design - Ranked Questions.md#hld-031>) | 16 | Media and discovery | Trade prefix materialization against freshness and memory. |
| [HLD-044](<SDE II High-Level Design - Ranked Questions.md#hld-044>) | 17 | Reliability and evolution | Budget deadlines, retries, isolation and load shedding. |
| [HLD-036](<SDE II High-Level Design - Ranked Questions.md#hld-036>) | 18 | Platforms and processing | Size retention and isolate collection from application availability. |
| [HLD-037](<SDE II High-Level Design - Ranked Questions.md#hld-037>) | 19 | Platforms and processing | Separate time indexing, claiming, ownership and effect deduplication. |
| [HLD-011](<SDE II High-Level Design - Ranked Questions.md#hld-011>) | 20 | Commerce and booking | Combine a stale spatial index with authoritative assignment. |
| [HLD-004](<SDE II High-Level Design - Ranked Questions.md#hld-004>) | 21 | Requirements and capacity | Define acceptance, status polling, error and cancellation semantics. |
| [HLD-045](<SDE II High-Level Design - Ranked Questions.md#hld-045>) | 22 | Reliability and evolution | Choose a write policy, quantify latency and specify partition behavior. |
| [HLD-038](<SDE II High-Level Design - Ranked Questions.md#hld-038>) | 23 | Platforms and processing | Explain event time, partitioning, late data and correction. |
| [HLD-032](<SDE II High-Level Design - Ranked Questions.md#hld-032>) | 24 | Media and discovery | Trace snapshot, catch-up, validation, cutover and rollback. |
| [HLD-005](<SDE II High-Level Design - Ranked Questions.md#hld-005>) | 25 | Requirements and capacity | Explain stable sort keys, cursor scope and snapshot semantics. |
| [HLD-026](<SDE II High-Level Design - Ranked Questions.md#hld-026>) | 26 | Messaging and collaboration | Separate operations, causality, snapshots and user intent. |
| [HLD-012](<SDE II High-Level Design - Ranked Questions.md#hld-012>) | 27 | Commerce and booking | Separate order state, dispatch and replaceable location data. |
| [HLD-019](<SDE II High-Level Design - Ranked Questions.md#hld-019>) | 28 | Storage and distribution | Use versions, session requirements and bounded fallback. |
| [HLD-039](<SDE II High-Level Design - Ranked Questions.md#hld-039>) | 29 | Platforms and processing | Protect autosave, final submission, grading isolation and fairness. |
| [HLD-033](<SDE II High-Level Design - Ranked Questions.md#hld-033>) | 30 | Media and discovery | Compare mesh and selective forwarding with bandwidth estimates. |
| [HLD-046](<SDE II High-Level Design - Ranked Questions.md#hld-046>) | 31 | Reliability and evolution | Calculate backlog, recovery time and downstream capacity. |
| [HLD-040](<SDE II High-Level Design - Ranked Questions.md#hld-040>) | 32 | Platforms and processing | Manage context, request identity, streaming and admission. |
| [HLD-041](<SDE II High-Level Design - Ranked Questions.md#hld-041>) | 33 | Platforms and processing | Separate ingestion, retrieval authorization, freshness and evaluation. |
| [HLD-042](<SDE II High-Level Design - Ranked Questions.md#hld-042>) | 34 | Platforms and processing | Schedule by host, deduplicate and recover interrupted fetches. |
| [HLD-020](<SDE II High-Level Design - Ranked Questions.md#hld-020>) | 35 | Storage and distribution | Compare ranges, time-based IDs and random identifiers. |
| [HLD-047](<SDE II High-Level Design - Ranked Questions.md#hld-047>) | 36 | Reliability and evolution | Calculate fan-out tail exposure and isolate critical path latency. |
| [HLD-006](<SDE II High-Level Design - Ranked Questions.md#hld-006>) | 37 | Requirements and capacity | Specify eligible events, error budgets and correctness guardrails. |
| [HLD-027](<SDE II High-Level Design - Ranked Questions.md#hld-027>) | 38 | Messaging and collaboration | Size connection state, resume cursors and bounded replay. |
| [HLD-021](<SDE II High-Level Design - Ranked Questions.md#hld-021>) | 39 | Storage and distribution | Plan backfill, ordered change capture and writer cutover. |
| [HLD-048](<SDE II High-Level Design - Ranked Questions.md#hld-048>) | 40 | Reliability and evolution | Specify recovery point, time, fencing and failback. |
| [HLD-034](<SDE II High-Level Design - Ranked Questions.md#hld-034>) | 41 | Media and discovery | Compute origin amplification and isolate cache fragmentation. |
| [HLD-013](<SDE II High-Level Design - Ranked Questions.md#hld-013>) | 42 | Commerce and booking | Match captures and refunds, isolate discrepancies and repair safely. |
| [HLD-043](<SDE II High-Level Design - Ranked Questions.md#hld-043>) | 43 | Platforms and processing | Bound attempts, isolate destinations and provide replay semantics. |
| [HLD-007](<SDE II High-Level Design - Ranked Questions.md#hld-007>) | 44 | Requirements and capacity | Use ownership, deployment and scaling evidence to define boundaries. |
| [HLD-028](<SDE II High-Level Design - Ranked Questions.md#hld-028>) | 45 | Messaging and collaboration | Trace deletion intent, stale replay protection and restore behavior. |
| [HLD-022](<SDE II High-Level Design - Ranked Questions.md#hld-022>) | 46 | Storage and distribution | Compare repeated work, freshness, cardinality and rebuild cost. |
| [HLD-049](<SDE II High-Level Design - Ranked Questions.md#hld-049>) | 47 | Reliability and evolution | Quantify surviving capacity and correlated dependencies. |
| [HLD-035](<SDE II High-Level Design - Ranked Questions.md#hld-035>) | 48 | Media and discovery | Design baseline, candidate generation, ranking and measurable fallback. |
| [HLD-050](<SDE II High-Level Design - Ranked Questions.md#hld-050>) | 49 | Reliability and evolution | Normalize unit cost and test concrete alternatives against service objectives. |
| [HLD-014](<SDE II High-Level Design - Ranked Questions.md#hld-014>) | 50 | Commerce and booking | Coordinate failover, uncertain payments, admission and reconciliation. |
