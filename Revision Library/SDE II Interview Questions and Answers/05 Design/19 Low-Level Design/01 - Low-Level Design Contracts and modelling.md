# Low-Level Design · Contracts and modelling

[Low-Level Design interview index](<00 - Low-Level Design Interview Index.md>)

[Rank 4 · LLD-001](#lld-001) · [Rank 12 · LLD-002](#lld-002) · [Rank 14 · LLD-003](#lld-003) · [Rank 18 · LLD-004](#lld-004) · [Rank 23 · LLD-005](#lld-005) · [Rank 30 · LLD-006](#lld-006) · [Rank 38 · LLD-007](#lld-007) · [Rank 47 · LLD-008](#lld-008)

## LLD-001

You have 45 minutes for a machine-coding round. How do you take a vague requirement to working code?

*Rank 4 · Contracts and modelling · Explain · Easy*

> [!success]- Interview answer
>
> I’d clarify the two or three operations the interviewer will exercise, the state each owns and the most important invariant. I’d agree on one process or shared storage, supported inputs and observable failures. Then I’d implement a thin end-to-end path and run it early. I’d keep time for a changed requirement, boundary cases and a complexity discussion.

> [!example]- Reasoning and worked example
>
> For a 45-minute seat exercise I’d spend five minutes on hold and confirm semantics, five on the API and state, twenty implementing, ten testing race and deadline cases and five discussing persistence. A first demonstration can be as small as hold B4, reject the second owner and confirm the first. For the deadline test inject a `LongSupplier` for monotonic ticks. In separate runs with expiry at tick 10, expect confirmation at 9 to succeed and at 10 to fail without allocating the seat.
>
> **Change the deployment.** In one process, serialize hold and confirm on the same seat map. Give two instances private maps and both can accept B4. Keep the API, move the guarded transition to one shared store and run the same two-owner race through different instances. Require exactly one winner while the hold is live.

> [!question]- Interviewer follow-ups
>
> **What would you leave out?** A web server, payment SDK and database when the agreed scope is a single-process model.
>
> **What if priorities change halfway?** Keep the working path, restate the new invariant and update one failing test first.
>
> **How do you make decisions visible?** Explain the alternatives at the point where the implementation commits to one.
>
> **What would you cut if the interviewer takes ten minutes for questions?** Keep a working happy path and one passing test that rejects an invalid boundary input. Defer the second allocation strategy and explain where it plugs in.

> [!hint]- Quick revision
>
> Agree on scope, demonstrate one complete operation and test the first conflicting action.
>
> **Search terms** · machine coding requirements invariant time management
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/function/LongSupplier.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-009](<02 - Low-Level Design Reservations and parking.md#lld-009>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-002

What would you put in a UML class diagram and a sequence diagram for booking a seat?

*Rank 12 · Contracts and modelling · Explain · Easy*

> [!success]- Interview answer
>
> A class diagram shows the static ownership needed to protect state, including multiplicity. A sequence diagram shows who receives a command, where the conditional update happens and which response follows. I’d draw the smallest model that explains the invariant. I avoid adding controllers and database tables unless they matter to the question.

> [!example]- Reasoning and worked example
>
> Class view in UML text form, with the diamond marking composition.
>
> ~~~text
> Show 1 ◆── 1..* ShowSeat
> ShowSeat 1 ── 0..1 ActiveHold
> ShowSeat 1 ── 0..1 Booking
>
> An active hold and a confirmed booking are mutually exclusive for one ShowSeat. The diagram shows their individual limits. The confirmation transition enforces the combined rule.
> {active hold and booking are mutually exclusive}
> ~~~
>
> Sequence for confirmation.
>
> ~~~text
> Buyer → BookingService → SeatStore.confirm(showSeat, owner, token)
>   alt owner and live token match → atomically replace hold with booking → return booking ID
>   else owner mismatch or stale token → no change → return safe denial or conflict
> ~~~
>
> **Ask how many seats one booking covers.** Keep the diagram for single-seat sales. For an all-or-nothing pair, give a booking two seat lines, each pointing to a distinct ShowSeat. Lock both seats in stable ID order and check both holds before committing either change in the same transaction. A stale second token must leave the first hold untouched.

> [!question]- Interviewer follow-ups
>
> **Why model ShowSeat separately?** The same physical seat has independent availability for each show.
>
> **Does the diagram alone enforce exclusivity?** The transition code and storage constraints enforce it.
>
> **Where would you show a payment timeout?** In an alternative sequence branch that leaves the attempt pending.

> [!hint]- Quick revision
>
> Draw ownership and multiplicity first, then trace one success and one failure.
>
> **Search terms** · UML class sequence diagram multiplicity composition
>
> [Reference](https://www.omg.org/spec/UML/2.5.1/) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-009](<02 - Low-Level Design Reservations and parking.md#lld-009>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-003

Which parts of a booking system are entities, value objects and services?

*Rank 14 · Contracts and modelling · Choose · Easy*

> [!success]- Interview answer
>
> An entity keeps its identity as its attributes change. A booking stays the same booking when confirmed. A value object is defined by its contents, such as a seat coordinate or an amount and currency. A service coordinates operations that need multiple collaborators. The booking still owns its legal transitions.

> [!example]- Reasoning and worked example
>
> Two bookings can both cost ₹500 and remain distinct because their booking IDs differ. Two Money values of 50,000 paise in INR are interchangeable. A booking service obtains the current hold and invokes confirmation, while the state owner checks that the token is live.

> [!question]- Interviewer follow-ups
>
> **Can a seat be a value and an entity?** A row and number can be a value. Availability for that coordinate at a particular show has a lifecycle.
>
> **Should mutable status participate in hash identity?** Changing a hash key after insertion can break lookup. Prefer stable identifiers.
>
> **Where does time come from?** Supply a clock or a trusted decision timestamp to keep rules testable.

> [!hint]- Quick revision
>
> Ask what survives change, what is interchangeable and what coordinates the use case.
>
> **Search terms** · entity value object service identity equality
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Record.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-002](<01 - Low-Level Design Contracts and modelling.md#lld-002>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-004

How would you design a public API that distinguishes invalid requests, business conflicts and infrastructure failures?

*Rank 18 · Contracts and modelling · Design · Medium*

> [!success]- Interview answer
>
> I’d make common business outcomes explicit in the API. Reject malformed input before a side effect, return a typed conflict for an unavailable seat and distinguish a known infrastructure failure from a write whose outcome is unknown. Return a stable operation ID when the caller may need to reconcile. Keep provider exceptions inside the boundary.

> [!example]- Reasoning and worked example
>
> Have the caller persist key K before sending. Scope K to caller and operation and bind it to the intended inputs. A negative hold duration fails validation. A live hold belonging to another buyer returns unavailable. If checkout fails before the first transaction starts, report a temporary failure with no write from that attempt. Retry within budget using K. If the database connection drops after a commit request, an attempt lookup may reveal a successful booking. A client that interprets every exception as a failed reservation could create duplicates. Drop a successful reply in a test. An authorized retry of the same intent under K within retention must recover one booking ID and leave one booking row.

> [!question]- Interviewer follow-ups
>
> **Why avoid a single boolean?** It hides whether to fix input, choose a different seat or check an existing result.
>
> **Are exceptions forbidden?** No. Unexpected technical failures can propagate to a boundary that maps them deliberately.
>
> **How do you keep APIs testable?** Specify the state left behind and the retry rule for each outcome.

> [!hint]- Quick revision
>
> Report what happened, what changed and what the caller can safely do next.
>
> **Search terms** · API typed result conflict exception ambiguous outcome
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Exception.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-011](<02 - Low-Level Design Reservations and parking.md#lld-011>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-005

When would you use a Java record, an enum, a sealed hierarchy or a regular class in LLD?

*Rank 23 · Contracts and modelling · Compare · Easy*

> [!success]- Interview answer
>
> I’d use a record for a value whose components define equality, an enum for a small fixed set of labels, a sealed hierarchy for alternatives with different data and a class for a long-lived owner that controls mutation. I’d put validation at construction and make state changes pass through named operations.

> [!example]- Reasoning and worked example
>
> A SeatKey record holds show and seat IDs. A seat owner class stores a state. Available needs no data, Held requires an owner and deadline, and Booked requires a booking ID. A sealed interface with those variants avoids a single nullable tuple that can claim to be booked without a booking ID.

> [!question]- Interviewer follow-ups
>
> **When is an enum enough?** When all states share the same representation or only the label matters.
>
> **Does a record validate its inputs automatically?** No. Its constructor must enforce domain constraints.
>
> **How does a sealed type help extension?** Exhaustive switches can reveal operations that need to handle a newly permitted variant.
>
> **Can two records with identical byte arrays compare unequal?** Separate arrays use identity equality by default. Use an immutable content value and test equality and hash codes across two independently decoded requests.

> [!hint]- Quick revision
>
> Model equality, legal alternatives and ownership separately.
>
> **Search terms** · Java 21 record enum sealed class domain modelling
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Record.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-003](<01 - Low-Level Design Contracts and modelling.md#lld-003>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-006

How would you decide which classes own rules and which belong in a service layer?

*Rank 30 · Contracts and modelling · Evaluate · Easy*

> [!success]- Interview answer
>
> I’d put a rule beside the state needed to enforce it. A domain object validates its own transitions. An independently changing calculation belongs in a policy. An application service coordinates repositories, clocks and external calls. I’d avoid exposing setters that let a caller assemble a state the domain would reject.

> [!example]- Reasoning and worked example
>
> A parking ticket accepts one close operation after payment. For one fixed rate, a pure ticket method can quote the fee. Extract a fee policy when weekday and weekend plans change independently, using the plan agreed at entry and the exit time. The exit service loads the ticket and quote, verifies payment for that ticket and amount, then persists the guarded close against the expected ticket version. Test that a quote alone leaves the ticket open and two exits with the same payment close it once.

> [!question]- Interviewer follow-ups
>
> **What if a rule spans several objects?** Give it an explicit coordinating operation and a transaction that covers all affected state.
>
> **What is wrong with a service doing every check?** Other callers may bypass the checks by manipulating the exposed objects.
>
> **How would you test the split?** Test the entity and policy as pure decisions, then use integration tests for workflow and persistence.

> [!hint]- Quick revision
>
> Assign rules to state owners, calculations to policies and I/O to coordinators.
>
> **Search terms** · domain model responsibility service policy encapsulation
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/function/Function.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-003](<01 - Low-Level Design Contracts and modelling.md#lld-003>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-007

How do you prevent callers from mutating internal state through getters or constructor arguments?

*Rank 38 · Contracts and modelling · Design · Easy*

> [!success]- Interview answer
>
> I’d make ownership explicit at both ingress and egress. Copy caller-owned collections during construction, use immutable elements or copy nested state, and expose snapshots or narrow query methods. An unmodifiable wrapper over the caller’s original list can still reflect later caller mutations. A Java record alone does not freeze its components.

> [!example]- Reasoning and worked example
>
> An expense is built with weights 2, 1 and 1. The caller later changes the first weight to 99. The stored request must still have 2, 1 and 1. List.copyOf works here because Integer elements are immutable. A list of mutable participant objects would need a separate immutable representation.

> [!question]- Interviewer follow-ups
>
> **What about arrays?** Clone on input and on output if callers must not modify internal storage.
>
> **Does an unmodifiable view ever make sense?** Yes, if the contract deliberately exposes live changes and concurrent access is handled.
>
> **How do you test this?** Mutate the constructor argument, the returned collection and a nested object separately, then verify the invariant.

> [!hint]- Quick revision
>
> Protect input, output and element ownership. A final reference alone is insufficient.
>
> **Search terms** · defensive copy immutable snapshot aliasing List.copyOf
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-025](<04 - Low-Level Design Money and inventory.md#lld-025>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-008

How would you add a new payment channel without scattering conditionals or building an unnecessary framework?

*Rank 47 · Contracts and modelling · Evaluate · Medium*

> [!success]- Interview answer
>
> I’d first separate a new configuration value from a genuinely different operation. If a channel uses the same call and outcomes with a different method code, use a validated table. If it needs a different protocol, define a small processor contract and inject a registry. Keep durable attempt identity and legal payment transitions with the application.

> [!example]- Reasoning and worked example
>
> Adding a second card brand can be one configuration entry. Adding a channel that initially returns pending requires a new outcome if the system previously assumed immediate completion. Translate vendor replies in an adapter, persist pending and return an attempt ID. Match a verified callback or status lookup to the attempt, amount and currency. Commit the pending-to-confirmed transition and a unique payment receipt together. Test two identical confirmations followed by an old pending reply. Expect one receipt and a confirmed attempt. A routing abstraction alone cannot fix a missing lifecycle state.

> [!question]- Interviewer follow-ups
>
> **What if two processors claim one channel?** Reject ambiguous configuration or define an explicit routing policy.
>
> **What tests cover every adapter?** Run shared accepted, declined and uncertain-result cases against each supported contract.
>
> **When would a switch still work?** A fixed set of small, clear branches can be easier to maintain than a registry.

> [!hint]- Quick revision
>
> Identify which dimension changed. Routing, provider translation and lifecycle are separate decisions.
>
> **Search terms** · payment extension Strategy adapter registry state contract
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Map.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-006](<01 - Low-Level Design Contracts and modelling.md#lld-006>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)
