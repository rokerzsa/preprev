# SDE II interview question revision

[Review the master index](<SDE II Interview Revision - Index Review.md>) · [HR, managerial rounds, templates and cross-domain drills](<SDE II Interview Revision - Rounds and Templates.md>)

Structure and indexing approved. The 26 agreed domains each get 50 distinct ranked questions, for 1,300 in total. Follow-ups, alternate wordings, worked examples and practice variations do not take up extra ranks. A coding or design problem can earn a main rank when it tests a distinct skill. Choose domains according to the role. A generalist interview does not require mastery of every domain. Java 21 is the primary language for Design Patterns, LLD and HLD implementations.

**Core Java pilot** · [Review the 50 ranked questions](<SDE II Core Java - Ranked Questions.md>). The following topic maps guide authoring.

| Area | Agreed question banks |
| --- | --- |
| Languages and frontend | [Core Java](#core-java) · [Python](#python) · [JavaScript](#javascript) · [TypeScript](#typescript) · [React](#react) |
| Backend and persistence | [Spring Boot](#spring-boot) · [FastAPI](#fastapi) · [JPA and Hibernate](#jpa-and-hibernate) · [SQL](#sql-and-relational-databases) |
| AI | [GenAI and LLM fundamentals](#genai-and-llm-fundamentals) · [RAG and vector databases](#rag-and-vector-databases) · [Agentic AI and MCP](#agentic-ai-and-mcp) |
| Services and infrastructure | [Microservices](#microservices) · [Kafka and event-driven architecture](#kafka-and-event-driven-architecture) · [Distributed systems](#distributed-systems) · [Networking and HTTP](#networking-and-http) · [Redis and caching](#redis-and-caching) |
| Design | [Design Patterns](#design-patterns) · [Low-Level Design](#low-level-design) · [High-Level Design](#high-level-design) |
| Cloud and operations | [AWS and Cloud Fundamentals](#aws-and-cloud-fundamentals) · [Docker and Kubernetes](#docker-and-kubernetes) · [DevOps, CI/CD and Engineering Practices](#devops-and-engineering-practices) · [Production Engineering and Troubleshooting](#production-engineering-and-troubleshooting) |
| Experience and ownership | [Project Deep Dive and Resume Defence](#project-deep-dive-and-resume-defence) · [Engineering Ownership and Behavioral Interviews](#engineering-ownership-and-behavioral-interviews) |

[Worked project interview](#did-you-actually-make-exports-faster)

[Worked Kafka example](#worked-example-for-discussion) · [Worked deployment incident](#why-did-checkout-start-returning-503s)

## How a reader would use it

The [Interview Preparation hub](<../Revision Library/Interview Preparation/00.00 - Interview Preparation Index.md>) would lead to **SDE II Interview Questions and Answers**. Every study entry opens with the interviewer's question. Both routes lead to the same answer.

- **Revise by rank.** Show the question wording, topic, and question type. Offer the first 10 for a short review, the first 25 for a broader pass, then all 50. Keep answers hidden until the reader tries.
- **Find questions by topic.** Show the actual questions under a topic label, with stable IDs independent of rank. For example, selecting Transactions should lead straight to questions about rollback, propagation and failed writes. Keep the explanations inside the answers.

**Try the question aloud before revealing the answer.** Give a natural opening answer that stands on its own. Then explain what the interviewer is testing, why the answer holds and when it changes. Define unfamiliar terms where they first matter. Use code, a trace or a concrete example to show the result. Give realistic follow-ups with answers and correct a tempting mistake. Close with a short recall cue. Use the parts that help that question. The topic maps below guide authors when selecting questions.

## What earns a high rank

Prioritise concepts that recur in independent interview accounts, matter across teams and reveal how a candidate reasons through changes. Break ties in favour of a concept that unlocks several later questions. Include foundations such as attention even when a role-specific report concentrates on application design. Rank means recommended preparation order within a domain. The available evidence cannot establish company-wide question frequencies.

Count a repeated prompt once. Give two questions separate ranks only when a good answer to one still leaves a distinct skill untested. For example, choosing a map by contract, tracing a lookup and diagnosing a latency spike are different tasks. Several phrasings of the same lookup belong together.

### What the target companies help calibrate

| Evidence | How it changes the material |
| --- | --- |
| [A Google engineer’s preparation advice](https://blog.google/company-news/inside-google/life-at-google/google-engineer-shares-her-technical-interview-tips/) | Practise explaining the reasoning out loud before seeing a model answer. |
| [Microsoft technical interviews](https://careers.microsoft.com/v2/global/en/hiring-tips/technical-interviewing) | Test an implementation against a boundary case and an error path. |
| [Amazon SDE II preparation](https://www.amazon.jobs/content/en/how-we-hire/sde-ii-interview-prep) | Ask for working code when appropriate and a defensible design under explicit constraints. |
| [Atlassian engineering interviews](https://www.atlassian.com/company/careers/resources/interviewing/engineering) | Change a requirement and ask how the choice, complexity or cost changes. |
| [Razorpay backend candidate](https://leetcode.com/discuss/post/6180241/Razorpay-Interview-Experience-SSE-or-Bangalore-or-Dec-2024/) and [frontend candidate](https://leetcode.com/discuss/post/6273899/razorpay-frontend-interview-experience-b-yvc8/) | Extend a working design or component. Treat these as individual experiences. |

The topic order below is a first proposal. Each domain has room for 50 main questions. There are no quotas by topic, technology, difficulty or question type. Choose the strongest distinct questions across the domain, then check for missing fundamentals.

## Core Java

**What to understand.** Predict how Java code behaves when values, object identity, resource ownership and threads interact. Explain what the API guarantees and which details belong to a particular JDK implementation.

| Priority | Topic | What a strong answer demonstrates |
| --- | --- | --- |
| 1 | Collections, equality and hashing | Choose a list, set or map by its contract. Trace a `HashMap` lookup, collisions, resizing and a mutated key. Compare ordered, sorted and concurrent maps. |
| 2 | Concurrency and the Java Memory Model | Distinguish visibility, ordering and atomicity. Reason about locks, `volatile`, atomics, deadlock and compound operations on concurrent collections. |
| 3 | Lambdas, streams and collectors | Trace lazy operations, `map` and `flatMap`. Group and sort employees, handle ties and missing data, and justify when parallelism could hurt. |
| 4 | Language fundamentals, objects and immutability | Trace pass-by-value, strings, wrappers, boxing, unboxing, `static`, `final`, overloading, overriding and method dispatch. Explain interfaces, composition and defensive copies. |
| 5 | Executors and asynchronous work | Choose a pool, compose independent and dependent futures, handle partial failure, bound wait time and explain cancellation. Include virtual threads as a version-specific extension. |
| 6 | JVM, memory and diagnostics | Separate stack and heap from the memory model. Investigate allocation pressure, retained objects, pauses, out-of-memory errors and stalled threads using appropriate evidence. |
| 7 | Exceptions and resource safety | Explain checked and unchecked exceptions, propagation, cleanup and suppressed failures. Use `Optional` where absence is a normal result. |
| 8 | Generics and type safety | Explain erasure, wildcards, variance and heap pollution. Design an API that accepts the right inputs without unsafe casts. |
| 9 | Java 8, 17 and 21 in practice | Compare codebases on these baselines. Explain where streams, records, sealed types, pattern matching and virtual threads help. Distinguish features available by a release from features introduced in it. Discuss a migration risk and how to test it. |

**Code reading across the Java bank.** Ask whether a snippet compiles, what output is possible and which assumptions affect the result. Include unexpected output, runtime exceptions, races and deadlocks. Ask for a minimal fix and a test. Avoid promising a single output when scheduling can change it.

**Example progression.** Choose a map for employee lookups. Change the key after insertion. Then investigate a slowdown at ten million entries and name the evidence that would distinguish collisions from GC pressure.

[Existing Core Java lessons](<../Revision Library/Core Java - Syntax and Basic Coding/00.00 - Core Java - Reading Index.md>) · Candidate reports from [Infosys](https://www.geeksforgeeks.org/interview-experiences/infosys-interview-experience-for-java-backend-developer-3-5-years-experienced/) and [EPAM](https://www.geeksforgeeks.org/interview-experiences/epam-systems-interview-experience-for-senior-software-engineer-4-yoe-july-2024/) cover collections, functional Java and concurrency across the two accounts.

## Spring Boot

**For review.** Each row shows the kind of conversation to practise. The final ranks will apply to individual questions. Include direct definitions, comparisons, code reading and troubleshooting wherever each tests a distinct skill.

| Interviewer opens with | Where the interviewer can probe | What a good answer should establish |
| --- | --- | --- |
| What does Spring Boot add to Spring? | Can I start without `@SpringBootApplication`? Why did adding a dependency change startup? | Separate the container from starters, component scanning, conditional auto-configuration and embedded server setup. Show how to inspect a condition or override a default. |
| What is dependency injection? | Why is this field null inside the constructor? What if two implementations exist? | Explain IoC, constructor versus field injection, bean creation order, `@Primary`, `@Qualifier` and circular dependencies. |
| When would you use `@Bean` instead of `@Component`? | Can I swap `@Service` and `@Repository`? Can two requests share a field safely? | Distinguish registration, stereotypes, exception translation, lifecycle, scopes and thread safety. |
| My app works locally but fails in staging. Which configuration won? | Which profile is active? What happens if a required setting is missing? | Trace property sources and overrides. Compare `@Value` with validated `@ConfigurationProperties`. |
| What does a Spring proxy actually do? | Why does the same method behave differently when called from its own class? | Trace the caller, proxy, advice and target. Apply this reasoning to transactions, caching and async work. |
| What does `@Transactional` guarantee? | What changes if the exception is checked, caught, or thrown in another bean? What about `REQUIRES_NEW`? | Identify the transaction boundary, rollback rules, propagation and isolation. Explain what remains after failure. |
| Walk me through an HTTP request from entry to response. | Where do filters, interceptors, the dispatcher, argument binding and exception handlers run? | Trace a concrete endpoint. Explain DTO validation, serialization, `@RestControllerAdvice` and consistent errors. |
| Implement employee creation and search. | Add partial matches, pagination, duplicate requests and invalid input. | Defend the API contract, response codes, service boundary, database constraints and tests. |
| How would you protect an endpoint? | Where is a bearer token checked? Why might a request return 401 or 403? | Distinguish authentication and authorization, the security filter chain and method-level access checks. Explain CSRF and CORS in context. |
| How much of Spring should this test start? | What can a mock hide? How would you verify rollback against a real database? | Compare unit tests, MVC and JPA slices, full integration tests and Testcontainers. State what each test proves. |
| Why is my `@Async` call still blocking? | Which executor runs it? Where does a failure go? What happens to the caller's transaction? | Trace proxy interception, blocking waits, executor capacity, failure handling and thread boundaries. |
| When would you cache a service result? | Can two users share a key? What happens after an update? | Explain cache keys, invalidation, stale reads and how to verify hits and misses. |
| A downstream API slows down. What do you configure in your Spring client? | Where do requests queue? How do you distinguish connect and read timeouts? | Choose a blocking or reactive client for the workload. Explain pool limits, deadlines and error mapping. Leave distributed retry policy to Microservices. |
| The application starts slowly or becomes unhealthy under load. Where do you look first? | What can Actuator tell you? How do you distinguish startup delay, exhausted database connections and slow SQL? | Use health, readiness, startup evidence, logs, traces and metrics to test a hypothesis. |
| A scheduled import runs on five replicas and fails halfway. How would you recover? | Fixed rate or fixed delay? How do you prevent duplicates on restart? | Separate scheduling, coordination and idempotency from Spring Batch jobs, steps, chunks and restart checkpoints. |

**Scope proposal.** Retain scheduling and batch recovery through practical scenarios. Keep detailed Spring Batch configuration, multiple data sources, XML integration, deep WebFlux internals and Spring Cloud components as role-specific extensions. Give core framework behavior priority over configuration trivia.

### Sample conversation for review

**Interviewer.** What does `@Transactional` do, and why might an order still be saved after checkout fails?

**Answer to say aloud.** “It lets Spring manage a transaction around a method call. I'd first check which call actually crossed the Spring proxy and which exception escaped it. If the order and inventory writes share a transaction and an unchecked exception escapes that boundary, they normally roll back together. If the order already committed separately, a later failure can't undo it.”

**Why that answer works.** The annotation supplies instructions to Spring. In default proxy mode, the proxy applies those instructions before and after the call. A visible annotation alone doesn't tell you which writes share a transaction. Assume standard rollback rules and one database here.

**Interviewer.** The controller calls an unannotated `checkout()`. It calls `this.saveOrder()`, annotated with `@Transactional`. Does that start a transaction?

**Candidate.** “No. That direct call bypasses the proxy. With no surrounding transaction, a Spring Data repository save can commit in its own transaction before checkout fails. I'd put the boundary on the public checkout operation called through the bean, if both database changes must succeed together.”

**Interviewer.** What if checkout already has a transaction?

**Candidate.** “The existing transaction can still cover both writes. The internal call doesn't apply its own settings, so even `REQUIRES_NEW` on that method won't create an independent transaction through this call.”

**Interviewer.** How would you prove the fix?

**Candidate.** “I'd call the injected checkout service from an integration test without an outer test transaction, force a runtime failure after the first write, then read both tables in a fresh transaction. I'd also test a successful checkout so a missing write can't masquerade as a rollback.”

**Recall cue.** Trace the call, the transaction and the escaping exception. A remote payment needs separate recovery.

[Spring proxy behavior](https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/annotations.html) · [Default rollback rules](https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/rolling-back.html)

Candidate reports from [PayPay](https://leetcode.com/discuss/post/6827319/) and [Target](https://leetcode.com/discuss/post/7522688/) connect Spring internals to transactions, persistence and API implementation.

## React

Own the rendering, state and component decisions here. Use typed examples. Cover HTML and CSS through implementation and debugging at full-stack SDE II depth. Ask for semantic controls, form labels, keyboard navigation, responsive layouts, the box model, Flexbox versus Grid and a diagnosis of an overflowing or hidden element. Include routing, server rendering and hydration where they affect user experience.

| Interviewer opens with | Follow-up that changes the problem | What the answer needs to show |
| --- | --- | --- |
| What makes React render a component? | The component ran again. Did the DOM change? | Trace state, parent renders, Context, reconciliation and commit. Separate render work from visible changes. |
| Why did three increments produce only one? | Mix direct replacements and updater functions. Predict the final value. | Trace the state snapshot, batching and update queue. Explain why mutating an object can hide a change. |
| Why did the wrong row keep its edit after sorting? | Can you deliberately reset a form with a key? | Explain how position, component type and stable sibling keys determine identity. |
| Where should a search page keep its state? | The URL must be shareable and Back must restore the filters. | Separate local drafts, shared state, URL state, derived values and cached server results. |
| What does Context solve? | Why does a memoized avatar render when the theme changes? | Trace the nearest provider, value identity and subscriptions. Compare composition, lifting state, splitting providers and stores with selectors. |
| When would you move from useState to useReducer or Redux Toolkit? | Two screens edit the same cart and a save fails. | Separate update logic from distribution. Trace actions, a pure reducer, selectors and recovery after a failed optimistic update. |
| What is an effect for? | Why does a subscription run twice in development or leak after unmount? | Distinguish events, derived values and external synchronization. Explain dependencies, cleanup and Strict Mode checks. |
| Why does the timer keep seeing the first value? | Would a ref fix it? Would the display update? | Trace closures, dependencies and refs. Explain hook ordering and what two callers of a custom hook share. |
| An older search response overwrites a newer one. How would you fix it? | Does debouncing guarantee correctness? | Trace promises, request identity, cancellation, stale results, unmount and a test that reverses completion order. |
| When would you use a server-state library? | Two screens show different versions of the same record after an edit. | Explain query keys, freshness, invalidation, deduplication and mutation failure. |
| Why is typing slow in this large list? | Would memo, useMemo or useCallback help? | Profile first. Check state placement, reference stability, expensive filtering, virtualization and deferred rendering. |
| How do controlled and uncontrolled inputs differ? | Build reusable tabs or an autocomplete that works from the keyboard. | Define who owns the value, callback contracts, focus, validation and accessibility. |
| How do you handle loading and failure in a component tree? | What if a click handler rejects a promise? | Distinguish error boundaries from explicit request errors. Explain lazy loading, Suspense boundaries and recovery. |
| How would you test this UI? | A request fails after the user navigates away. What should the test assert? | Test visible behavior, accessible controls and async transitions. Control network timing, avoid coupling tests to hook implementation. |

### Sample React conversation

**Interviewer.** Our context provides `{ user, theme }`. The avatar is wrapped in `memo` and reads only `user`. Why does changing the theme render it again?

**Answer to say aloud.** “The avatar reads the whole context value and then takes the user from it. React compares the previous and next provider values with `Object.is`. Updating the theme produces a different object, so React schedules the consumers of that context. Memoizing the avatar's props doesn't block a context update. I'd check the cost before changing the design.”

**What the interviewer is testing.** Destructuring chooses which data the function uses. It does not subscribe the function to just that field. Rendering the avatar also doesn't imply the browser had to change its image.

**Would wrapping the provider value in useMemo fix it?** It can prevent an unrelated parent render from creating a fresh provider value when both dependencies are stable. A real theme change still changes the value.

**How would you isolate the expensive work?** Split independent user and theme contexts, or read the context in a small wrapper and pass a stable image URL to a memoized view. Check that theme changes skip the expensive view and a changed URL still updates the image. Compare profiles before and after.

**Recall cue.** Trace what the component subscribes to, what changed identity and which work is expensive.

[React Context](https://react.dev/reference/react/useContext) · [React memoization](https://react.dev/reference/react/memo)

A [Razorpay frontend candidate](https://leetcode.com/discuss/post/6273899/razorpay-frontend-interview-experience-b-yvc8/) describes a component exercise with Context. A [Ravarem candidate](https://leetcode.com/discuss/post/8171359/) describes choosing where state belongs and implementing typed UI flows.

## JavaScript

Give language behavior and browser fundamentals their own questions here. Reuse the same UI scenario across banks only when the interview tests a different skill.

| Interviewer opens with | Follow-up that changes the problem | What the answer needs to show |
| --- | --- | --- |
| Why did every click handler capture the last index? | Change var to let. | Scope, hoisting, closures and binding lifetime. |
| Why does a method lose its receiver as a callback? | Compare bind and arrow functions. | Call sites, this, prototypes and classes. |
| Why did editing a copy change the original? | Which nested references are shared? | Identity, equality, coercion, spread, destructuring and copying. |
| Which runs first, a promise callback or a timer? | Add an await and a second request that fails. | Event loop, microtasks, async errors and promise combinators. |
| Implement debounced search. | Cancel on navigation and reject stale results. | Timers, closures, fetch, cancellation and cleanup. |
| How would you handle clicks in a dynamic list? | A nested icon receives the click. | DOM traversal, bubbling, delegation and default actions. |
| Why does the API work in a server client but fail in a browser? | Trace a cross-origin request with cookies. | Browser network tools, origins, preflight, credentials, caching, storage and browser security basics. |

## TypeScript

Rank type reasoning separately from JavaScript runtime behavior. Use API clients, reducers and component contracts to exercise it.

| Interviewer opens with | Follow-up that changes the problem | What the answer needs to show |
| --- | --- | --- |
| When would you use an interface, a type alias or a union? | Why can an object with extra fields sometimes pass assignment? | Explain structural typing, inference, optional properties, intersections and excess property checks. |
| What is the difference between any, unknown and never? | A server returns a different shape than the declared response. Where do you detect it? | Narrow external values, validate at runtime and explain assertions, strict null checks and exhaustive branches. |
| Can a loading screen be both successful and failed? | Make invalid states impossible to express in the component props. | Replace independent flags with a discriminated union. Narrow by status and handle new cases exhaustively. |
| Design a typed table that works for users and invoices. | Can the callback infer the row type and reject invalid column keys? | Use generics, constraints, keyof, indexed access and utility types. Type events, callbacks, children and refs without losing inference. |
| How would you model creation, updates and read-only views of one entity? | Should every field be editable? | Compare Pick, Omit, Partial, Readonly and mapped types. |
| When should a function use overloads, a union or a generic? | Preserve the relationship between input and output. | Inference, conditional types and function contracts. |
| Why did a literal widen to string? | Compare an annotation, as const and satisfies. | Inference, literal types and checking object shapes. |

[TypeScript assertions and runtime checks](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)

## Python

**Proposed interview scope for review.** Start with a question the candidate can answer aloud, then change one assumption. Ask for a trace, implementation or test when it reveals something the definition missed. Keep the language bank framework-independent. These are candidate conversations, with no quotas by subject.

| Interviewer opens with | Follow-up that changes the problem | What the answer needs to show |
| --- | --- | --- |
| Why does a function remember items from the previous call? | Would assigning a new list inside the function affect the caller? | Default evaluation time, object sharing, mutation versus rebinding and an explicit sentinel. |
| When does equality differ from identity? | Why did copying a list of dictionaries still change the original? | Names, references, `is`, `==`, shallow and deep copies. |
| Can a tuple be a dictionary key? | Put a list inside it. What if a custom key changes? | Hashability, equality and stable keys. |
| Remove duplicate IDs while preserving input order. | Now group by department and sort ties predictably. | Lists, sets, dictionaries, comprehensions, stable sorting, complexity and useful standard library tools. |
| Why do all the callbacks return the same number? | Capture the value for each iteration. | Scope, late binding, closures, `nonlocal` and argument binding. |
| What does a decorator do? | Add arguments, stack two decorators and preserve the original signature for inspection. | Definition time versus invocation, callable objects, `*args`, `**kwargs`, closures and `wraps`. |
| Why is a generator empty the second time? | Read a multi-gigabyte log and stop after ten valid records. | Iterable versus iterator, `iter`, `next`, `yield`, exhaustion, laziness, bounded memory and file cleanup. |
| When would you use an instance, class or static method? | Add an alternate constructor that works for subclasses. | Method binding, class versus instance state, dataclasses and properties. |
| What does super() call in multiple inheritance? | Trace a diamond hierarchy. | Method resolution order, cooperative methods and when composition simplifies the design. |
| How does a with statement handle an exception? | Write a context manager and preserve the original failure. | Resource ownership, exception chaining, cleanup, suppression and `finally`. |
| Why does an async API freeze while another request runs? | Compare sequential awaits, concurrent tasks and a blocking library call. | Coroutines, event loop, task scheduling, deadlines, cancellation and bounded concurrency. |
| Should image resizing and HTTP fetching use the same workers? | Does the GIL prevent races? | CPU versus I/O, threads, processes, asyncio, synchronization, native extensions and GIL-enabled versus free-threaded CPython. |
| Why does memory keep growing after requests finish? | Distinguish a growing cache from unreachable cycles. | Object lifetime, reference counting in CPython, cycle collection, retained references and allocation profiling. |
| Does a type hint validate incoming JSON? | Model optional fields and a replaceable dependency. | Runtime checks versus static analysis, unions, generics, protocols and validation at the boundary. |
| Why does importing this module start work twice? | Reproduce it in a clean environment. | Module execution, import caching, circular imports, entry points, virtual environments and dependency versions. |
| How do you test a flaky API client without calling the server? | Fail once, recover, then exhaust the retry limit. | Fixtures, parametrization, patching where a name is looked up, deterministic clocks and failure assertions. |
| When would you replace a Python list with a NumPy array? | Why did modifying a slice change the original? | Explain shapes, dtypes, vectorization, broadcasting, views versus copies and memory costs with a batch of numerical records. |
| A pandas merge doubled the order total. What would you check? | Reproduce the error with duplicate customer IDs and missing values. | Trace DataFrame selection, key cardinality, merge validation, grouping, null handling and duplicate rows. Explain when to aggregate in SQL or process a CSV in chunks. |

### Sample Python conversation

**Interviewer.** What is a decorator? Write one that times a function even if it raises.

**Answer to say aloud.** “A function decorator is a callable that receives a function and returns the object bound to its name, usually a wrapper. Python applies it when the definition executes. The wrapper runs on each call. I can use that separation to measure many operations without editing their business logic.”

```python
from functools import wraps
from time import perf_counter

def timed(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        start = perf_counter()
        try:
            return fn(*args, **kwargs)
        finally:
            print(fn.__name__, perf_counter() - start)
    return wrapper
```

**Why this works.** For a single decorator, `@timed` above `lookup` has the effect of `lookup = timed(lookup)`. The closure retains the original function. A fresh timer belongs to each call. The return passes through the result. The finally block runs on success and failure. Assume reporting succeeds. In production, keep telemetry failures from masking the application error.

**Why use wraps?** It copies metadata such as the name and docstring and sets `__wrapped__` for introspection. Argument forwarding and return handling are still the wrapper's job.

**The endpoint takes two seconds, but this timer reports almost zero. Why?** Calling an async function creates a coroutine object. This synchronous wrapper stops before the coroutine runs. For an async function use `async def wrapper` and `return await fn(*args, **kwargs)` inside the try block. This measures elapsed time including waits.

**Where should timing sit relative to retries?** With `@timed` above `@retry`, the timer surrounds the entire retry operation. Reverse them to time each attempt, assuming retry calls the wrapped function for every attempt.

**How do you test it?** Supply a predictable clock. Check a keyword argument, the return value, the original exception and one timing record per call. For async work, pause the coroutine at a controlled await and verify no duration is reported until it finishes or is cancelled.

**Recall cue.** Separate decoration, invocation and completion.

[Python function definitions](https://docs.python.org/3/reference/compound_stmts.html#function-definitions) · [Wrapper metadata](https://docs.python.org/3/library/functools.html#functools.wraps) · [Coroutines and tasks](https://docs.python.org/3/library/asyncio-task.html) · [Threading and the GIL](https://docs.python.org/3/library/threading.html#gil-and-performance-considerations)

Candidate reports from [EPAM](https://leetcode.com/discuss/post/7509167/) and [Fynd](https://leetcode.com/discuss/post/7183172/) describe decorators, iteration and concurrency in working Python code.

## FastAPI

Independent bank, pending its own scope review. Keep coroutines, decorators, type hints, NumPy and pandas in Python. Use FastAPI questions to connect ASGI, routing, request validation with Pydantic, dependency injection, response models, exception handling, authentication, middleware, database sessions, testing, background work and deployment.

**Example prompt.** A single endpoint makes every other request slow. Walk through the request path, identify blocking work in an asynchronous handler and show how to verify the fix under concurrent load.

## GenAI and LLM fundamentals

**Review target.** A generalist SDE II can explain what a model does, trace an application request, and diagnose a wrong or expensive answer. Start with the interviewer's wording. Reveal a spoken answer, explain the mechanism with an example and then change a constraint. The prompts below explore scope. Their order is a proposed learning progression, separate from the eventual interview priority ranking.

**ML basics for an SDE II.** Explain model versus rule, supervised versus unsupervised learning, features and labels, training versus inference, weights, loss and gradient descent. Use a spam classifier to explain train, validation and test splits, overfitting, leakage, precision and recall. Use intuition and small examples for neural networks and backpropagation.

### Explain what happens inside the model

| Interviewer opens with | Follow-up | What the answer should demonstrate |
| --- | --- | --- |
| What is a large language model? | How can next-token prediction produce a paragraph? | Separate training and inference. Trace text through token IDs, representations, scores, selection and repeated generation. Contrast generation with classification and search. |
| What is a token? | Can a short code snippet use more tokens than a longer sentence? | Explain subword tokenization, tokenizer differences, context limits, output budgets and truncation. |
| What is an embedding? | Why can a search for “money back” find a refund policy? | Describe learned vectors, dimensions, similarity and the difference between a token embedding, contextual representation and passage embedding. |
| What is attention? | Why does “bank” mean something different near “river” and “loan”? | Trace queries, keys, values, weighting and contextual representations. Explain multiple heads, positions and the causal mask at an intuitive level. |
| What is a transformer? | If attention is so useful, what else does a transformer block do? | Explain attention, feed-forward layers, residual connections and normalization. Compare encoder and decoder roles using retrieval and generation. |
| How is a model trained to follow instructions? | Does adding a document to the prompt change its weights? | Differentiate pretraining, supervised instruction tuning, preference alignment, in-context examples and inference. Keep loss and optimization intuitive. |
| Why do repeated calls sometimes differ? | Does a temperature of zero make an answer true? | Explain logits, probabilities, sampling, temperature, top-p and the difference between repeatability and accuracy. |

### Choose and evaluate a model

| Interviewer opens with | Follow-up | What the answer should demonstrate |
| --- | --- | --- |
| How would you prompt a model to extract invoice fields? | It returns valid JSON with an invented amount. What failed? | Distinguish instructions, examples, schema constraints, evidence, validation and missing values. |
| Should we use a longer prompt, RAG, fine-tuning or a tool? | Compare a changing policy, a tone requirement and a live order balance. | Choose by evidence freshness, behavior, data size, latency and authority. Explain fine-tuning and LoRA conceptually. |
| Why does an LLM hallucinate? | The answer quotes an obsolete policy accurately. Which stage failed? | Distinguish fluency, factual correctness, source support and freshness. Inspect the retrieved passages and exact context before blaming generation. |
| The assistant is slow and costly. Where do you start? | Does streaming reduce the total generation time? | Measure retrieval time, time to first token, total latency, token use and cost per successful task. Compare caching, shorter contexts, model routing and fallbacks. |

**Depth boundary.** Include tiny examples of similarity and attention. Treat gradient derivations, training clusters, GPU kernels, vector index internals and framework-specific agent APIs as specialist extensions. Keep the emphasis on decisions a software engineer can explain and test.

### Sample GenAI conversation

**Interviewer.** Both embeddings and attention involve vectors. What is the difference?

**Answer to say aloud.** “An embedding represents an item as numbers learned for a task. Attention is an operation that combines information from several positions to update a representation. In a refund assistant I might compare a question embedding with passage embeddings to select a policy. Once the policy is in the prompt, the model uses attention inside its layers to combine information from the visible tokens.”

**How does one attention head do that?** The current position supplies a query. Each allowed position supplies a key and a value. Compare the query with the keys, scale the scores, apply the mask and normalize with softmax. Combine the values using the resulting weights. If two values are [2, 0] and [0, 4] with weights 0.75 and 0.25, the result is [1.5, 1]. These are illustrative numbers for one head.

**So can attention find a policy we never put in the prompt?** Ordinary decoder self-attention cannot query an external index. The model may reproduce something learned during training. Only the application can establish that the current policy was actually supplied and supports the answer.

**The assistant says 30 days when the rule is 14. How do you debug it?** Check that the new document was indexed, the relevant tenant and effective date were applied, and the right clause survived retrieval and prompt truncation. Replay with the correct clause alone. If the answer stays wrong, examine instructions, conflicting examples and generation. Add regression cases for old and new orders, exceptions and missing evidence.

**Recall cue.** Represent items with embeddings. Retrieve evidence. Combine visible information with attention. Verify the claim.

[Embedding space](https://developers.google.com/machine-learning/crash-course/embeddings/embedding-space) · [Transformer attention](https://arxiv.org/html/1706.03762v7) · [Retrieval-augmented generation](https://arxiv.org/abs/2005.11401) · [Evaluation metrics](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/) · [Workflows and agents](https://www.anthropic.com/research/building-effective-agents) · [OWASP prompt injection prevention](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html)

## RAG and vector databases

Independent bank. Follow evidence from ingestion to the final citation. Keep embedding intuition in GenAI and cover retrieval quality, scale and data lifecycle here.

| Interviewer opens with | Follow-up | What the answer should demonstrate |
| --- | --- | --- |
| What does RAG add to an LLM? | Walk through one document upload and one user query. | Trace parsing, chunking, metadata, embeddings and indexing separately from retrieval, prompt assembly, generation and source checks. |
| How do you decide where to split a document? | An exception is in a table below the main rule. | Compare structural boundaries, overlap, parent context, duplicate retrieval and evaluation on representative examples. |
| How does vector search work? | Would you need a vector database for a hundred documents? | Explain cosine similarity, dot product, exact and approximate nearest neighbors, filtering and cost. Compare a direct scan with an index. |
| Why did semantic search miss an exact error code? | How would you combine lexical and vector search? | Explain keyword search, hybrid retrieval, reranking, top-k and context budgets. |
| How do you keep retrieval current? | What happens when a document is deleted or the embedding model changes? | Track document identity, version, permissions and index updates. Explain re-embedding and evaluating a migration. |
| How would you evaluate a RAG change? | Retrieval improves while user answers get worse. How can that happen? | Use labeled questions, unanswerable cases, recall at k, answer correctness, grounding, citation support, human review and regression tests. |

## Agentic AI and MCP

Independent bank. Compare a direct API integration with an MCP integration. Trace the host, client and server, tool discovery, resources and prompts. Cover permissions, structured arguments, approval, timeouts, audit history, recovery and how to evaluate whether an agent completed its task correctly.

| Interviewer opens with | Follow-up | What the answer should demonstrate |
| --- | --- | --- |
| What is tool calling? | A payment tool times out. Can the model try again? | Trace the proposed arguments, application validation, authorization, execution, idempotency and reconciliation. |
| What is the difference between a workflow and an agent? | When should the application decide the next step itself? | Compare fixed orchestration with model-directed actions. Include stop conditions, budgets and human approval. |
| How does a chatbot remember earlier turns? | The conversation exceeds its context window. | Distinguish request history, summaries, durable state and retrieval. Include isolation, retention and loss of detail. |
| What if an uploaded document contains instructions? | Can a prompt alone prevent another tenant's data from being returned? | Treat retrieved content as untrusted. Enforce access at retrieval and tool boundaries. Minimize data exposure and test isolation. |

[Infosys](https://www.interviewquery.com/guides/infosys-ai-engineer/experiences/15607) and [EPAM](https://leetcode.com/discuss/post/7876633/) AI candidate accounts motivate the practical retrieval and evaluation examples. These were specialist roles. The introductory explanations of attention and embeddings are deliberately included for generalist understanding.

## Microservices

Trace a business operation across independently deployed services. Keep the service contract, business outcome and recovery decision here. Use the separate banks below for protocols, storage and delivery mechanisms.

### Microservices interview conversations

| Interviewer opens with | Follow-up | What a strong answer should demonstrate |
| --- | --- | --- |
| When would you keep a modular monolith? | Which capability would you extract first? | Cohesion, coupling, independent changes, ownership, operational cost and an incremental migration. |
| Who owns an order and its payment? | Can two services update one table? | Draw the write boundary, distinguish shared infrastructure from shared data ownership and explain cross-service queries. |
| Why use Kafka for audit logs instead of REST or a background thread? | What if the process dies immediately after checkout? | Compare immediate responses, durable handoff, independent replay, fan-out and the simpler option of a database audit table. |
| Walk me through a request from client to service. | What happens during a rolling release? | Gateway, discovery, load balancing, service identity, authorization, version compatibility and contract tests. |
| When is a retry safe? | Three layers each allow three total attempts. How many downstream calls are possible? | Up to 27 under nested retries. Pick a retry owner, deadline, backoff, jitter, retry budget and idempotency rules. |
| How does a circuit breaker differ from a timeout? | What if one failing dependency exhausts the thread pool? | Trace closed, open and half-open states. Compare bulkheads, backpressure, load shedding and safe fallbacks. |
| The customer clicked Pay twice. What prevents two charges? | Same key with a different amount, or simultaneous arrivals? | Durable operation identity, unique constraint, request fingerprint, in-progress response and provider-side protection. |
| Inventory succeeded and payment failed. What now? | The release of inventory also fails. | Compare local transactions, two-phase commit and a saga. Trace choreography, orchestration, compensation, reconciliation and repair. |
| How do you save an order and publish its event reliably? | The relay publishes and crashes before recording success. | Transactional outbox, polling or change data capture, duplicate delivery, inbox and atomic consumer effects. |
| Why does the screen still show an unpaid order? | Is the cache stale, the projection behind or the payment unknown? | Explain read-after-write expectations, eventual consistency, cache invalidation, CQRS and evidence for each hypothesis. |
| Traffic jumps tenfold. What saturates first? | Does adding instances help if the database is full? | Estimate throughput, concurrency and tail latency. Examine bottlenecks, hot keys, pooling, rate limiting and recovery. |
| One checkout in a hundred fails. How do you investigate? | It happens only during deployments. | Correlate metrics, logs and distributed traces. Test mixed versions, canaries, rollback and recovery with user-visible evidence. |
| Design seat booking under concurrent requests. | Payment succeeds after the hold expires. | State the invariant, choose a concurrency guard, trace expiry, late callbacks, compensation and repair. |

### Sample microservices conversation

**Interviewer.** Checkout sent a payment request. The provider did not respond before the read timeout. What does the customer see?

**Answer to say aloud.** “The outcome is unknown. I would show ‘Payment pending’ with a reference and a status check. Before dispatch I would persist a payment attempt linked to the order and use a stable provider idempotency key. On timeout I would reconcile that same attempt through the provider's status API or a verified callback. I would allow another charge only after resolving the original attempt.”

**Can we retry immediately?** Check the provider contract. Retry the same parameters with the same key only within the supported window and budget. Without a safe retry contract, reconcile first and escalate unresolved attempts.

**What if the callback wins the race?** Apply a guarded transition using the provider operation ID. A late timeout must not overwrite confirmed success. Write the state change and an outbox record in one transaction. Make fulfilment safe to repeat.

**How do you test it?** Simulate provider success with a dropped response, duplicate callbacks and a client retry. Verify one provider charge, one fulfilment, a final paid order and no stranded attempts. Separately test an unresolved provider outcome.

**Recall cue.** A missing reply says what the caller observed. Check durable evidence for what happened.

[Existing microservices lessons](<../Revision Library/Microservices Architecture/00.00 - Microservices Architecture - Reading Index.md>) · [Example provider retry contract](https://docs.stripe.com/error-low-level) · [Transactional outbox](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html)

## Distributed systems

Independent bank. Start with replication, consistency, partitions, quorum reads and writes, sharding, clocks, consensus, leader election, leases and fencing. Ask which guarantee survives a failure. Link to the [distributed systems course](<../Revision Library/Distributed Systems/00.01 - Distributed Systems - Start Here.md>).

**Interviewer.** A paused worker resumes after its lease expires and another worker takes over. Which component can reject a stale write? Trace a fencing token through the protected store.

## Networking and HTTP

Independent bank. Trace DNS, TCP, TLS, HTTP methods, headers, status codes, proxies, connection reuse, deadlines, HTTP versions and browser behavior.

**Interviewer.** Service B is slow. What does service A actually observe? Distinguish refusal, connect timeout, read timeout and HTTP 500, 502, 503 and 504. Identify which component could have returned each response.

## Redis and caching

Independent bank. Cover data structures, access patterns, cache-aside, expiration, eviction, invalidation races, hot keys, stampedes, persistence, replication, rate limiting and lock limitations.

**Interviewer.** A popular entry expires while 50,000 requests arrive. How many requests reach the database? Change the case from one application instance to twenty. Explain coalescing, stale reads and failure recovery.

## Kafka and event-driven architecture

Start with event versus command, domain events, durable handoff, choreography, schema evolution, replay and idempotent consumers. Trace one event from its producer to multiple independent subscribers. Keep broker mechanics and recovery here.

### Kafka interview conversations

| Interviewer opens with | Follow-up | What a strong answer should demonstrate |
| --- | --- | --- |
| What makes Kafka a distributed log? | Why can two systems independently read the same event? | Trace a producer, broker, topic, partition, offset, retention and independent consumer groups. Compare a work queue. |
| How do you order events for one customer? | What changes if you add partitions or process records concurrently? | Choose a key, explain partition routing, ordering limits, hot keys and completion order. |
| Six partitions and eight consumers. Who works? | Add a second group, then stop one active consumer. | Reason about ordinary consumer group assignment, idle consumers, rebalance and recovery. |
| Who decides the offset? | Can I rewind one consumer group without changing another? | Distinguish broker-assigned record positions, consumer position, committed next offset, seek, retention and reset policy. |
| What does a producer acknowledgement guarantee? | Can a committed record survive a broker failure? | Leaders, followers, in-sync replicas, replication factor, acknowledgements, minimum ISR and durability versus availability. |
| The broker stored the record but the reply was lost. What can repeat? | What if application code submits the business operation twice? | Separate producer retries and idempotence from business deduplication. |
| A consumer crashes halfway through a batch. Where does it resume? | Offset 43 finishes while 42 is still running. | Manual versus automatic commits, safe contiguous progress and handling partition revocation. |
| What does exactly once mean here? | Does it cover a database, email or payment gateway? | Bound Kafka transactions to participating operations. Explain committed reads and safeguards for external effects. |
| Consumer lag is rising. Would you add consumers? | Only one partition is behind. | Inspect rates per partition, processing time, downstream saturation, polling, rebalances and catch-up capacity. |
| One malformed event blocks a partition. What should happen? | Can later events safely overtake it? | Classify transient and permanent errors, bound retries, decide when to quarantine, preserve diagnostic context and plan replay. |
| Can we replay six months of events safely? | A field was renamed and old events trigger emails. | Retention versus compaction, schema compatibility, versioned consumers, isolated rebuilds and suppression of external effects. |
| How would you implement this with Spring Kafka? | The listener fails after the database commit. | Map listener concurrency, acknowledgements, error handlers and integration tests to Kafka guarantees. Keep product-specific configuration as follow-ups. |

[Kafka delivery semantics](https://kafka.apache.org/41/design/design/) · [Kafka and messaging choices](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.16 - Design Pattern and System Design - Kafka and Messaging Choices.md>) · [Oracle](https://leetcode.com/discuss/post/7369523/) and [Target](https://leetcode.com/discuss/post/7522688/) candidates describe Kafka partitioning, commits and recovery questions.

## Worked example for discussion

### What does a Kafka consumer group commit, and where will it resume after a crash?

**Spoken answer.** An offset identifies a position within one partition. The consumer's current position can advance when it polls records. The group's committed offset is the saved position for recovery. With ordinary group recovery and a valid commit, a replacement starts at that saved position. If the database write succeeded before the offset was committed, the same event can reach the application again.

**Trace it.** Assume a single partition, manual commits, sequential processing and consecutive offsets. The group has committed 42. The consumer reads record 42 and credits an account. The database commits. The process crashes before it can commit 43 to Kafka. The replacement reads record 42 again. A second unguarded credit would be a bug.

**How would you prevent the duplicate credit?** Give each credit a stable business ID. In one database transaction, insert that ID under a uniqueness constraint and apply the balance change only for a new ID. A replay of the same operation finds the existing ID and leaves the balance unchanged. Commit the next offset once the transaction has succeeded. If the same ID comes with different details, flag the conflict.

**What if you committed 43 first?** A crash before the database transaction succeeds could leave the customer without a credit. On ordinary restart the group would resume at 43 and skip the unfinished work at 42.

**How would you test it?** Stop the consumer immediately after the database commit. Restart it with the same group. Verify the replay, a single credit on the ledger, the correct balance and eventual progress to 43.

**Revision cue.** Fetched, applied and committed are three different milestones. Draw the crash between them.

See [Apache Kafka's consumer documentation](https://kafka.apache.org/41/javadoc/org/apache/kafka/clients/consumer/KafkaConsumer.html) for positions, manual offset control and the database write example.

## JPA and Hibernate

Independent bank. Move Spring Data JPA and persistence mechanics here. Probe entity states, persistence context, dirty checking, `persist` versus `merge`, `save` versus `saveAndFlush`, flush versus commit, relationship ownership, cascades, fetch plans, N+1, projections, pagination, locking, caching and batching. Spring Boot retains transaction interception, service boundaries and framework testing.

**Example prompt.** Adding order details made an endpoint slow. How would you prove which queries Hibernate issued, fix the fetch plan and check pagination?

## SQL and relational databases

Independent bank. Cover joins, cardinality, NULLs, aggregation, filtering, subqueries, window functions, CTEs, schema design, constraints, indexes, execution plans, isolation, locks, deadlocks and pagination.

**Example prompt.** Return everyone tied for the second distinct salary in each department. Which rows disappear when there is only one salary, and how would you inspect the plan?

## Design Patterns

Start with a problem, propose a simple design, then change a requirement. Defend a pattern or show why the simpler version still works. Use Java 21. The [pattern index](<../Revision Library/Design Pattern and System Design/02 Design Patterns/02.00 - Design Pattern and System Design - Pattern Reading Index.md>) covers all 23 GoF patterns.

### Design pattern conversations

| Interviewer opens with | Follow-up | What the answer should demonstrate |
| --- | --- | --- |
| A checkout class validates orders, charges cards and sends receipts. Where would you split it? | When would you leave code together? | Identify reasons to change, cohesion and stable boundaries. |
| Explain SOLID using one feature. | A processor can charge but cannot refund. Should refund throw an unsupported-operation exception? | Define the contract, substitution, capability-specific interfaces, dependencies and realistic extension points. |
| Why use composition over inheritance? | Can the same customer switch plans during checkout? | Distinguish a stable subtype from a runtime policy. Explain encapsulation and how to test the choice. |
| How do you add UPI to card payments? | Would a switch be simpler? | Use Strategy for varying behavior. Identify what still changes at registration. |
| Factory Method or Abstract Factory? | Would an ordinary factory function be enough? | Separate object construction, subclass-based creation and families of compatible products. |
| When does a Builder earn its complexity? | Which invalid combinations can still be constructed? | Compare constructors, static factories, records and builders. Preserve invariants during construction. |
| Does a Singleton make shared state safe? | How does a Spring singleton differ? What about two JVMs? | Separate lifetime, scope, global access, thread safety and test isolation. |
| Two vendors expose different payment APIs. How should checkout use both? | Where do metrics, authorization and a simpler client entry point belong? | Compare Adapter, Decorator, Proxy and Facade by intent even when the code looks similar. |
| How would you notify several listeners when an order is paid? | One listener fails or runs twice. | Explain Observer, lifecycle, failure isolation and where durable messaging becomes necessary. |
| Strategy or State for order cancellation? | Is an enum and transition table enough? | Separate selected algorithms from lifecycle-dependent behavior. Reject illegal transitions. |
| How would you share the steps of an import pipeline? | Which steps vary independently? | Compare Template Method, Strategy and Chain of Responsibility. Trace ordering and short-circuiting. |
| How would you support undo and redo? | Can a payment be undone the same way as a text edit? | Compare Command and Memento, history cost and compensation. |

Use a file tree for Composite, cursor traversal for Iterator and cross-component coordination for Mediator. Keep Bridge, Prototype, Flyweight, Visitor and Interpreter available for purposeful comparisons. Avoid assigning ranks solely to complete the catalog.

### Worked design conversation

**Interviewer.** Checkout supports cards, UPI and net banking. How would you add payment methods without repeatedly editing checkout logic?

**Answer to say aloud.** “I would isolate payment execution behind a small processor interface and inject the available processors by method. Checkout looks up one processor and delegates. This is Strategy. Provider-specific adapters can translate their SDKs into the same outcome. If all methods just set a different field on the same provider call, a data mapping would be simpler.”

**Java sketch.** This example handles dispatch for an already validated, non-null request. The amount is in INR minor units. The caller owns the durable attempt ID. Provider calls are fake in tests.

```java
import java.util.Map;

class Checkout {
    enum Method { CARD, UPI, NET_BANKING }

    record Payment(String attemptId, long paise) {
        Payment {
            if (attemptId == null || attemptId.isBlank() || paise <= 0)
                throw new IllegalArgumentException("Invalid payment");
        }
    }

    enum Result { SUCCEEDED, DECLINED, PENDING }

    interface Processor {
        Result pay(Payment payment);
    }

    private final Map<Method, Processor> processors;

    Checkout(Map<Method, Processor> processors) {
        this.processors = Map.copyOf(processors);
    }

    Result pay(Method method, Payment payment) {
        Processor processor = processors.get(method);
        if (processor == null)
            throw new IllegalArgumentException("Unsupported payment method");
        return processor.pay(payment);
    }
}
```

**Did we remove every change?** No. Adding a method changes the enum, registration, integration and tests. Checkout's dispatch can stay stable. An open plugin contract would need a different identifier scheme.

**Can every processor refund?** Keep refund as a separate capability when some methods cannot support it. Decide eligibility before offering the operation.

**Can we just wrap every call in a retry decorator?** Only when the underlying operation can be retried safely. A missing response can leave an unknown result. Preserve the attempt identity, record pending status and reconcile it. The dispatch map alone cannot prevent duplicate charges.

**LLD follow-up.** Two callers submit the same attempt concurrently. Claim the attempt atomically in a durable store before dispatch. Reject conflicting request details. Return the existing outcome or pending status for the same request. Reconcile a crash after the provider acts. Exercise this separately from processor selection tests.

**Recall cue.** Strategy chooses behavior. An adapter translates a provider. The payment attempt owns progress and recovery.

## Low-Level Design

Use Java 21 to implement the critical path and test its invariants. The [LLD index](<../Revision Library/Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>) links to object models, implementation and tests.

### Low-level design conversations

| Interviewer opens with | Requirement change | What to implement or prove |
| --- | --- | --- |
| Design a movie seat hold. | Confirmation races expiry and a new hold. | Model show, seat, hold ID, owner and deadline. Show an atomic transition and a test that rejects an expired token. |
| Design a parking lot. | Add EV chargers and a new pricing rule. | Separate eligibility, spot assignment, ticket state and pricing. Prevent double allocation. |
| Design expense sharing. | Support unequal splits and rounding. | Represent amounts in minor units, preserve totals, define who gets remainders and test duplicates. |
| Build a vending machine. | Payment succeeds but dispensing fails. | Model legal states, inventory, refund obligations and recovery. |
| Build an in-memory LRU cache. | Add expiry and concurrent access. | Define operations, ordering, capacity, complexity, a controllable clock and synchronization. |
| Build a rate limiter. | Add per-tenant burst limits. | Choose an algorithm, clock and atomic update. Explain when a local limit becomes insufficient. |
| Design a notification service. | Add channel preferences and retries. | Implement one delivery path, isolate adapters and prevent duplicate submissions. |
| Build a job scheduler. | Cancel a running job while a retry is queued. | Define task identity, lifecycle, thread ownership and cancellation semantics. |
| Build a document editor. | Undo an edit then issue a new command. | Implement history and redo invalidation. Test visible content after every transition. |

For each design, ask for the contract, state owner and invariant first. Draw only the relationships needed to understand the code. Implement the critical operation, trace failure and concurrency, then change one requirement. Include expected outcomes and a worked follow-up. Keep fleet sizing and service topology in the system design material.

## High-Level Design

Design a system from requirements to operating limits. Work through scale estimates, APIs, data model, request paths, partitioning, consistency, reliability and cost. Use diagrams and numbers first, with Java 21 where a critical algorithm needs code. Reuse the [case study index](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>).

**Interviewer.** Design a ticketing system for a popular show. Which requests can use stale data? How do you admit a burst of buyers, keep one owner for each seat and recover a successful payment after the hold expires? Compare the architecture with implementing the hold transition in LLD and choosing a pricing strategy in Design Patterns.

## AWS and Cloud Fundamentals

Use AWS as the primary provider across all four operations banks. Explain the transferable concept, justify the AWS choice and name a signal that would change the decision. Use the same service across banks when the question changes.

### Cloud architecture and AWS decisions

| Interviewer opens with | Follow-up | A strong answer should show |
| --- | --- | --- |
| Walk me through a browser request to your deployed application. | Which hop terminates TLS and which can serve a cached response? | Trace DNS, CDN, load balancer, application, data store and return route. Name the evidence at each hop. |
| Where would you run a Java 21 API? | Now add a nightly import and a bursty webhook. | Compare EC2, ECS, EKS, Fargate and Lambda by workload, startup, scaling, operating effort and cost. Distinguish orchestration from compute. |
| Can a private service reach an external API without accepting inbound internet traffic? | It can reach S3 but the payment provider times out. | Trace VPC, subnets, routes, NAT, endpoints, security groups, network ACLs and DNS. |
| How does a workload access one S3 bucket? | A release starts getting AccessDenied. | Identify the runtime principal, temporary credentials, policy scope, explicit denies, resource policy and audit evidence. Discuss secret rotation separately. |
| Where would you store uploads, transactional orders and a shared filesystem? | The container is replaced during an upload. | Choose object, block, file and database storage by access pattern, persistence and recovery needs. |
| What does Multi-AZ protect you from? | An operator deletes the wrong rows. Can the standby help? | Separate availability, read scaling, backups, point-in-time recovery and restore testing. |
| Would you use SQS, SNS, EventBridge or Kafka? | Two consumers need independent delivery and one needs replay. | Choose by routing, buffering, replay, ordering, retry requirements and team ownership. |
| Cloud spend doubled while traffic stayed flat. What do you inspect? | Cost per successful order also doubled. | Attribute spend by service and environment, inspect idle compute, data transfer, NAT, logging and storage. Check reliability after tuning. |

## Docker and Kubernetes

| Interviewer opens with | Follow-up | A strong answer should show |
| --- | --- | --- |
| It works on my machine. How do you ship the same build? | The production image is much larger than expected. | Trace Dockerfile, layers, build context, multi-stage builds, image digest, runtime configuration and non-root execution. |
| The container is running. Why is the API unreachable? | The health check works on localhost. | Check listener binding, port publication, service target port, selectors, endpoints and network path. |
| Walk me from a commit to a running Kubernetes Pod. | Which version gets traffic during an update? | Explain CI checks, registry, Deployment, ReplicaSet, Pod, Service, ingress or gateway, and target registration. |
| How do startup, readiness and liveness probes differ? | The database becomes slow. Should every instance restart? | Separate startup grace, routing eligibility and recoverable local failure. Discuss the blast radius of dependency-based probes. |
| A Pod is Pending, restarting or OOMKilled. Where do you look? | The Java heap looks healthy. | Inspect scheduling events, previous logs, termination reason, requests, limits, native memory and process-level signals. |
| Why did autoscaling add Pods without reducing latency? | The new Pods are ready but connection waits rose. | Separate workload replicas, node capacity, startup delay and downstream ceilings. Calculate fleet-wide resource demand. |

## DevOps and Engineering Practices

Cover CI/CD from commit to verified release. Include Git, Maven and Gradle, code review, automated testing, quality gates, artifact promotion, delivery strategies, rollback and infrastructure as code.

| Interviewer opens with | Follow-up | A strong answer should show |
| --- | --- | --- |
| What would you automate in CI/CD? | A bad configuration reaches production without a code change. | Test, verify and promote one artifact, version configuration, review infrastructure changes and detect drift. |
| How do you release without interrupting in-flight requests? | A database migration breaks the previous binary. | Compare rolling, blue-green and canary delivery. Rehearse draining, shutdown, expand-and-contract migrations and rollback limits. |
| A faulty change is already on a shared branch. How do you undo it? | What if the release includes unrelated fixes? | Separate source history, deployed artifacts, feature flags and data migration. |
| A dependency works locally and fails in CI. Where do you start? | Which transitive version was selected? | Compare JDKs, build wrappers, dependency graphs, repositories and reproducibility. |
| SonarQube flags a complex payment method. How do you fix it? | The test suite already has high coverage. | Preserve behavior with targeted tests, split responsibilities, check failure paths and review the diff. |
| Your infrastructure plan wants to replace a live database. What do you do? | Someone changed a setting manually. | Inspect drift, dependencies and replacement risk. Verify recovery before any destructive change. |

## Production Engineering and Troubleshooting

**Incident simulations.** Start with an alert and a customer symptom. Reveal evidence only after the candidate names a check and predicts what its result would mean. Ask for immediate mitigation, blast radius, a recovery test, communication and a prevention action. Include the worked resolution after the attempt.

**Linux in context.** Show a process, memory, filesystem, socket or log excerpt. Ask what the candidate would inspect next with tools such as `ps`, `top`, `free`, `df`, `du`, `ss`, `lsof`, `journalctl` and `jcmd`. Include CPU versus I/O waits, disk versus inode exhaustion, file descriptors, permissions, process signals and graceful shutdown.

**More incident prompts.** A disk stays full after a log file is deleted. A Java process is killed while heap metrics look normal. A new release doubles p99 latency for one tenant. Pods scale out as database wait time rises. For each case, offer at least one plausible alternative explanation and evidence to distinguish it.

### Production diagnosis and reliability

| Interviewer opens with | Follow-up | A strong answer should show |
| --- | --- | --- |
| Where do you check logs in AWS? | The request ID is absent in the application logs. | Establish the runtime and configured log destination. Correlate CloudWatch metrics and logs, load balancer access logs, traces and CloudTrail change events. |
| Customers report errors after deployment. What do you do first? | CPU looks normal. | Confirm impact and scope, pause exposure, locate the failure, restore safely and verify customer outcomes. |
| Average latency is stable but p99 doubled. | Only one tenant or zone is affected. | Segment latency, trace slow spans, inspect queue waits, thread and connection pools, GC and dependency saturation. |
| What should wake up the on-call engineer? | Errors rise overnight when traffic is low. | Define a user-facing SLI and SLO, error budget, meaningful alert windows and an actionable runbook. |
| The database is saturated. Should you add API replicas? | The rollout briefly runs old and new Pods together. | Estimate connection demand during surge, bound concurrency, inspect queries and validate recovery under load. |
| How would you survive a zone or region outage? | You can lose five minutes of data and tolerate thirty minutes offline. | Translate RPO and RTO into replication, backup, restore, traffic cutover and a timed recovery drill. |
| How do you close an incident? | The graphs recover but orders are still pending. | Confirm backlog recovery, reconcile missed operations, communicate impact and assign a testable prevention action. |

### Why did checkout start returning 503s?

**Interviewer.** A deployment began five minutes ago. The Pods say Running, CPU is low and checkout returns HTTP 503. What do you do first?

**Spoken answer.** “I'd check how many checkouts are failing, which routes and versions are affected, and pause the rollout if customers are still exposed. I'd then find out who produced the 503. For an AWS Application Load Balancer I'd compare its error metrics with target errors and inspect the access log for a failing request. That tells me whether to investigate routing or a target that replied with an error.”

**The target status is a dash. Is the application definitely down?** No. The ALB recorded no target response. Check the matched rule, target group, target registration and reason codes. Check whether the new Service selector matches Pod labels, which endpoints are ready and how targets are registered. An empty group and a group containing only unhealthy targets can behave differently.

**The target status is 503. What changes?** A target responded. Locate the component behind the target, then compare the failing revision with the previous one. Check its logs, queue waits, pool acquisition time and downstream latency. Low CPU is consistent with blocked workers.

**New evidence.** A Service selector was changed to a label absent from every Pod. The ready endpoint list is empty and the ALB target group for this route has no registered targets. Restore the compatible selector through the deployment mechanism, monitor registration and confirm a real checkout succeeds. A binary rollback alone might leave the broken selector in place.

**How would you prevent recurrence?** Test rendered selectors against Pod labels, wait for serving targets before shifting traffic and run a synthetic checkout. Verify success rate, tail latency and outstanding work before resuming rollout.

**Recall cue.** Locate the response, compare revisions, restore the broken path and verify the business operation.

[Cloud course](<../Revision Library/Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>) · [Troubleshooting cases](<../Revision Library/Cloud Infrastructure and Platform Engineering/00.06 - Cloud Infrastructure and Platform Engineering - Production Troubleshooting.md>) · [ALB access log fields](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-access-logs.html) · [ALB 503 causes](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html) · [Kubernetes probes](https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/)

## Project Deep Dive and Resume Defence

Defend an actual project from its business goal through the request path, technical trade-offs, personal contribution and measured impact. Use the [project walkthrough](<../Revision Library/Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>) and [blank preparation templates](<SDE II Interview Revision - Rounds and Templates.md#project-fact-sheet>). Prepare the details privately.

**How to revise a question.** Read the interviewer prompt first. Try a short spoken response. Reveal what the interviewer is checking, an adaptable answer structure, a worked fictional answer, follow-ups with answers and one overclaim to correct. End with a prompt to recall evidence from your own work. Count a follow-up separately only if it tests a different skill.

### Technical walkthrough

| Interviewer opens with | Follow-up that tests the answer | What to prepare |
| --- | --- | --- |
| Walk me through your most important project. | Who was affected and what could they do afterwards? | A short opening with problem, scale, your remit, one decision and a supported outcome. |
| Draw the critical request path. | Where can the system acknowledge work it has not completed? | Trace one request through validation, storage, asynchronous work and the customer-visible result. Identify the source of truth. |
| What did you personally own? | Which part existed before you joined? Who approved the design? | Separate proposed, implemented, reviewed, deployed and operated work from team contributions. |
| Why did you choose this architecture? | What simpler design did you reject? | Constraints at the time, alternatives, cost, reversibility and when the choice would change. |
| Why use Kafka instead of REST or a local executor? | Would a database job table have been enough? | Explain the actual durability, replay and consumer requirements. Distinguish existing platform choices from decisions you made. |
| How much traffic did the system serve? | Was that a peak second, an average or a tested limit? | Name the source, time window, unit, endpoint mix, retries and uncertainty. Separate requests from business transactions. |
| What happens during a morning traffic surge? | What saturates first if demand doubles? | Estimate bottlenecks, show a measurement and separate observed capacity from a hypothesis. |
| What was the hardest correctness problem? | Two requests race or a worker restarts after a write. What survives? | Name an invariant, show who enforces it and explain the test that would fail without the fix. |
| Show me a performance improvement you made. | Did the customer finish sooner or did the first response arrive sooner? | Compare the same metric on comparable workloads. Explain instrumentation, percentiles, attribution and regressions. |
| How did you protect customer data? | What happens if an authenticated user requests another tenant’s record? | Identify the authorization boundary, sensitive fields, negative tests and your part in the review. |
| How did you ship the change? | What would have triggered rollback? | Describe integration tests, migration compatibility, staged exposure, monitoring and the rollback owner. |
| What did the solution cost? | Would half the infrastructure budget change your design? | Identify a cost driver, a unit of useful work and a trade-off. Say when billing figures were unavailable. |

### Resume defence

Pick a claim from the resume. What was true before the change, which part did you own, what alternative did you reject, and what would someone need to verify the result? Follow a percentage back to the baseline, environment, time window and denominator. Use the [resume defence checklist](<SDE II Interview Revision - Rounds and Templates.md#resume-defence-checklist>) for every claim.

### Did you actually make exports faster?

**Fictional example.** These figures are invented for practice. Replace them with evidence from your own project or explicitly state what was not measured.

**Interviewer.** Tell me about a project where you owned a meaningful result.

**Spoken answer.** “Large CSV exports sometimes took longer than our gateway's 30-second deadline. Users retried because they couldn't tell whether an export existed. I proposed returning a job ID after a durable write, implemented the submission and status APIs and added retry tests. A teammate built the worker. We reused our database because each job had a single consumer and we needed a status record anyway. On a staging replay of 200 export requests, 36 originally timed out. After the change all 200 received a job ID within two seconds. We still had to manage the queue and show users when the file was ready.”

**So you reduced export time from 30 seconds to two?** “No. Thirty seconds was the gateway deadline. Two seconds was the upper bound we observed for accepting work in that test. To claim faster exports I would compare submission-to-download time for similar files, including queue wait, and count failed jobs.”

**Why not just increase the timeout?** “It would have reduced some timeouts, but a disconnected caller could still lose the result. Users needed a way to find the export again. The status endpoint solved that and introduced a new responsibility to recover stuck jobs.”

**What if the job was saved but the reply was lost?** “The client reused a request ID scoped to the tenant. A uniqueness constraint guarded the insert. A retry with matching input returned the existing job. Changed inputs under the same key produced a conflict. I tested a dropped reply and two simultaneous submissions.”

**What did your teammate do?** “They owned job claiming, file generation and storage. We agreed on the state transitions. I wrote the API-side tests for repeated submissions and the contract test for how a failed job appears to the caller.”

**Did that improve production outcomes?** “I can defend the staging result. I did not have a production comparison. I would track duplicate submissions, completed downloads, oldest queued job and time to a usable file.”

**Recall cue.** Name the problem, draw the boundary of your contribution, defend a choice and state exactly what the evidence establishes.

### When the interviewer asks for a number you do not have

**Interviewer.** What was peak TPS? **Candidate.** “I don't have peak completed transactions per second. The gateway counted 18,000 requests in our busiest observed minute, so that minute averaged 300 requests per second. It included retries and status checks. I would count distinct successful business transactions by completion time to get TPS, then use a controlled load test with latency and error targets to estimate capacity.”

For a feature without a production incident, use an actual staging failure, near miss or review finding and name the environment. For a decision inherited from another team, explain how you evaluated its fit and what you changed. Keep hypothetical improvements separate from shipped work.

## Engineering Ownership and Behavioral Interviews

Choose an actual decision or incident. Explain your responsibility, actions, collaboration, evidence and what changed afterwards. Use the [behavioral story bank](<../Revision Library/Interview Preparation/01.01 - Interview Preparation - Behavioral Story Bank.md>) and [engineering story template](<SDE II Interview Revision - Rounds and Templates.md#engineering-story-bank>). Keep examples company-independent. Link to the existing Amazon material when useful. Include worked fictional responses and probing follow-ups.

### Ownership under pressure

| Interviewer opens with | Follow-up that tests the answer | What to prepare |
| --- | --- | --- |
| What did you improve without being assigned the task? | How did you know it mattered enough to interrupt planned work? | Explain how you spotted the problem, validated impact and got agreement on scope. |
| Describe an ambiguous requirement. | Which assumption turned out to be wrong? | Name the unknown, the smallest experiment and how feedback changed the plan. |
| Tell me about an engineering disagreement. | What was the strongest argument against your proposal? | Explain the other side fairly, the decision criterion, who decided and what you did afterwards. |
| What production incident did you personally handle? | What was your first wrong hypothesis and what disproved it? | Trace customer impact, mitigation, investigation, your role, communication and verified recovery. |
| Describe a mistake you made. | When did you disclose it? What prevents a repeat? | Acknowledge a specific decision and consequence, repair the damage and show the new check in use. |
| What did you cut to hit a deadline? | What would you refuse to cut? | Identify the non-negotiable guarantee, reduced scope, residual risk and follow-through. |
| Another team blocked your release. What did you do? | How did you make progress before they replied? | Explain contract negotiation, test substitutes, parallel work and when escalation helped. |
| How did you improve engineering quality? | Did a higher coverage score actually reduce risk? | Tie a review, test, refactor or quality gate to a concrete failure it catches. |
| What feedback changed how you work? | Where did you apply it a second time? | Show an observable change in behavior, including a case where another engineer benefited. |
| How did you help someone become independent? | What could they do later without your help? | Describe the obstacle, coaching, handover and evidence of independent ownership. |
| What new contribution were you recognized for? | How was its value established without relying on the recognition itself? | Use adoption, reduced support burden or a verified customer outcome. A formal award is unnecessary. |
| What would you redesign today? | Why was that choice reasonable at the time? | Separate changed constraints from mistakes, name a migration step and give a condition for leaving the design alone. |

## Boundaries to preserve when selecting questions

- Put thread and future mechanics in Core Java, proxy behavior in Spring, and durable communication between independently failing services in Microservices. A common scenario can connect all three.
- Trace transaction interception in Spring Boot, the SQL generated by a lazy relationship in JPA and Hibernate, and join cardinality, indexes and execution plans in SQL.
- Give design patterns a separate place to explore alternatives and code changes. Keep the microservices questions on interactions across processes. Keep deployment mechanics in cloud operations and user-visible behavior during partial failure in microservices.
- Use the supplied interview notes as a coverage check. Merge repeated Kafka prompts. Turn malformed snippets into deliberate compile-time, runtime or concurrency exercises with explicit assumptions. Keep tool-specific details such as profiler menus and XML configuration as optional follow-ups where useful.
- Link independent algorithm practice and behavioral preparation to the [existing preparation routes](<../Revision Library/Interview Preparation/00.00 - Interview Preparation Index.md>).
