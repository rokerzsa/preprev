# JavaScript coverage and prompt review

[Ranked prompts and evidence](<SDE II JavaScript - Ranked Questions.md>) · [Progress](<SDE II Interview Revision - Progress.md>)

## Boundaries and overlap decisions

Keep browser event dispatch, scheduling, DOM manipulation, cookies, cross-origin policy, request handling, script loading, storage and leaks here. React owns component lifecycles, reconciliation and UI integration. TypeScript owns static type contracts. HTTP owns protocol-level reasoning, while this bank evaluates what a browser caller can observe.

- Combine generic hoisting vocabulary with the early-read cases. Keep shadowing in JS-004 because a visible outer name and typeof lead to a separate incorrect prediction.
- Fold classic IIFE exercises into JS-001. JS-003 asks for independent state, and JS-050 asks whether that state outlives the UI.
- Merge standalone microtask definitions with JS-026. Separate the await continuation trace, missing promise return, combinator policies and starvation because the observable corrections differ.
- Exclude memorized framework APIs, full Promise polyfills, coercion trick lists and unrelated coding puzzles. Include one full autocomplete sequence across JS-033, JS-035, JS-036 and JS-040.
- Keep cookie matching distinct from whether the page may read a cross-origin response. Avoid relying on third-party cookie availability. Use local fixtures and no external service requests for worked tests.

## Verification strategy

Use Node 24 for portable language examples, controlled timers and local fake clients. Browser-only claims require browser documentation and a clear manual or automated browser fixture. Distinguish host-specific observations from ECMAScript guarantees. Test stale completions in both orders, errors after navigation and cleanup of listeners and timers.

## Verification map

| ID | Rank | Topic | Required demonstration or challenge |
| --- | ---: | --- | --- |
| [JS-001](<SDE II JavaScript - Ranked Questions.md#js-001>) | 2 | Bindings and closures | Lexical environments, per-iteration bindings, var scope and factory capture. |
| [JS-002](<SDE II JavaScript - Ranked Questions.md#js-002>) | 6 | Bindings and closures | Instantiation versus initialization, const reference stability and early syntax errors. |
| [JS-003](<SDE II JavaScript - Ranked Questions.md#js-003>) | 19 | Bindings and closures | Closures, encapsulation, scope lifetime and retained references. |
| [JS-004](<SDE II JavaScript - Ranked Questions.md#js-004>) | 30 | Bindings and closures | Lexical shadowing, TDZ versus unresolvable name and block scope. |
| [JS-005](<SDE II JavaScript - Ranked Questions.md#js-005>) | 41 | Bindings and closures | Function declaration initialization, expression assignment, TypeError versus ReferenceError. |
| [JS-006](<SDE II JavaScript - Ranked Questions.md#js-006>) | 4 | Functions and receivers | Call site, strict this, bind and lexical wrappers. |
| [JS-007](<SDE II JavaScript - Ranked Questions.md#js-007>) | 16 | Functions and receivers | Lexical this and arguments, new, prototype and concise return syntax. |
| [JS-008](<SDE II JavaScript - Ranked Questions.md#js-008>) | 22 | Functions and receivers | Receiver, argument forms, partial application and rebinding. |
| [JS-009](<SDE II JavaScript - Ranked Questions.md#js-009>) | 37 | Functions and receivers | Higher-order functions, forwarding, exceptions, promise identity and instrumentation. |
| [JS-010](<SDE II JavaScript - Ranked Questions.md#js-010>) | 45 | Functions and receivers | Explicit state, throw policy, receiver, in-flight sharing and rejection reset. |
| [JS-011](<SDE II JavaScript - Ranked Questions.md#js-011>) | 10 | Values and equality | Coercion, SameValue, SameValueZero and object identity. |
| [JS-012](<SDE II JavaScript - Ranked Questions.md#js-012>) | 25 | Values and equality | Nullish versus falsy, default trigger, optional chain boundaries and absent keys. |
| [JS-013](<SDE II JavaScript - Ranked Questions.md#js-013>) | 33 | Values and equality | Primitive conversion, operator-specific coercion, finite values and validation policy. |
| [JS-014](<SDE II JavaScript - Ranked Questions.md#js-014>) | 42 | Values and equality | Floating point, integer minor units, safe integers, BigInt and JSON boundaries. |
| [JS-015](<SDE II JavaScript - Ranked Questions.md#js-015>) | 46 | Values and equality | Object versus array serialization, toJSON, explicit schemas, cycles and BigInt. |
| [JS-016](<SDE II JavaScript - Ranked Questions.md#js-016>) | 8 | Objects and prototypes | Shared references, immutable path update, deep clone limitations and transfer. |
| [JS-017](<SDE II JavaScript - Ranked Questions.md#js-017>) | 11 | Objects and prototypes | Prototype chain, shadowing, receiver, hasOwn and in operator. |
| [JS-018](<SDE II JavaScript - Ranked Questions.md#js-018>) | 27 | Objects and prototypes | Allocation, prototype linkage, constructor returns, class and static semantics. |
| [JS-019](<SDE II JavaScript - Ranked Questions.md#js-019>) | 34 | Objects and prototypes | Bindings, property descriptors, shallow freeze, strict errors and accessor caveats. |
| [JS-020](<SDE II JavaScript - Ranked Questions.md#js-020>) | 47 | Objects and prototypes | Getters, enumerable, writable, configurable and private fields. |
| [JS-021](<SDE II JavaScript - Ranked Questions.md#js-021>) | 15 | Arrays and iteration | Callback contracts, initial accumulator, side effects and sparse arrays. |
| [JS-022](<SDE II JavaScript - Ranked Questions.md#js-022>) | 23 | Arrays and iteration | Insertion order, key types, membership versus associated values and duplicate tie policy. |
| [JS-023](<SDE II JavaScript - Ranked Questions.md#js-023>) | 31 | Arrays and iteration | Stable sort, numeric comparator, toSorted, missing data and shallow copy. |
| [JS-024](<SDE II JavaScript - Ranked Questions.md#js-024>) | 38 | Arrays and iteration | Own enumerable keys, prototype traversal, iterators and sparse arrays. |
| [JS-025](<SDE II JavaScript - Ranked Questions.md#js-025>) | 44 | Arrays and iteration | Generator, iterator protocol, cleanup, partial input and replay. |
| [JS-026](<SDE II JavaScript - Ranked Questions.md#js-026>) | 1 | Promises and scheduling | Call stack, tasks, microtask checkpoints, nested scheduling and rendering opportunities. |
| [JS-027](<SDE II JavaScript - Ranked Questions.md#js-027>) | 5 | Promises and scheduling | Resolution policies, input ordering, empty input, AggregateError and cancellation. |
| [JS-028](<SDE II JavaScript - Ranked Questions.md#js-028>) | 7 | Promises and scheduling | Async execution before await, continuation timing and queued reactions. |
| [JS-029](<SDE II JavaScript - Ranked Questions.md#js-029>) | 13 | Promises and scheduling | Missing return, promise adoption, thrown errors, recovery and finally. |
| [JS-030](<SDE II JavaScript - Ranked Questions.md#js-030>) | 20 | Promises and scheduling | Callback returns, for of, map with all, ordering and unhandled rejection. |
| [JS-031](<SDE II JavaScript - Ranked Questions.md#js-031>) | 26 | Promises and scheduling | Worker loop, stable indices, sync throws, rejection policy and bounded scheduling. |
| [JS-032](<SDE II JavaScript - Ranked Questions.md#js-032>) | 40 | Promises and scheduling | Constructor executor, reaction order, settlement, finally override and error propagation. |
| [JS-033](<SDE II JavaScript - Ranked Questions.md#js-033>) | 3 | Timers and cancellation | Timer replacement, closure state, clearTimeout, test clock and lifecycle. |
| [JS-034](<SDE II JavaScript - Ranked Questions.md#js-034>) | 17 | Timers and cancellation | Leading edge, trailing edge, clock, cancellation and frame-based alternatives. |
| [JS-035](<SDE II JavaScript - Ranked Questions.md#js-035>) | 9 | Timers and cancellation | Sequence token, AbortController, stale errors, loading state and clearing input. |
| [JS-036](<SDE II JavaScript - Ranked Questions.md#js-036>) | 29 | Timers and cancellation | Abort during body reads, timeout reason, timer cleanup and caller cancellation. |
| [JS-037](<SDE II JavaScript - Ranked Questions.md#js-037>) | 48 | Timers and cancellation | Long tasks, microtask starvation, yielding, animation frames and workers. |
| [JS-038](<SDE II JavaScript - Ranked Questions.md#js-038>) | 12 | DOM and event handling | Delegation, closest, target, currentTarget, containment, nested lists and cleanup. |
| [JS-039](<SDE II JavaScript - Ranked Questions.md#js-039>) | 24 | DOM and event handling | Event phases, cancelability, defaults, same-node listeners and passive listeners. |
| [JS-040](<SDE II JavaScript - Ranked Questions.md#js-040>) | 35 | DOM and event handling | Function identity, capture flag, AbortSignal, once and cleanup ownership. |
| [JS-041](<SDE II JavaScript - Ranked Questions.md#js-041>) | 43 | DOM and event handling | Parse blocking, execution order, dynamic loading, readyState and rendering. |
| [JS-042](<SDE II JavaScript - Ranked Questions.md#js-042>) | 49 | DOM and event handling | DOM nodes, textContent, URL policy, fragments and delegated events. |
| [JS-043](<SDE II JavaScript - Ranked Questions.md#js-043>) | 14 | Browser networking and storage | Origin, OPTIONS, network panel, allowed methods and headers, credentials and simple requests. |
| [JS-044](<SDE II JavaScript - Ranked Questions.md#js-044>) | 18 | Browser networking and storage | Response.ok, status, one-shot bodies, parsing, 204 and transport errors. |
| [JS-045](<SDE II JavaScript - Ranked Questions.md#js-045>) | 21 | Browser networking and storage | Persistence, scope, blocking behavior, origin boundaries, automatic sending and data sensitivity. |
| [JS-046](<SDE II JavaScript - Ranked Questions.md#js-046>) | 32 | Browser networking and storage | Site versus origin, cookie matching, credential policy and browser restrictions. |
| [JS-047](<SDE II JavaScript - Ranked Questions.md#js-047>) | 36 | Browser networking and storage | Network tools, freshness, validators, 304, service worker and versioned assets. |
| [JS-048](<SDE II JavaScript - Ranked Questions.md#js-048>) | 39 | Modules and memory | Module graph, export updates, one evaluation per module instance, cycles and TDZ. |
| [JS-049](<SDE II JavaScript - Ranked Questions.md#js-049>) | 50 | Modules and memory | Lazy module evaluation, caching a pending load, rejection recovery and asset version skew. |
| [JS-050](<SDE II JavaScript - Ranked Questions.md#js-050>) | 28 | Modules and memory | Heap snapshots, retaining paths, controlled navigation, disposal and weak references. |
