# Python interview index

[Master question index](<../../00.01 - Master Question Index.md>) · [All interview routes](<../../00.00 - Start Here.md>)

Use CPython 3.13 with the GIL enabled unless a question specifies another environment. Try the question before opening the answer. Ranks reflect study priority.

## Ranks 1 to 10

**1.** [PY-013](<03 - Python Functions and decorators.md#py-013>) · What does a decorator actually do? Implement `@timed` for a synchronous function that can return a value or raise, without losing its metadata.

**2.** [PY-001](<01 - Python Names and object semantics.md#py-001>) · A function is defined as `def collect(x, seen=[]): seen.append(x); return seen`. What do `a = collect(1)` and `b = collect(2)` leave in `a` and `b`? Fix the contract without discarding a caller-supplied empty list.

**3.** [PY-029](<06 - Python Concurrency and async work.md#py-029>) · An API fetches remote files and then runs a CPU-heavy scoring loop written in pure Python. How would you split the work among threads, processes and asyncio? Where does the GIL matter?

**4.** [PY-018](<04 - Python Iteration and resource ownership.md#py-018>) · A generator yields three order IDs. You call `next` once and then convert it to a list twice. What does each step return, and why does a list behave differently?

**5.** [PY-032](<06 - Python Concurrency and async work.md#py-032>) · Two independent requests run on the same asyncio event loop. One calls `time.sleep(2)` inside `async def`. Why does the other request stall, and how would you fix a blocking third-party client?

**6.** [PY-003](<01 - Python Names and object semantics.md#py-003>) · You copy a list of customer dictionaries with `rows.copy()`. Changing a nested address in the copy changes the original. Draw the references and choose a safe copy strategy.

**7.** [PY-012](<03 - Python Functions and decorators.md#py-012>) · You build `callbacks = [lambda: i for i in range(3)]` and invoke each after the comprehension finishes. What comes back? Show two ways to capture a separate value per callback.

**8.** [PY-006](<02 - Python Collections and transformations.md#py-006>) · How does a Python dictionary find a key? Can `(1, 2)`, `(1, [])` and an instance whose hash depends on a mutable field serve as reliable keys?

**9.** [PY-021](<04 - Python Iteration and resource ownership.md#py-021>) · Write a context manager that opens a file, yields it and closes it on both success and failure. How does `with` decide whether a body exception escapes?

**10.** [PY-033](<06 - Python Concurrency and async work.md#py-033>) · Three independent async lookups are awaited one after another. Make them concurrent under one deadline. If one required lookup fails, what should happen to its siblings?

## Ranks 11 to 25

**11.** [PY-002](<01 - Python Names and object semantics.md#py-002>) · When do `is` and `==` give different answers? Explain why a check against `None` should behave differently from a check against a customer ID.

**12.** [PY-007](<02 - Python Collections and transformations.md#py-007>) · Remove duplicate event IDs while preserving the first occurrence. The input is an iterator of strings. How would your design change if it never ended?

**13.** [PY-014](<03 - Python Functions and decorators.md#py-014>) · Turn `@timed` into `@timed("checkout")`. If it is stacked with a retry decorator, which order measures one attempt and which measures the entire operation?

**14.** [PY-024](<05 - Python Classes and protocols.md#py-024>) · Design a `User.from_row` alternate constructor that still returns the correct subtype. Where would you use an instance method, class method or static method?

**15.** [PY-019](<04 - Python Iteration and resource ownership.md#py-019>) · A 20 GB log must be scanned for the first ten valid records on a machine with little free memory. How would you stream it, skip malformed lines and guarantee the file closes on early exit?

**16.** [PY-030](<06 - Python Concurrency and async work.md#py-030>) · Two worker threads both pass an “ID not seen” check and send the same notification. Why can this happen in CPython, and how would you prevent it without holding a lock during network I/O?

**17.** [PY-004](<01 - Python Names and object semantics.md#py-004>) · A function mutates a list with `append`, then assigns a new list to its parameter. What does the caller see? How can `+=` change the answer for a list versus a tuple?

**18.** [PY-025](<05 - Python Classes and protocols.md#py-025>) · In a diamond hierarchy `D(B, C)` where B and C both extend A, each method logs its class and calls `super()` until A stops. What is the order for `D().run()`?

**19.** [PY-008](<02 - Python Collections and transformations.md#py-008>) · Choose Python containers for a FIFO work queue, fast membership checks, an immutable coordinate and a frequency table. What are the performance traps in each choice?

**20.** [PY-011](<03 - Python Functions and decorators.md#py-011>) · Design `publish` so its event is positional-only, its timeout is keyword-only and it accepts additional headers. Explain how Python binds `*args` and `**kwargs` when forwarding calls.

**21.** [PY-037](<07 - Python Runtime and diagnostics.md#py-037>) · A long-running Python worker uses more memory after each batch, even after `gc.collect()`. How would you separate retained objects, unreachable cycles and memory held outside Python?

**22.** [PY-015](<03 - Python Functions and decorators.md#py-015>) · A synchronous timing wrapper reports almost zero time for a coroutine that waits two seconds. What was measured? Write an async-aware decorator and test it without sleeping for two seconds.

**23.** [PY-022](<04 - Python Iteration and resource ownership.md#py-022>) · A parser catches `ValueError` and raises a service exception. How would you preserve the cause, avoid exposing raw input and prevent a `finally` block from hiding the original failure?

**24.** [PY-043](<08 - Python Typing, packaging and tests.md#py-043>) · A client should retry one transient failure, then succeed or stop at its retry limit. How would you test both paths with pytest without calling a real endpoint or sleeping?

**25.** [PY-009](<02 - Python Collections and transformations.md#py-009>) · Group employees by department and order each group by descending score, with missing scores last and equal scores retaining input order. How would you implement and test it?

## Ranks 26 to 50

**26.** [PY-026](<05 - Python Classes and protocols.md#py-026>) · Two instances unexpectedly share a list declared on their class. Why? Show a fix using a normal class and another using a dataclass.

**27.** [PY-035](<06 - Python Concurrency and async work.md#py-035>) · You must fetch 100,000 URLs while allowing at most 20 requests in flight. Why might creating 100,000 tasks with a semaphore still exhaust memory? Design a bounded alternative.

**28.** [PY-016](<03 - Python Functions and decorators.md#py-016>) · A nested function increments a counter defined by its enclosing function and raises `UnboundLocalError`. Why does reading it work until you add an assignment?

**29.** [PY-020](<04 - Python Iteration and resource ownership.md#py-020>) · Compare a list comprehension and a generator expression for computing the sum of squares of valid inputs. When does a bad value raise, and which results can you reuse?

**30.** [PY-039](<08 - Python Typing, packaging and tests.md#py-039>) · A type-annotated handler receives `{"quantity": "3"}` where an integer is expected. Why did the annotation allow it, and how would you distinguish a missing field, null and an invalid type?

**31.** [PY-027](<05 - Python Classes and protocols.md#py-027>) · An order should compare by tenant and order ID, while the display label can change. Would you use a frozen dataclass as a dictionary key? Show a design that keeps lookups safe.

**32.** [PY-034](<06 - Python Concurrency and async work.md#py-034>) · An asyncio task catches cancellation and keeps polling. Why can this break a timeout or a task group, and how should cleanup work if the task owns a resource?

**33.** [PY-036](<07 - Python Runtime and diagnostics.md#py-036>) · What does CPython do between reading a `.py` file and executing a function? Would removing `__pycache__` speed up a hot loop?

**34.** [PY-005](<01 - Python Names and object semantics.md#py-005>) · Why does `grid = [[0] * 3] * 2` update both rows after `grid[0][1] = 9`? Fix it and explain how this differs from repeating an immutable scalar.

**35.** [PY-042](<08 - Python Typing, packaging and tests.md#py-042>) · Importing a module starts a worker twice in development and a circular import sometimes fails. What runs during import, and how would you restructure the entry point?

**36.** [PY-031](<06 - Python Concurrency and async work.md#py-031>) · A process pool is slower than a single loop for small CPU jobs. What costs would you measure and how would you batch work safely across platforms?

**37.** [PY-017](<03 - Python Functions and decorators.md#py-017>) · A function repeatedly calculates the same price. When is `lru_cache` appropriate, and how can stale data, mutable return values or concurrent misses break the design?

**38.** [PY-010](<02 - Python Collections and transformations.md#py-010>) · Merge two ordered lists of customer updates by ID. The latest payload must win while the ID keeps its first position. What changes if duplicate IDs must be rejected instead?

**39.** [PY-023](<04 - Python Iteration and resource ownership.md#py-023>) · Build a reusable iterable that returns batches of at most three items, including a final partial batch. How would you support repeat iteration over a list and document behavior for a one-shot input?

**40.** [PY-028](<05 - Python Classes and protocols.md#py-028>) · A public `balance` attribute now requires validation on every write. Can you introduce a property without changing callers? What happens if the setter assigns to `self.balance`?

**41.** [PY-040](<08 - Python Typing, packaging and tests.md#py-040>) · A report service must accept either a database reader or a fake. Use a `Protocol` and a generic return type to keep the reader replaceable without forcing inheritance.

**42.** [PY-044](<08 - Python Typing, packaging and tests.md#py-044>) · A test passes alone and fails in a suite after another test changes an environment variable and a shared cache. How would you isolate it and choose fixture scope?

**43.** [PY-049](<09 - Python NumPy and pandas.md#py-049>) · A pandas merge with a customer table doubled the order total. How would you prove which keys multiplied rows, enforce the intended relationship and handle missing keys?

**44.** [PY-038](<07 - Python Runtime and diagnostics.md#py-038>) · A Python endpoint is slow but has low CPU utilization. How would you decide whether to optimize Python code, remove repeated database calls or change the concurrency model?

**45.** [PY-045](<09 - Python NumPy and pandas.md#py-045>) · For a million numeric values, when would you prefer a NumPy array to a Python list? Explain what `x * 2` does for each and how dtype affects correctness and memory.

**46.** [PY-041](<08 - Python Typing, packaging and tests.md#py-041>) · The same project imports different dependency versions on two laptops. How would you identify the active interpreter, rebuild an isolated environment and make the next install reproducible?

**47.** [PY-046](<09 - Python NumPy and pandas.md#py-046>) · A NumPy batch has shape `(3, 2)`. Subtract one offset per column and then one per row. Which shapes broadcast correctly, and how could a square input hide a bug?

**48.** [PY-047](<09 - Python NumPy and pandas.md#py-047>) · Updating a NumPy slice changes the source array, but updating a selection made with a list of indices does not. Why, and how would you verify memory sharing?

**49.** [PY-048](<09 - Python NumPy and pandas.md#py-048>) · A pandas table has duplicate event IDs, missing amounts and a nonconsecutive index. Keep the latest row for each ID and total amounts by department. How would you make the null and tie policies explicit?

**50.** [PY-050](<09 - Python NumPy and pandas.md#py-050>) · A CSV exceeds available memory. Compute total and mean per account using pandas chunks. Why can averaging the chunk means be wrong, and when would you push the work into SQL?

## By topic

**Functions and decorators** · [PY-013](<03 - Python Functions and decorators.md#py-013>) · [PY-012](<03 - Python Functions and decorators.md#py-012>) · [PY-014](<03 - Python Functions and decorators.md#py-014>) · [PY-011](<03 - Python Functions and decorators.md#py-011>) · [PY-015](<03 - Python Functions and decorators.md#py-015>) · [PY-016](<03 - Python Functions and decorators.md#py-016>) · [PY-017](<03 - Python Functions and decorators.md#py-017>)

**Names and object semantics** · [PY-001](<01 - Python Names and object semantics.md#py-001>) · [PY-003](<01 - Python Names and object semantics.md#py-003>) · [PY-002](<01 - Python Names and object semantics.md#py-002>) · [PY-004](<01 - Python Names and object semantics.md#py-004>) · [PY-005](<01 - Python Names and object semantics.md#py-005>)

**Concurrency and async work** · [PY-029](<06 - Python Concurrency and async work.md#py-029>) · [PY-032](<06 - Python Concurrency and async work.md#py-032>) · [PY-033](<06 - Python Concurrency and async work.md#py-033>) · [PY-030](<06 - Python Concurrency and async work.md#py-030>) · [PY-035](<06 - Python Concurrency and async work.md#py-035>) · [PY-034](<06 - Python Concurrency and async work.md#py-034>) · [PY-031](<06 - Python Concurrency and async work.md#py-031>)

**Iteration and resource ownership** · [PY-018](<04 - Python Iteration and resource ownership.md#py-018>) · [PY-021](<04 - Python Iteration and resource ownership.md#py-021>) · [PY-019](<04 - Python Iteration and resource ownership.md#py-019>) · [PY-022](<04 - Python Iteration and resource ownership.md#py-022>) · [PY-020](<04 - Python Iteration and resource ownership.md#py-020>) · [PY-023](<04 - Python Iteration and resource ownership.md#py-023>)

**Collections and transformations** · [PY-006](<02 - Python Collections and transformations.md#py-006>) · [PY-007](<02 - Python Collections and transformations.md#py-007>) · [PY-008](<02 - Python Collections and transformations.md#py-008>) · [PY-009](<02 - Python Collections and transformations.md#py-009>) · [PY-010](<02 - Python Collections and transformations.md#py-010>)

**Classes and protocols** · [PY-024](<05 - Python Classes and protocols.md#py-024>) · [PY-025](<05 - Python Classes and protocols.md#py-025>) · [PY-026](<05 - Python Classes and protocols.md#py-026>) · [PY-027](<05 - Python Classes and protocols.md#py-027>) · [PY-028](<05 - Python Classes and protocols.md#py-028>)

**Runtime and diagnostics** · [PY-037](<07 - Python Runtime and diagnostics.md#py-037>) · [PY-036](<07 - Python Runtime and diagnostics.md#py-036>) · [PY-038](<07 - Python Runtime and diagnostics.md#py-038>)

**Typing, packaging and tests** · [PY-043](<08 - Python Typing, packaging and tests.md#py-043>) · [PY-039](<08 - Python Typing, packaging and tests.md#py-039>) · [PY-042](<08 - Python Typing, packaging and tests.md#py-042>) · [PY-040](<08 - Python Typing, packaging and tests.md#py-040>) · [PY-044](<08 - Python Typing, packaging and tests.md#py-044>) · [PY-041](<08 - Python Typing, packaging and tests.md#py-041>)

**NumPy and pandas** · [PY-049](<09 - Python NumPy and pandas.md#py-049>) · [PY-045](<09 - Python NumPy and pandas.md#py-045>) · [PY-046](<09 - Python NumPy and pandas.md#py-046>) · [PY-047](<09 - Python NumPy and pandas.md#py-047>) · [PY-048](<09 - Python NumPy and pandas.md#py-048>) · [PY-050](<09 - Python NumPy and pandas.md#py-050>)

## By exercise

**Code** · [PY-013](<03 - Python Functions and decorators.md#py-013>) · [PY-021](<04 - Python Iteration and resource ownership.md#py-021>) · [PY-033](<06 - Python Concurrency and async work.md#py-033>) · [PY-007](<02 - Python Collections and transformations.md#py-007>) · [PY-014](<03 - Python Functions and decorators.md#py-014>) · [PY-043](<08 - Python Typing, packaging and tests.md#py-043>) · [PY-009](<02 - Python Collections and transformations.md#py-009>) · [PY-010](<02 - Python Collections and transformations.md#py-010>) · [PY-023](<04 - Python Iteration and resource ownership.md#py-023>) · [PY-040](<08 - Python Typing, packaging and tests.md#py-040>) · [PY-048](<09 - Python NumPy and pandas.md#py-048>)

**Trace** · [PY-001](<01 - Python Names and object semantics.md#py-001>) · [PY-018](<04 - Python Iteration and resource ownership.md#py-018>) · [PY-012](<03 - Python Functions and decorators.md#py-012>) · [PY-004](<01 - Python Names and object semantics.md#py-004>) · [PY-025](<05 - Python Classes and protocols.md#py-025>) · [PY-016](<03 - Python Functions and decorators.md#py-016>) · [PY-005](<01 - Python Names and object semantics.md#py-005>) · [PY-046](<09 - Python NumPy and pandas.md#py-046>)

**Choose** · [PY-029](<06 - Python Concurrency and async work.md#py-029>) · [PY-024](<05 - Python Classes and protocols.md#py-024>) · [PY-008](<02 - Python Collections and transformations.md#py-008>) · [PY-031](<06 - Python Concurrency and async work.md#py-031>)

**Debug** · [PY-032](<06 - Python Concurrency and async work.md#py-032>) · [PY-003](<01 - Python Names and object semantics.md#py-003>) · [PY-030](<06 - Python Concurrency and async work.md#py-030>) · [PY-015](<03 - Python Functions and decorators.md#py-015>) · [PY-022](<04 - Python Iteration and resource ownership.md#py-022>) · [PY-026](<05 - Python Classes and protocols.md#py-026>) · [PY-034](<06 - Python Concurrency and async work.md#py-034>) · [PY-042](<08 - Python Typing, packaging and tests.md#py-042>) · [PY-044](<08 - Python Typing, packaging and tests.md#py-044>) · [PY-041](<08 - Python Typing, packaging and tests.md#py-041>) · [PY-047](<09 - Python NumPy and pandas.md#py-047>)

**Explain** · [PY-006](<02 - Python Collections and transformations.md#py-006>) · [PY-011](<03 - Python Functions and decorators.md#py-011>) · [PY-036](<07 - Python Runtime and diagnostics.md#py-036>)

**Compare** · [PY-002](<01 - Python Names and object semantics.md#py-002>) · [PY-020](<04 - Python Iteration and resource ownership.md#py-020>) · [PY-045](<09 - Python NumPy and pandas.md#py-045>)

**Design** · [PY-019](<04 - Python Iteration and resource ownership.md#py-019>) · [PY-035](<06 - Python Concurrency and async work.md#py-035>) · [PY-039](<08 - Python Typing, packaging and tests.md#py-039>) · [PY-027](<05 - Python Classes and protocols.md#py-027>) · [PY-017](<03 - Python Functions and decorators.md#py-017>) · [PY-028](<05 - Python Classes and protocols.md#py-028>) · [PY-050](<09 - Python NumPy and pandas.md#py-050>)

**Diagnose** · [PY-037](<07 - Python Runtime and diagnostics.md#py-037>) · [PY-049](<09 - Python NumPy and pandas.md#py-049>) · [PY-038](<07 - Python Runtime and diagnostics.md#py-038>)
