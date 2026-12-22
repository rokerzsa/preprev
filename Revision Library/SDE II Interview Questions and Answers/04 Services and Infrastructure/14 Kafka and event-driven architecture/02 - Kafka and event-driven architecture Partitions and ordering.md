# Kafka and event-driven architecture · Partitions and ordering

[Kafka and event-driven architecture interview index](<00 - Kafka and event-driven architecture Interview Index.md>)

[Rank 3 · KAFKA-009](#kafka-009) · [Rank 15 · KAFKA-010](#kafka-010) · [Rank 21 · KAFKA-011](#kafka-011) · [Rank 27 · KAFKA-012](#kafka-012) · [Rank 33 · KAFKA-013](#kafka-013) · [Rank 42 · KAFKA-014](#kafka-014)

## KAFKA-009

How would you keep one customer’s events in order? What can break that ordering after Kafka accepts the records?

*Rank 3 · Partitions and ordering · Design · Easy*

> [!success]- Interview answer
>
> I’d use a stable serialized customer ID as the record key and make sure producers use the same key-based routing and partition count. Kafka preserves append order within the chosen partition. A worker pool can still finish processing in a different order. For dependent updates, process the partition sequentially or serialize work per key while tracking safe offset progress for the entire partition.

> [!example]- Reasoning and worked example
>
> Customer C9 changes address at offset 42 and requests dispatch at 43. A worker handling 43 completes first and ships to the previous address. Keep both tasks in the same ordered lane or require the dispatch operation to observe the expected address version. Simply waiting to commit 44 cannot undo a shipment that already happened.

> [!question]- Interviewer follow-ups
>
> **Does a common key order two independent producers by business time?** The broker orders appends. Use an authoritative sequence when causal order matters.
>
> **Why might adding partitions affect routing?** The same key can map to a different partition under the new count while earlier records remain in the old one.
>
> **What if one customer dominates traffic?** Split by a narrower key only when operations across those subkeys can safely proceed independently.

> [!hint]- Quick revision
>
> Keep routing stable, distinguish append order from effect order and enforce required versions.
>
> **Search terms** · partition key, ordering, parallel processing, hot key
>
> [Reference](https://kafka.apache.org/41/design/design/)
>
> [Related question KAFKA-023](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-023>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-010

You increase a topic from six partitions to twelve. Why might events for the same key now be processed out of order?

*Rank 15 · Partitions and ordering · Diagnose · Hard*

> [!success]- Interview answer
>
> With a common hash-based partitioner the destination depends on the serialized key and current partition count. Increasing that count can change the destination for future records. Existing records stay in their original partitions. Two consumers can then process newer events before older ones for the same customer. I’d identify keys that require strict ordering and choose a coordinated cutover or an explicit sequence check.

> [!example]- Reasoning and worked example
>
> Assume a nonnegative key hash of 17 and modulo routing. With six partitions the key goes to partition 5. With twelve it goes to partition 5 again, so this key stays put. A hash of 11 moves from 5 to 11. A consumer on 11 can process a new shipment before the old address change on 5. Drain through a known boundary before enabling the new route.

> [!question]- Interviewer follow-ups
>
> **Does Kafka redistribute old records automatically?** Increasing the partition count leaves existing records in place.
>
> **What if producers refresh metadata at different times?** Old and new routing can overlap. Fence writers or coordinate a versioned topic cutover.
>
> **Can consumer versions repair every split?** They can detect missing prerequisites if the source supplies reliable sequence numbers. Buffer or reconcile before applying dependent effects.

> [!hint]- Quick revision
>
> Recompute the route, account for outstanding history and protect the cutover.
>
> **Search terms** · partition expansion, hash routing, ordering migration
>
> [Reference](https://kafka.apache.org/41/operations/basic-kafka-operations/)
>
> [Related question KAFKA-009](<02 - Kafka and event-driven architecture Partitions and ordering.md#kafka-009>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-011

How do you choose a partition count for a new topic? Work from throughput and consumer capacity.

*Rank 21 · Partitions and ordering · Design · Medium*

> [!success]- Interview answer
>
> I’d benchmark representative events using the intended replication, acknowledgements, compression and handler work. Divide the target input rate by sustainable write throughput per partition and round up. For each consumer group, estimate how many parallel processing lanes it needs to keep up. Under one sequential lane per partition, take the largest of those bounds, then test skew, growth and broker failure before choosing a count.

> [!example]- Reasoning and worked example
>
> Target 12,000 events per second. If one partition sustains 3,000 writes per second, the write bound is four. Billing processes 1,500 events per second per lane, so it needs eight. Analytics processes 4,000 per lane and needs three. Eight partitions is the starting lower bound with balanced load. At 15,000 per second, Billing would need ten.

> [!question]- Interviewer follow-ups
>
> **Why not add the group counts?** Independent groups can each read every partition. Their combined traffic still consumes broker resources.
>
> **Why not choose hundreds immediately?** More partitions increase metadata, segment and recovery work and can fragment batches.
>
> **What if one key generates 5,000 events per second?** Adding partitions cannot divide that key under the same routing rule. Improve its handler or revisit the ordering boundary.

> [!hint]- Quick revision
>
> Benchmark both sides, round up per requirement and validate the largest bound under skew.
>
> **Search terms** · partition sizing, throughput, parallelism, capacity planning
>
> [Reference](https://kafka.apache.org/41/getting-started/introduction/)
>
> [Related question KAFKA-042](<06 - Kafka and event-driven architecture Operations and integration.md#kafka-042>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-012

A single merchant dominates one partition. Can you split the hot key without breaking business guarantees?

*Rank 27 · Partitions and ordering · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d identify which updates truly need a common sequence. If each order is independent, route by merchant and order together so different orders can spread across partitions. If the merchant has one shared credit limit, independent workers still need an authoritative decision for that limit. Splitting the key alone loses the serialization that protected it. I’d benchmark handler improvements and a narrower coordination step before repartitioning.

> [!example]- Reasoning and worked example
>
> One merchant sends 4,000 updates per second and a lane handles 1,000. Four perfectly balanced lanes only match arrivals. Six lanes would leave headroom if work distributes well. Route individual orders consistently and verify the busiest lane. A single unusually active order may still dominate. Coordinate the routing change so old and new records cannot overtake each other.

> [!question]- Interviewer follow-ups
>
> **Why avoid random keys?** They can scatter updates for one order and lose the required sequence.
>
> **Can I aggregate partial results?** Yes for mergeable operations such as independent counts, with duplicate handling and explicit time boundaries.
>
> **What if strict merchant ordering is mandatory?** Keep one ordered decision lane and move independent preparation or reporting off it.

> [!hint]- Quick revision
>
> Split only along independent business decisions and measure the hottest lane.
>
> **Search terms** · hot partition, sharding, merchant key, ordering scope
>
> [Reference](https://kafka.apache.org/41/design/design/)
>
> [Related question KAFKA-010](<02 - Kafka and event-driven architecture Partitions and ordering.md#kafka-010>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-013

Two producers publish updates for the same order. Does a shared key guarantee the correct business sequence?

*Rank 33 · Partitions and ordering · Trace · Medium*

> [!success]- Interview answer
>
> A shared key under stable routing gets the records into one partition. The broker serializes appends in the order they arrive, which can differ from the order in which the business changes happened. I’d put sequencing under one authoritative owner, publish a source revision and have consumers detect missing or stale transitions. Independent producers need an agreed ordering rule when their decisions interact.

> [!example]- Reasoning and worked example
>
> Order revision 8 changes the address. Revision 9 requests dispatch. A delayed relay sends revision 8 after another producer already appended revision 9. The log reflects that arrival order. A consumer expecting revision 8 holds dispatch, retrieves the missing prerequisite and dispatches using the validated address once.

> [!question]- Interviewer follow-ups
>
> **Can producer timestamps settle the order?** Clock skew and delayed delivery make timestamps insufficient to enforce a business dependency.
>
> **Will idempotence fix this?** It handles producer retry duplicates, not causality between independently submitted operations.
>
> **Can I discard every lower revision?** Only for suitable snapshots. Earlier deltas or mandatory effects may still be needed.

> [!hint]- Quick revision
>
> Same key gives an append sequence under stable routing. Source versions establish business dependencies.
>
> **Search terms** · multiple producers, causal order, source revision
>
> [Reference](https://kafka.apache.org/41/design/design/)
>
> [Related question KAFKA-009](<02 - Kafka and event-driven architecture Partitions and ordering.md#kafka-009>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-014

Two streams must be joined by customer ID. Why does co-partitioning matter?

*Rank 42 · Partitions and ordering · Design · Hard*

> [!success]- Interview answer
>
> A partition-local join needs records for the same customer to reach the same processing task. Co-partitioning means both inputs use compatible customer key serialization, partitioning rules and partition counts so matching keys land in corresponding partitions. If one input is keyed by order ID, repartition it by customer before the join. For a stream-to-stream join I’d also define the event-time window and policy for late arrivals.

> [!example]- Reasoning and worked example
>
> Orders routes customer C7 to partition 2. Refunds uses a different key encoding and routes C7 to partition 5. A local task reading partition 2 from both inputs never sees the matching refund. Normalize the key and repartition the mismatched stream. Then test a refund arriving late but within the allowed window and grace period.

> [!question]- Interviewer follow-ups
>
> **Are equal partition counts sufficient?** No. The same logical key must route identically on both sides.
>
> **What if a customer has several orders?** Joining on customer alone can create multiple matches. Use an order key when that is the intended relationship.
>
> **Can a lookup avoid repartitioning?** A replicated reference table can support local lookups if its size and update model permit it.

> [!hint]- Quick revision
>
> Align the logical join key, serialized bytes, routing and time semantics.
>
> **Search terms** · co-partitioning, repartition, stream join, grace period
>
> [Reference](https://kafka.apache.org/41/streams/developer-guide/dsl-api/)
>
> [Related question KAFKA-009](<02 - Kafka and event-driven architecture Partitions and ordering.md#kafka-009>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)
