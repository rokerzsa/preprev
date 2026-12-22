# Python · Functions and decorators

[Python interview index](<00 - Python Interview Index.md>)

[Rank 1 · PY-013](#py-013) · [Rank 7 · PY-012](#py-012) · [Rank 13 · PY-014](#py-014) · [Rank 20 · PY-011](#py-011) · [Rank 22 · PY-015](#py-015) · [Rank 28 · PY-016](#py-016) · [Rank 37 · PY-017](#py-017)

## PY-013

What does a decorator actually do? Implement `@timed` for a synchronous function that can return a value or raise, without losing its metadata.

*Rank 1 · Functions and decorators · Code · Medium*

> [!success]- Interview answer
>
> A decorator receives the function object when its definition executes. Its return value becomes the new binding for that name. For timing I’d return a wrapper that forwards arguments, returns the original result and records elapsed time in finally. That covers a failed call without swallowing its exception. I’d apply functools.wraps so callers and inspection tools can still find the original function’s name, documentation and wrapped function.

> [!example]- Reasoning and worked example
>
> **Trace two different times.** At definition time, Python evaluates the decorator and effectively binds `charge = timed(charge)`. The wrapper closes over the original function. Only a call to charge starts the clock.
>
> ~~~python
> from functools import wraps
> from inspect import signature
> from time import perf_counter
>
> events = []
>
> def timed(fn):
>     @wraps(fn)
>     def wrapper(*args, **kwargs):
>         start = perf_counter()
>         try:
>             return fn(*args, **kwargs)
>         finally:
>             events.append((fn.__name__, perf_counter() - start))
>     return wrapper
>
> @timed
> def charge(amount, *, fee=0):
>     """Calculate the charge."""
>     if amount < 0:
>         raise ValueError("negative")
>     return amount + fee
>
> print(charge(5, fee=2))
> try:
>     charge(-1)
> except ValueError as exc:
>     print(exc)
> print(charge.__name__, signature(charge))
> print(len(events), all(t >= 0 for _, t in events))
> ~~~
>
> **Expected:** `7`, `negative`, `charge (amount, *, fee=0)`, `2 True`. Compare event count and nonnegative durations because actual timing varies. The list is a test recorder. In production use bounded telemetry and ensure an instrumentation failure cannot replace the original error.

> [!question]- Interviewer follow-ups
>
> **Does wraps change the actual wrapper parameters?** No. The wrapper still accepts arbitrary arguments. It exposes the original through `__wrapped__`, which inspect.signature follows by default.
>
> **What happens on recursion?** A recursive call through the decorated global name goes through the wrapper again. Each recorded duration includes nested work. Adding those measurements double-counts time. Wrap only the public entry point if you want one event.
>
> **Why avoid returning from finally?** A return there can override the original result or suppress an exception. Let finally record the observation and leave control flow alone.

> [!hint]- Quick revision
>
> Decorate once, time each invocation, preserve the outcome and inspect both success and failure.
>
> **Search terms** · decorator, wraps, perf_counter, finally, callable, timing
>
> [Python 3.13 reference](https://docs.python.org/3.13/library/functools.html)
>
> [Related question PY-001](<01 - Python Names and object semantics.md#py-001>) · [Return to ranked index](<00 - Python Interview Index.md>)

## PY-012

You build `callbacks = [lambda: i for i in range(3)]` and invoke each after the comprehension finishes. What comes back? Show two ways to capture a separate value per callback.

*Rank 7 · Functions and decorators · Trace · Medium*

> [!success]- Interview answer
>
> All three return 2. The functions close over the same comprehension variable and look it up when called. By then the loop has finished. I can evaluate a default parameter on each iteration or call a factory that creates a separate enclosing binding for each function. A lambda is just a short way to define a function here. A nested def can have exactly the same problem.

> [!example]- Reasoning and worked example
>
> **Change only when the binding is made.** A registration loop adds handlers now and executes them much later.
>
> ~~~python
> def make(value):
>     def callback():
>         return value
>     return callback
>
> late = [lambda: i for i in range(3)]
> early = [lambda i=i: i for i in range(3)]
> separate = [make(i) for i in range(3)]
> for callbacks in (late, early, separate):
>     print([fn() for fn in callbacks])
> print(early[0](99))
> ~~~
>
> **Expected:** `[2, 2, 2]`, `[0, 1, 2]`, `[0, 1, 2]`, `99`. The extra argument can override the default. This matters when a framework automatically supplies an event object. A factory can give the callback its intended signature without exposing that captured value.

> [!question]- Interviewer follow-ups
>
> **Why does calling immediately seem to work?** The loop variable still has its current value before iteration advances. Delaying execution exposes the shared binding.
>
> **Does a default copy a mutable object?** It stores the reference evaluated at definition time. A later mutation of that object is still visible. Snapshot the relevant fields if historical state matters.
>
> **Does i leak into the enclosing function?** In Python 3 the comprehension has a separate iteration scope. The callbacks can retain its binding even when the outer function cannot read that name.

> [!hint]- Quick revision
>
> Separate the time a function is created from the time it looks up a value. Test callbacks after registration ends.
>
> **Search terms** · late binding, closures, default capture, lambda, comprehension
>
> [Python 3.13 reference](https://docs.python.org/3.13/faq/programming.html)
>
> [Related question PY-001](<01 - Python Names and object semantics.md#py-001>) · [Return to ranked index](<00 - Python Interview Index.md>)

## PY-014

Turn `@timed` into `@timed("checkout")`. If it is stacked with a retry decorator, which order measures one attempt and which measures the entire operation?

*Rank 13 · Functions and decorators · Code · Hard*

> [!success]- Interview answer
>
> The label adds a factory layer. Calling timed with checkout returns a decorator, which receives the function and returns a wrapper. With timed above retry, the outer timer sees the entire retry operation, including backoff. With retry above timed, every attempt calls the timed wrapper separately. I’d decide whether I’m measuring user-visible latency or diagnosing a downstream dependency, then name the metric accordingly.

> [!example]- Reasoning and worked example
>
> **Read a stack from both directions.** Decorators apply from the bottom up. Calls enter through the outer wrapper first.
>
> ~~~python
> from functools import wraps
> from time import perf_counter
>
> events = []
> def timed(label):
>     def decorate(fn):
>         @wraps(fn)
>         def call(*args, **kwargs):
>             start = perf_counter()
>             try:
>                 return fn(*args, **kwargs)
>             finally:
>                 events.append((label, perf_counter() - start))
>         return call
>     return decorate
>
> def retry(fn):
>     @wraps(fn)
>     def call(*args, **kwargs):
>         try:
>             return fn(*args, **kwargs)
>         except TimeoutError:
>             return fn(*args, **kwargs)
>     return call
>
> def checkout(outcomes):
>     if not next(outcomes):
>         raise TimeoutError()
>     return "ok"
>
> whole = timed("whole")(retry(checkout))
> attempt = retry(timed("attempt")(checkout))
> print(whole(iter([False, True])))
> print(attempt(iter([False, True])))
> print([name for name, elapsed in events])
> ~~~
>
> **Expected:** `ok`, `ok`, `['whole', 'attempt', 'attempt']`. Each fixture fails once before succeeding. The explicit calls show what the stacked syntax builds. Retry handles at most one timeout and does not catch the second attempt’s error.

> [!question]- Interviewer follow-ups
>
> **Why record an event in finally?** A failed attempt often explains the slow operation. A success-only metric would hide its duration.
>
> **Can you safely retry checkout after a timeout?** The remote operation might have succeeded. Require a stable idempotency key or reconcile the outcome before repeating a side effect. The local iterator only simulates responses.
>
> **How would you test the durations?** Inject a monotonic clock with known readings. Verify one total and two attempt observations, leaving any backoff outside the attempt metrics.

> [!hint]- Quick revision
>
> Expand the decorator syntax into nested calls. Count how often execution crosses each wrapper.
>
> **Search terms** · decorator factory, stacking, retry, duration, invocation order
>
> [Python 3.13 reference](https://docs.python.org/3.13/library/functools.html)
>
> [Related question PY-013](<03 - Python Functions and decorators.md#py-013>) · [Return to ranked index](<00 - Python Interview Index.md>)

## PY-011

Design `publish` so its event is positional-only, its timeout is keyword-only and it accepts additional headers. Explain how Python binds `*args` and `**kwargs` when forwarding calls.

*Rank 20 · Functions and decorators · Explain · Medium*

> [!success]- Interview answer
>
> I’d put a slash after event, then a bare star before the required timeout and finish with double-star headers. The slash makes event positional-only. The star requires timeout to be named. Extra keyword arguments are collected in a dictionary. In a forwarding function, single-star expands positional values and double-star expands a mapping of keyword names. Python binds them to the target signature before executing the body.

> [!example]- Reasoning and worked example
>
> **Predict which calls can enter the function.** The helper accepts arbitrary arguments. The target still enforces its own signature.
>
> ~~~python
> def publish(event, /, *, timeout, **headers):
>     return event, timeout, sorted(headers)
>
> def forward(*args, **kwargs):
>     return publish(*args, **kwargs)
>
> print(forward("paid", timeout=2, **{"X-Id": "7"}))
> for call in (
>     lambda: forward(event="paid", timeout=2),
>     lambda: forward("paid", 2),
>     lambda: publish("paid", timeout=2, **{"timeout": 1}),
> ):
>     try:
>         call()
>     except TypeError:
>         print("invalid")
> print(publish("paid", timeout=2, event="tag"))
> ~~~
>
> **Expected:** `('paid', 2, ['X-Id'])`, `invalid`, `invalid`, `invalid`, `('paid', 2, ['event'])`. A keyword named event can be collected in headers because the positional-only parameter cannot bind that keyword. It still needs its own positional value. Supplying timeout twice is an error.

> [!question]- Interviewer follow-ups
>
> **How do I allow additional positional payloads?** Use `def publish(event, /, *parts, timeout, **headers)`. Parameters after parts are already keyword-only.
>
> **Can headers contain non-string keys?** Keyword expansion requires string keys. A separate explicit mapping parameter may be cleaner for arbitrary metadata or keys colliding with options.
>
> **Does the signature enforce positive timeout values?** No. Binding checks the argument shape. Validate the range and allowed headers before using a network client.

> [!hint]- Quick revision
>
> Read left of slash, then right of star. Expand the call and bind each value once.
>
> **Search terms** · positional-only, keyword-only, argument unpacking, kwargs, signature
>
> [Python 3.13 reference](https://docs.python.org/3.13/tutorial/controlflow.html)
>
> [Related question PY-013](<03 - Python Functions and decorators.md#py-013>) · [Return to ranked index](<00 - Python Interview Index.md>)

## PY-015

A synchronous timing wrapper reports almost zero time for a coroutine that waits two seconds. What was measured? Write an async-aware decorator and test it without sleeping for two seconds.

*Rank 22 · Functions and decorators · Debug · Hard*

> [!success]- Interview answer
>
> Calling an async function produces a coroutine object. A synchronous wrapper that stops the timer as soon as the call returns measures construction. The coroutine body may not have started. I’d return an async wrapper, start a monotonic timer when the wrapper runs, await the original coroutine inside try, and record elapsed time in finally. I’d inject a fake clock so the test checks the measured interval without waiting in real time.

> [!example]- Reasoning and worked example
>
> **Test a known interval.** This fixture simulates elapsed time across a suspension. The wrapper’s timer excludes time waiting for the caller to start the coroutine.
>
> ~~~python
> import asyncio
> from functools import wraps
>
> def timed(clock, samples):
>     def decorate(fn):
>         @wraps(fn)
>         async def wrapper(*args, **kwargs):
>             start = clock()
>             try:
>                 return await fn(*args, **kwargs)
>             finally:
>                 samples.append(clock() - start)
>         return wrapper
>     return decorate
>
> async def main():
>     now, samples = [10], []
>     @timed(lambda: now[0], samples)
>     async def fetch(fail=False):
>         await asyncio.sleep(0)
>         now[0] += 2
>         if fail:
>             raise ValueError("failed")
>         return "done"
>
>     pending = fetch()
>     print(samples)
>     print(await pending)
>     try:
>         await fetch(True)
>     except ValueError:
>         print(samples)
>
> asyncio.run(main())
> ~~~
>
> **Expected:** `[]`, `done`, `[2, 2]`. Constructing pending has recorded nothing. Both the successful and failed executions record two simulated seconds. Replace the clock with time.perf_counter for elapsed time in a running service.

> [!question]- Interviewer follow-ups
>
> **Does elapsed time mean CPU time?** No. Waiting for I/O and scheduling delays count. Use separate CPU measurements to identify expensive computation.
>
> **What about cancellation?** Once execution has entered try, cancellation unwinds through finally. Let it propagate after recording. A task cancelled before starting may have no sample.
>
> **Could one decorator support sync and async functions?** Select a wrapper using inspect.iscoroutinefunction for straightforward cases. Define a separate policy for synchronous callables returning awaitables and for async generators, whose work happens during iteration.

> [!hint]- Quick revision
>
> Time execution around await. Test that creation alone records nothing and that failure still produces a measurement.
>
> **Search terms** · async decorator, coroutine timing, await, cancellation, monotonic clock
>
> [Python 3.13 reference](https://docs.python.org/3.13/library/asyncio-task.html)
>
> [Related question PY-013](<03 - Python Functions and decorators.md#py-013>) · [Return to ranked index](<00 - Python Interview Index.md>)

## PY-016

A nested function increments a counter defined by its enclosing function and raises `UnboundLocalError`. Why does reading it work until you add an assignment?

*Rank 28 · Functions and decorators · Trace · Medium*

> [!success]- Interview answer
>
> An assignment inside a function normally makes that name local throughout the function body. Incrementing it needs to read the previous value first. Without a binding already in that local scope, Python raises UnboundLocalError even though the enclosing function has a counter with the same name. I’d declare nonlocal to update the nearest enclosing function binding or return the next value explicitly. Global would target the module instead.

> [!example]- Reasoning and worked example
>
> **Separate a read-only closure from a writer.** Each call to the outer function creates an independent retained binding.
>
> ~~~python
> def counter():
>     n = 0
>     def read():
>         return n
>     def broken():
>         n += 1
>     def advance():
>         nonlocal n
>         n += 1
>         return n
>     return read, broken, advance
>
> read, broken, advance = counter()
> try:
>     broken()
> except UnboundLocalError:
>     print("unbound")
> print(read(), advance(), advance(), read())
> other, _, _ = counter()
> print(other())
> ~~~
>
> **Expected:** `unbound`, `0 1 2 2`, `0`. The helper that only reads n resolves it in the enclosing function. The broken helper treats n as local even before assignment executes. The second factory call has new state.

> [!question]- Interviewer follow-ups
>
> **What is LEGB?** For ordinary function code, look through local, enclosing function, global module and built-in scopes. Declarations and local binding rules affect which lookup is attempted.
>
> **Why can a closure append to an outer list without nonlocal?** Calling append mutates the referenced object without rebinding its name. Augmented assignment includes a binding step even when it mutates in place.
>
> **Can nonlocal create a variable in the enclosing function?** It requires an existing enclosing function binding. With none, compilation fails.

> [!hint]- Quick revision
>
> Find the binding operation first. A read can use an outer name. Assignment changes how the entire local scope resolves it.
>
> **Search terms** · LEGB, nonlocal, global, closure, UnboundLocalError
>
> [Python 3.13 reference](https://docs.python.org/3.13/reference/executionmodel.html)
>
> [Related question PY-012](<03 - Python Functions and decorators.md#py-012>) · [Return to ranked index](<00 - Python Interview Index.md>)

## PY-017

A function repeatedly calculates the same price. When is `lru_cache` appropriate, and how can stale data, mutable return values or concurrent misses break the design?

*Rank 37 · Functions and decorators · Design · Medium*

> [!success]- Interview answer
>
> I’d cache a deterministic calculation whose inputs fully describe its result and whose repetitions justify retaining entries. For pricing I’d include currency, tenant and a price-book version if they affect the answer. I’d choose a measured size bound and immutable results. LRU controls eviction by recent use. It gives no freshness guarantee. I’d avoid caching a live quote that must reflect changes immediately unless I can invalidate or version it reliably.

> [!example]- Reasoning and worked example
>
> **Trace the key and the eviction order.** The example uses integer cents, one tenant and a versioned, immutable pricing rule.
>
> ~~~python
> from functools import lru_cache
>
> @lru_cache(maxsize=2)
> def price(sku, version):
>     return {"A": 100, "B": 200}[sku] + version
>
> print(price("A", 1), price("A", 1))
> print(price("B", 1), price("A", 2))
> print(price("A", 1))
> stats = price.cache_info()
> print(stats.hits, stats.misses, stats.currsize)
> price.cache_clear()
> print(price.cache_info().currsize)
> ~~~
>
> **Expected:** `101 101`, `201 102`, `101`, `1 4 2`, `0`. Only the second A version 1 call hits. B version 1 and A version 2 push the original key out. The next A version 1 call recomputes. A size limit counts entries, so a few large values can still consume considerable memory.

> [!question]- Interviewer follow-ups
>
> **Can two threads compute the same missing key?** Yes. The cache maintains its internal consistency but can call the function twice before the first value is stored. Coordinate outstanding work by key when duplication is costly.
>
> **What if a caller edits a cached dictionary?** Other callers can see the mutation because they receive a shared object. Return immutable values or copy at the boundary.
>
> **Can I cache a method or an async function?** A cached method includes self in the key and can retain instances. Caching a coroutine object can leave callers trying to await an already consumed coroutine. Cache completed values with an async-aware policy.

> [!hint]- Quick revision
>
> Define the complete key, freshness rule, memory budget and duplicate-miss behavior. Inspect hits and misses on real traffic.
>
> **Search terms** · lru_cache, cache_info, invalidation, hashable arguments, concurrent miss
>
> [Python 3.13 reference](https://docs.python.org/3.13/library/functools.html)
>
> [Related question PY-006](<02 - Python Collections and transformations.md#py-006>) · [Return to ranked index](<00 - Python Interview Index.md>)
