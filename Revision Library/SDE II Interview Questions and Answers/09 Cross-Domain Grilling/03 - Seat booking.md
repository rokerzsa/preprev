# Seat booking

[All connected interviews](<00 - Connected Interview Index.md>) · [Start here](<../00.00 - Start Here.md>) · [Round index](<../00.03 - Interview Round Index.md>)

Seat A7 for one show has a two-minute hold. Two buyers see it available. A payment can finish after expiry.

## Turn 1 · Where do you decide the winner?

> [!example]- Evidence and worked response
>
> **Evidence** · Identify authoritative seat state and affected row count.
>
> **Decision** · Browse results can lag. A conditional write at the booking store must acquire the show and seat for one hold token. A loser refreshes availability.
>
> **Go deeper** · [HLD-008](<../05 Design/20 High-Level Design/02 - High-Level Design Commerce and booking.md#hld-008>)

## Turn 2 · What does the object enforce?

> [!example]- Evidence and worked response
>
> **Evidence** · Exercise two contenders and a stale token.
>
> **Decision** · I would model available, held and booked states. Confirm requires the authenticated hold owner, the current token and a deadline that has not passed at the store’s decision time. Persist the check and transition atomically across instances.
>
> **Go deeper** · [LLD-009](<../05 Design/19 Low-Level Design/02 - Low-Level Design Reservations and parking.md#lld-009>)

## Turn 3 · The first hold expires and payment arrives after reassignment. Who gets A7?

> [!example]- Evidence and worked response
>
> **Evidence** · Check the current hold, authoritative time and capture ID.
>
> **Decision** · The stale token cannot displace the second buyer. Record the late capture for reconciliation and arrange compensation if it settled.
>
> **Go deeper** · [MS-018](<../04 Services and Infrastructure/13 Microservices/03 - Microservices Transactions and recovery.md#ms-018>)

## Turn 4 · How do you prove safety?

> [!example]- Evidence and worked response
>
> **Evidence** · Force both acquisition orders and delayed confirmation.
>
> **Decision** · I would run concurrent requests on separate connections and assert at most one confirmed booking. Then inject late payment and verify the losing buyer has a tracked resolution.
>
> **Go deeper** · [SPRING-021](<../02 Backend and Persistence/06 Spring Boot/03 - Spring Boot Proxies and transactions.md#spring-021>)

[Return to all interviews](<00 - Connected Interview Index.md>) · Next → [Employee search](<04 - Employee search.md>)
