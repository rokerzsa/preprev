# Core Java — Overall Roadmap

[[Core Java - Start Here|← Start Here]] · [[Core Java - Course Intent|Course Intent]] · [DSA course](<../Data Structures and Algorithm/Start Here.md>)

This roadmap orders the course from Java behavior needed in everyday interview code to deeper platform fluency. The DSA course remains the route for algorithms, data structures, and problem solving; follow links there instead of duplicating those notes.

~~~mermaid
flowchart LR
    E["Execution and semantics"] --> O["Objects and type contracts"]
    O --> A["Exceptions and APIs"]
    A --> S["Streams"]
    S --> C["Concurrency and shared state"]
    C --> V["Virtual threads"]
    E --> J["JVM and diagnostics"]
    A --> X["Interview synthesis"]
    S --> X
    C --> X
    V --> X
    J --> X
~~~

## Phase 0 — Course foundation

**Deliverable:** this entry page, [[Core Java - Start Here]], and [[Core Java - Course Intent]]. Establish scope, version policy, course navigation, and the boundary with DSA.

**Ready when:** the reader can tell where a Java question belongs and how to move between Core Java notes and DSA practice.

## Phase 1 — Execution and language semantics

**Coverage:** how the JDK, compiler, JVM, runtime, and JRE concept fit together; compile and launch flow; primitive values and references; pass-by-value; aliasing and mutation; `==` identity versus logical equality; numeric promotion, casts, overflow, and boxing/unboxing including null unboxing; string immutability, `StringBuilder`, equality, and UTF-16 indexing; arrays and boundaries.

**Check:** predict a snippet's result, trace what a method call can mutate, and find an overflow, equality, or unboxing error.

## Phase 2 — Objects, types, and contracts

**Coverage:** initialization and construction; fields, methods, access, `final`, static/instance behavior, `this` and `super`, and encapsulation; composition and inheritance; interfaces, abstract classes, and default methods; overload resolution versus overriding and dynamic dispatch; `Object` methods and the `equals`/`hashCode` contract; `Comparable` and comparison contracts; generic invariance, bounds, wildcards and PECS, and type erasure; enums, records, sealed types, `instanceof` pattern matching, and pattern-matching `switch` as finalized in Java 21.

**Check:** trace a call or initialization order, repair an equality or comparison bug, and explain a generic signature or wildcard choice.

## Phase 3 — Exceptions, resources, and core API contracts

**Coverage:** checked and unchecked exceptions, the exception hierarchy, `throw` versus `throws`, propagation and recovery; `finally`, try-with-resources, and suppressed exceptions; the `List`, `Set`, `Queue`, `Deque`, and `Map` families; collection views versus copies, mutability, encounter order (including a brief Java 21 sequenced-collection note), iteration, and comparison. Treat fail-fast iterators as best-effort bug detection; concurrent iterators may be weakly consistent or snapshot-based as documented by their API. Include a compact reference for `java.time`, `BigInteger`/`BigDecimal`, and practical I/O.

Use the [DSA course](<../Data Structures and Algorithm/Start Here.md>) for collection selection, complexity, and algorithm examples; this phase explains Java contracts that affect correct use. Link to its existing [hash table model](<../Data Structures and Algorithm/01 Data Structures/02 Hash Tables/02.01 - How Hash Tables Work.md>), [`HashMap` in Java](<../Data Structures and Algorithm/01 Data Structures/02 Hash Tables/02.02 - HashMap in Java.md>), and [`HashSet` in Java](<../Data Structures and Algorithm/01 Data Structures/02 Hash Tables/02.03 - HashSet in Java.md>) notes instead of repeating their collision, resizing, and implementation details.

**Check:** explain resource-closing and suppression order, then fix a bug caused by aliasing a view, mutating an immutable result, or violating an equality/comparison contract.

## Phase 4 — Functional Java and streams

**Coverage:** functional interfaces, lambdas, method references, captured variables, stream sources and one-use pipelines, laziness, intermediate and terminal operations, `map`/`filter`/`flatMap`, short-circuiting, `findFirst` versus `findAny`, reduction versus collection, collectors, primitive streams, `Optional`, encounter order, and parallel-stream safety.

**Check:** predict whether and when a pipeline runs, choose a loop or stream with a clear reason, explain a short-circuiting operation, and repair code that relies on shared mutable state or side effects. Discuss performance only with workload-specific evidence; do not infer that a stream or parallel stream is faster by default.

## Phase 5 — Threads and shared state

**Coverage:** process versus thread; tasks, `Thread`, `Runnable`, and `Callable`; thread lifecycle and `start` versus `run`; interruption and cancellation; data races; intrinsic locks and `synchronized`; `volatile` visibility versus atomicity; Java Memory Model, happens-before, and safe publication; atomics; executors, practical thread-pool and work-queue choices, `Future` versus `CompletableFuture`, and concurrent collections such as `ConcurrentHashMap`; deadlock, starvation, and liveness. Recognize `wait`/`notify` and `ThreadLocal`, but keep their low-level details secondary to the higher-level concurrency APIs.

**Check:** diagnose a race or visibility problem, choose a suitable execution API, and explain how cancellation and cleanup affect tasks.

## Phase 6 — Virtual threads

**Coverage:** virtual versus platform threads; carriers and blocking I/O; scalability versus latency; CPU-bound limits; thread-per-task use with a virtual-thread executor; resource limits and admission control; thread-local considerations; and the JDK 24 change to monitor pinning in synchronized code. Structured concurrency and other preview APIs are version-tagged optional references.

**Check:** choose an approach for an I/O-heavy or CPU-heavy workload, explain the expected trade-off, and distinguish thread scalability from database or service capacity.

## Phase 7 — JVM and diagnostics

**Coverage:** compiler output and class files; loading, linking, and initialization; JVM runtime areas, including the specification's method area as an abstract concept and HotSpot Metaspace as an implementation detail, not a one-to-one synonym; stack frames and heap as useful mental models; allocation, reachability, garbage collection, retained references, and memory leaks; interpretation, JIT compilation, and warmup; JVM guarantees versus HotSpot choices; basic inspection with tools such as `javap` and `jcmd`.

**Check:** trace source through execution, reason about retained objects or stack growth, and explain what a JVM diagram does and does not guarantee. Collector comparisons, reference kinds, escape analysis, and tuning are optional deeper references unless practice shows a need.

## Phase 8 — Interview synthesis

**Coverage:** a compact exercise set combining code prediction, Java-specific correction, API choice, version awareness, and concise technical explanation. Link exercises to their prerequisites and relevant DSA practice.

**Check:** each outcome has an exercise, answer criteria, and a route to review the underlying concept. Record learner mastery only when supported by independent practice evidence.

## Optional reference lane

Keep these concise unless practice evidence creates a reason to go deeper: packages and classpath; Java modules; annotations and reflection; detailed I/O/NIO; GC collector comparisons, reference kinds, escape analysis, and tuning; structured concurrency and other preview features. Introduce modern features alongside the concepts they clarify, with their minimum Java version or preview status. Use a compact release note for context rather than a separate Java 8–27 feature catalogue. Mark version-sensitive content by release, and avoid unresolved links to notes that have not been created.

## Depth rule

For each feature, teach the contract and the mental model needed to use it first. Add implementation detail only when it explains observable behavior or a practical trade-off; leave deep internals in optional references. This keeps the course broad enough for the requested Java fluency without turning the roadmap into an encyclopedia.
