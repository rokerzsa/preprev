# Core Java coverage and prompt review

[Delivery plan](<SDE II Interview Revision - Delivery Plan.md>) · [Tracker](<SDE II Interview Revision - Progress.md>) · [Ranked prompts](<SDE II Core Java - Ranked Questions.md#top-10>)

**Decision.** Preserve all 50 current IDs and the pilot ranking. A question tests an independent decision, prediction or diagnosis. The cases below identify what the worked answers and follow-ups must cover. They are editorial checks and must stay outside the practice export.

The ranking evidence is recorded in the [candidate report notes](<SDE II Core Java - Ranked Questions.md#ranking-notes>). Keep the core map questions separate because storage mechanics, equality contracts, concurrent updates, implementation selection and production diagnosis require different reasoning. Keep ranking distinct from difficulty. The last ten still test unique failure modes and version-specific behavior.

**Gap decisions.** Teach OOP through JAVA-009 and dispatch through JAVA-006. Expand JAVA-027 with concurrency internals rather than a second map prompt. Teach the thread lifecycle using the monitor trace in JAVA-026. Add a distinct, answered reflection and annotation example to JAVA-044, and serialization to JAVA-008. These are coverage allocations, not completed answers.

**Prompt precision.** Clarify that multiple calls share one end-to-end budget in JAVA-031. For JAVA-023 assume the writer executes once and state the reader's program order. For JAVA-026 assume correct monitor ownership. For JAVA-044 use deterministic printed labels, one class loader and a fresh JVM. In JAVA-050 identify add, remove and reassignment as separate operations. Make any added setup visible before an attempt.

| Permanent ID | Rank | Decision or mechanism | Worked coverage required |
| --- | ---: | --- | --- |
| [JAVA-001](<SDE II Core Java - Ranked Questions.md#java-001>) | 28 | Boxing and nulls | Compare identity, value and nullable input. Trace a null conditional expression. |
| [JAVA-002](<SDE II Core Java - Ranked Questions.md#java-002>) | 36 | CSV construction | Compare concatenation, builder and buffer. Show why per-method synchronization cannot preserve whole rows. |
| [JAVA-003](<SDE II Core Java - Ranked Questions.md#java-003>) | 2 | Equality contract | Contrast identity, equality, hash collisions and duplicate business IDs. Test symmetry and set membership. |
| [JAVA-004](<SDE II Core Java - Ranked Questions.md#java-004>) | 13 | String identity | Trace literals, new strings, intern and concatenation. Distinguish API guarantees from optimization. |
| [JAVA-005](<SDE II Core Java - Ranked Questions.md#java-005>) | 18 | Argument passing | Trace a copied reference before mutation and after reassignment. Include primitive values. |
| [JAVA-006](<SDE II Core Java - Ranked Questions.md#java-006>) | 24 | Method dispatch | Explain overload resolution, runtime overriding, static hiding and final methods with a compile-time counterexample. |
| [JAVA-007](<SDE II Core Java - Ranked Questions.md#java-007>) | 41 | Interface defaults | Resolve a diamond explicitly and contrast class and interface precedence. |
| [JAVA-008](<SDE II Core Java - Ranked Questions.md#java-008>) | 7 | Immutability | Defend all mutable boundaries. Cover shallow records and a serialization follow-up on restored invariants and transient fields. |
| [JAVA-009](<SDE II Core Java - Ranked Questions.md#java-009>) | 9 | Design choices | Demonstrate abstraction, encapsulation, inheritance and polymorphism in the notification design. Change one delivery mechanism. |
| [JAVA-010](<SDE II Core Java - Ranked Questions.md#java-010>) | 45 | Bulk map slowdown | Compare resizing, key distribution and allocation pressure. State what a profile or heap sample would distinguish. |
| [JAVA-011](<SDE II Core Java - Ranked Questions.md#java-011>) | 17 | Collection contracts | Choose by order, duplicates and access. Explain how Map relates to Collection. |
| [JAVA-012](<SDE II Core Java - Ranked Questions.md#java-012>) | 5 | Map choice | Use LinkedHashMap access order, ordering contracts, concurrency and null handling. |
| [JAVA-013](<SDE II Core Java - Ranked Questions.md#java-013>) | 25 | Sorting employees | Write and test a comparator chain. Include ties, null names and natural ordering. |
| [JAVA-014](<SDE II Core Java - Ranked Questions.md#java-014>) | 1 | Map internals | Trace a lookup, collision and resize. Separate the contract from OpenJDK thresholds. Test a changed key. |
| [JAVA-015](<SDE II Core Java - Ranked Questions.md#java-015>) | 27 | Iteration | Trace structural changes, safe removal, weak consistency and the limits of fail-fast checks. |
| [JAVA-016](<SDE II Core Java - Ranked Questions.md#java-016>) | 31 | Lists and queues | Compare access cost, end operations, locality and empty-queue behavior. |
| [JAVA-017](<SDE II Core Java - Ranked Questions.md#java-017>) | 6 | Pipeline execution | Show laziness, short circuiting, single use and a method reference. Compare intermediate and terminal operations. |
| [JAVA-018](<SDE II Core Java - Ranked Questions.md#java-018>) | 11 | Flattening | Trace nested mappings, distinct results, empty orders and encounter order. |
| [JAVA-019](<SDE II Core Java - Ranked Questions.md#java-019>) | 15 | Grouped salaries | Keep departments with one distinct salary. Test ties and empty data, then compare a bounded reduction. |
| [JAVA-020](<SDE II Core Java - Ranked Questions.md#java-020>) | 22 | Parallel streams | Identify pool behavior, associative operations, unsafe side effects and fair benchmarks. |
| [JAVA-021](<SDE II Core Java - Ranked Questions.md#java-021>) | 4 | Shared counter | Separate visibility, ordering and atomicity. Compare atomic increments and a multi-field invariant. |
| [JAVA-022](<SDE II Core Java - Ranked Questions.md#java-022>) | 10 | Deadlock | Draw the interleaving, use a stable lock order and verify progress. Read relevant thread dump evidence. |
| [JAVA-023](<SDE II Core Java - Ranked Questions.md#java-023>) | 19 | Memory model | State the data race, visibility limits and a valid publication path. |
| [JAVA-024](<SDE II Core Java - Ranked Questions.md#java-024>) | 26 | Producer and consumer | Bound memory and rehearse shutdown while full. Contrast a semaphore with a queue. |
| [JAVA-025](<SDE II Core Java - Ranked Questions.md#java-025>) | 37 | Timed locking | Trace failed acquisition, interruption, cleanup and fairness. |
| [JAVA-026](<SDE II Core Java - Ranked Questions.md#java-026>) | 42 | Monitor coordination | Trace thread states through start, contention, waiting, timed waiting and termination. Include spurious wakeups and monitor ownership. |
| [JAVA-027](<SDE II Core Java - Ranked Questions.md#java-027>) | 3 | Atomic map update | Explain OpenJDK concurrent map reads and contended updates. Contrast per-key operations with multi-step work. |
| [JAVA-028](<SDE II Core Java - Ranked Questions.md#java-028>) | 33 | Thread-local leakage | Reproduce with a single worker, handle failure and clear context between requests. |
| [JAVA-029](<SDE II Core Java - Ranked Questions.md#java-029>) | 43 | Functional interfaces | Show why capture fails. Compare a reduction with shared mutable state. |
| [JAVA-030](<SDE II Core Java - Ranked Questions.md#java-030>) | 48 | Code point counting | Test empty input, repeated supplementary symbols and encounter order. Add duplicate detection as a variation. |
| [JAVA-031](<SDE II Core Java - Ranked Questions.md#java-031>) | 8 | Deadline | Compare Future with CompletableFuture. Bound the entire operation, inspect partial failures and clean up the executor. |
| [JAVA-032](<SDE II Core Java - Ranked Questions.md#java-032>) | 14 | Executor sizing | Compare pool types, queue bounds, rejection and downstream limits. Estimate demand with stated assumptions. |
| [JAVA-033](<SDE II Core Java - Ranked Questions.md#java-033>) | 20 | Task failure | Contrast Runnable and Callable, uncaught exceptions and failure wrapped by Future.get. |
| [JAVA-034](<SDE II Core Java - Ranked Questions.md#java-034>) | 29 | Stage composition | Trace return types for mapping, flattening and combining. Include failure propagation. |
| [JAVA-035](<SDE II Core Java - Ranked Questions.md#java-035>) | 44 | Cancellation | Demonstrate cooperative interruption, cleanup and the limits of timeout-based cancellation. |
| [JAVA-036](<SDE II Core Java - Ranked Questions.md#java-036>) | 12 | Exception design | Choose checked or unchecked boundaries and model recoverable invalid rows separately from an unreadable file. |
| [JAVA-037](<SDE II Core Java - Ranked Questions.md#java-037>) | 32 | Resource safety | Trace initialization failure, reverse close order and suppressed exceptions. |
| [JAVA-038](<SDE II Core Java - Ranked Questions.md#java-038>) | 49 | Exception translation | Preserve causes and meaningful context. Show where to log once and how to avoid exposing input. |
| [JAVA-039](<SDE II Core Java - Ranked Questions.md#java-039>) | 38 | Optional | Compare eager and lazy defaults, absence and a nullable nested property. |
| [JAVA-040](<SDE II Core Java - Ranked Questions.md#java-040>) | 16 | Memory lifetime | Trace stack frames, references and reachability. Explain JVM versus JDK and runtime packaging. |
| [JAVA-041](<SDE II Core Java - Ranked Questions.md#java-041>) | 21 | Heap exhaustion | Compare live-set growth, allocation rate and retention paths. Include safe diagnostics and sensitive heap data. |
| [JAVA-042](<SDE II Core Java - Ranked Questions.md#java-042>) | 30 | GC pauses | Correlate pauses with latency, compare throughput and latency collector goals and show an alternative diagnosis. |
| [JAVA-043](<SDE II Core Java - Ranked Questions.md#java-043>) | 39 | High CPU | Use CPU profiles and thread samples. Separate contention from on-CPU work. |
| [JAVA-044](<SDE II Core Java - Ranked Questions.md#java-044>) | 46 | Class initialization | Trace class loading, linking and initialization. Include reflection on runtime annotations and the difference between class discovery and instantiation. |
| [JAVA-045](<SDE II Core Java - Ranked Questions.md#java-045>) | 34 | Wildcards | Demonstrate a safe copy, invariance, incompatible destinations and a negative compilation test. |
| [JAVA-046](<SDE II Core Java - Ranked Questions.md#java-046>) | 47 | Erasure | Explain the signature clash and a safe redesign. Add raw types and heap pollution. |
| [JAVA-047](<SDE II Core Java - Ranked Questions.md#java-047>) | 23 | Migration | Separate Java 8 features, later additions available by 17 and actual release dates. Test a dependency against the target runtime. |
| [JAVA-048](<SDE II Core Java - Ranked Questions.md#java-048>) | 35 | Closed outcome model | Compare records, sealed types and exhaustive matching with a non-preview Java 17 alternative. |
| [JAVA-049](<SDE II Core Java - Ranked Questions.md#java-049>) | 40 | Virtual threads | Bound database concurrency, identify CPU limits and label Java 21-specific behavior. |
| [JAVA-050](<SDE II Core Java - Ranked Questions.md#java-050>) | 50 | Static final | Distinguish reference stability from mutable contents. Contrast snapshots and unmodifiable views. |

**First pilot slice.** JAVA-014 (internals), JAVA-003 (contract), JAVA-027 (race), JAVA-021 (comparison), JAVA-012 (choice). Add JAVA-045 (generic coding), JAVA-006 (trace) and JAVA-041 (diagnosis) before closing the reusable format review. Continue with remaining IDs in priority order, grouped only where editing the same topic file helps.
