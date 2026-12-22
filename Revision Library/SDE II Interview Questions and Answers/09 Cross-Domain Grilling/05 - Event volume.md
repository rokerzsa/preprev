# Event volume

[All connected interviews](<00 - Connected Interview Index.md>) · [Start here](<../00.00 - Start Here.md>) · [Round index](<../00.03 - Interview Round Index.md>)

An order platform completes 600 orders per second at peak. Each order emits three 1 KB events. Six partitions receive keyed events.

## Turn 1 · What throughput should the broker accept?

> [!example]- Evidence and worked response
>
> **Evidence** · State units, fan-out and exclusions.
>
> **Decision** · 600 times three gives 1,800 events per second, about 1.8 MB/s of payload in decimal units. Replication, protocol overhead and bursts need separate headroom.
>
> **Go deeper** · [HLD-002](<../05 Design/20 High-Level Design/01 - High-Level Design Requirements and capacity.md#hld-002>)

## Turn 2 · Eight consumers each handle 250 events per second. Enough?

> [!example]- Evidence and worked response
>
> **Evidence** · Count active partition assignments in one group.
>
> **Decision** · Only six can work simultaneously on those partitions. Even with even traffic the group handles about 1,500 per second, leaving 300 per second of lag growth.
>
> **Go deeper** · [KAFKA-024](<../04 Services and Infrastructure/14 Kafka and event-driven architecture/04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-024>)

## Turn 3 · One key alone sends 500 events per second. Add partitions?

> [!example]- Evidence and worked response
>
> **Evidence** · Inspect lag and traffic by key and partition.
>
> **Decision** · One ordered key still exceeds a single worker’s rate. I would optimize that handler or renegotiate the ordering unit before spreading work.
>
> **Go deeper** · [KAFKA-042](<../04 Services and Infrastructure/14 Kafka and event-driven architecture/06 - Kafka and event-driven architecture Operations and integration.md#kafka-042>)

## Turn 4 · How do you validate a repartition?

> [!example]- Evidence and worked response
>
> **Evidence** · Compare per-order sequence across old and new routing.
>
> **Decision** · A changed partition count can remap keys. I would plan a cutover boundary and test a replay with sequence checks, measuring lag and ordering together.
>
> **Go deeper** · [KAFKA-010](<../04 Services and Infrastructure/14 Kafka and event-driven architecture/02 - Kafka and event-driven architecture Partitions and ordering.md#kafka-010>)

[Return to all interviews](<00 - Connected Interview Index.md>) · Next → [Morning surge](<06 - Morning surge.md>)
