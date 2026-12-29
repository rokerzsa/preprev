# Notifications

[All connected interviews](<00 - Connected Interview Index.md>) · [Start here](<../00.00 - Start Here.md>) · [Round index](<../00.03 - Interview Round Index.md>)

A paid order should trigger one receipt and an optional push alert. The email provider supports request references. Marketing traffic shares worker capacity.

## Turn 1 · What gets committed with payment?

> [!example]- Evidence and worked response
>
> **Evidence** · Inspect transaction boundaries and pending publication records.
>
> **Decision** · Record the paid transition and a durable notification intent together. Dispatch after commit so a broker outage leaves recoverable work.
>
> **Go deeper** · [KAFKA-034](<../04 Services and Infrastructure/14 Kafka and event-driven architecture/05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-034>)

## Turn 2 · The relay publishes twice. Will users receive two emails?

> [!example]- Evidence and worked response
>
> **Evidence** · Inspect event identity, delivery state and provider reference.
>
> **Decision** · Give the receipt and optional push separate delivery identities. Claim each intended order, recipient, notification type and channel once. If a provider call times out, keep that send pending and look up its original reference if supported. Retry only after confirming non-acceptance or under a documented idempotency guarantee with the same key. Otherwise route it for reconciliation.
>
> **Go deeper** · [MS-023](<../04 Services and Infrastructure/13 Microservices/03 - Microservices Transactions and recovery.md#ms-023>)

## Turn 3 · A campaign floods the queue. What do you protect?

> [!example]- Evidence and worked response
>
> **Evidence** · Compare queue age by priority and worker allocation.
>
> **Decision** · Reserve capacity for receipts and limit campaign dispatch. Measure time to receipt against its target while keeping the optional queue bounded.
>
> **Go deeper** · [HLD-024](<../05 Design/20 High-Level Design/04 - High-Level Design Messaging and collaboration.md#hld-024>)

## Turn 4 · A permanently invalid address keeps retrying. What now?

> [!example]- Evidence and worked response
>
> **Evidence** · Classify the failure and inspect attempt history.
>
> **Decision** · Stop transient retries for permanent address errors, preserve a controlled failure record and allow a reviewed redrive after correction. Check that earlier successes are excluded.
>
> **Go deeper** · [AWS-035](<../06 Cloud and Operations/21 AWS and Cloud Fundamentals/05 - AWS and Cloud Fundamentals Messaging and events.md#aws-035>)

[Return to all interviews](<00 - Connected Interview Index.md>) · Next → [Hallucination](<16 - Hallucination.md>)
