# Design Patterns interview index

[Master question index](<../../00.01 - Master Question Index.md>) · [All interview routes](<../../00.00 - Start Here.md>)

Use Java 21 and fake external dependencies. Explain the simpler alternative and the cost of extending each design. Try the question before opening the answer. Ranks reflect study priority.

## Ranks 1 to 10

**1.** [PAT-008](<02 - Design Patterns Behavior selection.md#pat-008>) · Checkout supports cards today. How would you add UPI and net banking without rewriting checkout for every method?

**2.** [PAT-001](<01 - Design Patterns Design principles.md#pat-001>) · Can you explain all five SOLID principles through a single checkout feature?

**3.** [PAT-015](<03 - Design Patterns Object creation.md#pat-015>) · How do a simple factory, Factory Method and Abstract Factory differ? When would you use each?

**4.** [PAT-016](<03 - Design Patterns Object creation.md#pat-016>) · Does a Singleton make shared state thread-safe? What changes with Spring or multiple JVMs?

**5.** [PAT-002](<01 - Design Patterns Design principles.md#pat-002>) · When would you favor composition over inheritance? What if a customer changes plans during checkout?

**6.** [PAT-023](<04 - Design Patterns Structural patterns.md#pat-023>) · Two payment vendors expose incompatible APIs. Where do Adapter, Decorator, Proxy and Facade fit?

**7.** [PAT-017](<03 - Design Patterns Object creation.md#pat-017>) · How would you construct an immutable request with optional fields and invalid combinations?

**8.** [PAT-031](<05 - Design Patterns Events and workflows.md#pat-031>) · How would you notify several listeners after an order is paid? What if one fails or runs twice?

**9.** [PAT-009](<02 - Design Patterns Behavior selection.md#pat-009>) · Should cancellation rules use State or Strategy? When is a transition table enough?

**10.** [PAT-003](<01 - Design Patterns Design principles.md#pat-003>) · A checkout class validates, charges and sends receipts. Where would you split it and what would stay together?

## Ranks 11 to 25

**11.** [PAT-010](<02 - Design Patterns Behavior selection.md#pat-010>) · Two importers share most steps. Would you use Template Method or Strategy?

**12.** [PAT-004](<01 - Design Patterns Design principles.md#pat-004>) · A payment processor can charge but throws on refund. Is that a substitution violation?

**13.** [PAT-024](<04 - Design Patterns Structural patterns.md#pat-024>) · How do you add metrics, retries and logging without changing a payment client? Does wrapper order matter?

**14.** [PAT-005](<01 - Design Patterns Design principles.md#pat-005>) · How does dependency inversion differ from dependency injection? Can you show both without Spring?

**15.** [PAT-032](<05 - Design Patterns Events and workflows.md#pat-032>) · How would you build a request validation pipeline that stops on failure?

**16.** [PAT-018](<03 - Design Patterns Object creation.md#pat-018>) · How would you implement lazy singleton initialization safely in Java 21?

**17.** [PAT-011](<02 - Design Patterns Behavior selection.md#pat-011>) · A switch chooses among ten pricing rules. When should you replace it with polymorphism?

**18.** [PAT-033](<05 - Design Patterns Events and workflows.md#pat-033>) · When would you represent an action as a Command instead of calling a method directly?

**19.** [PAT-025](<04 - Design Patterns Structural patterns.md#pat-025>) · A proxy checks permissions and caches reports. Where can it leak data or bypass checks?

**20.** [PAT-044](<07 - Design Patterns Refactoring decisions.md#pat-044>) · How would you refactor a large conditional safely while shipping features?

**21.** [PAT-038](<06 - Design Patterns State and traversal.md#pat-038>) · How do you implement undo and redo for an editor? Would the same approach work for payments?

**22.** [PAT-026](<04 - Design Patterns Structural patterns.md#pat-026>) · How would you model files and directories so a client can calculate total size uniformly?

**23.** [PAT-019](<03 - Design Patterns Object creation.md#pat-019>) · A product needs matching buttons and dialogs for several platforms. How would you prevent accidental mixing?

**24.** [PAT-012](<02 - Design Patterns Behavior selection.md#pat-012>) · What happens if two strategies register for the same payment method or none matches?

**25.** [PAT-006](<01 - Design Patterns Design principles.md#pat-006>) · A new discount needs edits in five services. Is that an open-closed principle problem?

## Ranks 26 to 50

**26.** [PAT-027](<04 - Design Patterns Structural patterns.md#pat-027>) · When does a Facade simplify an API and when does it become a god object?

**27.** [PAT-034](<05 - Design Patterns Events and workflows.md#pat-034>) · How does in-process Observer differ from publishing an event to a broker?

**28.** [PAT-039](<06 - Design Patterns State and traversal.md#pat-039>) · Two threads try to cancel and ship the same order. Can the State pattern prevent both succeeding?

**29.** [PAT-020](<03 - Design Patterns Object creation.md#pat-020>) · When is copying a configured object preferable to building a new one? What can go wrong with a shallow copy?

**30.** [PAT-028](<04 - Design Patterns Structural patterns.md#pat-028>) · How would you vary notification types and delivery channels independently? Is this Bridge or Adapter?

**31.** [PAT-040](<06 - Design Patterns State and traversal.md#pat-040>) · How would you expose a paginated API as an Iterator without eagerly loading every record?

**32.** [PAT-035](<05 - Design Patterns Events and workflows.md#pat-035>) · A form has controls that keep calling each other. Would you introduce a Mediator?

**33.** [PAT-045](<07 - Design Patterns Refactoring decisions.md#pat-045>) · What is wrong with using a global service locator to obtain every dependency?

**34.** [PAT-029](<04 - Design Patterns Structural patterns.md#pat-029>) · Millions of map markers share a few icons. How would you reduce memory and prove it helped?

**35.** [PAT-013](<02 - Design Patterns Behavior selection.md#pat-013>) · Can Java lambdas replace Strategy classes? What about policies with dependencies and state?

**36.** [PAT-036](<05 - Design Patterns Events and workflows.md#pat-036>) · Should every handler run or should the first match win? How would you model both behaviors?

**37.** [PAT-041](<06 - Design Patterns State and traversal.md#pat-041>) · How would you add export and validation to a stable hierarchy without changing every element for each operation?

**38.** [PAT-021](<03 - Design Patterns Object creation.md#pat-021>) · A reusable builder leaks settings from one request into the next. How would you prevent it?

**39.** [PAT-007](<01 - Design Patterns Design principles.md#pat-007>) · How do you decide whether two classes are tightly coupled? Does adding an interface always help?

**40.** [PAT-042](<06 - Design Patterns State and traversal.md#pat-042>) · Business users want nested eligibility expressions. When would you implement Interpreter?

**41.** [PAT-046](<07 - Design Patterns Refactoring decisions.md#pat-046>) · Which patterns are visible in Java I/O and collection APIs? How do you justify the names?

**42.** [PAT-037](<05 - Design Patterns Events and workflows.md#pat-037>) · Why does a long-running application retain discarded screens after they subscribe to events?

**43.** [PAT-022](<03 - Design Patterns Object creation.md#pat-022>) · When would you prefer a named static factory to a public constructor in Java?

**44.** [PAT-030](<04 - Design Patterns Structural patterns.md#pat-030>) · Should a remote service look exactly like a local object to its callers?

**45.** [PAT-014](<02 - Design Patterns Behavior selection.md#pat-014>) · How would you let customers customize an import step without allowing them to bypass validation?

**46.** [PAT-043](<06 - Design Patterns State and traversal.md#pat-043>) · How do you preserve encapsulation when storing editor history under a memory limit?

**47.** [PAT-047](<07 - Design Patterns Refactoring decisions.md#pat-047>) · How would you test a design that combines a factory, several strategies and provider adapters?

**48.** [PAT-048](<07 - Design Patterns Refactoring decisions.md#pat-048>) · An engineer proposes six patterns for a two-rule feature. How would you review that design?

**49.** [PAT-049](<07 - Design Patterns Refactoring decisions.md#pat-049>) · A payment framework uses inheritance, flags and duplicated subclasses. How would you migrate without breaking existing integrations?

**50.** [PAT-050](<07 - Design Patterns Refactoring decisions.md#pat-050>) · Design a checkout extension for a new provider that sometimes returns pending. Which abstractions need to change?

## By topic

**Behavior selection** · [PAT-008](<02 - Design Patterns Behavior selection.md#pat-008>) · [PAT-009](<02 - Design Patterns Behavior selection.md#pat-009>) · [PAT-010](<02 - Design Patterns Behavior selection.md#pat-010>) · [PAT-011](<02 - Design Patterns Behavior selection.md#pat-011>) · [PAT-012](<02 - Design Patterns Behavior selection.md#pat-012>) · [PAT-013](<02 - Design Patterns Behavior selection.md#pat-013>) · [PAT-014](<02 - Design Patterns Behavior selection.md#pat-014>)

**Design principles** · [PAT-001](<01 - Design Patterns Design principles.md#pat-001>) · [PAT-002](<01 - Design Patterns Design principles.md#pat-002>) · [PAT-003](<01 - Design Patterns Design principles.md#pat-003>) · [PAT-004](<01 - Design Patterns Design principles.md#pat-004>) · [PAT-005](<01 - Design Patterns Design principles.md#pat-005>) · [PAT-006](<01 - Design Patterns Design principles.md#pat-006>) · [PAT-007](<01 - Design Patterns Design principles.md#pat-007>)

**Object creation** · [PAT-015](<03 - Design Patterns Object creation.md#pat-015>) · [PAT-016](<03 - Design Patterns Object creation.md#pat-016>) · [PAT-017](<03 - Design Patterns Object creation.md#pat-017>) · [PAT-018](<03 - Design Patterns Object creation.md#pat-018>) · [PAT-019](<03 - Design Patterns Object creation.md#pat-019>) · [PAT-020](<03 - Design Patterns Object creation.md#pat-020>) · [PAT-021](<03 - Design Patterns Object creation.md#pat-021>) · [PAT-022](<03 - Design Patterns Object creation.md#pat-022>)

**Structural patterns** · [PAT-023](<04 - Design Patterns Structural patterns.md#pat-023>) · [PAT-024](<04 - Design Patterns Structural patterns.md#pat-024>) · [PAT-025](<04 - Design Patterns Structural patterns.md#pat-025>) · [PAT-026](<04 - Design Patterns Structural patterns.md#pat-026>) · [PAT-027](<04 - Design Patterns Structural patterns.md#pat-027>) · [PAT-028](<04 - Design Patterns Structural patterns.md#pat-028>) · [PAT-029](<04 - Design Patterns Structural patterns.md#pat-029>) · [PAT-030](<04 - Design Patterns Structural patterns.md#pat-030>)

**Events and workflows** · [PAT-031](<05 - Design Patterns Events and workflows.md#pat-031>) · [PAT-032](<05 - Design Patterns Events and workflows.md#pat-032>) · [PAT-033](<05 - Design Patterns Events and workflows.md#pat-033>) · [PAT-034](<05 - Design Patterns Events and workflows.md#pat-034>) · [PAT-035](<05 - Design Patterns Events and workflows.md#pat-035>) · [PAT-036](<05 - Design Patterns Events and workflows.md#pat-036>) · [PAT-037](<05 - Design Patterns Events and workflows.md#pat-037>)

**Refactoring decisions** · [PAT-044](<07 - Design Patterns Refactoring decisions.md#pat-044>) · [PAT-045](<07 - Design Patterns Refactoring decisions.md#pat-045>) · [PAT-046](<07 - Design Patterns Refactoring decisions.md#pat-046>) · [PAT-047](<07 - Design Patterns Refactoring decisions.md#pat-047>) · [PAT-048](<07 - Design Patterns Refactoring decisions.md#pat-048>) · [PAT-049](<07 - Design Patterns Refactoring decisions.md#pat-049>) · [PAT-050](<07 - Design Patterns Refactoring decisions.md#pat-050>)

**State and traversal** · [PAT-038](<06 - Design Patterns State and traversal.md#pat-038>) · [PAT-039](<06 - Design Patterns State and traversal.md#pat-039>) · [PAT-040](<06 - Design Patterns State and traversal.md#pat-040>) · [PAT-041](<06 - Design Patterns State and traversal.md#pat-041>) · [PAT-042](<06 - Design Patterns State and traversal.md#pat-042>) · [PAT-043](<06 - Design Patterns State and traversal.md#pat-043>)

## By exercise

**Design** · [PAT-008](<02 - Design Patterns Behavior selection.md#pat-008>) · [PAT-017](<03 - Design Patterns Object creation.md#pat-017>) · [PAT-031](<05 - Design Patterns Events and workflows.md#pat-031>) · [PAT-032](<05 - Design Patterns Events and workflows.md#pat-032>) · [PAT-044](<07 - Design Patterns Refactoring decisions.md#pat-044>) · [PAT-038](<06 - Design Patterns State and traversal.md#pat-038>) · [PAT-026](<04 - Design Patterns Structural patterns.md#pat-026>) · [PAT-040](<06 - Design Patterns State and traversal.md#pat-040>) · [PAT-047](<07 - Design Patterns Refactoring decisions.md#pat-047>) · [PAT-050](<07 - Design Patterns Refactoring decisions.md#pat-050>)

**Explain** · [PAT-001](<01 - Design Patterns Design principles.md#pat-001>) · [PAT-005](<01 - Design Patterns Design principles.md#pat-005>)

**Compare** · [PAT-015](<03 - Design Patterns Object creation.md#pat-015>) · [PAT-023](<04 - Design Patterns Structural patterns.md#pat-023>) · [PAT-009](<02 - Design Patterns Behavior selection.md#pat-009>) · [PAT-010](<02 - Design Patterns Behavior selection.md#pat-010>) · [PAT-033](<05 - Design Patterns Events and workflows.md#pat-033>) · [PAT-027](<04 - Design Patterns Structural patterns.md#pat-027>) · [PAT-034](<05 - Design Patterns Events and workflows.md#pat-034>) · [PAT-028](<04 - Design Patterns Structural patterns.md#pat-028>) · [PAT-013](<02 - Design Patterns Behavior selection.md#pat-013>) · [PAT-041](<06 - Design Patterns State and traversal.md#pat-041>) · [PAT-022](<03 - Design Patterns Object creation.md#pat-022>)

**Evaluate** · [PAT-016](<03 - Design Patterns Object creation.md#pat-016>) · [PAT-004](<01 - Design Patterns Design principles.md#pat-004>) · [PAT-025](<04 - Design Patterns Structural patterns.md#pat-025>) · [PAT-020](<03 - Design Patterns Object creation.md#pat-020>) · [PAT-045](<07 - Design Patterns Refactoring decisions.md#pat-045>) · [PAT-029](<04 - Design Patterns Structural patterns.md#pat-029>) · [PAT-007](<01 - Design Patterns Design principles.md#pat-007>) · [PAT-014](<02 - Design Patterns Behavior selection.md#pat-014>) · [PAT-048](<07 - Design Patterns Refactoring decisions.md#pat-048>)

**Choose** · [PAT-002](<01 - Design Patterns Design principles.md#pat-002>) · [PAT-011](<02 - Design Patterns Behavior selection.md#pat-011>) · [PAT-019](<03 - Design Patterns Object creation.md#pat-019>) · [PAT-035](<05 - Design Patterns Events and workflows.md#pat-035>) · [PAT-042](<06 - Design Patterns State and traversal.md#pat-042>) · [PAT-030](<04 - Design Patterns Structural patterns.md#pat-030>)

**Diagnose** · [PAT-003](<01 - Design Patterns Design principles.md#pat-003>) · [PAT-006](<01 - Design Patterns Design principles.md#pat-006>) · [PAT-021](<03 - Design Patterns Object creation.md#pat-021>) · [PAT-037](<05 - Design Patterns Events and workflows.md#pat-037>) · [PAT-049](<07 - Design Patterns Refactoring decisions.md#pat-049>)

**Trace** · [PAT-024](<04 - Design Patterns Structural patterns.md#pat-024>) · [PAT-018](<03 - Design Patterns Object creation.md#pat-018>) · [PAT-012](<02 - Design Patterns Behavior selection.md#pat-012>) · [PAT-039](<06 - Design Patterns State and traversal.md#pat-039>) · [PAT-036](<05 - Design Patterns Events and workflows.md#pat-036>) · [PAT-046](<07 - Design Patterns Refactoring decisions.md#pat-046>) · [PAT-043](<06 - Design Patterns State and traversal.md#pat-043>)
