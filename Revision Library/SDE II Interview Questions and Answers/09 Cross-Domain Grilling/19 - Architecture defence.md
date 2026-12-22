# Architecture defence

[All connected interviews](<00 - Connected Interview Index.md>) · [Start here](<../00.00 - Start Here.md>) · [Round index](<../00.03 - Interview Round Index.md>)

A finance team needs recoverable CSV exports. One worker group processes jobs. The system already owns a relational database. Analysts frequently close the browser.

## Turn 1 · Why change the synchronous path?

> [!example]- Evidence and worked response
>
> **Evidence** · Reproduce a disconnect before completion.
>
> **Decision** · Extending the timeout still leaves a disconnected analyst unable to recover the result. I would commit a job and expose a permission-checked history view.
>
> **Go deeper** · [PROJECT-018](<../07 Experience and Ownership/25 Project Deep Dive and Resume Defence/03 - Project Deep Dive and Resume Defence Architecture and tradeoffs.md#project-018>)

## Turn 2 · Why not start with Kafka?

> [!example]- Evidence and worked response
>
> **Evidence** · Count independent consumers and identify replay needs.
>
> **Decision** · A job table already supplies durable status for one worker group. I would start there and measure polling cost. Independent replay consumers could justify a stream later.
>
> **Go deeper** · [PROJECT-019](<../07 Experience and Ownership/25 Project Deep Dive and Resume Defence/03 - Project Deep Dive and Resume Defence Architecture and tradeoffs.md#project-019>)

## Turn 3 · How do two workers avoid taking the same job?

> [!example]- Evidence and worked response
>
> **Evidence** · Trace the claim transaction, lease and owner token.
>
> **Decision** · Claim eligible work in a short transaction, release database locks before generation and require the current token for publication. Recover expired claims explicitly.
>
> **Go deeper** · [SQL-033](<../02 Backend and Persistence/09 SQL/05 - SQL Transactions and locking.md#sql-033>)

## Turn 4 · The worker uploads twice. Did the design fail?

> [!example]- Evidence and worked response
>
> **Evidence** · Distinguish physical objects from committed publication.
>
> **Decision** · Two private objects may exist after recovery. I would verify only the winning reference is visible, then clean abandoned objects after checking no active attempt needs them.
>
> **Go deeper** · [PROJECT-028](<../07 Experience and Ownership/25 Project Deep Dive and Resume Defence/04 - Project Deep Dive and Resume Defence Correctness and recovery.md#project-028>)

## Turn 5 · Large jobs block smaller ones. Rewrite the system?

> [!example]- Evidence and worked response
>
> **Evidence** · Measure wait times by job size and saturation.
>
> **Decision** · I would test reserved capacity for short jobs, compare both classes against their deadlines and scale the design only if that smaller change fails.
>
> **Go deeper** · [PROJECT-023](<../07 Experience and Ownership/25 Project Deep Dive and Resume Defence/03 - Project Deep Dive and Resume Defence Architecture and tradeoffs.md#project-023>)

[Return to all interviews](<00 - Connected Interview Index.md>) · Next → [Resume verification](<20 - Resume verification.md>)
