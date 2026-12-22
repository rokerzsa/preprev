# Kafka and event-driven architecture · Consumer groups and offsets

[Kafka and event-driven architecture interview index](<00 - Kafka and event-driven architecture Interview Index.md>)

[Rank 2 · KAFKA-023](#kafka-023) · [Rank 4 · KAFKA-024](#kafka-024) · [Rank 10 · KAFKA-025](#kafka-025) · [Rank 13 · KAFKA-026](#kafka-026) · [Rank 16 · KAFKA-027](#kafka-027) · [Rank 23 · KAFKA-028](#kafka-028) · [Rank 28 · KAFKA-029](#kafka-029) · [Rank 34 · KAFKA-030](#kafka-030) · [Rank 39 · KAFKA-031](#kafka-031) · [Rank 46 · KAFKA-032](#kafka-032)

## KAFKA-023

A group committed 42. The database credit for record 42 succeeds, but the consumer crashes before committing 43. What happens next?

*Rank 2 · Consumer groups and offsets · Trace · Medium*

> [!success]- Interview answer
>
> The committed offset is the group’s saved next position for this partition. Assuming record 42 is still available and no other commit occurred, the replacement reads 42 again. The database credit already succeeded, so an unguarded handler would credit twice. I’d use a stable credit ID and record it under a unique constraint in the same database transaction as the balance update. Commit the next Kafka offset only after that transaction succeeds.

> [!example]- Reasoning and worked example
>
> Balance starts at 100. Record 42 carries credit C7 for 25. The transaction inserts C7 and raises the balance to 125. The process dies before committing 43. On replay the insert conflicts. Check the stored account and amount, leave the balance at 125 for an exact match, then commit 43. A reused C7 with different details requires investigation.

> [!question]- Interviewer follow-ups
>
> **Why not commit 43 before the credit?** A crash between those steps would skip the credit during ordinary recovery.
>
> **Does polling record 42 itself commit 43?** Polling advances local position. A durable group commit is a separate action, which may be automatic if enabled.
>
> **What if the same credit arrives at offset 80?** The business ID still identifies C7. An offset-only check would miss that duplicate.

> [!hint]- Quick revision
>
> Recover from the committed next position. Deduplicate the credit inside its own transaction.
>
> **Search terms** · consumer crash, committed offset, database idempotency
>
> [Reference](https://kafka.apache.org/41/javadoc/org/apache/kafka/clients/consumer/KafkaConsumer.html)
>
> [Related question KAFKA-033](<05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-033>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-024

A topic has six partitions and a group has eight consumers. Who works? Add a second group and then stop one active member.

*Rank 4 · Consumer groups and offsets · Trace · Easy*

> [!success]- Interview answer
>
> Assume all eight consumers subscribe only to this topic and use normal balanced assignment. Six partitions allow at most six active partition owners in the group. Six members get one partition each and two have no assignment. A different group has an independent assignment of all six partitions. When an active member of the first group leaves, the coordinator arranges reassignment within that group.

> [!example]- Reasoning and worked example
>
> Group A starts with eight members. Group B has three members and can assign two partitions to each. Stop one active A member. Once failure detection and reassignment finish, A has seven members, six working and one idle. The replacement resumes from A’s valid committed position. B keeps its own progress.

> [!question]- Interviewer follow-ups
>
> **Can the idle member process records from an assigned partition to help?** It needs an assignment change. Joining more members alone cannot divide a single partition in this model.
>
> **What if A has only four members?** With balanced assignment, two can own two partitions each and two can own one each.
>
> **Can a replacement repeat work?** Yes. Effects completed after the last saved offset can be repeated on recovery.

> [!hint]- Quick revision
>
> Count partitions per group, assign owners and recover from that group’s progress.
>
> **Search terms** · consumer group, idle member, rebalance, partition assignment
>
> [Reference](https://kafka.apache.org/41/javadoc/org/apache/kafka/clients/consumer/KafkaConsumer.html)
>
> [Related question KAFKA-001](<01 - Kafka and event-driven architecture Events and architecture.md#kafka-001>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-025

What triggers a consumer group rebalance? How can a slow handler cause repeated reassignments?

*Rank 10 · Consumer groups and offsets · Diagnose · Medium*

> [!success]- Interview answer
>
> A rebalance changes partition ownership when group membership, subscriptions or relevant topic partitions change. A consumer that fails to maintain its session can lose ownership. Even with background heartbeats, a Java consumer processing too long between poll calls can exceed max.poll.interval.ms. Reassignments can then repeat if the next owner encounters the same slow workload. I’d measure poll intervals, processing time and assignment changes together.

> [!example]- Reasoning and worked example
>
> A dynamic member polls 500 records and handles them sequentially at 0.8 seconds each. That takes 400 seconds against a configured 300-second poll interval. Reducing max.poll.records to 100 brings typical batch processing to 80 seconds. Check tail latency and retries too. Finish or safely hand off outstanding work before committing progress on revocation.

> [!question]- Interviewer follow-ups
>
> **Are heartbeats enough?** They indicate session activity. The poll interval separately detects an application that stops making progress.
>
> **Would a longer interval fix it?** It can accommodate legitimate long batches but delays detection of stalled work. Bound the processing path first.
>
> **Does every rebalance revoke every partition?** Assignment strategies and group protocols differ. Incremental changes can leave unaffected partitions in place.

> [!hint]- Quick revision
>
> Measure time between polls, separate session health from progress and commit only completed work.
>
> **Search terms** · rebalance, max.poll.interval.ms, heartbeat, max.poll.records
>
> [Reference](https://kafka.apache.org/41/javadoc/org/apache/kafka/clients/consumer/KafkaConsumer.html)
>
> [Related question KAFKA-042](<06 - Kafka and event-driven architecture Operations and integration.md#kafka-042>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-026

Offsets 41 and 43 finish while 42 is still running. What can you safely commit if the group started at 41?

*Rank 13 · Consumer groups and offsets · Trace · Hard*

> [!success]- Interview answer
>
> I can commit 42 for this partition because 41 is complete and 42 is the first unfinished record. Committing 44 now would skip 42 on restart. I’d track records in delivery order and advance the commit point only through the completed prefix. Once 42 succeeds, both it and 43 are covered. Assuming consecutive offsets and no additional records in this batch, I can then commit 44.

> [!example]- Reasoning and worked example
>
> The consumer polls 41, 42 and 43 and its local position reaches 44. Workers finish 43 and then 41. The safe recovery point moves from 41 to 42. If the process dies now, 42 and 43 can both return. The effect for 43 therefore needs duplicate protection even though that worker finished successfully.

> [!question]- Interviewer follow-ups
>
> **Why not call commitSync with no arguments?** It can commit the poll position ahead of worker completion. Supply an explicit safe offset map.
>
> **What if the log has gaps?** Track delivered records and the consumer’s next position. Waiting for every integer can stall forever on absent offsets.
>
> **Can another partition advance?** Yes. Maintain a separate completed prefix for every owned partition.

> [!hint]- Quick revision
>
> Commit the first unfinished position. Never use the highest completed offset alone.
>
> **Search terms** · offset gap, contiguous progress, parallel consumer
>
> [Reference](https://kafka.apache.org/41/javadoc/org/apache/kafka/clients/consumer/KafkaConsumer.html)
>
> [Related question KAFKA-023](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-023>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-027

Who assigns record offsets? How do consumer position, committed offset and auto.offset.reset interact?

*Rank 16 · Consumer groups and offsets · Explain · Easy*

> [!success]- Interview answer
>
> The partition leader assigns each appended record its offset within that partition. The consumer’s local position is where it will fetch next, while the group’s committed offset is the saved recovery position. When assignment begins, a valid committed offset normally wins. The reset policy matters when no commit exists or the position is outside the retained range. It does not rewind a group on every restart.

> [!example]- Reasoning and worked example
>
> Suppose available offsets run from 100 through 149. A valid commit of 120 resumes at 120 even with latest configured. A commit of 80 is too old. Earliest starts at 100, latest starts at the current end position 150, and none surfaces the missing valid position as an error. None of those choices restores deleted records.

> [!question]- Interviewer follow-ups
>
> **Can two partitions both have offset 120?** Yes. A record location needs topic, partition and offset.
>
> **Does seek persist a new recovery position?** It moves the consumer’s position. Persisting group progress requires an appropriate commit or administrative reset.
>
> **Does earliest guarantee the first record ever produced?** It selects the earliest available position, which may have advanced through retention.

> [!hint]- Quick revision
>
> Leader assigns offsets. Poll moves position. Commit saves recovery. Reset handles missing or invalid progress.
>
> **Search terms** · auto.offset.reset, seek, committed position, retention
>
> [Reference](https://kafka.apache.org/41/javadoc/org/apache/kafka/clients/consumer/KafkaConsumer.html)
>
> [Related question KAFKA-023](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-023>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-028

When would you use automatic commits, commitSync or commitAsync in a Java consumer?

*Rank 23 · Consumer groups and offsets · Compare · Medium*

> [!success]- Interview answer
>
> Automatic commits are convenient when processing all returned records completes before the next poll or close and the resulting replay behavior is acceptable. For precise control I’d disable auto-commit and explicitly commit completed positions. commitSync waits for completion or failure. commitAsync lets processing continue and reports failures through a callback. With asynchronous work I’d track the latest safe frontier rather than retry an old offset blindly.

> [!example]- Reasoning and worked example
>
> The application submits an asynchronous commit for 43, then advances to 50. If the callback for 43 reports failure, submitting 43 again after the newer request could move recovery backward. Use the current safe position while the partition is still owned. On an orderly shutdown, a bounded synchronous commit of completed work can close the remaining gap.

> [!question]- Interviewer follow-ups
>
> **What if the final synchronous commit fails?** Expect possible replay and rely on idempotent effects. Do not assume the broker saved the position.
>
> **Why avoid automatic commits with background workers?** Polling can move ahead of completed work, so a saved position may skip unfinished records after failure.
>
> **Is the consumer safe to use from worker callbacks?** Keep normal consumer operations on the owner thread and return completion signals from workers.

> [!hint]- Quick revision
>
> Commit completed work. Handle async failures against current ownership and progress.
>
> **Search terms** · enable.auto.commit, commitSync, commitAsync, offset regression
>
> [Reference](https://kafka.apache.org/41/javadoc/org/apache/kafka/clients/consumer/KafkaConsumer.html)
>
> [Related question KAFKA-026](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-026>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-029

How do you rewind one group to yesterday without changing the progress of other groups?

*Rank 28 · Consumer groups and offsets · Trace · Medium*

> [!success]- Interview answer
>
> I’d first decide whether to rebuild separately or change the live group. For a durable rewind of one existing group, stop its members, save current offsets, identify yesterday’s exact timestamp and preview the reset for the intended topic and partitions. Verify retained history and sink safety, apply the reset only to that group, inspect the new positions and restart. Other groups keep their independent commits.

> [!example]- Reasoning and worked example
>
> Billing has partition positions 900 and 700. A timestamp lookup returns 610 and 480 for the two partitions. Record both before-and-after maps. Replaying Billing starts from those earlier positions while Analytics remains unchanged. If yesterday predates the retained log, report the missing interval and recover it from an archive.

> [!question]- Interviewer follow-ups
>
> **Is seek enough?** It changes the active consumer’s next fetch. A later restart normally uses saved group offsets.
>
> **Which timestamp matters?** Kafka timestamp lookup uses record timestamps. Verify their meaning against the desired business date and timezone.
>
> **What if no record matches in a partition?** Check whether the target is beyond available timestamps and choose the end or another explicit boundary after inspection.

> [!hint]- Quick revision
>
> Scope the group, pause members, preview partition positions and protect replay effects.
>
> **Search terms** · offset reset, offsetsForTimes, seek, group rewind
>
> [Reference](https://kafka.apache.org/41/operations/basic-kafka-operations/)
>
> [Related question KAFKA-037](<05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-037>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-030

How would you process records on worker threads while keeping the Java Kafka consumer safe?

*Rank 34 · Consumer groups and offsets · Design · Hard*

> [!success]- Interview answer
>
> I’d keep poll, pause, resume and commit on a single consumer owner thread. Dispatch records to bounded worker queues and return completion signals tagged with partition, offset and assignment generation. Pause overloaded partitions while continuing to poll. The owner advances each commit only through completed work. If side effects require strict order, use serial processing for the relevant partition or key.

> [!example]- Reasoning and worked example
>
> Partition A fills its worker queue while B stays healthy. Pause A and keep polling B. Retain any records already returned for A within the bounded work budget. When A drains below the low threshold, resume it. If A was reassigned meanwhile, ignore stale completion signals for the new owner’s progress and reconcile any effects already sent.

> [!question]- Interviewer follow-ups
>
> **Does pause undo records already fetched?** It affects future delivery. Records already handed to the application remain its responsibility.
>
> **Can another thread request shutdown?** The Java consumer supports wakeup to interrupt blocking work. Let the owner handle shutdown and close.
>
> **Why bound the worker queue?** Unbounded buffering can exhaust memory and create a large replay window.

> [!hint]- Quick revision
>
> One consumer owner, bounded work, assignment-aware completion and per-partition commit frontiers.
>
> **Search terms** · KafkaConsumer thread safety, pause, resume, backpressure
>
> [Reference](https://kafka.apache.org/41/javadoc/org/apache/kafka/clients/consumer/KafkaConsumer.html)
>
> [Related question KAFKA-026](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-026>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-031

What should a consumer do with in-flight records when partitions are revoked or already lost?

*Rank 39 · Consumer groups and offsets · Trace · Hard*

> [!success]- Interview answer
>
> When partitions are revoked normally, stop dispatching work for those partitions, collect completed results within a bounded interval and attempt to commit only safe progress while ownership permits. If partitions are already lost, another member may own them. I’d avoid committing their old progress, invalidate the assignment generation and release local resources. Late worker results must not advance a newer assignment.

> [!example]- Reasoning and worked example
>
> Worker A owns partition 2 and finishes offset 41 while 42 remains pending. On a normal revocation it can try to commit 42. If ownership is already lost, the replacement resumes from the group’s saved position. A late completion of 42 may still have changed the database, so the new worker must handle duplicate effects safely.

> [!question]- Interviewer follow-ups
>
> **Why avoid draining forever?** A blocked callback can delay group progress and increase reassignment risk.
>
> **Should I clear every partition on an incremental rebalance?** Handle the affected subset and preserve progress for retained ownership.
>
> **Does an unsuccessful commit mean no work happened?** It says nothing definitive about the external effect. Reconcile or deduplicate on replay.

> [!hint]- Quick revision
>
> Revoke means prepare to hand off. Lost means stop claiming ownership. Preserve replay safety.
>
> **Search terms** · onPartitionsRevoked, onPartitionsLost, assignment generation
>
> [Reference](https://kafka.apache.org/41/javadoc/org/apache/kafka/clients/consumer/ConsumerRebalanceListener.html)
>
> [Related question KAFKA-030](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-030>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-032

How does the newer consumer group protocol differ from the classic rebalance protocol?

*Rank 46 · Consumer groups and offsets · Compare · Hard*

> [!success]- Interview answer
>
> In the classic protocol a broker coordinates group membership and a selected consumer leader normally computes the partition assignment using a client assignor. With Kafka 4.1’s consumer protocol, assignment is managed by the broker coordinator using a server-side assignor. Members reconcile changes incrementally. The broker controls heartbeat interval and session timeout for this protocol. I’d verify client support and rebalance behavior before migrating.

> [!example]- Reasoning and worked example
>
> A fourth worker joins a group of three. With the newer protocol, the coordinator computes a target assignment and members release and acquire affected partitions as they reconcile. Unaffected work can continue. I’d measure time without ownership, duplicated processing and tail lag under repeated joins and departures.

> [!question]- Interviewer follow-ups
>
> **How is the newer protocol selected?** Configure group.protocol=consumer on supported clients and verify cluster support.
>
> **Does classic always revoke every partition?** No. Classic also supports cooperative assignment strategies.
>
> **Can I ignore slow application polling after migration?** No. The application still has to meet its processing and poll obligations.

> [!hint]- Quick revision
>
> Classic normally computes assignments in a member. The consumer protocol moves assignment and heartbeat policy to the broker.
>
> **Search terms** · group.protocol, broker assignor, incremental rebalance
>
> [Reference](https://kafka.apache.org/41/operations/consumer-rebalance-protocol/)
>
> [Related question KAFKA-025](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-025>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)
