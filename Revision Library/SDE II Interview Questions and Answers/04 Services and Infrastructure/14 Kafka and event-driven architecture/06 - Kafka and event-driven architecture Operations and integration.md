# Kafka and event-driven architecture · Operations and integration

[Kafka and event-driven architecture interview index](<00 - Kafka and event-driven architecture Interview Index.md>)

[Rank 7 · KAFKA-042](#kafka-042) · [Rank 19 · KAFKA-043](#kafka-043) · [Rank 26 · KAFKA-044](#kafka-044) · [Rank 32 · KAFKA-045](#kafka-045) · [Rank 36 · KAFKA-046](#kafka-046) · [Rank 41 · KAFKA-047](#kafka-047) · [Rank 45 · KAFKA-048](#kafka-048) · [Rank 48 · KAFKA-049](#kafka-049) · [Rank 50 · KAFKA-050](#kafka-050)

## KAFKA-042

Consumer lag keeps growing. Would you add consumers if only one partition is behind?

*Rank 7 · Operations and integration · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d compare arrival rate, completed processing rate and committed progress per partition. If one partition is hot, check its key distribution, handler time, dependency waits and whether a failing record is being retried. An extra group member can help when the current owner also handles other busy partitions. Once that partition has a dedicated consumer, adding more members cannot split its assignment.

> [!example]- Reasoning and worked example
>
> Partition 2 receives 600 records per second and processes 450. Its backlog grows by 150 per second, or 9,000 per minute, assuming consecutive records. The other five partitions are current. If one merchant dominates, first inspect slow database calls and batching. Change the partition key only if the business can tolerate the new ordering scope.

> [!question]- Interviewer follow-ups
>
> **Can high committed lag be misleading?** Infrequent commits can lag behind completed work. Compare local completion, commit timing and actual record age.
>
> **How do you detect rebalance churn?** Correlate assignment changes and poll gaps with periods of zero processing.
>
> **What proves the fix worked?** Sustained completion above arrival rate, falling oldest-record age and correct downstream effects.

> [!hint]- Quick revision
>
> Inspect each partition’s rates, ownership and bottleneck before scaling the group.
>
> **Search terms** · consumer lag, skew, throughput, hot partition
>
> [Reference](https://kafka.apache.org/41/javadoc/org/apache/kafka/clients/consumer/KafkaConsumer.html)
>
> [Related question KAFKA-024](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-024>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-043

How would you implement a Spring Kafka listener that updates a database safely across restarts?

*Rank 19 · Operations and integration · Design · Medium*

> [!success]- Interview answer
>
> I’d use a Spring Kafka record listener with consumer auto-commit disabled and configure the nontransactional container for AckMode.RECORD. The listener calls a separate Spring service whose database transaction inserts a unique business ID and applies the change together. Return normally only after that transaction commits. Let failures reach an error handler with explicit retry and recovery rules. A crash before the offset commit can replay the record, so the database guard remains essential.

> [!example]- Reasoning and worked example
>
> The listener receives C7 at offset 42. Its service commits the credit and returns. Kill the process before the container saves 43. On restart C7 is delivered again. The service verifies the existing credit matches, skips the balance update and returns successfully. The container can now advance the offset. Assert one ledger effect and the saved next offset in an integration test.

> [!question]- Interviewer follow-ups
>
> **Does a database transaction annotation also commit the Kafka offset atomically?** A local database transaction alone cannot cover both systems.
>
> **Why avoid swallowing an exception?** Returning normally can signal successful processing to the container even though the business change failed.
>
> **What limits listener concurrency?** Concurrent containers create consumers. Useful parallelism for one subscribed topic is bounded by assigned partitions and downstream capacity.

> [!hint]- Quick revision
>
> Commit the guarded database effect before listener success. Expect replay across the commit gap.
>
> **Search terms** · Spring Kafka, AckMode.RECORD, listener container, transactional service
>
> [Reference](https://docs.spring.io/spring-kafka/reference/kafka/receiving-messages/message-listener-container.html)
>
> [Related question KAFKA-023](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-023>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-044

A partition has 90,000 records of backlog. It receives 400 per second and processes 550. When will it catch up?

*Rank 26 · Operations and integration · Trace · Medium*

> [!success]- Interview answer
>
> I’d subtract arrivals from successful completions. At 550 processed and 400 arriving per second, the backlog shrinks by 150 records per second. Dividing 90,000 by 150 gives 600 seconds, or ten minutes. That assumes a steady workload, successful effects and no pauses. I’d verify the projection with observed backlog slope and the age of the oldest outstanding record.

> [!example]- Reasoning and worked example
>
> During ten minutes another 240,000 records arrive. The consumer finishes 330,000, exactly covering the original backlog plus new arrivals. Dividing by 550 alone would predict roughly 164 seconds because it ignores new traffic. If arrivals rise to 550, this consumer no longer catches up.

> [!question]- Interviewer follow-ups
>
> **Is offset distance always a record count?** Compaction and transactional gaps can make the two differ.
>
> **What if the graph jumps every minute?** Compare commit cadence with actual handler completions before inferring throughput.
>
> **Can we estimate customer delay from the count alone?** Inspect event age and processing distributions. Equal counts can represent very different delays.

> [!hint]- Quick revision
>
> Use net drain rate, verify the slope and measure time as well as offsets.
>
> **Search terms** · lag, net throughput, catch-up time
>
> [Reference](https://kafka.apache.org/41/javadoc/org/apache/kafka/clients/consumer/KafkaConsumer.html)
>
> [Related question KAFKA-042](<06 - Kafka and event-driven architecture Operations and integration.md#kafka-042>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-045

A Spring Kafka listener fails repeatedly. How do you configure recovery without silently skipping the record?

*Rank 32 · Operations and integration · Diagnose · Medium*

> [!success]- Interview answer
>
> For a nontransactional Spring Kafka record listener, I’d let exceptions reach a DefaultErrorHandler. Classify transient failures for bounded retries with backoff. For failures that need repair, configure a DeadLetterPublishingRecoverer and verify publication before treating the record as recovered. Check the container’s acknowledgement mode and error-handler settings together. If later events depend on this one, keep processing blocked until the ordering requirement is satisfied.

> [!example]- Reasoning and worked example
>
> A handler fails on a malformed amount. Preserve the source coordinates, payload and error classification in a restricted recovery topic. Configure the recoverer with `setFailIfSendResultIsError(true)` and a bounded wait for the send result. That lets the error handler see a failed recovery publication and keeps the source record recoverable. Check restart behavior after both successful and failed recovery sends.

> [!question]- Interviewer follow-ups
>
> **How many attempts are two retries?** One original attempt plus two retries gives three deliveries under that policy.
>
> **What if decoding fails before the listener?** Use a deserialization error path such as ErrorHandlingDeserializer so failure details reach recovery.
>
> **What changes with a transactional listener?** Rollback and after-rollback processing affect redelivery. Verify the transaction-specific path separately.

> [!hint]- Quick revision
>
> Classify exceptions, bound retries, verify quarantine and test the actual committed offset.
>
> **Search terms** · DefaultErrorHandler, DeadLetterPublishingRecoverer, Spring Kafka
>
> [Reference](https://docs.spring.io/spring-kafka/reference/kafka/annotation-error-handling.html)
>
> [Related question KAFKA-035](<05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-035>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-046

Which metrics would you alert on before Kafka users report missing or delayed events?

*Rank 36 · Operations and integration · Design · Medium*

> [!success]- Interview answer
>
> I’d start with the user-facing freshness target, then alert on signals that explain or predict a breach. On brokers watch offline and under-replicated partitions, replicas below minimum ISR and disk headroom. On producers watch failed sends, retries, queue time and buffer pressure. On consumers track partition lag trends, processing failures, rebalances and time since successful progress. Include the downstream business effect in the measurement.

> [!example]- Reasoning and worked example
>
> Billing must reflect confirmed orders within two minutes. Brokers look healthy and committed lag is near zero, but the oldest unissued invoice is four minutes old. Trace one order through the outbox, topic, handler and invoice table. A handler may have acknowledged work before a downstream job actually completed.

> [!question]- Interviewer follow-ups
>
> **Would you page on any nonzero lag?** A brief burst can drain normally. Alert on sustained age or a trend that threatens the target.
>
> **How do you detect missing publication with no traffic?** Compare committed source events with relay progress or use a safe synthetic probe.
>
> **What if one partition is hidden by averages?** Inspect the maximum and distribution across partitions and correlate with ownership.

> [!hint]- Quick revision
>
> Measure end-to-end freshness and use producer, broker and consumer signals to locate the delay.
>
> **Search terms** · Kafka monitoring, offline partitions, lag, event age
>
> [Reference](https://kafka.apache.org/41/operations/monitoring/)
>
> [Related question KAFKA-042](<06 - Kafka and event-driven architecture Operations and integration.md#kafka-042>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-047

How much storage is needed for 1,000 events per second at one kilobyte each, seven days of retention and three replicas?

*Rank 41 · Operations and integration · Trace · Medium*

> [!success]- Interview answer
>
> I’ll use decimal kilobytes, so one event contains 1,000 bytes. At 1,000 events per second that is one million bytes per second. Seven days contain 604,800 seconds, giving 604.8 GB of logical payload. Three replicas bring the cluster total to 1,814.4 GB, or 1.8144 decimal TB. That is an uncompressed payload estimate before storage overhead and spare capacity.

> [!example]- Reasoning and worked example
>
> Across three evenly loaded brokers that averages 604.8 GB each. If the measured on-disk payload compresses to half, the replicated payload estimate becomes 907.2 GB cluster-wide. Add keys, headers, indexes, segment cleanup delays, reassignment headroom and the effect of the most heavily loaded broker.

> [!question]- Interviewer follow-ups
>
> **What if one kilobyte meant 1,024 bytes?** Multiply the original estimate by 1.024 and label the units.
>
> **Do two consumer groups double the retained topic data?** No. They read the same log, though their reads add traffic.
>
> **Does seven-day retention guarantee exactly seven days on disk?** Segment deletion is asynchronous and size limits may remove data sooner.

> [!hint]- Quick revision
>
> Rate × record size × seconds × copies. Adjust for measured compression and headroom.
>
> **Search terms** · storage estimate, retention, replication factor
>
> [Reference](https://kafka.apache.org/41/operations/basic-kafka-operations/)
>
> [Related question KAFKA-011](<02 - Kafka and event-driven architecture Partitions and ordering.md#kafka-011>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-048

What does the KRaft controller quorum do, and how is it different from topic replication?

*Rank 45 · Operations and integration · Explain · Medium*

> [!success]- Interview answer
>
> KRaft controllers maintain a replicated metadata log for cluster decisions such as broker registration, topic assignments and partition leadership. The active controller coordinates changes through a controller quorum. Topic records live in separate partition logs replicated among brokers. Controller quorum availability and the in-sync replicas for a particular data partition answer different questions.

> [!example]- Reasoning and worked example
>
> With three voting controllers, two form a majority. Losing one still permits quorum progress. Losing two prevents new metadata decisions that require that majority. Some requests to existing healthy partition leaders may continue, but a later leader failure can require an election the cluster cannot complete. Three data replicas do not replace missing controller votes.

> [!question]- Interviewer follow-ups
>
> **Can a broker also be a controller?** Combined roles are possible, but sharing a process can couple their failures.
>
> **Why monitor both layers?** Healthy metadata replication cannot restore a partition with no eligible copy, and healthy data replicas cannot elect their own controller.
>
> **How would you test the distinction?** Observe metadata operations and existing record traffic separately during a controlled controller failure.

> [!hint]- Quick revision
>
> Controllers replicate metadata. Brokers replicate topic data. Check both failure domains.
>
> **Search terms** · KRaft, controller quorum, metadata log, partition leadership
>
> [Reference](https://kafka.apache.org/41/operations/kraft/)
>
> [Related question KAFKA-017](<03 - Kafka and event-driven architecture Producer and replication.md#kafka-017>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-049

How would you integration-test ordering, duplicate delivery and crash recovery with a real Kafka broker?

*Rank 48 · Operations and integration · Design · Medium*

> [!success]- Interview answer
>
> I’d start an isolated broker with a fresh topic and two consumer groups. Publish known IDs on one partition and verify assigned offsets. Disable automatic commits. Save a known recovery position, apply the next record’s effect and stop the consumer before committing the next offset. Start a replacement with the same group and assert replay, one business effect and correct final progress. Check the second group independently.

> [!example]- Reasoning and worked example
>
> The Java fixture appends E0 through E42. Billing commits position 42, processes E42 and closes without committing 43. Its replacement reads E42 again, sees the existing ID in a shared test set and commits 43. Analytics starts at zero and can seek to E42. The close models the commit gap. A separate SQLite fixture verifies the balance change survives duplicate processing.

> [!question]- Interviewer follow-ups
>
> **Why use explicit barriers instead of a sleep?** Stop only after the intended effect and before the progress commit, so the failure point is deterministic.
>
> **What does this single-broker test omit?** It cannot establish multi-broker replication, zone failover or recovery of an external service after process death.
>
> **How would you extend it?** Use separate worker processes and a durable ledger, stop one at the checkpoint and verify recovery from another process.

> [!hint]- Quick revision
>
> Place the failure between effect and commit. Assert the input, effect, saved position and independent group.
>
> **Search terms** · embedded KRaft, integration test, consumer restart
>
> [Reference](https://docs.spring.io/spring-kafka/reference/testing.html)
>
> [Related question KAFKA-023](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-023>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-050

Design an order-event pipeline for billing, inventory and analytics. What failures would you demonstrate before launch?

*Rank 50 · Operations and integration · Design · Hard*

> [!success]- Interview answer
>
> I’d define the business sequence before creating topics. Orders records a pending purchase and a durable reservation command. Inventory owns the stock decision. Once payment is verified, the workflow asks Inventory to finalize the original hold. Orders emits OrderConfirmed through an outbox keyed by order ID after both conditions are satisfied. Billing, Fulfilment and Analytics consume that fact in independent groups for invoicing, dispatch and reporting. Each protects its own effects, and a workflow owner reconciles missing outcomes.

> [!example]- Reasoning and worked example
>
> The relay sends confirmation E7 twice after losing an acknowledgement. Billing produces one invoice by business reference, and Fulfilment creates one dispatch job. Analytics rebuilds its view in isolation. If the hold expires before Inventory finalizes it, the workflow keeps the order out of the confirmation path and reconciles any captured payment. Track outstanding business steps separately from group lag.

> [!question]- Interviewer follow-ups
>
> **What failures would you demonstrate?** Lose a producer reply, restart a consumer after its database commit, inject a malformed event and test a broker outage with replicas.
>
> **How do you handle new consumers?** Check retained history and supported schemas, establish a start boundary and validate a side-effect-free replay.
>
> **What would block launch?** Duplicate invoices, oversold stock, silently skipped obligations or unowned recovery paths must be resolved.

> [!hint]- Quick revision
>
> Assign decision owners, preserve event identity, separate group progress and verify every required outcome.
>
> **Search terms** · order pipeline, domain events, idempotency, launch checks
>
> [Reference](https://kafka.apache.org/41/design/design/)
>
> [Related question KAFKA-005](<01 - Kafka and event-driven architecture Events and architecture.md#kafka-005>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)
