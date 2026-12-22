# Python coverage and prompt review

[Ranked prompts and evidence](<SDE II Python - Ranked Questions.md>) · [Agreed scope](<SDE II Technical Interview Questions - Coverage Plan.md#python>) · [Progress](<SDE II Interview Revision - Progress.md>)

## Scope decisions

Keep the main bank framework-independent. FastAPI owns request dispatch, dependency lifetimes and framework validation. Python owns callable behavior, task ownership, type hints and boundary checks. The SQL bank owns query plans and joins in the database. Python owns the observable pandas cardinality error and when to move aggregation upstream.

Use CPython 3.13.5 with its GIL enabled for the standard library examples, verified locally with the installed uv interpreter. Explain free-threaded builds separately without claiming a free-threaded run. The locally imported data and test environment is CPython 3.10.8 with NumPy 1.26.4, pandas 2.3.3 and pytest 9.0.2. Avoid assuming pandas 3 behavior. Use small fixtures, deterministic clocks and bounded workers. No live network dependency is needed for examples.

## Alternatives reviewed

- Fold standalone questions on reference counts, garbage collection and memory leaks into PY-037. Demand an experiment capable of distinguishing them.
- Cover lambda syntax in PY-012, arbitrary argument forwarding in PY-011 and callable wrappers in PY-013. Parameterized decorator order and timing an awaitable require separate tests.
- Combine module versus package with PY-042. Test environment drift separately in PY-041. Exclude Django ORM and web middleware questions here.
- Cover explicit iterator methods in PY-018 and PY-023. File ownership in PY-019 earns a separate prompt because abandoning a stream changes the resource problem.
- Treat positional selection, duplicate detection and null policies as one end-to-end pandas transformation in PY-048. Reserve PY-049 for cross-table cardinality and PY-050 for associative chunk aggregation. Keep numerical questions at application depth.
- Keep one practical key-contract question and one dataclass design exercise. The former tests lookup and hashing. The latter compares generated methods and mutable business state.
- Merge standalone quizzes on generators versus comprehensions and list versus tuple performance into the use cases. Exclude CPython opcode memorization, framework decorators, advanced array linear algebra and custom metaclasses from this generalist bank.

## Verification map

| Permanent ID | Rank | Topic | Required demonstration or challenge |
| --- | ---: | --- | --- |
| [PY-001](<SDE II Python - Ranked Questions.md#py-001>) | 2 | Names and object semantics | Show aliasing and default lifetime. Distinguish omitted from explicit None with a sentinel. |
| [PY-002](<SDE II Python - Ranked Questions.md#py-002>) | 11 | Names and object semantics | Identity, rich comparison, sentinels and implementation-specific interning. |
| [PY-003](<SDE II Python - Ranked Questions.md#py-003>) | 6 | Names and object semantics | Shallow, selective and deep copying. Shared aliases, cycles and noncopyable resources. |
| [PY-004](<SDE II Python - Ranked Questions.md#py-004>) | 17 | Names and object semantics | Argument sharing, in-place operations and rebinding. |
| [PY-005](<SDE II Python - Ranked Questions.md#py-005>) | 34 | Names and object semantics | Repeated references, independent construction, identity tests and mutable cell caveat. |
| [PY-006](<SDE II Python - Ranked Questions.md#py-006>) | 8 | Collections and transformations | Hashability, collisions, equality, stable keys and expected lookup costs. |
| [PY-007](<SDE II Python - Ranked Questions.md#py-007>) | 12 | Collections and transformations | Insertion order, seen set, complexity and bounded deduplication semantics. |
| [PY-008](<SDE II Python - Ranked Questions.md#py-008>) | 19 | Collections and transformations | Deque, set, tuple, Counter, list front removal, mutability and concurrency. |
| [PY-009](<SDE II Python - Ranked Questions.md#py-009>) | 25 | Collections and transformations | Stable sort, key function, defaultdict, missing values and groupby preconditions. |
| [PY-010](<SDE II Python - Ranked Questions.md#py-010>) | 38 | Collections and transformations | Dictionary replacement order, comprehension and explicit conflict checks. |
| [PY-011](<SDE II Python - Ranked Questions.md#py-011>) | 20 | Functions and decorators | Parameter kinds, duplicate arguments, forwarding and signature checks. |
| [PY-012](<SDE II Python - Ranked Questions.md#py-012>) | 7 | Functions and decorators | Late binding, closure cell, factory and default binding. |
| [PY-013](<SDE II Python - Ranked Questions.md#py-013>) | 1 | Functions and decorators | Definition time, call time, wraps, arbitrary arguments, exception-safe timing and recursion. |
| [PY-014](<SDE II Python - Ranked Questions.md#py-014>) | 13 | Functions and decorators | Factory parameters, bottom-up application, retry cap, nested timing evidence. |
| [PY-015](<SDE II Python - Ranked Questions.md#py-015>) | 22 | Functions and decorators | Await execution, fake monotonic clock, cancellation and preserving async semantics. |
| [PY-016](<SDE II Python - Ranked Questions.md#py-016>) | 28 | Functions and decorators | Local classification, LEGB, nonlocal versus global, independent closures. |
| [PY-017](<SDE II Python - Ranked Questions.md#py-017>) | 37 | Functions and decorators | Hashable arguments, freshness, cached references, concurrent duplicate work and cache metrics. |
| [PY-018](<SDE II Python - Ranked Questions.md#py-018>) | 4 | Iteration and resource ownership | Iterable, iterator, iter, next, yield, StopIteration, exhaustion and recreation. |
| [PY-019](<SDE II Python - Ranked Questions.md#py-019>) | 15 | Iteration and resource ownership | Generator pipeline, bounded line size, ownership, islice and malformed input policy. |
| [PY-020](<SDE II Python - Ranked Questions.md#py-020>) | 29 | Iteration and resource ownership | Eager versus lazy evaluation, outer iterable expression, filtering, error timing and memory. |
| [PY-021](<SDE II Python - Ranked Questions.md#py-021>) | 9 | Iteration and resource ownership | Enter, exit, generator cleanup, suppression, partial acquisition and contextlib. |
| [PY-022](<SDE II Python - Ranked Questions.md#py-022>) | 23 | Iteration and resource ownership | Explicit chaining, context, bare raise, exception hierarchy and finally return. |
| [PY-023](<SDE II Python - Ranked Questions.md#py-023>) | 39 | Iteration and resource ownership | Iterator protocol, generator method, chunking, empty inputs and partial batch. |
| [PY-024](<SDE II Python - Ranked Questions.md#py-024>) | 14 | Classes and protocols | Binding, self, cls, attribute lookup and subclass constructors. |
| [PY-025](<SDE II Python - Ranked Questions.md#py-025>) | 18 | Classes and protocols | C3 order, cooperative calls, compatible signatures, direct-base mistakes and composition. |
| [PY-026](<SDE II Python - Ranked Questions.md#py-026>) | 26 | Classes and protocols | Class versus instance attributes, mutable defaults and default_factory. |
| [PY-027](<SDE II Python - Ranked Questions.md#py-027>) | 31 | Classes and protocols | Generated equality and hashing, frozen shallow state, separate identity and mutable data. |
| [PY-028](<SDE II Python - Ranked Questions.md#py-028>) | 40 | Classes and protocols | Descriptor access, backing storage, invariants, recursion and private conventions. |
| [PY-029](<SDE II Python - Ranked Questions.md#py-029>) | 3 | Concurrency and async work | GIL-enabled and free-threaded CPython, native extensions, serialization, capacity and measurement. |
| [PY-030](<SDE II Python - Ranked Questions.md#py-030>) | 16 | Concurrency and async work | Compound operations, lock scope, in-flight state, failure recovery and cross-process limits. |
| [PY-031](<SDE II Python - Ranked Questions.md#py-031>) | 36 | Concurrency and async work | Startup, serialization, chunksize, top-level picklable functions and main guard. |
| [PY-032](<SDE II Python - Ranked Questions.md#py-032>) | 5 | Concurrency and async work | Cooperative scheduling, blocking I/O, to_thread, cancellation limits and native clients. |
| [PY-033](<SDE II Python - Ranked Questions.md#py-033>) | 10 | Concurrency and async work | Coroutine versus task, TaskGroup, timeout, ExceptionGroup, gather and child cleanup. |
| [PY-034](<SDE II Python - Ranked Questions.md#py-034>) | 32 | Concurrency and async work | CancelledError, propagation, finally, cancellation points and wait_for behavior. |
| [PY-035](<SDE II Python - Ranked Questions.md#py-035>) | 27 | Concurrency and async work | Bounded queue, worker count, producer backpressure, cleanup and result streaming. |
| [PY-036](<SDE II Python - Ranked Questions.md#py-036>) | 33 | Runtime and diagnostics | Parsing, code objects, bytecode, interpreter, cache validation and implementation boundaries. |
| [PY-037](<SDE II Python - Ranked Questions.md#py-037>) | 21 | Runtime and diagnostics | Reference counting, cyclic GC, tracemalloc, RSS, cache bounds and native allocations. |
| [PY-038](<SDE II Python - Ranked Questions.md#py-038>) | 44 | Runtime and diagnostics | Wall time versus CPU time, cProfile, query counts, tracing and controlled measurement. |
| [PY-039](<SDE II Python - Ranked Questions.md#py-039>) | 30 | Typing, packaging and tests | Static hints, TypedDict, optional keys versus optional values, runtime validation and bool. |
| [PY-040](<SDE II Python - Ranked Questions.md#py-040>) | 41 | Typing, packaging and tests | Structural typing, TypeVar, generic functions and runtime limitations. |
| [PY-041](<SDE II Python - Ranked Questions.md#py-041>) | 46 | Typing, packaging and tests | Virtual environments, interpreter-linked pip, import paths, pyproject and dependency locks. |
| [PY-042](<SDE II Python - Ranked Questions.md#py-042>) | 35 | Typing, packaging and tests | Module caching, packages, partially initialized modules, __main__ and separate processes. |
| [PY-043](<SDE II Python - Ranked Questions.md#py-043>) | 24 | Typing, packaging and tests | Patch at lookup site, fixtures, parametrization, call counts and permanent errors. |
| [PY-044](<SDE II Python - Ranked Questions.md#py-044>) | 42 | Typing, packaging and tests | Fixture lifetimes, teardown after failure, monkeypatch and independent ordering. |
| [PY-045](<SDE II Python - Ranked Questions.md#py-045>) | 45 | NumPy and pandas | Vectorization, repetition, fixed-width overflow, nbytes and conversion costs. |
| [PY-046](<SDE II Python - Ranked Questions.md#py-046>) | 47 | NumPy and pandas | Trailing dimensions, singleton axes, vectorization, wrong-axis values and temporary arrays. |
| [PY-047](<SDE II Python - Ranked Questions.md#py-047>) | 48 | NumPy and pandas | Basic slicing, advanced indexing, assignment target versus read result and deliberate copies. |
| [PY-048](<SDE II Python - Ranked Questions.md#py-048>) | 49 | NumPy and pandas | loc versus iloc, sorting, duplicated keys, groupby nulls and min_count. |
| [PY-049](<SDE II Python - Ranked Questions.md#py-049>) | 43 | NumPy and pandas | Cardinality, duplicate keys, validate, indicator, null joins, reconciliation and SQL comparison. |
| [PY-050](<SDE II Python - Ranked Questions.md#py-050>) | 50 | NumPy and pandas | Partial sums and counts, nulls, group cardinality, chunk memory and database pushdown. |

## Authoring order

Start with the first ten, then continue in rank order. Use one canonical answer per ID. Test sync and async timing separately, verify generator shutdown on early exit and include an explicit merge reconciliation. Keep evidence and ranks outside neutral exports.
