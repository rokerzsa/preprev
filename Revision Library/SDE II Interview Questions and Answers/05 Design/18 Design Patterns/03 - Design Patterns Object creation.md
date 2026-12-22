# Design Patterns · Object creation

[Design Patterns interview index](<00 - Design Patterns Interview Index.md>)

[Rank 3 · PAT-015](#pat-015) · [Rank 4 · PAT-016](#pat-016) · [Rank 7 · PAT-017](#pat-017) · [Rank 16 · PAT-018](#pat-018) · [Rank 23 · PAT-019](#pat-019) · [Rank 29 · PAT-020](#pat-020) · [Rank 38 · PAT-021](#pat-021) · [Rank 43 · PAT-022](#pat-022)

## PAT-015

How do a simple factory, Factory Method and Abstract Factory differ? When would you use each?

*Rank 3 · Object creation · Compare · Medium*

> [!success]- Interview answer
>
> A simple factory is a function that chooses what to construct. In Factory Method a creator’s workflow calls a creation method that subclasses can override. Abstract Factory provides several related creation operations so a client can obtain a compatible family. I’d introduce the latter two only when the workflow or family actually varies.

> [!example]- Reasoning and worked example
>
> A parser selected by file extension can come from one function. An import framework whose run method always validates then reads can let subclasses supply the reader. If each format also needs a matching writer and schema checker, inject one format factory that supplies all three.

> [!question]- Interviewer follow-ups
>
> **Is every static factory a GoF Factory Method?** Static creation alone lacks the overridable creation step.
>
> **What is the family trade-off?** A new family is localized, but adding a product kind touches each factory.
>
> **Can I avoid subclassing?** Inject a supplier when only one product varies.

> [!hint]- Quick revision
>
> Locate the choice in a function, an overridable hook or a compatible family.
>
> **Search terms** · simple factory Factory Method Abstract Factory supplier
>
> [Reference](https://refactoring.guru/design-patterns/factory-method) · [Factory Method walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.03 - Design Pattern and System Design - Factory Method.md>)
>
> [Related question PAT-008](<02 - Design Patterns Behavior selection.md#pat-008>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-016

Does a Singleton make shared state thread-safe? What changes with Spring or multiple JVMs?

*Rank 4 · Object creation · Evaluate · Easy*

> [!success]- Interview answer
>
> Singleton constrains how instances are obtained within a scope. A safely published instance can still have racing mutable fields. A Java static holder belongs to a particular loaded class. Spring normally shares one singleton instance per bean definition per container. Separate containers, class loaders or JVMs can each have their own object.

> [!example]- Reasoning and worked example
>
> A singleton ticket counter starts at seven. Two threads read seven and both write eight. An atomic increment fixes the in-process lost update. Deploy two JVMs and both counters can still issue eight. A shared database sequence is an option when tickets need a common authority.

> [!question]- Interviewer follow-ups
>
> **Does making the field volatile fix increment?** Increment is a read-modify-write operation and needs atomicity.
>
> **Why prefer an injected singleton?** Its lifecycle and dependencies are visible and tests can substitute another instance.
>
> **What state belongs outside it?** Request-specific data should travel with the request or live in an appropriate scope.

> [!hint]- Quick revision
>
> Count the scope first. Then reason separately about publication and updates.
>
> **Search terms** · Singleton Spring bean scope concurrency atomicity
>
> [Reference](https://docs.spring.io/spring-framework/reference/core/beans/factory-scopes.html) · [Singleton walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.05 - Design Pattern and System Design - Singleton.md>)
>
> [Related question PAT-015](<03 - Design Patterns Object creation.md#pat-015>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-017

How would you construct an immutable request with optional fields and invalid combinations?

*Rank 7 · Object creation · Design · Easy*

> [!success]- Interview answer
>
> I’d start with a record for a compact value. A builder earns its place when optional settings make calls ambiguous or configuration arrives in stages. Keep validation in the final construction path so callers cannot bypass it by skipping the builder. Defensively copy mutable inputs and decide whether collection elements also need copying.

> [!example]- Reasoning and worked example
>
> ~~~java
> import java.util.*;
>
> class Delivery {
>     record Request(boolean pickup, String address, List<String> tags) {
>         Request {
>             if (pickup ? address != null : address == null || address.isBlank())
>                 throw new IllegalArgumentException("destination");
>             tags = List.copyOf(tags);
>         }
>     }
>     public static void main(String[] args) {
>         var tags = new ArrayList<>(List.of("fragile"));
>         var request = new Request(true, null, tags);
>         tags.clear();
>         assert request.tags().equals(List.of("fragile"));
>         try {
>             new Request(true, "Main Road", List.of());
>             throw new AssertionError();
>         } catch (IllegalArgumentException expected) {
>             assert expected.getMessage().equals("destination");
>         }
>     }
> }
> ~~~
>
> The record accepts tags and an optional delivery address. Pickup and address delivery are mutually exclusive. A builder can supply defaults and still call this constructor. The negative case verifies that even direct construction rejects conflicting options.

> [!question]- Interviewer follow-ups
>
> **Are records deeply immutable?** Components are final references. Mutable referents still need protection.
>
> **How would you require an address earlier?** Offer named factories for pickup and shipping or separate types.
>
> **Why avoid a shared reusable builder?** Partially set fields can cross requests and race.

> [!hint]- Quick revision
>
> Name required inputs and defend invariants at the final construction boundary.
>
> **Search terms** · Builder record immutable request defensive copy
>
> [Reference](https://refactoring.guru/design-patterns/builder) · [Builder walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.02 - Design Pattern and System Design - Builder.md>)
>
> [Related question PAT-015](<03 - Design Patterns Object creation.md#pat-015>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-018

How would you implement lazy singleton initialization safely in Java 21?

*Rank 16 · Object creation · Trace · Medium*

> [!success]- Interview answer
>
> For a lazily created class-level instance I’d use a private constructor and a nested holder whose static final field constructs it. The first active use of that field initializes the holder. Java coordinates class initialization and publishes the initialized object to other threads. Future mutations still require their own synchronization.

> [!example]- Reasoning and worked example
>
> ~~~java
> class Registry {
>     private Registry() {}
>     private static class Holder {
>         static final Registry INSTANCE = new Registry();
>     }
>     static Registry instance() { return Holder.INSTANCE; }
>     public static void main(String[] args) {
>         assert instance() == instance();
>     }
> }
> ~~~
>
> The two lookups below have identical object identity. The guarantee under concurrency comes from Java’s class initialization rules. The identity assertion is a smoke test. If construction can fail transiently, an explicit lifecycle with retries is easier to manage than static initialization.

> [!question]- Interviewer follow-ups
>
> **What if initialization throws?** The class can enter an erroneous state and later use can fail with NoClassDefFoundError.
>
> **What about double-checked locking?** Correct Java implementations need safe publication such as a volatile reference and a second check inside synchronization.
>
> **When would you avoid a static singleton?** When configuration, cleanup or test isolation requires caller-controlled lifetime.

> [!hint]- Quick revision
>
> Lazy holder initialization publishes an instance. Mutable contents need separate protection.
>
> **Search terms** · Singleton holder class initialization safe publication volatile
>
> [Reference](https://docs.oracle.com/javase/specs/jls/se21/html/jls-12.html#jls-12.4.2) · [Singleton walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.05 - Design Pattern and System Design - Singleton.md>)
>
> [Related question PAT-016](<03 - Design Patterns Object creation.md#pat-016>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-019

A product needs matching buttons and dialogs for several platforms. How would you prevent accidental mixing?

*Rank 23 · Object creation · Choose · Medium*

> [!success]- Interview answer
>
> I’d select one Abstract Factory for the platform at startup and pass it to the screen builder. Its button and dialog methods return products from that family. Keep concrete construction inside the platform module. If mixing is unacceptable even for callers holding two factories, strengthen the API with family-specific types or expose only assembled screens.

> [!example]- Reasoning and worked example
>
> A desktop factory produces desktop buttons and dialogs. A touch factory produces the touch equivalents. The settings screen uses the same factory for both. A third platform adds a new family without changing screen logic, while a new product such as a menu requires a change across every factory.

> [!question]- Interviewer follow-ups
>
> **Why not a single factory method?** One creation hook is sufficient when only one product varies.
>
> **Does the interface guarantee consistency?** A faulty implementation can still mix products. Test a complete family together.
>
> **What if only colors differ?** A shared theme value is simpler than multiple product classes.

> [!hint]- Quick revision
>
> Group products that must vary together and price the cost of adding another product type.
>
> **Search terms** · Abstract Factory compatible family platform components
>
> [Reference](https://refactoring.guru/design-patterns/abstract-factory) · [Abstract Factory walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.01 - Design Pattern and System Design - Abstract Factory.md>)
>
> [Related question PAT-015](<03 - Design Patterns Object creation.md#pat-015>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-020

When is copying a configured object preferable to building a new one? What can go wrong with a shallow copy?

*Rank 29 · Object creation · Evaluate · Medium*

> [!success]- Interview answer
>
> Prototype works when an existing configured object is the easiest specification of a new one. I’d explicitly decide what is shared, copied and regenerated. Immutable configuration can be shared. Mutable collections and their mutable elements need ownership rules. A new identity or resource handle usually should not be copied blindly.

> [!example]- Reasoning and worked example
>
> A report template has three columns and a list of editable filters. Duplicating the outer object but sharing its filter list means editing the copy changes the original. A copy factory gives the report a new ID, reuses immutable column definitions and creates independent filters. Mutate a copied filter to test isolation.

> [!question]- Interviewer follow-ups
>
> **Does List.copyOf make every element immutable?** It protects the list structure but can still share mutable elements.
>
> **Why avoid a generic deep copy?** It may duplicate resources, lose intended sharing or mishandle cycles.
>
> **When prefer a builder?** When callers want to express a few explicit settings rather than start from an existing instance.

> [!hint]- Quick revision
>
> Document ownership of identity, collections, nested objects and live resources.
>
> **Search terms** · Prototype shallow copy mutable aliasing copy factory
>
> [Reference](https://refactoring.guru/design-patterns/prototype) · [Prototype walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.04 - Design Pattern and System Design - Prototype.md>)
>
> [Related question PAT-017](<03 - Design Patterns Object creation.md#pat-017>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-021

A reusable builder leaks settings from one request into the next. How would you prevent it?

*Rank 38 · Object creation · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d scope a mutable builder to one construction. Start each request from fresh defaults, validate at build time and ensure the resulting object owns its mutable state. If a shared preset is useful, store immutable defaults and create a new builder from them. Resetting a reusable builder is fragile when a field is added or an exception interrupts cleanup.

> [!example]- Reasoning and worked example
>
> Request A adds a confidential recipient and building fails validation. Request B reuses the builder and accidentally inherits that recipient. A fresh builder prevents the leak. Separately, build a valid request, mutate the original recipient collection and check that the built message remains unchanged.

> [!question]- Interviewer follow-ups
>
> **Would synchronization fix it?** Sequential requests can still inherit stale fields even with no race.
>
> **Is a thread-local safe?** Worker threads can serve unrelated requests over time.
>
> **What if a list contains mutable recipients?** Copy or freeze the recipient objects as well as the list structure.

> [!hint]- Quick revision
>
> Separate builder lifetime from result ownership. Test failure followed by reuse.
>
> **Search terms** · Builder state leak defensive copy mutable defaults
>
> [Reference](https://refactoring.guru/design-patterns/builder) · [Builder walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.02 - Design Pattern and System Design - Builder.md>)
>
> [Related question PAT-017](<03 - Design Patterns Object creation.md#pat-017>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-022

When would you prefer a named static factory to a public constructor in Java?

*Rank 43 · Object creation · Compare · Easy*

> [!success]- Interview answer
>
> A named static factory can express intent, normalize inputs, return an existing immutable instance or hide the concrete implementation. A constructor works well when the type and parameters already make the meaning obvious. I’d prefer naming over ambiguous overloads and keep invariant checks in one construction path.

> [!example]- Reasoning and worked example
>
> Money.ofPaise(500) and Money.ofRupees(500) communicate very different amounts even though both accept a long. Normalize to minor units, detect conversion overflow and validate currency rules. Two constructors taking the same long cannot express those different units through overloads.

> [!question]- Interviewer follow-ups
>
> **Is a static factory the GoF Factory Method?** The GoF design relies on an overridable creation hook. Static methods do not provide that dispatch.
>
> **Can the factory reuse objects?** Yes, if sharing respects identity and mutability expectations.
>
> **What if the constructor must stay public?** Keep it valid for direct callers and use factories for common conversions.

> [!hint]- Quick revision
>
> Use factories to express intent and control creation. Centralize invariants.
>
> **Search terms** · named static factory constructor money units creation
>
> [Reference](https://refactoring.guru/design-patterns/factory-method) · [Factory Method walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.03 - Design Pattern and System Design - Factory Method.md>)
>
> [Related question PAT-015](<03 - Design Patterns Object creation.md#pat-015>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)
