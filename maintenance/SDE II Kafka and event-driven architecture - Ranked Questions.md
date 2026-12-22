# Kafka and event-driven architecture — 50 ranked SDE II interview questions

[Coverage review](<SDE II Kafka and event-driven architecture - Coverage Review.md>) · [Ranking notes](#ranking-notes)

Assume Apache Kafka 4.1, ordinary consumer groups using subscription-based assignment and Java 21 for client examples. State any additional assumptions about retention, isolation and offset gaps. IDs stay fixed across rank changes.

## Ranks 1 to 10

### KAFKA-001

**1.** What makes Kafka a distributed log? Trace one order event from a producer to two independent subscribers.

*Events and architecture · Trace · Easy*

### KAFKA-023

**2.** A group committed 42. The database credit for record 42 succeeds, but the consumer crashes before committing 43. What happens next?

*Consumer groups and offsets · Trace · Medium*

### KAFKA-009

**3.** How would you keep one customer’s events in order? What can break that ordering after Kafka accepts the records?

*Partitions and ordering · Design · Easy*

### KAFKA-024

**4.** A topic has six partitions and a group has eight consumers. Who works? Add a second group and then stop one active member.

*Consumer groups and offsets · Trace · Easy*

### KAFKA-033

**5.** What do at-most-once, at-least-once and exactly-once mean? Would Kafka prevent a duplicate payment?

*Delivery and recovery · Compare · Medium*

### KAFKA-015

**6.** What do acks=0, acks=1 and acks=all guarantee? How do replication factor and minimum in-sync replicas change the answer?

*Producer and replication · Explain · Medium*

### KAFKA-042

**7.** Consumer lag keeps growing. Would you add consumers if only one partition is behind?

*Operations and integration · Diagnose · Medium*

### KAFKA-034

**8.** How do you publish OrderConfirmed reliably when the order is stored in a relational database?

*Delivery and recovery · Design · Medium*

### KAFKA-002

**9.** When would you use Kafka instead of a work queue or a synchronous API?

*Events and architecture · Choose · Easy*

### KAFKA-025

**10.** What triggers a consumer group rebalance? How can a slow handler cause repeated reassignments?

*Consumer groups and offsets · Diagnose · Medium*

## Ranks 11 to 20

### KAFKA-016

**11.** A producer times out after the leader appends a record. What does producer idempotence protect and what can still duplicate?

*Producer and replication · Diagnose · Medium*

### KAFKA-035

**12.** One malformed event blocks a partition. When should you retry, quarantine or stop processing?

*Delivery and recovery · Design · Medium*

### KAFKA-026

**13.** Offsets 41 and 43 finish while 42 is still running. What can you safely commit if the group started at 41?

*Consumer groups and offsets · Trace · Hard*

### KAFKA-003

**14.** How is an event different from a command? Model stock reservation and its outcome.

*Events and architecture · Compare · Easy*

### KAFKA-010

**15.** You increase a topic from six partitions to twelve. Why might events for the same key now be processed out of order?

*Partitions and ordering · Diagnose · Hard*

### KAFKA-027

**16.** Who assigns record offsets? How do consumer position, committed offset and auto.offset.reset interact?

*Consumer groups and offsets · Explain · Easy*

### KAFKA-017

**17.** A partition leader fails just after acknowledging a write. How is a replacement chosen and when can data be lost?

*Producer and replication · Trace · Medium*

### KAFKA-036

**18.** How does a Kafka transaction combine consumed offsets and output records? What can a read_committed consumer see?

*Delivery and recovery · Trace · Hard*

### KAFKA-043

**19.** How would you implement a Spring Kafka listener that updates a database safely across restarts?

*Operations and integration · Design · Medium*

### KAFKA-037

**20.** How would you replay six months of order events without resending customer emails?

*Delivery and recovery · Design · Hard*

## Ranks 21 to 30

### KAFKA-011

**21.** How do you choose a partition count for a new topic? Work from throughput and consumer capacity.

*Partitions and ordering · Design · Medium*

### KAFKA-018

**22.** How do batching, linger and compression affect producer latency and throughput?

*Producer and replication · Compare · Medium*

### KAFKA-028

**23.** When would you use automatic commits, commitSync or commitAsync in a Java consumer?

*Consumer groups and offsets · Compare · Medium*

### KAFKA-004

**24.** What belongs in a domain event? Would you send an order ID or a snapshot of the order?

*Events and architecture · Design · Easy*

### KAFKA-038

**25.** A field was renamed. How can old events and new consumers coexist during a replay?

*Delivery and recovery · Diagnose · Medium*

### KAFKA-044

**26.** A partition has 90,000 records of backlog. It receives 400 per second and processes 550. When will it catch up?

*Operations and integration · Trace · Medium*

### KAFKA-012

**27.** A single merchant dominates one partition. Can you split the hot key without breaking business guarantees?

*Partitions and ordering · Diagnose · Medium*

### KAFKA-029

**28.** How do you rewind one group to yesterday without changing the progress of other groups?

*Consumer groups and offsets · Trace · Medium*

### KAFKA-019

**29.** What is the difference between the log end offset, high watermark and last stable offset?

*Producer and replication · Explain · Hard*

### KAFKA-005

**30.** How would you coordinate a checkout through events without losing track of an incomplete saga?

*Events and architecture · Design · Medium*

## Ranks 31 to 40

### KAFKA-039

**31.** What is the difference between delete retention and log compaction? What does a tombstone do?

*Delivery and recovery · Compare · Medium*

### KAFKA-045

**32.** A Spring Kafka listener fails repeatedly. How do you configure recovery without silently skipping the record?

*Operations and integration · Diagnose · Medium*

### KAFKA-013

**33.** Two producers publish updates for the same order. Does a shared key guarantee the correct business sequence?

*Partitions and ordering · Trace · Medium*

### KAFKA-030

**34.** How would you process records on worker threads while keeping the Java Kafka consumer safe?

*Consumer groups and offsets · Design · Hard*

### KAFKA-020

**35.** The producer buffer fills during a broker slowdown. What should the application do when send blocks or fails?

*Producer and replication · Diagnose · Medium*

### KAFKA-046

**36.** Which metrics would you alert on before Kafka users report missing or delayed events?

*Operations and integration · Design · Medium*

### KAFKA-006

**37.** Does using Kafka mean you have event sourcing? What is the source of truth in each design?

*Events and architecture · Compare · Easy*

### KAFKA-040

**38.** An event is delivered again under a different Kafka offset. How would you choose a deduplication key and retention window?

*Delivery and recovery · Diagnose · Medium*

### KAFKA-031

**39.** What should a consumer do with in-flight records when partitions are revoked or already lost?

*Consumer groups and offsets · Trace · Hard*

### KAFKA-021

**40.** What does a transactional ID do when two producer instances overlap during deployment?

*Producer and replication · Explain · Hard*

## Ranks 41 to 50

### KAFKA-047

**41.** How much storage is needed for 1,000 events per second at one kilobyte each, seven days of retention and three replicas?

*Operations and integration · Trace · Medium*

### KAFKA-014

**42.** Two streams must be joined by customer ID. Why does co-partitioning matter?

*Partitions and ordering · Design · Hard*

### KAFKA-007

**43.** How would you decide between a shared topic and separate topics for different event types or tenants?

*Events and architecture · Design · Medium*

### KAFKA-041

**44.** The dead-letter topic contains yesterday’s failures. How do you safely redrive them after a fix?

*Delivery and recovery · Diagnose · Medium*

### KAFKA-048

**45.** What does the KRaft controller quorum do, and how is it different from topic replication?

*Operations and integration · Explain · Medium*

### KAFKA-032

**46.** How does the newer consumer group protocol differ from the classic rebalance protocol?

*Consumer groups and offsets · Compare · Hard*

### KAFKA-022

**47.** How would you place replicas across availability zones and test a zone failure?

*Producer and replication · Design · Medium*

### KAFKA-049

**48.** How would you integration-test ordering, duplicate delivery and crash recovery with a real Kafka broker?

*Operations and integration · Design · Medium*

### KAFKA-008

**49.** A subscriber silently stops reacting to a new event type. How would you distinguish schema, routing and handler failures?

*Events and architecture · Diagnose · Medium*

### KAFKA-050

**50.** Design an order-event pipeline for billing, inventory and analytics. What failures would you demonstrate before launch?

*Operations and integration · Design · Hard*

## Ranking notes

The order emphasizes concepts reused across design and debugging rounds. [Oracle](https://leetcode.com/discuss/post/7369523/) and [Target](https://leetcode.com/discuss/post/7522688/) candidate accounts in the coverage plan inform topic selection. These are editorial SDE II priorities, without company-wide frequency estimates.
