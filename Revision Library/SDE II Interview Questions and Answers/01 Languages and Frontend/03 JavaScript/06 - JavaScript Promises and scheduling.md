# JavaScript · Promises and scheduling

[JavaScript interview index](<00 - JavaScript Interview Index.md>)

[Rank 1 · JS-026](#js-026) · [Rank 5 · JS-027](#js-027) · [Rank 7 · JS-028](#js-028) · [Rank 13 · JS-029](#js-029) · [Rank 20 · JS-030](#js-030) · [Rank 26 · JS-031](#js-031) · [Rank 40 · JS-032](#js-032)

## JS-026

In a browser task you log A, schedule a zero-delay timer to log B, queue a resolved promise callback to log C, then log D. What is the output? What changes if C queues another microtask?

*Rank 1 · Promises and scheduling · Trace · Medium*

> [!success]- Interview answer
>
> The original output is A, D, C, B. A and D run on the current stack. Scheduling a timer makes its callback eligible for a later task once its delay has elapsed. The fulfilled promise queues a reaction as a microtask. When this task finishes and the stack is empty, the browser drains microtasks before picking the next task. If C adds another microtask, that runs before B too.

> [!example]- Reasoning and worked example
>
> **Draw the queues before predicting the output.** Use E for the extra microtask. Assume an ordinary browser page, one script task and no other logging callbacks.
>
> ~~~js
> console.log("A");
> setTimeout(() => console.log("B"), 0);
> Promise.resolve().then(() => {
>   console.log("C");
>   queueMicrotask(() => console.log("E"));
> });
> console.log("D");
> ~~~
>
> **Expected:** `A`, `D`, `C`, `E`, `B`. After D the reaction for C is waiting. It enqueues E while the checkpoint is running. The checkpoint continues until the microtask queue is empty. Removing the queueMicrotask line gives the original four-label question. The timer delay describes scheduling eligibility, with no exact execution-time promise.

> [!question]- Interviewer follow-ups
>
> **What if another promise reaction was queued just after the first then?** It is already waiting when C enqueues E. It runs between C and E. Microtasks added by C join the end of that queue.
>
> **Does the browser paint after every task?** Rendering depends on the host and opportunities between work. Recursively scheduling microtasks can delay both rendering and timers.
>
> **Does Node have exactly the same loop?** No. This restricted example also produces the shown order in Node, but Node has its own host phases and nextTick handling. State the environment before generalizing.

> [!hint]- Quick revision
>
> Finish the current stack. Drain microtasks including newly queued work. Then consider another task.
>
> **Search terms** · event loop, task, microtask, Promise.then, queueMicrotask, setTimeout
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide)
>
> [Related question JS-027](<06 - JavaScript Promises and scheduling.md#js-027>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)

## JS-027

Compare `Promise.all`, `allSettled`, `race` and `any` for a dashboard with required data, optional widgets, mirrors and deadlines. What happens to unfinished work?

*Rank 5 · Promises and scheduling · Choose · Medium*

> [!success]- Interview answer
>
> I’d use all when every result is required and allSettled when each widget should report its own outcome. For interchangeable mirrors, any accepts the first fulfillment and only rejects when all fail. Race reports the first settlement, including failure, so it can represent a deadline signal. None automatically cancels the losing operations. I’d decide explicitly whether they should continue and pass cancellation signals to operations I own.

> [!example]- Reasoning and worked example
>
> **Give two consumers the same outcomes.** The first promise rejects and the second fulfills. Both are already settled, so registration order determines which reaction reaches race first.
>
> ~~~js
> const inputs = [Promise.reject(new Error("offline")), Promise.resolve("ok")];
> const reason = err => err.message;
> const results = await Promise.all([
>   Promise.all(inputs).catch(reason),
>   Promise.allSettled(inputs).then(xs => xs.map(x => x.status).join(",")),
>   Promise.race(inputs).catch(reason),
>   Promise.any(inputs)
> ]);
> for (const item of results) console.log(item);
> try { await Promise.any([]); }
> catch (error) { console.log(error.name, error.errors.length); }
> ~~~
>
> **Expected:** `offline`, `rejected,fulfilled`, `offline`, `ok`, `AggregateError 0`. Run this example as an ES module. Input order determines positions in a successful all result and in settled outcome records. It does not force a slower operation to complete before a faster one.

> [!question]- Interviewer follow-ups
>
> **How do the other empty cases behave?** All and allSettled fulfill with empty arrays. Race over an empty iterable stays pending. Any rejects with an AggregateError containing no reasons.
>
> **Will passing an array of async functions start the work?** Functions are ordinary values until called. Map over the functions to invoke them or use a bounded scheduler when concurrency must be limited.
>
> **How do I select the first HTTP success from several mirrors?** A fetch can fulfill with an HTTP error response. Check response.ok in each mirror operation, reject undesired statuses and use Promise.any to select the first successful result.

> [!hint]- Quick revision
>
> Define which outcomes count as success. Decide whether to wait for all, accept one or observe the first settlement. Cancel separately.
>
> **Search terms** · Promise.all, allSettled, race, any, AggregateError, cancellation
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)
>
> [Related question JS-026](<06 - JavaScript Promises and scheduling.md#js-026>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)

## JS-028

An async function logs 1, awaits an already fulfilled promise, then logs 2. The caller invokes it, queues a promise callback logging 3 and logs 4 synchronously. Predict the order and explain why.

*Rank 7 · Promises and scheduling · Trace · Medium*

> [!success]- Interview answer
>
> The output is 1, 4, 2, 3. Invoking the async function runs its initial synchronous segment and logs 1. Await suspends that function and schedules the continuation through a promise reaction, even though the promise is fulfilled. The caller then queues its own callback and logs 4 immediately. When the current work finishes, the continuation that prints 2 is ahead of the callback printing 3.

> [!example]- Reasoning and worked example
>
> **Change just the settlement time.** The first run uses a fulfilled promise. The second resolves its promise after scheduling the caller’s reaction.
>
> ~~~js
> async function work(p) {
>   console.log(1);
>   await p;
>   console.log(2);
> }
> const first = work(Promise.resolve());
> Promise.resolve().then(() => console.log(3));
> console.log(4);
> await first;
>
> let release;
> const pending = new Promise(resolve => { release = resolve; });
> const second = work(pending);
> Promise.resolve().then(() => console.log(3));
> console.log(4);
> release();
> await second;
> ~~~
>
> **Expected:** `1`, `4`, `2`, `3`, `1`, `4`, `3`, `2`. In the second run, work registers interest in a pending promise. The continuation becomes runnable only at release. The reaction for 3 was already queued by then.

> [!question]- Interviewer follow-ups
>
> **Does await pause the JavaScript thread?** It suspends this async function. Other queued work can proceed when the current stack finishes. A CPU loop before the first await still blocks progress.
>
> **What if I await the number 7?** Await treats the value through promise resolution semantics. Execution after it still resumes asynchronously.
>
> **What if the promise rejects?** Execution resumes as a throw at the await. Catch it there or observe the rejected promise returned by work.

> [!hint]- Quick revision
>
> Mark the synchronous prefix. Determine when the awaited value settles. Order runnable continuations by enqueue time.
>
> **Search terms** · async function, await, promise continuation, microtask order
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await)
>
> [Related question JS-026](<06 - JavaScript Promises and scheduling.md#js-026>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)

## JS-029

A `.then()` callback starts an async save but the next handler runs too early and the chain’s catch misses the failure. Find the mistake and show the corrected flow.

*Rank 13 · Promises and scheduling · Debug · Medium*

> [!success]- Interview answer
>
> I’d check whether the callback returns the promise from save. With a block body and no return, the callback finishes with undefined. The next link can proceed immediately, and the separate save rejection has no path to that chain’s catch. Returning the promise makes the next link adopt its eventual state. An async callback that awaits the save before returning works too.

> [!example]- Reasoning and worked example
>
> **Trace the corrected chain through success and failure.** A callback can return a value, throw or return another promise. Its caller observes that choice in the next stage.
>
> ~~~js
> async function save(value) {
>   await Promise.resolve();
>   if (!value) throw new Error("invalid");
>   return value.toUpperCase();
> }
> function submit(value) {
>   return Promise.resolve(value)
>     .then(input => { return save(input); })
>     .then(stored => "saved " + stored)
>     .catch(error => "failed " + error.message)
>     .finally(() => console.log("cleanup"));
> }
> console.log(await submit("ok"));
> console.log(await submit(""));
> ~~~
>
> **Expected:** `cleanup`, `saved OK`, `cleanup`, `failed invalid`. The catch converts failure into a fulfilled diagnostic string. Removing the return before save would allow the next handler to build a response from undefined. The rejected save could then be unhandled.

> [!question]- Interviewer follow-ups
>
> **Why does a synchronous throw inside then reach catch even without an explicit return?** A thrown exception rejects the promise created by then. A later rejection from a detached async operation is a separate event.
>
> **What if the caller needs the failure to remain an error?** Record safe context and rethrow in catch. Returning an ordinary value signals recovery.
>
> **What if cleanup is asynchronous?** Return its promise from finally so the chain waits. If cleanup rejects, that rejection can replace the previous outcome. Decide how to report both failures.

> [!hint]- Quick revision
>
> Draw a link for every returned promise. Check where each failure is observed and whether catch recovers or propagates.
>
> **Search terms** · floating promise, then, return, rejection, catch, finally
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises)
>
> [Related question JS-027](<06 - JavaScript Promises and scheduling.md#js-027>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)

## JS-030

Why does `await ids.forEach(async id => save(id))` finish early? Show a serial alternative and a concurrent alternative, and describe their failure behavior.

*Rank 20 · Promises and scheduling · Debug · Hard*

> [!success]- Interview answer
>
> ForEach invokes its callbacks and ignores the values they return. Async callbacks return promises, but forEach itself returns undefined. Awaiting that undefined value cannot track the saves. I’d use a for-of loop with await for serial operations or map to promises and await Promise.all for independent operations. If the list is large, I’d bound the number started together. I’d also choose whether a failure stops the batch or becomes one reported outcome.

> [!example]- Reasoning and worked example
>
> **Control completion explicitly.** Hold one save behind an unresolved promise to show that the outer await can finish first.
>
> ~~~js
> let release;
> const gate = new Promise(resolve => { release = resolve; });
> const seen = [];
> await [1].forEach(async id => {
>   await gate;
>   seen.push(id);
> });
> console.log(seen.length);
> release();
> await gate;
> console.log(seen.length);
>
> async function save(id) {
>   if (id === 2) throw new Error("failed");
>   return id;
> }
> const serial = [];
> try {
>   for (const id of [1, 2, 3]) serial.push(await save(id));
> } catch (error) { console.log(error.message, serial.join(",")); }
>
> const values = await Promise.all([3, 1].map(id => save(id)));
> console.log(values.join(","));
> ~~~
>
> **Expected:** `0`, `1`, `failed 1`, `3,1`. The first callback was already waiting on the gate when the test registered its second await. Its continuation runs first after release. In the serial loop, ID 3 never starts. The successful concurrent result follows input order.

> [!question]- Interviewer follow-ups
>
> **Why can the broken code appear correct?** A callback awaiting a value that resolves immediately can resume before the caller inspects the result. A deliberately unresolved gate exposes the missing dependency.
>
> **Does Promise.all stop already-started saves?** No. The returned promise can reject while other writes continue. Use operation-specific cancellation or collect each result when partial effects matter.
>
> **Can I pass save directly to map?** Only if it tolerates the extra index and array arguments. An explicit arrow avoids accidental binding to an options parameter.

> [!hint]- Quick revision
>
> Await the operation that owns completion. Choose serial, concurrent or bounded execution and test one rejection.
>
> **Search terms** · async forEach, for of, Promise.all, serial work, error propagation
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach)
>
> [Related question JS-029](<06 - JavaScript Promises and scheduling.md#js-029>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)

## JS-031

Implement a helper that runs at most three asynchronous jobs at once and returns results in input order. On failure, stop starting new jobs and account for work already running.

*Rank 26 · Promises and scheduling · Code · Hard*

> [!success]- Interview answer
>
> I’d accept functions that start jobs on demand. If the caller gives me promises that are already running, it’s too late to enforce the limit. Three worker loops can claim one index at a time, await the job and write into the matching result slot. On the first observed failure I’d stop claiming new work, let started jobs settle and reject with that failure. I’d make the draining policy explicit because it affects response time.

> [!example]- Reasoning and worked example
>
> **Choose the failure boundary.** An index claim contains no await, so two workers on this event loop cannot claim the same index. The first worker to observe an error sets the shared flag.
>
> ~~~js
> async function run(jobs) {
>   const values = new Array(jobs.length);
>   let next = 0, failed = false, reason;
>   async function worker() {
>     while (!failed && next < jobs.length) {
>       const i = next++;
>       try { values[i] = await jobs[i](); }
>       catch (e) {
>         if (!failed) { failed = true; reason = e; }
>       }
>     }
>   }
>   await Promise.all(Array.from({length: Math.min(3, jobs.length)}, worker));
>   if (failed) throw reason;
>   return values;
> }
>
> let active = 0, peak = 0;
> const jobs = [3, 1, 2, 4].map(n => async () => {
>   peak = Math.max(peak, ++active);
>   try { await Promise.resolve(); return n; }
>   finally { active--; }
> });
> console.log((await run(jobs)).join(","), peak);
> let started = 0;
> try {
>   await run([async () => { throw Error("bad"); }, ...jobs.map(job =>
>     () => { started++; return job(); })]);
> } catch (error) { console.log(error.message, started, active); }
> console.log((await run([])).length);
> ~~~
>
> **Expected:** `3,1,2,4 3`, `bad 2 0`, `0`. Two jobs beside the failing one started before its rejection was observed. No later jobs started, and both active jobs finished before the error reached the caller. Scheduling overhead is linear with three workers and an O(n) result array.

> [!question]- Interviewer follow-ups
>
> **Can you stop an already-started job?** Only if the operation supports cancellation. Pass an AbortSignal and still observe its eventual settlement. A job that ignores cancellation may delay draining indefinitely.
>
> **Why use a separate failed flag?** JavaScript permits rejection with undefined or another falsy value. Testing the truthiness of the reason would lose such failures.
>
> **What if there are millions of inputs?** Consume a bounded source incrementally and stream outputs. Strict ordered delivery can still buffer many completed jobs behind one slow early job.

> [!hint]- Quick revision
>
> Accept deferred work. Claim before awaiting, store by input position and define what happens after the first observed failure.
>
> **Search terms** · worker pool, bounded concurrency, input order, error propagation
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises)
>
> [Related question JS-030](<06 - JavaScript Promises and scheduling.md#js-030>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)

## JS-032

A promise executor logs A and resolves, a `.then` handler throws, and a `.finally` handler returns a value. Which parts run synchronously and what does the next handler receive?

*Rank 40 · Promises and scheduling · Trace · Hard*

> [!success]- Interview answer
>
> The executor passed to new Promise runs immediately. Resolving it schedules registered reactions asynchronously. An exception inside then rejects the new promise returned by then. A finally handler that returns an ordinary value preserves the prior outcome, so the next rejection handler receives that exception. If finally throws or returns a rejected promise, its new failure replaces the earlier outcome.

> [!example]- Reasoning and worked example
>
> **Follow the promise returned by each call.** The original promise fulfills. Its descendant rejects. Both statements can be true at once.
>
> ~~~js
> const base = new Promise(resolve => {
>   console.log("A");
>   resolve("ok");
> });
> const chain = base.then(value => {
>   console.log(value);
>   throw new Error("save");
> }).finally(() => {
>   console.log("cleanup");
>   return 7;
> });
> console.log("B");
> try { await chain; }
> catch (error) { console.log(error.message); }
> console.log(await base);
> try {
>   await chain.finally(() => { throw new Error("close"); });
> } catch (error) { console.log(error.message); }
> ~~~
>
> **Expected:** `A`, `B`, `ok`, `cleanup`, `save`, `ok`, `close`. The value 7 is discarded. The base promise still holds its fulfillment. The final example illustrates how a cleanup error can mask the original failure.

> [!question]- Interviewer follow-ups
>
> **What if the executor throws after resolving a plain value?** Once the promise’s resolution has been fixed, the later attempt to reject it via that throw has no effect on its outcome. Avoid extra work after resolving.
>
> **Does finally receive the previous value?** The callback receives no fulfillment value or rejection reason. Use then or catch when the outcome is needed.
>
> **What if finally returns a pending promise?** The downstream chain waits for it. Successful cleanup passes the old outcome through. Failed cleanup replaces it.

> [!hint]- Quick revision
>
> Label the original promise and each descendant. Trace synchronous construction separately from asynchronous reactions.
>
> **Search terms** · promise executor, rejection, finally, catch, settlement
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/finally)
>
> [Related question JS-029](<06 - JavaScript Promises and scheduling.md#js-029>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)
