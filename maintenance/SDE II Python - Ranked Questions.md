# Python — 50 ranked SDE II interview questions

[Master plan](<SDE II Interview Revision - Delivery Plan.md>) · [Coverage review](<SDE II Python - Coverage Review.md>) · [Top 10](#top-10) · [11–25](#ranks-11-to-25) · [26–50](#ranks-26-to-50) · [By topic](#by-topic) · [By exercise](#by-exercise) · [Evidence](#ranking-notes)

Assume ordinary GIL-enabled CPython 3.13 for language examples unless specified. The NumPy, pandas and pytest exercises use their own tested environment. Rank is study priority. The permanent ID follows the concept across future changes.

## Top 10

### PY-013

**1.** What does a decorator actually do? Implement `@timed` for a synchronous function that can return a value or raise, without losing its metadata.

*Functions and decorators · Code · Medium*

### PY-001

**2.** A function is defined as `def collect(x, seen=[]): seen.append(x); return seen`. What do `a = collect(1)` and `b = collect(2)` leave in `a` and `b`? Fix the contract without discarding a caller-supplied empty list.

*Names and object semantics · Trace · Easy*

### PY-029

**3.** An API fetches remote files and then runs a CPU-heavy scoring loop written in pure Python. How would you split the work among threads, processes and asyncio? Where does the GIL matter?

*Concurrency and async work · Choose · Hard*

### PY-018

**4.** A generator yields three order IDs. You call `next` once and then convert it to a list twice. What does each step return, and why does a list behave differently?

*Iteration and resource ownership · Trace · Medium*

### PY-032

**5.** Two independent requests run on the same asyncio event loop. One calls `time.sleep(2)` inside `async def`. Why does the other request stall, and how would you fix a blocking third-party client?

*Concurrency and async work · Debug · Medium*

### PY-003

**6.** You copy a list of customer dictionaries with `rows.copy()`. Changing a nested address in the copy changes the original. Draw the references and choose a safe copy strategy.

*Names and object semantics · Debug · Medium*

### PY-012

**7.** You build `callbacks = [lambda: i for i in range(3)]` and invoke each after the comprehension finishes. What comes back? Show two ways to capture a separate value per callback.

*Functions and decorators · Trace · Medium*

### PY-006

**8.** How does a Python dictionary find a key? Can `(1, 2)`, `(1, [])` and an instance whose hash depends on a mutable field serve as reliable keys?

*Collections and transformations · Explain · Medium*

### PY-021

**9.** Write a context manager that opens a file, yields it and closes it on both success and failure. How does `with` decide whether a body exception escapes?

*Iteration and resource ownership · Code · Medium*

### PY-033

**10.** Three independent async lookups are awaited one after another. Make them concurrent under one deadline. If one required lookup fails, what should happen to its siblings?

*Concurrency and async work · Code · Hard*

## Ranks 11 to 25

### PY-002

**11.** When do `is` and `==` give different answers? Explain why a check against `None` should behave differently from a check against a customer ID.

*Names and object semantics · Compare · Easy*

### PY-007

**12.** Remove duplicate event IDs while preserving the first occurrence. The input is an iterator of strings. How would your design change if it never ended?

*Collections and transformations · Code · Easy*

### PY-014

**13.** Turn `@timed` into `@timed("checkout")`. If it is stacked with a retry decorator, which order measures one attempt and which measures the entire operation?

*Functions and decorators · Code · Hard*

### PY-024

**14.** Design a `User.from_row` alternate constructor that still returns the correct subtype. Where would you use an instance method, class method or static method?

*Classes and protocols · Choose · Medium*

### PY-019

**15.** A 20 GB log must be scanned for the first ten valid records on a machine with little free memory. How would you stream it, skip malformed lines and guarantee the file closes on early exit?

*Iteration and resource ownership · Design · Medium*

### PY-030

**16.** Two worker threads both pass an “ID not seen” check and send the same notification. Why can this happen in CPython, and how would you prevent it without holding a lock during network I/O?

*Concurrency and async work · Debug · Hard*

### PY-004

**17.** A function mutates a list with `append`, then assigns a new list to its parameter. What does the caller see? How can `+=` change the answer for a list versus a tuple?

*Names and object semantics · Trace · Easy*

### PY-025

**18.** In a diamond hierarchy `D(B, C)` where B and C both extend A, each method logs its class and calls `super()` until A stops. What is the order for `D().run()`?

*Classes and protocols · Trace · Hard*

### PY-008

**19.** Choose Python containers for a FIFO work queue, fast membership checks, an immutable coordinate and a frequency table. What are the performance traps in each choice?

*Collections and transformations · Choose · Medium*

### PY-011

**20.** Design `publish` so its event is positional-only, its timeout is keyword-only and it accepts additional headers. Explain how Python binds `*args` and `**kwargs` when forwarding calls.

*Functions and decorators · Explain · Medium*

### PY-037

**21.** A long-running Python worker uses more memory after each batch, even after `gc.collect()`. How would you separate retained objects, unreachable cycles and memory held outside Python?

*Runtime and diagnostics · Diagnose · Hard*

### PY-015

**22.** A synchronous timing wrapper reports almost zero time for a coroutine that waits two seconds. What was measured? Write an async-aware decorator and test it without sleeping for two seconds.

*Functions and decorators · Debug · Hard*

### PY-022

**23.** A parser catches `ValueError` and raises a service exception. How would you preserve the cause, avoid exposing raw input and prevent a `finally` block from hiding the original failure?

*Iteration and resource ownership · Debug · Medium*

### PY-043

**24.** A client should retry one transient failure, then succeed or stop at its retry limit. How would you test both paths with pytest without calling a real endpoint or sleeping?

*Typing, packaging and tests · Code · Medium*

### PY-009

**25.** Group employees by department and order each group by descending score, with missing scores last and equal scores retaining input order. How would you implement and test it?

*Collections and transformations · Code · Medium*

## Ranks 26 to 50

### PY-026

**26.** Two instances unexpectedly share a list declared on their class. Why? Show a fix using a normal class and another using a dataclass.

*Classes and protocols · Debug · Easy*

### PY-035

**27.** You must fetch 100,000 URLs while allowing at most 20 requests in flight. Why might creating 100,000 tasks with a semaphore still exhaust memory? Design a bounded alternative.

*Concurrency and async work · Design · Hard*

### PY-016

**28.** A nested function increments a counter defined by its enclosing function and raises `UnboundLocalError`. Why does reading it work until you add an assignment?

*Functions and decorators · Trace · Medium*

### PY-020

**29.** Compare a list comprehension and a generator expression for computing the sum of squares of valid inputs. When does a bad value raise, and which results can you reuse?

*Iteration and resource ownership · Compare · Medium*

### PY-039

**30.** A type-annotated handler receives `{"quantity": "3"}` where an integer is expected. Why did the annotation allow it, and how would you distinguish a missing field, null and an invalid type?

*Typing, packaging and tests · Design · Medium*

### PY-027

**31.** An order should compare by tenant and order ID, while the display label can change. Would you use a frozen dataclass as a dictionary key? Show a design that keeps lookups safe.

*Classes and protocols · Design · Medium*

### PY-034

**32.** An asyncio task catches cancellation and keeps polling. Why can this break a timeout or a task group, and how should cleanup work if the task owns a resource?

*Concurrency and async work · Debug · Hard*

### PY-036

**33.** What does CPython do between reading a `.py` file and executing a function? Would removing `__pycache__` speed up a hot loop?

*Runtime and diagnostics · Explain · Medium*

### PY-005

**34.** Why does `grid = [[0] * 3] * 2` update both rows after `grid[0][1] = 9`? Fix it and explain how this differs from repeating an immutable scalar.

*Names and object semantics · Trace · Medium*

### PY-042

**35.** Importing a module starts a worker twice in development and a circular import sometimes fails. What runs during import, and how would you restructure the entry point?

*Typing, packaging and tests · Debug · Medium*

### PY-031

**36.** A process pool is slower than a single loop for small CPU jobs. What costs would you measure and how would you batch work safely across platforms?

*Concurrency and async work · Choose · Hard*

### PY-017

**37.** A function repeatedly calculates the same price. When is `lru_cache` appropriate, and how can stale data, mutable return values or concurrent misses break the design?

*Functions and decorators · Design · Medium*

### PY-010

**38.** Merge two ordered lists of customer updates by ID. The latest payload must win while the ID keeps its first position. What changes if duplicate IDs must be rejected instead?

*Collections and transformations · Code · Medium*

### PY-023

**39.** Build a reusable iterable that returns batches of at most three items, including a final partial batch. How would you support repeat iteration over a list and document behavior for a one-shot input?

*Iteration and resource ownership · Code · Medium*

### PY-028

**40.** A public `balance` attribute now requires validation on every write. Can you introduce a property without changing callers? What happens if the setter assigns to `self.balance`?

*Classes and protocols · Design · Medium*

### PY-040

**41.** A report service must accept either a database reader or a fake. Use a `Protocol` and a generic return type to keep the reader replaceable without forcing inheritance.

*Typing, packaging and tests · Code · Medium*

### PY-044

**42.** A test passes alone and fails in a suite after another test changes an environment variable and a shared cache. How would you isolate it and choose fixture scope?

*Typing, packaging and tests · Debug · Medium*

### PY-049

**43.** A pandas merge with a customer table doubled the order total. How would you prove which keys multiplied rows, enforce the intended relationship and handle missing keys?

*NumPy and pandas · Diagnose · Medium*

### PY-038

**44.** A Python endpoint is slow but has low CPU utilization. How would you decide whether to optimize Python code, remove repeated database calls or change the concurrency model?

*Runtime and diagnostics · Diagnose · Hard*

### PY-045

**45.** For a million numeric values, when would you prefer a NumPy array to a Python list? Explain what `x * 2` does for each and how dtype affects correctness and memory.

*NumPy and pandas · Compare · Medium*

### PY-041

**46.** The same project imports different dependency versions on two laptops. How would you identify the active interpreter, rebuild an isolated environment and make the next install reproducible?

*Typing, packaging and tests · Debug · Medium*

### PY-046

**47.** A NumPy batch has shape `(3, 2)`. Subtract one offset per column and then one per row. Which shapes broadcast correctly, and how could a square input hide a bug?

*NumPy and pandas · Trace · Medium*

### PY-047

**48.** Updating a NumPy slice changes the source array, but updating a selection made with a list of indices does not. Why, and how would you verify memory sharing?

*NumPy and pandas · Debug · Medium*

### PY-048

**49.** A pandas table has duplicate event IDs, missing amounts and a nonconsecutive index. Keep the latest row for each ID and total amounts by department. How would you make the null and tie policies explicit?

*NumPy and pandas · Code · Medium*

### PY-050

**50.** A CSV exceeds available memory. Compute total and mean per account using pandas chunks. Why can averaging the chunk means be wrong, and when would you push the work into SQL?

*NumPy and pandas · Design · Hard*

## By topic

- **Functions and decorators** · [1](#py-013) · [7](#py-012) · [13](#py-014) · [20](#py-011) · [22](#py-015) · [28](#py-016) · [37](#py-017)
- **Names and object semantics** · [2](#py-001) · [6](#py-003) · [11](#py-002) · [17](#py-004) · [34](#py-005)
- **Concurrency and async work** · [3](#py-029) · [5](#py-032) · [10](#py-033) · [16](#py-030) · [27](#py-035) · [32](#py-034) · [36](#py-031)
- **Iteration and resource ownership** · [4](#py-018) · [9](#py-021) · [15](#py-019) · [23](#py-022) · [29](#py-020) · [39](#py-023)
- **Collections and transformations** · [8](#py-006) · [12](#py-007) · [19](#py-008) · [25](#py-009) · [38](#py-010)
- **Classes and protocols** · [14](#py-024) · [18](#py-025) · [26](#py-026) · [31](#py-027) · [40](#py-028)
- **Runtime and diagnostics** · [21](#py-037) · [33](#py-036) · [44](#py-038)
- **Typing, packaging and tests** · [24](#py-043) · [30](#py-039) · [35](#py-042) · [41](#py-040) · [42](#py-044) · [46](#py-041)
- **NumPy and pandas** · [43](#py-049) · [45](#py-045) · [47](#py-046) · [48](#py-047) · [49](#py-048) · [50](#py-050)

## By exercise

- **Code** · [1](#py-013) · [9](#py-021) · [10](#py-033) · [12](#py-007) · [13](#py-014) · [24](#py-043) · [25](#py-009) · [38](#py-010) · [39](#py-023) · [41](#py-040) · [49](#py-048)
- **Trace** · [2](#py-001) · [4](#py-018) · [7](#py-012) · [17](#py-004) · [18](#py-025) · [28](#py-016) · [34](#py-005) · [47](#py-046)
- **Choose** · [3](#py-029) · [14](#py-024) · [19](#py-008) · [36](#py-031)
- **Debug** · [5](#py-032) · [6](#py-003) · [16](#py-030) · [22](#py-015) · [23](#py-022) · [26](#py-026) · [32](#py-034) · [35](#py-042) · [42](#py-044) · [46](#py-041) · [48](#py-047)
- **Explain** · [8](#py-006) · [20](#py-011) · [33](#py-036)
- **Compare** · [11](#py-002) · [29](#py-020) · [45](#py-045)
- **Design** · [15](#py-019) · [27](#py-035) · [30](#py-039) · [31](#py-027) · [37](#py-017) · [40](#py-028) · [50](#py-050)
- **Diagnose** · [21](#py-037) · [43](#py-049) · [44](#py-038)

## Ranking notes

These are original prompts. Candidate accounts are anecdotes from different roles and levels. They support topic selection and do not establish a measured frequency for any company. [Amazon’s technical interview guidance](https://www.amazon.jobs/content/en-gb/how-we-hire/interview-prep/software-development-topics) supports testing practical application of fundamentals and coding decisions.

- **Decorators and iteration.** The [Nutanix MTS-2 report](https://leetcode.com/discuss/post/7650412/india-nutanix-mts-2-python-interview-exp-k3m7/) connects decorators with timing and recursion. [Fynd Python Developer I/II](https://leetcode.com/discuss/post/7183172/) and [PayU](https://www.geeksforgeeks.org/interview-experiences/payu-interview-experience-2-years-experienced/) also describe decorator questions. These support placing a working implementation first. A factory, stacking and an async timing failure test distinct decisions later.
- **Concurrency.** [Fynd](https://leetcode.com/discuss/post/7183172/) and [PayU](https://www.geeksforgeeks.org/interview-experiences/payu-interview-experience-2-years-experienced/) describe thread or process trade-offs. The [EPAM full-stack account](https://leetcode.com/discuss/post/7509167/) covers event-loop behavior, blocking calls, iterators, fixtures, context managers and parameterized decorators. Ranks 3, 5 and 10 use a mixed workload, a blocking call and a shared failure boundary to probe three separate mechanisms.
- **Language foundations.** The [Pando AI Python account](https://www.geeksforgeeks.org/interview-experiences/pando-ai-interview-experience-for-python-developer-chennai/) includes module boundaries, objects and initialization. Mutable defaults, copying and binding also rank highly because they explain common failures across the coding questions.
- **Data tools.** The data questions come from the agreed full-stack syllabus. A join that changes business totals gets higher priority than specialist numerical operations. A data-heavy role should start this group earlier.
