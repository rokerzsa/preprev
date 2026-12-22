# TypeScript — 50 ranked SDE II interview questions

[Delivery plan](<SDE II Interview Revision - Delivery Plan.md>) · [Coverage review](<SDE II TypeScript - Coverage Review.md>) · [Top 10](#top-10) · [11–25](#ranks-11-to-25) · [26–50](#ranks-26-to-50) · [Topics](#by-topic) · [Exercises](#by-exercise) · [Evidence](#ranking-notes)

Assume TypeScript 5.9 with `strict` enabled unless a question names another option. Treat types as compile-time contracts; validate external values at runtime. Keep React component behavior in the React bank and JavaScript runtime mechanics in the JavaScript bank. IDs are permanent when ranking changes.

## Top 10

### TS-005

**1.** What is the difference between `any`, `unknown` and `never`? An untrusted response is assigned to `any`. Show one bug that compiles and how you would narrow the value safely.

*Safety and assignability · Compare · Easy*

### TS-011

**2.** When would you use an `interface` versus a `type` alias for an object contract? Which can describe a union, and how do you choose an extension strategy that keeps a public API stable?

*Safety and assignability · Compare · Medium*

### TS-022

**3.** A request state uses `loading`, `error` and `data` booleans. Show how contradictory states can arise and redesign it as a discriminated union.

*Unions and narrowing · Design · Medium*

### TS-003

**4.** A function accepts `User` and receives unchecked JSON. Why does TypeScript accept it after `as User`, and how would you validate the payload before using it?

*Runtime boundaries and validation · Debug · Medium*

### TS-007

**5.** Design a generic `get` helper that accepts a row and one of its keys and returns the value type for that key. Make an invalid key fail at compile time.

*Generics and relationships · Code · Hard*

### TS-001

**6.** A string literal widens to `string` in a configuration object. Compare an annotation, `as const` and `satisfies` when you need shape checking and literal values.

*Inference and API design · Explain · Medium*

### TS-009

**7.** Implement a generic setter for an object. Why can accepting any `keyof T` plus any `T[keyof T]` still allow a value of the wrong property type?

*Generics and relationships · Code · Medium*

### TS-015

**8.** A fresh object literal with fields `id`, `name` and `debug` is passed to `User`. Why can excess property checking reject it even though TypeScript is structurally typed? When is a variable with the same fields assignable?

*Safety and assignability · Debug · Medium*

### TS-031

**9.** Under `strictNullChecks`, how do you model an optional field, a required field that may be undefined, and a field that may be null? What changes with `exactOptionalPropertyTypes`?

*Safety and assignability · Debug · Medium*

### TS-025

**10.** Write a type guard for an API response that is either `{ok: true, value}` or `{ok: false, error}`. What can go wrong if the guard lies?

*Unions and narrowing · Code · Hard*

## Ranks 11 to 25

### TS-004

**11.** Should a search function accept `string | RegExp`, use overloads or be generic? Preserve a useful return-type relationship without making the signature harder to call.

*Inference and API design · Choose · Medium*

### TS-002

**12.** A generic `identity` function returns its input. How does TypeScript infer `T` from a number and from an explicitly selected string type? Why doesn’t adding a constraint convert the value?

*Generics and relationships · Trace · Medium*

### TS-012

**13.** What do `ReturnType` and `Awaited` produce for an async function that returns a promise of a union? What information can be lost when functions are overloaded?

*Type construction and transformations · Explain · Medium*

### TS-008

**14.** Model create, patch and read-only views of a user. When are `Pick`, `Omit`, `Partial`, `Required` and `Readonly` appropriate, and why can Partial be unsafe for an update API?

*Type construction and transformations · Code · Medium*

### TS-045

**15.** Does `Readonly<User>` recursively freeze a user’s address and tags array at runtime? Show one nested update that still type-checks and explain a deeper immutable type trade-off.

*Type construction and transformations · Debug · Medium*

### TS-010

**16.** What does `never` mean in a union? Use it to make a switch over a state union report a compile-time error when a new state is added.

*Unions and narrowing · Explain · Easy*

### TS-013

**17.** Write one `pluck` helper that takes a list of rows and a valid key and returns an array of the corresponding property values. Which generic relationships must be preserved?

*Generics and relationships · Design · Medium*

### TS-017

**18.** What do `keyof T` and `T[K]` mean? How can a union key cause a read to produce a union of property types?

*Type construction and transformations · Explain · Medium*

### TS-024

**19.** Narrow a `string | number | Date` using `typeof` and `instanceof`. Why does `typeof value === "object"` still include null?

*Unions and narrowing · Code · Medium*

### TS-006

**20.** A generic function accepts `T extends { id: string }` and then tries to add a `createdAt` property to the input. Why can the write be unsafe for a narrower subtype?

*Generics and relationships · Debug · Medium*

### TS-032

**21.** A typed event bus should connect each event name to its own payload. How can a mapped tuple or keyed generic preserve the pair, and how can separate union parameters lose it?

*Generics and relationships · Design · Hard*

### TS-034

**22.** The compiler reports an implicit `any` callback parameter in one build but not another. What compiler options and declaration files affect this, and how would you make the project’s contract explicit?

*Compiler configuration and debugging · Debug · Medium*

### TS-018

**23.** Construct a `Partial<Record<Status, Handler>>` and then require a complete handler table. How can mapped types and `satisfies` check coverage while preserving callback inference?

*Type construction and transformations · Code · Medium*

### TS-023

**24.** For a function that returns the same input type it receives, when does a generic preserve more information than separate union overloads? Give a case where the generic claim is false.

*Inference and API design · Choose · Medium*

### TS-026

**25.** What is contextual typing? Predict the callback parameter type in an inline handler versus the same callback stored without an annotation.

*Inference and API design · Explain · Medium*

## Ranks 26 to 50

### TS-033

**26.** Implement a `Result<T, E>` union and a helper that maps only successful values. How should errors pass through, and what does an exhaustive switch buy you?

*Unions and narrowing · Code · Medium*

### TS-035

**27.** A JavaScript dependency has no declaration file. What can a `.d.ts` file describe, and how could an incorrect declaration make a runtime bug harder to find? How would you verify the contract?

*Runtime boundaries and validation · Explain · Medium*

### TS-036

**28.** Why does `object` differ from `{}`, `unknown` and `Record<string, unknown>`? Which one best describes an arbitrary non-primitive input versus a string-keyed dictionary?

*Safety and assignability · Compare · Medium*

### TS-037

**29.** Write a generic function with a default type parameter. When is the default used, and why does it not mean the parameter is optional or inferable in every call?

*Generics and relationships · Code · Medium*

### TS-038

**30.** Use a conditional type with `infer` to extract an element type from an array or a promise result. What makes a conditional type distributive over a union?

*Type construction and transformations · Code · Hard*

### TS-039

**31.** A callback narrows `event` to one union case and then reads it inside a closure. Why can control-flow analysis lose the narrowing after mutation? How can you preserve a stable local?

*Async and function contracts · Debug · Medium*

### TS-040

**32.** When does variance matter for a callback type? Explain why a callback that handles only `Dog` should not automatically be accepted where one may receive any `Animal`.

*Generics and relationships · Choose · Medium*

### TS-041

**33.** What is the difference between a union `A | B` and an intersection `A & B`? Why can intersecting incompatible properties create an unusable `never` member?

*Type construction and transformations · Explain · Medium*

### TS-042

**34.** What does TypeScript’s `private` modifier enforce, and how does it differ from JavaScript `#private` fields at runtime? What can structural compatibility observe?

*Compiler configuration and debugging · Trace · Medium*

### TS-043

**35.** A dictionary read may miss, but its type is declared `Record<string, User>`. How does `noUncheckedIndexedAccess` change the result type and what runtime check remains necessary?

*Generics and relationships · Code · Medium*

### TS-044

**36.** A codebase passes user IDs and order IDs as plain strings. How can branded types catch accidental mixing at compile time, and what must still be checked at runtime?

*Safety and assignability · Design · Medium*

### TS-046

**37.** Would you represent a finite set of request states with a string enum, a literal union or a const object? Compare emitted code, inference and exhaustiveness.

*Inference and API design · Choose · Medium*

### TS-047

**38.** How do `import type` and `export type` differ from normal imports when the project emits JavaScript? Why can type-only imports prevent runtime cycles?

*Compiler configuration and debugging · Debug · Medium*

### TS-048

**39.** A value has type `Fish | Bird`. How does the `in` operator narrow it, and what changes if a property is optional on both variants?

*Unions and narrowing · Code · Medium*

### TS-049

**40.** Model a successful and failed API result with typed error codes. How would you keep external data validation separate from the compile-time union?

*Runtime boundaries and validation · Design · Hard*

### TS-050

**41.** A catch variable is used as an Error without checking. How does `useUnknownInCatchVariables` change its type, and how would you safely extract a message from arbitrary thrown values?

*Safety and assignability · Explain · Medium*

### TS-014

**42.** Create a mapped type that makes selected keys optional while keeping all other keys required. How would you prevent an invalid key from being selected?

*Type construction and transformations · Code · Medium*

### TS-016

**43.** What does `Exclude<T, U>` actually remove from a union? Why does `Exclude<string, "internal">` not produce every string except the literal?

*Type construction and transformations · Compare · Medium*

### TS-019

**44.** A generic parameter appears only in a return position and TypeScript infers a broad type. How can inference from a value or a `NoInfer` constraint change the call site?

*Generics and relationships · Debug · Medium*

### TS-020

**45.** What can template literal types validate for an event name like `user:created`? When should the actual string still be checked at runtime?

*Type construction and transformations · Explain · Medium*

### TS-021

**46.** An async function returns `Promise<void>` while a wrapper promises `Promise<Result>`. How do `Promise<T>`, `Awaited<T>` and an `async` return annotation constrain the implementation?

*Async and function contracts · Debug · Medium*

### TS-027

**47.** A discriminated union is narrowed in one branch, then passed to a callback that can mutate the object. Why might you copy the discriminant or make the action readonly?

*Inference and API design · Debug · Medium*

### TS-028

**48.** How can `@ts-expect-error` test that an invalid call stays invalid? Why is it better than leaving a broad cast in the test?

*Compiler configuration and debugging · Code · Medium*

### TS-029

**49.** A dependency exposes a public interface that your application needs to extend. How does module augmentation add a field safely, and what should you verify before relying on that extension?

*Compiler configuration and debugging · Design · Medium*

### TS-030

**50.** What does `keyof (A | B)` contain when `A` and `B` have different fields? Show a distributive helper for collecting keys from both variants, and explain why accessing a variant-specific value still needs narrowing.

*Type construction and transformations · Explain · Medium*

## By topic

- **Safety and assignability** · [1](#ts-005) · [2](#ts-011) · [8](#ts-015) · [9](#ts-031) · [28](#ts-036) · [36](#ts-044) · [41](#ts-050)
- **Unions and narrowing** · [3](#ts-022) · [10](#ts-025) · [16](#ts-010) · [19](#ts-024) · [26](#ts-033) · [39](#ts-048)
- **Runtime boundaries and validation** · [4](#ts-003) · [27](#ts-035) · [40](#ts-049)
- **Generics and relationships** · [5](#ts-007) · [7](#ts-009) · [12](#ts-002) · [17](#ts-013) · [20](#ts-006) · [21](#ts-032) · [29](#ts-037) · [32](#ts-040) · [35](#ts-043) · [44](#ts-019)
- **Inference and API design** · [6](#ts-001) · [11](#ts-004) · [24](#ts-023) · [25](#ts-026) · [37](#ts-046) · [47](#ts-027)
- **Type construction and transformations** · [13](#ts-012) · [14](#ts-008) · [15](#ts-045) · [18](#ts-017) · [23](#ts-018) · [30](#ts-038) · [33](#ts-041) · [42](#ts-014) · [43](#ts-016) · [45](#ts-020) · [50](#ts-030)
- **Compiler configuration and debugging** · [22](#ts-034) · [34](#ts-042) · [38](#ts-047) · [48](#ts-028) · [49](#ts-029)
- **Async and function contracts** · [31](#ts-039) · [46](#ts-021)

## By exercise

- **Compare** · [1](#ts-005) · [2](#ts-011) · [28](#ts-036) · [43](#ts-016)
- **Design** · [3](#ts-022) · [17](#ts-013) · [21](#ts-032) · [36](#ts-044) · [40](#ts-049) · [49](#ts-029)
- **Debug** · [4](#ts-003) · [8](#ts-015) · [9](#ts-031) · [15](#ts-045) · [20](#ts-006) · [22](#ts-034) · [31](#ts-039) · [38](#ts-047) · [44](#ts-019) · [46](#ts-021) · [47](#ts-027)
- **Code** · [5](#ts-007) · [7](#ts-009) · [10](#ts-025) · [14](#ts-008) · [19](#ts-024) · [23](#ts-018) · [26](#ts-033) · [29](#ts-037) · [30](#ts-038) · [35](#ts-043) · [39](#ts-048) · [42](#ts-014) · [48](#ts-028)
- **Explain** · [6](#ts-001) · [13](#ts-012) · [16](#ts-010) · [18](#ts-017) · [25](#ts-026) · [27](#ts-035) · [33](#ts-041) · [41](#ts-050) · [45](#ts-020) · [50](#ts-030)
- **Choose** · [11](#ts-004) · [24](#ts-023) · [32](#ts-040) · [37](#ts-046)
- **Trace** · [12](#ts-002) · [34](#ts-042)

## Ranking notes

The order is a preparation-priority estimate, not a claim about a company-wide question frequency. It weighs SDE II transfer, use in practical code and design, prerequisite value and how well a prompt supports follow-up reasoning. Recent role reports support TypeScript/JavaScript contracts and architecture while individual reports illustrate fundamentals and applied follow-ups. These accounts are signals, not a statistical sample.

- [Microsoft SWE II frontend report (Oct 2026)](https://leetcode.com/discuss/post/8594551/) lists TypeScript/JavaScript and React architecture, with follow-ups on API contracts, server versus component versus URL state, and derived versus stored data. This supports early ranking for safety, unions, generic API relationships and configuration inference. It is one account, not an employer-wide frequency claim.
- [Microsoft frontend SDE 2 report](https://leetcode.com/discuss/post/5456468/Microsoft-Frontend-or-SDE-2/) emphasizes JavaScript and React depth. [Tekion SDE2 frontend report](https://leetcode.com/discuss/post/3709352/tekion-sde2-frontend-bangalore-offer/) includes promise tracing and a typeahead design with cancellation and caching. These corroborate the shared-runtime and component boundaries, while this bank stays focused on TypeScript contracts.
- The [TypeScript handbook: Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html), [Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html), [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html), [Creating Types from Types](https://www.typescriptlang.org/docs/handbook/2/types-from-types.html) and [Utility Types](https://www.typescriptlang.org/docs/handbook/utility-types.html) define the language behavior used in the prompts. The [TypeScript 4.9 release notes](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html) document `satisfies`; `NoInfer` is treated as a TypeScript 5.4+ feature.

