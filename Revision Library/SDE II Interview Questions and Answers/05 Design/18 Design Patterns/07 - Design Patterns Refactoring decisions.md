# Design Patterns · Refactoring decisions

[Design Patterns interview index](<00 - Design Patterns Interview Index.md>)

[Rank 20 · PAT-044](#pat-044) · [Rank 33 · PAT-045](#pat-045) · [Rank 41 · PAT-046](#pat-046) · [Rank 47 · PAT-047](#pat-047) · [Rank 48 · PAT-048](#pat-048) · [Rank 49 · PAT-049](#pat-049) · [Rank 50 · PAT-050](#pat-050)

## PAT-044

How would you refactor a large conditional safely while shipping features?

*Rank 20 · Refactoring decisions · Design · Hard*

> [!success]- Interview answer
>
> I’d capture current observable behavior, isolate one branch behind a stable entry point and move it in small increments. Characterization tests establish what exists today. Confirm questionable behavior with the product owner before encoding it as a future requirement. I’d compare pure results in parallel and keep only one live side-effect path.

> [!example]- Reasoning and worked example
>
> A legacy checkout switch mixes fee calculation with charging. Extract the fee calculation first. Compare its old and new results for representative amounts, currencies and rounding boundaries without calling a provider twice. Route one method to the new calculator, monitor mismatches and keep a rollback option.

> [!question]- Interviewer follow-ups
>
> **What about existing bugs?** Document and fix them separately so intentional changes are distinguishable from refactor regressions.
>
> **When can you delete the old implementation?** After all traffic migrates, comparisons hold and the rollback window closes.
>
> **How do you avoid permanent feature flags?** Assign a cleanup condition and owner as part of rollout.

> [!hint]- Quick revision
>
> Freeze observable behavior, extract pure work and migrate one effect owner at a time.
>
> **Search terms** · refactor characterization test strangler migration shadow comparison
>
> [Reference](https://refactoring.guru/design-patterns/strategy) · [Strategy walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.21 - Design Pattern and System Design - Strategy.md>)
>
> [Related question PAT-011](<02 - Design Patterns Behavior selection.md#pat-011>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-045

What is wrong with using a global service locator to obtain every dependency?

*Rank 33 · Refactoring decisions · Evaluate · Medium*

> [!success]- Interview answer
>
> A global locator lets code obtain collaborators from anywhere, hiding what an object needs until a particular path runs. Tests can depend on global registration order and concurrent tests may interfere. I’d make stable dependencies constructor parameters and keep runtime selection behind a narrow typed registry passed explicitly to the caller.

> [!example]- Reasoning and worked example
>
> A refund service has an empty constructor but looks up a gateway and audit logger when a refund occurs. A missing gateway only fails on the first production refund. Wire both at startup. If merchants choose providers at runtime, inject a gateway selector that only resolves payment gateways.

> [!question]- Interviewer follow-ups
>
> **Is a dependency injection container a locator?** Code that repeatedly asks a global container for services is using it as one. Startup wiring can keep lookup outside application logic.
>
> **What about optional dependencies?** Represent absence explicitly or supply a defined no-op when safe.
>
> **What if there are ten constructor arguments?** Revisit cohesion before hiding the dependencies.

> [!hint]- Quick revision
>
> Make stable requirements visible. Confine dynamic lookup to a small explicit capability.
>
> **Search terms** · Service Locator global dependency constructor injection
>
> [Reference](https://refactoring.guru/design-patterns/singleton) · [Singleton walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.05 - Design Pattern and System Design - Singleton.md>)
>
> [Related question PAT-005](<01 - Design Patterns Design principles.md#pat-005>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-046

Which patterns are visible in Java I/O and collection APIs? How do you justify the names?

*Rank 41 · Refactoring decisions · Trace · Medium*

> [!success]- Interview answer
>
> BufferedInputStream illustrates Decorator because it accepts an existing input stream, remains usable as an input stream and adds buffering. A collection’s iterator illustrates Iterator because clients traverse elements without depending on array indexes or linked nodes. I’d justify a pattern by the collaboration it enables and state any behavior the wrapper changes.

> [!example]- Reasoning and worked example
>
> Wrap a file stream in a buffered stream and read one byte at a time. The wrapper can satisfy several reads from one underlying block. Closing the wrapper also closes the wrapped stream, so the caller must agree on ownership. A list and set both provide traversal, but clients still need to check their ordering contracts.

> [!question]- Interviewer follow-ups
>
> **Is InputStreamReader also a decorator?** It adapts a byte stream into a character reader, changing the interface and interpreting an encoding.
>
> **Does every wrapper implement Decorator?** A wrapper may instead translate an interface or control access.
>
> **Can I modify a collection while iterating?** Follow the iterator and collection contracts. Some iterators allow remove and others reject it.

> [!hint]- Quick revision
>
> Name the common interface, delegated operation and added behavior.
>
> **Search terms** · Java IO BufferedInputStream Decorator Iterator Adapter
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/io/BufferedInputStream.html) · [Decorator walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.09 - Design Pattern and System Design - Decorator.md>)
>
> [Related question PAT-040](<06 - Design Patterns State and traversal.md#pat-040>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-047

How would you test a design that combines a factory, several strategies and provider adapters?

*Rank 47 · Refactoring decisions · Design · Medium*

> [!success]- Interview answer
>
> I’d test the processor contract across implementations, factory selection for each supported configuration and adapters against representative provider messages. Then add a thin integration test using the real wiring with fake provider endpoints. I want to catch wrong choices, wrong translations and duplicated side effects without asserting every internal method call.

> [!example]- Reasoning and worked example
>
> A provider returns accepted with a reference but no settlement. Its adapter must return pending. A routing test verifies the merchant chooses that adapter. The assembled checkout test verifies the reference is retained, exactly one submission occurs and no paid receipt is issued. Also test an unknown provider status.

> [!question]- Interviewer follow-ups
>
> **Why not mock everything?** A mock returning a domain outcome cannot catch a broken translation from the vendor payload.
>
> **How do you keep tests repeatable?** Inject deterministic clocks, operation IDs and scripted responses.
>
> **What if provider contracts evolve?** Version fixtures and run compatibility checks against the supported provider contract.

> [!hint]- Quick revision
>
> Test the shared promise, routing, translation and one assembled business result.
>
> **Search terms** · contract tests factory Strategy Adapter wiring
>
> [Reference](https://refactoring.guru/design-patterns/adapter) · [Adapter walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.06 - Design Pattern and System Design - Adapter.md>)
>
> [Related question PAT-012](<02 - Design Patterns Behavior selection.md#pat-012>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-048

An engineer proposes six patterns for a two-rule feature. How would you review that design?

*Rank 48 · Refactoring decisions · Evaluate · Medium*

> [!success]- Interview answer
>
> I’d ask which requirement each abstraction protects and walk through two likely changes. If both rules share one calculation and vary only by a constant, a table plus a pure function is enough. Preserve tests and a clear boundary so a later behavioral difference has somewhere to go. I’d keep an abstraction that already removes a concrete failure or dependency.

> [!example]- Reasoning and worked example
>
> Shipping is ₹40 for standard and ₹80 for express. A table handles both. Adding ₹120 priority is one more entry. If express later requires a carrier quote, timeout handling and a fallback, extract a quote provider for that behavior. The fixed fees can still share one implementation.

> [!question]- Interviewer follow-ups
>
> **How do you compare the designs fairly?** Count change sites, invalid states, testing effort and runtime dependencies for the same scenarios.
>
> **Is the smallest implementation always best?** No. A boundary can be valuable immediately for external effects or invariants.
>
> **How would you document the decision?** Record the current assumption and the requirement that would justify revisiting it.

> [!hint]- Quick revision
>
> Make each abstraction earn its cost against a specific change.
>
> **Search terms** · overengineering simplicity Strategy design review
>
> [Reference](https://refactoring.guru/design-patterns/strategy) · [Strategy walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.21 - Design Pattern and System Design - Strategy.md>)
>
> [Related question PAT-011](<02 - Design Patterns Behavior selection.md#pat-011>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-049

A payment framework uses inheritance, flags and duplicated subclasses. How would you migrate without breaking existing integrations?

*Rank 49 · Refactoring decisions · Diagnose · Hard*

> [!success]- Interview answer
>
> I’d inventory observable behavior by provider, payment method and merchant policy. Put characterization tests around the public API, then keep that API as a compatibility facade. Extract one independent dimension at a time into collaborators. Keep legacy defaults explicit, migrate a small cohort first and ensure only one implementation submits any charge.

> [!example]- Reasoning and worked example
>
> Four providers and three fraud policies have produced twelve subclasses. Extract fraud checking behind a policy and isolate each vendor behind an adapter. The old subclass entry points delegate to the new combinations. Compare pure decisions on saved cases, then route one merchant through the new path with a rollback switch.

> [!question]- Interviewer follow-ups
>
> **What if a subclass overrides an undocumented hook?** Find real consumers and preserve or version the behavior before removing it.
>
> **Can both implementations run during migration?** Compare side-effect-free calculations, but choose exactly one charge path.
>
> **How do you know the split helped?** A fifth provider should require one adapter and wiring, with existing policy tests unchanged.

> [!hint]- Quick revision
>
> Preserve the public contract, separate dimensions and move one live effect path.
>
> **Search terms** · Bridge inheritance composition compatibility migration
>
> [Reference](https://refactoring.guru/design-patterns/bridge) · [Bridge walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.07 - Design Pattern and System Design - Bridge.md>)
>
> [Related question PAT-044](<07 - Design Patterns Refactoring decisions.md#pat-044>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-050

Design a checkout extension for a new provider that sometimes returns pending. Which abstractions need to change?

*Rank 50 · Refactoring decisions · Design · Hard*

> [!success]- Interview answer
>
> I’d first change the business contract if it assumes every charge is immediately paid or declined. Add a pending outcome with a stable attempt reference and define allowed transitions. A provider adapter translates its responses, a strategy registry routes attempts, and an application workflow owns durable status changes. A callback or reconciler can then resolve pending attempts safely.

> [!example]- Reasoning and worked example
>
> Attempt A7 receives accepted and is stored as pending. No paid receipt is sent. A verified provider notification later confirms payment. A conditional transition records paid and a receipt event together. A duplicate notification or concurrent poll sees the completed transition and creates no second event. A timeout with no confirmed provider response stays unresolved until reconciled.

> [!question]- Interviewer follow-ups
>
> **What if old clients only understand booleans?** Version the API or restrict rollout to compatible clients. Mapping pending to failure can induce another charge.
>
> **What if a late callback contradicts the recorded outcome?** Preserve the evidence and reconcile with the provider under explicit transition rules.
>
> **What would you demonstrate in a test?** Drive pending, confirmation, duplicate confirmation and an out-of-order update. Assert one paid transition and one receipt intent.

> [!hint]- Quick revision
>
> Evolve the outcome first, then route, translate and reconcile once per durable attempt.
>
> **Search terms** · checkout State Strategy Adapter pending idempotency workflow
>
> [Reference](https://refactoring.guru/design-patterns/state) · [State walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.20 - Design Pattern and System Design - State.md>)
>
> [Related question PAT-047](<07 - Design Patterns Refactoring decisions.md#pat-047>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)
