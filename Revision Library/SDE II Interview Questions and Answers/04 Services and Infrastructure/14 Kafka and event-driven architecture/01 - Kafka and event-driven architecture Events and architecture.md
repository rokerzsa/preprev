# Kafka and event-driven architecture · Events and architecture

[Kafka and event-driven architecture interview index](<00 - Kafka and event-driven architecture Interview Index.md>)

[Rank 1 · KAFKA-001](#kafka-001) · [Rank 9 · KAFKA-002](#kafka-002) · [Rank 14 · KAFKA-003](#kafka-003) · [Rank 24 · KAFKA-004](#kafka-004) · [Rank 30 · KAFKA-005](#kafka-005) · [Rank 37 · KAFKA-006](#kafka-006) · [Rank 43 · KAFKA-007](#kafka-007) · [Rank 49 · KAFKA-008](#kafka-008)

## KAFKA-001

What makes Kafka a distributed log? Trace one order event from a producer to two independent subscribers.

*Rank 1 · Events and architecture · Trace · Easy*

> [!success]- Interview answer
>
> Kafka stores records in named topics split into partitions. Each partition is an ordered log hosted by brokers. A producer sends a record to the partition leader, which appends it at an offset. Followers replicate the log. Consumers fetch records and track progress separately for each group and partition. Reading a record leaves it available under the topic’s retention policy, so independent applications can process the same fact at different speeds.

> [!example]- Reasoning and worked example
>
> Orders publishes OrderConfirmed for O8 with key O8. The record lands in partition 2 at offset 42. Billing processes it and commits 43 for that partition. Analytics still has 42 committed and can fetch the same record later. Billing’s commit neither removes the event nor moves Analytics forward.

> [!question]- Interviewer follow-ups
>
> **Why call it distributed?** Different brokers can lead different partitions and hold replicas of others.
>
> **How would two billing workers share work?** Put them in one ordinary group so each partition has one assigned reader at a time.
>
> **Can a slow group always catch up?** Only while the needed history remains available. A group commit does not pin retained records.

> [!hint]- Quick revision
>
> One log per partition, one offset per position and independent progress per group.
>
> **Search terms** · topic, broker, partition, offset, retention
>
> [Reference](https://kafka.apache.org/41/getting-started/introduction/)
>
> [Related question KAFKA-024](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-024>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-002

When would you use Kafka instead of a work queue or a synchronous API?

*Rank 9 · Events and architecture · Choose · Easy*

> [!success]- Interview answer
>
> I’d use a synchronous API when the caller needs an immediate authoritative decision. A work queue suits distributing jobs across competing workers with acknowledgement and retry needs. Kafka is attractive when several applications independently need the same history, replay matters and partition-level ordering fits. I’d weigh those benefits against operating partitions, schemas, retention and consumer recovery.

> [!example]- Reasoning and worked example
>
> Checkout calls Inventory for a reservation decision. Once the order is confirmed, Kafka can deliver that fact to Billing, Analytics and Notifications using separate groups. A single pool rendering invoices could instead consume jobs from a queue if no one needs to replay the job history. The invoice store still protects against repeated work.

> [!question]- Interviewer follow-ups
>
> **Can Kafka distribute work too?** Yes. Members of one ordinary group divide partitions among themselves.
>
> **Can a queue support multiple subscribers?** Some systems route copies to multiple queues. Compare their actual retention and replay contracts.
>
> **When is Kafka unnecessary?** A low-volume operation with one caller and one immediate response may need only a service API.

> [!hint]- Quick revision
>
> Choose by decision timing, independent replay, ordering and operational cost.
>
> **Search terms** · Kafka versus queue, synchronous API, publish subscribe
>
> [Reference](https://kafka.apache.org/41/getting-started/introduction/)
>
> [Related question KAFKA-001](<01 - Kafka and event-driven architecture Events and architecture.md#kafka-001>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-003

How is an event different from a command? Model stock reservation and its outcome.

*Rank 14 · Events and architecture · Compare · Easy*

> [!success]- Interview answer
>
> A command asks a specific owner to perform an action that it may reject. An event records something that already happened and can interest several subscribers. I’d send ReserveStock to Inventory because it owns availability. Inventory validates the request, reserves locally if possible and emits StockReserved or StockReservationRejected. The workflow correlates that outcome to the original attempt.

> [!example]- Reasoning and worked example
>
> Order O8 requests two units under reservation intent R7. Inventory has one and records a rejection for R7. Orders uses that fact to stop payment. Analytics counts the shortage independently. A later purchase attempt needs its own intent so a delayed rejection for R7 cannot cancel a different reservation.

> [!question]- Interviewer follow-ups
>
> **Can both travel through Kafka?** Yes. The business meaning and intended handler distinguish them even on the same transport.
>
> **Does a producer acknowledgement mean the command succeeded?** It confirms publication according to the producer settings. Inventory must report the decision.
>
> **What belongs in the outcome?** Include the event ID, intent reference, business key, result and enough version information to handle late events.

> [!hint]- Quick revision
>
> Name commands as requests and events as facts. Correlate the decision with the intended operation.
>
> **Search terms** · domain event, command, correlation ID, ownership
>
> [Reference](https://kafka.apache.org/41/design/design/)
>
> [Related question KAFKA-001](<01 - Kafka and event-driven architecture Events and architecture.md#kafka-001>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-004

What belongs in a domain event? Would you send an order ID or a snapshot of the order?

*Rank 24 · Events and architecture · Design · Easy*

> [!success]- Interview answer
>
> I’d include a stable event ID, event type, schema version, entity ID, occurrence time and the facts consumers need from that moment. A source revision helps detect late updates. An ID-only notification is compact but requires a lookup that may return newer state or fail. A focused snapshot preserves historical meaning while increasing payload size and the responsibility to protect and evolve the data.

> [!example]- Reasoning and worked example
>
> Order O8 was confirmed for 2,500 cents in USD. The catalog price later changes to 3,000. Billing needs the accepted amount and currency from confirmation, so include them with the order reference. Analytics may need the product category. Neither subscriber automatically needs the buyer’s full address or unrelated account fields.

> [!question]- Interviewer follow-ups
>
> **Should every event contain a complete entity?** Include the stable facts required by the event contract. Full entities can leak internal structure and private data.
>
> **Is the Kafka key the event ID?** Often the order ID is the routing key and each change has a separate event ID.
>
> **When is ID-only appropriate?** A cache invalidation or a request to refresh the latest state may need only the reference and revision.

> [!hint]- Quick revision
>
> Preserve the facts that must survive time. Keep routing and occurrence identities distinct.
>
> **Search terms** · domain event, notification, event-carried state, payload
>
> [Reference](https://kafka.apache.org/41/getting-started/introduction/)
>
> [Related question KAFKA-003](<01 - Kafka and event-driven architecture Events and architecture.md#kafka-003>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-005

How would you coordinate a checkout through events without losing track of an incomplete saga?

*Rank 30 · Events and architecture · Design · Medium*

> [!success]- Interview answer
>
> I’d give the checkout a durable workflow ID and persist the expected next outcome, deadline and completed operations. Inventory and Payments publish facts from their own committed state. The workflow owner correlates those facts, rejects duplicate transitions and triggers recovery when a deadline passes. Choreography distributes reactions, but someone still needs to own unresolved business outcomes and provide a status view.

> [!example]- Reasoning and worked example
>
> Order O8 receives StockReserved for hold H7. No payment result arrives before the deadline. The recovery worker checks payment intent P7. If capture is verified, ask Inventory to finalize H7 with an atomic hold and expiry check and confirm O8 after it returns the durable allocation. If stock was reassigned, request one refund and track its completion.

> [!question]- Interviewer follow-ups
>
> **Why keep an attempt ID as well as an order ID?** A late result from an earlier attempt must not complete the current one.
>
> **How do you persist the next command safely?** Save workflow state and an outbox entry in the same local transaction.
>
> **What would you alert on?** Age of unresolved steps, overdue holds and compensation failures, even when consumer lag is low.

> [!hint]- Quick revision
>
> Correlate facts to one attempt, persist deadlines and assign recovery ownership.
>
> **Search terms** · event choreography, saga timeout, reconciliation
>
> [Reference](https://microservices.io/patterns/data/saga.html)
>
> [Related question KAFKA-034](<05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-034>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-006

Does using Kafka mean you have event sourcing? What is the source of truth in each design?

*Rank 37 · Events and architecture · Compare · Easy*

> [!success]- Interview answer
>
> Kafka is infrastructure for storing and distributing records. Event sourcing is a choice to make the accepted sequence of domain changes the authoritative history from which state is reconstructed. An ordinary service can own current state in SQL and publish integration events through Kafka. That alone does not guarantee those events are complete enough to reconstruct the service.

> [!example]- Reasoning and worked example
>
> An Orders table contains accepted price, address and cancellation state, but its public topic only publishes OrderConfirmed. Replaying that topic cannot reconstruct a later address correction. In an event-sourced design the authoritative history would also contain the correction and cancellation, with ordering, version handling and a durable retention strategy.

> [!question]- Interviewer follow-ups
>
> **Is a snapshot allowed in event sourcing?** Yes. A trusted snapshot plus subsequent events can accelerate reconstruction.
>
> **Can a compacted state topic replace the full history?** It can rebuild latest values but can discard intermediate transitions.
>
> **How do you avoid repeating payments on rebuild?** Recreate projections through side-effect-free handlers with external actions disabled.

> [!hint]- Quick revision
>
> Ask what is authoritative and whether replay can reconstruct every required change.
>
> **Search terms** · event sourcing, integration events, source of truth
>
> [Reference](https://martinfowler.com/eaaDev/EventSourcing.html)
>
> [Related question KAFKA-037](<05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-037>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-007

How would you decide between a shared topic and separate topics for different event types or tenants?

*Rank 43 · Events and architecture · Design · Medium*

> [!success]- Interview answer
>
> I’d group events when consumers need a shared per-key sequence and the events have compatible access, retention, throughput and ownership requirements. Separate topics make sense when permissions, cleanup rules or operational lifecycles differ. A topic per tenant can simplify some isolation requirements but multiplies partitions, policies and monitoring. I’d estimate that cost before choosing the granularity.

> [!example]- Reasoning and worked example
>
> OrderCreated and OrderCancelled can share an order lifecycle topic keyed by order ID so subscribers see the append sequence. Restricted payment evidence needs a narrower audience and different retention. Keep it separate and publish only a safe payment status reference to order consumers. A shared topic key by itself cannot restrict which records a reader can fetch.

> [!question]- Interviewer follow-ups
>
> **Can consumers just filter private records after reading?** That already exposes the data. Enforce access before delivery.
>
> **What ordering is lost with separate topics?** There is no single combined partition sequence across them. Correlate by intent and source version.
>
> **Why avoid a single catch-all topic?** Unrelated consumers absorb extra traffic and become coupled to incompatible schemas and retention.

> [!hint]- Quick revision
>
> Share only when ordering, audience and lifecycle align. Count the cost of isolation.
>
> **Search terms** · topic design, tenant isolation, retention, ordering
>
> [Reference](https://kafka.apache.org/41/operations/basic-kafka-operations/)
>
> [Related question KAFKA-003](<01 - Kafka and event-driven architecture Events and architecture.md#kafka-003>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-008

A subscriber silently stops reacting to a new event type. How would you distinguish schema, routing and handler failures?

*Rank 49 · Events and architecture · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d follow one expected event through each observable boundary. Check the source transaction and publisher acknowledgement, then locate the topic, partition and offset. Verify the subscriber’s cluster, subscription and group progress. Inspect decoding, event-type routing, recovery records and the durable business effect. A group can look caught up while silently skipping an unknown event type.

> [!example]- Reasoning and worked example
>
> Event E7 is present on orders partition 2 at offset 42. The subscriber has committed 50. Its decoder accepts the envelope, but the dispatcher only knows OrderCreated and quietly ignores OrderConfirmed. Add a handler or explicit unsupported-type policy, replay E7 through an isolated repair path and verify one invoice.

> [!question]- Interviewer follow-ups
>
> **Does commit 50 prove that the handler ran?** No. It records progress and can include skipped or incorrectly acknowledged work.
>
> **What if the group is still at 42?** Inspect repeated failures, paused partitions and assignment before assuming routing is wrong.
>
> **What would catch this earlier?** Contract fixtures for new event types, unknown-type counters and reconciliation between source events and downstream effects.

> [!hint]- Quick revision
>
> Trace one ID from source to broker, group, decoder, handler and committed effect.
>
> **Search terms** · subscriber diagnosis, schema evolution, silent skip
>
> [Reference](https://kafka.apache.org/41/operations/monitoring/)
>
> [Related question KAFKA-046](<06 - Kafka and event-driven architecture Operations and integration.md#kafka-046>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)
