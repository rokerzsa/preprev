# TypeScript · Inference and API design

[TypeScript interview index](<00 - TypeScript Interview Index.md>) · [Rank 6 · TS-001](#ts-001) · [Rank 11 · TS-004](#ts-004) · [Rank 12 · TS-002](#ts-002)

[Rank 6 · TS-001](#ts-001) · [Rank 11 · TS-004](#ts-004) · [Rank 12 · TS-002](#ts-002) · [Rank 20 · TS-006](#ts-006) · [Rank 24 · TS-023](#ts-023) · [Rank 25 · TS-026](#ts-026) · [Rank 29 · TS-037](#ts-037) · [Rank 37 · TS-046](#ts-046) · [Rank 44 · TS-019](#ts-019) · [Rank 47 · TS-027](#ts-027)

## TS-001

A string literal widens to `string` in a configuration object. Compare an annotation, `as const` and `satisfies` when you need shape checking and literal values.

*Rank 6 · Inference and API design · Explain · Medium*

> [!success]- Interview answer
>
> An annotation checks assignability but exposes the declared type, so a property may be seen as the full union. As const preserves literal values and marks nested properties readonly, but does not check them against a desired contract. Satisfies checks that contract while keeping the expression's useful inferred type. I choose based on whether callers should see the declared abstraction, an immutable literal, or a checked value with precise inference.

> [!example]- Reasoning and worked example
>
> **Check the shape without discarding the exact mode.** The annotation exposes both possible modes, while satisfies confirms the object and keeps its selected value narrow.
>
> ~~~ts
> type Config = {mode: "compact" | "full"; retries: number};
> const broad: Config = {mode: "compact", retries: 2};
> const frozen = {mode: "compact", retries: 2} as const;
> const checked = {mode: "compact", retries: 2} satisfies Config;
> const exactMode: "compact" = checked.mode;
> console.log(broad.mode, frozen.mode, exactMode);
> // @ts-expect-error misspelled field is not in Config
> const bad = {mode: "compact", retrys: 2} satisfies Config;
> ~~~
>
> **Expected:** `compact compact compact`. The annotation allows later assignment of full. The const assertion preserves readonly literals. Satisfies validates field names and values without replacing checked's inferred type.

> [!question]- Interviewer follow-ups
>
> **Does satisfies freeze the object?** No. It changes no runtime behavior and does not make the object deeply readonly. Use as const for a readonly literal type.
>
> **Can satisfies affect inference?** Yes, its target provides contextual typing. It still avoids replacing the final inferred expression type with the target annotation.
>
> **What would happen if Config gained a required field?** The object would fail the satisfies check, making configuration drift visible where the value is declared.

> [!hint]- Quick revision
>
> Annotation exposes the declared contract. As const keeps a readonly literal. Satisfies checks shape and retains useful inference.
>
> **Search terms** · satisfies, as const, literal widening, contextual typing, inference
>
> [TypeScript 4.9 satisfies](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html)
>
> [Related question TS-026](<04 TypeScript Inference and API design.md#ts-026>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)

## TS-004

Should a search function accept `string | RegExp`, use overloads or be generic? Preserve a useful return-type relationship without making the signature harder to call.

*Rank 11 · Inference and API design · Choose · Medium*

> [!success]- Interview answer
>
> I start with a union parameter and union return if every input has the same result shape. Overloads help when an input category has a meaningfully different return type and callers benefit from that correlation. Generics are useful when the function preserves a relationship between an input type and output type; I would not add a type parameter just to make one implementation look abstract. The implementation signature must still handle every accepted input safely.

> [!example]- Reasoning and worked example
>
> **Use overloads only for an observable return distinction.** Here strings request literal search and return positions; regular expressions return match records.
>
> ~~~ts
> function search(text: string, query: string): number[];
> function search(text: string, query: RegExp): RegExpMatchArray[];
> function search(text: string, query: string | RegExp): number[] | RegExpMatchArray[] {
>   if (typeof query === "string") {
>     const at = text.indexOf(query);
>     return at < 0 ? [] : [at];
>   }
>   return [...text.matchAll(new RegExp(query.source, query.flags.includes("g") ? query.flags : query.flags + "g"))];
> }
> console.log(search("abc abc", "bc").join(","));
> console.log(search("abc", /b/).map(match => match[0]).join(","));
> ~~~
>
> **Expected:** `1`, `b`. The overload signatures describe call-site behavior. The implementation accepts the union and branches before using string-only or regular-expression-only operations.

> [!question]- Interviewer follow-ups
>
> **Why not one union signature here?** It would force callers to handle both result types even when they passed a string. Overloads preserve a useful correlation.
>
> **Can overloads make an API worse?** Yes. Too many overlapping signatures can be confusing and can hide an implementation that is not consistent with its public contract.
>
> **Can a generic return a narrower type than it can produce?** It must uphold the caller's chosen T for every permitted call. A cast inside a generic implementation can conceal a false promise.

> [!hint]- Quick revision
>
> Union for a common shape. Overload when input type changes return type. Generic when a real caller-to-result relationship must be preserved.
>
> **Search terms** · union signature, overload, generic relationship, implementation signature
>
> [TypeScript everyday types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> [Related question TS-023](<04 TypeScript Inference and API design.md#ts-023>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)

## TS-002

A generic `identity` function returns its input. How does TypeScript infer `T` from a number and from an explicitly selected string type? Why doesn’t adding a constraint convert the value?

*Rank 12 · Generics and relationships · Trace · Medium*

> [!success]- Interview answer
>
> A generic type parameter represents a type chosen for each call. In identity, TypeScript infers T from the argument unless the caller supplies a type argument. A constraint such as T extends {id: string} limits the types callers may choose; it does not coerce or replace a value. Returning the original T preserves any additional properties the caller's subtype had.

> [!example]- Reasoning and worked example
>
> **Separate inference from validation.** The constraint requires an id but the returned object keeps its exact extra field.
>
> ~~~ts
> function identity<T>(value: T): T { return value; }
> function keepId<T extends {id: string}>(value: T): T { return value; }
> const count = identity(7);
> const word = identity<string>("ready");
> const record = keepId({id: "u-7", role: "admin"});
> console.log(typeof count, word, record.role);
> ~~~
>
> **Expected:** `number ready admin`. The direct identity call preserves the numeric literal 7. The runtime typeof operator reports number. The explicit argument selects string. The constraint checks for a readable id but does not remove role or turn the input into a new object.

> [!question]- Interviewer follow-ups
>
> **Can callers choose an incompatible explicit type argument?** No. The argument must be assignable to the selected T.
>
> **Can I add a field to every T that extends an object shape?** Not safely. A caller could provide a narrower subtype that disallows the new property. Return a copy with a new type when adding data.
>
> **When is a generic unnecessary?** If a function accepts and returns a fixed shape without preserving a caller-specific relationship, an ordinary parameter type is clearer.

> [!hint]- Quick revision
>
> Infer T from evidence. Constraints narrow eligible types; they do not transform the value. Return T to preserve the caller's subtype.
>
> **Search terms** · generic inference, explicit type argument, extends constraint, subtype preservation
>
> [TypeScript generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
>
> [Related question TS-006](<04 TypeScript Inference and API design.md#ts-006>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)

## TS-006

A generic function accepts `T extends { id: string }` and then tries to add a `createdAt` property to the input. Why can the write be unsafe for a narrower subtype?

*Rank 20 · Generics and relationships · Debug · Medium*

> [!success]- Interview answer
>
> The constraint promises that every T has an id. A caller may choose a narrower subtype that is frozen, has only selected fields, or is shared with code that expects a particular shape. T does not promise that arbitrary new properties can be written. I would put the timestamp on a wrapper and keep the original object inside it. This also works if the object already has a string timestamp or methods on its prototype.

> [!example]- Reasoning and worked example
>
> **Keep the caller's object intact and wrap it with metadata.**
>
> ~~~ts
> type Entity = {id: string};
> function addTimestamp<T extends Entity>(value: T): {value: T; createdAt: Date} {
>   return {value, createdAt: new Date(0)};
> }
> function unsafe<T extends Entity>(value: T): void {
>   // @ts-expect-error T may be narrower and need not expose this field
>   value.createdAt = new Date();
> }
> class Admin {
>   id = "u-7";
>   createdAt = "original";
>   greet() { return "admin"; }
> }
> const saved = addTimestamp(new Admin());
> console.log(saved.value.greet(), saved.createdAt.toISOString(), saved.value.createdAt);
> ~~~
>
> **Expected:** `admin 1970-01-01T00:00:00.000Z original`. The wrapper preserves the method and both timestamps. The generic mutation cannot assume that field belongs to every possible T.

> [!question]- Interviewer follow-ups
>
> **Could the input be a readonly subtype?** Yes. The constraint does not say that extra members are writable, so mutating a generic value would be even less justified.
>
> **Why avoid spreading T?** Spread copies own enumerable properties. The prototype method `greet` disappears even if a generic return type promises it. The wrapper shares the original reference.
>
> **When would a mutable generic be appropriate?** When the API explicitly constrains and owns a mutable builder type whose contract includes the fields being assigned.

> [!hint]- Quick revision
>
> A constraint grants known members. Keep extra metadata on a wrapper to preserve the original instance.
>
> **Search terms** · generic constraint, mutation, subtype, structural typing, intersection return
>
> [TypeScript generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
>
> [Related question TS-002](<04 TypeScript Inference and API design.md#ts-002>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)

## TS-023

For a function that returns the same input type it receives, when does a generic preserve more information than separate union overloads? Give a case where the generic claim is false.

*Rank 24 · Inference and API design · Choose · Medium*

> [!success]- Interview answer
>
> A generic such as identity<T>(value: T): T directly preserves the caller's exact type, including a subtype with additional fields. A finite set of overloads can express known cases but may widen or omit other cases. A generic is false if the implementation cannot actually return the caller-selected T for every allowed call. For example, a function with no input cannot fabricate an arbitrary T. I would not use a cast to make that promise look valid.

> [!example]- Reasoning and worked example
>
> **Let a value provide the type evidence.** Identity can return the exact argument. The impossible factory has no value from which it can construct an arbitrary caller-selected result.
>
> ~~~ts
> function identity<T>(value: T): T { return value; }
> function impossible<T>(): T {
>   // @ts-expect-error no value proves this arbitrary T
>   return {id: "new"};
> }
> const user = identity({id: "u-7", role: "admin"});
> console.log(user.role);
> ~~~
>
> **Expected:** `admin`. Identity returns the same subtype it received. A caller could request a type with fields beyond id from impossible, so returning one fixed object would violate its generic contract.

> [!question]- Interviewer follow-ups
>
> **Would two overloads be better for string and number?** If those are the only supported cases and outputs differ, overloads can make the public behavior clearer.
>
> **Could a factory accept a builder callback?** Yes. An input such as (create: () => T) => T gives the implementation a way to obtain a valid T.
>
> **Why are broad casts dangerous here?** They silence the proof obligation while leaving callers with a type that the runtime value may not satisfy.

> [!hint]- Quick revision
>
> Generic preserves a real input/output relationship. Do not claim arbitrary T unless the implementation has evidence or a factory.
>
> **Search terms** · generic relation, overloads, caller-selected type, false generic, unsafe assertion
>
> [TypeScript generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
>
> [Related question TS-004](<04 TypeScript Inference and API design.md#ts-004>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)

## TS-026

What is contextual typing? Predict the callback parameter type in an inline handler versus the same callback stored without an annotation.

*Rank 25 · Inference and API design · Explain · Medium*

> [!success]- Interview answer
>
> Contextual typing flows from where an expression is used. If an API expects a handler receiving Item, an inline arrow can infer its parameter as Item. A separately declared callback has no such context unless it is annotated or later assigned through a typed declaration. With noImplicitAny, the compiler reports an untyped parameter instead of silently treating it as any. I would put the type at the boundary where it communicates the contract.

> [!example]- Reasoning and worked example
>
> **Compare an inline callback with an uncontextualized variable.**
>
> ~~~ts
> type Item = {name: string};
> function use(handler: (item: Item) => void): void {
>   handler({name: "Ari"});
> }
> use(item => console.log(item.name.toUpperCase()));
> // @ts-expect-error this standalone parameter has implicit any
> const loose = (item) => item.name;
> ~~~
>
> **Expected:** `ARI`. The argument to use receives Item from the parameter type. The standalone arrow has no expected type and fails under strict noImplicitAny.

> [!question]- Interviewer follow-ups
>
> **How can a stored callback retain inference?** Annotate its variable with the function type or pass it directly to a typed API.
>
> **What if a library declaration uses any for the callback?** Contextual typing cannot provide a useful contract that the declaration does not express. Improve or wrap the boundary.
>
> **Is every inferred type contextual?** No. Inference can also come from initializer values, generic arguments and return expressions.

> [!hint]- Quick revision
>
> Context comes from the expected location. Inline callback gets Item. Standalone callback needs an annotation under strict mode.
>
> **Search terms** · contextual typing, noImplicitAny, callback inference, function type
>
> [TypeScript everyday types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> [Related question TS-001](<04 TypeScript Inference and API design.md#ts-001>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)

## TS-037

Write a generic function with a default type parameter. When is the default used, and why does it not mean the parameter is optional or inferable in every call?

*Rank 29 · Generics and relationships · Code · Medium*

> [!success]- Interview answer
>
> A default type argument is used when inference cannot choose a type and the caller omits that type argument. If an argument provides evidence, TypeScript infers from it instead. The default belongs to the type parameter and does not make a JavaScript parameter optional. A function must separately use an optional parameter or a default value if callers may omit runtime input.

> [!example]- Reasoning and worked example
>
> **Show default, inference and explicit selection separately.**
>
> ~~~ts
> function maybe<T = string>(value?: T): T | undefined { return value; }
> function requiresInput<T = string>(value: T): T { return value; }
> const defaultType = maybe();
> const inferred = maybe(7);
> const explicit = maybe<boolean>(true);
> function missingCall() {
>   // @ts-expect-error a type default does not remove this value argument
>   requiresInput();
> }
> console.log(defaultType === undefined, inferred! + 1, explicit);
> ~~~
>
> **Expected:** `true 8 true`. With no value evidence, maybe uses its default type string. A supplied number infers number. The separate function still requires its runtime value argument.

> [!question]- Interviewer follow-ups
>
> **When will the string default be used?** When the caller omits the type argument and the compiler cannot infer T from a value argument.
>
> **Can an optional type parameter follow a required one without a default?** Required type parameters cannot follow optional ones. Put required parameters first.
>
> **Can a default make a generic API simpler?** Yes, when it gives a sensible fallback without weakening inference from real arguments.

> [!hint]- Quick revision
>
> Type default fills missing type information. Value parameter rules are separate. Arguments still drive inference.
>
> **Search terms** · generic default, inference, optional type argument, runtime parameter
>
> [TypeScript generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
>
> [Related question TS-002](<04 TypeScript Inference and API design.md#ts-002>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)

## TS-046

Would you represent a finite set of request states with a string enum, a literal union or a const object? Compare emitted code, inference and exhaustiveness.

*Rank 37 · Inference and API design · Choose · Medium*

> [!success]- Interview answer
>
> A string literal union is type-only and emits no runtime object. An enum creates a runtime enum object, which may be useful when a named runtime value is part of the API but has module and bundle implications. A const object emits a plain JavaScript object and can derive a union from its values. For many application states I choose a literal union; for runtime lookup or interop I may choose a const object, and I use an enum only when its emitted semantics are wanted.

> [!example]- Reasoning and worked example
>
> **Derive the type from a runtime lookup object when both are needed.**
>
> ~~~ts
> type State = "queued" | "ready";
> const labels = {queued: "Queued", ready: "Ready"} as const;
> type LabelKey = keyof typeof labels;
> type LabelValue = typeof labels[LabelKey];
> const state: State = "ready";
> const label: LabelValue = labels[state];
> console.log(state, label);
> ~~~
>
> **Expected:** `ready Ready`. State alone emits no runtime definition. Labels is a real object and its literal values create a finite inferred type. A string enum would also emit runtime code.

> [!question]- Interviewer follow-ups
>
> **Are numeric enums reverse-mapped?** TypeScript emits a reverse mapping for numeric enums. String enums do not provide that numeric reverse map.
>
> **Can a literal union validate an API string?** No. It only constrains typed code. Parse external text before treating it as one of the allowed states.
>
> **When is a const object especially useful?** When the application needs runtime keys or labels while also deriving a type from the same source.

> [!hint]- Quick revision
>
> Union erases. Enum emits an enum object. Const object emits values and can derive literal keys and values.
>
> **Search terms** · enum, literal union, const object, emitted JavaScript, exhaustiveness
>
> [TypeScript everyday types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> [Related question TS-022](<02 TypeScript Unions and narrowing.md#ts-022>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)

## TS-019

A generic parameter appears only in a return position and TypeScript infers a broad type. How can inference from a value or a `NoInfer` constraint change the call site?

*Rank 44 · Generics and relationships · Debug · Medium*

> [!success]- Interview answer
>
> Inference is driven by positions where a type parameter occurs. A parameter used only in a result may have no useful call-site evidence, so an explicit type argument or a value input is needed. NoInfer prevents one argument from contributing inference candidates while still checking it against the inferred type. This is useful when a choices list should define the allowed union and a default value should be checked against it rather than widen it.

> [!example]- Reasoning and worked example
>
> **Infer the allowed values from choices only.** The fallback is checked against that inferred union.
>
> ~~~ts
> function choose<C extends string>(choices: readonly [C, ...C[]], fallback?: NoInfer<C>): C {
>   return fallback ?? choices[0];
> }
> const status = choose(["queued", "ready"] as const, "queued");
> function invalidChoice() {
>   // @ts-expect-error fallback cannot widen the choices union
>   return choose(["queued", "ready"] as const, "done");
> }
> console.log(status);
> ~~~
>
> **Expected:** `queued`. C comes from the literal choices tuple. The fallback is checked afterward and cannot add done to the accepted set. NoInfer is available in TypeScript 5.4 and later.

> [!question]- Interviewer follow-ups
>
> **Does NoInfer change runtime behavior?** No. It is a built-in type utility and has no JavaScript effect.
>
> **Could the caller explicitly choose C?** Yes, which is why trusted API design and runtime validation still matter when external values enter.
>
> **Should every parameter use NoInfer?** No. Use it only when one argument should be checked against a type inferred from another.

> [!hint]- Quick revision
>
> Inference needs evidence. NoInfer blocks one input from widening a type chosen from another.
>
> **Search terms** · NoInfer, generic inference, inference candidates, TypeScript 5.4
>
> [TypeScript utility types](https://www.typescriptlang.org/docs/handbook/utility-types.html)
>
> [Related question TS-037](<04 TypeScript Inference and API design.md#ts-037>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)

## TS-027

A discriminated union is narrowed in one branch, then passed to a callback that can mutate the object. Why might you copy the discriminant or make the action readonly?

*Rank 47 · Inference and API design · Debug · Medium*

> [!success]- Interview answer
>
> Narrowing describes what the current control-flow analysis can prove; it does not freeze an object or prevent an alias from mutating it. A callback can change the shared object after the branch check, so later code may observe a state different from the snapshot that justified the narrowing. I capture the stable primitive or needed values before invoking unknown code, or expose a readonly input where mutation is not part of the contract. Readonly is still a compile-time view, so ownership rules matter.

> [!example]- Reasoning and worked example
>
> **Snapshot the field needed after calling an extension point.**
>
> ~~~ts
> type Notice = {kind: "text"; text: string} | {kind: "closed"};
> function handle(notice: Notice, extension: (value: Notice) => void): void {
>   if (notice.kind === "text") {
>     const stableText = notice.text;
>     extension(notice);
>     console.log(stableText);
>   }
> }
> const notice: Notice = {kind: "text", text: "saved"};
> handle(notice, value => { if (value.kind === "text") value.text = "changed"; });
> ~~~
>
> **Expected:** `saved`. The callback mutates the object, but the local string is an immutable snapshot. Reading the shared object after the callback would observe changed data.

> [!question]- Interviewer follow-ups
>
> **Would Readonly<Notice> prevent the callback's mutation?** It prevents writes through that parameter's view, but another mutable alias can still change the same object.
>
> **Could copying the whole object solve it?** A shallow copy protects top-level assignments but shares nested references. Copy what the later operation depends on.
>
> **When should callbacks be trusted to mutate?** When the API explicitly documents that ownership transfer or mutation contract. Otherwise keep the boundary readonly and capture stable facts.

> [!hint]- Quick revision
>
> Narrowing is not locking. Aliases can mutate. Snapshot stable values before invoking unknown code.
>
> **Search terms** · control-flow narrowing, aliasing, mutation, readonly, callback boundary
>
> [TypeScript narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)
>
> [Related question TS-039](<07 TypeScript Async and function contracts.md#ts-039>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)
