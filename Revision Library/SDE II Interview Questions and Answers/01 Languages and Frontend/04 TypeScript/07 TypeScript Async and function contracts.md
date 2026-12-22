# TypeScript · Async and function contracts

[TypeScript interview index](<00 - TypeScript Interview Index.md>) · [Rank 31 · TS-039](#ts-039) · [Rank 46 · TS-021](#ts-021)

[Rank 31 · TS-039](#ts-039) · [Rank 46 · TS-021](#ts-021)

## TS-039

A callback narrows `event` to one union case and then reads it inside a closure. Why can control-flow analysis lose the narrowing after mutation? How can you preserve a stable local?

*Rank 31 · Async and function contracts · Debug · Medium*

> [!success]- Interview answer
>
> Narrowing is based on what the compiler can establish along a control-flow path. A mutable variable or object can change through another alias, and a delayed callback may run after that change. I capture the needed primitive or immutable snapshot before scheduling the callback, or use a readonly contract where appropriate. This avoids relying on a narrowed property of an object whose state may later change.

> [!example]- Reasoning and worked example
>
> **Capture the stable text while the discriminant proves it exists.** The queued callback no longer needs to inspect the mutable union object.
>
> ~~~ts
> type NoticeEvent = {kind: "message"; text: string} | {kind: "closed"};
> const tasks: Array<() => void> = [];
> function schedule(event: NoticeEvent): void {
>   if (event.kind === "message") {
>     const stableText = event.text;
>     tasks.push(() => console.log(stableText));
>   }
> }
> schedule({kind: "message", text: "saved"});
> tasks[0]!();
> ~~~
>
> **Expected:** `saved`. The callback closes over a stable string. If it instead depended on a mutable shared event, a later assignment could make the original narrowed property unavailable or change its meaning.

> [!question]- Interviewer follow-ups
>
> **Does const make the event object immutable?** No. It prevents rebinding the local variable, not mutation through another reference.
>
> **Would Readonly<Event> solve every aliasing case?** It prevents writes through that view, but another mutable alias can still change the same object.
>
> **When is copying too expensive?** Copy only the small values needed after the callback, or design ownership so the object cannot be concurrently changed.

> [!hint]- Quick revision
>
> Narrowing is a path fact, not a lock. Capture stable fields before a delayed callback or mutation boundary.
>
> **Search terms** · control-flow analysis, closure narrowing, mutable alias, stable local, readonly
>
> [TypeScript narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)
>
> [Related question TS-027](<04 TypeScript Inference and API design.md#ts-027>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)

## TS-021

An async function returns `Promise<void>` while a wrapper promises `Promise<Result>`. How do `Promise<T>`, `Awaited<T>` and an `async` return annotation constrain the implementation?

*Rank 46 · Async and function contracts · Debug · Medium*

> [!success]- Interview answer
>
> Promise<T> describes the eventual fulfillment value, and an async function wraps returned values in a promise. Awaited<T> describes the value after recursively awaiting a promise-like type. If a wrapper promises Promise<Result>, returning a void-producing operation does not satisfy that contract. I would await or return the operation that produces Result, or change the public signature if the caller truly needs only completion.

> [!example]- Reasoning and worked example
>
> **Carry the operation's result through the asynchronous wrapper.**
>
> ~~~ts
> type Result = {saved: boolean};
> async function persist(): Promise<Result> { return {saved: true}; }
> async function run(): Promise<Result> {
>   return await persist();
> }
> type Value = Awaited<ReturnType<typeof run>>;
> const completed: Value = {saved: true};
> run().then(result => console.log(result.saved));
> ~~~
>
> **Expected:** `true`. The promise is Promise<Result>, while Awaited<ReturnType<typeof run>> is Result. An async function that only calls a void operation cannot truthfully claim this result.

> [!question]- Interviewer follow-ups
>
> **Is return await always needed?** No. Returning the promise directly often preserves the result. Await is useful when local error handling or cleanup must happen before returning.
>
> **What does an async function that returns nothing produce?** Promise<void>, not a bare void at runtime.
>
> **Can a type annotation create a missing value?** No. It checks the implementation but does not manufacture a Result.

> [!hint]- Quick revision
>
> Promise<T> is pending T. Awaited unwraps. Async annotations must match the value actually returned.
>
> **Search terms** · Promise, Awaited, async return type, Promise<void>, result propagation
>
> [TypeScript utility types](https://www.typescriptlang.org/docs/handbook/utility-types.html)
>
> [Related question TS-012](<05 TypeScript Type construction and transformations.md#ts-012>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)
