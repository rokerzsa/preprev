# Kafka and event-driven architecture coverage and prompt review

[Ranked questions](<SDE II Kafka and event-driven architecture - Ranked Questions.md>) · [Progress](<SDE II Interview Revision - Progress.md>)

## Selection decisions

Trace one fact through partition assignment, replication, delivery and recovery. Distinguish broker acknowledgements from durable external effects. Keep general service ownership in Microservices and focus here on the log, group progress, replay and failure windows.

## Verification strategy

Use deterministic offset traces and transactional fixtures for business effects. Check protocol claims against [Kafka design](https://kafka.apache.org/41/design/design/) and client configuration. Identify any examples that require a broker to establish runtime behavior.

| ID | Rank | Topic | Required demonstration |
| --- | ---: | --- | --- |
| [KAFKA-001](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-001>) | 1 | Events and architecture | Connect broker, topic, partition, offset, retention and group progress. |
| [KAFKA-023](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-023>) | 2 | Consumer groups and offsets | Distinguish position from recovery and prevent duplicate business effects. |
| [KAFKA-009](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-009>) | 3 | Partitions and ordering | Choose a stable key and distinguish log order from completion order. |
| [KAFKA-024](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-024>) | 4 | Consumer groups and offsets | Calculate ordinary partition assignment and recovery across groups. |
| [KAFKA-033](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-033>) | 5 | Delivery and recovery | Define the effect boundary and identify both crash windows. |
| [KAFKA-015](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-015>) | 6 | Producer and replication | Trace leader acknowledgement, ISR membership and write availability. |
| [KAFKA-042](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-042>) | 7 | Operations and integration | Separate skew, capacity, dependency latency and rebalance issues. |
| [KAFKA-034](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-034>) | 8 | Delivery and recovery | Trace outbox capture, relay retries and consumer deduplication. |
| [KAFKA-002](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-002>) | 9 | Events and architecture | Compare replay, independent consumers, immediate decisions and operating cost. |
| [KAFKA-025](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-025>) | 10 | Consumer groups and offsets | Explain membership, polling, heartbeats and revocation. |
| [KAFKA-016](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-016>) | 11 | Producer and replication | Separate protocol retries from application resubmission. |
| [KAFKA-035](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-035>) | 12 | Delivery and recovery | Preserve required ordering and diagnostic evidence. |
| [KAFKA-026](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-026>) | 13 | Consumer groups and offsets | Track contiguous per-partition completion and safe progress. |
| [KAFKA-003](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-003>) | 14 | Events and architecture | Name the owner, audience, rejection and correlation. |
| [KAFKA-010](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-010>) | 15 | Partitions and ordering | Explain key remapping, existing records and migration barriers. |
| [KAFKA-027](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-027>) | 16 | Consumer groups and offsets | Explain missing commits, retention and reset choices. |
| [KAFKA-017](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-017>) | 17 | Producer and replication | Distinguish clean failover from stale replica promotion. |
| [KAFKA-036](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-036>) | 18 | Delivery and recovery | Walk through commit, abort and isolation in a Kafka-only pipeline. |
| [KAFKA-043](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-043>) | 19 | Operations and integration | Map listener completion, acknowledgement and retries to durable business effects. |
| [KAFKA-037](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-037>) | 20 | Delivery and recovery | Verify available history, isolate the rebuild and suppress external effects. |
| [KAFKA-011](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-011>) | 21 | Partitions and ordering | Compute two lower bounds and include skew and overhead. |
| [KAFKA-018](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-018>) | 22 | Producer and replication | Explain per-partition batches and measure the trade-off. |
| [KAFKA-028](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-028>) | 23 | Consumer groups and offsets | Compare processing order, failed commits and stale retries. |
| [KAFKA-004](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-004>) | 24 | Events and architecture | Balance temporal accuracy, payload ownership and data minimization. |
| [KAFKA-038](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-038>) | 25 | Delivery and recovery | Plan reader and writer compatibility with historical fixtures. |
| [KAFKA-044](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-044>) | 26 | Operations and integration | Calculate net drain and distinguish offset distance from time lag. |
| [KAFKA-012](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-012>) | 27 | Partitions and ordering | Choose the smallest required ordering domain and evaluate sharding. |
| [KAFKA-029](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-029>) | 28 | Consumer groups and offsets | Separate seek, durable offset reset, timestamps and retention. |
| [KAFKA-019](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-019>) | 29 | Producer and replication | Trace replica progress and open transaction visibility. |
| [KAFKA-005](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-005>) | 30 | Events and architecture | Assign ownership for timeouts, correlation and compensation. |
| [KAFKA-039](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-039>) | 31 | Delivery and recovery | Distinguish change history from reconstructible keyed state. |
| [KAFKA-045](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-045>) | 32 | Operations and integration | Trace exception classification, bounded retries and recovery publication. |
| [KAFKA-013](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-013>) | 33 | Partitions and ordering | Distinguish broker append order from causal order and enforce versions. |
| [KAFKA-030](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-030>) | 34 | Consumer groups and offsets | Keep consumer operations on an owner thread and bound in-flight work. |
| [KAFKA-020](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-020>) | 35 | Producer and replication | Separate local buffering, delivery deadlines and durable retry. |
| [KAFKA-046](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-046>) | 36 | Operations and integration | Link broker, producer and group indicators to business freshness. |
| [KAFKA-006](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-006>) | 37 | Events and architecture | Distinguish integration events, authoritative history and projections. |
| [KAFKA-040](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-040>) | 38 | Delivery and recovery | Separate record identity, event identity and business intent. |
| [KAFKA-031](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-031>) | 39 | Consumer groups and offsets | Handle ownership changes, commit boundaries and late completions. |
| [KAFKA-021](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-021>) | 40 | Producer and replication | Explain logical producer identity, recovery and fencing. |
| [KAFKA-047](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-047>) | 41 | Operations and integration | State units, overhead, skew, compression and headroom. |
| [KAFKA-014](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-014>) | 42 | Partitions and ordering | Match key encoding and routing, and handle late join inputs. |
| [KAFKA-007](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-007>) | 43 | Events and architecture | Compare access, retention, ordering and operational ownership. |
| [KAFKA-041](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-041>) | 44 | Delivery and recovery | Control replay scope, duplicates, ordering and recovery rate. |
| [KAFKA-048](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-048>) | 45 | Operations and integration | Separate metadata decisions from partition data availability. |
| [KAFKA-032](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-032>) | 46 | Consumer groups and offsets | Compare assignment responsibility, heartbeat controls and incremental changes. |
| [KAFKA-022](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-022>) | 47 | Producer and replication | Relate rack awareness, ISR, minimum replicas and failure drills. |
| [KAFKA-049](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-049>) | 48 | Operations and integration | Design deterministic failure points and verify committed positions and effects. |
| [KAFKA-008](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-008>) | 49 | Events and architecture | Follow one record through publication, deserialization, dispatch and effect. |
| [KAFKA-050](<SDE II Kafka and event-driven architecture - Ranked Questions.md#kafka-050>) | 50 | Operations and integration | Combine ownership, delivery, recovery, replay and measurable outcomes. |
