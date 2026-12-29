# Python · Iteration and resource ownership

[Python interview index](<00 - Python Interview Index.md>)

[Rank 4 · PY-018](#py-018) · [Rank 9 · PY-021](#py-021) · [Rank 15 · PY-019](#py-019) · [Rank 23 · PY-022](#py-022) · [Rank 29 · PY-020](#py-020) · [Rank 39 · PY-023](#py-023)

## PY-018

A generator yields three order IDs. You call `next` once and then convert it to a list twice. What does each step return, and why does a list behave differently?

*Rank 4 · Iteration and resource ownership · Trace · Medium*

> [!success]- Interview answer
>
> Suppose the IDs are 10, 20 and 30. Next returns 10. The first list conversion consumes 20 and 30. The second returns an empty list. A generator is an iterator with a suspended execution state. Asking it for an iterator returns itself. A list is a reusable iterable, so each new iteration normally gets an independent iterator starting at the beginning. I’d decide whether the caller needs a one-pass stream or a way to replay the source.

> [!example]- Reasoning and worked example
>
> **Track the cursor after each operation.** Calling the generator function creates a generator. Its body starts on demand and pauses at each yield.
>
> ~~~python
> def orders():
>     for ident in (10, 20, 30):
>         yield ident
>
> stream = orders()
> print(iter(stream) is stream)
> print(next(stream))
> print(list(stream))
> print(list(stream))
> print(next(stream, "end"))
> saved = list(orders())
> print(next(iter(saved)), next(iter(saved)))
> ~~~
>
> **Expected:** `True`, `10`, `[20, 30]`, `[]`, `end`, `10 10`. A plain next after exhaustion would raise StopIteration. The optional default turns exhaustion into an explicit result. The final line constructs two separate iterators.

> [!question]- Interviewer follow-ups
>
> **Can I rewind a generator?** Its state advances in one direction. Recreate it from a repeatable source or materialize the values if memory permits. Re-running a database query may return different data.
>
> **Will itertools.tee keep memory constant?** If one consumer races ahead, tee has to buffer values until the slower one catches up. The gap can grow with the input.
>
> **Does breaking a loop close a generator immediately?** A still-referenced generator can remain suspended. Give files an explicit context manager or arrange deterministic closure when a consumer stops early.

> [!hint]- Quick revision
>
> An iterable can supply an iterator. A generator already is one. Track consumption and who closes the source.
>
> **Search terms** · iterable, iterator, next, generator, yield, StopIteration
>
> [Python 3.13 reference](https://docs.python.org/3.13/library/stdtypes.html)
>
> [Related question PY-001](<01 - Python Names and object semantics.md#py-001>) · [Return to ranked index](<00 - Python Interview Index.md>)

## PY-021

Write a context manager that opens a file, yields it and closes it on both success and failure. How does `with` decide whether a body exception escapes?

*Rank 9 · Iteration and resource ownership · Code · Medium*

> [!success]- Interview answer
>
> The `with` statement calls the context manager’s `__enter__()` method. An `as` clause binds its result if present. If entry succeeds, `__exit__()` is responsible for cleanup, including when the body raises. A truthy return from `__exit__()` suppresses a body exception. With contextlib.contextmanager I put acquisition before yield and close in finally. An exception from the body is raised back at yield. Unless suppression is a deliberate part of the API I let it propagate.

> [!example]- Reasoning and worked example
>
> **Observe success and failure separately.** A temporary directory keeps the test independent of existing files.
>
> ~~~python
> from contextlib import contextmanager
> from pathlib import Path
> from tempfile import TemporaryDirectory
>
> @contextmanager
> def opened(path):
>     stream = path.open(encoding="utf-8")
>     try:
>         yield stream
>     finally:
>         stream.close()
>
> with TemporaryDirectory() as directory:
>     path = Path(directory) / "data.txt"
>     path.write_text("ok", encoding="utf-8")
>     with opened(path) as first:
>         print(first.read())
>     print(first.closed)
>     try:
>         with opened(path) as second:
>             raise ValueError("bad row")
>     except ValueError as exc:
>         print(exc, second.closed)
> ~~~
>
> **Expected:** `ok`, `True`, `bad row True`. The outer handler receives the original failure after cleanup. For a real file alone, use its built-in context manager. A custom manager earns its place when it combines additional behavior such as staging and cleanup.

> [!question]- Interviewer follow-ups
>
> **What if opening fails?** Exit is not called for a manager whose entry never completed. Release any partially acquired resources inside entry or register each successful step in an ExitStack.
>
> **What if I catch the error just to log it?** Re-raise it. In a generator-based manager, catching the injected exception and finishing normally tells the context manager it was handled.
>
> **What if close raises too?** The new cleanup error can become the propagating failure with the body failure as context. Define which errors callers need and test both paths.

> [!hint]- Quick revision
>
> Acquire, yield once, release in finally. Specify suppression deliberately and test entry failure separately.
>
> **Search terms** · context manager, with, contextlib, exception suppression, finally
>
> [Python 3.13 reference](https://docs.python.org/3.13/library/contextlib.html)
>
> [Related question PY-018](<04 - Python Iteration and resource ownership.md#py-018>) · [Return to ranked index](<00 - Python Interview Index.md>)

## PY-019

A 20 GB log must be scanned for the first ten valid records on a machine with little free memory. How would you stream it, skip malformed lines and guarantee the file closes on early exit?

*Rank 15 · Iteration and resource ownership · Design · Medium*

> [!success]- Interview answer
>
> I’d open the file in a with block, parse one record at a time and consume at most ten valid results with islice inside that block. I’d count or sample bad rows without logging sensitive payloads. A simple line iterator still allows one enormous line to exhaust memory. If record size is untrusted, I’d enforce a byte limit and drain the rest of each oversized record in bounded pieces.

> [!example]- Reasoning and worked example
>
> **Define the record format first.** Each physical line contains one nonnegative ASCII integer. The byte cap includes the newline. For a multiline format such as quoted CSV, use a record-aware parser instead.
>
> ~~~python
> from io import BytesIO
> from itertools import islice
>
> def records(source, limit):
>     if limit < 1:
>         raise ValueError("limit must be positive")
>     while chunk := source.readline(limit + 1):
>         if len(chunk) > limit:
>             while chunk and not chunk.endswith(b"\n"):
>                 chunk = source.readline(limit + 1)
>             continue
>         raw = chunk.strip()
>         if raw.isdigit():
>             yield int(raw)
>
> with BytesIO(b"bad\n123456789\n4\n5\n6\n") as stream:
>     print(list(islice(records(stream, 5), 2)))
>     print(stream.readline().strip())
> print(stream.closed)
> ~~~
>
> **Expected:** `[4, 5]`, `b'6'`, `True`. The tail of the oversized line cannot become a separate valid record. The explicit read proves the third valid line was still available. For production use a binary file opened inside with, a small validated cap such as 64 bytes for these IDs and a result limit of ten. Memory depends on the chunk and retained results. Time depends on bytes scanned, potentially the whole file.

> [!question]- Interviewer follow-ups
>
> **What if fewer than ten valid records exist?** Islice returns whatever was available. Decide whether the caller accepts a partial result or needs a separate shortfall signal.
>
> **Can you return the generator from inside with?** It would reference a closed stream when consumed later. Consume within the owner’s scope or expose a context manager that gives callers control of the lifetime.
>
> **How would you test this at scale?** Generate malformed and oversized lines incrementally, track peak memory and assert early exit and closure on parsing failure. Avoid constructing the entire fixture in memory.

> [!hint]- Quick revision
>
> Bound both retained results and individual reads. Stop early inside the file’s ownership scope.
>
> **Search terms** · streaming, bounded lines, islice, file lifetime, malformed records
>
> [Python 3.13 reference](https://docs.python.org/3.13/library/itertools.html)
>
> [Related question PY-021](<04 - Python Iteration and resource ownership.md#py-021>) · [Return to ranked index](<00 - Python Interview Index.md>)

## PY-022

A parser catches `ValueError` and raises a service exception. How would you preserve the cause, avoid exposing raw input and prevent a `finally` block from hiding the original failure?

*Rank 23 · Iteration and resource ownership · Debug · Medium*

> [!success]- Interview answer
>
> I’d catch the specific parsing error and raise a service-level exception from the original. That keeps an explicit cause and its traceback while giving the caller a stable message such as the row number. I’d keep the raw value out of the public response and restrict internal exception logs. Finally should perform cleanup without returning, because a return there can discard a pending exception.

> [!example]- Reasoning and worked example
>
> **Separate the external error from internal diagnostics.** The parser accepts only integer text. Use a harmless synthetic value for the failing fixture.
>
> ~~~python
> class ImportProblem(Exception):
>     pass
>
> def parse(text, row):
>     try:
>         return int(text)
>     except ValueError as exc:
>         raise ImportProblem(f"bad quantity on row {row}") from exc
>
> def broken():
>     try:
>         parse("demo", 4)
>     finally:
>         return 0
>
> try:
>     parse("demo", 4)
> except ImportProblem as problem:
>     print(problem)
>     print(type(problem.__cause__).__name__)
> print(broken())
> ~~~
>
> **Expected:** `bad quantity on row 4`, `ValueError`, `0` on CPython 3.13. The deliberately broken function silently changes an invalid quantity into a valid zero. Remove the return from finally and handle failure at the boundary. Newer interpreters can warn about control flow leaving finally.

> [!question]- Interviewer follow-ups
>
> **When would you use bare raise?** Inside the handler when the original exception type already communicates the right failure. It re-raises the active exception without introducing a replacement.
>
> **Does from None delete the original?** It suppresses automatic display of the implicit context. The context can remain accessible, so this is no substitute for a deliberate redaction policy.
>
> **Why avoid catching BaseException here?** It would catch termination and cancellation signals unrelated to invalid input. Limit the handler to the expected conversion failure.

> [!hint]- Quick revision
>
> Translate only at a meaningful boundary. Preserve the cause and keep cleanup from changing the outcome.
>
> **Search terms** · raise from, `__cause__`, `__context__`, finally, traceback
>
> [Python 3.13 reference](https://docs.python.org/3.13/library/exceptions.html)
>
> [Related question PY-021](<04 - Python Iteration and resource ownership.md#py-021>) · [Return to ranked index](<00 - Python Interview Index.md>)

## PY-020

Compare a list comprehension and a generator expression for computing the sum of squares of valid inputs. When does a bad value raise, and which results can you reuse?

*Rank 29 · Iteration and resource ownership · Compare · Medium*

> [!success]- Interview answer
>
> A list comprehension builds all its results immediately. A generator expression creates an iterator and computes values on demand. For one pass into sum I’d use the generator to avoid storing all the squares. If I need to inspect them repeatedly, a list can be worth the space. A failure in the element expression occurs during list construction or when the generator actually reaches that item. The leftmost iterable is evaluated up front in both forms.

> [!example]- Reasoning and worked example
>
> **Choose a validity rule.** Accept nonnegative integer strings recognized by isdecimal. Then contrast a pipeline that forgets that guard.
>
> ~~~python
> values = ["2", "x", "3"]
> saved = [int(x)**2 for x in values if x.isdecimal()]
> lazy = (int(x)**2 for x in values if x.isdecimal())
> print(sum(saved), sum(saved))
> print(sum(lazy), sum(lazy))
>
> try:
>     bad = [int(x)**2 for x in values]
> except ValueError:
>     print("construction")
> late = (int(x)**2 for x in values)
> print(next(late))
> try:
>     next(late)
> except ValueError:
>     print("consumption")
> ~~~
>
> **Expected:** `13 13`, `13 0`, `construction`, `4`, `consumption`. Sum of an exhausted iterator defaults to zero. Both successful traversals take linear time for fixed-size inputs. The generator adds bounded iteration state, while the list retains every result. The input list itself still consumes memory.

> [!question]- Interviewer follow-ups
>
> **Could generator creation fail immediately?** Yes. The leftmost iterable expression is evaluated and its iterator obtained immediately. Supplying None there can fail before any next call.
>
> **Is a generator always faster?** No. The overhead of resuming it can matter. Measure the actual consumer and input sizes.
>
> **Can I stop after finding one large square?** Any can short-circuit a generator. A prebuilt list has already paid for every transformation even if the first item qualifies.

> [!hint]- Quick revision
>
> Distinguish constructing the source, transforming an item and consuming a result. Check whether a second pass is required.
>
> **Search terms** · generator expression, comprehension, lazy evaluation, error timing
>
> [Python 3.13 reference](https://docs.python.org/3.13/reference/expressions.html)
>
> [Related question PY-018](<04 - Python Iteration and resource ownership.md#py-018>) · [Return to ranked index](<00 - Python Interview Index.md>)

## PY-023

Build a reusable iterable that returns batches of at most three items, including a final partial batch. How would you support repeat iteration over a list and document behavior for a one-shot input?

*Rank 39 · Iteration and resource ownership · Code · Medium*

> [!success]- Interview answer
>
> I’d implement `__iter__` as a generator method. Each iteration obtains an iterator from the stored source, takes up to three items with islice and yields a tuple if it contains anything. A list gives a fresh iterator on each pass. If the caller supplies an iterator, its remaining state is shared and the wrapper cannot guarantee replay. For true repeatability I’d require a repeatable source or a factory.

> [!example]- Reasoning and worked example
>
> **Test a partial batch and a second traversal.** Keep iteration state local to the generator, so independent traversals over a list have independent cursors.
>
> ~~~python
> from itertools import islice
>
> class Batches:
>     def __init__(self, source):
>         self.source = source
>     def __iter__(self):
>         it = iter(self.source)
>         while batch := tuple(islice(it, 3)):
>             yield batch
>
> repeatable = Batches([1, 2, 3, 4])
> print(list(repeatable))
> print(list(repeatable))
> single = Batches(iter([5, 6]))
> print(list(single), list(single))
> print(list(Batches([])))
> ~~~
>
> **Expected:** `[(1, 2, 3), (4,)]`, `[(1, 2, 3), (4,)]`, `[(5, 6)] []`, `[]`. The generator supplies `__next__` and signals exhaustion when it finishes. The wrapper holds one batch at a time, though the test materializes the outputs. A full pass is linear.

> [!question]- Interviewer follow-ups
>
> **What about an exact multiple of three?** The next islice gives an empty tuple, which ends the loop without an extra batch.
>
> **Could I use the standard library directly?** Python 3.12 and later offer itertools.batched. Use a fresh call inside `__iter__` when the source is repeatable. The final partial batch is accepted by default.
>
> **What if a caller stops and starts again on a one-shot source?** It continues from the shared source position. Document that behavior or reject one-shot inputs when replay is essential.

> [!hint]- Quick revision
>
> An iterable supplies an iterator. Keep per-pass state inside `__iter__` and document whether the underlying source can restart.
>
> **Search terms** · `__iter__`, `__next__`, iterator protocol, islice, batching
>
> [Python 3.13 reference](https://docs.python.org/3.13/library/itertools.html)
>
> [Related question PY-018](<04 - Python Iteration and resource ownership.md#py-018>) · [Return to ranked index](<00 - Python Interview Index.md>)
