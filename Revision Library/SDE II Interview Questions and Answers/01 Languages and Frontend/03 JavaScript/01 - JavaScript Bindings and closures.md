# JavaScript · Bindings and closures

[JavaScript interview index](<00 - JavaScript Interview Index.md>)

[Rank 2 · JS-001](#js-001) · [Rank 6 · JS-002](#js-002) · [Rank 19 · JS-003](#js-003) · [Rank 30 · JS-004](#js-004) · [Rank 41 · JS-005](#js-005)

## JS-001

A loop registers three callbacks using `for (var i = 0; i < 3; i++)`. Each callback reads i only when invoked after the loop. Why do they all see the same value? Fix it two ways.

*Rank 2 · Bindings and closures · Debug · Medium*

> [!success]- Interview answer
>
> The callbacks capture a binding. With var the three callbacks share one function-scoped i. The loop increments that binding to 3 before any callback reads it, so all three report 3. With let in the loop header JavaScript creates a separate binding for each iteration. A second fix is to call a factory with the current index and close over its parameter. I’d test the handlers after registration, when the failure actually appears.

> [!example]- Reasoning and worked example
>
> **Reproduce the click behavior without a DOM.** Store callbacks and invoke them later. The receiver and browser timing play no part in this error.
>
> ~~~js
> function register() {
>   const shared = [], perIteration = [], fromFactory = [];
>   const capture = index => () => index;
>   for (var i = 0; i < 3; i++) {
>     shared.push(() => i);
>     fromFactory.push(capture(i));
>   }
>   for (let j = 0; j < 3; j++) {
>     perIteration.push(() => j);
>   }
>   return [shared, perIteration, fromFactory];
> }
> for (const handlers of register()) {
>   console.log(handlers.map(fn => fn()).join(","));
> }
> ~~~
>
> **Expected:** `3,3,3`, `0,1,2`, `0,1,2`. The callbacks run after register returns. A factory call creates a separate parameter binding even though its argument was read from one shared variable. The loop-header let achieves the same observable result with less machinery.

> [!question]- Interviewer follow-ups
>
> **Does moving let i outside the loop also work?** No. A loop that repeatedly updates that outer variable still shares one binding. The location of the declaration matters.
>
> **Could an immediately invoked function fix older code?** Yes. Pass i to an immediately invoked function and return the handler from that function. Its parameter plays the same role as capture’s index.
>
> **What if the captured value is a mutable row?** Each binding can still refer to a shared object. Capture the stable row ID when you need the identity at registration time.

> [!hint]- Quick revision
>
> Ask which binding every callback reads and when it reads it. Delay the test until after the loop.
>
> **Search terms** · var, let, closure, loop binding, lexical environment
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures)
>
> [Related question JS-006](<02 - JavaScript Functions and receivers.md#js-006>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)

## JS-002

How do `var`, `let` and `const` differ in scope, redeclaration and initialization? Predict an early read of each inside a function and explain the temporal dead zone.

*Rank 6 · Bindings and closures · Explain · Easy*

> [!success]- Interview answer
>
> Inside a function var belongs to the function scope and starts initialized to undefined. Let and const belong to their block. Their bindings exist from block entry but are uninitialized until their declarations execute. Reading them during that temporal dead zone throws ReferenceError. Let permits reassignment. Const needs an initializer in an ordinary declaration and prevents rebinding. An object held by a const binding can still change.

> [!example]- Reasoning and worked example
>
> **Separate binding creation from assignment.** The functions below run before and after the declarations in the same scope.
>
> ~~~js
> function inspect() {
>   function read(fn) {
>     try { console.log(fn()); }
>     catch (error) { console.log(error.name); }
>   }
>   read(() => a);
>   read(() => b);
>   read(() => c);
>   var a = 1;
>   let b = 2;
>   const c = {value: 3};
>   c.value++;
>   console.log(a, b, c.value);
> }
> inspect();
> ~~~
>
> **Expected:** `undefined`, `ReferenceError`, `ReferenceError`, `1 2 4`. The first read observes an existing initialized binding whose assignment has not run. The other two reads fail even though the variable names are known. The final mutation replaces a property without assigning a new object to c.

> [!question]- Interviewer follow-ups
>
> **Can I redeclare the same name?** Repeating var in the same function scope can be legal. Two lexical declarations of the same name in one scope fail during parsing. A conflicting var and lexical declaration in the same scope also fails.
>
> **What changes inside an if block?** A var binding can still be visible after the block. A let or const declared there stops being visible outside unless an enclosing binding has the same name.
>
> **Would a try block catch a duplicate declaration in that same script?** The script fails to parse before that try executes. Distinguish this syntax error from an early read at runtime.

> [!hint]- Quick revision
>
> Ask where the binding lives, when it is initialized and whether its value can be replaced.
>
> **Search terms** · var, let, const, hoisting, temporal dead zone
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let)
>
> [Related question JS-001](<01 - JavaScript Bindings and closures.md#js-001>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)

## JS-003

Build a counter factory with private state and independent instances. Which variables survive after the factory returns, and how could a closure retain too much data?

*Rank 19 · Bindings and closures · Design · Medium*

> [!success]- Interview answer
>
> Each factory call creates its own lexical environment. I’d keep count in that environment and return functions that can read and update it. The returned functions share that binding within an instance. Other instances have separate bindings. A reachable callback can keep captured data alive after the factory returns. If a handler only needs an ID, I’d capture that small value instead of a large response object.

> [!example]- Reasoning and worked example
>
> **Test independence after extracting a function.** The method below reads count through its closure. It does not use a dynamic receiver.
>
> ~~~js
> function counter(start = 0) {
>   let count = start;
>   return {
>     next() { return ++count; },
>     read() { return count; }
>   };
> }
> const a = counter();
> const b = counter(10);
> const step = a.next;
> console.log(step(), a.next(), a.read());
> console.log(b.read(), b.next(), a.read());
> console.log(Object.hasOwn(a, "count"));
> ~~~
>
> **Expected:** `1 2 2`, `10 11 2`, `false`. Step and a.next update the same count. B’s updates affect a different binding. There is no public count property to overwrite. The implementation retains the state needed by reachable closures without exposing the entire activation as a public object.

> [!question]- Interviewer follow-ups
>
> **When can the first count be collected?** Once no reachable code or object still needs that environment. Dropping a alone is insufficient while step remains reachable.
>
> **How could a small callback retain a large payload?** A long-lived listener reading payload.id can retain payload. Extract the ID before constructing the listener and detach it when the owner is disposed.
>
> **When would you prefer a class?** When many instances should share prototype methods and expose a clear type. Private fields can enforce class-level encapsulation while a factory is convenient for a small group of closures.

> [!hint]- Quick revision
>
> Identify the captured binding and every owner keeping the function reachable. Test two instances and a detached callback.
>
> **Search terms** · private state, closure lifetime, lexical scope, retention
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures)
>
> [Related question JS-001](<01 - JavaScript Bindings and closures.md#js-001>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)

## JS-004

An outer variable has a value, but reading it at the start of an inner block throws before a same-named `let` declaration. Why? Does `typeof` always protect the read?

*Rank 30 · Bindings and closures · Trace · Medium*

> [!success]- Interview answer
>
> The inner declaration shadows the outer binding from the beginning of its block. Name resolution finds that local binding even before execution reaches its initializer. It is still in the temporal dead zone, so reading it throws ReferenceError. Typeof has special behavior for an unresolvable name, but an existing uninitialized lexical binding is a different case. Typeof throws there too.

> [!example]- Reasoning and worked example
>
> **Distinguish three kinds of absence.** A missing name, a missing property and a declared but uninitialized variable are different situations.
>
> ~~~js
> const statusText = "outer";
> {
>   try { console.log(statusText); }
>   catch (error) { console.log(error.name); }
>   try { console.log(typeof statusText); }
>   catch (error) { console.log(error.name); }
>   let statusText = "inner";
>   console.log(statusText);
> }
> console.log(statusText);
> console.log(typeof noSuchLibraryBinding, typeof ({}).missing);
> ~~~
>
> **Expected:** `ReferenceError`, `ReferenceError`, `inner`, `outer`, `undefined undefined`. Both failed reads resolved the inner binding. After block exit the outer binding is visible again. The last line assumes no declaration for noSuchLibraryBinding in this environment.

> [!question]- Interviewer follow-ups
>
> **Can I initialize the inner name using let x = x?** The right-hand read resolves to the same uninitialized binding. Use a distinct name for the outer value.
>
> **What if a closure appears before the declaration?** Creating the closure need not read the variable. Calling it after initialization works. The moment of access matters.
>
> **Does optional chaining rescue an undeclared root?** No. Resolving an undeclared identifier can fail before optional chaining operates. Use a known object such as globalThis for optional host capabilities.

> [!hint]- Quick revision
>
> Resolve the name first. Then ask whether the binding is initialized. Typeof only treats truly unresolvable names specially.
>
> **Search terms** · shadowing, typeof, unresolvable reference, temporal dead zone
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof)
>
> [Related question JS-002](<01 - JavaScript Bindings and closures.md#js-002>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)

## JS-005

Why can I call one function before its declaration but get an error calling a function expression assigned to `var` or `const` at the same point?

*Rank 41 · Bindings and closures · Compare · Medium*

> [!success]- Interview answer
>
> An ordinary function declaration in a function body is initialized with its function object before the body’s statements execute. With a function expression the right-hand side runs only when execution reaches it. An early read of the var binding returns undefined and calling that throws TypeError. A const binding exists but is still uninitialized, so the early read itself throws ReferenceError.

> [!example]- Reasoning and worked example
>
> **Ask where each attempt fails.** Keep the declarations at function-body level to avoid historical differences in block-level function declarations.
>
> ~~~js
> function demo() {
>   console.log(declared());
>   try { viaVar(); }
>   catch (e) { console.log(e.name); }
>   try { viaConst(); }
>   catch (e) { console.log(e.name); }
>
>   function declared() { return "ready"; }
>   var viaVar = function () { return "var"; };
>   const viaConst = () => "const";
>   console.log(viaVar(), viaConst());
> }
> demo();
> ~~~
>
> **Expected:** `ready`, `TypeError`, `ReferenceError`, `var const`. Swapping the arrow for an ordinary function expression on the const line leaves the early failure unchanged. The binding’s initialization time determines that result.

> [!question]- Interviewer follow-ups
>
> **Does a named function expression place its name in the surrounding scope?** The expression’s own name is available inside its body for recursion. The surrounding code uses the variable holding the expression.
>
> **Can a hoisted function still fail before a later declaration?** Yes. Calling it early can cause its body to read a lexical value that has not yet initialized. The function being available says nothing about its dependencies.
>
> **How would you make startup order clearer?** Finish configuration and dependency initialization before calling the entry point. Avoid relying on a distant declaration when initialization has side effects.

> [!hint]- Quick revision
>
> Check whether the binding can be read, then whether the value is callable, then whether its dependencies are ready.
>
> **Search terms** · function declaration, expression, hoisting, TypeError, ReferenceError
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions)
>
> [Related question JS-002](<01 - JavaScript Bindings and closures.md#js-002>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)
