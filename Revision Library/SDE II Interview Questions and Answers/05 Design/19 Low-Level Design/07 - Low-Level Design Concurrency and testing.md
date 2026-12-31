# Low-Level Design · Concurrency and testing

[Low-Level Design interview index](<00 - Low-Level Design Interview Index.md>)

[Rank 13 · LLD-044](#lld-044) · [Rank 19 · LLD-045](#lld-045) · [Rank 24 · LLD-046](#lld-046) · [Rank 31 · LLD-047](#lld-047) · [Rank 36 · LLD-048](#lld-048) · [Rank 42 · LLD-049](#lld-049) · [Rank 48 · LLD-050](#lld-050)

## LLD-044

When would you use synchronized, a concurrent map or a database constraint to protect an invariant?

*Rank 13 · Concurrency and testing · Compare · Medium*

> [!success]- Interview answer
>
> I’d identify every writer and which fields must change together. A synchronized method works when all callers share one owner. A concurrent map can serialize a short update for one key but does not make a sequence across keys atomic. A database constraint or conditional transaction is needed when independent processes must agree.

> [!example]- Reasoning and worked example
>
> Two JVMs each lock their own booking service and see a free seat. Both can pass local checks. A unique constraint on active show-seat ownership or a conditional update of the canonical seat row lets just one commit. The losing caller must turn that conflict into a business outcome.

> [!question]- Interviewer follow-ups
>
> **Can I use a concurrent map for two-seat booking?** Only with additional coordination that covers both keys.
>
> **Why avoid network calls inside compute?** They can block other updates and leave ambiguous external effects.
>
> **Does a unique constraint enforce expiry?** It enforces uniqueness. Time and legal transitions still need explicit logic.

> [!hint]- Quick revision
>
> Match one invariant to one authority covering every writer.
>
> **Search terms** · synchronized ConcurrentHashMap database unique constraint atomicity
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ConcurrentHashMap.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-009](<02 - Low-Level Design Reservations and parking.md#lld-009>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-045

How would you test a race condition without relying on sleeps?

*Rank 19 · Concurrency and testing · Diagnose · Hard*

> [!success]- Interview answer
>
> I’d coordinate threads at meaningful execution points using latches or barriers. A start gate makes contention possible. To reproduce a specific lost update in a deliberately broken version, pause both callers after reading and before writing. For the corrected implementation assert the invariant from outcomes and stored state, and bound test waits so deadlocks fail clearly.

> [!example]- Reasoning and worked example
>
> The seat program starts two tasks against one instance and checks exactly one non-null token. That checks the outcome under possible contention. One worker can still finish before the other reads. A stronger regression harness forces both reads in an unprotected implementation, then checks that the fixed code admits only one owner. In the broken fixture both read free, wait at a timed barrier and independently publish tokens. Expect two successes even though only one token remains stored. For the fixed version move the barrier before lock acquisition, then compare the one successful token with the stored hold. Avoid waiting for two parties inside an exclusive lock.

> [!question]- Interviewer follow-ups
>
> **Why avoid sleep?** Machine load changes scheduling and makes a timing assumption flaky.
>
> **How do you surface worker exceptions?** Collect futures with timeouts and propagate failures to the test thread.
>
> **Is one green run a proof?** No. Combine controlled histories with a reasoned argument about the atomic boundary.

> [!hint]- Quick revision
>
> Force the relevant interleaving, bound waits and verify final state plus results.
>
> **Search terms** · race test latch barrier deterministic concurrency invariant
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/CyclicBarrier.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-009](<02 - Low-Level Design Reservations and parking.md#lld-009>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-046

How do you persist an order change and notify listeners without losing an event after a crash?

*Rank 24 · Concurrency and testing · Design · Hard*

> [!success]- Interview answer
>
> I’d persist the state transition and a uniquely identified event record in the same local transaction. A relay reads committed outbox records and marks a row sent only after the broker confirms durable acceptance. Lose that reply in a test. The row must remain eligible for retry under the same event ID. If the relay crashes after publication, delivery can repeat. Consumers must make their business operation idempotent, ideally recording the event ID with the effect.

> [!example]- Reasoning and worked example
>
> Order 7 changes from pending to paid at version 4. The same commit adds event order7-paid-4. A crash before publication leaves a discoverable outbox row. A crash after publication but before marking can resend it. The invoice consumer’s unique paid-order constraint prevents a second invoice.
>
> If the invoice is the only effect and shares the order database, insert it in the payment transaction. When an independent invoicing service needs the event, switch new payments to outbox publication. Reconcile paid orders against existing invoices at cutover and retain the same unique paid-order key so a replay cannot invoice an older order twice.

> [!question]- Interviewer follow-ups
>
> **Why not call listeners inside the transaction?** A listener may produce an irreversible effect even if the transaction rolls back.
>
> **What if ordering matters?** Include aggregate versions and handle gaps or stale events explicitly.
>
> **How do you detect a stuck relay?** Monitor the oldest unpublished event and retry counts.

> [!hint]- Quick revision
>
> Commit the change and intent together. Expect repeated delivery at the next boundary.
>
> **Search terms** · transactional outbox persistence event replay idempotency
>
> [Reference](https://www.postgresql.org/docs/current/tutorial-transactions.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-032](<05 - Low-Level Design Notifications and scheduling.md#lld-032>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-047

A payment call times out while an order lock is held. How would you redesign the operation?

*Rank 31 · Concurrency and testing · Diagnose · Hard*

> [!success]- Interview answer
>
> I’d claim the payment attempt with a short guarded transition, persist the amount and operation identity, then release the lock before making the remote call. Apply the result only if it belongs to that attempt and the current state permits it. A timeout leaves the outcome unknown. A reconciler can query the provider and finish or compensate.

> [!example]- Reasoning and worked example
>
> A worker records PAYING with attempt A7 and releases the order. The provider takes five seconds to respond. During that interval another request can inspect the order and see A7 instead of blocking or charging again. If a callback confirms A7 first, the late response becomes a duplicate.

> [!question]- Interviewer follow-ups
>
> **Can I just unlock and call the provider?** Without recording the claim, another worker can start the same action.
>
> **What if the process dies before sending?** Recover outstanding claims with the same provider identity and check whether submission already happened.
>
> **How do you handle cancellation during payment?** Record cancellation intent and reconcile any successful charge through the allowed refund transition.
>
> **Can one payment key identify every financial effect?** Correlate by payment, but record captures and refunds by their own provider operation IDs. Replay capture C of 100 minor units twice, then request R1 for 40 and R2 for 60 in the same currency. Atomically reserve each refund against the remaining captured amount, counting pending and completed refunds. Expect one capture and two refund intents. Reject R3 for one more unit even if R2 is unresolved.

> [!hint]- Quick revision
>
> Persist intent under a short lock, call outside it and guard completion.
>
> **Search terms** · payment timeout critical section state transition idempotency
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/locks/Lock.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-046](<07 - Low-Level Design Concurrency and testing.md#lld-046>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-048

How would you introduce persistence behind an in-memory repository without changing domain behavior?

*Rank 36 · Concurrency and testing · Choose · Medium*

> [!success]- Interview answer
>
> I’d write the repository contract around business operations such as confirmIfHeld, including the required identity, deadline and expected version. Specify atomicity, missing records and conflict outcomes. A synchronized in-memory implementation can satisfy that contract in one process. The database implementation must enforce it through a conditional update or transaction at the store.

> [!example]- Reasoning and worked example
>
> A caller loads held seat B4 at version 7. Another process releases it and acquires version 8. A generic save of the old object can overwrite the new hold. A conditional confirm against version 7 and the old token changes zero rows. Both implementations should report the same conflict and preserve version 8.
>
> For a small live store, pause admissions and drain writers. Copy versions, hold identities and deadlines expressed on a shared time basis. If local ticks cannot be translated safely, let those holds expire under their original owner first. Compare state before enabling database writes. Once the database accepts changes, the frozen memory copy is stale and cannot be used for immediate rollback.

> [!question]- Interviewer follow-ups
>
> **Should a repository return a live mutable object?** Return an immutable snapshot or a managed object with explicit transaction semantics.
>
> **Can an in-memory fake prove database isolation?** No. Repeat conflict tests using separate real connections.
>
> **Who owns time?** Define which clock and decision instant both implementations must use, especially around lock waits.

> [!hint]- Quick revision
>
> Specify atomic behavior in the repository API and run the same conflict histories against both implementations.
>
> **Search terms** · repository contract optimistic concurrency persistence conditional update
>
> [Reference](https://www.postgresql.org/docs/current/transaction-iso.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-044](<07 - Low-Level Design Concurrency and testing.md#lld-044>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-049

Who owns the executor, connections and shutdown sequence in a machine-coding solution?

*Rank 42 · Concurrency and testing · Evaluate · Medium*

> [!success]- Interview answer
>
> I’d establish one lifecycle owner for resources created at startup. A component using an injected shared executor should not close it on its own. On shutdown stop new admissions and producers, allow accepted work to drain within a budget, request cancellation for remaining work and close dependencies after their users stop. Persist recoverable jobs before abandoning them.

> [!example]- Reasoning and worked example
>
> A scheduler and notification worker share a pool and database. Stop the scheduler first, reject new submissions and let the pool drain. If a send ignores interruption, record the unresolved attempt and avoid marking it successful. Closing the database first would prevent an accepted worker from recording completion.

> [!question]- Interviewer follow-ups
>
> **Does shutdownNow guarantee termination?** It attempts interruption and returns queued tasks that never began. Running tasks may continue.
>
> **Why use try-with-resources?** It scopes resources owned by the block even when execution throws. Shared resources belong to their creator.
>
> **What if the shutdown deadline is strict?** Use explicit timed termination waits and escalation instead of depending on an unbounded close.

> [!hint]- Quick revision
>
> Stop producers, drain consumers, then close dependencies. Record unfinished effects.
>
> **Search terms** · executor shutdown ownership awaitTermination AutoCloseable
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ExecutorService.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-033](<05 - Low-Level Design Notifications and scheduling.md#lld-033>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-050

What test suite would convince you that an in-memory implementation is correct beyond the happy path?

*Rank 48 · Concurrency and testing · Design · Medium*

> [!success]- Interview answer
>
> I’d state observable invariants and test examples, boundary times, invalid inputs, duplicate operations and specific races. For sequences of edits or cache operations I’d compare against a deliberately simple reference model using reproducible random seeds. Add failures at the boundaries between claiming, executing and recording work. Test persistence separately when it becomes part of the guarantee.

> [!example]- Reasoning and worked example
>
> Generate put, get and clock-advance operations for a cache of capacity two. The reference model uses a list ordered oldest first and filters expired entries explicitly. Compare returned values and future evictions after each step. With a five-tick lifetime, put A then B at zero, get A at two and put C at two. Expect oldest-first order B,A after the hit and A,C after eviction. Advance to five. Only C remains eligible. Replay the prefix on disposable copies for extra probes so test reads cannot change the next eviction. If a mismatch appears, retain the seed and shrink to the shortest reproducing history.

> [!question]- Interviewer follow-ups
>
> **What if two histories have different valid outcomes?** Check that the observed result fits an allowed serialization and respects completed operations.
>
> **Where do you test restart behavior?** Recreate the service from durable records and replay incomplete work against controlled dependencies.
>
> **What does code coverage miss?** Executing a line does not verify the invariant, timing boundary or allowed side effects.

> [!hint]- Quick revision
>
> Combine examples, model histories, forced conflicts and failure injection.
>
> **Search terms** · machine coding test plan model based testing concurrency invariants
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Random.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-045](<07 - Low-Level Design Concurrency and testing.md#lld-045>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)
