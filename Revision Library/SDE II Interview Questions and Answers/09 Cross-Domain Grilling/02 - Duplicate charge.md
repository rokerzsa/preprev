# Duplicate charge

[All connected interviews](<00 - Connected Interview Index.md>) · [Start here](<../00.00 - Start Here.md>) · [Round index](<../00.03 - Interview Round Index.md>)

Order O8 shows two provider transactions, C1 and C2. Support suspects a duplicate debit. Refunds are separate external operations.

## Turn 1 · Do you refund immediately?

> [!example]- Evidence and worked response
>
> **Evidence** · Compare final states, amount, account and original intent.
>
> **Decision** · First distinguish a pending authorization from two settled captures. I would freeze automated compensation until the provider evidence is clear.
>
> **Go deeper** · [HLD-009](<../05 Design/20 High-Level Design/02 - High-Level Design Commerce and booking.md#hld-009>)

## Turn 2 · Both settled for one intent. How do you repair it?

> [!example]- Evidence and worked response
>
> **Evidence** · Find the canonical capture and prior refund records.
>
> **Decision** · Suppose reconciliation confirms C1 as the original capture. Keep it linked to O8. Check whether C2 already has a pending or completed refund before requesting one under a stable repair ID. If the response is lost, look up that repair before resubmitting.
>
> **Go deeper** · [PROJECT-033](<../07 Experience and Ownership/25 Project Deep Dive and Resume Defence/04 - Project Deep Dive and Resume Defence Correctness and recovery.md#project-033>)

## Turn 3 · Why did a local duplicate check fail?

> [!example]- Evidence and worked response
>
> **Evidence** · Trace two simultaneous readers before either committed.
>
> **Decision** · I would enforce scoped uniqueness at the database write and reuse a provider idempotency key. A local constraint cannot undo two independent external calls.
>
> **Go deeper** · [PROJECT-026](<../07 Experience and Ownership/25 Project Deep Dive and Resume Defence/04 - Project Deep Dive and Resume Defence Correctness and recovery.md#project-026>)

## Turn 4 · What does support tell the customer?

> [!example]- Evidence and worked response
>
> **Evidence** · Verify the refund reference and distinguish requested from settled.
>
> **Decision** · Report the confirmed duplicate and current reversal state. Give a next update time and follow the provider status through settlement before promising completion.
>
> **Go deeper** · [OWN-021](<../07 Experience and Ownership/26 Engineering Ownership and Behavioral Interviews/03 - Engineering Ownership and Behavioral Interviews Accountability and incidents.md#own-021>)

[Return to all interviews](<00 - Connected Interview Index.md>) · Next → [Seat booking](<03 - Seat booking.md>)
