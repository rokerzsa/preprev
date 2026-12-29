# TypeScript · Unions and narrowing

[TypeScript interview index](<00 - TypeScript Interview Index.md>)

[Rank 3 · TS-022](#ts-022) · [Rank 10 · TS-025](#ts-025) · [Rank 16 · TS-010](#ts-010) · [Rank 19 · TS-024](#ts-024) · [Rank 26 · TS-033](#ts-033) · [Rank 39 · TS-048](#ts-048)

## TS-022

A request state uses `loading`, `error` and `data` booleans. Show how contradictory states can arise and redesign it as a discriminated union.

*Rank 3 · Unions and narrowing · Design · Medium*

> [!success]- Interview answer
>
> Three independent booleans admit combinations the product may not support, such as loading and failed with no data. A discriminated union represents one explicit state at a time and ties each state to the fields it requires. I use a literal tag such as status, then switch on it so the compiler narrows available fields. If stale data is allowed during refresh, I model that as an explicit state rather than relying on an accidental boolean combination.

> [!example]- Reasoning and worked example
>
> **Encode the product's allowed states.** The old shape can claim loading and error simultaneously. The union makes each branch carry only its valid fields.
>
> ~~~ts
> type RequestState<T> =
>   | {status: "idle"}
>   | {status: "loading"}
>   | {status: "success"; data: T}
>   | {status: "failure"; message: string};
> function assertNever(value: never): never { throw new Error(String(value)); }
> function describe<T>(state: RequestState<T>): string {
>   switch (state.status) {
>     case "idle": return "waiting";
>     case "loading": return "loading";
>     case "success": return "loaded";
>     case "failure": return state.message;
>     default: return assertNever(state);
>   }
> }
> const state: RequestState<number> = {status: "failure", message: "offline"};
> console.log(describe(state));
> // @ts-expect-error failure requires a message, not success data
> const invalid: RequestState<number> = {status: "failure", data: 9};
> ~~~
>
> **Expected:** `offline`. The negative assignment is rejected because failure requires message. If a new status is added, an exhaustive helper can make every consumer revisit its decision.

> [!question]- Interviewer follow-ups
>
> **What about refreshing while old data remains visible?** Add a refreshing variant with data and its own rules. Do not make data optional on every state if only one state supports it.
>
> **Can I use `in` instead of the status tag?** Sometimes, but a stable literal discriminant is clearer when variants may share optional fields.
>
> **What happens when a new state is added?** Consumers with exhaustive handling should fail compilation until they decide what the new state means.

> [!hint]- Quick revision
>
> Replace independent flags with a tagged union. Tie required data to each variant. Model stale data only if it is a real product state.
>
> **Search terms** · discriminated union, impossible states, literal tag, exhaustive handling
>
> [TypeScript narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)
>
> [Related question TS-010](<02 TypeScript Unions and narrowing.md#ts-010>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)

## TS-025

Write a type guard for an API response that is either `{ok: true, value}` or `{ok: false, error}`. What can go wrong if the guard lies?

*Rank 10 · Unions and narrowing · Code · Hard*

> [!success]- Interview answer
>
> A type predicate is a runtime function whose true result tells TypeScript that a value has a particular type. The implementation must inspect every fact the claimed type relies on. If it checks only a tag and ignores a required payload, the compiler may permit a property read that fails at runtime. For external data I would validate shape and field types, or use a schema validator, then keep the predicate small and test positive and negative cases.

> [!example]- Reasoning and worked example
>
> **Narrow unknown data only after checking both branches.** The tag selects the required payload shape.
>
> ~~~ts
> type Reply = {ok: true; value: {id: number}} | {ok: false; error: string};
> function isReply(input: unknown): input is Reply {
>   if (typeof input !== "object" || input === null || !("ok" in input)) return false;
>   if (input.ok === true) {
>     if (!("value" in input)) return false;
>     const {value} = input;
>     return typeof value === "object" && value !== null &&
>       "id" in value && typeof value.id === "number";
>   }
>   return input.ok === false && "error" in input && typeof input.error === "string";
> }
> const input: unknown = {ok: true, value: {id: 8}};
> if (isReply(input)) console.log(input.ok ? input.value.id : input.error);
> console.log(isReply({ok: true, value: {id: "bad"}}));
> ~~~
>
> **Expected:** `8`, `false`. The predicate checks the variant tag and payload. A guard that returned true for the malformed second value would make static narrowing unsound.

> [!question]- Interviewer follow-ups
>
> **Why check the object before using in?** The right-hand side must be an object. After the presence check, TypeScript lets you inspect the property while its value is still unknown.
>
> **Could the payload contain extra fields?** This guard allows them. If unknown keys are unsafe or forbidden by the contract, validate them explicitly.
>
> **When would you use a schema library?** When many nested contracts, transformations or useful error paths justify sharing a well-tested runtime schema. Static types alone cannot validate network bytes.

> [!hint]- Quick revision
>
> Predicate true means every required property is safe to use. Check shape and value types. A lying guard moves a compiler error into production.
>
> **Search terms** · type predicate, user-defined guard, unknown, runtime schema, unsound assertion
>
> [TypeScript narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)
>
> [Related question TS-003](<06 TypeScript Runtime boundaries and validation.md#ts-003>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)

## TS-010

What does `never` mean in a union? Use it to make a switch over a state union report a compile-time error when a new state is added.

*Rank 16 · Unions and narrowing · Explain · Easy*

> [!success]- Interview answer
>
> Never is the bottom type: no value can be assigned to it. After control-flow narrowing, a fully handled union leaves no possible member, so the remaining value has type never. Passing that value to an assertNever helper makes the switch exhaustive. If a later developer adds another variant, the default branch now receives that variant and compilation reports that it is not assignable to never.

> [!example]- Reasoning and worked example
>
> **Make the compiler guard the new branch.** Add a variant to Mode and the final call stops compiling until the switch handles it.
>
> ~~~ts
> type Mode = {kind: "view"} | {kind: "edit"};
> function assertNever(value: never): never {
>   throw new Error("Unhandled " + JSON.stringify(value));
> }
> function title(mode: Mode): string {
>   switch (mode.kind) {
>     case "view": return "Read";
>     case "edit": return "Change";
>     default: return assertNever(mode);
>   }
> }
> console.log(title({kind: "edit"}));
> ~~~
>
> **Expected:** `Change`. Both current cases narrow mode completely. Adding `{kind: "preview"}` to Mode makes the default argument incompatible with never until preview receives a deliberate result.

> [!question]- Interviewer follow-ups
>
> **Can an empty array be inferred as never[]?** In some contexts an empty array has a narrow element type that can cause surprising mutation errors. Give it the intended element type when inference has no evidence.
>
> **Is never the same as void?** No. Void permits a function to finish without a useful returned value. Never means the function does not return normally.
>
> **Will a default branch always prove exhaustiveness?** No. If the branch just returns a string, the compiler may not connect it to missing variants. The never parameter is the check.

> [!hint]- Quick revision
>
> Never is impossible. Narrow the union to nothing, then pass the leftover to a never helper.
>
> **Search terms** · never, bottom type, exhaustive switch, assertNever, control-flow analysis
>
> [TypeScript narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)
>
> [Related question TS-022](<02 TypeScript Unions and narrowing.md#ts-022>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)

## TS-024

Narrow a `string | number | Date` using `typeof` and `instanceof`. Why does `typeof value === "object"` still include null?

*Rank 19 · Unions and narrowing · Code · Medium*

> [!success]- Interview answer
>
> Typeof distinguishes the primitive string and number cases. Instanceof can recognize a Date instance in the current realm. JavaScript has the historical result typeof null === "object", so an object check alone does not exclude null. I check null explicitly before using object members and remember that instanceof may not work across realms or serialization boundaries.

> [!example]- Reasoning and worked example
>
> **Use the runtime check that matches each member.** Handle null before treating an object as a Date.
>
> ~~~ts
> function describe(value: string | number | Date | null): string {
>   if (value === null) return "none";
>   if (typeof value === "string") return value.toUpperCase();
>   if (typeof value === "number") return value.toFixed(0);
>   if (value instanceof Date) return value.toISOString().slice(0, 10);
>   return "unreachable";
> }
> console.log(typeof null);
> console.log(describe(new Date("2020-01-02T00:00:00Z")));
> ~~~
>
> **Expected:** `object`, `2020-01-02`. The first line is a JavaScript quirk. The Date check narrows the remaining non-null object.

> [!question]- Interviewer follow-ups
>
> **What is the cross-realm issue?** A Date created in another browser frame may have a different constructor identity, so instanceof Date can be false even if it represents a date.
>
> **Can a type guard validate a serialized date?** Yes. Check that the input is a string and parse it with a clear invalid-date policy.
>
> **Is typeof enough to distinguish arrays?** No. Arrays also report object. Use Array.isArray where array shape matters.

> [!hint]- Quick revision
>
> typeof for primitives. Exclude null explicitly. instanceof is realm-sensitive. Arrays need Array.isArray.
>
> **Search terms** · typeof null, instanceof, realm, Array.isArray, narrowing
>
> [TypeScript narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)
>
> [Related question TS-048](<02 TypeScript Unions and narrowing.md#ts-048>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)

## TS-033

Implement a `Result<T, E>` union and a helper that maps only successful values. How should errors pass through, and what does an exhaustive switch buy you?

*Rank 26 · Unions and narrowing · Code · Medium*

> [!success]- Interview answer
>
> A Result union makes success and failure explicit variants. map transforms the success payload while retaining the same error type and error value. It does not run for a failure. A discriminant lets the helper branch safely, and exhaustive handling can catch a new variant if the model grows. I would keep side effects out of map or document them clearly, as callers otherwise cannot reason about retry behavior.

> [!example]- Reasoning and worked example
>
> **Transform only the success payload and preserve failure information.**
>
> ~~~ts
> type Result<T, E> = {ok: true; value: T} | {ok: false; error: E};
> function mapResult<T, U, E>(result: Result<T, E>, map: (value: T) => U): Result<U, E> {
>   switch (result.ok) {
>     case true: return {ok: true, value: map(result.value)};
>     case false: return result;
>     default: return exhaustive(result);
>   }
> }
> function exhaustive(value: never): never { throw new Error("Unhandled result"); }
> const success = mapResult<number, string, string>({ok: true, value: 3}, n => String(n * 2));
> const failure = mapResult<number, string, string>({ok: false, error: "offline"}, n => String(n));
> console.log(success.ok ? success.value : "failed");
> console.log(failure.ok ? failure.value : failure.error);
> ~~~
>
> **Expected:** `6`, `offline`. The mapping runs on number only for success. The failure variant keeps its error and does not invoke the callback.

> [!question]- Interviewer follow-ups
>
> **Why use a union instead of throwing?** Expected domain outcomes become visible in the return type, while exceptions can represent unexpected failures.
>
> **What does exhaustive handling buy?** If a new result variant is added, a never check can make callers update their behavior before compilation succeeds.
>
> **Should map catch an exception thrown by its callback?** Not unless the API contract says so. Let it propagate or provide a separate mapping function that handles thrown failures.

> [!hint]- Quick revision
>
> Branch on ok. Map value only in success. Carry E through unchanged on failure.
>
> **Search terms** · Result type, discriminated union, map, error preservation, exhaustive switch
>
> [TypeScript narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)
>
> [Related question TS-022](<02 TypeScript Unions and narrowing.md#ts-022>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)

## TS-048

A value has type `Fish | Bird`. How does the `in` operator narrow it, and what changes if a property is optional on both variants?

*Rank 39 · Unions and narrowing · Code · Medium*

> [!success]- Interview answer
>
> The in operator checks whether a property exists on an object and can narrow a union when that property separates members. If both members declare the property as optional, presence does not distinguish them: either member may have it, and either may omit it. I prefer a required literal discriminant where the domain supports one. Use in only when the runtime property layout reliably expresses the variant.

> [!example]- Reasoning and worked example
>
> **A unique property gives a useful branch; a shared optional property does not.**
>
> ~~~ts
> type Fish = {kind: "fish"; swim: () => string};
> type Bird = {kind: "bird"; fly: () => string};
> function move(value: Fish | Bird): string {
>   return "swim" in value ? value.swim() : value.fly();
> }
> type A = {swim?: () => string; fin: number};
> type B = {swim?: () => string; wing: number};
> function unclear(value: A | B): number {
>   if ("swim" in value) {
>     // @ts-expect-error an optional swim field does not identify A
>     return value.fin;
>   }
>   return 0;
> }
> console.log(move({kind: "bird", fly: () => "air"}));
> ~~~
>
> **Expected:** `air`. Fish and Bird have distinct required shapes. In unclear, the optional property can appear on either member, so the in check cannot prove that fin exists.

> [!question]- Interviewer follow-ups
>
> **Does in check own properties only?** No. It also searches the prototype chain. Use an own-property check when inherited members are not part of the contract.
>
> **Can a missing property still leave both types possible?** Yes. If both variants make it optional, the false branch may also retain both.
>
> **What is clearer than a property-presence check?** A required literal tag such as kind: "fish" or kind: "bird".

> [!hint]- Quick revision
>
> In narrows on presence. Optional on both sides means presence does not identify a side. Prefer a required tag.
>
> **Search terms** · in operator, optional property, union narrowing, discriminant, own property
>
> [TypeScript narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)
>
> [Related question TS-024](<02 TypeScript Unions and narrowing.md#ts-024>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)
