# Kafka and event-driven architecture · Delivery and recovery

[Kafka and event-driven architecture interview index](<00 - Kafka and event-driven architecture Interview Index.md>)

[Rank 5 · KAFKA-033](#kafka-033) · [Rank 8 · KAFKA-034](#kafka-034) · [Rank 12 · KAFKA-035](#kafka-035) · [Rank 18 · KAFKA-036](#kafka-036) · [Rank 20 · KAFKA-037](#kafka-037) · [Rank 25 · KAFKA-038](#kafka-038) · [Rank 31 · KAFKA-039](#kafka-039) · [Rank 38 · KAFKA-040](#kafka-040) · [Rank 44 · KAFKA-041](#kafka-041)

## KAFKA-033

What do at-most-once, at-least-once and exactly-once mean? Would Kafka prevent a duplicate payment?

*Rank 5 · Delivery and recovery · Compare · Medium*

> [!success]- Interview answer
>
> I’d first ask which effect we’re counting. At-most-once processing can skip a record after a crash if progress was committed first. At-least-once processing saves progress after the effect, allowing replay. Kafka transactions can make input offsets and Kafka output records commit together for a read-process-write pipeline with committed readers. An external payment provider needs its own duplicate protection and reconciliation.

> [!example]- Reasoning and worked example
>
> A consumer receives payment intent P7 at offset 42. It submits the charge, the provider commits and the worker dies before saving 43. Kafka can deliver 42 again. Resolve P7 against the provider and reuse the same key only within its supported contract. A Kafka transaction abort cannot reverse a payment already captured outside Kafka.

> [!question]- Interviewer follow-ups
>
> **Does producer idempotence prevent two application submissions?** Separate sends can be distinct records even with identical payloads.
>
> **Can exactly-once processing execute code more than once?** Yes. An aborted attempt can be retried while only one committed output becomes visible to committed readers.
>
> **What if the provider lacks deduplication?** Persist the intent and reconcile uncertain results before another charge. Escalate if the outcome cannot be established.

> [!hint]- Quick revision
>
> State the effect boundary, locate the crash window and protect any external write.
>
> **Search terms** · delivery semantics, Kafka transactions, external effect, payment
>
> [Reference](https://kafka.apache.org/41/design/design/)
>
> [Related question KAFKA-023](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-023>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-034

How do you publish OrderConfirmed reliably when the order is stored in a relational database?

*Rank 8 · Delivery and recovery · Design · Medium*

> [!success]- Interview answer
>
> I’d insert the order change and a uniquely identified OrderConfirmed outbox row in the same database transaction. A relay reads committed rows or the database change stream and sends the event keyed by order ID. Record progress only after successful publication. A crash after publication can lead to a second send, so each subscriber must protect its own business effect.

> [!example]- Reasoning and worked example
>
> Order O8 and event E7 commit together. The relay publishes E7 at offset 42 but dies before recording success. After restart it sends E7 again at offset 49. Billing stores E7 in an inbox and creates its invoice in one local transaction. Analytics uses its own processed-event record. Both can process E7 once independently.

> [!question]- Interviewer follow-ups
>
> **Could a Kafka producer transaction include the order database write?** Kafka’s transaction alone cannot atomically commit an unrelated SQL transaction.
>
> **Why preserve both order ID and event ID?** The order ID routes related changes together. The event ID identifies one occurrence across retries.
>
> **What if two relay workers publish different revisions out of order?** Serialize publication per order or validate source versions and repair missing transitions.

> [!hint]- Quick revision
>
> Commit locally, relay with a stable event ID and deduplicate independently at each sink.
>
> **Search terms** · outbox, change data capture, relay, duplicate delivery
>
> [Reference](https://microservices.io/patterns/data/transactional-outbox.html)
>
> [Related question KAFKA-023](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-023>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-035

One malformed event blocks a partition. When should you retry, quarantine or stop processing?

*Rank 12 · Delivery and recovery · Design · Medium*

> [!success]- Interview answer
>
> I’d first distinguish bad data from a temporary dependency failure. Retry transient failures with bounded backoff. If the same bytes cannot be decoded under a supported schema, preserve the record and diagnostic context for repair. Whether I advance the source offset depends on ordering requirements. If later changes depend on the failed update, pause that partition or isolate the affected key through a durable sequencing mechanism.

> [!example]- Reasoning and worked example
>
> At offset 42 a customer address change cannot be decoded. Offset 43 requests dispatch. Moving 42 to quarantine and immediately shipping 43 could use an old address. Stop dependent work, preserve the original topic, partition, offset, key, bytes and error category under restricted access, and resume after a verified repair. For independent telemetry, confirmed quarantine may be enough to continue.

> [!question]- Interviewer follow-ups
>
> **What if quarantine publication fails?** Keep the source position recoverable and alert. Do not record successful recovery prematurely.
>
> **Why might the listener never receive the event?** Deserialization can fail before the handler runs. Configure a consumer-side recovery path that retains the original bytes.
>
> **What if the schema registry is temporarily unreachable?** Treat dependency unavailability separately from permanently malformed data.

> [!hint]- Quick revision
>
> Classify the failure, preserve the record and decide whether overtaking is safe.
>
> **Search terms** · poison record, dead-letter topic, ordering, deserialization
>
> [Reference](https://docs.spring.io/spring-kafka/reference/kafka/annotation-error-handling.html)
>
> [Related question KAFKA-009](<02 - Kafka and event-driven architecture Partitions and ordering.md#kafka-009>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-036

How does a Kafka transaction combine consumed offsets and output records? What can a read_committed consumer see?

*Rank 18 · Delivery and recovery · Trace · Hard*

> [!success]- Interview answer
>
> For a Kafka-to-Kafka transformation I’d disable independent input commits and use a transactional producer. Initialize transactions, begin a transaction, write the output records and send the processed next offsets with the consumer group metadata through sendOffsetsToTransaction. Commit them together. A read_committed consumer skips aborted transaction records and cannot read beyond the stable boundary of an open transaction in that partition.

> [!example]- Reasoning and worked example
>
> The input group is at 42. Processing record 42 produces invoice event I7. Add I7 and input position 43 to one transaction. If it aborts, committed readers do not see that output and group recovery stays at 42. Reset the current consumer to the appropriate recovery position before retrying. After a successful transaction, I7 is committed and the group can resume at 43.

> [!question]- Interviewer follow-ups
>
> **Does abort automatically rewind the consumer’s local position?** No. Restore it explicitly or recover through reassignment using committed progress.
>
> **Does read_committed hide ordinary nontransactional records?** They can be returned once they are within the stable readable range.
>
> **Can I include sending an email here?** An external mail service does not participate in the Kafka transaction. Publish a durable request and make delivery duplicate-safe.

> [!hint]- Quick revision
>
> Commit output and next input offsets together. Recover local position after abort.
>
> **Search terms** · Kafka transaction, sendOffsetsToTransaction, read_committed, abort
>
> [Reference](https://kafka.apache.org/41/javadoc/org/apache/kafka/clients/producer/KafkaProducer.html)
>
> [Related question KAFKA-033](<05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-033>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-037

How would you replay six months of order events without resending customer emails?

*Rank 20 · Delivery and recovery · Design · Hard*

> [!success]- Interview answer
>
> I’d first check whether the required history exists for every partition. Time retention, size limits and compaction can remove earlier changes. Start an isolated consumer group against an explicit range, decode historical schemas and write only to a new projection. Disable external effects through separate handlers and permissions. Compare the rebuilt view with authoritative records and catch up live changes before switching reads.

> [!example]- Reasoning and worked example
>
> A six-month rebuild needs January through June. One partition starts in March, so resetting to earliest cannot recover January. Restore a verified snapshot with matching per-partition positions or obtain archived events. Rebuild into a separate table using a consumer identity without email access. Check counts, balances and the latest processed positions across all partitions.

> [!question]- Interviewer follow-ups
>
> **Why not rewind the production group?** It could delay current work and replay live side effects.
>
> **What if the historical event used a different field name?** Decode by schema version and map into a tested canonical representation.
>
> **How do you cut over without a gap?** Capture a boundary for each partition, verify coverage through it and continue applying subsequent records while routing reads to the new view.

> [!hint]- Quick revision
>
> Prove history exists, isolate the sink, suppress side effects and reconcile before cutover.
>
> **Search terms** · replay, backfill, retention, schema compatibility
>
> [Reference](https://kafka.apache.org/41/operations/basic-kafka-operations/)
>
> [Related question KAFKA-027](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-027>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-038

A field was renamed. How can old events and new consumers coexist during a replay?

*Rank 25 · Delivery and recovery · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d identify which schema wrote each event and test the reader against historical payloads. A rename can look like a removed field and a new field. Use a format-supported alias where appropriate or map both versions into one internal representation. While older consumers remain active, keep publishing the representation they require or version the stream. Test both directions and preserve schemas needed for replay.

> [!example]- Reasoning and worked example
>
> Version one has total_cents and version two calls it amount_minor. For a USD-only v1 contract, map 2500 to 2500 USD minor units. A new reader handles either spelling. During dual publication reject inconsistent values if both fields appear. If v1 lacked currency and no contract establishes it, stop that case for review instead of guessing.

> [!question]- Interviewer follow-ups
>
> **What does backward compatibility mean here?** A new reader can consume older writer data. Forward compatibility covers an old reader consuming newer data.
>
> **Does testing just the previous version cover six months?** Only if the compatibility policy and retained fixtures cover every relevant historical version.
>
> **Can a schema check detect a unit change?** Identical integer types can hide a semantic change. Assert business values on known examples.

> [!hint]- Quick revision
>
> Test old and new readers against retained writer versions and verify the meaning of values.
>
> **Search terms** · schema evolution, backward compatibility, forward compatibility, replay
>
> [Reference](https://avro.apache.org/docs/1.12.0/specification/)
>
> [Related question KAFKA-037](<05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-037>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-039

What is the difference between delete retention and log compaction? What does a tombstone do?

*Rank 31 · Delivery and recovery · Compare · Medium*

> [!success]- Interview answer
>
> Delete retention removes old log segments based on time or size. Compaction eventually removes superseded values for a key within a partition, preserving the latest state for reconstruction. A keyed record with a null value is a tombstone that represents deletion. It can itself disappear after the configured retention period and cleaning. Compaction runs asynchronously, so consumers can still encounter several versions.

> [!example]- Reasoning and worked example
>
> Customer C7 has values at offsets 5 and 9 and a tombstone at 15. A consumer applying all three removes C7. A fresh rebuild into an empty store can also be correct after cleaning removes all three. A stale store that already contains C7 and missed the tombstone may incorrectly retain it. Rebuild from a trustworthy baseline.

> [!question]- Interviewer follow-ups
>
> **Does compaction renumber offsets?** No. Removed records leave gaps.
>
> **Can a compacted topic provide every historical change?** No. Use retained history or an archive when every transition matters.
>
> **Can both policies apply?** Yes. With compaction and deletion, time or size cleanup can also remove old segments containing latest values.

> [!hint]- Quick revision
>
> Delete ages out segments. Compaction retains keyed state. A tombstone removes a key.
>
> **Search terms** · cleanup.policy, tombstone, delete.retention.ms, compaction
>
> [Reference](https://kafka.apache.org/41/design/design/)
>
> [Related question KAFKA-037](<05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-037>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-040

An event is delivered again under a different Kafka offset. How would you choose a deduplication key and retention window?

*Rank 38 · Delivery and recovery · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d first identify the effect that must happen once. Topic, partition and offset identify a particular log record. A stable event ID recognizes the same publication across offsets. A business intent ID protects an operation even if multiple events describe it. Scope the key to the tenant and effect owner, compare important payload fields and record the claim atomically with the local effect.

> [!example]- Reasoning and worked example
>
> A relay publishes event E7 for credit C9 at offsets 42 and 49. A repair tool later creates E8 for that same credit. Deduplicating E7 alone handles the first replay but misses E8. A unique ledger reference for C9 protects all three. A different amount under C9 is a conflict requiring review.

> [!question]- Interviewer follow-ups
>
> **How long should the key live?** Cover the longest permitted replay, outage and redrive horizon. Durable ledger uniqueness can outlive a short-lived event cache.
>
> **What if two legitimate credits share an order?** Assign distinct credit IDs. Using order ID alone would suppress valid operations.
>
> **What about external calls?** Carry the intent into a supported idempotency contract and reconcile uncertain responses.

> [!hint]- Quick revision
>
> Use coordinates for location, event IDs for publication and intent IDs for business uniqueness.
>
> **Search terms** · deduplication window, event ID, business idempotency
>
> [Reference](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)
>
> [Related question KAFKA-023](<04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-023>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)

## KAFKA-041

The dead-letter topic contains yesterday’s failures. How do you safely redrive them after a fix?

*Rank 44 · Delivery and recovery · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d group failed records by cause and confirm the deployed fix against representative original payloads. Select a bounded set of unresolved failures and preserve their original event IDs, keys, versions and source coordinates. Check whether newer state has overtaken them. Start with a small rate-limited redrive, verify actual effects and record each recovery outcome before increasing volume.

> [!example]- Reasoning and worked example
>
> Yesterday’s address revision 8 failed. Revision 9 is already active. Reapplying 8 as a current snapshot would revert the address, so verify whether 9 supersedes it. For a missing ledger credit, check its unique intent ID and apply only if absent. A successful republish alone does not prove that the consumer repaired the credit.

> [!question]- Interviewer follow-ups
>
> **Should I publish back to the original topic?** Only if every subscriber can safely see that replay. A targeted repair path can limit effects.
>
> **How do you avoid an endless quarantine loop?** Track recovery attempts and route repeated failures to an owner after a bounded limit.
>
> **How do you decide the repair rate?** Reserve capacity for live traffic and watch lag, errors and downstream saturation.

> [!hint]- Quick revision
>
> Fix the cause, preserve identity, check current state and verify the repaired effect.
>
> **Search terms** · dead-letter redrive, replay safety, repair rate
>
> [Reference](https://docs.spring.io/spring-kafka/reference/kafka/annotation-error-handling.html)
>
> [Related question KAFKA-035](<05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-035>) · [Return to ranked index](<00 - Kafka and event-driven architecture Interview Index.md>)
