# Kafka recovery

[All connected interviews](<00 - Connected Interview Index.md>) · [Start here](<../00.00 - Start Here.md>) · [Round index](<../00.03 - Interview Round Index.md>)

A consumer processes one partition concurrently. Offset 41 finished, 42 wrote a credit before crashing and 43 finished. The group has no durable completion record for 42 outside the credit database.

## Turn 1 · Which offset can you safely commit before checking 42?

> [!example]- Evidence and worked response
>
> **Evidence** · Find the first unconfirmed offset in the contiguous sequence.
>
> **Decision** · While assigned the partition, I can commit 42 as the next offset to process if I have confirmed progress through 41. After a crash, the replacement starts from the group’s saved position. Advancing to 44 before checking 42 could skip an unresolved effect.
>
> **Go deeper** · [KAFKA-026](<../04 Services and Infrastructure/14 Kafka and event-driven architecture/04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-026>)

## Turn 2 · How do you handle the replay of 42?

> [!example]- Evidence and worked response
>
> **Evidence** · Compare the event ID with the credit ledger.
>
> **Decision** · Resolve the stable credit ID against a ledger record committed atomically with the balance change. If it exists with matching account and amount, acknowledge the record without crediting again. That same business guard protects a replay of 43, including republication under a different event ID.
>
> **Go deeper** · [KAFKA-023](<../04 Services and Infrastructure/14 Kafka and event-driven architecture/04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-023>)

## Turn 3 · A malformed record follows. Skip it?

> [!example]- Evidence and worked response
>
> **Evidence** · Determine whether later events require its state transition.
>
> **Decision** · For dependent balances I would pause the affected sequence and preserve the bad payload under controlled access. Quarantine and advance only with an explicit ordering and repair policy.
>
> **Go deeper** · [KAFKA-035](<../04 Services and Infrastructure/14 Kafka and event-driven architecture/05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-035>)

## Turn 4 · How will on-call verify recovery?

> [!example]- Evidence and worked response
>
> **Evidence** · Compare lag trend, oldest record age and business effects.
>
> **Decision** · Watch consumption exceed arrival, reconcile expected credits and confirm the quarantined case has an owner. A reset that hides lag without processing records would fail this check.
>
> **Go deeper** · [PROD-031](<../06 Cloud and Operations/24 Production Engineering and Troubleshooting/04 - Production Engineering and Troubleshooting Data and queues.md#prod-031>)

[Return to all interviews](<00 - Connected Interview Index.md>) · Next → [Cache failure](<08 - Cache failure.md>)
