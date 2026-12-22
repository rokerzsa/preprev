# TypeScript interview index

[Master question index](<../../00.01 - Master Question Index.md>) · [All interview routes](<../../00.00 - Start Here.md>)

Use TypeScript 5.9 with strict, noUncheckedIndexedAccess and exactOptionalPropertyTypes enabled unless a prompt states otherwise. Try the question before opening the answer. Ranks reflect study priority.

## Ranks 1 to 10

**1.** [TS-005](<01 TypeScript Safety and assignability.md#ts-005>) · What is the difference between `any`, `unknown` and `never`? An untrusted response is assigned to `any`. Show one bug that compiles and how you would narrow the value safely.

**2.** [TS-011](<01 TypeScript Safety and assignability.md#ts-011>) · When would you use an `interface` versus a `type` alias for an object contract? Which can describe a union, and how do you choose an extension strategy that keeps a public API stable?

**3.** [TS-022](<02 TypeScript Unions and narrowing.md#ts-022>) · A request state uses `loading`, `error` and `data` booleans. Show how contradictory states can arise and redesign it as a discriminated union.

**4.** [TS-003](<06 TypeScript Runtime boundaries and validation.md#ts-003>) · A function accepts `User` and receives unchecked JSON. Why does TypeScript accept it after `as User`, and how would you validate the payload before using it?

**5.** [TS-007](<03 TypeScript Generics and relationships.md#ts-007>) · Design a generic `get` helper that accepts a row and one of its keys and returns the value type for that key. Make an invalid key fail at compile time.

**6.** [TS-001](<04 TypeScript Inference and API design.md#ts-001>) · A string literal widens to `string` in a configuration object. Compare an annotation, `as const` and `satisfies` when you need shape checking and literal values.

**7.** [TS-009](<03 TypeScript Generics and relationships.md#ts-009>) · Implement a generic setter for an object. Why can accepting any `keyof T` plus any `T[keyof T]` still allow a value of the wrong property type?

**8.** [TS-015](<01 TypeScript Safety and assignability.md#ts-015>) · A fresh object literal with fields `id`, `name` and `debug` is passed to `User`. Why can excess property checking reject it even though TypeScript is structurally typed? When is a variable with the same fields assignable?

**9.** [TS-031](<01 TypeScript Safety and assignability.md#ts-031>) · Under `strictNullChecks`, how do you model an optional field, a required field that may be undefined, and a field that may be null? What changes with `exactOptionalPropertyTypes`?

**10.** [TS-025](<02 TypeScript Unions and narrowing.md#ts-025>) · Write a type guard for an API response that is either `{ok: true, value}` or `{ok: false, error}`. What can go wrong if the guard lies?

## Ranks 11 to 25

**11.** [TS-004](<04 TypeScript Inference and API design.md#ts-004>) · Should a search function accept `string | RegExp`, use overloads or be generic? Preserve a useful return-type relationship without making the signature harder to call.

**12.** [TS-002](<04 TypeScript Inference and API design.md#ts-002>) · A generic `identity` function returns its input. How does TypeScript infer `T` from a number and from an explicitly selected string type? Why doesn’t adding a constraint convert the value?

**13.** [TS-012](<05 TypeScript Type construction and transformations.md#ts-012>) · What do `ReturnType` and `Awaited` produce for an async function that returns a promise of a union? What information can be lost when functions are overloaded?

**14.** [TS-008](<05 TypeScript Type construction and transformations.md#ts-008>) · Model create, patch and read-only views of a user. When are `Pick`, `Omit`, `Partial`, `Required` and `Readonly` appropriate, and why can Partial be unsafe for an update API?

**15.** [TS-045](<05 TypeScript Type construction and transformations.md#ts-045>) · Does `Readonly<User>` recursively freeze a user’s address and tags array at runtime? Show one nested update that still type-checks and explain a deeper immutable type trade-off.

**16.** [TS-010](<02 TypeScript Unions and narrowing.md#ts-010>) · What does `never` mean in a union? Use it to make a switch over a state union report a compile-time error when a new state is added.

**17.** [TS-013](<03 TypeScript Generics and relationships.md#ts-013>) · Write one `pluck` helper that takes a list of rows and a valid key and returns an array of the corresponding property values. Which generic relationships must be preserved?

**18.** [TS-017](<03 TypeScript Generics and relationships.md#ts-017>) · What do `keyof T` and `T[K]` mean? How can a union key cause a read to produce a union of property types?

**19.** [TS-024](<02 TypeScript Unions and narrowing.md#ts-024>) · Narrow a `string | number | Date` using `typeof` and `instanceof`. Why does `typeof value === "object"` still include null?

**20.** [TS-006](<04 TypeScript Inference and API design.md#ts-006>) · A generic function accepts `T extends { id: string }` and then tries to add a `createdAt` property to the input. Why can the write be unsafe for a narrower subtype?

**21.** [TS-032](<03 TypeScript Generics and relationships.md#ts-032>) · A typed event bus should connect each event name to its own payload. How can a mapped tuple or keyed generic preserve the pair, and how can separate union parameters lose it?

**22.** [TS-034](<08 TypeScript Compiler configuration and debugging.md#ts-034>) · The compiler reports an implicit `any` callback parameter in one build but not another. What compiler options and declaration files affect this, and how would you make the project’s contract explicit?

**23.** [TS-018](<05 TypeScript Type construction and transformations.md#ts-018>) · Construct a `Partial<Record<Status, Handler>>` and then require a complete handler table. How can mapped types and `satisfies` check coverage while preserving callback inference?

**24.** [TS-023](<04 TypeScript Inference and API design.md#ts-023>) · For a function that returns the same input type it receives, when does a generic preserve more information than separate union overloads? Give a case where the generic claim is false.

**25.** [TS-026](<04 TypeScript Inference and API design.md#ts-026>) · What is contextual typing? Predict the callback parameter type in an inline handler versus the same callback stored without an annotation.

## Ranks 26 to 50

**26.** [TS-033](<02 TypeScript Unions and narrowing.md#ts-033>) · Implement a `Result<T, E>` union and a helper that maps only successful values. How should errors pass through, and what does an exhaustive switch buy you?

**27.** [TS-035](<06 TypeScript Runtime boundaries and validation.md#ts-035>) · A JavaScript dependency has no declaration file. What can a `.d.ts` file describe, and how could an incorrect declaration make a runtime bug harder to find? How would you verify the contract?

**28.** [TS-036](<01 TypeScript Safety and assignability.md#ts-036>) · Why does `object` differ from `{}`, `unknown` and `Record<string, unknown>`? Which one best describes an arbitrary non-primitive input versus a string-keyed dictionary?

**29.** [TS-037](<04 TypeScript Inference and API design.md#ts-037>) · Write a generic function with a default type parameter. When is the default used, and why does it not mean the parameter is optional or inferable in every call?

**30.** [TS-038](<05 TypeScript Type construction and transformations.md#ts-038>) · Use a conditional type with `infer` to extract an element type from an array or a promise result. What makes a conditional type distributive over a union?

**31.** [TS-039](<07 TypeScript Async and function contracts.md#ts-039>) · A callback narrows `event` to one union case and then reads it inside a closure. Why can control-flow analysis lose the narrowing after mutation? How can you preserve a stable local?

**32.** [TS-040](<03 TypeScript Generics and relationships.md#ts-040>) · When does variance matter for a callback type? Explain why a callback that handles only `Dog` should not automatically be accepted where one may receive any `Animal`.

**33.** [TS-041](<05 TypeScript Type construction and transformations.md#ts-041>) · What is the difference between a union `A | B` and an intersection `A & B`? Why can intersecting incompatible properties create an unusable `never` member?

**34.** [TS-042](<08 TypeScript Compiler configuration and debugging.md#ts-042>) · What does TypeScript’s `private` modifier enforce, and how does it differ from JavaScript `#private` fields at runtime? What can structural compatibility observe?

**35.** [TS-043](<03 TypeScript Generics and relationships.md#ts-043>) · A dictionary read may miss, but its type is declared `Record<string, User>`. How does `noUncheckedIndexedAccess` change the result type and what runtime check remains necessary?

**36.** [TS-044](<01 TypeScript Safety and assignability.md#ts-044>) · A codebase passes user IDs and order IDs as plain strings. How can branded types catch accidental mixing at compile time, and what must still be checked at runtime?

**37.** [TS-046](<04 TypeScript Inference and API design.md#ts-046>) · Would you represent a finite set of request states with a string enum, a literal union or a const object? Compare emitted code, inference and exhaustiveness.

**38.** [TS-047](<08 TypeScript Compiler configuration and debugging.md#ts-047>) · How do `import type` and `export type` differ from normal imports when the project emits JavaScript? Why can type-only imports prevent runtime cycles?

**39.** [TS-048](<02 TypeScript Unions and narrowing.md#ts-048>) · A value has type `Fish | Bird`. How does the `in` operator narrow it, and what changes if a property is optional on both variants?

**40.** [TS-049](<06 TypeScript Runtime boundaries and validation.md#ts-049>) · Model a successful and failed API result with typed error codes. How would you keep external data validation separate from the compile-time union?

**41.** [TS-050](<01 TypeScript Safety and assignability.md#ts-050>) · A catch variable is used as an Error without checking. How does `useUnknownInCatchVariables` change its type, and how would you safely extract a message from arbitrary thrown values?

**42.** [TS-014](<05 TypeScript Type construction and transformations.md#ts-014>) · Create a mapped type that makes selected keys optional while keeping all other keys required. How would you prevent an invalid key from being selected?

**43.** [TS-016](<05 TypeScript Type construction and transformations.md#ts-016>) · What does `Exclude<T, U>` actually remove from a union? Why does `Exclude<string, "internal">` not produce every string except the literal?

**44.** [TS-019](<04 TypeScript Inference and API design.md#ts-019>) · A generic parameter appears only in a return position and TypeScript infers a broad type. How can inference from a value or a `NoInfer` constraint change the call site?

**45.** [TS-020](<05 TypeScript Type construction and transformations.md#ts-020>) · What can template literal types validate for an event name like `user:created`? When should the actual string still be checked at runtime?

**46.** [TS-021](<07 TypeScript Async and function contracts.md#ts-021>) · An async function returns `Promise<void>` while a wrapper promises `Promise<Result>`. How do `Promise<T>`, `Awaited<T>` and an `async` return annotation constrain the implementation?

**47.** [TS-027](<04 TypeScript Inference and API design.md#ts-027>) · A discriminated union is narrowed in one branch, then passed to a callback that can mutate the object. Why might you copy the discriminant or make the action readonly?

**48.** [TS-028](<08 TypeScript Compiler configuration and debugging.md#ts-028>) · How can `@ts-expect-error` test that an invalid call stays invalid? Why is it better than leaving a broad cast in the test?

**49.** [TS-029](<08 TypeScript Compiler configuration and debugging.md#ts-029>) · A dependency exposes a public interface that your application needs to extend. How does module augmentation add a field safely, and what should you verify before relying on that extension?

**50.** [TS-030](<05 TypeScript Type construction and transformations.md#ts-030>) · What does `keyof (A | B)` contain when `A` and `B` have different fields? Show a distributive helper for collecting keys from both variants, and explain why accessing a variant-specific value still needs narrowing.

## By topic

**Safety and assignability** · [TS-005](<01 TypeScript Safety and assignability.md#ts-005>) · [TS-011](<01 TypeScript Safety and assignability.md#ts-011>) · [TS-015](<01 TypeScript Safety and assignability.md#ts-015>) · [TS-031](<01 TypeScript Safety and assignability.md#ts-031>) · [TS-036](<01 TypeScript Safety and assignability.md#ts-036>) · [TS-044](<01 TypeScript Safety and assignability.md#ts-044>) · [TS-050](<01 TypeScript Safety and assignability.md#ts-050>)

**Unions and narrowing** · [TS-022](<02 TypeScript Unions and narrowing.md#ts-022>) · [TS-025](<02 TypeScript Unions and narrowing.md#ts-025>) · [TS-010](<02 TypeScript Unions and narrowing.md#ts-010>) · [TS-024](<02 TypeScript Unions and narrowing.md#ts-024>) · [TS-033](<02 TypeScript Unions and narrowing.md#ts-033>) · [TS-048](<02 TypeScript Unions and narrowing.md#ts-048>)

**Runtime boundaries and validation** · [TS-003](<06 TypeScript Runtime boundaries and validation.md#ts-003>) · [TS-035](<06 TypeScript Runtime boundaries and validation.md#ts-035>) · [TS-049](<06 TypeScript Runtime boundaries and validation.md#ts-049>)

**Generics and relationships** · [TS-007](<03 TypeScript Generics and relationships.md#ts-007>) · [TS-009](<03 TypeScript Generics and relationships.md#ts-009>) · [TS-002](<04 TypeScript Inference and API design.md#ts-002>) · [TS-013](<03 TypeScript Generics and relationships.md#ts-013>) · [TS-006](<04 TypeScript Inference and API design.md#ts-006>) · [TS-032](<03 TypeScript Generics and relationships.md#ts-032>) · [TS-037](<04 TypeScript Inference and API design.md#ts-037>) · [TS-040](<03 TypeScript Generics and relationships.md#ts-040>) · [TS-043](<03 TypeScript Generics and relationships.md#ts-043>) · [TS-019](<04 TypeScript Inference and API design.md#ts-019>)

**Inference and API design** · [TS-001](<04 TypeScript Inference and API design.md#ts-001>) · [TS-004](<04 TypeScript Inference and API design.md#ts-004>) · [TS-023](<04 TypeScript Inference and API design.md#ts-023>) · [TS-026](<04 TypeScript Inference and API design.md#ts-026>) · [TS-046](<04 TypeScript Inference and API design.md#ts-046>) · [TS-027](<04 TypeScript Inference and API design.md#ts-027>)

**Type construction and transformations** · [TS-012](<05 TypeScript Type construction and transformations.md#ts-012>) · [TS-008](<05 TypeScript Type construction and transformations.md#ts-008>) · [TS-045](<05 TypeScript Type construction and transformations.md#ts-045>) · [TS-017](<03 TypeScript Generics and relationships.md#ts-017>) · [TS-018](<05 TypeScript Type construction and transformations.md#ts-018>) · [TS-038](<05 TypeScript Type construction and transformations.md#ts-038>) · [TS-041](<05 TypeScript Type construction and transformations.md#ts-041>) · [TS-014](<05 TypeScript Type construction and transformations.md#ts-014>) · [TS-016](<05 TypeScript Type construction and transformations.md#ts-016>) · [TS-020](<05 TypeScript Type construction and transformations.md#ts-020>) · [TS-030](<05 TypeScript Type construction and transformations.md#ts-030>)

**Compiler configuration and debugging** · [TS-034](<08 TypeScript Compiler configuration and debugging.md#ts-034>) · [TS-042](<08 TypeScript Compiler configuration and debugging.md#ts-042>) · [TS-047](<08 TypeScript Compiler configuration and debugging.md#ts-047>) · [TS-028](<08 TypeScript Compiler configuration and debugging.md#ts-028>) · [TS-029](<08 TypeScript Compiler configuration and debugging.md#ts-029>)

**Async and function contracts** · [TS-039](<07 TypeScript Async and function contracts.md#ts-039>) · [TS-021](<07 TypeScript Async and function contracts.md#ts-021>)

## By exercise

**Compare** · [TS-005](<01 TypeScript Safety and assignability.md#ts-005>) · [TS-011](<01 TypeScript Safety and assignability.md#ts-011>) · [TS-036](<01 TypeScript Safety and assignability.md#ts-036>) · [TS-016](<05 TypeScript Type construction and transformations.md#ts-016>)

**Design** · [TS-022](<02 TypeScript Unions and narrowing.md#ts-022>) · [TS-013](<03 TypeScript Generics and relationships.md#ts-013>) · [TS-032](<03 TypeScript Generics and relationships.md#ts-032>) · [TS-044](<01 TypeScript Safety and assignability.md#ts-044>) · [TS-049](<06 TypeScript Runtime boundaries and validation.md#ts-049>) · [TS-029](<08 TypeScript Compiler configuration and debugging.md#ts-029>)

**Debug** · [TS-003](<06 TypeScript Runtime boundaries and validation.md#ts-003>) · [TS-015](<01 TypeScript Safety and assignability.md#ts-015>) · [TS-031](<01 TypeScript Safety and assignability.md#ts-031>) · [TS-045](<05 TypeScript Type construction and transformations.md#ts-045>) · [TS-006](<04 TypeScript Inference and API design.md#ts-006>) · [TS-034](<08 TypeScript Compiler configuration and debugging.md#ts-034>) · [TS-039](<07 TypeScript Async and function contracts.md#ts-039>) · [TS-047](<08 TypeScript Compiler configuration and debugging.md#ts-047>) · [TS-019](<04 TypeScript Inference and API design.md#ts-019>) · [TS-021](<07 TypeScript Async and function contracts.md#ts-021>) · [TS-027](<04 TypeScript Inference and API design.md#ts-027>)

**Code** · [TS-007](<03 TypeScript Generics and relationships.md#ts-007>) · [TS-009](<03 TypeScript Generics and relationships.md#ts-009>) · [TS-025](<02 TypeScript Unions and narrowing.md#ts-025>) · [TS-008](<05 TypeScript Type construction and transformations.md#ts-008>) · [TS-024](<02 TypeScript Unions and narrowing.md#ts-024>) · [TS-018](<05 TypeScript Type construction and transformations.md#ts-018>) · [TS-033](<02 TypeScript Unions and narrowing.md#ts-033>) · [TS-037](<04 TypeScript Inference and API design.md#ts-037>) · [TS-038](<05 TypeScript Type construction and transformations.md#ts-038>) · [TS-043](<03 TypeScript Generics and relationships.md#ts-043>) · [TS-048](<02 TypeScript Unions and narrowing.md#ts-048>) · [TS-014](<05 TypeScript Type construction and transformations.md#ts-014>) · [TS-028](<08 TypeScript Compiler configuration and debugging.md#ts-028>)

**Explain** · [TS-001](<04 TypeScript Inference and API design.md#ts-001>) · [TS-012](<05 TypeScript Type construction and transformations.md#ts-012>) · [TS-010](<02 TypeScript Unions and narrowing.md#ts-010>) · [TS-017](<03 TypeScript Generics and relationships.md#ts-017>) · [TS-026](<04 TypeScript Inference and API design.md#ts-026>) · [TS-035](<06 TypeScript Runtime boundaries and validation.md#ts-035>) · [TS-041](<05 TypeScript Type construction and transformations.md#ts-041>) · [TS-050](<01 TypeScript Safety and assignability.md#ts-050>) · [TS-020](<05 TypeScript Type construction and transformations.md#ts-020>) · [TS-030](<05 TypeScript Type construction and transformations.md#ts-030>)

**Choose** · [TS-004](<04 TypeScript Inference and API design.md#ts-004>) · [TS-023](<04 TypeScript Inference and API design.md#ts-023>) · [TS-040](<03 TypeScript Generics and relationships.md#ts-040>) · [TS-046](<04 TypeScript Inference and API design.md#ts-046>)

**Trace** · [TS-002](<04 TypeScript Inference and API design.md#ts-002>) · [TS-042](<08 TypeScript Compiler configuration and debugging.md#ts-042>)
