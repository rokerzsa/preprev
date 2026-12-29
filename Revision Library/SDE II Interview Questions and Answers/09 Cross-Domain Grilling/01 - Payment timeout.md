# Payment timeout

[All connected interviews](<00 - Connected Interview Index.md>) · [Start here](<../00.00 - Start Here.md>) · [Round index](<../00.03 - Interview Round Index.md>)

Order O7 has a single payment intent P7. A provider can look up P7. The UI has no independent proof of capture.

## Turn 1 · When may checkout show paid?

> [!example]- Evidence and worked response
>
> **Evidence** · Which record confirms capture?
>
> **Decision** · I would keep payment pending until a verified capture for P7 is recorded. Before starting fulfillment, check the order’s other conditions, including a valid allocation when stock is involved.
>
> **Go deeper** · [HLD-009](<../05 Design/20 High-Level Design/02 - High-Level Design Commerce and booking.md#hld-009>)

## Turn 2 · Checkout calls its own annotated save method. Is the intent durable?

> [!example]- Evidence and worked response
>
> **Evidence** · Trace the proxy boundary and check committed rows.
>
> **Decision** · A direct self-call bypasses normal proxy interception. With no outer transaction I cannot assume the intended atomic boundary. I would commit the intent through a transactional collaborator before dispatch.
>
> **Go deeper** · [SPRING-014](<../02 Backend and Persistence/06 Spring Boot/03 - Spring Boot Proxies and transactions.md#spring-014>)

## Turn 3 · The provider captured P7 but the response disappeared. Retry?

> [!example]- Evidence and worked response
>
> **Evidence** · Look for P7 and compare account, amount and status.
>
> **Decision** · I would display pending, query the provider by P7 and record the confirmed capture. Creating a new intent could charge twice.
>
> **Go deeper** · [MS-017](<../04 Services and Infrastructure/13 Microservices/03 - Microservices Transactions and recovery.md#ms-017>)

## Turn 4 · The fulfillment consumer crashes after its database write. What survives?

> [!example]- Evidence and worked response
>
> **Evidence** · Check the effect record and committed offset.
>
> **Decision** · On replay I would use a unique fulfillment record for O7 in the same transaction as the business update. A repeat delivery finds that effect and can advance the offset.
>
> **Go deeper** · [KAFKA-023](<../04 Services and Infrastructure/14 Kafka and event-driven architecture/04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-023>)

## Turn 5 · Status reads now return 503 during rollout. Reverse payment?

> [!example]- Evidence and worked response
>
> **Evidence** · Identify the responder and healthy targets.
>
> **Decision** · I would restore the read path by pausing rollout and routing to healthy targets. A status outage gives no evidence for a refund.
>
> **Go deeper** · [PROD-021](<../06 Cloud and Operations/24 Production Engineering and Troubleshooting/03 - Production Engineering and Troubleshooting Traffic and releases.md#prod-021>)

## Turn 6 · Who closes O7?

> [!example]- Evidence and worked response
>
> **Evidence** · Compare provider captures, orders and fulfillment intents.
>
> **Decision** · I would assign reconciliation to the order owner and verify that the capture is reflected once. Check that O7 has either one valid fulfillment intent or a tracked recovery outcome, then give support the confirmed customer status.
>
> **Go deeper** · [PROJECT-033](<../07 Experience and Ownership/25 Project Deep Dive and Resume Defence/04 - Project Deep Dive and Resume Defence Correctness and recovery.md#project-033>)

[Return to all interviews](<00 - Connected Interview Index.md>) · Next → [Duplicate charge](<02 - Duplicate charge.md>)
