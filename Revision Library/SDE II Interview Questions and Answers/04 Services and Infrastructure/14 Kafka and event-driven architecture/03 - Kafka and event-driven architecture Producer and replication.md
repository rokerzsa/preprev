# Kafka and event-driven architecture · Producer and replication

[Kafka and event-driven architecture interview index](<00 - Kafka and event-driven architecture Interview Index.md>)

[Rank 6 · KAFKA-015](#kafka-015) · [Rank 11 · KAFKA-016](#kafka-016) · [Rank 17 · KAFKA-017](#kafka-017) · [Rank 22 · KAFKA-018](#kafka-018) · [Rank 29 · KAFKA-019](#kafka-019) · [Rank 35 · KAFKA-020](#kafka-020) · [Rank 40 · KAFKA-021](#kafka-021) · [Rank 47 · KAFKA-022](#kafka-022)

## KAFKA-015

What do acks=0, acks=1 and acks=all guarantee? How do replication factor and minimum in-sync replicas change the answer?

*Rank 6 · Producer and replication · Explain · Medium*

> [!success]- Interview answer
>
> With acks=0 the producer does not wait for a broker response. With acks=1 the leader acknowledges its local append without waiting for followers. With acks=all, success requires replication across the current in-sync replica set. The replication factor is the configured number of copies. The minimum in-sync replica setting establishes how many in-sync copies must be available for an all-acks write to succeed.

> [!example]- Reasoning and worked example
>
> With replication factor three and min.insync.replicas set to two, suppose A leads and B and C are in sync. All three must participate while that set remains unchanged. If C drops out of the in-sync set, A and B can still accept all-acks writes. With only A in sync, that write cannot succeed. Minimum two does not mean the producer can ignore C while C remains in sync.

> [!question]- Interviewer follow-ups
>
> **Does acks=all mean every configured replica?** Only the current in-sync set is required, subject to the minimum.
>
> **Does acknowledgement prove Billing processed the order?** No. Producer acknowledgement covers the broker write. Billing tracks its own outcome.
>
> **What if the response is lost?** Treat the result as uncertain and distinguish protocol retries from a new business submission.

> [!hint]- Quick revision
>
> Replication factor counts configured copies. ISR tracks current replicas. The minimum gates all-acks writes.
>
> **Search terms** · acks, ISR, replication factor, min.insync.replicas
>
> [Reference](https://kafka.apache.org/41/configuration/producer-configs/)
>
> [Related question KAFKA-033](<05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-033>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-016

A producer times out after the leader appends a record. What does producer idempotence protect and what can still duplicate?

*Rank 11 · Producer and replication · Diagnose · Medium*

> [!success]- Interview answer
>
> A missing acknowledgement leaves the append outcome uncertain. With producer idempotence enabled, the producer identifies its batches with a producer identity and per-partition sequence numbers. The broker can recognize an internal retry of the same batch and avoid appending it twice. A fresh application call to send can receive a new sequence number even for identical bytes. I’d keep a stable event ID through application retries and protect the business effect at the consumer.

> [!example]- Reasoning and worked example
>
> The leader appends event E7 at offset 42 but its reply is lost. A retry of the same idempotent batch can be acknowledged without another append. If a relay restarts and submits E7 as a new send, the log might contain E7 at both 42 and 49. Billing should recognize both as the same invoice instruction.

> [!question]- Interviewer follow-ups
>
> **Does a shared record key deduplicate events?** No. It influences routing, and distinct updates can legitimately share a key.
>
> **What if only my wait on the send future timed out?** The original send can still complete. Observe its result before deciding on a new submission.
>
> **Which producer settings support idempotence?** Use all acknowledgements, retries greater than zero and at most five in-flight requests per connection for this client version.

> [!hint]- Quick revision
>
> Protocol retries reuse sequence identity. Application resubmission needs business identity.
>
> **Search terms** · producer idempotence, sequence number, lost acknowledgement
>
> [Reference](https://kafka.apache.org/41/javadoc/org/apache/kafka/clients/producer/KafkaProducer.html)
>
> [Related question KAFKA-034](<05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-034>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-017

A partition leader fails just after acknowledging a write. How is a replacement chosen and when can data be lost?

*Rank 17 · Producer and replication · Trace · Medium*

> [!success]- Interview answer
>
> The controller selects a replacement partition leader from eligible replicas. A normal clean election relies on replicas known to be safe for committed data. With leader-only acknowledgement, the producer may have received success before any follower copied the record. With all acknowledgements and a sufficient in-sync set, the record can survive loss of the leader. If no safe replica is available, preserving consistency may require waiting instead of promoting a stale copy.

> [!example]- Reasoning and worked example
>
> Leader A appends E7 and acknowledges with acks=1. A fails before B fetches E7. If B becomes leader, E7 can be missing. In a second run, A and B are in sync, the minimum is two and acks=all succeeds. B has E7. After A fails, B can retain that record. New all-acks writes cannot succeed below the minimum. A producer may retry within its delivery deadline while another replica catches up.

> [!question]- Interviewer follow-ups
>
> **Why not always promote any live replica?** Unclean election can discard records absent from that replica.
>
> **Does replication factor three imply three current copies?** No. Check which followers are in sync at the time of the write.
>
> **Is the controller the data leader?** The controller coordinates partition leadership. The elected partition broker handles data requests.

> [!hint]- Quick revision
>
> Check who acknowledged, who actually replicated and which replica can safely lead.
>
> **Search terms** · leader election, ISR, unclean election, durability
>
> [Reference](https://kafka.apache.org/41/design/design/)
>
> [Related question KAFKA-015](<03 - Kafka and event-driven architecture Producer and replication.md#kafka-015>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-018

How do batching, linger and compression affect producer latency and throughput?

*Rank 22 · Producer and replication · Compare · Medium*

> [!success]- Interview answer
>
> The producer accumulates records into batches for individual partitions. A larger batch can amortize request overhead and improve compression because records are compressed together. Linger gives a partially filled batch time to collect more records. A full batch can go sooner. At low traffic that wait can raise latency, while under load fewer requests may reduce queueing. I’d compare end-to-end latency, bytes, CPU and throughput under realistic key distribution.

> [!example]- Reasoning and worked example
>
> Assume 20 records of about 1 KiB each arrive quickly for one partition and the batch target is 16 KiB. Ignoring framing, roughly 16 can fill one batch and the remaining four may wait for more traffic. Spread the same 20 records over 20 partitions and each partition has only one record. A broker request may still carry multiple partition batches.

> [!question]- Interviewer follow-ups
>
> **Is linger a hard end-to-end latency limit?** No. Buffer pressure, broker delays and retries can add time.
>
> **Why might compression hurt?** Incompressible payloads can consume CPU with little network saving.
>
> **What would you inspect first?** Compare batch size, compression ratio, queue time and request latency at both normal and peak traffic.

> [!hint]- Quick revision
>
> Batch per partition, compress per batch and measure both waiting and saved work.
>
> **Search terms** · batch.size, linger.ms, compression.type, producer buffering
>
> [Reference](https://kafka.apache.org/41/configuration/producer-configs/)
>
> [Related question KAFKA-011](<02 - Kafka and event-driven architecture Partitions and ordering.md#kafka-011>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-019

What is the difference between the log end offset, high watermark and last stable offset?

*Rank 29 · Producer and replication · Explain · Hard*

> [!success]- Interview answer
>
> I’d express all three as exclusive boundaries. A replica’s log end offset is its next append position. The high watermark bounds the replicated prefix normally available to consumers. The last stable offset limits committed reads further when transactions remain unresolved. A read_committed consumer can return records below that boundary while filtering aborted transactional data. A follower’s log end can differ from the leader’s.

> [!example]- Reasoning and worked example
>
> The leader’s end is 110 and the high watermark is 108. An open transaction starts at 104. A normal read_uncommitted fetch can reach offset 107, while read_committed stops before 104. An ordinary record at 106 also waits. Once the transaction resolves and the marker is replicated, committed readers can advance and exclude any aborted records.

> [!question]- Interviewer follow-ups
>
> **Can read_uncommitted read the unreplicated tail?** It still respects the consumer high watermark.
>
> **What if there is no unstable transaction?** The stable boundary can reach the high watermark.
>
> **Why might committed consumers appear stuck despite successful polling?** An open transaction can hold the boundary back. Inspect transaction duration and the relevant isolation level.

> [!hint]- Quick revision
>
> Log end tracks append, watermark tracks replication and stable offset tracks transactional visibility.
>
> **Search terms** · LEO, high watermark, LSO, isolation.level
>
> [Reference](https://kafka.apache.org/41/javadoc/org/apache/kafka/clients/consumer/KafkaConsumer.html)
>
> [Related question KAFKA-036](<05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-036>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-020

The producer buffer fills during a broker slowdown. What should the application do when send blocks or fails?

*Rank 35 · Producer and replication · Diagnose · Medium*

> [!success]- Interview answer
>
> KafkaProducer.send usually returns a future after local buffering, but it can block waiting for metadata or space. max.block.ms bounds those waits for send. delivery.timeout.ms bounds the time available for delivery after the call returns, including batching and retries. I’d monitor both immediate exceptions and asynchronous failures, limit new work and retain critical events durably until publication is confirmed.

> [!example]- Reasoning and worked example
>
> An outbox relay reads 500 rows while brokers slow down. If the producer buffer fills, stop fetching more rows and cap outstanding sends. Mark a row published only after a successful acknowledgement. A send rejected before enqueueing remains pending. For an uncertain delivery result, replay the same event identity with consumer deduplication.

> [!question]- Interviewer follow-ups
>
> **Will increasing buffer.memory solve sustained overload?** It buys time during bursts. A persistent throughput deficit still fills the buffer.
>
> **Does max.block.ms cover a slow custom serializer?** Time inside user serializers and partitioners is outside that blocking budget.
>
> **Why not wait on every future immediately?** That serializes work and reduces batching. Track a bounded set of pending results instead.

> [!hint]- Quick revision
>
> Separate enqueue waits from delivery time. Apply backpressure and retain unconfirmed work.
>
> **Search terms** · buffer.memory, max.block.ms, delivery.timeout.ms, producer backpressure
>
> [Reference](https://kafka.apache.org/41/configuration/producer-configs/)
>
> [Related question KAFKA-016](<03 - Kafka and event-driven architecture Producer and replication.md#kafka-016>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-021

What does a transactional ID do when two producer instances overlap during deployment?

*Rank 40 · Producer and replication · Explain · Hard*

> [!success]- Interview answer
>
> A transactional ID identifies a logical transactional producer across restarts. Assign a distinct ID to each concurrently active logical writer and reuse it when replacing that writer. Initializing the replacement establishes the new producer generation and resolves unfinished work from the previous instance. Kafka fences the stale producer so it cannot continue committing as the same writer.

> [!example]- Reasoning and worked example
>
> A deployment replaces the worker responsible for billing lane 3. Both instances briefly run with transactional ID billing-lane-3. The replacement initializes transactions. If the old worker attempts to continue and gets ProducerFencedException, it must close and stop. Giving every independent lane the same ID would make healthy instances fence each other.

> [!question]- Interviewer follow-ups
>
> **Why not generate a random ID on every restart?** It loses continuity for fencing and recovery of the previous logical writer.
>
> **Is this the consumer group ID?** No. The group tracks consumption progress. The transactional ID identifies the writer.
>
> **Can fencing undo a bank transfer?** It governs Kafka operations. External effects need independent safeguards.

> [!hint]- Quick revision
>
> Stable across replacement, unique across concurrent writers and fatal for a fenced instance.
>
> **Search terms** · transactional.id, producer epoch, fencing
>
> [Reference](https://kafka.apache.org/41/javadoc/org/apache/kafka/clients/producer/KafkaProducer.html)
>
> [Related question KAFKA-036](<05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-036>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-022

How would you place replicas across availability zones and test a zone failure?

*Rank 47 · Producer and replication · Design · Medium*

> [!success]- Interview answer
>
> I’d map broker rack identifiers to availability zones and verify the actual replica assignment for every critical partition. With three zones, place three replicas across distinct zones, require all in-sync acknowledgements and set the minimum in-sync count to two when the design must tolerate one zone loss. Also distribute controller voters and check that the surviving brokers have enough capacity.

> [!example]- Reasoning and worked example
>
> Partition 2 has a replica in A, B and C. All are in sync before the drill. Isolate A in a test environment and observe leadership transfer if A was leader. Once B and C are serving in sync, verify acknowledged records remain readable and new writes succeed. If another replica falls behind, expect all-acks writes to fail below the minimum.

> [!question]- Interviewer follow-ups
>
> **Does setting broker.rack alone prove placement?** Inspect existing assignments. Existing replicas may need redistribution.
>
> **Why test with realistic traffic?** The survivors handle extra leadership, replication and client load. Saturation can shrink the in-sync set further.
>
> **What must recover after the zone returns?** Replica catch-up, normal leadership distribution, consumer progress and end-to-end business effects.

> [!hint]- Quick revision
>
> Spread voters and data replicas, verify actual placement and exercise surviving capacity.
>
> **Search terms** · rack awareness, availability zone, ISR, failover
>
> [Reference](https://kafka.apache.org/41/operations/basic-kafka-operations/)
>
> [Related question KAFKA-015](<03 - Kafka and event-driven architecture Producer and replication.md#kafka-015>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)
