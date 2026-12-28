# 02 · Core Java

**Before the edits** · Evidence, line numbers and recommendations describe the original files. The links open today’s notes. See [changes and manual checks](manual-checks.md).

[Overview](README.md#file-review) · [Findings](findings.md) · [Previous course](01-dsa.md) · [Next course](03-design.md)

34 files reviewed · 34 site articles · 0 vault only · 0 used directly in the two directories

**Decision.** The course separates language guarantees from implementation behavior and offers a useful synthesis round. Preserve the code examples. Change when learners see the answer.

The 26 “Predict, correct, explain” tables have 108 prompt rows next to visible answer criteria. A learner scanning the first column can already see the result. In 01.01, predicting what happens to the caller after mutation and reassignment is the whole exercise. Move those criteria behind one disclosure per table. Keep example inputs above it, including on pages that already fold a different exercise. Use the separation in 08.00 as a model.

**Transfer.** Carry cancellation from 05.02 to a timed-out remote call, then ask whether the external action committed. Follow the JVM material with a heap-growth case as well as a CPU profile. The two measurements answer different questions.

## Ordered file review

The first column gives review order. File numbers in the links remain unchanged. Each row shows a source line or question to inspect and the result of the applicable checks. A partial route can need another reference even when this file works well. See the [review method](verification.md) for scope.

### Course pages

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 001 | [00.01 - Start Here](<../../Revision Library/Core Java - Syntax and Basic Coding/00.01 - Core Java - Start Here.md>)<br>Index or route | L9 · What you will be able to do | 14 linked notes | Retain the entry path. |
| 002 | [00.00 - Reading Index](<../../Revision Library/Core Java - Syntax and Basic Coding/00.00 - Core Java - Reading Index.md>)<br>Index or route | L7 · Course entry | 33 linked notes | Retain the entry path. |
| 003 | [00.02 - Course Intent](<../../Revision Library/Core Java - Syntax and Basic Coding/00.02 - Core Java - Course Intent.md>)<br>Index or route | L24 · Scope and boundaries | 4 linked notes | Retain the entry path. |
| 004 | [00.03 - Overall Roadmap](<../../Revision Library/Core Java - Syntax and Basic Coding/00.03 - Core Java - Overall Roadmap.md>)<br>Index or route | L22 · Phase 0 — Course foundation | 20 linked notes | Retain the entry path. |

### 01 Execution and Language Semantics

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 005 | [01.00 - Execution and Language Semantics](<../../Revision Library/Core Java - Syntax and Basic Coding/01 Execution and Language Semantics/01.00 - Core Java - Execution and Language Semantics.md>)<br>Prediction | L61 · Predict which command runs main: javac --release 21 Demo.java or java -cp . Demo? | 3 visible answer rows | Fold the criteria below these predictions. Keep the full table for review. |
| 006 | [01.01 - Values, References, and Equality](<../../Revision Library/Core Java - Syntax and Basic Coding/01 Execution and Language Semantics/01.01 - Core Java - Values, References, and Equality.md>)<br>Prediction | L65 · Predict the first output after update(caller) | 3 visible answer rows | Fold the criteria below these predictions. Keep the full table for review. |
| 007 | [01.02 - Numbers, Conversions, and Wrappers](<../../Revision Library/Core Java - Syntax and Basic Coding/01 Execution and Language Semantics/01.02 - Core Java - Numbers, Conversions, and Wrappers.md>)<br>Prediction | L97 · Predict tooLate and corrected | 3 visible answer rows | Fold the criteria below these predictions. Keep the full table for review. |
| 008 | [01.03 - Strings and Arrays](<../../Revision Library/Core Java - Syntax and Basic Coding/01 Execution and Language Semantics/01.03 - Core Java - Strings and Arrays.md>)<br>Prediction | L95 · Predict the UTF-16 and code-point counts for face | 3 visible answer rows | Fold the criteria below these predictions. Keep the full table for review. |

### 02 Objects Types and Contracts

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 009 | [02.00 - Objects, Types, and Contracts](<../../Revision Library/Core Java - Syntax and Basic Coding/02 Objects Types and Contracts/02.00 - Core Java - Objects, Types, and Contracts.md>)<br>Prediction | L84 · Predict the first output line | 3 visible answer rows | Fold the criteria below these predictions. Keep the full table for review. |
| 010 | [02.01 - Interfaces and Method Dispatch](<../../Revision Library/Core Java - Syntax and Basic Coding/02 Objects Types and Contracts/02.01 - Core Java - Interfaces and Method Dispatch.md>)<br>Prediction | L76 · Predict select(text) and receiver.name() | 3 visible answer rows | Fold the criteria below these predictions. Keep the full table for review. |
| 011 | [02.02 - Equality, Hashing, and Ordering](<../../Revision Library/Core Java - Syntax and Basic Coding/02 Objects Types and Contracts/02.02 - Core Java - Equality, Hashing, and Ordering.md>)<br>Prediction | L65 · Predict the first two outputs for the two UserId objects | 4 visible answer rows | Fold the criteria below these predictions. Keep the full table for review. |
| 012 | [02.03 - Generics and Erasure](<../../Revision Library/Core Java - Syntax and Basic Coding/02 Objects Types and Contracts/02.03 - Core Java - Generics and Erasure.md>)<br>Prediction | L95 · Predict the output of copy(source, destination) and sum(source) | 4 visible answer rows | Fold the criteria below these predictions. Keep the full table for review. |
| 013 | [02.04 - Records, Enums, and Sealed Types](<../../Revision Library/Core Java - Syntax and Basic Coding/02 Objects Types and Contracts/02.04 - Core Java - Records, Enums, and Sealed Types.md>)<br>Prediction | L86 · Predict snapshot.items() and describe(null) | 3 visible answer rows | Fold the criteria below these predictions. Keep the full table for review. |

### 03 Exceptions Resources and Core API Contracts

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 014 | [03.00 - Exceptions, Resources, and Core API Contracts](<../../Revision Library/Core Java - Syntax and Basic Coding/03 Exceptions Resources and Core API Contracts/03.00 - Core Java - Exceptions, Resources, and Core API Contracts.md>)<br>Prediction | L34 · Classify IOException, IllegalArgumentException, and OutOfMemoryError as checked or unchecked | 4 visible answer rows | Fold the criteria below these predictions. Keep the full table for review. |
| 015 | [03.01 - Resource Ownership and Try with Resources](<../../Revision Library/Core Java - Syntax and Basic Coding/03 Exceptions Resources and Core API Contracts/03.01 - Core Java - Resource Ownership and Try with Resources.md>)<br>Prediction | L132 · Predict the close order and primary/suppressed exceptions in the first case | 4 visible answer rows | Fold the criteria below these predictions. Keep the full table for review. |
| 016 | [03.02 - Collections, Views, and Iteration](<../../Revision Library/Core Java - Syntax and Basic Coding/03 Exceptions Resources and Core API Contracts/03.02 - Core Java - Collections, Views, and Iteration.md>)<br>Prediction | L92 · The caller wants an unmodifiable list whose membership and order do not reflect later changes to a mutable source collection… | 6 visible answer rows | Fold the criteria below these predictions. Keep the full table for review. |
| 017 | [03.03 - HashMap Internals (OpenJDK 21)](<../../Revision Library/Core Java - Syntax and Basic Coding/03 Exceptions Resources and Core API Contracts/03.03 - Core Java - HashMap Internals (OpenJDK 21).md>)<br>Lesson | L80 · In this implementation's putVal path, what happens when a ninth node is appended to a list bin at capacity 32? | 1 folded · 1 table · java | Retain |
| 018 | [03.04 - Time, Number, and File APIs](<../../Revision Library/Core Java - Syntax and Basic Coding/03 Exceptions Resources and Core API Contracts/03.04 - Core Java - Time, Number, and File APIs.md>)<br>Prediction | L105 · Which type should represent a due date with no time zone? Which type should represent when an event occurred globally? | 4 visible answer rows | Fold the criteria below these predictions. Keep the full table for review. |

### 04 Functional Java and Streams

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 019 | [04.00 - Functional Java and Streams](<../../Revision Library/Core Java - Syntax and Basic Coding/04 Functional Java and Streams/04.00 - Core Java - Functional Java and Streams.md>)<br>Prediction | L72 · Why does text -&gt; text.length() need a target type, and when can it be written as String::length? | 3 visible answer rows | Fold the criteria below these predictions. Keep the full table for review. |
| 020 | [04.01 - Stream Pipelines and Evaluation](<../../Revision Library/Core Java - Syntax and Basic Coding/04 Functional Java and Streams/04.01 - Core Java - Stream Pipelines and Evaluation.md>)<br>Prediction | L72 · What happens before findFirst() starts? | 5 visible answer rows | Fold the criteria below these predictions. Keep the full table for review. |
| 021 | [04.02 - Reductions, Collectors, and Parallel Streams](<../../Revision Library/Core Java - Syntax and Basic Coding/04 Functional Java and Streams/04.02 - Core Java - Reductions, Collectors, and Parallel Streams.md>)<br>Prediction | L118 · When is reduce(0, Integer::sum) safe to regroup? | 5 visible answer rows | Fold the criteria below these predictions. Keep the full table for review. |
| 022 | [04.03 - Optional and Missing Results](<../../Revision Library/Core Java - Syntax and Basic Coding/04 Functional Java and Streams/04.03 - Core Java - Optional and Missing Results.md>)<br>Prediction | L67 · What does the missing search produce, and why is the mapping safe? | 4 visible answer rows | Fold the criteria below these predictions. Keep the full table for review. |

### 05 Threads and Shared State

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 023 | [05.00 - Threads and Shared State](<../../Revision Library/Core Java - Syntax and Basic Coding/05 Threads and Shared State/05.00 - Core Java - Threads and Shared State.md>)<br>Prediction | L99 · Which thread executes new Thread(task, "worker").run()? Which executes it after start()? | 4 visible answer rows | Fold the criteria below these predictions. Keep the full table for review. |
| 024 | [05.01 - Memory Visibility, Locks, and Atomics](<../../Revision Library/Core Java - Syntax and Basic Coding/05 Threads and Shared State/05.01 - Core Java - Memory Visibility, Locks, and Atomics.md>)<br>Prediction | L144 · Two threads run volatile int count; count++. Does volatile prevent a lost update? | 5 visible answer rows | Fold the criteria below these predictions. Keep the full table for review. |
| 025 | [05.02 - Executors, Futures, and Cancellation](<../../Revision Library/Core Java - Syntax and Basic Coding/05 Threads and Shared State/05.02 - Core Java - Executors, Futures, and Cancellation.md>)<br>Prediction | L377 · Does Executor.execute(task) guarantee that another thread runs the task? | 8 visible answer rows | Fold the criteria below these predictions. Keep the full table for review. |
| 026 | [05.03 - Concurrent Collections and Liveness](<../../Revision Library/Core Java - Syntax and Basic Coding/05 Threads and Shared State/05.03 - Core Java - Concurrent Collections and Liveness.md>)<br>Prediction | L93 · Replace a concurrent get(key) followed by put(key, old + 1) | 5 visible answer rows | Fold the criteria below these predictions. Keep the full table for review. |
| 027 | [05.04 - Explicit Locks and Atomic State](<../../Revision Library/Core Java - Syntax and Basic Coding/05 Threads and Shared State/05.04 - Core Java - Explicit Locks and Atomic State.md>)<br>Lesson | L5 · Choose the smallest boundary that protects the rule | 1 folded · 1 table · java | Retain |
| 028 | [05.05 - ConcurrentHashMap in Practice](<../../Revision Library/Core Java - Syntax and Basic Coding/05 Threads and Shared State/05.05 - Core Java - ConcurrentHashMap in Practice.md>)<br>Lesson | L5 · Protect a mapping with one operation | 1 folded · 1 table · java | Retain |

### 06 Virtual Threads

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 029 | [06.00 - Virtual Threads](<../../Revision Library/Core Java - Syntax and Basic Coding/06 Virtual Threads/06.00 - Core Java - Virtual Threads.md>)<br>Prediction | L39 · A server handles many requests, most waiting on network I/O. Why might virtual threads help? | 4 visible answer rows | Fold the criteria below these predictions. Keep the full table for review. |
| 030 | [06.01 - Virtual Thread Tasks and Resource Limits](<../../Revision Library/Core Java - Syntax and Basic Coding/06 Virtual Threads/06.01 - Core Java - Virtual Thread Tasks and Resource Limits.md>)<br>Prediction | L260 · Does newVirtualThreadPerTaskExecutor() cap concurrent tasks at a fixed thread count? | 6 visible answer rows | Fold the criteria below these predictions. Keep the full table for review. |

### 07 JVM and Diagnostics

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 031 | [07.00 - JVM and Diagnostics](<../../Revision Library/Core Java - Syntax and Basic Coding/07 JVM and Diagnostics/07.00 - Core Java - JVM and Diagnostics.md>)<br>Prediction | L186 · A javap listing shows bytecode for a method. Does that establish the machine instructions HotSpot executed? | 4 visible answer rows | Fold the criteria below these predictions. Keep the full table for review. |
| 032 | [07.01 - Class Files, Loading, and Initialization](<../../Revision Library/Core Java - Syntax and Basic Coding/07 JVM and Diagnostics/07.01 - Core Java - Class Files, Loading, and Initialization.md>)<br>Prediction | L68 · Predict the four output lines before running Demo. Which line first initializes Target? | 4 visible answer rows | Fold the criteria below these predictions. Keep the full table for review. |
| 033 | [07.02 - Runtime Memory, Reachability, and GC](<../../Revision Library/Core Java - Syntax and Basic Coding/07 JVM and Diagnostics/07.02 - Core Java - Runtime Memory, Reachability, and GC.md>)<br>Prediction | L91 · A request is complete, but its Result remains in a static cache. Trace why it may remain in memory | 4 visible answer rows | Fold the criteria below these predictions. Keep the full table for review. |

### 08 Interview Synthesis

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 034 | [08.00 - Interview Synthesis](<../../Revision Library/Core Java - Syntax and Basic Coding/08 Interview Synthesis/08.00 - Core Java - Interview Synthesis.md>)<br>Synthesis | L228 · DSA transfer: preserve Two Sum's empty-array contract, then adapt at a caller boundary, for example Optional&lt;int&#91;&#93;&gt; result =… | 2 tables · java | Preserve the separate attempt and criteria sections as a model for the prediction tables. |
