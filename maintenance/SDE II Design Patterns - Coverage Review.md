# Design Patterns coverage and prompt review

[Ranked questions](<SDE II Design Patterns - Ranked Questions.md>) · [Progress](<SDE II Interview Revision - Progress.md>)

## Selection decisions

Start with the cost of changing checkout. Cover SOLID, dependency direction, ownership and composition alongside the patterns. Keep complete object modelling in LLD. Compare a branch, a data mapping and polymorphism before choosing a design.

## Pattern map

- Abstract Factory · [PAT-019](<SDE II Design Patterns - Ranked Questions.md#pat-019>)
- Builder · [PAT-017](<SDE II Design Patterns - Ranked Questions.md#pat-017>), [PAT-021](<SDE II Design Patterns - Ranked Questions.md#pat-021>)
- Factory Method · [PAT-015](<SDE II Design Patterns - Ranked Questions.md#pat-015>), [PAT-022](<SDE II Design Patterns - Ranked Questions.md#pat-022>)
- Prototype · [PAT-020](<SDE II Design Patterns - Ranked Questions.md#pat-020>)
- Singleton · [PAT-016](<SDE II Design Patterns - Ranked Questions.md#pat-016>), [PAT-018](<SDE II Design Patterns - Ranked Questions.md#pat-018>), [PAT-045](<SDE II Design Patterns - Ranked Questions.md#pat-045>)
- Adapter · [PAT-023](<SDE II Design Patterns - Ranked Questions.md#pat-023>), [PAT-004](<SDE II Design Patterns - Ranked Questions.md#pat-004>), [PAT-005](<SDE II Design Patterns - Ranked Questions.md#pat-005>), [PAT-007](<SDE II Design Patterns - Ranked Questions.md#pat-007>), [PAT-047](<SDE II Design Patterns - Ranked Questions.md#pat-047>)
- Bridge · [PAT-028](<SDE II Design Patterns - Ranked Questions.md#pat-028>), [PAT-049](<SDE II Design Patterns - Ranked Questions.md#pat-049>)
- Composite · [PAT-026](<SDE II Design Patterns - Ranked Questions.md#pat-026>)
- Decorator · [PAT-024](<SDE II Design Patterns - Ranked Questions.md#pat-024>), [PAT-046](<SDE II Design Patterns - Ranked Questions.md#pat-046>)
- Facade · [PAT-003](<SDE II Design Patterns - Ranked Questions.md#pat-003>), [PAT-027](<SDE II Design Patterns - Ranked Questions.md#pat-027>)
- Flyweight · [PAT-029](<SDE II Design Patterns - Ranked Questions.md#pat-029>)
- Proxy · [PAT-025](<SDE II Design Patterns - Ranked Questions.md#pat-025>), [PAT-030](<SDE II Design Patterns - Ranked Questions.md#pat-030>)
- Chain of Responsibility · [PAT-032](<SDE II Design Patterns - Ranked Questions.md#pat-032>), [PAT-036](<SDE II Design Patterns - Ranked Questions.md#pat-036>)
- Command · [PAT-033](<SDE II Design Patterns - Ranked Questions.md#pat-033>)
- Interpreter · [PAT-042](<SDE II Design Patterns - Ranked Questions.md#pat-042>)
- Iterator · [PAT-040](<SDE II Design Patterns - Ranked Questions.md#pat-040>)
- Mediator · [PAT-035](<SDE II Design Patterns - Ranked Questions.md#pat-035>)
- Memento · [PAT-038](<SDE II Design Patterns - Ranked Questions.md#pat-038>), [PAT-043](<SDE II Design Patterns - Ranked Questions.md#pat-043>)
- Observer · [PAT-031](<SDE II Design Patterns - Ranked Questions.md#pat-031>), [PAT-034](<SDE II Design Patterns - Ranked Questions.md#pat-034>), [PAT-037](<SDE II Design Patterns - Ranked Questions.md#pat-037>)
- State · [PAT-009](<SDE II Design Patterns - Ranked Questions.md#pat-009>), [PAT-039](<SDE II Design Patterns - Ranked Questions.md#pat-039>), [PAT-050](<SDE II Design Patterns - Ranked Questions.md#pat-050>)
- Strategy · [PAT-008](<SDE II Design Patterns - Ranked Questions.md#pat-008>), [PAT-001](<SDE II Design Patterns - Ranked Questions.md#pat-001>), [PAT-002](<SDE II Design Patterns - Ranked Questions.md#pat-002>), [PAT-011](<SDE II Design Patterns - Ranked Questions.md#pat-011>), [PAT-044](<SDE II Design Patterns - Ranked Questions.md#pat-044>), [PAT-012](<SDE II Design Patterns - Ranked Questions.md#pat-012>), [PAT-006](<SDE II Design Patterns - Ranked Questions.md#pat-006>), [PAT-013](<SDE II Design Patterns - Ranked Questions.md#pat-013>), [PAT-048](<SDE II Design Patterns - Ranked Questions.md#pat-048>)
- Template Method · [PAT-010](<SDE II Design Patterns - Ranked Questions.md#pat-010>), [PAT-014](<SDE II Design Patterns - Ranked Questions.md#pat-014>)
- Visitor · [PAT-041](<SDE II Design Patterns - Ranked Questions.md#pat-041>)

## Verification strategy

Compile and run the Java 21 examples with deterministic fake providers. Check each bank prompt and local link at source level. Reserve rendered verification for the final audit.

| ID | Rank | Topic | Required demonstration |
| --- | ---: | --- | --- |
| [PAT-008](<SDE II Design Patterns - Ranked Questions.md#pat-008>) | 1 | Behavior selection | Refactor dispatch in Java 21 and compare a data mapping. |
| [PAT-001](<SDE II Design Patterns - Ranked Questions.md#pat-001>) | 2 | Design principles | Give a concrete change or contract test for each principle. |
| [PAT-015](<SDE II Design Patterns - Ranked Questions.md#pat-015>) | 3 | Object creation | Locate the creation decision and identify product families. |
| [PAT-016](<SDE II Design Patterns - Ranked Questions.md#pat-016>) | 4 | Object creation | Separate scope, publication and mutation. |
| [PAT-002](<SDE II Design Patterns - Ranked Questions.md#pat-002>) | 5 | Design principles | Swap a policy while preserving the order invariant. |
| [PAT-023](<SDE II Design Patterns - Ranked Questions.md#pat-023>) | 6 | Structural patterns | Trace one call across boundaries and assign responsibilities. |
| [PAT-017](<SDE II Design Patterns - Ranked Questions.md#pat-017>) | 7 | Object creation | Compare Builder with a constructor or record and enforce validity. |
| [PAT-031](<SDE II Design Patterns - Ranked Questions.md#pat-031>) | 8 | Events and workflows | Handle lifecycle, failure isolation and durable delivery. |
| [PAT-009](<SDE II Design Patterns - Ranked Questions.md#pat-009>) | 9 | Behavior selection | Separate lifecycle transitions from interchangeable algorithms. |
| [PAT-003](<SDE II Design Patterns - Ranked Questions.md#pat-003>) | 10 | Design principles | Identify independent changes and cohesive orchestration. |
| [PAT-010](<SDE II Design Patterns - Ranked Questions.md#pat-010>) | 11 | Behavior selection | Separate a fixed skeleton from independent policies. |
| [PAT-004](<SDE II Design Patterns - Ranked Questions.md#pat-004>) | 12 | Design principles | Define promises, optional behavior and narrow interfaces. |
| [PAT-024](<SDE II Design Patterns - Ranked Questions.md#pat-024>) | 13 | Structural patterns | Compare attempt and logical-call observations. |
| [PAT-005](<SDE II Design Patterns - Ranked Questions.md#pat-005>) | 14 | Design principles | Define a consumer-owned port and wire an implementation. |
| [PAT-032](<SDE II Design Patterns - Ranked Questions.md#pat-032>) | 15 | Events and workflows | Make ordering and termination explicit. |
| [PAT-018](<SDE II Design Patterns - Ranked Questions.md#pat-018>) | 16 | Object creation | Explain class initialization, publication and failed setup. |
| [PAT-011](<SDE II Design Patterns - Ranked Questions.md#pat-011>) | 17 | Behavior selection | Distinguish stable variants, configurable data and new behavior. |
| [PAT-033](<SDE II Design Patterns - Ranked Questions.md#pat-033>) | 18 | Events and workflows | Trace queueing, parameters and retry identity. |
| [PAT-025](<SDE II Design Patterns - Ranked Questions.md#pat-025>) | 19 | Structural patterns | Test cache hits and direct access paths. |
| [PAT-044](<SDE II Design Patterns - Ranked Questions.md#pat-044>) | 20 | Refactoring decisions | Use characterization tests and incremental migration. |
| [PAT-038](<SDE II Design Patterns - Ranked Questions.md#pat-038>) | 21 | State and traversal | Compare inverse commands, snapshots and compensation. |
| [PAT-026](<SDE II Design Patterns - Ranked Questions.md#pat-026>) | 22 | Structural patterns | Model leaves and containers without unsafe operations. |
| [PAT-019](<SDE II Design Patterns - Ranked Questions.md#pat-019>) | 23 | Object creation | Create compatible families and test the extension cost. |
| [PAT-012](<SDE II Design Patterns - Ranked Questions.md#pat-012>) | 24 | Behavior selection | Reject ambiguous routing and test configuration gaps. |
| [PAT-006](<SDE II Design Patterns - Ranked Questions.md#pat-006>) | 25 | Design principles | Separate a shared rule from unrelated representations. |
| [PAT-027](<SDE II Design Patterns - Ranked Questions.md#pat-027>) | 26 | Structural patterns | Limit orchestration and define outcome ownership. |
| [PAT-034](<SDE II Design Patterns - Ranked Questions.md#pat-034>) | 27 | Events and workflows | Explain delivery timing, durability and duplicate handling. |
| [PAT-039](<SDE II Design Patterns - Ranked Questions.md#pat-039>) | 28 | State and traversal | Enforce a conditional transition at the authority. |
| [PAT-020](<SDE II Design Patterns - Ranked Questions.md#pat-020>) | 29 | Object creation | Use Prototype and test ownership of mutable children. |
| [PAT-028](<SDE II Design Patterns - Ranked Questions.md#pat-028>) | 30 | Structural patterns | Separate two axes of variation from legacy translation. |
| [PAT-040](<SDE II Design Patterns - Ranked Questions.md#pat-040>) | 31 | State and traversal | Handle cursors, repeated probes and empty pages. |
| [PAT-035](<SDE II Design Patterns - Ranked Questions.md#pat-035>) | 32 | Events and workflows | Centralize interaction rules without circular callbacks. |
| [PAT-045](<SDE II Design Patterns - Ranked Questions.md#pat-045>) | 33 | Refactoring decisions | Expose requirements and contain dynamic lookup. |
| [PAT-029](<SDE II Design Patterns - Ranked Questions.md#pat-029>) | 34 | Structural patterns | Separate shared immutable state from per-marker data. |
| [PAT-013](<SDE II Design Patterns - Ranked Questions.md#pat-013>) | 35 | Behavior selection | Compare function objects and explicit named implementations. |
| [PAT-036](<SDE II Design Patterns - Ranked Questions.md#pat-036>) | 36 | Events and workflows | Contrast processing pipeline and exclusive responsibility. |
| [PAT-041](<SDE II Design Patterns - Ranked Questions.md#pat-041>) | 37 | State and traversal | Compare Visitor with Java 21 exhaustive pattern switches. |
| [PAT-021](<SDE II Design Patterns - Ranked Questions.md#pat-021>) | 38 | Object creation | Isolate mutable construction and copy collections. |
| [PAT-007](<SDE II Design Patterns - Ranked Questions.md#pat-007>) | 39 | Design principles | Identify temporal and semantic coupling. |
| [PAT-042](<SDE II Design Patterns - Ranked Questions.md#pat-042>) | 40 | State and traversal | Model a tiny grammar and bound evaluation. |
| [PAT-046](<SDE II Design Patterns - Ranked Questions.md#pat-046>) | 41 | Refactoring decisions | Infer intent from actual delegation and traversal. |
| [PAT-037](<SDE II Design Patterns - Ranked Questions.md#pat-037>) | 42 | Events and workflows | Trace strong references and deterministic unsubscription. |
| [PAT-022](<SDE II Design Patterns - Ranked Questions.md#pat-022>) | 43 | Object creation | Compare names, caching and construction control. |
| [PAT-030](<SDE II Design Patterns - Ranked Questions.md#pat-030>) | 44 | Structural patterns | Expose latency, timeout and ambiguous completion through a proxy. |
| [PAT-014](<SDE II Design Patterns - Ranked Questions.md#pat-014>) | 45 | Behavior selection | Fix mandatory steps and restrict extension points. |
| [PAT-043](<SDE II Design Patterns - Ranked Questions.md#pat-043>) | 46 | State and traversal | Limit memento visibility, retention and aliasing. |
| [PAT-047](<SDE II Design Patterns - Ranked Questions.md#pat-047>) | 47 | Refactoring decisions | Separate shared contracts, wiring and boundary tests. |
| [PAT-048](<SDE II Design Patterns - Ranked Questions.md#pat-048>) | 48 | Refactoring decisions | Price complexity and identify a trigger for change. |
| [PAT-049](<SDE II Design Patterns - Ranked Questions.md#pat-049>) | 49 | Refactoring decisions | Replace independent variations behind a compatibility boundary. |
| [PAT-050](<SDE II Design Patterns - Ranked Questions.md#pat-050>) | 50 | Refactoring decisions | Combine routing, translation, durable state and follow-up handling. |
