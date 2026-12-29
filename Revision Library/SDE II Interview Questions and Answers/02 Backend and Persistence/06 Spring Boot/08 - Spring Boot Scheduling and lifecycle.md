# Spring Boot · Scheduling and lifecycle

[Spring Boot interview index](<00 - Spring Boot Interview Index.md>)

[Rank 37 · SPRING-048](#spring-048) · [Rank 45 · SPRING-049](#spring-049) · [Rank 50 · SPRING-050](#spring-050)

## SPRING-048

Five replicas run the same scheduled import. Compare fixed rate and fixed delay and prevent duplicate business effects.

*Rank 37 · Scheduling and lifecycle · Design · Medium*

> [!success]- Interview answer
>
> Fixed rate schedules starts against a cadence. Fixed delay measures from completion to the next start. Each replica can register its own trigger. I’d define a stable business key for the import and enforce durable claims and idempotent writes across nodes.

> [!example]- Reasoning and worked example
>
> A run starts at noon and finishes at 12:07. For a ten-minute interval the next fixed-rate target is 12:10 and fixed delay targets 12:17. Five replicas can all wake up. Have each try to insert a claim for supplier plus business date under a unique constraint. Only the winner proceeds. Record progress and allow takeover of expired claims with a generation number checked on writes so a stalled former owner cannot overwrite new work.

> [!question]- Interviewer follow-ups
>
> **Does one scheduler thread solve this?** It only constrains that scheduler instance.
>
> **What if the owner dies after writing rows?** Resume from durable progress and enforce per-record uniqueness to tolerate replay.
>
> **Can I assume overlapping fixed-rate executions?** No. Scheduler implementation, task duration and any async handoff determine actual overlap.

> [!hint]- Quick revision
>
> Cadence decides when to try. Durable ownership and idempotency decide what takes effect.
>
> **Search terms** · scheduled, fixed rate, fixed delay, distributed lock
>
> [Reference](https://docs.spring.io/spring-framework/reference/integration/scheduling.html)
>
> [Related question SPRING-038](<06 - Spring Boot Async, caching and HTTP clients.md#spring-038>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)

## SPRING-049

A Spring Batch import commits chunks of 100 and fails on record 237. What should restart process, and what if the writer called an external API?

*Rank 45 · Scheduling and lifecycle · Trace · Hard*

> [!success]- Interview answer
>
> Assuming ordered input, no skips and a restartable reader with a committed checkpoint, chunks 1–100 and 101–200 are durable. Failure on 237 rolls back the current chunk. Restart the failed job instance with the same identifying parameters and resume from 201. The exception location is not the recovery checkpoint.

> [!example]- Reasoning and worked example
>
> For a processor failure on 237, rows 201–236 may be processed again even if the chunk writer never ran. If a writer instead sent individual partner requests and failed on its 37th call, 36 calls may be confirmed. If the partner accepted record 237 but its reply was lost, all 37 effects may exist. Reconcile 237 by its original key before retrying, and reuse that key on every retry. A database rollback cannot retract them. Use a stable source-record key for downstream deduplication or stage requests transactionally in an outbox.

> [!question]- Interviewer follow-ups
>
> **What if I add a new identifying timestamp?** That usually creates another job instance and loses the intended restart position.
>
> **What state must survive?** Persist job metadata and the reader’s execution context, and keep the source order stable across attempts.
>
> **Can I skip record 237?** Only under an explicit skip policy with limits, a recorded reason and a reconciliation path.

> [!hint]- Quick revision
>
> Find the last committed chunk and inventory side effects outside that transaction.
>
> **Search terms** · Spring Batch, chunk, restart, JobInstance, checkpoint
>
> [Reference](https://docs.spring.io/spring-batch/reference/step/chunk-oriented-processing.html)
>
> [Related question SPRING-022](<03 - Spring Boot Proxies and transactions.md#spring-022>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)

## SPRING-050

A deployment terminates a service while it handles requests and background work. How would you coordinate graceful shutdown within a fixed deadline?

*Rank 50 · Scheduling and lifecycle · Design · Hard*

> [!success]- Interview answer
>
> I’d stop admitting new work, signal unready, allow routing changes to propagate, drain active requests and workers, then release shared resources. Coordinate those steps with the platform termination deadline. A graceful web server alone cannot guarantee that queued jobs finish.

> [!example]- Reasoning and worked example
>
> For a 45-second platform grace period, budget 5 seconds for routing, 20 for HTTP drain, 12 for workers and 8 for cleanup and margin. Stop polling before drain and keep dependencies alive until their users stop. Spring Boot 4 enables graceful web shutdown by default. The spring.lifecycle.timeout-per-shutdown-phase setting applies per phase, so confirm the sum of phase waits fits the platform budget. Check termination with one in-flight request and one blocked job. Observe the request result, exit time and restart behavior for the unfinished job.

> [!question]- Interviewer follow-ups
>
> **What if a task exceeds the deadline?** Save progress or leave a recoverable lease and make replay safe. Forced termination can skip cleanup.
>
> **Why not close the database first?** Draining requests and workers may still need it to commit or store their progress.
>
> **What if a pre-stop hook consumes ten seconds?** Include that time inside the platform budget and reduce remaining waits or increase the agreed grace period.

> [!hint]- Quick revision
>
> Stop intake, drain within a shared budget, close resources and recover abandoned work.
>
> **Search terms** · graceful shutdown, readiness, lifecycle phase, termination deadline
>
> [Reference](https://docs.spring.io/spring-boot/reference/web/graceful-shutdown.html)
>
> [Related question SPRING-044](<07 - Spring Boot Testing and diagnostics.md#spring-044>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)
