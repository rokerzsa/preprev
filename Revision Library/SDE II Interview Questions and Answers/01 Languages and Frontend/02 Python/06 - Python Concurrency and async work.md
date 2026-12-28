# Python · Concurrency and async work

[Python interview index](<00 - Python Interview Index.md>)

[Rank 3 · PY-029](#py-029) · [Rank 5 · PY-032](#py-032) · [Rank 10 · PY-033](#py-033) · [Rank 16 · PY-030](#py-030) · [Rank 27 · PY-035](#py-035) · [Rank 32 · PY-034](#py-034) · [Rank 36 · PY-031](#py-031)

## PY-029

An API fetches remote files and then runs a CPU-heavy scoring loop written in pure Python. How would you split the work among threads, processes and asyncio? Where does the GIL matter?

*Rank 3 · Concurrency and async work · Choose · Hard*

> [!success]- Interview answer
>
> I’d separate waiting from computation. On ordinary GIL-enabled CPython, threads can overlap many blocking I/O calls, and asyncio works well with an async client. For CPU-heavy Python bytecode I’d measure a process pool with bounded batches because only one thread runs Python bytecode at a time in an interpreter with the GIL. I’d measure transfer costs too. A native implementation that releases the GIL or a free-threaded build can change that choice.

> [!example]- Reasoning and worked example
>
> **Size the handoff before adding workers.** Suppose files take 200 ms to fetch and 40 ms to score on one core. With ten independent downloads the ideal fetch rate is about 50 files per second. One scoring worker can handle about 25. An unbounded intermediate queue can therefore grow by roughly 25 files per second. At 4 MiB per file that is about 100 MiB of extra payload every second.
>
> Two CPU workers only match the ideal average before overhead. If cores permit, benchmark a third worker or limit fetch admission. Queue file paths or compact batches when moving full content costs more than scoring it. A queue with capacity eight limits waiting payloads to roughly 32 MiB under these assumptions. Active tasks and serialization copies consume extra memory.
>
> **How to test it.** Run a fixed local fixture through the serial version first. Compare checksums, elapsed time, CPU per file, queue wait and peak memory across thread and process counts. Increase load until one stage saturates. These are capacity estimates, not benchmark results.

> [!question]- Interviewer follow-ups
>
> **Does the GIL protect a check followed by an update?** No. A logical operation can span several steps and release points. Use explicit synchronization for the invariant.
>
> **Would you pick processes for numerical code?** First check whether the library releases the GIL or already runs a native thread pool. Stacking process and native pools can oversubscribe the machine.
>
> **What changes in a free-threaded build?** CPython 3.13 offers an experimental build that can run with the GIL disabled. Check the actual runtime and extension compatibility. Some extensions can re-enable the GIL. Shared state still requires coordination.

> [!hint]- Quick revision
>
> Classify waiting and CPU work, bound the handoff, then compare throughput and memory on the actual interpreter.
>
> **Search terms** · GIL, free-threaded CPython, process pool, ThreadPoolExecutor, asyncio
>
> [Threading and the GIL](https://docs.python.org/3.13/library/threading.html) · [Free-threaded Python](https://docs.python.org/3.13/howto/free-threading-python.html)
>
> [Related question PY-032](<06 - Python Concurrency and async work.md#py-032>) · [Return to ranked index](<00 - Python Interview Index.md>)

## PY-032

Two independent requests run on the same asyncio event loop. One calls `time.sleep(2)` inside `async def`. Why does the other request stall, and how would you fix a blocking third-party client?

*Rank 5 · Concurrency and async work · Debug · Medium*

> [!success]- Interview answer
>
> An async function still executes ordinary Python code on the event-loop thread until it suspends. `time.sleep()` blocks that thread. Even if it releases the GIL, the loop can’t run another task on the sleeping thread. I’d use `await asyncio.sleep(seconds)` for an intentional delay. For a blocking I/O client I’d prefer an async API or move the synchronous call to a bounded worker pool, with a timeout in the client itself.

> [!example]- Reasoning and worked example
>
> **Demonstrate progress without a timing race.** A fake synchronous client waits for a signal. A second coroutine on the event loop has to send that signal. The worker reports when it has started so the order is controlled.
>
> ~~~python
> import asyncio
> from threading import Event
>
> async def main():
>     loop = asyncio.get_running_loop()
>     started = asyncio.Event()
>     release = Event()
>
>     def blocking_client():
>         loop.call_soon_threadsafe(started.set)
>         return release.wait(timeout=3)
>
>     task = asyncio.create_task(asyncio.to_thread(blocking_client))
>     await asyncio.wait_for(started.wait(), timeout=2)
>     print("loop available")
>     release.set()
>     print(await task)
>
> asyncio.run(main())
> ~~~
>
> **Expected:** `loop available` then `True`. The event loop is free to signal the worker. Calling the client directly on that thread would keep it waiting until the client’s timeout. The thread uses call_soon_threadsafe to notify the loop instead of mutating an asyncio primitive from a foreign thread.

> [!question]- Interviewer follow-ups
>
> **Does creating a task around a blocking call fix it?** A task still runs on its event loop. An async wrapper that immediately calls a blocking library only relocates the stall.
>
> **What if I cancel the await?** A running worker can continue until its client returns. Bound socket waits, limit outstanding work and account for late results.
>
> **Why not put all CPU work in to_thread?** It can help keep the loop responsive in some cases, but GIL-bound Python code still competes for interpreter time. Benchmark a process pool or a suitable native implementation.

> [!hint]- Quick revision
>
> Identify the thread that must make progress. Yield for async waits, isolate blocking I/O and bound the underlying operation.
>
> **Search terms** · blocking I/O, event loop, coroutine, asyncio.to_thread, cooperative scheduling
>
> [Python 3.13 reference](https://docs.python.org/3.13/library/asyncio-task.html)
>
> [Related question PY-029](<06 - Python Concurrency and async work.md#py-029>) · [Return to ranked index](<00 - Python Interview Index.md>)

## PY-033

Three independent async lookups are awaited one after another. Make them concurrent under one deadline. If one required lookup fails, what should happen to its siblings?

*Rank 10 · Concurrency and async work · Code · Hard*

> [!success]- Interview answer
>
> I’d put all three required tasks in a TaskGroup inside one asyncio timeout. Creating the tasks before waiting lets independent I/O overlap. If one fails with an ordinary exception the group cancels unfinished siblings, waits for cleanup and reports the failures as an exception group. I’d read results after the group exits successfully. A deadline limits cooperative execution, so blocking code or slow cleanup can still delay the return.

> [!example]- Reasoning and worked example
>
> **Test cancellation without waiting on a real network.** The first lookup signals that it started. The third cannot fail until that signal arrives. This makes the cleanup assertion meaningful.
>
> ~~~python
> import asyncio
>
> async def fetch_all(fail):
>     started = asyncio.Event()
>     async def fetch(i):
>         if i == 1:
>             started.set()
>             if fail:
>                 try:
>                     await asyncio.Event().wait()
>                 finally:
>                     print("cleaned")
>         if i == 3 and fail:
>             await started.wait()
>             raise ValueError("required")
>         await asyncio.sleep(0)
>         return i
>     async with asyncio.timeout(2):
>         async with asyncio.TaskGroup() as group:
>             tasks = [group.create_task(fetch(i)) for i in (1, 2, 3)]
>     return [task.result() for task in tasks]
>
> async def main():
>     print(await fetch_all(False))
>     try:
>         await fetch_all(True)
>     except* ValueError as errors:
>         print(len(errors.exceptions), "failure")
>
> asyncio.run(main())
> ~~~
>
> **Expected:** `[1, 2, 3]`, `cleaned`, `1 failure`. The result order follows the stored handles. The second run cancels the waiting sibling and executes its finally before the caller handles the grouped error. TaskGroup and asyncio.timeout require Python 3.11 or later.

> [!question]- Interviewer follow-ups
>
> **Why not default gather?** Gather can run the lookups concurrently, but when a child raises an ordinary exception it normally propagates that error without cancelling the other awaitables. Choose a policy for their lifetime.
>
> **What if the third result is optional?** Catch only its expected availability failures inside that child and return an explicit unavailable outcome. Preserve cancellation and unexpected defects.
>
> **Where do you catch TimeoutError?** Outside the timeout context. The context translates its own cancellation on exit. Give clients deadlines too and keep cleanup bounded.

> [!hint]- Quick revision
>
> Start independent tasks before waiting. Define sibling failure policy, one time budget and ownership of cleanup.
>
> **Search terms** · asyncio.TaskGroup, gather, timeout, cancellation, ExceptionGroup
>
> [Python 3.13 reference](https://docs.python.org/3.13/library/asyncio-task.html)
>
> [Related question PY-032](<06 - Python Concurrency and async work.md#py-032>) · [Return to ranked index](<00 - Python Interview Index.md>)

## PY-030

Two worker threads both pass an “ID not seen” check and send the same notification. Why can this happen in CPython, and how would you prevent it without holding a lock during network I/O?

*Rank 16 · Concurrency and async work · Debug · Hard*

> [!success]- Interview answer
>
> Both threads can observe an absent ID before either records it. The GIL cannot make that multi-step business operation atomic, and network calls can release it. I’d reserve the ID under a short lock, perform the slow send outside the lock and finalize the state under the same lock. I’d distinguish a confirmed failure from an unknown outcome. An in-memory reservation only coordinates workers sharing that process.

> [!example]- Reasoning and worked example
>
> **Force the overlap.** A fake send waits while the main thread tries the same ID. The duplicate can inspect the reservation while the first worker is blocked.
>
> ~~~python
> from concurrent.futures import ThreadPoolExecutor
> from threading import Event, Lock
>
> lock, entered, release = Lock(), Event(), Event()
> state = {}
>
> def deliver(key):
>     with lock:
>         if key in state:
>             return state[key]
>         state[key] = "sending"
>     try:
>         entered.set()
>         if not release.wait(3):
>             raise TimeoutError()
>     except Exception:
>         with lock:
>             state[key] = "unknown"
>         raise
>     with lock:
>         state[key] = "sent"
>     return "completed"
>
> with ThreadPoolExecutor(max_workers=1) as pool:
>     first = pool.submit(deliver, "A")
>     try:
>         if not entered.wait(2):
>             raise TimeoutError("worker did not reserve A")
>         print(deliver("A"))
>     finally:
>         release.set()
>     print(first.result())
>     print(deliver("A"))
> ~~~
>
> **Expected:** `sending`, `completed`, `sent`. The second caller sees work in progress and never reaches the send. The third observes confirmed success. The dictionary needs an expiry or persistence policy before real use.

> [!question]- Interviewer follow-ups
>
> **Why not delete the reservation on every exception?** A timeout may occur after the provider has accepted the notification. Reconcile that unknown state or retry with the same provider idempotency key. Release for retry only on a definitive failure.
>
> **What if the process dies after sending?** A local dictionary cannot recover the outcome. Use a durable uniqueness constraint, an outbox or job table and provider-side deduplication. A local lock cannot guarantee exactly one external effect.
>
> **Would a lock around the network call be simpler?** It serializes unrelated IDs behind slow I/O. Reserve under the lock and coordinate completion separately for callers that must wait.

> [!hint]- Quick revision
>
> Protect the transition from absent to reserved. Define in-flight, confirmed and unknown outcomes separately.
>
> **Search terms** · GIL, check then act, threading.Lock, in-flight reservation, idempotency
>
> [Python 3.13 reference](https://docs.python.org/3.13/library/threading.html)
>
> [Related question PY-029](<06 - Python Concurrency and async work.md#py-029>) · [Return to ranked index](<00 - Python Interview Index.md>)

## PY-035

You must fetch 100,000 URLs while allowing at most 20 requests in flight. Why might creating 100,000 tasks with a semaphore still exhaust memory? Design a bounded alternative.

*Rank 27 · Concurrency and async work · Design · Hard*

> [!success]- Interview answer
>
> A semaphore bounds callers inside a section. It doesn’t stop me allocating 100,000 tasks, each with state and references. I’d stream inputs into a bounded asyncio queue, run twenty long-lived workers and write results incrementally to a bounded sink. A full queue makes the producer wait. I’d give each call a deadline and use structured concurrency so a fatal failure cancels the other workers and the producer.

> [!example]- Reasoning and worked example
>
> **Scale down the worker count for a reproducible fixture.** One pending item and two workers are enough to exercise the handoff. An integer input simulates a streamed URL. The test retains only a total.
>
> ~~~python
> import asyncio
>
> async def batch(source, workers=2):
>     if workers < 1:
>         raise ValueError("workers")
>     q = asyncio.Queue(maxsize=1)
>     stop = object()
>     total = 0
>     async def worker():
>         nonlocal total
>         while True:
>             item = await q.get()
>             if item is stop:
>                 return
>             async with asyncio.timeout(1):
>                 await asyncio.sleep(0)
>                 total += item
>     async with asyncio.TaskGroup() as group:
>         for _ in range(workers):
>             group.create_task(worker())
>         for item in source:
>             await q.put(item)
>         for _ in range(workers):
>             await q.put(stop)
>     return total
>
> print(asyncio.run(batch(range(6))))
> print(asyncio.run(batch([])))
> ~~~
>
> **Expected:** `15` then `0`. FIFO end markers follow accepted items. The group waits for workers to finish. The example does not use queue.join, so it does not depend on task_done accounting. In production use twenty workers and tune the backlog. Memory for scheduled work is proportional to workers plus queue capacity if inputs are lazy, payload size is bounded and results are streamed.

> [!question]- Interviewer follow-ups
>
> **What if the producer itself blocks on file reads?** A synchronous blocking iterator can still freeze the event loop. Use an asynchronous source or isolate blocking reads in bounded batches.
>
> **How do you handle one bad URL?** Decide whether it is an expected item failure. Record and continue for those errors. Let infrastructure failures escape the worker so TaskGroup cancels blocked producers.
>
> **Does this cap requests per second?** It caps simultaneous workers. A fast service can still receive bursts above its rate allowance. Add a rate limiter for time-based quotas.

> [!hint]- Quick revision
>
> Limit task count, waiting items and retained results separately. Define worker failure and shutdown behavior before scaling.
>
> **Search terms** · bounded queue, asyncio workers, semaphore, backpressure, TaskGroup
>
> [Python 3.13 reference](https://docs.python.org/3.13/library/asyncio-queue.html)
>
> [Related question PY-033](<06 - Python Concurrency and async work.md#py-033>) · [Return to ranked index](<00 - Python Interview Index.md>)

## PY-034

An asyncio task catches cancellation and keeps polling. Why can this break a timeout or a task group, and how should cleanup work if the task owns a resource?

*Rank 32 · Concurrency and async work · Debug · Hard*

> [!success]- Interview answer
>
> Asyncio cancellation requests that CancelledError be raised at a suspension point. A poller that catches it and continues can prevent its parent from finishing a timeout or task-group shutdown. I’d put resource release in finally and normally let cancellation propagate. If I need to record an interruption I’d catch CancelledError explicitly and re-raise it. Cleanup also needs a bounded strategy if it performs more I/O.

> [!example]- Reasoning and worked example
>
> **Prove the task started before cancelling it.** The event lets the parent distinguish cleanup of an acquired resource from cancellation before entry.
>
> ~~~python
> import asyncio
>
> async def main():
>     started = asyncio.Event()
>     log = []
>     async def poll():
>         log.append("open")
>         try:
>             started.set()
>             await asyncio.Event().wait()
>         finally:
>             log.append("close")
>
>     task = asyncio.create_task(poll())
>     await started.wait()
>     task.cancel()
>     try:
>         await task
>     except asyncio.CancelledError:
>         print("cancelled")
>     print(log, task.cancelled())
>
> asyncio.run(main())
> ~~~
>
> **Expected:** `cancelled` then `['open', 'close'] True`. The request to cancel is separate from awaiting termination. The final line confirms that cleanup ran and the coroutine did not convert cancellation into success.

> [!question]- Interviewer follow-ups
>
> **Will except Exception accidentally catch this?** Asyncio.CancelledError derives from BaseException in modern Python. A bare except or an explicit cancellation handler can still swallow it.
>
> **Why can wait_for take longer than its timeout?** It can wait for cancellation to complete. A blocked event loop or unbounded cleanup can extend elapsed time. Give external operations their own limits.
>
> **What if cleanup itself awaits?** Another cancellation can interrupt it. Prefer an async context manager with defined cleanup behavior and give critical cleanup its own bounded, observed task if needed. Shielding alone does not make the caller wait for completion.

> [!hint]- Quick revision
>
> Request cancellation, let it propagate, then await termination. Verify release even when work does not complete.
>
> **Search terms** · asyncio cancellation, CancelledError, timeout, TaskGroup, finally
>
> [Python 3.13 reference](https://docs.python.org/3.13/library/asyncio-task.html)
>
> [Related question PY-033](<06 - Python Concurrency and async work.md#py-033>) · [Return to ranked index](<00 - Python Interview Index.md>)

## PY-031

A process pool is slower than a single loop for small CPU jobs. What costs would you measure and how would you batch work safely across platforms?

*Rank 36 · Concurrency and async work · Choose · Hard*

> [!success]- Interview answer
>
> A process pool buys parallel execution at the cost of starting interpreters, importing modules, serializing inputs and results and scheduling work. For small jobs those costs can dominate. I’d compare a serial baseline with a cold pool and a reused pool. Then I’d vary batch size and worker count under the actual CPU quota. I’d use an importable top-level worker and guard the entry point so a spawned child can safely import the module.

> [!example]- Reasoning and worked example
>
> **Test the boundary before timing it.** Force spawn so the fixture exercises an import-based start method even on a system with another default. Run this as a script.
>
> ~~~python
> from concurrent.futures import ProcessPoolExecutor
> from multiprocessing import get_context
>
> def score(n):
>     return n * n
>
> def main():
>     items = range(8)
>     expected = list(map(score, items))
>     with ProcessPoolExecutor(max_workers=2, mp_context=get_context("spawn")) as pool:
>         actual = list(pool.map(score, items, chunksize=3))
>     print(actual == expected, sum(actual))
>
> if __name__ == "__main__":
>     main()
> ~~~
>
> **Expected:** `True 140`. Eight inputs are submitted in groups of three, three and two. The example verifies ordering and the final partial chunk. These toy operations are deliberately too small to justify assuming a speedup.
>
> **Measurement plan.** If dispatch consumes 1 ms per batch and useful work takes 0.1 ms per item, a one-item batch spends about 91% of its service time on dispatch. For 100 items the same fixed overhead accounts for about 9%. These illustrative ratios ignore queue delay, per-byte transfer and imbalance. Measure all three before choosing a production batch size.

> [!question]- Interviewer follow-ups
>
> **Why not use one huge chunk?** One worker could receive most of the work. Results become available later and the largest chunk can dominate completion time.
>
> **Can workers use a lambda that closes over a connection?** Such a callable may fail to pickle and the connection is a process-local resource. Pass simple data and initialize any required resource in each worker.
>
> **Can map consume an unbounded source safely here?** On the selected Python 3.13 baseline executor.map can collect its input eagerly. Keep a bounded number of submitted batches and drain results as they complete.

> [!hint]- Quick revision
>
> Measure cold start, steady work and transfer costs separately. Verify identical results under an explicit start method.
>
> **Search terms** · ProcessPoolExecutor, spawn, pickling, chunksize, batching
>
> [Python 3.13 reference](https://docs.python.org/3.13/library/concurrent.futures.html)
>
> [Related question PY-029](<06 - Python Concurrency and async work.md#py-029>) · [Return to ranked index](<00 - Python Interview Index.md>)
