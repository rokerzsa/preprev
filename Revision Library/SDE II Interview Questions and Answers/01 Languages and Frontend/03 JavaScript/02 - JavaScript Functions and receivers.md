# JavaScript · Functions and receivers

[JavaScript interview index](<00 - JavaScript Interview Index.md>)

[Rank 4 · JS-006](#js-006) · [Rank 16 · JS-007](#js-007) · [Rank 22 · JS-008](#js-008) · [Rank 37 · JS-009](#js-009) · [Rank 45 · JS-010](#js-010)

## JS-006

A method reads `this.name`. In strict mode, why does passing `user.label` to a function that invokes it as `fn()` lose the receiver? Show two fixes.

*Rank 4 · Functions and receivers · Trace · Medium*

> [!success]- Interview answer
>
> For an ordinary function this is determined by how it is invoked. User.label() is a property call, so the receiver is user. Passing user.label copies the function value. When another function calls that value as fn() in strict mode, this is undefined and reading name throws. I’d bind the method to user or pass an arrow that performs the method call through user. The choice matters if the method can later be replaced.

> [!example]- Reasoning and worked example
>
> **Separate the function from its receiver.** The bound callback captures the current function. The wrapper performs a new property lookup on each invocation.
>
> ~~~js
> "use strict";
> const user = {name: "Mira", label() { return this.name; }};
> function invoke(fn) { return fn(); }
>
> try { invoke(user.label); }
> catch (err) { console.log(err.name); }
> const bound = user.label.bind(user);
> const wrapped = () => user.label();
> console.log(invoke(bound), invoke(wrapped));
> user.label = function () { return this.name.toUpperCase(); };
> console.log(invoke(bound), invoke(wrapped));
> ~~~
>
> **Expected:** `TypeError`, `Mira Mira`, `Mira MIRA`. A bound function retains its target and receiver. The wrapper uses the current label property. A strict detached function can still work if it never needs this.

> [!question]- Interviewer follow-ups
>
> **Would changing the method to an arrow solve it?** An arrow in an object literal takes this from its surrounding lexical context. Creating the object does not supply that context with the object as receiver.
>
> **What if invoke uses fn.call(other)?** An unbound ordinary function sees other. The bound function keeps its original receiver, and the wrapper still calls user.label().
>
> **Why store a bound event handler?** Every bind call creates a distinct function. To remove a listener using its identity, retain the exact one passed to registration.

> [!hint]- Quick revision
>
> Look at the invocation expression. Bind fixes a function and receiver. A wrapper can look up the method later.
>
> **Search terms** · this, receiver, strict mode, bound callback, arrow wrapper
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this)
>
> [Related question JS-001](<01 - JavaScript Bindings and closures.md#js-001>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)

## JS-007

When would you use an arrow function instead of an ordinary function? Compare a method, a nested callback and a constructor.

*Rank 16 · Functions and receivers · Choose · Medium*

> [!success]- Interview answer
>
> I’d use an arrow callback when it should inherit this from its surrounding code. For an object method that should use the caller’s receiver, I’d normally use method syntax. A traditional constructor function can be called with new. Arrows cannot be constructed and they have no own arguments object. If an arrow needs the arguments passed directly to it, I’d declare rest parameters.

> [!example]- Reasoning and worked example
>
> **Change the call site of a nested callback.** A new receiver can redirect an ordinary function but cannot replace an arrow’s lexical this.
>
> ~~~js
> function Cart(name) {
>   this.name = name;
> }
> Cart.prototype.format = function (currency) {
>   const describe = amount => this.name + " " + currency + amount;
>   return describe;
> };
> const cart = new Cart("Mira");
> const label = cart.format("$");
> console.log(label.call({name: "Kai"}, 7));
> console.log(Object.hasOwn(label, "prototype"));
> try { new label(); }
> catch (error) { console.log(error.name); }
> const make = name => ({name});
> console.log(make("Kai").name);
> ~~~
>
> **Expected:** `Mira $7`, `false`, `TypeError`, `Kai`. The invocation of format supplies cart as its receiver, and the arrow retains it. The final arrow wraps an object literal in parentheses to keep the braces from being parsed as a block.

> [!question]- Interviewer follow-ups
>
> **Can every non-arrow function be used with new?** No. Concise object methods and async functions are examples of nonconstructible functions. Distinguish normal constructor functions from method syntax.
>
> **What happens with an arrow in a class field?** It can retain the instance without binding at registration time. Each instance gets its own function, unlike a shared prototype method.
>
> **Why can an arrow read arguments in a traditional function?** It can resolve an enclosing arguments binding. That describes the outer call. Rest parameters are clearer for the arrow’s own inputs.

> [!hint]- Quick revision
>
> Choose who should supply this. Use an arrow for lexical capture, a method for a dynamic receiver and a constructible function or class for new.
>
> **Search terms** · arrow function, lexical this, arguments, constructor, method
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions)
>
> [Related question JS-006](<02 - JavaScript Functions and receivers.md#js-006>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)

## JS-008

Compare `call`, `apply` and `bind` by adapting a price function to a user’s currency and a preset tax rate. When does each invoke the function?

*Rank 22 · Functions and receivers · Compare · Easy*

> [!success]- Interview answer
>
> Call invokes the function immediately with an explicit receiver and positional arguments. Apply invokes it immediately too, with arguments supplied as an array-like object. Bind returns a new function with its receiver and any initial arguments fixed for a later call. For a reusable pricing function I’d bind the currency context and tax rate once, then supply each subtotal as the remaining argument.

> [!example]- Reasoning and worked example
>
> **Separate the receiver from the first argument.** Use integer cents and a simple whole-cent rounding rule for the example.
>
> ~~~js
> function price(percent, cents) {
>   return this.currency + " " + Math.round(cents * (100 + percent) / 100);
> }
> const account = {currency: "INR"};
> console.log(price.call(account, 10, 500));
> console.log(price.apply(account, [10, 500]));
> const withTax = price.bind(account, 10);
> console.log(withTax(500));
> console.log(withTax.call({currency: "USD"}, 200));
> ~~~
>
> **Expected:** `INR 550`, `INR 550`, `INR 550`, `INR 220`. The last call changes the remaining subtotal but cannot replace the bound receiver. Binding holds a reference to account, so a later edit to its currency property could change the displayed unit.

> [!question]- Interviewer follow-ups
>
> **Can I use spread instead of apply?** For an iterable argument list use price.call with the receiver followed by spread arguments. Apply also accepts array-like objects that need not be iterable.
>
> **Does binding an arrow change its this?** No. The arrow resolves this lexically. Bind can still preset its ordinary arguments.
>
> **What if I bind a bound function again?** The existing receiver remains in force for normal calls. Additional preset arguments follow those already bound.

> [!hint]- Quick revision
>
> Call and apply execute now. Bind saves a receiver and an argument prefix. Test later calls through another object.
>
> **Search terms** · call, apply, bind, receiver, partial application
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/bind)
>
> [Related question JS-006](<02 - JavaScript Functions and receivers.md#js-006>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)

## JS-009

Write a reusable function that accepts a logger and returns a function that logs each invocation of another function while preserving arguments, result and receiver. What changes for async results?

*Rank 37 · Functions and receivers · Code · Medium*

> [!success]- Interview answer
>
> I’d accept a logger and return a decorator that builds a normal function with rest parameters. That wrapper can log safe invocation metadata and forward its receiver and arguments with Reflect.apply. Returning the original result unchanged preserves synchronous values and promise identity. If I need completion timing too, I’d define whether the wrapper may return a new promise. An async wrapper changes the interface for synchronous callers.

> [!example]- Reasoning and worked example
>
> **Test the exact return contract.** The injected logger only receives an operation name and argument count. Assume it never throws.
>
> ~~~js
> function logged(log) {
>   return fn => function (...args) {
>     log(fn.name, args.length);
>     return Reflect.apply(fn, this, args);
>   };
> }
> const log = logged((name, n) => console.log(name, n));
> const cart = {
>   fee: 2,
>   total: log(function total(a, b) { return this.fee + a + b; })
> };
> console.log(cart.total(3, 4));
> const p = Promise.resolve(7);
> const load = log(function load() { return p; });
> console.log(load() === p);
> try { log(function fail() { throw Error("bad"); })(); }
> catch (e) { console.log(e.message); }
> ~~~
>
> **Expected:** `total 2`, `9`, `load 0`, `true`, `fail 0`, `bad`. A thrown error crosses the wrapper unchanged. If a production logger can throw, isolate its failure so monitoring cannot prevent a business operation. Avoid logging arbitrary arguments and secrets.

> [!question]- Interviewer follow-ups
>
> **How would you measure asynchronous completion?** For an explicitly promise-returning API, start a monotonic clock and await the result inside try with timing in finally. That version returns a new promise and must preserve rejections.
>
> **Would an arrow wrapper work for cart.total?** It would take this lexically. A normal function preserves the call-site receiver that Reflect.apply forwards.
>
> **Is this a transparent constructor wrapper?** No. Calling through apply is ordinary invocation. Constructible targets require a separate design using construction semantics and prototype handling.

> [!hint]- Quick revision
>
> Preserve the receiver, arguments, result and failure mode. Decide whether you observe invocation or completion.
>
> **Search terms** · higher-order function, Reflect.apply, instrumentation, promise identity
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect/apply)
>
> [Related question JS-006](<02 - JavaScript Functions and receivers.md#js-006>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)

## JS-010

Implement `once(fn)` so the first successful synchronous call is cached even if it returns `undefined`. How would the design change for concurrent callers awaiting one promise?

*Rank 45 · Functions and receivers · Code · Medium*

> [!success]- Interview answer
>
> I’d track completion separately from the stored value because undefined can be a successful result. Only mark the function done after a normal return so a synchronous exception allows retry. For async work I’d cache the in-flight promise before any other caller can start the operation. I’d retain it on success and clear it on rejection if retries are allowed. The caller must agree that every invocation refers to the same logical work.

> [!example]- Reasoning and worked example
>
> **Test a failure followed by a legitimate undefined.** The async version schedules the actual call after storing the promise, making simultaneous callers share one result.
>
> ~~~js
> function once(fn) {
>   let done = false, value, running = false;
>   return function (...args) {
>     if (done) return value;
>     if (running) throw new Error("recursive call");
>     running = true;
>     try {
>       value = fn.apply(this, args);
>       done = true;
>       return value;
>     } finally { running = false; }
>   };
> }
> function onceAsync(fn) {
>   let shared;
>   return function (...args) {
>     if (!shared) {
>       shared = Promise.resolve().then(() => fn.apply(this, args))
>         .catch(error => { shared = undefined; throw error; });
>     }
>     return shared;
>   };
> }
> let n = 0;
> const init = once(() => { if (++n === 1) throw Error("retry"); });
> try { init(); } catch (e) { console.log(e.message); }
> console.log(init(), init(), n);
> let calls = 0;
> const load = onceAsync(async () => ++calls);
> const a = load(), b = load();
> console.log(a === b, await b, calls);
> ~~~
>
> **Expected:** `retry`, `undefined undefined 2`, `true 1 1`. The first successful synchronous call stores undefined and stops further executions. The two asynchronous callers get the same promise. This closure shares one result across all arguments and receivers, so scope it to the right owner.

> [!question]- Interviewer follow-ups
>
> **Why isn’t the returned wrapper declared async?** An async function returns its own promise. Returning the stored promise from an ordinary function preserves exact identity as well as the shared work.
>
> **Can the wrapped async operation await the same wrapper?** That creates a circular dependency. The shared promise cannot settle until the operation finishes, and the operation is waiting for the shared promise. Keep initialization dependencies outside the wrapper.
>
> **What if callers request different users?** Use a keyed cache with authorization-aware scope and eviction. A global once wrapper could mix unrelated results.
>
> **What if failure occurred after a side effect?** Clearing a rejected promise only allows another attempt. It cannot prove the remote effect did not happen. Use a retry-safe operation or reconcile first.

> [!hint]- Quick revision
>
> Represent success separately from value. Publish the pending promise before work starts and specify failure and scope policies.
>
> **Search terms** · once, memoization, undefined, in-flight promise, retry
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises)
>
> [Related question JS-033](<07 - JavaScript Timers and cancellation.md#js-033>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)
