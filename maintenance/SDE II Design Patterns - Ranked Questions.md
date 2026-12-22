# Design Patterns — 50 ranked SDE II interview questions

[Coverage review](<SDE II Design Patterns - Coverage Review.md>) · [Ranking notes](#ranking-notes)

Explain the simplest working design, change one requirement and defend the trade-off in Java 21. IDs stay fixed across rank changes.

## Ranks 1 to 10

### PAT-008

**1.** Checkout supports cards today. How would you add UPI and net banking without rewriting checkout for every method?

*Behavior selection · Design · Medium*

### PAT-001

**2.** Can you explain all five SOLID principles through a single checkout feature?

*Design principles · Explain · Easy*

### PAT-015

**3.** How do a simple factory, Factory Method and Abstract Factory differ? When would you use each?

*Object creation · Compare · Medium*

### PAT-016

**4.** Does a Singleton make shared state thread-safe? What changes with Spring or multiple JVMs?

*Object creation · Evaluate · Easy*

### PAT-002

**5.** When would you favor composition over inheritance? What if a customer changes plans during checkout?

*Design principles · Choose · Easy*

### PAT-023

**6.** Two payment vendors expose incompatible APIs. Where do Adapter, Decorator, Proxy and Facade fit?

*Structural patterns · Compare · Medium*

### PAT-017

**7.** How would you construct an immutable request with optional fields and invalid combinations?

*Object creation · Design · Easy*

### PAT-031

**8.** How would you notify several listeners after an order is paid? What if one fails or runs twice?

*Events and workflows · Design · Hard*

### PAT-009

**9.** Should cancellation rules use State or Strategy? When is a transition table enough?

*Behavior selection · Compare · Medium*

### PAT-003

**10.** A checkout class validates, charges and sends receipts. Where would you split it and what would stay together?

*Design principles · Diagnose · Easy*

## Ranks 11 to 20

### PAT-010

**11.** Two importers share most steps. Would you use Template Method or Strategy?

*Behavior selection · Compare · Medium*

### PAT-004

**12.** A payment processor can charge but throws on refund. Is that a substitution violation?

*Design principles · Evaluate · Medium*

### PAT-024

**13.** How do you add metrics, retries and logging without changing a payment client? Does wrapper order matter?

*Structural patterns · Trace · Medium*

### PAT-005

**14.** How does dependency inversion differ from dependency injection? Can you show both without Spring?

*Design principles · Explain · Easy*

### PAT-032

**15.** How would you build a request validation pipeline that stops on failure?

*Events and workflows · Design · Medium*

### PAT-018

**16.** How would you implement lazy singleton initialization safely in Java 21?

*Object creation · Trace · Medium*

### PAT-011

**17.** A switch chooses among ten pricing rules. When should you replace it with polymorphism?

*Behavior selection · Choose · Medium*

### PAT-033

**18.** When would you represent an action as a Command instead of calling a method directly?

*Events and workflows · Compare · Medium*

### PAT-025

**19.** A proxy checks permissions and caches reports. Where can it leak data or bypass checks?

*Structural patterns · Evaluate · Hard*

### PAT-044

**20.** How would you refactor a large conditional safely while shipping features?

*Refactoring decisions · Design · Hard*

## Ranks 21 to 30

### PAT-038

**21.** How do you implement undo and redo for an editor? Would the same approach work for payments?

*State and traversal · Design · Medium*

### PAT-026

**22.** How would you model files and directories so a client can calculate total size uniformly?

*Structural patterns · Design · Medium*

### PAT-019

**23.** A product needs matching buttons and dialogs for several platforms. How would you prevent accidental mixing?

*Object creation · Choose · Medium*

### PAT-012

**24.** What happens if two strategies register for the same payment method or none matches?

*Behavior selection · Trace · Medium*

### PAT-006

**25.** A new discount needs edits in five services. Is that an open-closed principle problem?

*Design principles · Diagnose · Medium*

### PAT-027

**26.** When does a Facade simplify an API and when does it become a god object?

*Structural patterns · Compare · Medium*

### PAT-034

**27.** How does in-process Observer differ from publishing an event to a broker?

*Events and workflows · Compare · Medium*

### PAT-039

**28.** Two threads try to cancel and ship the same order. Can the State pattern prevent both succeeding?

*State and traversal · Trace · Hard*

### PAT-020

**29.** When is copying a configured object preferable to building a new one? What can go wrong with a shallow copy?

*Object creation · Evaluate · Medium*

### PAT-028

**30.** How would you vary notification types and delivery channels independently? Is this Bridge or Adapter?

*Structural patterns · Compare · Medium*

## Ranks 31 to 40

### PAT-040

**31.** How would you expose a paginated API as an Iterator without eagerly loading every record?

*State and traversal · Design · Hard*

### PAT-035

**32.** A form has controls that keep calling each other. Would you introduce a Mediator?

*Events and workflows · Choose · Medium*

### PAT-045

**33.** What is wrong with using a global service locator to obtain every dependency?

*Refactoring decisions · Evaluate · Medium*

### PAT-029

**34.** Millions of map markers share a few icons. How would you reduce memory and prove it helped?

*Structural patterns · Evaluate · Medium*

### PAT-013

**35.** Can Java lambdas replace Strategy classes? What about policies with dependencies and state?

*Behavior selection · Compare · Medium*

### PAT-036

**36.** Should every handler run or should the first match win? How would you model both behaviors?

*Events and workflows · Trace · Medium*

### PAT-041

**37.** How would you add export and validation to a stable hierarchy without changing every element for each operation?

*State and traversal · Compare · Hard*

### PAT-021

**38.** A reusable builder leaks settings from one request into the next. How would you prevent it?

*Object creation · Diagnose · Medium*

### PAT-007

**39.** How do you decide whether two classes are tightly coupled? Does adding an interface always help?

*Design principles · Evaluate · Medium*

### PAT-042

**40.** Business users want nested eligibility expressions. When would you implement Interpreter?

*State and traversal · Choose · Hard*

## Ranks 41 to 50

### PAT-046

**41.** Which patterns are visible in Java I/O and collection APIs? How do you justify the names?

*Refactoring decisions · Trace · Medium*

### PAT-037

**42.** Why does a long-running application retain discarded screens after they subscribe to events?

*Events and workflows · Diagnose · Medium*

### PAT-022

**43.** When would you prefer a named static factory to a public constructor in Java?

*Object creation · Compare · Easy*

### PAT-030

**44.** Should a remote service look exactly like a local object to its callers?

*Structural patterns · Choose · Medium*

### PAT-014

**45.** How would you let customers customize an import step without allowing them to bypass validation?

*Behavior selection · Evaluate · Medium*

### PAT-043

**46.** How do you preserve encapsulation when storing editor history under a memory limit?

*State and traversal · Trace · Medium*

### PAT-047

**47.** How would you test a design that combines a factory, several strategies and provider adapters?

*Refactoring decisions · Design · Medium*

### PAT-048

**48.** An engineer proposes six patterns for a two-rule feature. How would you review that design?

*Refactoring decisions · Evaluate · Medium*

### PAT-049

**49.** A payment framework uses inheritance, flags and duplicated subclasses. How would you migrate without breaking existing integrations?

*Refactoring decisions · Diagnose · Hard*

### PAT-050

**50.** Design a checkout extension for a new provider that sometimes returns pending. Which abstractions need to change?

*Refactoring decisions · Design · Hard*

## Ranking notes

This editorial ranking puts common extension, testing and failure questions first. Later prompts isolate narrower implementation decisions and combine patterns under production constraints. The order does not claim measured company frequencies.
