# JavaScript · Arrays and iteration

[JavaScript interview index](<00 - JavaScript Interview Index.md>)

[Rank 15 · JS-021](#js-021) · [Rank 23 · JS-022](#js-022) · [Rank 31 · JS-023](#js-023) · [Rank 38 · JS-024](#js-024) · [Rank 44 · JS-025](#js-025)

## JS-021

Given line items, when would you choose `map`, `filter`, `reduce` or `forEach`? Produce a total for active rows and explain empty input and mutation risks.

*Rank 15 · Arrays and iteration · Compare · Easy*

> [!success]- Interview answer
>
> I’d use filter to select active rows, map to transform each selected row and reduce to combine values into one result. ForEach is for side effects where the callback’s return value isn’t needed. For a total I’d give reduce an initial zero so an empty selection has a defined result. I’d avoid mutating the row objects inside callbacks because a new array can still contain references to the original items.

> [!example]- Reasoning and worked example
>
> **Start with integer cents and validated quantities.** A readable pipeline makes the filtering and calculation rules visible. A single reduction can avoid the intermediate arrays when input volume warrants it.
>
> ~~~js
> const rows = [
>   {active: true, cents: 30, qty: 2},
>   {active: false, cents: 90, qty: 1},
>   {active: true, cents: 5, qty: 1}
> ];
> function total(items) {
>   return items.filter(row => row.active)
>     .map(row => row.cents * row.qty)
>     .reduce((sum, value) => sum + value, 0);
> }
> console.log(total(rows), total([]));
> console.log(rows.forEach(row => row.cents));
> const sparse = [2, , 4];
> console.log(sparse.map(n => n * 2).length, sparse.filter(() => true).length);
> ~~~
>
> **Expected:** `65 0`, `undefined`, `3 2`. The inactive 90 is excluded. ForEach ignores the computed values. In this ordinary sparse array the missing index is skipped. Map preserves its position as a hole and filter compacts the selected values. The main pipeline is linear with linear intermediate storage in the worst case.

> [!question]- Interviewer follow-ups
>
> **What happens without the initial zero?** Reduce uses the first present element as the initial accumulator. With no present elements and no initial value it throws TypeError.
>
> **Can I stop forEach when I find one match?** A return only exits that callback. Use find, some or a loop with break for early termination.
>
> **Would map with an async callback return finished values?** It returns an array of promises. Decide whether to await all, collect individual failures or limit concurrency before starting the work.

> [!hint]- Quick revision
>
> Select, transform and combine are different operations. Define the empty result and inspect what each method returns.
>
> **Search terms** · map, filter, reduce, forEach, sparse arrays, initial value
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce)
>
> [Related question JS-027](<06 - JavaScript Promises and scheduling.md#js-027>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)

## JS-022

Deduplicate a list of updates by ID so the newest payload wins but the first position is retained. Compare Map, Set and a plain object for this job.

*Rank 23 · Arrays and iteration · Code · Medium*

> [!success]- Interview answer
>
> I’d scan once and store each row under its ID in a Map. The first set establishes the key’s position. Setting an existing key replaces its value without moving it. Spreading map.values then gives first-seen order with the latest payload. A Set of objects compares identity, so different object instances with matching IDs can both survive. I’d define whether number and string IDs are distinct at the input boundary.

> [!example]- Reasoning and worked example
>
> **Use an input that reveals key conversion.** The numeric ID 2 and text ID "2" are deliberately separate.
>
> ~~~js
> function latest(rows) {
>   const byId = new Map();
>   for (const row of rows) byId.set(row.id, row);
>   return [...byId.values()];
> }
> const rows = [
>   {id: 2, text: "first"}, {id: 1, text: "middle"},
>   {id: 2, text: "last"}, {id: "2", text: "text key"}
> ];
> console.log(latest(rows).map(x => x.text).join("|"));
> console.log(new Set(rows).size);
> console.log(Object.keys(Object.fromEntries(rows.map(x => [x.id, x.text]))).join(","));
> console.log(latest([]).length);
> ~~~
>
> **Expected:** `last|middle|text key`, `4`, `1,2`, `0`. The plain object converts the numeric keys to strings and enumerates integer-index keys in ascending order. The Map keeps the two forms separate. On common hash-based implementations expect linear total time and O(u) additional storage for u distinct IDs. The language requires average sublinear access without prescribing a particular hash table.

> [!question]- Interviewer follow-ups
>
> **What if I need last occurrence order?** Delete an existing key before setting it again. That moves it to the end.
>
> **What if latest means newest timestamp?** Compare a version or timestamp before overwriting, with a documented tie breaker. Arrival order alone can replace a new record with an old one.
>
> **Does the returned array isolate callers from changes?** Only the array is new. It contains the same row objects. Snapshot the relevant fields if the caller needs independent ownership.

> [!hint]- Quick revision
>
> Choose the identity, the winning value and the ordering rule independently. Test mixed ID types and repeated object instances.
>
> **Search terms** · Map, Set, deduplication, insertion order, object keys
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map)
>
> [Related question JS-011](<03 - JavaScript Values and equality.md#js-011>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)

## JS-023

Sort products by ascending price, missing prices last and original order for ties. How do you avoid changing the caller’s array and keep the comparator consistent?

*Rank 31 · Arrays and iteration · Code · Medium*

> [!success]- Interview answer
>
> I’d use toSorted to return a new array or spread into a copy before calling sort on older runtimes. I’d define missing as null or undefined and validate that all other prices are finite numbers. Compare missingness first, then compare present prices numerically. Returning zero for equal prices and for two missing prices lets a stable sort retain their original order. The original product objects are still shared.

> [!example]- Reasoning and worked example
>
> **Give the comparator edge cases.** Test a free product, prices 2 and 10, two ties and both forms of absence.
>
> ~~~js
> const products = [
>   {id: "A", price: 10}, {id: "B"}, {id: "C", price: 2},
>   {id: "D", price: 2}, {id: "E", price: null}, {id: "F", price: 0}
> ];
> function compare(a, b) {
>   const left = a.price == null, right = b.price == null;
>   if (left || right) return Number(left) - Number(right);
>   return a.price - b.price;
> }
> const sorted = products.toSorted(compare);
> console.log(sorted.map(p => p.id).join(""));
> console.log(products.map(p => p.id).join(""));
> console.log(sorted[0] === products[5]);
> ~~~
>
> **Expected:** `FCDABE`, `ABCDEF`, `true`. C remains before D, and B before E. The intentional loose comparison with null covers both nullish price states. Numeric subtraction avoids string order. The new array occupies linear extra space. The implementation determines the sorting algorithm and its time and auxiliary space costs.

> [!question]- Interviewer follow-ups
>
> **Why not compare with a.price > b.price?** That returns only zero or one after conversion. It cannot consistently indicate that the first value belongs before the second. A comparator needs a negative, zero or positive result with consistent ordering.
>
> **Does sort protect my original array?** It sorts in place, even if you assign its return value to another variable. Copy first or use toSorted.
>
> **What if prices sometimes arrive as strings?** Normalize and validate before sorting. Decide whether blanks are missing and reject non-finite values instead of allowing NaN to behave like an accidental tie.

> [!hint]- Quick revision
>
> Specify missingness, numeric order and ties independently. Test both the returned order and the caller’s original order.
>
> **Search terms** · toSorted, stable sort, comparator, numeric order, missing prices
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/toSorted)
>
> [Related question JS-021](<05 - JavaScript Arrays and iteration.md#js-021>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)

## JS-024

Compare `for...in`, `for...of` and `Object.keys` on an array with a hole and an extra property. How do inherited enumerable properties change the result?

*Rank 38 · Arrays and iteration · Trace · Medium*

> [!success]- Interview answer
>
> For-in enumerates enumerable string property names including inherited ones. Object.keys returns own enumerable string keys. Neither lists a missing index unless there’s an applicable inherited key for for-in. For-of on a normal array uses its values iterator, which visits numeric positions up to the array length. A hole normally yields undefined. Extra named properties do not become elements just because they’re enumerable.

> [!example]- Reasoning and worked example
>
> **Add an inherited property without changing the global array prototype.** Assume no inherited numeric property at index one.
>
> ~~~js
> const values = ["A", , "C"];
> values.extra = 7;
> const parent = Object.create(Array.prototype);
> parent.source = "test";
> Object.setPrototypeOf(values, parent);
> const names = [];
> for (const key in values) names.push(key);
> console.log(names.join(","));
> console.log(Object.keys(values).join(","));
> const result = [];
> for (const value of values) result.push(String(value));
> console.log(result.join(","));
> console.log(Object.hasOwn(values, 1), values.length);
> ~~~
>
> **Expected:** `0,2,extra,source`, `0,2,extra`, `A,undefined,C`, `false 3`. The prototype change is for this isolated demonstration. A hole is different from explicitly storing undefined. In the latter case index one appears among own keys.

> [!question]- Interviewer follow-ups
>
> **Does for-of require a numeric length?** The general mechanism uses Symbol.iterator. A custom iterable can produce values without a length property. Arrays supply their own specific iteration behavior.
>
> **What if the prototype has a value at index one?** Looking up that index can find the inherited value. A sparse array need not always yield undefined at a missing own position.
>
> **How do I include symbol keys?** Reflect.ownKeys returns all own string and symbol keys, including nonenumerable ones. Filter descriptors if only enumerable properties should be copied.

> [!hint]- Quick revision
>
> Distinguish property names, own membership and iterator values. Test a hole separately from explicit undefined.
>
> **Search terms** · enumeration, for in, for of, Object.keys, sparse arrays, inherited keys
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...in)
>
> [Related question JS-021](<05 - JavaScript Arrays and iteration.md#js-021>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)

## JS-025

Implement a lazy sequence that yields pages of at most two items from an iterable. What happens if a caller breaks early or tries a second pass?

*Rank 44 · Arrays and iteration · Code · Medium*

> [!success]- Interview answer
>
> I’d write a generator that pulls items only when the caller asks for the next page. Accumulate up to two, yield the current array and create a fresh one for subsequent values. Emit a final nonempty partial page after exhaustion. Breaking out of a for-of loop normally closes a generator through its return method, which lets finally run. Replaying requires a fresh generator over a source that can supply the items again.

> [!example]- Reasoning and worked example
>
> **Observe the source during early exit.** The generator forwards closing through the inner for-of loop.
>
> ~~~js
> function* pages(source) {
>   let page = [];
>   for (const item of source) {
>     page.push(item);
>     if (page.length === 2) {
>       yield page;
>       page = [];
>     }
>   }
>   if (page.length) yield page;
> }
> function* source() {
>   try { yield 1; yield 2; yield 3; }
>   finally { console.log("closed"); }
> }
> const first = pages(source());
> for (const page of first) {
>   console.log(page.join(","));
>   break;
> }
> console.log(first.next().done);
> console.log(JSON.stringify([...pages([1, 2, 3])]));
> console.log([...pages([])].length);
> ~~~
>
> **Expected:** `1,2`, `closed`, `true`, `[[1,2],[3]]`, `0`. The early exit closes the active inner generator and no third item is requested. The fresh array example demonstrates the partial page. The generator holds at most one working page. A caller retaining every result still uses linear space.

> [!question]- Interviewer follow-ups
>
> **Why replace the page array instead of resetting its length?** A caller may retain a yielded array. Mutating it later would silently change earlier results.
>
> **What if the caller only invokes next once and drops the iterator?** Do not rely on deterministic cleanup from abandonment. Explicitly call return when required or use a scoped consumer that closes it.
>
> **What changes for a remote paginated API?** Use an async generator and for-await-of, pass an abort signal to each request, and decide who owns cursor cleanup and partial failures.

> [!hint]- Quick revision
>
> Produce only on demand. Test an odd count, empty input, retained pages and early exit.
>
> **Search terms** · generator, iterator, yield, early return, batching
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/function*)
>
> [Related question JS-030](<06 - JavaScript Promises and scheduling.md#js-030>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)
