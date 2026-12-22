# 14 Kafka and event-driven architecture · review of bafbd61

The first ten questions lead from the log model to offset recovery, ordering, replication, lag and outbox trade-offs. Rank 13 handles missing integer offsets in its follow-up. The transaction and external-effect cases distinguish broker atomicity from delivery to a provider. The partition and storage exercises make their assumptions explicit.

## Findings

No actionable issue identified in the reviewed scope.

## Verification and limits

Surveyed 50 prompts and answer excerpts. Examined selected cases on replication, commit frontiers, transactions, Spring listeners, partition counts, isolation, dead letters, group protocol and replay. Eight Python checks and one embedded Maven ReplayTest passed. Verified kafka-clients and kafka-server 4.1.2 in the test classpath. The controlled restart leaves the database effect simulation and multi-broker failover as separate concerns.
