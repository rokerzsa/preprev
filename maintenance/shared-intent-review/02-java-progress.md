# 02 · Core Java — current source review

This log records the current pass in the order of [the original inventory](02-java.md). Earlier findings there describe the pre-edit state. Manual checks remain for the learner; no automated tests or builds are run.

| Order | Note | Finding and disposition | Manual verification |
|---:|---|---|---|
| 001 | Start Here | Course boundary, prerequisite route, practice loop and Java version caveat are coherent; retained. | Open each phase and the DSA entry from the course map. |
| 002 | Reading Index | Ordered course route includes all listed phases and lessons; retained. | Follow the numbered links in the rendered index. |
| 003 | Course Intent | Scope, practice separation, stable IDs and version-sensitive behavior are explicit; retained. | Check that the Java 21 baseline and actual runtime distinction are clear. |
| 004 | Overall Roadmap | Prerequisites, outcomes and optional depth align with the course intent; retained. | Follow phase links and compare the checks with the lesson sequence. |
| 005 | Execution and Language Semantics | The original prediction criteria are now folded and distinguish compilation from the runtime; retained. | Predict compile versus launch before opening the answer. |
| 006 | Values, References, and Equality | The initial attempt and reference-copy explanation are separated; retained. | Trace mutation and parameter reassignment before revealing the outputs. |
| 007 | Numbers, Conversions, and Wrappers | A second prediction exposed its boxed and floating-point results; folded the results and explanations. | Predict each comparison before opening the new answer callout. |
| 008 | Strings and Arrays | A second prediction exposed its identity and array-store results; folded the results and explanations. | Predict identity and the incompatible store before opening the new answer callout. |
| 009 | Objects, Types, and Contracts | Initialization order, invariants and final references are separated from the initial prediction; retained. | Trace both constructions and explain the mutable final reference. |
| 010 | Interfaces and Method Dispatch | Overload selection, overriding and default conflicts are distinguished; retained. | Predict the selected overload and receiver implementation before revealing them. |
| 011 | Equality, Hashing, and Ordering | Equality/hash and comparator overflow contracts are represented with a counterexample; retained. | Trace the unsafe comparator and explain the corrected ordering. |
| 012 | Generics and Erasure | A later raw-list prediction exposed its failure and explanation; folded both. | Identify the warning and failing read before opening the answer. |
| 013 | Records, Enums, and Sealed Types | Shallow immutability, reopened branches and Java release floors are explicit; retained. | Predict the mutation and null-switch results before revealing them. |
| 014 | Exceptions, Resources, and Core API Contracts | Checked versus unchecked exceptions and causal versus suppressed failures are correctly distinguished; retained. | Classify the three throwables and repair the catch order before revealing the answer. |
| 015 | Resource Ownership and Try with Resources | Resource ownership, reverse closing and initialization failure are covered; retained. | Trace primary and suppressed exceptions for all three cases. |
| 016 | Collections, Views, and Iteration | Snapshot, backing view, iteration and collection choice contracts are distinguished; retained. | Predict changes to each list and the reverse view before revealing the answer. |
| 017 | HashMap Internals | Public guarantees and pinned OpenJDK 21 implementation are separated, including collision and resize cases; retained. | Trace the capacity-doubling example and answer the folded recall. |
| 018 | Time, Number, and File APIs | Types, decimal equality and rounding, file ownership and explicit encoding are covered; retained. | Choose date/time types and explain decimal division before revealing answers. |
| 019 | Functional Java and Streams | Functional-interface target types and effectively final capture are distinguished; retained. | Predict capture and mutation behavior before revealing the answer. |
| 020 | Stream Pipelines and Evaluation | Laziness, encounter order, one-use pipelines and file stream ownership are covered; retained. | Trace the lazy pipeline and explain who closes the file stream. |
| 021 | Reductions, Collectors, and Parallel Streams | A later duplicate-key exercise exposed its result; folded that result and its explanation. | Choose a merge policy before opening the new answer callout. |
| 022 | Optional and Missing Results | Empty propagation, flatMap and eager versus deferred fallback are explicit; retained. | Predict fallback invocation and missing-result behavior. |
| 023 | Threads and Shared State | Direct invocation, start, cooperative interruption and join are distinguished; retained. | Explain which thread runs each task and what join establishes. |
| 024 | Memory Visibility, Locks, and Atomics | A later volatile-pair trace exposed the computed result immediately; folded the explanation and repair. | Compute the intermediate snapshot, then open the repair. |
| 025 | Executors, Futures, and Cancellation | Later saturation and cancellation exercises exposed their outputs; folded both. Added a lost-reply remote-write transfer case because local cancellation cannot establish the remote outcome. | Predict queue admission and cancellation outcomes, then reason about a timed-out write before revealing answers. |
| 026 | Concurrent Collections and Liveness | Per-key atomicity, iteration, queues, waits and starvation are separated by ownership; retained. | Diagnose the single-worker wait and choose the appropriate coordination boundary. |
| 027 | Explicit Locks and Atomic State | Guarded invariants, conditions and CAS retry behavior are demonstrated with scoped ownership; retained. | Work through the timed-reader and receipt practice case. |
| 028 | ConcurrentHashMap in Practice | Mapping atomicity, mutable values, implementation detail and multi-key boundaries are explicit; retained. | Explain the reservation and cleanup races and then check the practice answer. |
| 029 | Virtual Threads | Workload fit, downstream capacity and JDK-specific pinning are distinguished; retained. | Explain Java 21 versus JDK 24 monitor behavior and database limits. |
| 030 | Virtual Thread Tasks and Resource Limits | Admission, downstream permits, deadlines and actual cleanup have separate owners; retained. | Trace the A/B/C admission schedule and identify when each permit returns. |
| 031 | JVM and Diagnostics | Class-file evidence, owned-process diagnostics and wait shapes are distinguished; retained. | Explain what bytecode, JFR and live-process measurements establish. |
| 032 | Class Files, Loading, and Initialization | Initialization triggers, class-file evidence and lazy resolution are distinguished; retained. | Predict the four lines before revealing the answer. |
| 033 | Runtime Memory, Reachability, and GC | Added a heap-growth transfer case to distinguish retained heap evidence from CPU profiling and ordinary allocation. | Attempt the new case, then compare the suggested evidence with the CPU profile. |
| 034 | Interview Synthesis | Five integrated attempts precede separate answer criteria and DSA transfer routes; retained. | Attempt a case before scrolling to its criteria and follow its DSA link. |

**Source review complete:** all 34 inventory entries reviewed. Manual checks have not yet been performed.
