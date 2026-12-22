# JavaScript — 50 ranked SDE II interview questions

[Delivery plan](<SDE II Interview Revision - Delivery Plan.md>) · [Coverage review](<SDE II JavaScript - Coverage Review.md>) · [Top 10](#top-10) · [11–25](#ranks-11-to-25) · [26–50](#ranks-26-to-50) · [Topics](#by-topic) · [Exercises](#by-exercise) · [Evidence](#ranking-notes)

Assume modern ECMAScript with strict mode. Browser questions use the browser task model. No framework is required. The permanent ID remains stable when priorities change.

## Top 10

### JS-026

**1.** In a browser task you log A, schedule a zero-delay timer to log B, queue a resolved promise callback to log C, then log D. What is the output? What changes if C queues another microtask?

*Promises and scheduling · Trace · Medium*

### JS-001

**2.** A loop registers three callbacks using `for (var i = 0; i < 3; i++)`. Each callback reads i only when invoked after the loop. Why do they all see the same value? Fix it two ways.

*Bindings and closures · Debug · Medium*

### JS-033

**3.** Implement trailing-edge debounce for a search box. Preserve the latest arguments and receiver, and expose a way to cancel pending work when the page changes.

*Timers and cancellation · Code · Medium*

### JS-006

**4.** A method reads `this.name`. In strict mode, why does passing `user.label` to a function that invokes it as `fn()` lose the receiver? Show two fixes.

*Functions and receivers · Trace · Medium*

### JS-027

**5.** Compare `Promise.all`, `allSettled`, `race` and `any` for a dashboard with required data, optional widgets, mirrors and deadlines. What happens to unfinished work?

*Promises and scheduling · Choose · Medium*

### JS-002

**6.** How do `var`, `let` and `const` differ in scope, redeclaration and initialization? Predict an early read of each inside a function and explain the temporal dead zone.

*Bindings and closures · Explain · Easy*

### JS-028

**7.** An async function logs 1, awaits an already fulfilled promise, then logs 2. The caller invokes it, queues a promise callback logging 3 and logs 4 synchronously. Predict the order and explain why.

*Promises and scheduling · Trace · Medium*

### JS-016

**8.** You update `copy.profile.city` after `const copy = {...user}` and the original changes. Which objects were copied? Show a safe nested update and explain when to use `structuredClone`.

*Objects and prototypes · Debug · Medium*

### JS-035

**9.** A search for “ca” returns after “cat” and replaces the newer suggestions. How would you stop stale results appearing even when the old request ignores cancellation?

*Timers and cancellation · Design · Hard*

### JS-011

**10.** Compare `==`, `===` and `Object.is` for `0` and `"0"`, `NaN` and itself, and `+0` and `-0`. How do Set and Map treat those values?

*Values and equality · Compare · Medium*

## Ranks 11 to 25

### JS-017

**11.** Where does JavaScript look for a method that is missing from an object itself? Trace an inherited method, an own override and deletion of that override.

*Objects and prototypes · Explain · Medium*

### JS-038

**12.** A list gains rows after page load. How can one click listener handle every delete button, including clicks on a nested icon, without acting outside the list?

*DOM and event handling · Code · Medium*

### JS-029

**13.** A `.then()` callback starts an async save but the next handler runs too early and the chain’s catch misses the failure. Find the mistake and show the corrected flow.

*Promises and scheduling · Debug · Medium*

### JS-043

**14.** A cross-origin API call works in a server client but fails from a browser. How would you distinguish an unsuccessful preflight from an actual response the page cannot read?

*Browser networking and storage · Diagnose · Hard*

### JS-021

**15.** Given line items, when would you choose `map`, `filter`, `reduce` or `forEach`? Produce a total for active rows and explain empty input and mutation risks.

*Arrays and iteration · Compare · Easy*

### JS-007

**16.** When would you use an arrow function instead of an ordinary function? Compare a method, a nested callback and a constructor.

*Functions and receivers · Choose · Medium*

### JS-034

**17.** A scroll handler should run immediately, then at most once per interval, with a final update using the most recent value. Implement throttle and contrast it with debounce.

*Timers and cancellation · Code · Hard*

### JS-044

**18.** An API returns 404 with a JSON body, but the catch around `fetch` never runs. How would you handle non-2xx status, malformed JSON and network failure separately?

*Browser networking and storage · Debug · Medium*

### JS-003

**19.** Build a counter factory with private state and independent instances. Which variables survive after the factory returns, and how could a closure retain too much data?

*Bindings and closures · Design · Medium*

### JS-030

**20.** Why does `await ids.forEach(async id => save(id))` finish early? Show a serial alternative and a concurrent alternative, and describe their failure behavior.

*Promises and scheduling · Debug · Hard*

### JS-045

**21.** Where would you store a theme, an unfinished form, a large offline dataset and a server-managed session? Compare localStorage, sessionStorage, IndexedDB and cookies.

*Browser networking and storage · Choose · Hard*

### JS-008

**22.** Compare `call`, `apply` and `bind` by adapting a price function to a user’s currency and a preset tax rate. When does each invoke the function?

*Functions and receivers · Compare · Easy*

### JS-022

**23.** Deduplicate a list of updates by ID so the newest payload wins but the first position is retained. Compare Map, Set and a plain object for this job.

*Arrays and iteration · Code · Medium*

### JS-039

**24.** A button inside a form has listeners on the document, form and button. Trace capture and bubbling. How do `preventDefault`, `stopPropagation` and `stopImmediatePropagation` differ?

*DOM and event handling · Trace · Medium*

### JS-012

**25.** An API can return `0`, `false`, an empty string, null or a missing field. Compare `||`, `??`, optional chaining and a destructuring default. Which preserve meaningful values?

*Values and equality · Trace · Easy*

## Ranks 26 to 50

### JS-031

**26.** Implement a helper that runs at most three asynchronous jobs at once and returns results in input order. On failure, stop starting new jobs and account for work already running.

*Promises and scheduling · Code · Hard*

### JS-018

**27.** What does `new` do with a constructor function? Compare an instance field, a prototype method and a static method after rewriting it as a class.

*Objects and prototypes · Explain · Medium*

### JS-050

**28.** A single-page app slows down after many navigations. How would you prove whether detached elements, timers, listeners or a cache keep old screens alive?

*Modules and memory · Diagnose · Hard*

### JS-036

**29.** A timeout built with `Promise.race` shows an error but the underlying request keeps consuming resources. Implement a bounded fetch that also cleans up its timer.

*Timers and cancellation · Debug · Hard*

### JS-004

**30.** An outer variable has a value, but reading it at the start of an inner block throws before a same-named `let` declaration. Why? Does `typeof` always protect the read?

*Bindings and closures · Trace · Medium*

### JS-023

**31.** Sort products by ascending price, missing prices last and original order for ties. How do you avoid changing the caller’s array and keep the comparator consistent?

*Arrays and iteration · Code · Medium*

### JS-046

**32.** A browser sends a cookie to one endpoint but omits it on another. What would you check about domain, path, expiry, Secure, HttpOnly, SameSite and fetch credentials?

*Browser networking and storage · Explain · Hard*

### JS-013

**33.** Predict `1 + "2"`, `"5" - 1`, `Boolean("false")` and `Number("")`. How would you validate a numeric form field without silently turning blank input into zero?

*Values and equality · Trace · Medium*

### JS-019

**34.** What does `Object.freeze` actually prevent? Compare it to `const`, `Object.seal` and a nested immutable update when a configuration contains arrays.

*Objects and prototypes · Compare · Medium*

### JS-040

**35.** A component installs a resize listener on every mount. Why can `removeEventListener` with a fresh arrow fail? Show a reliable teardown pattern.

*DOM and event handling · Design · Medium*

### JS-047

**36.** After a release, the browser keeps showing an old response. How would you distinguish the HTTP cache, a service worker and an application-level cache?

*Browser networking and storage · Diagnose · Medium*

### JS-009

**37.** Write a reusable function that accepts a logger and returns a function that logs each invocation of another function while preserving arguments, result and receiver. What changes for async results?

*Functions and receivers · Code · Medium*

### JS-024

**38.** Compare `for...in`, `for...of` and `Object.keys` on an array with a hole and an extra property. How do inherited enumerable properties change the result?

*Arrays and iteration · Trace · Medium*

### JS-048

**39.** Two ES modules import the same counter. Does each receive its own copy? Explain live bindings, module execution and the risk of circular imports.

*Modules and memory · Explain · Medium*

### JS-032

**40.** A promise executor logs A and resolves, a `.then` handler throws, and a `.finally` handler returns a value. Which parts run synchronously and what does the next handler receive?

*Promises and scheduling · Trace · Hard*

### JS-005

**41.** Why can I call one function before its declaration but get an error calling a function expression assigned to `var` or `const` at the same point?

*Bindings and closures · Compare · Medium*

### JS-014

**42.** A checkout total calculated from decimal prices fails a strict equality check. Why? How would you represent money and handle integers beyond the safe range?

*Values and equality · Debug · Medium*

### JS-041

**43.** A script sometimes queries the DOM before its target exists. Compare ordinary, async, defer and module scripts, and explain when DOMContentLoaded is enough.

*DOM and event handling · Choose · Medium*

### JS-025

**44.** Implement a lazy sequence that yields pages of at most two items from an iterable. What happens if a caller breaks early or tries a second pass?

*Arrays and iteration · Code · Medium*

### JS-010

**45.** Implement `once(fn)` so the first successful synchronous call is cached even if it returns `undefined`. How would the design change for concurrent callers awaiting one promise?

*Functions and receivers · Code · Medium*

### JS-015

**46.** Why does JSON serialization change values such as `undefined`, dates and `NaN`? What should an API contract do with cycles or unsupported types?

*Values and equality · Compare · Medium*

### JS-020

**47.** Design a record that exposes a computed full name and keeps an internal ID out of normal property enumeration. Which property descriptors matter, and does this make the ID private?

*Objects and prototypes · Design · Medium*

### JS-037

**48.** A progress indicator freezes while a large client-side calculation runs. Why might repeatedly awaiting resolved promises still prevent painting? How would you keep the UI responsive?

*Timers and cancellation · Diagnose · Hard*

### JS-042

**49.** Render a list of user-provided labels and links in the DOM. How would you preserve plain text, validate destinations and avoid repeated per-row listeners?

*DOM and event handling · Code · Medium*

### JS-049

**50.** An optional report screen loads a large module the first time it opens. How would you use dynamic import, handle simultaneous opens and recover from a load failure after a deployment?

*Modules and memory · Design · Hard*

## By topic

- **Promises and scheduling** · [1](#js-026) · [5](#js-027) · [7](#js-028) · [13](#js-029) · [20](#js-030) · [26](#js-031) · [40](#js-032)
- **Bindings and closures** · [2](#js-001) · [6](#js-002) · [19](#js-003) · [30](#js-004) · [41](#js-005)
- **Timers and cancellation** · [3](#js-033) · [9](#js-035) · [17](#js-034) · [29](#js-036) · [48](#js-037)
- **Functions and receivers** · [4](#js-006) · [16](#js-007) · [22](#js-008) · [37](#js-009) · [45](#js-010)
- **Objects and prototypes** · [8](#js-016) · [11](#js-017) · [27](#js-018) · [34](#js-019) · [47](#js-020)
- **Values and equality** · [10](#js-011) · [25](#js-012) · [33](#js-013) · [42](#js-014) · [46](#js-015)
- **DOM and event handling** · [12](#js-038) · [24](#js-039) · [35](#js-040) · [43](#js-041) · [49](#js-042)
- **Browser networking and storage** · [14](#js-043) · [18](#js-044) · [21](#js-045) · [32](#js-046) · [36](#js-047)
- **Arrays and iteration** · [15](#js-021) · [23](#js-022) · [31](#js-023) · [38](#js-024) · [44](#js-025)
- **Modules and memory** · [28](#js-050) · [39](#js-048) · [50](#js-049)

## By exercise

- **Trace** · [1](#js-026) · [4](#js-006) · [7](#js-028) · [24](#js-039) · [25](#js-012) · [30](#js-004) · [33](#js-013) · [38](#js-024) · [40](#js-032)
- **Debug** · [2](#js-001) · [8](#js-016) · [13](#js-029) · [18](#js-044) · [20](#js-030) · [29](#js-036) · [42](#js-014)
- **Code** · [3](#js-033) · [12](#js-038) · [17](#js-034) · [23](#js-022) · [26](#js-031) · [31](#js-023) · [37](#js-009) · [44](#js-025) · [45](#js-010) · [49](#js-042)
- **Choose** · [5](#js-027) · [16](#js-007) · [21](#js-045) · [43](#js-041)
- **Explain** · [6](#js-002) · [11](#js-017) · [27](#js-018) · [32](#js-046) · [39](#js-048)
- **Design** · [9](#js-035) · [19](#js-003) · [35](#js-040) · [47](#js-020) · [50](#js-049)
- **Compare** · [10](#js-011) · [15](#js-021) · [22](#js-008) · [34](#js-019) · [41](#js-005) · [46](#js-015)
- **Diagnose** · [14](#js-043) · [28](#js-050) · [36](#js-047) · [48](#js-037)

## Ranking notes

The ordering estimates preparation value from public accounts, transfer to SDE II work, prerequisites and the number of useful follow-up decisions. Candidate accounts describe individual interviews. They cannot establish employer-wide frequency.

- [Adobe MTS 2](<https://leetcode.com/discuss/post/6938276/adobe-mts-2-interview-experience-fe-by-a-5h33/>) connects closures, receiver binding, async behavior and a debounce implementation. [Okta SDE-2](<https://leetcode.com/discuss/post/6948180/okta-sde-2-frontend-interview-experience-ex20/>) describes tracing promises, task queues and memory behavior. These signals favor prediction plus mechanism over isolated vocabulary.
- [Tekion SDE2](<https://leetcode.com/discuss/post/3709352/tekion-sde2-frontend-bangalore-offer/>) describes promise output questions and typeahead design. Scheduling a request, rejecting a stale completion and bounding an operation have separate failure cases.
- [Razorpay](<https://leetcode.com/discuss/post/6399134/>) covers browser policies, service workers, loading and caching. [Microsoft front-end](<https://www.geeksforgeeks.org/interview-experiences/microsoft-interview-experience-set-162-front-end-developer/>) describes plain JavaScript list manipulation. These help choose realistic browser scenarios even though role levels vary. [General engineering interview guidance](https://www.amazon.jobs/content/en-gb/how-we-hire/interview-prep/software-development-topics) supports testing applied reasoning.
