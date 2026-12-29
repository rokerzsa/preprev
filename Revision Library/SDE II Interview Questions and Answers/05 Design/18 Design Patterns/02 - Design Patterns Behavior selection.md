# Design Patterns · Behavior selection

[Design Patterns interview index](<00 - Design Patterns Interview Index.md>)

[Rank 1 · PAT-008](#pat-008) · [Rank 9 · PAT-009](#pat-009) · [Rank 11 · PAT-010](#pat-010) · [Rank 17 · PAT-011](#pat-011) · [Rank 24 · PAT-012](#pat-012) · [Rank 35 · PAT-013](#pat-013) · [Rank 45 · PAT-014](#pat-014)

## PAT-008

Checkout supports cards today. How would you add UPI and net banking without rewriting checkout for every method?

*Rank 1 · Behavior selection · Design · Medium*

> [!success]- Interview answer
>
> I’d first check whether the new methods change behavior. If the same provider call just needs another method code, a validated mapping is enough. When card and UPI have different workflows, I’d give checkout a processor interface and inject a registry keyed by method. That’s Strategy. Adding a method changes its implementation and registration while checkout keeps the same dispatch logic.

> [!example]- Reasoning and worked example
>
> ~~~java
> import java.util.Map;
>
> class Checkout {
>     record Request(String method, long paise, String attempt) {}
>     enum Result { PAID, PENDING, DECLINED }
>     interface Processor { Result charge(Request request); }
>
>     private final Map<String, Processor> processors;
>     Checkout(Map<String, Processor> processors) {
>         this.processors = Map.copyOf(processors);
>     }
>     Result pay(Request request) {
>         var processor = processors.get(request.method());
>         if (processor == null) throw new IllegalArgumentException("method");
>         return processor.charge(request);
>     }
>     public static void main(String[] args) {
>         var checkout = new Checkout(Map.of(
>             "card", r -> Result.PAID,
>             "upi", r -> {
>                 assert r.attempt().equals("A7") && r.paise() == 500;
>                 return Result.PENDING;
>             }));
>         assert checkout.pay(new Request("upi", 500, "A7")) == Result.PENDING;
>         assert checkout.pay(new Request("card", 500, "A8")) == Result.PAID;
>         try {
>             checkout.pay(new Request("other", 500, "A9"));
>             throw new AssertionError();
>         } catch (IllegalArgumentException expected) {
>             assert expected.getMessage().equals("method");
>         }
>     }
> }
> ~~~
>
> The caller has validated a positive amount in INR minor units and assigned a durable attempt ID. The fake UPI processor returns pending. Notice how the test checks both the selected method and the identity passed through to it. A real checkout persists the result before presenting it.

> [!question]- Interviewer follow-ups
>
> **Why not a switch?** A small closed set with trivial behavior is often clearer as a switch.
>
> **Where does vendor translation go?** Put provider request fields and outcome mapping inside an adapter.
>
> **What happens on a timeout?** Keep the attempt unresolved and reconcile it using the same identity.

> [!hint]- Quick revision
>
> Ask whether data or behavior changes. Route one validated request to one processor.
>
> **Search terms** · Strategy checkout UPI registry dispatch
>
> [Reference](https://refactoring.guru/design-patterns/strategy) · [Strategy walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.21 - Design Pattern and System Design - Strategy.md>)
>
> [Related question PAT-001](<01 - Design Patterns Design principles.md#pat-001>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-009

Should cancellation rules use State or Strategy? When is a transition table enough?

*Rank 9 · Behavior selection · Compare · Medium*

> [!success]- Interview answer
>
> State fits when an object’s current lifecycle stage determines legal actions and subsequent transitions. Strategy fits when the caller selects one of several ways to perform a task. I’d start cancellation with an enum and an explicit transition table. Separate state objects help when each state has substantial behavior for several operations.

> [!example]- Reasoning and worked example
>
> An order awaiting its first payment submission may cancel immediately. If an outstanding payment could already have succeeded, record the cancellation request and reconcile payment before choosing the next transition. A paid order can enter refund pending, where the provider determines the refund strategy. A shipped order uses the returns process.

> [!question]- Interviewer follow-ups
>
> **Who controls transitions?** The order enforces its invariant, even if it delegates decisions to state objects.
>
> **What if cancellation arrives twice?** Return the already recorded outcome without issuing a second refund.
>
> **Does the pattern protect simultaneous updates?** The store must enforce a version or conditional write.

> [!hint]- Quick revision
>
> State determines what is legal. Strategy decides how to do an allowed operation.
>
> **Search terms** · State Strategy order lifecycle transition table
>
> [Reference](https://refactoring.guru/design-patterns/state) · [State walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.20 - Design Pattern and System Design - State.md>)
>
> [Related question PAT-008](<02 - Design Patterns Behavior selection.md#pat-008>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-010

Two importers share most steps. Would you use Template Method or Strategy?

*Rank 11 · Behavior selection · Compare · Medium*

> [!success]- Interview answer
>
> Template Method puts a stable algorithm in a base class and leaves selected steps to subclasses. Strategy injects the variable steps as collaborators. If the import sequence is fixed and subclasses only parse different formats, a final run method with a parsing hook works. If parsers, validators and destinations vary independently, I’d compose them.

> [!example]- Reasoning and worked example
>
> Two formats and three destinations could lead to six format-destination subclasses. Two parsers and three writers can instead be wired into six configurations. The coordinator still owns parse, validate and commit order so a new format cannot skip business checks.

> [!question]- Interviewer follow-ups
>
> **Why final on run?** It prevents subclasses from replacing the required sequence.
>
> **Can the patterns coexist?** A template can call an injected strategy for a variable step.
>
> **What if one format needs a different workflow?** Introduce a second coordinator when the shared skeleton fills with exceptions.

> [!hint]- Quick revision
>
> Fix invariant sequencing once and vary independent steps through composition.
>
> **Search terms** · Template Method Strategy import pipeline inheritance
>
> [Reference](https://refactoring.guru/design-patterns/template-method) · [Template Method walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.22 - Design Pattern and System Design - Template Method.md>)
>
> [Related question PAT-002](<01 - Design Patterns Design principles.md#pat-002>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-011

A switch chooses among ten pricing rules. When should you replace it with polymorphism?

*Rank 17 · Behavior selection · Choose · Medium*

> [!success]- Interview answer
>
> I wouldn’t decide from the number of branches alone. If the options form a closed set and each returns one constant, keep a table or exhaustive switch. If each rule has distinct dependencies, tests and release cycles, give it a pricing interface and move selection to one boundary. That pays off when each new rule stops changing existing algorithms.

> [!example]- Reasoning and worked example
>
> Ten territories with rates of 1% through 10% can share the same formula and a validated table. Add a loyalty rule that checks account history and applies a monthly cap. That rule may deserve a separate strategy. Leave the ten simple rates together.

> [!question]- Interviewer follow-ups
>
> **How do you avoid replacing one switch with ten tiny classes?** Group rules by algorithm and keep parameters as data.
>
> **What if rules stack?** A single winner no longer fits. Define explicit ordering and combination semantics.
>
> **How would you verify the change?** Compare old and new prices at thresholds, including rounding and zero-value inputs.

> [!hint]- Quick revision
>
> Count independent algorithms and change points, not branches.
>
> **Search terms** · Strategy polymorphism switch pricing rules table
>
> [Reference](https://refactoring.guru/design-patterns/strategy) · [Strategy walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.21 - Design Pattern and System Design - Strategy.md>)
>
> [Related question PAT-008](<02 - Design Patterns Behavior selection.md#pat-008>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-012

What happens if two strategies register for the same payment method or none matches?

*Rank 24 · Behavior selection · Trace · Medium*

> [!success]- Interview answer
>
> I’d make duplicate registrations a construction error. A registry that silently keeps the last processor sends money according to registration order. I’d validate the required methods at startup and distinguish a missing required binding from an unsupported method in a client request. Reject invalid input before any external effect.

> [!example]- Reasoning and worked example
>
> Two plugins both declare card. Build a registry from entries using putIfAbsent with non-null values and report both plugin identities on collision. Then compare registered keys with the merchant’s enabled methods. If UPI is enabled but absent, fail readiness. If a client supplies an unknown code, return a validation error.

> [!question]- Interviewer follow-ups
>
> **What if two card vendors are intentional?** Register a single card routing policy that selects explicitly by merchant or region.
>
> **Why not catch duplicates after constructing a map?** An earlier put may already have overwritten the evidence.
>
> **Can registrations change at runtime?** Validate a complete immutable replacement and swap it atomically for new requests.

> [!hint]- Quick revision
>
> Reject accidental collisions, verify required methods and make intentional routing explicit.
>
> **Search terms** · Strategy registry duplicate plugin fail fast
>
> [Reference](https://refactoring.guru/design-patterns/strategy) · [Strategy walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.21 - Design Pattern and System Design - Strategy.md>)
>
> [Related question PAT-008](<02 - Design Patterns Behavior selection.md#pat-008>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-013

Can Java lambdas replace Strategy classes? What about policies with dependencies and state?

*Rank 35 · Behavior selection · Compare · Medium*

> [!success]- Interview answer
>
> A Java lambda works as a Strategy when the contract has one abstract method and the algorithm is short. A named implementation is useful for substantial dependencies, configuration, validation or diagnostics. I’d keep state ownership explicit in either form. Capturing an effectively final reference does not freeze the object it points to.

> [!example]- Reasoning and worked example
>
> For a fixed ten-percent reduction, a lambda can compute the discount in minor units using an agreed rounding rule. A loyalty discount that needs purchase history, policy dates and a monthly cap deserves a named class with an injected clock and history reader. Both implement the same quote contract.

> [!question]- Interviewer follow-ups
>
> **Can two requests share the same lambda?** Only if its captured state and behavior support concurrent use.
>
> **Why not use Function everywhere?** A domain interface can name units, permitted outcomes and invariants.
>
> **What if a policy changes during a request?** Capture one immutable configuration version for the entire calculation.

> [!hint]- Quick revision
>
> Choose syntax by complexity. Preserve the domain contract and state ownership.
>
> **Search terms** · Strategy lambda functional interface captured state
>
> [Reference](https://refactoring.guru/design-patterns/strategy) · [Strategy walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.21 - Design Pattern and System Design - Strategy.md>)
>
> [Related question PAT-011](<02 - Design Patterns Behavior selection.md#pat-011>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-014

How would you let customers customize an import step without allowing them to bypass validation?

*Rank 45 · Behavior selection · Evaluate · Medium*

> [!success]- Interview answer
>
> I’d keep import sequencing under application control. A final template method or a composed coordinator invokes the custom transformation, validates the exact transformed output and only then persists it. Give the extension just the data it needs. If customers control untrusted code, a Java method boundary alone cannot enforce isolation.

> [!example]- Reasoning and worked example
>
> A custom transform converts prices from decimal strings to minor units. It accidentally produces a negative amount. The coordinator validates the immutable transformed rows, rejects the batch and never calls the writer. Checking only the original input would miss the violation.

> [!question]- Interviewer follow-ups
>
> **Could the hook modify data after validation?** Copy into immutable validated values before handing them to the writer.
>
> **What if different customers need different rules?** Apply required platform rules first and allow extra restrictions through a policy.
>
> **Why avoid a protected save hook?** It lets extensions alter a step whose guarantees the application must own.

> [!hint]- Quick revision
>
> Control sequencing and validate the exact representation that crosses the write boundary.
>
> **Search terms** · Template Method extension hook invariant validation
>
> [Reference](https://refactoring.guru/design-patterns/template-method) · [Template Method walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.22 - Design Pattern and System Design - Template Method.md>)
>
> [Related question PAT-010](<02 - Design Patterns Behavior selection.md#pat-010>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)
