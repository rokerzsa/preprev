# JavaScript interview index

[Master question index](<../../00.01 - Master Question Index.md>) · [All interview routes](<../../00.00 - Start Here.md>)

Assume modern JavaScript in strict mode. Run standalone examples as ES modules. Browser-specific scenarios state their host assumptions. Try the question before opening the answer. Ranks reflect study priority.

## Ranks 1 to 10

**1.** [JS-026](<06 - JavaScript Promises and scheduling.md#js-026>) · In a browser task you log A, schedule a zero-delay timer to log B, queue a resolved promise callback to log C, then log D. What is the output? What changes if C queues another microtask?

**2.** [JS-001](<01 - JavaScript Bindings and closures.md#js-001>) · A loop registers three callbacks using `for (var i = 0; i < 3; i++)`. Each callback reads i only when invoked after the loop. Why do they all see the same value? Fix it two ways.

**3.** [JS-033](<07 - JavaScript Timers and cancellation.md#js-033>) · Implement trailing-edge debounce for a search box. Preserve the latest arguments and receiver, and expose a way to cancel pending work when the page changes.

**4.** [JS-006](<02 - JavaScript Functions and receivers.md#js-006>) · A method reads `this.name`. In strict mode, why does passing `user.label` to a function that invokes it as `fn()` lose the receiver? Show two fixes.

**5.** [JS-027](<06 - JavaScript Promises and scheduling.md#js-027>) · Compare `Promise.all`, `allSettled`, `race` and `any` for a dashboard with required data, optional widgets, mirrors and deadlines. What happens to unfinished work?

**6.** [JS-002](<01 - JavaScript Bindings and closures.md#js-002>) · How do `var`, `let` and `const` differ in scope, redeclaration and initialization? Predict an early read of each inside a function and explain the temporal dead zone.

**7.** [JS-028](<06 - JavaScript Promises and scheduling.md#js-028>) · An async function logs 1, awaits an already fulfilled promise, then logs 2. The caller invokes it, queues a promise callback logging 3 and logs 4 synchronously. Predict the order and explain why.

**8.** [JS-016](<04 - JavaScript Objects and prototypes.md#js-016>) · You update `copy.profile.city` after `const copy = {...user}` and the original changes. Which objects were copied? Show a safe nested update and explain when to use `structuredClone`.

**9.** [JS-035](<07 - JavaScript Timers and cancellation.md#js-035>) · A search for “ca” returns after “cat” and replaces the newer suggestions. How would you stop stale results appearing even when the old request ignores cancellation?

**10.** [JS-011](<03 - JavaScript Values and equality.md#js-011>) · Compare `==`, `===` and `Object.is` for `0` and `"0"`, `NaN` and itself, and `+0` and `-0`. How do Set and Map treat those values?

## Ranks 11 to 25

**11.** [JS-017](<04 - JavaScript Objects and prototypes.md#js-017>) · Where does JavaScript look for a method that is missing from an object itself? Trace an inherited method, an own override and deletion of that override.

**12.** [JS-038](<08 - JavaScript DOM and event handling.md#js-038>) · A list gains rows after page load. How can one click listener handle every delete button, including clicks on a nested icon, without acting outside the list?

**13.** [JS-029](<06 - JavaScript Promises and scheduling.md#js-029>) · A `.then()` callback starts an async save but the next handler runs too early and the chain’s catch misses the failure. Find the mistake and show the corrected flow.

**14.** [JS-043](<09 - JavaScript Browser networking and storage.md#js-043>) · A cross-origin API call works in a server client but fails from a browser. How would you distinguish an unsuccessful preflight from an actual response the page cannot read?

**15.** [JS-021](<05 - JavaScript Arrays and iteration.md#js-021>) · Given line items, when would you choose `map`, `filter`, `reduce` or `forEach`? Produce a total for active rows and explain empty input and mutation risks.

**16.** [JS-007](<02 - JavaScript Functions and receivers.md#js-007>) · When would you use an arrow function instead of an ordinary function? Compare a method, a nested callback and a constructor.

**17.** [JS-034](<07 - JavaScript Timers and cancellation.md#js-034>) · A scroll handler should run immediately, then at most once per interval, with a final update using the most recent value. Implement throttle and contrast it with debounce.

**18.** [JS-044](<09 - JavaScript Browser networking and storage.md#js-044>) · An API returns 404 with a JSON body, but the catch around `fetch` never runs. How would you handle non-2xx status, malformed JSON and network failure separately?

**19.** [JS-003](<01 - JavaScript Bindings and closures.md#js-003>) · Build a counter factory with private state and independent instances. Which variables survive after the factory returns, and how could a closure retain too much data?

**20.** [JS-030](<06 - JavaScript Promises and scheduling.md#js-030>) · Why does `await ids.forEach(async id => save(id))` finish early? Show a serial alternative and a concurrent alternative, and describe their failure behavior.

**21.** [JS-045](<09 - JavaScript Browser networking and storage.md#js-045>) · Where would you store a theme, an unfinished form, a large offline dataset and a server-managed session? Compare localStorage, sessionStorage, IndexedDB and cookies.

**22.** [JS-008](<02 - JavaScript Functions and receivers.md#js-008>) · Compare `call`, `apply` and `bind` by adapting a price function to a user’s currency and a preset tax rate. When does each invoke the function?

**23.** [JS-022](<05 - JavaScript Arrays and iteration.md#js-022>) · Deduplicate a list of updates by ID so the newest payload wins but the first position is retained. Compare Map, Set and a plain object for this job.

**24.** [JS-039](<08 - JavaScript DOM and event handling.md#js-039>) · A button inside a form has listeners on the document, form and button. Trace capture and bubbling. How do `preventDefault`, `stopPropagation` and `stopImmediatePropagation` differ?

**25.** [JS-012](<03 - JavaScript Values and equality.md#js-012>) · An API can return `0`, `false`, an empty string, null or a missing field. Compare `||`, `??`, optional chaining and a destructuring default. Which preserve meaningful values?

## Ranks 26 to 50

**26.** [JS-031](<06 - JavaScript Promises and scheduling.md#js-031>) · Implement a helper that runs at most three asynchronous jobs at once and returns results in input order. On failure, stop starting new jobs and account for work already running.

**27.** [JS-018](<04 - JavaScript Objects and prototypes.md#js-018>) · What does `new` do with a constructor function? Compare an instance field, a prototype method and a static method after rewriting it as a class.

**28.** [JS-050](<10 - JavaScript Modules and memory.md#js-050>) · A single-page app slows down after many navigations. How would you prove whether detached elements, timers, listeners or a cache keep old screens alive?

**29.** [JS-036](<07 - JavaScript Timers and cancellation.md#js-036>) · A timeout built with `Promise.race` shows an error but the underlying request keeps consuming resources. Implement a bounded fetch that also cleans up its timer.

**30.** [JS-004](<01 - JavaScript Bindings and closures.md#js-004>) · An outer variable has a value, but reading it at the start of an inner block throws before a same-named `let` declaration. Why? Does `typeof` always protect the read?

**31.** [JS-023](<05 - JavaScript Arrays and iteration.md#js-023>) · Sort products by ascending price, missing prices last and original order for ties. How do you avoid changing the caller’s array and keep the comparator consistent?

**32.** [JS-046](<09 - JavaScript Browser networking and storage.md#js-046>) · A browser sends a cookie to one endpoint but omits it on another. What would you check about domain, path, expiry, Secure, HttpOnly, SameSite and fetch credentials?

**33.** [JS-013](<03 - JavaScript Values and equality.md#js-013>) · Predict `1 + "2"`, `"5" - 1`, `Boolean("false")` and `Number("")`. How would you validate a numeric form field without silently turning blank input into zero?

**34.** [JS-019](<04 - JavaScript Objects and prototypes.md#js-019>) · What does `Object.freeze` actually prevent? Compare it to `const`, `Object.seal` and a nested immutable update when a configuration contains arrays.

**35.** [JS-040](<08 - JavaScript DOM and event handling.md#js-040>) · A component installs a resize listener on every mount. Why can `removeEventListener` with a fresh arrow fail? Show a reliable teardown pattern.

**36.** [JS-047](<09 - JavaScript Browser networking and storage.md#js-047>) · After a release, the browser keeps showing an old response. How would you distinguish the HTTP cache, a service worker and an application-level cache?

**37.** [JS-009](<02 - JavaScript Functions and receivers.md#js-009>) · Write a reusable function that accepts a logger and returns a function that logs each invocation of another function while preserving arguments, result and receiver. What changes for async results?

**38.** [JS-024](<05 - JavaScript Arrays and iteration.md#js-024>) · Compare `for...in`, `for...of` and `Object.keys` on an array with a hole and an extra property. How do inherited enumerable properties change the result?

**39.** [JS-048](<10 - JavaScript Modules and memory.md#js-048>) · Two ES modules import the same counter. Does each receive its own copy? Explain live bindings, module execution and the risk of circular imports.

**40.** [JS-032](<06 - JavaScript Promises and scheduling.md#js-032>) · A promise executor logs A and resolves, a `.then` handler throws, and a `.finally` handler returns a value. Which parts run synchronously and what does the next handler receive?

**41.** [JS-005](<01 - JavaScript Bindings and closures.md#js-005>) · Why can I call one function before its declaration but get an error calling a function expression assigned to `var` or `const` at the same point?

**42.** [JS-014](<03 - JavaScript Values and equality.md#js-014>) · A checkout total calculated from decimal prices fails a strict equality check. Why? How would you represent money and handle integers beyond the safe range?

**43.** [JS-041](<08 - JavaScript DOM and event handling.md#js-041>) · A script sometimes queries the DOM before its target exists. Compare ordinary, async, defer and module scripts, and explain when DOMContentLoaded is enough.

**44.** [JS-025](<05 - JavaScript Arrays and iteration.md#js-025>) · Implement a lazy sequence that yields pages of at most two items from an iterable. What happens if a caller breaks early or tries a second pass?

**45.** [JS-010](<02 - JavaScript Functions and receivers.md#js-010>) · Implement `once(fn)` so the first successful synchronous call is cached even if it returns `undefined`. How would the design change for concurrent callers awaiting one promise?

**46.** [JS-015](<03 - JavaScript Values and equality.md#js-015>) · Why does JSON serialization change values such as `undefined`, dates and `NaN`? What should an API contract do with cycles or unsupported types?

**47.** [JS-020](<04 - JavaScript Objects and prototypes.md#js-020>) · Design a record that exposes a computed full name and keeps an internal ID out of normal property enumeration. Which property descriptors matter, and does this make the ID private?

**48.** [JS-037](<07 - JavaScript Timers and cancellation.md#js-037>) · A progress indicator freezes while a large client-side calculation runs. Why might repeatedly awaiting resolved promises still prevent painting? How would you keep the UI responsive?

**49.** [JS-042](<08 - JavaScript DOM and event handling.md#js-042>) · Render a list of user-provided labels and links in the DOM. How would you preserve plain text, validate destinations and avoid repeated per-row listeners?

**50.** [JS-049](<10 - JavaScript Modules and memory.md#js-049>) · An optional report screen loads a large module the first time it opens. How would you use dynamic import, handle simultaneous opens and recover from a load failure after a deployment?

## By topic

**Promises and scheduling** · [JS-026](<06 - JavaScript Promises and scheduling.md#js-026>) · [JS-027](<06 - JavaScript Promises and scheduling.md#js-027>) · [JS-028](<06 - JavaScript Promises and scheduling.md#js-028>) · [JS-029](<06 - JavaScript Promises and scheduling.md#js-029>) · [JS-030](<06 - JavaScript Promises and scheduling.md#js-030>) · [JS-031](<06 - JavaScript Promises and scheduling.md#js-031>) · [JS-032](<06 - JavaScript Promises and scheduling.md#js-032>)

**Bindings and closures** · [JS-001](<01 - JavaScript Bindings and closures.md#js-001>) · [JS-002](<01 - JavaScript Bindings and closures.md#js-002>) · [JS-003](<01 - JavaScript Bindings and closures.md#js-003>) · [JS-004](<01 - JavaScript Bindings and closures.md#js-004>) · [JS-005](<01 - JavaScript Bindings and closures.md#js-005>)

**Timers and cancellation** · [JS-033](<07 - JavaScript Timers and cancellation.md#js-033>) · [JS-035](<07 - JavaScript Timers and cancellation.md#js-035>) · [JS-034](<07 - JavaScript Timers and cancellation.md#js-034>) · [JS-036](<07 - JavaScript Timers and cancellation.md#js-036>) · [JS-037](<07 - JavaScript Timers and cancellation.md#js-037>)

**Functions and receivers** · [JS-006](<02 - JavaScript Functions and receivers.md#js-006>) · [JS-007](<02 - JavaScript Functions and receivers.md#js-007>) · [JS-008](<02 - JavaScript Functions and receivers.md#js-008>) · [JS-009](<02 - JavaScript Functions and receivers.md#js-009>) · [JS-010](<02 - JavaScript Functions and receivers.md#js-010>)

**Objects and prototypes** · [JS-016](<04 - JavaScript Objects and prototypes.md#js-016>) · [JS-017](<04 - JavaScript Objects and prototypes.md#js-017>) · [JS-018](<04 - JavaScript Objects and prototypes.md#js-018>) · [JS-019](<04 - JavaScript Objects and prototypes.md#js-019>) · [JS-020](<04 - JavaScript Objects and prototypes.md#js-020>)

**Values and equality** · [JS-011](<03 - JavaScript Values and equality.md#js-011>) · [JS-012](<03 - JavaScript Values and equality.md#js-012>) · [JS-013](<03 - JavaScript Values and equality.md#js-013>) · [JS-014](<03 - JavaScript Values and equality.md#js-014>) · [JS-015](<03 - JavaScript Values and equality.md#js-015>)

**DOM and event handling** · [JS-038](<08 - JavaScript DOM and event handling.md#js-038>) · [JS-039](<08 - JavaScript DOM and event handling.md#js-039>) · [JS-040](<08 - JavaScript DOM and event handling.md#js-040>) · [JS-041](<08 - JavaScript DOM and event handling.md#js-041>) · [JS-042](<08 - JavaScript DOM and event handling.md#js-042>)

**Browser networking and storage** · [JS-043](<09 - JavaScript Browser networking and storage.md#js-043>) · [JS-044](<09 - JavaScript Browser networking and storage.md#js-044>) · [JS-045](<09 - JavaScript Browser networking and storage.md#js-045>) · [JS-046](<09 - JavaScript Browser networking and storage.md#js-046>) · [JS-047](<09 - JavaScript Browser networking and storage.md#js-047>)

**Arrays and iteration** · [JS-021](<05 - JavaScript Arrays and iteration.md#js-021>) · [JS-022](<05 - JavaScript Arrays and iteration.md#js-022>) · [JS-023](<05 - JavaScript Arrays and iteration.md#js-023>) · [JS-024](<05 - JavaScript Arrays and iteration.md#js-024>) · [JS-025](<05 - JavaScript Arrays and iteration.md#js-025>)

**Modules and memory** · [JS-050](<10 - JavaScript Modules and memory.md#js-050>) · [JS-048](<10 - JavaScript Modules and memory.md#js-048>) · [JS-049](<10 - JavaScript Modules and memory.md#js-049>)

## By exercise

**Trace** · [JS-026](<06 - JavaScript Promises and scheduling.md#js-026>) · [JS-006](<02 - JavaScript Functions and receivers.md#js-006>) · [JS-028](<06 - JavaScript Promises and scheduling.md#js-028>) · [JS-039](<08 - JavaScript DOM and event handling.md#js-039>) · [JS-012](<03 - JavaScript Values and equality.md#js-012>) · [JS-004](<01 - JavaScript Bindings and closures.md#js-004>) · [JS-013](<03 - JavaScript Values and equality.md#js-013>) · [JS-024](<05 - JavaScript Arrays and iteration.md#js-024>) · [JS-032](<06 - JavaScript Promises and scheduling.md#js-032>)

**Debug** · [JS-001](<01 - JavaScript Bindings and closures.md#js-001>) · [JS-016](<04 - JavaScript Objects and prototypes.md#js-016>) · [JS-029](<06 - JavaScript Promises and scheduling.md#js-029>) · [JS-044](<09 - JavaScript Browser networking and storage.md#js-044>) · [JS-030](<06 - JavaScript Promises and scheduling.md#js-030>) · [JS-036](<07 - JavaScript Timers and cancellation.md#js-036>) · [JS-014](<03 - JavaScript Values and equality.md#js-014>)

**Code** · [JS-033](<07 - JavaScript Timers and cancellation.md#js-033>) · [JS-038](<08 - JavaScript DOM and event handling.md#js-038>) · [JS-034](<07 - JavaScript Timers and cancellation.md#js-034>) · [JS-022](<05 - JavaScript Arrays and iteration.md#js-022>) · [JS-031](<06 - JavaScript Promises and scheduling.md#js-031>) · [JS-023](<05 - JavaScript Arrays and iteration.md#js-023>) · [JS-009](<02 - JavaScript Functions and receivers.md#js-009>) · [JS-025](<05 - JavaScript Arrays and iteration.md#js-025>) · [JS-010](<02 - JavaScript Functions and receivers.md#js-010>) · [JS-042](<08 - JavaScript DOM and event handling.md#js-042>)

**Choose** · [JS-027](<06 - JavaScript Promises and scheduling.md#js-027>) · [JS-007](<02 - JavaScript Functions and receivers.md#js-007>) · [JS-045](<09 - JavaScript Browser networking and storage.md#js-045>) · [JS-041](<08 - JavaScript DOM and event handling.md#js-041>)

**Explain** · [JS-002](<01 - JavaScript Bindings and closures.md#js-002>) · [JS-017](<04 - JavaScript Objects and prototypes.md#js-017>) · [JS-018](<04 - JavaScript Objects and prototypes.md#js-018>) · [JS-046](<09 - JavaScript Browser networking and storage.md#js-046>) · [JS-048](<10 - JavaScript Modules and memory.md#js-048>)

**Design** · [JS-035](<07 - JavaScript Timers and cancellation.md#js-035>) · [JS-003](<01 - JavaScript Bindings and closures.md#js-003>) · [JS-040](<08 - JavaScript DOM and event handling.md#js-040>) · [JS-020](<04 - JavaScript Objects and prototypes.md#js-020>) · [JS-049](<10 - JavaScript Modules and memory.md#js-049>)

**Compare** · [JS-011](<03 - JavaScript Values and equality.md#js-011>) · [JS-021](<05 - JavaScript Arrays and iteration.md#js-021>) · [JS-008](<02 - JavaScript Functions and receivers.md#js-008>) · [JS-019](<04 - JavaScript Objects and prototypes.md#js-019>) · [JS-005](<01 - JavaScript Bindings and closures.md#js-005>) · [JS-015](<03 - JavaScript Values and equality.md#js-015>)

**Diagnose** · [JS-043](<09 - JavaScript Browser networking and storage.md#js-043>) · [JS-050](<10 - JavaScript Modules and memory.md#js-050>) · [JS-047](<09 - JavaScript Browser networking and storage.md#js-047>) · [JS-037](<07 - JavaScript Timers and cancellation.md#js-037>)
