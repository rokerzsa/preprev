# Python · Runtime and diagnostics

[Python interview index](<00 - Python Interview Index.md>)

[Rank 21 · PY-037](#py-037) · [Rank 33 · PY-036](#py-036) · [Rank 44 · PY-038](#py-038)

## PY-037

A long-running Python worker uses more memory after each batch, even after `gc.collect()`. How would you separate retained objects, unreachable cycles and memory held outside Python?

*Rank 21 · Runtime and diagnostics · Diagnose · Hard*

> [!success]- Interview answer
>
> I’d compare memory at the same point after each warmed-up batch, keeping input size and key cardinality controlled. Ordinary CPython uses reference counting and a collector for unreachable cycles. A reachable cache stays alive through collection. I’d compare tracemalloc snapshots and object owners with process RSS. If tracked allocations plateau while RSS grows, I’d investigate native allocations, fragmentation and retained allocator arenas before calling it a Python leak.

> [!example]- Reasoning and worked example
>
> **Test the ownership hypothesis.** This small diagnostic takes snapshots around a deliberately retained batch and checks the direction of change. The exact byte count depends on the runtime.
>
> ~~~python
> import gc
> import tracemalloc
>
> tracemalloc.start()
> cache = {}
> baseline = tracemalloc.take_snapshot()
> for i in range(100):
>     cache[i] = bytearray(8192)
> gc.collect()
> full = tracemalloc.take_snapshot()
> cache.clear()
> gc.collect()
> after = tracemalloc.take_snapshot()
>
> def delta(new, old):
>     return sum(s.size_diff for s in new.compare_to(old, "lineno"))
>
> print(delta(full, baseline) > 700000)
> print(delta(after, full) < -700000)
> tracemalloc.stop()
> ~~~
>
> **Expected:** `True` then `True` in a clean interpreter. The payload alone is 819,200 bytes, so the thresholds leave room for bookkeeping. Clearing the owner changes reachability. A production investigation should inspect the largest positive snapshot differences and verify the lifetime of representative retained objects. There is no assertion that the OS immediately reclaims those pages.

> [!question]- Interviewer follow-ups
>
> **How would you identify cycles?** In a controlled reproduction, disable automatic collection briefly, create and release a cyclic graph, then compare weak references before and after explicit collection. Restore the original collector settings. A live reference from a global will keep the graph reachable either way.
>
> **Does tracemalloc see all native memory?** It tracks allocations using traced Python memory mechanisms and participating extensions. Compare with process measurements and library-specific tracking when native buffers dominate.
>
> **What makes a fix convincing?** Repeat more batches than the original failure window, including repeated and unique keys. Verify a plateau and unchanged throughput. A smaller batch alone may only postpone failure.

> [!hint]- Quick revision
>
> Compare live owners, traced allocations and resident memory. Test one explanation by changing ownership.
>
> **Search terms** · reference counting, cyclic GC, retained objects, RSS, tracemalloc
>
> [Python 3.13 reference](https://docs.python.org/3.13/library/tracemalloc.html)
>
> [Related question PY-029](<06 - Python Concurrency and async work.md#py-029>) · [Return to ranked index](<00 - Python Interview Index.md>)

## PY-036

What does CPython do between reading a `.py` file and executing a function? Would removing `__pycache__` speed up a hot loop?

*Rank 33 · Runtime and diagnostics · Explain · Medium*

> [!success]- Interview answer
>
> CPython parses source and compiles it into code objects containing bytecode and metadata. Executing the module runs top-level statements. A function definition creates a function object, and a call runs its body with a new execution frame. Imports can reuse valid cached bytecode from a pyc file. Removing that cache can increase startup work. It doesn’t remove the repeated work inside a hot loop. I’d profile the loop separately from startup.

> [!example]- Reasoning and worked example
>
> **Separate compilation from execution.** A fixed local source string lets the example inspect a function without relying on version-specific opcode names.
>
> ~~~python
> source = """
> print("module")
> def twice(x):
>     print("body")
>     return x * 2
> """
> code = compile(source, "demo.py", "exec")
> scope = {}
> print("compiled")
> exec(code, scope)
> fn = scope["twice"]
> print(fn.__code__.co_name)
> print(fn(4))
> ~~~
>
> **Expected:** `compiled`, `module`, `twice`, `body`, `8`. Compilation did not print the module message. Executing the module constructed the function. Only calling it ran the body. Use this technique with trusted fixed fixtures only. A disassembly can explain bytecode on the current CPython release, but opcode details can change.

> [!question]- Interviewer follow-ups
>
> **Is a pyc file a cache of computed results?** No. It can save source compilation work when its cache validation succeeds. Top-level code still executes on the first normal import in a fresh process.
>
> **How is sys.modules different?** It maps module names to objects in the running interpreter. A normal repeated import can return the existing object without loading bytecode again.
>
> **What would you measure for a slow command-line tool?** Separate cold process startup and import time from repeated function calls on representative data. Optimize the component responsible for the delay.

> [!hint]- Quick revision
>
> Parse and compile, execute the module, then call the function. Separate compile caches, module objects and computed values.
>
> **Search terms** · CPython, code object, bytecode, interpreter, pycache
>
> [Python 3.13 reference](https://docs.python.org/3.13/tutorial/modules.html)
>
> [Related question PY-037](<07 - Python Runtime and diagnostics.md#py-037>) · [Return to ranked index](<00 - Python Interview Index.md>)

## PY-038

A Python endpoint is slow but has low CPU utilization. How would you decide whether to optimize Python code, remove repeated database calls or change the concurrency model?

*Rank 44 · Runtime and diagnostics · Diagnose · Hard*

> [!success]- Interview answer
>
> I’d break the request into queue wait, CPU work, database calls and other downstream waits. Low average CPU doesn’t rule out a saturated single core or a container quota. I’d compare elapsed and CPU time in an isolated reproduction and use per-request spans and query counts in the service. A repeated query needs a different fix from an expensive Python loop. I’d change one variable and compare the same workload before and after.

> [!example]- Reasoning and worked example
>
> **Interpret this simulated request.** A 520 ms request uses about 24 ms of isolated process CPU time. Its trace contains one parent query and 50 sequential child lookups averaging 8 ms each. The child lookups account for roughly 400 ms, about 77% of wall time. Optimizing the 24 ms of Python CPU work alone cannot recover that budget.
>
> First compare a batched lookup with the original. Check that IDs, ordering and missing records match. If the batch takes 30 ms, eliminating 400 ms and adding 30 ms predicts roughly 150 ms total under otherwise identical conditions. Treat that as a prediction. Confirm it under equal load, including query count, connection wait and p95.
>
> If tracing instead shows one dominant pure Python path, use cProfile on a representative isolated request. Compare cumulative time, internal time and call counts. Cumulative time includes callees and can include blocking. A hot caller alone does not prove CPU demand.

> [!question]- Interviewer follow-ups
>
> **Why not launch fifty async queries?** It can hide individual latency while amplifying load and exhausting connections. Reduce redundant work first. Use bounded concurrency for genuinely independent operations.
>
> **Can I subtract process_time from perf_counter in production?** Process CPU time includes other threads in the process and can exceed one request’s wall time. Use an isolated run or a profiler with proper attribution.
>
> **What if traces show little downstream time?** Inspect queue depth, thread or event-loop stalls, CPU throttling, profiling coverage and timing gaps at proxies before changing frameworks.

> [!hint]- Quick revision
>
> Explain where elapsed time went. Count repeated calls. Use controlled replay to prove the bottleneck moved.
>
> **Search terms** · cProfile, elapsed time, process time, N+1 queries, profiling
>
> [Python profiling](https://docs.python.org/3.13/library/profile.html) · [Clock semantics](https://docs.python.org/3.13/library/time.html)
>
> [Related question PY-037](<07 - Python Runtime and diagnostics.md#py-037>) · [Return to ranked index](<00 - Python Interview Index.md>)
