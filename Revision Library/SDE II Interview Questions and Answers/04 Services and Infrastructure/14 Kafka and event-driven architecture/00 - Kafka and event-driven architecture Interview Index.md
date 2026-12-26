# Kafka and event-driven architecture interview index

**Worked extension** · [Revenue with Kafka Streams and Schema Registry](<../../../Design Pattern and System Design/04 System Design Basics/04.21 - Design Pattern and System Design - Revenue with Kafka Streams and Schema Registry.md>)

[Master question index](<../../00.01 - Master Question Index.md>) · [All interview routes](<../../00.00 - Start Here.md>)

Assume Apache Kafka 4.1, ordinary consumer groups using subscription-based assignment and Java 21 for client examples. State any additional assumptions about retention, isolation and offset gaps. Try the question before opening the answer. Ranks reflect study priority.

## Ranks 1 to 10

**1.** [KAFKA-001](<01 - Kafka and event-driven architecture Events and architecture.md#kafka-001>) · What makes Kafka a distributed log? Trace one order event from a producer to two independent subscribers.

**2.** [KAFKA-023](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-023>) · A group committed 42. The database credit for record 42 succeeds, but the consumer crashes before committing 43. What happens next?

**3.** [KAFKA-009](<02 - Kafka and event-driven architecture Partitions and ordering.md#kafka-009>) · How would you keep one customer’s events in order? What can break that ordering after Kafka accepts the records?

**4.** [KAFKA-024](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-024>) · A topic has six partitions and a group has eight consumers. Who works? Add a second group and then stop one active member.

**5.** [KAFKA-033](<05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-033>) · What do at-most-once, at-least-once and exactly-once mean? Would Kafka prevent a duplicate payment?

**6.** [KAFKA-015](<03 - Kafka and event-driven architecture Producer and replication.md#kafka-015>) · What do acks=0, acks=1 and acks=all guarantee? How do replication factor and minimum in-sync replicas change the answer?

**7.** [KAFKA-042](<06 - Kafka and event-driven architecture Operations and integration.md#kafka-042>) · Consumer lag keeps growing. Would you add consumers if only one partition is behind?

**8.** [KAFKA-034](<05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-034>) · How do you publish OrderConfirmed reliably when the order is stored in a relational database?

**9.** [KAFKA-002](<01 - Kafka and event-driven architecture Events and architecture.md#kafka-002>) · When would you use Kafka instead of a work queue or a synchronous API?

**10.** [KAFKA-025](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-025>) · What triggers a consumer group rebalance? How can a slow handler cause repeated reassignments?

## Ranks 11 to 25

**11.** [KAFKA-016](<03 - Kafka and event-driven architecture Producer and replication.md#kafka-016>) · A producer times out after the leader appends a record. What does producer idempotence protect and what can still duplicate?

**12.** [KAFKA-035](<05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-035>) · One malformed event blocks a partition. When should you retry, quarantine or stop processing?

**13.** [KAFKA-026](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-026>) · Offsets 41 and 43 finish while 42 is still running. What can you safely commit if the group started at 41?

**14.** [KAFKA-003](<01 - Kafka and event-driven architecture Events and architecture.md#kafka-003>) · How is an event different from a command? Model stock reservation and its outcome.

**15.** [KAFKA-010](<02 - Kafka and event-driven architecture Partitions and ordering.md#kafka-010>) · You increase a topic from six partitions to twelve. Why might events for the same key now be processed out of order?

**16.** [KAFKA-027](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-027>) · Who assigns record offsets? How do consumer position, committed offset and auto.offset.reset interact?

**17.** [KAFKA-017](<03 - Kafka and event-driven architecture Producer and replication.md#kafka-017>) · A partition leader fails just after acknowledging a write. How is a replacement chosen and when can data be lost?

**18.** [KAFKA-036](<05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-036>) · How does a Kafka transaction combine consumed offsets and output records? What can a read_committed consumer see?

**19.** [KAFKA-043](<06 - Kafka and event-driven architecture Operations and integration.md#kafka-043>) · How would you implement a Spring Kafka listener that updates a database safely across restarts?

**20.** [KAFKA-037](<05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-037>) · How would you replay six months of order events without resending customer emails?

**21.** [KAFKA-011](<02 - Kafka and event-driven architecture Partitions and ordering.md#kafka-011>) · How do you choose a partition count for a new topic? Work from throughput and consumer capacity.

**22.** [KAFKA-018](<03 - Kafka and event-driven architecture Producer and replication.md#kafka-018>) · How do batching, linger and compression affect producer latency and throughput?

**23.** [KAFKA-028](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-028>) · When would you use automatic commits, commitSync or commitAsync in a Java consumer?

**24.** [KAFKA-004](<01 - Kafka and event-driven architecture Events and architecture.md#kafka-004>) · What belongs in a domain event? Would you send an order ID or a snapshot of the order?

**25.** [KAFKA-038](<05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-038>) · A field was renamed. How can old events and new consumers coexist during a replay?

## Ranks 26 to 50

**26.** [KAFKA-044](<06 - Kafka and event-driven architecture Operations and integration.md#kafka-044>) · A partition has 90,000 records of backlog. It receives 400 per second and processes 550. When will it catch up?

**27.** [KAFKA-012](<02 - Kafka and event-driven architecture Partitions and ordering.md#kafka-012>) · A single merchant dominates one partition. Can you split the hot key without breaking business guarantees?

**28.** [KAFKA-029](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-029>) · How do you rewind one group to yesterday without changing the progress of other groups?

**29.** [KAFKA-019](<03 - Kafka and event-driven architecture Producer and replication.md#kafka-019>) · What is the difference between the log end offset, high watermark and last stable offset?

**30.** [KAFKA-005](<01 - Kafka and event-driven architecture Events and architecture.md#kafka-005>) · How would you coordinate a checkout through events without losing track of an incomplete saga?

**31.** [KAFKA-039](<05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-039>) · What is the difference between delete retention and log compaction? What does a tombstone do?

**32.** [KAFKA-045](<06 - Kafka and event-driven architecture Operations and integration.md#kafka-045>) · A Spring Kafka listener fails repeatedly. How do you configure recovery without silently skipping the record?

**33.** [KAFKA-013](<02 - Kafka and event-driven architecture Partitions and ordering.md#kafka-013>) · Two producers publish updates for the same order. Does a shared key guarantee the correct business sequence?

**34.** [KAFKA-030](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-030>) · How would you process records on worker threads while keeping the Java Kafka consumer safe?

**35.** [KAFKA-020](<03 - Kafka and event-driven architecture Producer and replication.md#kafka-020>) · The producer buffer fills during a broker slowdown. What should the application do when send blocks or fails?

**36.** [KAFKA-046](<06 - Kafka and event-driven architecture Operations and integration.md#kafka-046>) · Which metrics would you alert on before Kafka users report missing or delayed events?

**37.** [KAFKA-006](<01 - Kafka and event-driven architecture Events and architecture.md#kafka-006>) · Does using Kafka mean you have event sourcing? What is the source of truth in each design?

**38.** [KAFKA-040](<05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-040>) · An event is delivered again under a different Kafka offset. How would you choose a deduplication key and retention window?

**39.** [KAFKA-031](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-031>) · What should a consumer do with in-flight records when partitions are revoked or already lost?

**40.** [KAFKA-021](<03 - Kafka and event-driven architecture Producer and replication.md#kafka-021>) · What does a transactional ID do when two producer instances overlap during deployment?

**41.** [KAFKA-047](<06 - Kafka and event-driven architecture Operations and integration.md#kafka-047>) · How much storage is needed for 1,000 events per second at one kilobyte each, seven days of retention and three replicas?

**42.** [KAFKA-014](<02 - Kafka and event-driven architecture Partitions and ordering.md#kafka-014>) · Two streams must be joined by customer ID. Why does co-partitioning matter?

**43.** [KAFKA-007](<01 - Kafka and event-driven architecture Events and architecture.md#kafka-007>) · How would you decide between a shared topic and separate topics for different event types or tenants?

**44.** [KAFKA-041](<05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-041>) · The dead-letter topic contains yesterday’s failures. How do you safely redrive them after a fix?

**45.** [KAFKA-048](<06 - Kafka and event-driven architecture Operations and integration.md#kafka-048>) · What does the KRaft controller quorum do, and how is it different from topic replication?

**46.** [KAFKA-032](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-032>) · How does the newer consumer group protocol differ from the classic rebalance protocol?

**47.** [KAFKA-022](<03 - Kafka and event-driven architecture Producer and replication.md#kafka-022>) · How would you place replicas across availability zones and test a zone failure?

**48.** [KAFKA-049](<06 - Kafka and event-driven architecture Operations and integration.md#kafka-049>) · How would you integration-test ordering, duplicate delivery and crash recovery with a real Kafka broker?

**49.** [KAFKA-008](<01 - Kafka and event-driven architecture Events and architecture.md#kafka-008>) · A subscriber silently stops reacting to a new event type. How would you distinguish schema, routing and handler failures?

**50.** [KAFKA-050](<06 - Kafka and event-driven architecture Operations and integration.md#kafka-050>) · Design an order-event pipeline for billing, inventory and analytics. What failures would you demonstrate before launch?

## By topic

**Events and architecture** · [KAFKA-001](<01 - Kafka and event-driven architecture Events and architecture.md#kafka-001>) · [KAFKA-002](<01 - Kafka and event-driven architecture Events and architecture.md#kafka-002>) · [KAFKA-003](<01 - Kafka and event-driven architecture Events and architecture.md#kafka-003>) · [KAFKA-004](<01 - Kafka and event-driven architecture Events and architecture.md#kafka-004>) · [KAFKA-005](<01 - Kafka and event-driven architecture Events and architecture.md#kafka-005>) · [KAFKA-006](<01 - Kafka and event-driven architecture Events and architecture.md#kafka-006>) · [KAFKA-007](<01 - Kafka and event-driven architecture Events and architecture.md#kafka-007>) · [KAFKA-008](<01 - Kafka and event-driven architecture Events and architecture.md#kafka-008>)

**Consumer groups and offsets** · [KAFKA-023](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-023>) · [KAFKA-024](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-024>) · [KAFKA-025](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-025>) · [KAFKA-026](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-026>) · [KAFKA-027](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-027>) · [KAFKA-028](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-028>) · [KAFKA-029](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-029>) · [KAFKA-030](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-030>) · [KAFKA-031](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-031>) · [KAFKA-032](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-032>)

**Partitions and ordering** · [KAFKA-009](<02 - Kafka and event-driven architecture Partitions and ordering.md#kafka-009>) · [KAFKA-010](<02 - Kafka and event-driven architecture Partitions and ordering.md#kafka-010>) · [KAFKA-011](<02 - Kafka and event-driven architecture Partitions and ordering.md#kafka-011>) · [KAFKA-012](<02 - Kafka and event-driven architecture Partitions and ordering.md#kafka-012>) · [KAFKA-013](<02 - Kafka and event-driven architecture Partitions and ordering.md#kafka-013>) · [KAFKA-014](<02 - Kafka and event-driven architecture Partitions and ordering.md#kafka-014>)

**Delivery and recovery** · [KAFKA-033](<05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-033>) · [KAFKA-034](<05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-034>) · [KAFKA-035](<05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-035>) · [KAFKA-036](<05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-036>) · [KAFKA-037](<05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-037>) · [KAFKA-038](<05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-038>) · [KAFKA-039](<05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-039>) · [KAFKA-040](<05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-040>) · [KAFKA-041](<05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-041>)

**Producer and replication** · [KAFKA-015](<03 - Kafka and event-driven architecture Producer and replication.md#kafka-015>) · [KAFKA-016](<03 - Kafka and event-driven architecture Producer and replication.md#kafka-016>) · [KAFKA-017](<03 - Kafka and event-driven architecture Producer and replication.md#kafka-017>) · [KAFKA-018](<03 - Kafka and event-driven architecture Producer and replication.md#kafka-018>) · [KAFKA-019](<03 - Kafka and event-driven architecture Producer and replication.md#kafka-019>) · [KAFKA-020](<03 - Kafka and event-driven architecture Producer and replication.md#kafka-020>) · [KAFKA-021](<03 - Kafka and event-driven architecture Producer and replication.md#kafka-021>) · [KAFKA-022](<03 - Kafka and event-driven architecture Producer and replication.md#kafka-022>)

**Operations and integration** · [KAFKA-042](<06 - Kafka and event-driven architecture Operations and integration.md#kafka-042>) · [KAFKA-043](<06 - Kafka and event-driven architecture Operations and integration.md#kafka-043>) · [KAFKA-044](<06 - Kafka and event-driven architecture Operations and integration.md#kafka-044>) · [KAFKA-045](<06 - Kafka and event-driven architecture Operations and integration.md#kafka-045>) · [KAFKA-046](<06 - Kafka and event-driven architecture Operations and integration.md#kafka-046>) · [KAFKA-047](<06 - Kafka and event-driven architecture Operations and integration.md#kafka-047>) · [KAFKA-048](<06 - Kafka and event-driven architecture Operations and integration.md#kafka-048>) · [KAFKA-049](<06 - Kafka and event-driven architecture Operations and integration.md#kafka-049>) · [KAFKA-050](<06 - Kafka and event-driven architecture Operations and integration.md#kafka-050>)

## By exercise

**Trace** · [KAFKA-001](<01 - Kafka and event-driven architecture Events and architecture.md#kafka-001>) · [KAFKA-023](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-023>) · [KAFKA-024](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-024>) · [KAFKA-026](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-026>) · [KAFKA-017](<03 - Kafka and event-driven architecture Producer and replication.md#kafka-017>) · [KAFKA-036](<05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-036>) · [KAFKA-044](<06 - Kafka and event-driven architecture Operations and integration.md#kafka-044>) · [KAFKA-029](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-029>) · [KAFKA-013](<02 - Kafka and event-driven architecture Partitions and ordering.md#kafka-013>) · [KAFKA-031](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-031>) · [KAFKA-047](<06 - Kafka and event-driven architecture Operations and integration.md#kafka-047>)

**Design** · [KAFKA-009](<02 - Kafka and event-driven architecture Partitions and ordering.md#kafka-009>) · [KAFKA-034](<05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-034>) · [KAFKA-035](<05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-035>) · [KAFKA-043](<06 - Kafka and event-driven architecture Operations and integration.md#kafka-043>) · [KAFKA-037](<05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-037>) · [KAFKA-011](<02 - Kafka and event-driven architecture Partitions and ordering.md#kafka-011>) · [KAFKA-004](<01 - Kafka and event-driven architecture Events and architecture.md#kafka-004>) · [KAFKA-005](<01 - Kafka and event-driven architecture Events and architecture.md#kafka-005>) · [KAFKA-030](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-030>) · [KAFKA-046](<06 - Kafka and event-driven architecture Operations and integration.md#kafka-046>) · [KAFKA-014](<02 - Kafka and event-driven architecture Partitions and ordering.md#kafka-014>) · [KAFKA-007](<01 - Kafka and event-driven architecture Events and architecture.md#kafka-007>) · [KAFKA-022](<03 - Kafka and event-driven architecture Producer and replication.md#kafka-022>) · [KAFKA-049](<06 - Kafka and event-driven architecture Operations and integration.md#kafka-049>) · [KAFKA-050](<06 - Kafka and event-driven architecture Operations and integration.md#kafka-050>)

**Compare** · [KAFKA-033](<05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-033>) · [KAFKA-003](<01 - Kafka and event-driven architecture Events and architecture.md#kafka-003>) · [KAFKA-018](<03 - Kafka and event-driven architecture Producer and replication.md#kafka-018>) · [KAFKA-028](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-028>) · [KAFKA-039](<05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-039>) · [KAFKA-006](<01 - Kafka and event-driven architecture Events and architecture.md#kafka-006>) · [KAFKA-032](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-032>)

**Explain** · [KAFKA-015](<03 - Kafka and event-driven architecture Producer and replication.md#kafka-015>) · [KAFKA-027](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-027>) · [KAFKA-019](<03 - Kafka and event-driven architecture Producer and replication.md#kafka-019>) · [KAFKA-021](<03 - Kafka and event-driven architecture Producer and replication.md#kafka-021>) · [KAFKA-048](<06 - Kafka and event-driven architecture Operations and integration.md#kafka-048>)

**Diagnose** · [KAFKA-042](<06 - Kafka and event-driven architecture Operations and integration.md#kafka-042>) · [KAFKA-025](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-025>) · [KAFKA-016](<03 - Kafka and event-driven architecture Producer and replication.md#kafka-016>) · [KAFKA-010](<02 - Kafka and event-driven architecture Partitions and ordering.md#kafka-010>) · [KAFKA-038](<05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-038>) · [KAFKA-012](<02 - Kafka and event-driven architecture Partitions and ordering.md#kafka-012>) · [KAFKA-045](<06 - Kafka and event-driven architecture Operations and integration.md#kafka-045>) · [KAFKA-020](<03 - Kafka and event-driven architecture Producer and replication.md#kafka-020>) · [KAFKA-040](<05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-040>) · [KAFKA-041](<05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-041>) · [KAFKA-008](<01 - Kafka and event-driven architecture Events and architecture.md#kafka-008>)

**Choose** · [KAFKA-002](<01 - Kafka and event-driven architecture Events and architecture.md#kafka-002>)
