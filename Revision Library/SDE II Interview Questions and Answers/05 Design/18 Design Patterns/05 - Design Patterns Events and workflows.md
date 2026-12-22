# Design Patterns · Events and workflows

[Design Patterns interview index](<00 - Design Patterns Interview Index.md>)

[Rank 8 · PAT-031](#pat-031) · [Rank 15 · PAT-032](#pat-032) · [Rank 18 · PAT-033](#pat-033) · [Rank 27 · PAT-034](#pat-034) · [Rank 32 · PAT-035](#pat-035) · [Rank 36 · PAT-036](#pat-036) · [Rank 42 · PAT-037](#pat-037)

## PAT-031

How would you notify several listeners after an order is paid? What if one fails or runs twice?

*Rank 8 · Events and workflows · Design · Hard*

> [!success]- Interview answer
>
> Observer lets a publisher notify subscribers through a small callback contract. I’d emit an immutable paid event only once the payment transition commits. For local, best-effort reactions, isolate exceptions per listener and define who unsubscribes. When missing a receipt or ledger update is unacceptable, persist the delivery intent with the transition and retry consumers independently.

> [!example]- Reasoning and worked example
>
> A metrics listener fails before a receipt listener runs. For a local publisher, catch and record the first failure and continue. For reliable receipts, a worker reads a durable event and uses the payment ID as its delivery key. A crash between sending and recording completion needs recipient-side deduplication or reconciliation.

> [!question]- Interviewer follow-ups
>
> **Why not notify before committing?** A rollback would leave observers reacting to a payment that never completed.
>
> **Do listeners run in order?** Only if the dispatch contract promises it. Model required sequencing explicitly.
>
> **Will an async executor survive a process crash?** In-memory queued tasks can disappear.

> [!hint]- Quick revision
>
> Separate notification from delivery guarantees. Name the failure and retry owner.
>
> **Search terms** · Observer publisher listener outbox duplicate receipt
>
> [Reference](https://refactoring.guru/design-patterns/observer) · [Observer walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.19 - Design Pattern and System Design - Observer.md>)
>
> [Related question PAT-023](<04 - Design Patterns Structural patterns.md#pat-023>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-032

How would you build a request validation pipeline that stops on failure?

*Rank 15 · Events and workflows · Design · Medium*

> [!success]- Interview answer
>
> I’d define a handler contract that returns either success or a structured rejection. The coordinator invokes handlers in a deliberate order and stops at the first failure. That’s a short-circuiting Chain of Responsibility. A plain ordered list is sufficient when handlers do not need to manage their own successors.

> [!example]- Reasoning and worked example
>
> Check request shape, then access rights, then expensive inventory availability. A well-formed request from an unauthorized caller stops at access control. A test records exactly two handler invocations and verifies the inventory client was untouched. Always perform any mandatory access checks before revealing protected data.

> [!question]- Interviewer follow-ups
>
> **What if the UI needs all errors?** Collect independent format errors within one stage before moving to dependent checks.
>
> **Where should side effects go?** Reserve stock only after required validations pass and recheck availability atomically.
>
> **How do you stop a missing handler from allowing access?** Validate required stages at startup and default to denial if authorization cannot run.

> [!hint]- Quick revision
>
> State the order, stopping rule and effect of an omitted handler.
>
> **Search terms** · Chain of Responsibility validation short circuit ordering
>
> [Reference](https://refactoring.guru/design-patterns/chain-of-responsibility) · [Chain of Responsibility walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.13 - Design Pattern and System Design - Chain of Responsibility.md>)
>
> [Related question PAT-010](<02 - Design Patterns Behavior selection.md#pat-010>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-033

When would you represent an action as a Command instead of calling a method directly?

*Rank 18 · Events and workflows · Compare · Medium*

> [!success]- Interview answer
>
> A Command makes a request a first-class value that can be queued, logged, delayed or executed by a different component. I’d use a direct call when the work happens immediately and there is no need to retain intent. For durable execution, store explicit data and a versioned command type. The handler resolves live dependencies at execution time.

> [!example]- Reasoning and worked example
>
> A refund request records payment ID, amount in minor units and operation ID. A worker handles it later. If the worker crashes after the provider accepts the refund, the retried command carries the same ID so the handler can resolve the existing outcome.

> [!question]- Interviewer follow-ups
>
> **Is an event the same thing?** A command requests an action. An event reports a fact that already occurred.
>
> **Can I put a Java lambda on a durable queue?** Captured process state is a fragile persistence boundary. Store a stable message schema.
>
> **Must every command support undo?** No. Undo depends on whether the effect has a valid inverse.

> [!hint]- Quick revision
>
> Capture intent and identity when execution must be separated from the caller.
>
> **Search terms** · Command queue handler retry operation ID
>
> [Reference](https://refactoring.guru/design-patterns/command) · [Command walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.14 - Design Pattern and System Design - Command.md>)
>
> [Related question PAT-031](<05 - Design Patterns Events and workflows.md#pat-031>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-034

How does in-process Observer differ from publishing an event to a broker?

*Rank 27 · Events and workflows · Compare · Medium*

> [!success]- Interview answer
>
> Observer describes the relationship between a publisher and its listeners. An in-process implementation often calls listeners directly, sharing memory and a failure boundary. A broker moves delivery across that boundary and introduces serialization, acknowledgement, ordering and retention choices. I’d choose based on whether a consumer may be offline and whether losing an event is acceptable.

> [!example]- Reasoning and worked example
>
> A UI badge can update through a local callback and refresh from the model if a signal is missed. An invoicing service offline for an hour needs retained payment events and a way to resume. Publish from a durable outbox and make invoice creation unique per billable payment.

> [!question]- Interviewer follow-ups
>
> **Does local mean synchronous?** No. An executor can deliver asynchronously but still lose work on process failure.
>
> **Does a broker guarantee every side effect once?** A consumer can crash after writing and before acknowledging. Make repeated processing safe.
>
> **Where is ordering required?** Often per order or payment, which should determine the routing key.

> [!hint]- Quick revision
>
> Separate subscription structure from transport and delivery guarantees.
>
> **Search terms** · Observer event broker retention outbox replay
>
> [Reference](https://refactoring.guru/design-patterns/observer) · [Observer walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.19 - Design Pattern and System Design - Observer.md>)
>
> [Related question PAT-031](<05 - Design Patterns Events and workflows.md#pat-031>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-035

A form has controls that keep calling each other. Would you introduce a Mediator?

*Rank 32 · Events and workflows · Choose · Medium*

> [!success]- Interview answer
>
> I’d introduce a Mediator if controls need to know too much about one another. Each control reports a user action to a coordinator that computes the next form state and updates the relevant controls. Keep reusable field behavior local and separate business validation from UI coordination. For a single dependency a direct binding is simpler.

> [!example]- Reasoning and worked example
>
> Changing country clears an invalid province, updates postal formatting and disables submit until the address is valid. The mediator computes those changes together and renders them once. Programmatic field updates must not recursively fire the same user action or the form may loop.

> [!question]- Interviewer follow-ups
>
> **How is this different from Observer?** Observer distributes notifications. A mediator owns the rules for how peers interact.
>
> **What if province options load asynchronously?** Tag responses with the selected country or request version and ignore stale replies.
>
> **How do you avoid a huge mediator?** Separate independent form sections and extract pure transition functions.

> [!hint]- Quick revision
>
> Let controls report intent and one coordinator compute consistent peer updates.
>
> **Search terms** · Mediator form interactions callbacks state feedback loop
>
> [Reference](https://refactoring.guru/design-patterns/mediator) · [Mediator walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.17 - Design Pattern and System Design - Mediator.md>)
>
> [Related question PAT-031](<05 - Design Patterns Events and workflows.md#pat-031>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-036

Should every handler run or should the first match win? How would you model both behaviors?

*Rank 36 · Events and workflows · Trace · Medium*

> [!success]- Interview answer
>
> I’d ask whether the contract promises one responsible handler, a sequence of transformations or notifications to every subscriber. In a first-match chain, handlers pass an unhandled request onward and stop after one accepts it. A pipeline applies several ordered stages. Broadcasting is appropriate when independent observers all need the same fact.

> [!example]- Reasoning and worked example
>
> A support ticket should route to exactly one team. A fraud specialist claims disputed transactions before the general billing handler. After routing, the audit recorder and metrics listener should both see the resulting event. Reusing the exclusive chain for that event would silently skip one listener.

> [!question]- Interviewer follow-ups
>
> **What if nothing matches?** Return an explicit unhandled outcome or route to a documented fallback.
>
> **What if two handlers could claim the ticket?** Validate overlapping predicates or define deterministic precedence and test it.
>
> **Can a failed handler just pass the request on?** Only if failure is contractually safe to retry and earlier effects are known.

> [!hint]- Quick revision
>
> Decide cardinality and ordering first. Separate unhandled from failed.
>
> **Search terms** · Chain of Responsibility pipeline first match Observer
>
> [Reference](https://refactoring.guru/design-patterns/chain-of-responsibility) · [Chain of Responsibility walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.13 - Design Pattern and System Design - Chain of Responsibility.md>)
>
> [Related question PAT-032](<05 - Design Patterns Events and workflows.md#pat-032>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-037

Why does a long-running application retain discarded screens after they subscribe to events?

*Rank 42 · Events and workflows · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d trace the references from a long-lived publisher through its listener collection to the discarded screen. A listener that captures the screen keeps it reachable. Have subscribe return a registration handle and tie its cleanup to screen disposal. Define what happens to callbacks already queued when cancellation occurs.

> [!example]- Reasoning and worked example
>
> Open and close a settings screen 100 times. If the bus still has 100 callbacks, one change may update 100 invisible screens. Register once on activation and close the registration on disposal. A lifecycle test checks that listener count returns to baseline and a later event causes no screen update.

> [!question]- Interviewer follow-ups
>
> **Can I reconstruct the same lambda to unsubscribe?** Rely on the original handle or registered instance. An equivalent expression need not have the same identity.
>
> **Would weak references solve it?** They can drop needed listeners unexpectedly and do not define a precise delivery lifecycle.
>
> **What if a callback is in flight?** Check a disposed flag or generation on the UI thread before applying the update.

> [!hint]- Quick revision
>
> Follow the strong reference and give every subscription an explicit owner.
>
> **Search terms** · Observer listener leak unsubscribe lifecycle retention
>
> [Reference](https://refactoring.guru/design-patterns/observer) · [Observer walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.19 - Design Pattern and System Design - Observer.md>)
>
> [Related question PAT-031](<05 - Design Patterns Events and workflows.md#pat-031>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)
