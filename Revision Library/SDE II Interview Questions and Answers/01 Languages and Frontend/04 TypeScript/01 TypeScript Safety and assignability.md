# TypeScript · Safety and assignability

[TypeScript interview index](<00 - TypeScript Interview Index.md>)

[Rank 1 · TS-005](#ts-005) · [Rank 2 · TS-011](#ts-011) · [Rank 8 · TS-015](#ts-015) · [Rank 9 · TS-031](#ts-031) · [Rank 28 · TS-036](#ts-036) · [Rank 36 · TS-044](#ts-044) · [Rank 41 · TS-050](#ts-050)

## TS-005

What is the difference between `any`, `unknown` and `never`? An untrusted response is assigned to `any`. Show one bug that compiles and how you would narrow the value safely.

*Rank 1 · Safety and assignability · Compare · Easy*

> [!success]- Interview answer
>
> `any` opts out of checking and lets unsafe operations spread. `unknown` can hold any value, but code must narrow it before use. `never` has no possible values and marks a branch that cannot happen, such as a completed exhaustive switch. I would accept external data as unknown, validate its shape, and only then use it as a User. I reserve any for a very small interop boundary with a clear reason.

> [!example]- Reasoning and worked example
>
> **Keep uncertainty at the boundary.** Both functions receive the same untrusted value. The unchecked path can fail at runtime; the second establishes facts before reading fields.
>
> ~~~ts
> type User = { id: number; name: string };
> const fromJson: unknown = JSON.parse('{"id":7,"name":"Ari"}');
> function isUser(value: unknown): value is User {
>   return typeof value === "object" && value !== null &&
>     "id" in value && typeof value.id === "number" &&
>     "name" in value && typeof value.name === "string";
> }
> if (isUser(fromJson)) console.log(fromJson.id, fromJson.name);
> const unchecked: any = {name: 42};
> try { unchecked.name.toUpperCase(); }
> catch (e) { console.log(e instanceof TypeError); }
> console.log(isUser({id: "7", name: "Ari"}));
> ~~~
>
> **Expected:** `7 Ari`, `true`, `false`. The unchecked method call compiles and throws TypeError. The object and field checks run in JavaScript. The predicate tells TypeScript what those checks prove. A type assertion such as `fromJson as User` changes the type the compiler sees and performs no runtime validation.

> [!question]- Interviewer follow-ups
>
> **Can unknown be assigned to string?** Not until a runtime check or a trusted validation function narrows it. The type system makes that uncertainty visible.
>
> **Can I return never from a function that throws?** Yes. A function that cannot return normally has return type never, which helps callers understand control flow.
>
> **Is any always wrong?** No. It can bridge an untyped library temporarily, but I would localize it and replace it with a declaration or a runtime checked boundary.

> [!hint]- Quick revision
>
> Top type: unknown. Escape hatch: any. Impossible value or exhausted branch: never. Validate before trusting external data.
>
> **Search terms** · any, unknown, never, narrowing, runtime validation
>
> [TypeScript everyday types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> [Related question TS-003](<06 TypeScript Runtime boundaries and validation.md#ts-003>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)

## TS-011

When would you use an `interface` versus a `type` alias for an object contract? Which can describe a union, and how do you choose an extension strategy that keeps a public API stable?

*Rank 2 · Safety and assignability · Compare · Medium*

> [!success]- Interview answer
>
> Both can describe object shapes and both are checked structurally. An interface is convenient for an extendable object contract and can participate in declaration merging. A type alias can name a union, tuple, primitive or mapped type as well as an object. I choose the form that communicates the API's intended extension points. Declaration merging can help library augmentation, but accidental duplicate declarations can also change a public shape.

> [!example]- Reasoning and worked example
>
> **Use an interface for an extendable record and an alias for a union of outcomes.** A consumer can build on the first; a caller must narrow the second.
>
> ~~~ts
> interface Identified { id: string }
> interface User extends Identified { name: string }
> type Lookup = {found: true; user: User} | {found: false; reason: "missing"};
> function label(result: Lookup): string {
>   return result.found ? result.user.name : result.reason;
> }
> const user: User = {id: "u-7", name: "Ari"};
> console.log(label({found: true, user}), label({found: false, reason: "missing"}));
> ~~~
>
> **Expected:** `Ari missing`. The object forms overlap in what they can represent. The union needs a type alias, and its literal tag gives consumers a reliable branch to inspect.

> [!question]- Interviewer follow-ups
>
> **Does implements change runtime behavior?** No. It asks the compiler to check that a class satisfies a contract; JavaScript receives no interface object.
>
> **When is declaration merging useful?** A library can expose an intentional augmentation point, such as adding known properties to a global interface. I would document it and test the resulting public type.
>
> **Are interfaces nominal?** No. A compatible object can satisfy an interface without declaring implements. Private and protected class members are special cases that influence compatibility.

> [!hint]- Quick revision
>
> Both describe shapes. Alias can name unions. Interface supports declaration merging. Choose based on the intended extension contract.
>
> **Search terms** · interface, type alias, structural typing, declaration merging, extends
>
> [TypeScript everyday types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> [Related question TS-044](<01 TypeScript Safety and assignability.md#ts-044>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)

## TS-015

A fresh object literal with fields `id`, `name` and `debug` is passed to `User`. Why can excess property checking reject it even though TypeScript is structurally typed? When is a variable with the same fields assignable?

*Rank 8 · Safety and assignability · Debug · Medium*

> [!success]- Interview answer
>
> TypeScript is structurally typed, so a value with the required User members can usually be assigned even if it has extra properties. A fresh object literal gets an additional excess-property check that catches likely misspellings. This is not an exact-object guarantee: storing the object in a variable can make the ordinary structural assignment succeed. I would model intentional extension explicitly instead of adding a catch-all index signature just to silence a useful check.

> [!example]- Reasoning and worked example
>
> **Compare fresh and stored values.** The first assignment is deliberately rejected; the second only asks whether the required structure is present.
>
> ~~~ts
> type User = {id: string; name: string};
> // @ts-expect-error fresh literal likely has a misspelled field
> const direct: User = {id: "u-7", name: "Ari", debug: true};
> const extended = {id: "u-7", name: "Ari", debug: true};
> const accepted: User = extended;
> console.log(accepted.name, extended.debug);
> ~~~
>
> **Expected:** `Ari true`. The value has the required members. The fresh-literal check adds typo protection at the declaration site, but does not turn User into an exact object type.

> [!question]- Interviewer follow-ups
>
> **Does an index signature always fix this?** It accepts arbitrary keys and can weaken typo detection. Use it only when arbitrary keys are part of the domain.
>
> **How can I reject extra keys in a generic helper?** A helper can compare inferred keys with the allowed keys, but that adds API complexity and still cannot validate unknown runtime objects.
>
> **What if extra fields come from JSON?** Validate and project the fields the application accepts. Excess property checking applies to source code literals, not to network data at runtime.

> [!hint]- Quick revision
>
> Freshness adds typo detection. Structural assignment checks required members. Neither provides runtime validation or universal exactness.
>
> **Search terms** · structural typing, excess property check, fresh literal, index signature
>
> [TypeScript everyday types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> [Related question TS-011](<01 TypeScript Safety and assignability.md#ts-011>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)

## TS-031

Under `strictNullChecks`, how do you model an optional field, a required field that may be undefined, and a field that may be null? What changes with `exactOptionalPropertyTypes`?

*Rank 9 · Safety and assignability · Debug · Medium*

> [!success]- Interview answer
>
> An optional property may be absent. A required property whose type includes undefined must be present, though its value can be undefined. A nullable property includes null as an explicit value. With exactOptionalPropertyTypes, an optional property does not automatically permit assigning undefined unless undefined is written in its value type. That distinction helps patch APIs represent leave unchanged, set a value and clear a value without conflating presence and value.

> [!example]- Reasoning and worked example
>
> **Inspect whether a key exists and what value it carries.** The patch can omit locale or provide a string. An explicit undefined is rejected under this bank's strict settings.
>
> ~~~ts
> type Patch = {locale?: string; token: string | undefined; note: string | null};
> const omitted: Patch = {token: undefined, note: null};
> const present: Patch = {locale: "en", token: "abc", note: "ok"};
> // @ts-expect-error optional does not imply explicit undefined here
> const unclear: Patch = {locale: undefined, token: undefined, note: null};
> console.log("locale" in omitted);
> console.log(omitted.token);
> console.log(present.locale);
> console.log(present.note);
> ~~~
>
> **Expected:** `false`, `undefined`, `en`, `ok`. Token is required even when undefined. Locale can be absent or a string. Note is required and can explicitly be null.

> [!question]- Interviewer follow-ups
>
> **What does optional chaining do to this distinction?** It safely reads through nullish values, but a resulting undefined can represent several cases. Use an explicit presence check if the difference matters.
>
> **Can undefined mean “remove this field” in JSON?** JSON serialization omits undefined object properties. Define a deliberate patch convention such as null or an operation tag for clearing.
>
> **What changes when strictNullChecks is off?** Null and undefined flow into many types, so the compiler catches fewer missing-value paths. Strict settings make the contract more explicit.

> [!hint]- Quick revision
>
> Optional means presence may vary. Union with undefined means value may be undefined. Null is an explicit value. Exact optional separates absence from present undefined.
>
> **Search terms** · strictNullChecks, optional property, exactOptionalPropertyTypes, null, undefined
>
> [TypeScript everyday types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> [Related question TS-035](<06 TypeScript Runtime boundaries and validation.md#ts-035>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)

## TS-036

Why does `object` differ from `{}`, `unknown` and `Record<string, unknown>`? Which one best describes an arbitrary non-primitive input versus a string-keyed dictionary?

*Rank 28 · Safety and assignability · Compare · Medium*

> [!success]- Interview answer
>
> Unknown can contain any value, including null and undefined, and must be narrowed. Object accepts non-primitive values but does not promise named fields. Under strict null checking, the empty object type {} accepts any non-nullish value, including primitives. Record<string, unknown> describes a string-keyed mapping whose reads have unknown values. I would not use object when I need a dictionary lookup contract, and I would not use {} as shorthand for a plain JavaScript object.

> [!example]- Reasoning and worked example
>
> **Keep the four domains separate.** A dictionary promises indexed values; object only excludes primitives.
>
> ~~~ts
> const arbitrary: unknown = null;
> const nonPrimitive: object = [];
> const nonNullish: {} = 7;
> const dictionary: Record<string, unknown> = {count: 3};
> console.log(arbitrary === null, typeof nonPrimitive, nonNullish, dictionary.count);
> function invalidObject() {
>   // @ts-expect-error string is primitive, not object
>   const wrong: object = "text";
>   return wrong;
> }
> ~~~
>
> **Expected:** `true object 7 3`. The empty object type accepts the number because it is non-nullish. The dictionary provides a string index signature but its values still need narrowing.

> [!question]- Interviewer follow-ups
>
> **Does object guarantee that every value is enumerable?** No. It only describes the broad non-primitive category and says nothing about an object's exact keys.
>
> **Can unknown be indexed directly?** No. Narrow or validate it first.
>
> **Would Record<string, any> be more convenient?** It would permit unchecked operations on every value. Unknown keeps the need to inspect each value visible.

> [!hint]- Quick revision
>
> Unknown: everything. Object: non-primitives. {}: non-nullish values. Record: string-keyed values.
>
> **Search terms** · object type, empty object type, unknown, Record, index signature
>
> [TypeScript everyday types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> [Related question TS-005](<01 TypeScript Safety and assignability.md#ts-005>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)

## TS-044

A codebase passes user IDs and order IDs as plain strings. How can branded types catch accidental mixing at compile time, and what must still be checked at runtime?

*Rank 36 · Safety and assignability · Design · Medium*

> [!success]- Interview answer
>
> Structural typing treats two string aliases as the same type. A brand adds a unique compile-time marker so APIs can distinguish UserId from OrderId even though both carry strings at runtime. The marker erases when TypeScript produces JavaScript. It does not prove that an external string is a real ID, so construction should go through a parser or trusted boundary. I would avoid casts scattered across call sites because that defeats the separation.

> [!example]- Reasoning and worked example
>
> **Make construction explicit and keep parsing separate from use.** A branded value is safe only after the boundary has checked it.
>
> ~~~ts
> declare const brand: unique symbol;
> type UserId = string & {[brand]: "UserId"};
> type OrderId = string & {[brand]: "OrderId"};
> function parseUserId(value: unknown): UserId | undefined {
>   return typeof value === "string" && /^u-[0-9]+$/.test(value)
>     ? value as UserId : undefined;
> }
> function showUser(id: UserId) { return "user:" + id; }
> function accidentallyMix(order: OrderId): void {
>   // @ts-expect-error an order key is not a user key
>   showUser(order);
> }
> const user = parseUserId("u-7");
> if (user) console.log(showUser(user));
> ~~~
>
> **Expected:** `user:u-7`. The parser performs the runtime check before applying the localized assertion. The unused helper contains a compile-only negative call that verifies the two branded types do not mix.

> [!question]- Interviewer follow-ups
>
> **Can a caller bypass the brand with a cast?** Yes. Assertions are trusted instructions to the compiler, not proof. Keep the brand constructor in a small module and validate external input there.
>
> **Is a branded string a wrapper object?** No. At runtime it is still a string, so serialization and storage remain simple.
>
> **Could a numeric ID collide across databases?** A brand prevents accidental category mixing, not duplicate values. Uniqueness and ownership are runtime and data-model guarantees.

> [!hint]- Quick revision
>
> Brand separates structural aliases at compile time. Parser establishes trust. Brand is erased and does not validate.
>
> **Search terms** · branded types, unique symbol, structural typing, runtime parser, nominal typing
>
> [TypeScript everyday types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> [Related question TS-011](<01 TypeScript Safety and assignability.md#ts-011>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)

## TS-050

A catch variable is used as an Error without checking. How does `useUnknownInCatchVariables` change its type, and how would you safely extract a message from arbitrary thrown values?

*Rank 41 · Safety and assignability · Explain · Medium*

> [!success]- Interview answer
>
> With useUnknownInCatchVariables enabled, a catch value is unknown because JavaScript permits throwing any value, not only Error instances. I first check instanceof Error to use its message, then define a fallback for strings, numbers or other thrown values. This prevents code from assuming a stack or message property that may not exist. I log context and preserve the original error when rethrowing or wrapping it.

> [!example]- Reasoning and worked example
>
> **Handle an Error, a thrown string and an object whose conversion throws.**
>
> ~~~ts
> function errorMessage(value: unknown): string {
>   try {
>     return value instanceof Error ? value.message : String(value);
>   } catch {
>     return "Unknown error";
>   }
> }
> const unprintable = {toString() { throw new Error("conversion failed"); }};
> for (const fail of [new Error("offline"), "bad response", unprintable]) {
>   try { throw fail; }
>   catch (error) { console.log(errorMessage(error)); }
> }
> ~~~
>
> **Expected:** `offline`, `bad response`, `Unknown error`. The catch value remains unknown. The final case shows how the formatter keeps error reporting available when conversion itself fails.

> [!question]- Interviewer follow-ups
>
> **Should these messages go straight to a user or log?** Use a stable public message when the details may expose sensitive data. Preserve the original value as diagnostic context only where the application can handle it safely.
>
> **Does narrowing change the caught value?** No. It only changes what the compiler permits in that branch.
>
> **Should code rethrow the original unknown value?** If preserving identity matters, yes. If wrapping it, retain the original as cause where the runtime and API support that.

> [!hint]- Quick revision
>
> Catch unknown. Check instanceof Error. Handle other thrown values deliberately.
>
> **Search terms** · useUnknownInCatchVariables, catch unknown, instanceof Error, thrown value
>
> [TypeScript everyday types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> [Related question TS-003](<06 TypeScript Runtime boundaries and validation.md#ts-003>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)
