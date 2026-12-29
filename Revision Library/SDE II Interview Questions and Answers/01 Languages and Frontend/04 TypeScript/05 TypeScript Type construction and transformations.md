# TypeScript · Type construction and transformations

[TypeScript interview index](<00 - TypeScript Interview Index.md>)

[Rank 13 · TS-012](#ts-012) · [Rank 14 · TS-008](#ts-008) · [Rank 15 · TS-045](#ts-045) · [Rank 23 · TS-018](#ts-018) · [Rank 30 · TS-038](#ts-038) · [Rank 33 · TS-041](#ts-041) · [Rank 42 · TS-014](#ts-014) · [Rank 43 · TS-016](#ts-016) · [Rank 45 · TS-020](#ts-020) · [Rank 50 · TS-030](#ts-030)

## TS-012

What do `ReturnType` and `Awaited` produce for an async function that returns a promise of a union? What information can be lost when functions are overloaded?

*Rank 13 · Type construction and transformations · Explain · Medium*

> [!success]- Interview answer
>
> ReturnType extracts a function's declared return type. An async function returns a Promise, so ReturnType still includes that wrapper. Awaited recursively models what await unwraps and preserves the resolved union. For an overloaded function, utility types generally inspect the last overload signature rather than creating a mapping for every call signature. If callers need a type for each overload, I would name or define those cases directly.

> [!example]- Reasoning and worked example
>
> **Separate the declared promise from the value after await.** Then compare the last public overload with the implementation.
>
> ~~~ts
> async function load(): Promise<number | string> { return 7; }
> type Pending = ReturnType<typeof load>;
> type Loaded = Awaited<Pending>;
> function convert(value: string): number;
> function convert(value: number): string;
> function convert(value: string | number): string | number {
>   return typeof value === "string" ? value.length : String(value);
> }
> type Converted = ReturnType<typeof convert>;
> const answer: Loaded = 7;
> const converted: Converted = "7";
> console.log(answer, converted);
> ~~~
>
> **Expected:** `7 7`. Pending is Promise<number | string>; Loaded is number | string. Converted is `string` because the last visible overload accepts a number and returns a string. The broader implementation signature is hidden from callers.

> [!question]- Interviewer follow-ups
>
> **Does Awaited only work for native Promise?** It models promise-like unwrapping recursively, which is useful for APIs returning thenables too.
>
> **What is the type of ReturnType for a generic function?** It can be broader than a particular call's result because the utility sees the generic signature rather than one inferred invocation.
>
> **Would you build a conditional type for every overload?** No. Prefer explicit aliases or a clear public mapping when advanced type machinery would make the API harder to understand.

> [!hint]- Quick revision
>
> ReturnType keeps Promise. Awaited unwraps it. Overload utility extraction does not preserve a per-input table of results.
>
> **Search terms** · ReturnType, Awaited, async function, overload, conditional utility type
>
> [TypeScript utility types](https://www.typescriptlang.org/docs/handbook/utility-types.html)
>
> [Related question TS-021](<07 TypeScript Async and function contracts.md#ts-021>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)

## TS-008

Model create, patch and read-only views of a user. When are `Pick`, `Omit`, `Partial`, `Required` and `Readonly` appropriate, and why can Partial be unsafe for an update API?

*Rank 14 · Type construction and transformations · Code · Medium*

> [!success]- Interview answer
>
> Pick selects keys, Omit removes keys, Partial makes properties optional, Required removes optionality and Readonly prevents assignments through that view. These are shallow type transformations. For an update, I define the editable keys and copy only those keys. A structurally assignable object or an unvalidated request can still carry extra properties at runtime.

> [!example]- Reasoning and worked example
>
> **Keep profile edits separate from identity.** The type describes the allowed fields. The update function applies those fields explicitly, including when the supplied object has extra keys.
>
> ~~~ts
> type User = {id: string; name: string; email: string; active?: boolean};
> type CreateUser = Pick<User, "name" | "email">;
> type UserPatch = Partial<Pick<User, "name" | "email">>;
> type UserView = Readonly<Omit<User, "email">>;
> const create: CreateUser = {name: "Ari", email: "a@example.test"};
> const current: User = {id: "u-7", ...create};
> function applyProfile(user: User, patch: UserPatch): User {
>   const next = {...user};
>   if (patch.name !== undefined) next.name = patch.name;
>   if (patch.email !== undefined) next.email = patch.email;
>   return next;
> }
> const patchWithExtraKey = {name: "Aria", id: "u-8"};
> const next = applyProfile(current, patchWithExtraKey);
> const {email, ...publicFields} = next;
> const view: UserView = publicFields;
> console.log(view.id, view.name, email, "email" in view);
> // @ts-expect-error identity is not patchable
> const unsafe: UserPatch = {id: "u-8"};
> ~~~
>
> **Expected:** `u-7 Aria a@example.test false`. The stored patch is structurally assignable even with an extra ID, and the update leaves identity intact. Destructuring removes email from the actual public object. Assigning the original record to UserView would only hide email from type checking.

> [!question]- Interviewer follow-ups
>
> **Does Required<Partial<T>> recover the original T exactly?** It makes optional properties required, but modifiers and unions can still need careful review. It is not a substitute for checking an API's intended shape.
>
> **Does Readonly prevent mutation from another alias?** No. It restricts writes through that typed reference only.
>
> **How do you distinguish omitted from clear in a patch?** Define explicit operations or a nullable field with a documented meaning. Do not overload undefined accidentally.

> [!hint]- Quick revision
>
> Pick the allowed keys before Partial. Utilities are shallow compile-time views. A safe patch needs an explicit mutation policy.
>
> **Search terms** · Pick, Omit, Partial, Required, Readonly, patch contract
>
> [TypeScript utility types](https://www.typescriptlang.org/docs/handbook/utility-types.html)
>
> [Related question TS-014](<05 TypeScript Type construction and transformations.md#ts-014>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)

## TS-045

Does `Readonly<User>` recursively freeze a user’s address and tags array at runtime? Show one nested update that still type-checks and explain a deeper immutable type trade-off.

*Rank 15 · Type construction and transformations · Debug · Medium*

> [!success]- Interview answer
>
> `Readonly<T>` is a compile-time mapped type and applies only to the top-level properties of T. It neither calls `Object.freeze` nor recursively marks nested values readonly. A nested address property or array can remain mutable through the readonly view. A custom deep-readonly type can help make intent visible, but it must handle arrays, functions, maps and special objects deliberately. I would also avoid promising runtime immutability unless the application enforces it.

> [!example]- Reasoning and worked example
>
> **Compare an outer readonly view with nested references.** The assignments below change values reachable through that view.
>
> ~~~ts
> type User = {name: string; address: {city: string}; tags: string[]};
> const mutable: User = {name: "Ari", address: {city: "Pune"}, tags: ["sde"]};
> const view: Readonly<User> = mutable;
> view.address.city = "Delhi";
> view.tags.push("typescript");
> console.log(mutable.address.city);
> console.log(mutable.tags.join(","));
> ~~~
>
> **Expected:** `Delhi`, `sde,typescript`. Readonly prevents assigning view.name, but the nested address and tags types retain their original mutable members. The original object observes those changes.

> [!question]- Interviewer follow-ups
>
> **Would Object.freeze fix the nested mutation?** Object.freeze is shallow too. A deep freeze must traverse nested values and account for cycles and object kinds.
>
> **Can a deep readonly type prevent mutation through every alias?** No. It restricts operations visible through that type. A mutable alias can still write to the same object.
>
> **What types are awkward in DeepReadonly?** Maps and sets expose mutating methods. Functions, class instances, dates and typed arrays also need an explicit policy.

> [!hint]- Quick revision
>
> Readonly is shallow and erased. Nested aliases may mutate. Deep type and runtime freeze have different costs and guarantees.
>
> **Search terms** · Readonly, shallow mapped type, Object.freeze, deep immutability, aliasing
>
> [TypeScript utility types](https://www.typescriptlang.org/docs/handbook/utility-types.html)
>
> [Related question TS-008](<05 TypeScript Type construction and transformations.md#ts-008>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)

## TS-018

Construct a `Partial<Record<Status, Handler>>` and then require a complete handler table. How can mapped types and `satisfies` check coverage while preserving callback inference?

*Rank 23 · Type construction and transformations · Code · Medium*

> [!success]- Interview answer
>
> Record maps every status key to a handler. Partial makes each entry optional for a table that is built gradually. A complete table uses Record without Partial, which requires every status. Satisfies verifies the keys and callback values without replacing the object's useful inferred type. I would use a partial type only where incomplete construction is an intentional state, not for a table that must be ready at runtime.

> [!example]- Reasoning and worked example
>
> **Keep the building state distinct from the complete dispatch table.**
>
> ~~~ts
> type Status = "queued" | "done";
> type Handler = (id: string) => string;
> const partial: Partial<Record<Status, Handler>> = {queued: () => "waiting"};
> const handlers = {
>   queued: () => "waiting",
>   done: id => "finished " + id.toUpperCase()
> } satisfies Record<Status, Handler>;
> console.log(partial.queued?.("u-7"));
> console.log(handlers.done("u-7"));
> // @ts-expect-error a complete table needs done
> const incomplete = {queued: () => "waiting"} satisfies Record<Status, Handler>;
> ~~~
>
> **Expected:** `waiting`, `finished U-7`. The complete mapping catches a missing status where the table is declared. The contract supplies the string type of id without replacing the inferred signatures of the individual callbacks.

> [!question]- Interviewer follow-ups
>
> **What if statuses are added later?** The complete table stops compiling until the new handler is added or the model explicitly says the state is unsupported.
>
> **Does Partial<Record<...>> prove a handler exists at runtime?** No. Reads may be undefined, so callers must handle absence while construction is incomplete.
>
> **Why not assert the complete type with as?** An assertion could silence a missing key without supplying the handler.

> [!hint]- Quick revision
>
> Partial mapping is incomplete by design. Record requires all keys. Satisfies checks coverage and retains inference.
>
> **Search terms** · Record, Partial, mapped type, satisfies, handler table
>
> [TypeScript utility types](https://www.typescriptlang.org/docs/handbook/utility-types.html)
>
> [Related question TS-001](<04 TypeScript Inference and API design.md#ts-001>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)

## TS-038

Use a conditional type with `infer` to extract an element type from an array or a promise result. What makes a conditional type distributive over a union?

*Rank 30 · Type construction and transformations · Code · Hard*

> [!success]- Interview answer
>
> A conditional type branches on assignability. Infer introduces a type variable from a matching shape, such as an array element. When the checked side is a naked type parameter, the conditional distributes across each union member. Wrapping that parameter in a tuple suppresses distribution. I use this to transform each member when that is intended, and keep the type expression small enough that callers can understand the result.

> [!example]- Reasoning and worked example
>
> **Extract array and resolved values, then compare distributed and grouped unions.**
>
> ~~~ts
> type Unwrap<T> =
>   T extends readonly (infer Item)[] ? Item :
>   T extends PromiseLike<infer Value> ? Awaited<Value> : T;
> type Each<T> = T extends unknown ? T[] : never;
> type Grouped<T> = [T] extends [unknown] ? T[] : never;
> const item: Unwrap<readonly string[]> = "ready";
> const value: Unwrap<Promise<number>> = 7;
> const separate: Each<string | number> = ["text"];
> const mixed: Grouped<string | number> = ["text", 7];
> console.log(item, value, separate.length, mixed.length);
> ~~~
>
> **Expected:** `ready 7 1 2`. Each distributes into string[] | number[]. Grouped checks the union as one type and produces (string | number)[].

> [!question]- Interviewer follow-ups
>
> **What if a promise resolves to another promise?** Awaited recursively unwraps the promise-like result.
>
> **Does infer create a runtime value?** No. Conditional and inferred types are erased; they only transform compile-time types.
>
> **Can conditional types produce large diagnostics?** Yes. Nested unions can expand dramatically, so name intermediate types and avoid clever transforms when a direct model is clearer.

> [!hint]- Quick revision
>
> Conditional branches on assignability. Infer captures a matching part. Naked T distributes; tuple-wrapped T stays grouped.
>
> **Search terms** · conditional type, infer, distributive conditional, Awaited, array element
>
> [TypeScript creating types from types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
>
> [Related question TS-016](<05 TypeScript Type construction and transformations.md#ts-016>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)

## TS-041

What is the difference between a union `A | B` and an intersection `A & B`? Why can intersecting incompatible properties create an unusable `never` member?

*Rank 33 · Type construction and transformations · Explain · Medium*

> [!success]- Interview answer
>
> A union value may satisfy either A or B, so code can rely only on members common to both until it narrows. An intersection value must satisfy both shapes at once. If the same property has incompatible primitive types, its property type becomes their intersection, which is never. The whole object type can still contain other members, but that conflicting property cannot hold a valid value. I would model alternatives as a union rather than intersecting them by mistake.

> [!example]- Reasoning and worked example
>
> **Check the overlapping field, not just the object names.**
>
> ~~~ts
> type A = {id: string; label: string};
> type B = {id: number; enabled: boolean};
> type Both = A & B;
> type IdIsNever = [Both["id"]] extends [never] ? true : false;
> const conflict: IdIsNever = true;
> const either: A | B = {id: "a-7", label: "account"};
> console.log(conflict, either.id);
> ~~~
>
> **Expected:** `true a-7`. Both would require id to be string and number simultaneously, leaving no usable id value. Either allows one complete member and needs narrowing before member-specific reads.

> [!question]- Interviewer follow-ups
>
> **Can an intersection add fields safely?** Yes, when the same property constraints are compatible and the value can satisfy both sides.
>
> **Does every impossible intersection become the whole never type?** Not necessarily. TypeScript may retain an object shape with a never property; discriminant conflicts can reduce more aggressively.
>
> **How do you narrow a union?** Use a literal tag, a reliable property check or another runtime predicate.

> [!hint]- Quick revision
>
> Union means either. Intersection means both. Conflicting property requirements can reduce that property's type to never.
>
> **Search terms** · union type, intersection type, incompatible property, never, narrowing
>
> [TypeScript everyday types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> [Related question TS-022](<02 TypeScript Unions and narrowing.md#ts-022>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)

## TS-014

Create a mapped type that makes selected keys optional while keeping all other keys required. How would you prevent an invalid key from being selected?

*Rank 42 · Type construction and transformations · Code · Medium*

> [!success]- Interview answer
>
> Constrain the selected key type to keyof T. Use Required<Omit<T, K>> for the unselected keys and Partial<Pick<T, K>> for the selected keys. The result requires every unselected key, even one that was optional in the source, and rejects a selection outside keyof T. Define the API’s rules for omission, null and clearing separately.

> [!example]- Reasoning and worked example
>
> **Allow only the display name to be omitted while keeping the account ID required.**
>
> ~~~ts
> type OptionalKeys<T, K extends keyof T> = Required<Omit<T, K>> & Partial<Pick<T, K>>;
> type Account = {id: string; name: string; active?: boolean};
> type AccountInput = OptionalKeys<Account, "name">;
> // @ts-expect-error active is required even though it was optional on Account
> const missing: AccountInput = {id: "a-7"};
> const input: AccountInput = {id: "a-7", active: true};
> const named: AccountInput = {id: "a-7", name: "Ari", active: true};
> // @ts-expect-error activee is not an Account key
> type Bad = OptionalKeys<Account, "activee">;
> console.log(input.id, named.name);
> ~~~
>
> **Expected:** `a-7 Ari`. The generic constraint rejects an unknown key. Required also promotes any previously optional unselected fields. Only name becomes optional; id and active remain required.

> [!question]- Interviewer follow-ups
>
> **Could you make multiple keys optional?** K can itself be a union of keys, and Pick and Omit operate on that union.
>
> **Why is Partial<Account> too broad here?** It would also allow id and active to be omitted.
>
> **Does this validate a request body?** No. It constrains TypeScript callers. A server still has to validate untrusted JSON at runtime.

> [!hint]- Quick revision
>
> Constrain K to keyof T. Use Required on the omitted remainder and Partial on the selection. Leave all unselected fields required.
>
> **Search terms** · mapped type, Pick, Omit, Partial, keyof constraint, optional properties
>
> [TypeScript utility types](https://www.typescriptlang.org/docs/handbook/utility-types.html)
>
> [Related question TS-008](<05 TypeScript Type construction and transformations.md#ts-008>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)

## TS-016

What does `Exclude<T, U>` actually remove from a union? Why does `Exclude<string, "internal">` not produce every string except the literal?

*Rank 43 · Type construction and transformations · Compare · Medium*

> [!success]- Interview answer
>
> Exclude is a distributive conditional utility. For each member of T, it removes the member if that member is assignable to U. A finite literal union can therefore lose one literal. The broad string type is not represented as every individual string literal, so excluding "internal" from string still yields string. It cannot express a general string minus one concrete value.

> [!example]- Reasoning and worked example
>
> **Contrast a finite union with the open string type.**
>
> ~~~ts
> type All = "public" | "internal" | "admin";
> type Visible = Exclude<All, "internal">;
> type Open = Exclude<string, "internal">;
> const first: Visible = "public";
> const stillAllowed: Open = "internal";
> console.log(first, stillAllowed);
> ~~~
>
> **Expected:** `public internal`. The finite union has a distinct internal member to remove. Open remains string, so its type still includes that runtime text.

> [!question]- Interviewer follow-ups
>
> **How do I reject one runtime string from arbitrary strings?** Validate it at runtime with a predicate or parser. A type cannot represent every possible string except one literal with Exclude.
>
> **What is Extract?** It keeps union members assignable to another type, the converse selection operation.
>
> **Does Exclude change a value?** No. It computes a compile-time union and emits no JavaScript.

> [!hint]- Quick revision
>
> Exclude distributes over existing union members. It does not subtract one point from the infinite string type.
>
> **Search terms** · Exclude, distributive conditional, literal union, open string type, Extract
>
> [TypeScript utility types](https://www.typescriptlang.org/docs/handbook/utility-types.html)
>
> [Related question TS-038](<05 TypeScript Type construction and transformations.md#ts-038>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)

## TS-020

What can template literal types validate for an event name like `user:created`? When should the actual string still be checked at runtime?

*Rank 45 · Type construction and transformations · Explain · Medium*

> [!success]- Interview answer
>
> Template literal types combine string literals and unions to model a finite naming pattern. A function can reject a typo in a literal at compile time and derive related keys. At runtime the type is erased, so a URL, queue message or user-provided string still needs validation. I use the type to help trusted code compose names and a runtime parser to establish trust at external boundaries.

> [!example]- Reasoning and worked example
>
> **Use a finite event vocabulary and validate an external string before dispatch.**
>
> ~~~ts
> type Action = "created" | "deleted";
> type EventName = `user:${Action}`;
> function send(name: EventName): string { return "sent " + name; }
> function isEventName(value: string): value is EventName {
>   return value === "user:created" || value === "user:deleted";
> }
> console.log(send("user:created"));
> const incoming: string = "user:unknown";
> console.log(isEventName(incoming));
> function invalidEvent() {
>   // @ts-expect-error not one of the supported literal names
>   send("user:unknown");
> }
> ~~~
>
> **Expected:** `sent user:created`, `false`. The literal call is checked statically. The incoming string requires a runtime predicate because its source can contain arbitrary text.

> [!question]- Interviewer follow-ups
>
> **Can template literals derive event payload types?** Yes, mapped types and key remapping can relate string keys to other types, but keep the mapping readable.
>
> **Do template types parse arbitrary strings at runtime?** No. They are compile-time pattern constraints only.
>
> **When would a branded string be useful too?** When a validated string should be distinguished from an unvalidated plain string after parsing.

> [!hint]- Quick revision
>
> Template types compose finite names. Runtime input remains untrusted until checked.
>
> **Search terms** · template literal type, key remapping, literal union, runtime validation
>
> [TypeScript creating types from types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
>
> [Related question TS-044](<01 TypeScript Safety and assignability.md#ts-044>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)

## TS-030

What does `keyof (A | B)` contain when `A` and `B` have different fields? Show a distributive helper for collecting keys from both variants, and explain why accessing a variant-specific value still needs narrowing.

*Rank 50 · Type construction and transformations · Explain · Medium*

> [!success]- Interview answer
>
> Keyof a union contains keys that are safe on every member, so it is the common key set. A conditional helper with a naked type parameter distributes over each union member and can collect all keys. That broader key union does not mean a particular union value has every property. I still narrow the value by its tag or property presence before reading a member-specific field.

> [!example]- Reasoning and worked example
>
> **Collect all names separately from the keys safe on an unknown member.**
>
> ~~~ts
> type Left = {kind: "left"; shared: string; left: number};
> type Right = {kind: "right"; shared: string; right: number};
> type CommonKeys = keyof (Left | Right);
> type AllKeys<T> = T extends unknown ? keyof T : never;
> type EveryKey = AllKeys<Left | Right>;
> function valueOf(item: Left | Right): number {
>   return item.kind === "left" ? item.left : item.right;
> }
> const common: CommonKeys = "shared";
> const all: EveryKey = "left";
> console.log(common, all, valueOf({kind: "right", shared: "x", right: 3}));
> ~~~
>
> **Expected:** `shared left 3`. CommonKeys contains kind and shared. EveryKey also includes left and right. The function narrows by kind before reading the corresponding value.

> [!question]- Interviewer follow-ups
>
> **Why is keyof union conservative?** Code holding either member must be able to access a key without first proving which member it has.
>
> **Does the distributive helper make property access safe?** No. It describes the possible names across variants, not the properties present on one particular value.
>
> **How else can the value be narrowed?** A shared literal discriminant is usually clearest. The in operator can help where property presence accurately separates the variants.

> [!hint]- Quick revision
>
> keyof union = common keys. Distributive keyof helper = all keys. Narrow a value before variant-specific access.
>
> **Search terms** · keyof union, distributive conditional, union keys, discriminated union
>
> [TypeScript creating types from types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
>
> [Related question TS-017](<03 TypeScript Generics and relationships.md#ts-017>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)
