# Design Patterns · Design principles

[Design Patterns interview index](<00 - Design Patterns Interview Index.md>)

[Rank 2 · PAT-001](#pat-001) · [Rank 5 · PAT-002](#pat-002) · [Rank 10 · PAT-003](#pat-003) · [Rank 12 · PAT-004](#pat-004) · [Rank 14 · PAT-005](#pat-005) · [Rank 25 · PAT-006](#pat-006) · [Rank 39 · PAT-007](#pat-007)

## PAT-001

Can you explain all five SOLID principles through a single checkout feature?

*Rank 2 · Design principles · Explain · Easy*

> [!success]- Interview answer
>
> Single responsibility separates checkout orchestration from receipt formatting. Open-closed means I can register another processor without editing the checkout algorithm. Liskov substitution requires every processor to honor the same outcome contract. Interface segregation gives refund clients a separate capability. Dependency inversion makes checkout depend on a payment abstraction it owns so provider details depend on that contract.

> [!example]- Reasoning and worked example
>
> Suppose UPI can stay pending. A processor returning paid merely because the request was accepted breaks substitution. First evolve the shared outcome to include pending, then test every implementation against it. The receipt sender reacts only to confirmed payment.

> [!question]- Interviewer follow-ups
>
> **Does open-closed forbid editing a contract?** No. A new business outcome can require changing the abstraction itself.
>
> **Do I need five new classes?** Principles describe design pressures. Keep small cohesive behavior together.
>
> **How do you verify substitution?** Run the same success, rejection and ambiguous-outcome tests against each implementation.

> [!hint]- Quick revision
>
> Tie each SOLID principle to a change or a promise a caller relies on.
>
> **Search terms** · SOLID SRP OCP LSP ISP DIP checkout
>
> [Reference](https://refactoring.guru/design-patterns/strategy) · [Strategy walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.21 - Design Pattern and System Design - Strategy.md>)
>
> [Related question PAT-008](<02 - Design Patterns Behavior selection.md#pat-008>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-002

When would you favor composition over inheritance? What if a customer changes plans during checkout?

*Rank 5 · Design principles · Choose · Easy*

> [!success]- Interview answer
>
> Inheritance works when every subtype permanently honors the parent’s contract. I’d use composition for a plan because it can change independently of customer identity. A pricing service takes a selected policy and returns a quote. Once the customer accepts it, keep the price and policy version with that order so a later plan change cannot silently rewrite the agreement.

> [!example]- Reasoning and worked example
>
> A ₹1,000 basket gets a 10% premium discount, producing a ₹900 quote. The customer switches to a basic plan. New quotes can use ₹1,000. An accepted, unexpired quote stays ₹900 under the stated business rule. Replacing a policy is simpler than replacing a PremiumCustomer subclass and copying its history.

> [!question]- Interviewer follow-ups
>
> **What if plan changes must invalidate quotes?** Check the version before acceptance and ask the customer to approve the new quote.
>
> **Can inheritance still be useful?** A stable subtype with genuine substitutability can share implementation safely.
>
> **How would you test composition?** Apply two policies to the same basket and verify the stored quote stays unchanged.

> [!hint]- Quick revision
>
> Preserve identity, swap behavior and freeze the agreed result.
>
> **Search terms** · composition inheritance runtime policy quote snapshot
>
> [Reference](https://refactoring.guru/design-patterns/strategy) · [Strategy walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.21 - Design Pattern and System Design - Strategy.md>)
>
> [Related question PAT-008](<02 - Design Patterns Behavior selection.md#pat-008>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-003

A checkout class validates, charges and sends receipts. Where would you split it and what would stay together?

*Rank 10 · Design principles · Diagnose · Easy*

> [!success]- Interview answer
>
> I’d split along independent reasons to change. Product eligibility rules, provider integration and receipt formatting have different owners and failure modes. Checkout can stay responsible for sequencing them and choosing the next action. I would keep small private checks together when they change with exactly the same rule.

> [!example]- Reasoning and worked example
>
> A new receipt layout should affect the renderer alone. A vendor changing its timeout format belongs in the payment adapter. A requirement to hold shipment until confirmation changes the checkout workflow. If those edits still touch every class, the boundaries are probably leaking.

> [!question]- Interviewer follow-ups
>
> **Would every class become a service?** I’d keep these in one process unless deployment or scaling requirements justify separation.
>
> **Where does the transaction live?** Around a coherent local state change, with durable intent for later effects.
>
> **How would you test the split?** A rejected order must never call the processor, and a pending order must never send a paid receipt.

> [!hint]- Quick revision
>
> Group changes that travel together and leave orchestration visible.
>
> **Search terms** · SRP cohesion checkout orchestration separation of concerns
>
> [Reference](https://refactoring.guru/design-patterns/facade) · [Facade walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.10 - Design Pattern and System Design - Facade.md>)
>
> [Related question PAT-001](<01 - Design Patterns Design principles.md#pat-001>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-004

A payment processor can charge but throws on refund. Is that a substitution violation?

*Rank 12 · Design principles · Evaluate · Medium*

> [!success]- Interview answer
>
> I’d read the contract first. If every processor promises to refund a valid settled payment, a charge-only implementation that always throws breaks substitutability. If refund is explicitly optional, throwing might obey the documented contract but burdens callers. I’d split charge and refund capabilities so a refund workflow only accepts a supported implementation.

> [!example]- Reasoning and worked example
>
> A prepaid provider implements Charger. A card provider implements Charger and Refunder. Both can enter the payment registry, but only the latter can be registered as an automatic refund destination. Customer support handles prepaid reversals through a separately defined process.

> [!question]- Interviewer follow-ups
>
> **Is a declined refund a substitution failure?** A documented business rejection can be valid. Unsupported functionality is different.
>
> **Can an implementation strengthen a precondition?** Requiring extra conditions beyond what the caller was promised breaks substitution.
>
> **What should the shared tests assert?** Valid inputs, promised outcomes and side effects across all implementations.

> [!hint]- Quick revision
>
> Test the behavioral promise, then narrow the interface to the capability.
>
> **Search terms** · Liskov substitution interface segregation unsupported operation
>
> [Reference](https://refactoring.guru/design-patterns/adapter) · [Adapter walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.06 - Design Pattern and System Design - Adapter.md>)
>
> [Related question PAT-001](<01 - Design Patterns Design principles.md#pat-001>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-005

How does dependency inversion differ from dependency injection? Can you show both without Spring?

*Rank 14 · Design principles · Explain · Easy*

> [!success]- Interview answer
>
> Dependency inversion is about source dependencies. Checkout defines the capability it needs and a vendor implementation depends on that abstraction. Dependency injection is how an object receives its collaborators, for example through a constructor. A composition root can wire them with plain Java. Injecting a concrete SDK is still injection even though the business module remains coupled to that SDK.

> [!example]- Reasoning and worked example
>
> In the checkout example, Processor is defined beside checkout and accepts a domain Request. The main method supplies the registry. A production adapter can depend on both this interface and the vendor library. Checkout can compile in a module that has no vendor dependency.

> [!question]- Interviewer follow-ups
>
> **Does a container automatically produce inversion?** No. Examine the types imported by the business logic.
>
> **Why constructor injection?** Required dependencies are visible and can be validated at creation.
>
> **Should every value have an interface?** No. Concrete domain values usually express the contract more clearly.

> [!hint]- Quick revision
>
> Draw compile-time arrows, then show who constructs the collaborators.
>
> **Search terms** · dependency inversion dependency injection constructor port adapter
>
> [Reference](https://refactoring.guru/design-patterns/adapter) · [Adapter walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.06 - Design Pattern and System Design - Adapter.md>)
>
> [Related question PAT-008](<02 - Design Patterns Behavior selection.md#pat-008>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-006

A new discount needs edits in five services. Is that an open-closed principle problem?

*Rank 25 · Design principles · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d trace what changes in each service. If five implementations independently calculate the same discount, the business rule has multiple owners. Centralize its definition behind an appropriate policy or authoritative quote. If services merely display, audit or report the resulting amount, those responsibilities may legitimately change separately. Open-closed only helps around a real axis of variation.

> [!example]- Reasoning and worked example
>
> A new capped promotion used to require editing cart, checkout, receipt, analytics and refund calculations. Let pricing issue a quote containing the discount allocation and rule version. Checkout confirms it and the other consumers use the recorded allocation. A later refund then uses the original terms even if the promotion expired.

> [!question]- Interviewer follow-ups
>
> **Would you distribute a shared library?** It can suit local pure logic, but rolling upgrades may leave versions inconsistent.
>
> **Does one owner require a network service?** No. A module may be enough within one deployment.
>
> **What if a new discount changes the quote schema?** Evolve the contract compatibly and test old consumers.

> [!hint]- Quick revision
>
> Find duplicated decisions before adding extension points. Preserve the original decision for later use.
>
> **Search terms** · open closed principle pricing policy duplication quote version
>
> [Reference](https://refactoring.guru/design-patterns/strategy) · [Strategy walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.21 - Design Pattern and System Design - Strategy.md>)
>
> [Related question PAT-011](<02 - Design Patterns Behavior selection.md#pat-011>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-007

How do you decide whether two classes are tightly coupled? Does adding an interface always help?

*Rank 39 · Design principles · Evaluate · Medium*

> [!success]- Interview answer
>
> I look at what a caller has to know and what changes together. An interface can hide implementation details, but callers may still depend on a vendor’s error codes, units or call ordering. I’d trace one realistic change through the call sites and design a boundary that removes knowledge the consumer should not own.

> [!example]- Reasoning and worked example
>
> An interface exposes openSession, setCurrency, send and close in a required order. Every caller repeats the sequence and interprets code 17. A payment adapter can expose charge with a typed amount and outcome, own session cleanup and translate code 17 once. Separate operations remain appropriate if clients truly control a session.

> [!question]- Interviewer follow-ups
>
> **What is temporal coupling?** Operations must occur in a particular order to work correctly.
>
> **How do you detect semantic coupling?** Look for callers duplicating another component’s business rules or protocol assumptions.
>
> **Could a concrete type be preferable?** Yes, a stable value such as Money can communicate a precise contract without a second interface.

> [!hint]- Quick revision
>
> Check what callers must know, in what order and how many places change.
>
> **Search terms** · coupling cohesion temporal semantic interface Adapter
>
> [Reference](https://refactoring.guru/design-patterns/adapter) · [Adapter walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.06 - Design Pattern and System Design - Adapter.md>)
>
> [Related question PAT-005](<01 - Design Patterns Design principles.md#pat-005>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)
