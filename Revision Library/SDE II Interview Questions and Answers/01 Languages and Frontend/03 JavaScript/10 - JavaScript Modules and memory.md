# JavaScript · Modules and memory

[JavaScript interview index](<00 - JavaScript Interview Index.md>)

[Rank 28 · JS-050](#js-050) · [Rank 39 · JS-048](#js-048) · [Rank 50 · JS-049](#js-049)

## JS-050

A single-page app slows down after many navigations. How would you prove whether detached elements, timers, listeners or a cache keep old screens alive?

*Rank 28 · Modules and memory · Diagnose · Hard*

> [!success]- Interview answer
>
> I’d reproduce repeated navigation on a fixed workload and compare memory after warm-up at the same point in each cycle. I’d take heap snapshots, find growing sets of detached elements or screen objects and follow retaining paths back to live owners. A window listener, timer callback or module-level cache can keep an entire subtree alive. I’d remove one suspected owner and repeat the same test, checking behavior as well as memory.

> [!example]- Reasoning and worked example
>
> **Simulated investigation.** Open and close a results panel twenty times. Each mount adds a resize callback that closes over the panel and its rows. Removing the panel from the document does not remove the callback from window.
>
> | Checkpoint | Detached panels after comparable cleanup | Resize callbacks per event |
> | --- | --- | --- |
> | Before cycling | 0 | 0 |
> | After twenty closes | 20 | 20 |
> | After a clean reload with the fix and twenty closes | 0 | 0 |
>
> The retaining path is window → listener → closure → panel → rows. Give mount a disposal function that removes or aborts the listener, cancels outstanding timers, disconnects observers and invalidates requests. Test one live panel after teardown cycles to catch an overcorrection that removes working listeners too. These numbers describe a diagnostic exercise, not a captured browser session.

> [!question]- Interviewer follow-ups
>
> **Do detached elements always indicate a leak?** A temporary detached tree can be part of rendering or a bounded cache. Look for repeated growth and ownership beyond the intended lifetime. Avoid retaining objects in the developer console during the measurement.
>
> **Will WeakMap solve this?** It can let ancillary metadata disappear when the key becomes unreachable elsewhere. A listener strongly referencing that key still keeps it alive.
>
> **What if heap size is stable but the page gets slower?** Inspect active event counts, long tasks, layout work and network activity. An accumulating subscription can waste CPU without a large retained payload.

> [!hint]- Quick revision
>
> Repeat the same lifecycle. Compare survivors, follow the retaining path and prove both disposal and continued functionality.
>
> **Search terms** · detached DOM, heap snapshot, retainers, event listeners, weak references
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Memory_management)
>
> [Related question JS-003](<01 - JavaScript Bindings and closures.md#js-003>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)

## JS-048

Two ES modules import the same counter. Does each receive its own copy? Explain live bindings, module execution and the risk of circular imports.

*Rank 39 · Modules and memory · Explain · Medium*

> [!success]- Interview answer
>
> Two importers of the same resolved module in one module graph normally share its state. An imported binding is a read-only view of the exporter’s binding. If the exporter increments an exported let, importers observe the new value. Copying the current number into a local variable captures a snapshot instead. Cycles can link successfully but fail during evaluation if a module reads another module’s uninitialized lexical export too early.

> [!example]- Reasoning and worked example
>
> **Use a self-contained ES module fixture.** The fixed source represents a tiny counter module. Import the same specifier twice, then change state through its exported function.
>
> ~~~js
> const source = "export let n = 0; export function inc() { n++; }";
> const specifier = "data:text/javascript," + encodeURIComponent(source);
> const a = await import(specifier);
> const b = await import(specifier);
> const {n: snapshot} = a;
> console.log(a === b, b.n);
> a.inc();
> console.log(b.n, snapshot);
> try { b.n = 9; }
> catch (error) { console.log(error.name); }
> ~~~
>
> **Expected:** `true 0`, `1 0`, `TypeError`. Run this fixture as a Node ES module. A regular static import of n would also observe the update. Destructuring the dynamically returned namespace object into a local number reads the value once. The importing module cannot assign back to a namespace export.

> [!question]- Interviewer follow-ups
>
> **Do different tabs or worker contexts share the same singleton?** Do not assume that. Separate realms or independently loaded copies can have separate module state. Use explicit communication for cross-context coordination.
>
> **What would make a cycle fail?** A imports B, B imports a const from A and reads it immediately before A initializes it. Move common definitions into a third module or defer the read until both have initialized.
>
> **Can an importer mutate an exported object?** A read-only binding blocks reassignment of the binding. It does not freeze the object. Expose operations or an immutable snapshot if consumers must not edit shared state.

> [!hint]- Quick revision
>
> Track the resolved module, the live export and any local copies independently. Audit top-level reads in cycles.
>
> **Search terms** · ES modules, live binding, module graph, import, cycle, TDZ
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)
>
> [Related question JS-002](<01 - JavaScript Bindings and closures.md#js-002>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)

## JS-049

An optional report screen loads a large module the first time it opens. How would you use dynamic import, handle simultaneous opens and recover from a load failure after a deployment?

*Rank 50 · Modules and memory · Design · Hard*

> [!success]- Interview answer
>
> I’d put the optional screen behind dynamic import, show loading and error states and share the pending load between callers. Once the module is available, render only if the requesting screen is still current. If loading fails, clear my application-level pending reference when retry is appropriate. After a deployment an old tab may refer to a removed asset. I’d detect version skew and offer a controlled refresh without losing unsaved work.

> [!example]- Reasoning and worked example
>
> **Simulate a failed load and two simultaneous retries.** The injected importer lets the test check coordination without downloading a real bundle. For the actual screen supply a function such as `() => import("./report.js")`.
>
> ~~~js
> function makeLoader(importer) {
>   let pending;
>   return function load() {
>     if (!pending) {
>       pending = Promise.resolve().then(importer).catch(error => {
>         pending = undefined;
>         throw error;
>       });
>     }
>     return pending;
>   };
> }
> let attempts = 0;
> const load = makeLoader(async () => {
>   if (++attempts === 1) throw new Error("offline");
>   return {render: () => "report"};
> });
> try { await load(); }
> catch (error) { console.log(error.message); }
> const a = load(), b = load();
> console.log(a === b, (await a).render(), attempts);
> console.log(await load() === await b);
> ~~~
>
> **Expected:** `offline`, `true report 2`, `true`. The loader shares one retry. Clearing this local variable cannot reset the host’s module registry. A failed evaluation of a particular module can remain cached, so repeatedly importing the same broken module is not a general recovery strategy.

> [!question]- Interviewer follow-ups
>
> **Why cache a promise when modules already have caching?** The module loader handles module evaluation. An application-level promise can coordinate additional setup, telemetry and one visible loading state. Avoid adding it if the native loader alone suffices.
>
> **What if the user closes the report mid-load?** Ignore the late result using a generation or ownership check. Dynamic import itself has no ordinary AbortSignal option. Keep module top-level work minimal.
>
> **How would you reduce deployment failures?** Retain compatible fingerprinted assets during rollouts, revalidate the entry document and monitor load failures by client and server release. Limit reload attempts so a persistent defect cannot cause a refresh loop.

> [!hint]- Quick revision
>
> Separate the module registry, the in-flight application promise and the screen that still owns the result.
>
> **Search terms** · dynamic import, loading state, module cache, retry, version skew
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import)
>
> [Related question JS-010](<02 - JavaScript Functions and receivers.md#js-010>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)
