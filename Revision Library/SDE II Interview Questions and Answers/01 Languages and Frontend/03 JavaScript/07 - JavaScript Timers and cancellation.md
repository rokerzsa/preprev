# JavaScript · Timers and cancellation

[JavaScript interview index](<00 - JavaScript Interview Index.md>)

[Rank 3 · JS-033](#js-033) · [Rank 9 · JS-035](#js-035) · [Rank 17 · JS-034](#js-034) · [Rank 29 · JS-036](#js-036) · [Rank 48 · JS-037](#js-037)

## JS-033

Implement trailing-edge debounce for a search box. Preserve the latest arguments and receiver, and expose a way to cancel pending work when the page changes.

*Rank 3 · Timers and cancellation · Code · Medium*

> [!success]- Interview answer
>
> I’d keep one pending timer in a closure. Each call cancels the previous timer and schedules a new callback with the latest arguments and receiver. I’d return a normal function so its call site supplies this, then use an arrow inside the timer to retain that receiver. Cancel clears the pending timer during teardown. Once the request has started, a separate mechanism must protect against stale responses.

> [!example]- Reasoning and worked example
>
> **Specify the contract.** Only the final call in a quiet period runs. This implementation returns no promise for individual keystrokes. The injected clock below lets us exercise replacement and cancellation without waiting.
>
> ~~~js
> function debounce(fn, delay, clock = globalThis) {
>   let timer;
>   function cancel() {
>     if (timer !== undefined) clock.clearTimeout(timer);
>     timer = undefined;
>   }
>   function deferred(...args) {
>     cancel();
>     timer = clock.setTimeout(() => {
>       timer = undefined;
>       fn.apply(this, args);
>     }, delay);
>   }
>   deferred.cancel = cancel;
>   return deferred;
> }
>
> const jobs = new Map();
> let id = 0;
> const clock = {
>   setTimeout(fn, ms) { jobs.set(++id, {fn, ms}); return id; },
>   clearTimeout(key) { jobs.delete(key); }
> };
> const search = debounce(function (q) {
>   console.log(this.name, q);
> }, 250, clock);
> search.call({name: "first"}, "ca");
> search.call({name: "last"}, "cat");
> const current = jobs.get(id);
> console.log(jobs.size, current.ms);
> jobs.delete(id);
> current.fn();
> search("dog");
> search.cancel();
> console.log(jobs.size);
> ~~~
>
> **Expected:** `1 250`, `last cat`, `0`. A single timer remains after the second call. Its callback uses the second receiver and query. Navigation cancels the third query before it runs. The fake checks registration semantics, without claiming to reproduce browser timing.

> [!question]- Interviewer follow-ups
>
> **Why clear the handle before invoking fn?** If fn schedules another call, cleanup after invocation could erase the handle to that new timer.
>
> **Will a constant stream of inputs ever trigger the trailing call?** Only when there is a long enough pause. Add a maximum wait or choose throttle if periodic progress is required.
>
> **What should teardown do besides cancel?** Remove the input listener, invalidate the current request generation and abort outstanding I/O where supported. A cancelled timer cannot retract an already completed send.

> [!hint]- Quick revision
>
> Keep the newest call, reset the quiet period and cancel on disposal. Treat already-started work separately.
>
> **Search terms** · trailing debounce, clearTimeout, cancel, receiver, fake timers
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/API/Window/clearTimeout)
>
> [Related question JS-001](<01 - JavaScript Bindings and closures.md#js-001>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)

## JS-035

A search for “ca” returns after “cat” and replaces the newer suggestions. How would you stop stale results appearing even when the old request ignores cancellation?

*Rank 9 · Timers and cancellation · Design · Hard*

> [!success]- Interview answer
>
> I’d invalidate the old generation as soon as the input changes, before waiting for a debounce timer. Abort any previous request to save work. Every success, failure and loading-state update must check that it still belongs to the current generation. Cancellation alone is insufficient because the client might ignore it or parsing may already be underway. Clearing the query and leaving the page must invalidate outstanding work too.

> [!example]- Reasoning and worked example
>
> **Force responses to finish backwards.** The fake client ignores its signal. A sequence check is therefore the only thing keeping the rendered value correct.
>
> ~~~js
> function createSearch(load, show) {
>   let version = 0, controller;
>   function invalidate() {
>     version++;
>     controller?.abort();
>     controller = undefined;
>   }
>   async function search(query) {
>     invalidate();
>     const mine = version;
>     if (!query) return show("empty");
>     controller = new AbortController();
>     try {
>       const result = await load(query, controller.signal);
>       if (mine === version) show(result);
>     } catch (error) {
>       if (mine === version) show("failed");
>     } finally {
>       if (mine === version) controller = undefined;
>     }
>   }
>   return {search, invalidate};
> }
>
> const pending = new Map();
> const load = q => new Promise(resolve => pending.set(q, resolve));
> const box = createSearch(load, value => console.log(value));
> const old = box.search("ca");
> const latest = box.search("cat");
> pending.get("cat")("cat result");
> await latest;
> pending.get("ca")("old result");
> await old;
> const late = box.search("cats");
> await box.search("");
> pending.get("cats")("late result");
> await late;
> ~~~
>
> **Expected:** `cat result` then `empty`. The old response cannot overwrite the current result, and a cleared field stays clear. With a debounced caller, call invalidate immediately on the input event, then schedule search. On unmount cancel the timer, call invalidate and detach the handler. The synchronous show function is assumed not to throw.

> [!question]- Interviewer follow-ups
>
> **Why not compare the query string alone?** A user can type ca, cat and ca again. The first ca response may predate the last one. A unique generation separates the two requests.
>
> **What happens if the old request rejects?** The catch branch checks the same generation. Otherwise a stale failure could replace a successful newer result with an error banner.
>
> **Where should a loading spinner stop?** Only in the current generation’s cleanup. Clear it explicitly when input is emptied or work is invalidated with no replacement.

> [!hint]- Quick revision
>
> Invalidate on intent change. Abort where possible. Guard every visible write, including errors and loading state.
>
> **Search terms** · typeahead, stale result, generation counter, AbortController, race condition
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/API/AbortController)
>
> [Related question JS-033](<07 - JavaScript Timers and cancellation.md#js-033>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)

## JS-034

A scroll handler should run immediately, then at most once per interval, with a final update using the most recent value. Implement throttle and contrast it with debounce.

*Rank 17 · Timers and cancellation · Code · Hard*

> [!success]- Interview answer
>
> I’d remember the last invocation time and the most recent pending call. The first call runs immediately. Inside the interval I’d replace the pending arguments without moving the next eligible time. A single timer delivers the last pending update. Debounce would keep moving the deadline until activity stopped. For scrolling I’d also ask whether the right unit is a fixed interval or one visual update per animation frame.

> [!example]- Reasoning and worked example
>
> **Use a deterministic clock.** Calls at times 0, 20 and 90 should produce A at 0 and C at 100. A new pending call must disappear on cancellation.
>
> ~~~js
> function throttle(fn, interval, clock) {
>   let last = -Infinity, pending, timer;
>   function fire() {
>     const [owner, args] = pending;
>     pending = timer = undefined;
>     last = clock.now();
>     fn.apply(owner, args);
>   }
>   function send(...args) {
>     pending = [this, args];
>     const left = interval - (clock.now() - last);
>     if (left <= 0) {
>       if (timer !== undefined) clock.clear(timer);
>       fire();
>     } else if (timer === undefined) timer = clock.set(fire, left);
>   }
>   send.cancel = () => {
>     if (timer !== undefined) clock.clear(timer);
>     pending = timer = undefined;
>     last = -Infinity;
>   };
>   return send;
> }
>
> let time = 0, job;
> const clock = {
>   now: () => time,
>   set(fn, ms) { job = {fn, due: time + ms}; return 1; },
>   clear() { job = undefined; }
> };
> const update = throttle(x => console.log(time, x), 100, clock);
> update("A");
> time = 20; update("B");
> time = 90; update("C");
> time = job.due;
> const run = job.fn;
> job = undefined;
> run();
> time = 110; update("D");
> update.cancel();
> console.log(job === undefined);
> ~~~
>
> **Expected:** `0 A`, `100 C`, `true`. The second input creates the only pending timer. The third replaces B without starting a fresh interval. For a browser adapter use `now: () => performance.now()`, `set: (fn, ms) => setTimeout(fn, ms)` and `clear: id => clearTimeout(id)` on a clock object.

> [!question]- Interviewer follow-ups
>
> **Why record the actual invocation time?** The event loop can deliver a timer late. Measuring from the actual execution prevents firing twice in quick succession after a stall.
>
> **Will an isolated leading call also run on the trailing edge?** No. This contract only schedules a trailing update if there was another call inside the interval.
>
> **When should I use requestAnimationFrame?** To coordinate visual updates with painting. It does not by itself enforce a specific network rate or guarantee progress in a background tab.

> [!hint]- Quick revision
>
> Throttle keeps the next eligible time fixed. Replace pending data, schedule once and release retained arguments on cancellation.
>
> **Search terms** · throttle, leading edge, trailing edge, scroll, timer cancellation
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/API/Window/setTimeout)
>
> [Related question JS-033](<07 - JavaScript Timers and cancellation.md#js-033>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)

## JS-036

A timeout built with `Promise.race` shows an error but the underlying request keeps consuming resources. Implement a bounded fetch that also cleans up its timer.

*Rank 29 · Timers and cancellation · Debug · Hard*

> [!success]- Interview answer
>
> Race chooses which outcome the caller observes. It doesn’t tell fetch to stop. I’d create an AbortController, pass its signal into fetch and abort when the budget expires. I’d keep the deadline active while reading the response body, then clear the timer in finally. If the caller has its own cancellation signal, combine it with the timeout signal or forward the abort and remove that listener during cleanup.

> [!example]- Reasoning and worked example
>
> **Drive a timeout deterministically.** The fake response supplies headers immediately and keeps its body pending until cancellation. A second fixture verifies successful cleanup.
>
> ~~~js
> async function bounded(load, ms, clock, caller) {
>   caller?.throwIfAborted();
>   if (!Number.isFinite(ms) || ms <= 0) throw new RangeError("positive timeout required");
>   const controller = new AbortController();
>   const signal = caller ? AbortSignal.any([caller, controller.signal]) : controller.signal;
>   const timer = clock.set(() => controller.abort(new Error("deadline")), ms);
>   try {
>     signal.throwIfAborted();
>     const response = await load(signal);
>     if (!response.ok) {
>       const error = new Error("HTTP " + response.status);
>       controller.abort(error);
>       throw error;
>     }
>     return await response.text();
>   } finally { clock.clear(timer); }
> }
>
> let expire, cleared = 0;
> const clock = {
>   set(fn) { expire = fn; return 1; },
>   clear() { cleared++; }
> };
> const slow = signal => ({
>   ok: true,
>   text: () => new Promise((resolve, reject) => {
>     signal.addEventListener("abort", () => reject(signal.reason), {once: true});
>     expire();
>   })
> });
> try { await bounded(slow, 500, clock); }
> catch (error) { console.log(error.message, cleared); }
> console.log(await bounded(() => new Response("ok"), 500, clock), cleared);
> let request;
> try {
>   await bounded(signal => {
>     request = signal;
>     return new Response(new ReadableStream(), {status: 503});
>   }, 500, clock);
> } catch (error) { console.log(error.message, request.aborted, cleared); }
> try { await bounded(() => { throw new Error("unexpected request"); }, 0, clock); }
> catch (error) { console.log(error.message, cleared); }
> ~~~
>
> **Expected:** `deadline 1`, `ok 2`, `HTTP 503 true 3`, then `positive timeout required 3`. The 503 fixture checks the signal. A real fetch wired to it stops reading the rejected response even if the body stalls. A zero budget or an already-aborted caller stops before scheduling a timer or starting a request. For a browser pass `signal => fetch(url, {signal})` as load and use setTimeout and clearTimeout for the clock. Await body consumption inside the try so finally clears the timer after the body settles.

> [!question]- Interviewer follow-ups
>
> **What if the client ignores the signal?** It can continue running. Use an outer deadline for the caller if necessary, account for unfinished work and prevent late results from updating the UI.
>
> **Can you use AbortSignal.timeout instead?** Yes in supported environments. Combine with the caller using AbortSignal.any. Check the signal’s reason to distinguish timeout from navigation.
>
> **Does abort roll back a payment request?** No. A server might already have committed the operation. Reconcile the outcome or use an idempotency key before retrying.

> [!hint]- Quick revision
>
> A timeout must reach the operation. Protect body reads and clear timers on every exit path.
>
> **Search terms** · abort, deadline, Promise.race, body consumption, timer cleanup
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal)
>
> [Related question JS-035](<07 - JavaScript Timers and cancellation.md#js-035>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)

## JS-037

A progress indicator freezes while a large client-side calculation runs. Why might repeatedly awaiting resolved promises still prevent painting? How would you keep the UI responsive?

*Rank 48 · Timers and cancellation · Diagnose · Hard*

> [!success]- Interview answer
>
> Awaiting an already resolved promise resumes the function through a microtask. The browser normally drains the microtask queue before it gets another rendering opportunity. A loop that keeps adding its own next continuation can delay input and paint even though it contains await. I’d move substantial independent computation to a worker, or process bounded chunks and yield to another task. I’d measure responsiveness and total completion time separately.

> [!example]- Reasoning and worked example
>
> **Compare two scheduling strategies.** Assume the main thread must process a large list and the results must remain available in the page. This browser fixture injects a task boundary after each chunk and verifies progress values. Real chunk sizes should be chosen from measured time per item.
>
> ~~~html
> <progress id="progress" max="5" value="0"></progress>
> <script>
> async function processRows(values, progress) {
>   let sum = 0;
>   for (let i = 0; i < values.length; i += 2) {
>     for (const n of values.slice(i, i + 2)) sum += n;
>     progress.value = Math.min(i + 2, values.length);
>     console.log(progress.value);
>     if (progress.value < values.length) {
>       if (globalThis.scheduler?.yield) await scheduler.yield();
>       else await new Promise(resolve => setTimeout(resolve, 0));
>     }
>   }
>   return sum;
> }
> processRows([1, 2, 3, 4, 5], document.querySelector("#progress"))
>   .then(sum => console.log(sum));
> </script>
> ~~~
>
> **Expected:** `2`, `4`, `5`, `15`. The last partial chunk is included. These outputs prove computation and progress updates, not that the browser painted each intermediate value. Use a performance recording to inspect long tasks, input delays and frames. A timer can also be delayed or throttled.

> [!question]- Interviewer follow-ups
>
> **Why not perform the entire calculation in requestAnimationFrame?** That callback runs before a paint opportunity. A long callback can still delay the frame. Use it for short visual updates.
>
> **What moves to a worker?** Send compute inputs, process away from the UI thread and return results or periodic progress. Workers cannot manipulate the page DOM directly. Account for serialization or transfer costs.
>
> **What happens when the user navigates away?** Invalidate pending UI updates and check cancellation between chunks. For a dedicated worker, arrange cancellation or terminate it when its lifetime ends.

> [!hint]- Quick revision
>
> Microtasks can keep the browser busy. Create a task boundary or move computation away, then measure actual frames and input latency.
>
> **Search terms** · microtask starvation, long task, rendering, scheduler.yield, web worker
>
> [Microtask guide](https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide) · [Scheduler yield](https://developer.mozilla.org/en-US/docs/Web/API/Scheduler/yield)
>
> [Related question JS-026](<06 - JavaScript Promises and scheduling.md#js-026>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)
