# TypeScript · Generics and relationships

[TypeScript interview index](<00 - TypeScript Interview Index.md>)

[Rank 5 · TS-007](#ts-007) · [Rank 7 · TS-009](#ts-009) · [Rank 17 · TS-013](#ts-013) · [Rank 18 · TS-017](#ts-017) · [Rank 21 · TS-032](#ts-032) · [Rank 32 · TS-040](#ts-040) · [Rank 35 · TS-043](#ts-043)

## TS-007

Design a generic `get` helper that accepts a row and one of its keys and returns the value type for that key. Make an invalid key fail at compile time.

*Rank 5 · Generics and relationships · Code · Hard*

> [!success]- Interview answer
>
> The generic key type K should be constrained to keyof T. The return type T[K] then expresses the relationship between the selected key and its value. Returning T[keyof T] would be safe but broader because it is the union of every property value. I would make the key an inference input so callers get the precise type without manually supplying a type argument.

> [!example]- Reasoning and worked example
>
> **Preserve the caller's selected key.** A string field returns string and a numeric field returns number, while an unknown field is a compile-time error.
>
> ~~~ts
> function get<T, K extends keyof T>(row: T, key: K): T[K] {
>   return row[key];
> }
> const account = {id: 7, name: "Ari", active: true};
> const id = get(account, "id");
> const selectedName = get(account, "name");
> console.log(typeof id);
> console.log(selectedName.toUpperCase());
> // @ts-expect-error this property is not on account
> get(account, "email");
> ~~~
>
> **Expected:** `number`, `ARI`. The compiler infers T from account and K from the literal name. Indexed access T[K] preserves the connection instead of returning a broad union of all three field types.

> [!question]- Interviewer follow-ups
>
> **Why not use a string key parameter?** It would allow misspellings and return a weak type such as unknown or a union. keyof restricts the accepted names to the actual object.
>
> **What if the key is chosen at runtime?** A union of permitted keys is still safe, but the read result becomes a union of corresponding value types and must be narrowed before specialized use.
>
> **Does this prove the object came from a trusted API?** No. Generics preserve a compile-time relationship; runtime validation is a separate boundary.

> [!hint]- Quick revision
>
> `K extends keyof T` constrains the key. `T[K]` maps that key back to its exact value type.
>
> **Search terms** · generics, keyof, indexed access, type relationship, inference
>
> [TypeScript generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
>
> [Related question TS-017](<03 TypeScript Generics and relationships.md#ts-017>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)

## TS-009

Implement a generic setter for an object. Why can accepting any `keyof T` plus any `T[keyof T]` still allow a value of the wrong property type?

*Rank 7 · Generics and relationships · Code · Medium*

> [!success]- Interview answer
>
> T[keyof T] is the union of all property value types. Choosing the key and value independently loses their relationship. Even a generic K with T[K] can accept a number for an unknown key when K is a union. I’d fix the row type first, then require one complete key/value pair from a union of tuples.

> [!example]- Reasoning and worked example
>
> **Compare a loose write with a setter for a mutable data record.**
>
> ~~~ts
> type User = {id: string; age: number};
> function loose(user: User, key: keyof User, value: User[keyof User]): void {
>   Reflect.set(user, key, value);
> }
> type Entry<T> = {[K in keyof T]-?: [K, Required<T>[K]]}[keyof T];
> function setter<T extends object>(row: T) {
>   return (...[key, value]: Entry<T>) => {
>     if (!Reflect.set(row, key, value)) throw new Error("write failed");
>   };
> }
> const user: User = {id: "u-7", age: 30};
> loose(user, "id", 8);
> console.log(typeof user.id);
> const set = setter(user);
> set("id", "u-8");
> console.log(user.id);
> function invalidSet(k: keyof User) {
>   // @ts-expect-error k could be "id"
>   set(k, 8);
>   if (k === "age") set(k, 8);
>   // @ts-expect-error id requires a string
>   set("id", 8);
> }
> ~~~
>
> **Expected:** `number`, `u-8`. The loose signature accepts number because it is one of the object's property value types. The second setter accepts only `["id", string]` or `["age", number]` for User. Narrowing k to age makes 8 valid.

> [!question]- Interviewer follow-ups
>
> **What about readonly properties?** This helper assumes a mutable record. Filter out readonly keys in a general API and handle runtime write failures.
>
> **Why use Required<T> for the value type?** With exactOptionalPropertyTypes, reading a missing optional property can yield undefined, but writing undefined is valid only if its declared value type allows it. Required<T>[K] describes the value when the property is present.
>
> **Why does TypeScript not simply infer K as the whole key union?** It can infer a union in some calls. For `k: keyof User`, the indexed type becomes `string | number`. The tuple union rejects the ambiguous pair.
>
> **Would a type assertion fix the loose signature?** It could silence the relationship check but would not prevent the runtime mismatch shown here.

> [!hint]- Quick revision
>
> A union key can lose correlation. Fix the row type and check complete key/value pairs.
>
> **Search terms** · generic setter, keyof, indexed access, correlated arguments, readonly key
>
> [TypeScript generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
>
> [Related question TS-007](<03 TypeScript Generics and relationships.md#ts-007>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)

## TS-013

Write one `pluck` helper that takes a list of rows and a valid key and returns an array of the corresponding property values. Which generic relationships must be preserved?

*Rank 17 · Generics and relationships · Design · Medium*

> [!success]- Interview answer
>
> I use T for the row shape and K extends keyof T for the selected property. The output element type is T[K], so selecting a numeric key returns numbers and selecting a text key returns strings. Taking a readonly array lets the helper accept either mutable or readonly input without mutating it. If the key itself is a union, the output element type is the union of those properties.

> [!example]- Reasoning and worked example
>
> **Map each row through the same checked key.** The type of the output follows the selected field.
>
> ~~~ts
> function pluck<T, K extends keyof T>(rows: readonly T[], key: K): T[K][] {
>   return rows.map(row => row[key]);
> }
> const people = [{name: "Ari", age: 30}, {name: "Mina", age: 25}];
> console.log(pluck(people, "name").join(","));
> console.log(pluck(people, "age").reduce((sum, age) => sum + age, 0));
> ~~~
>
> **Expected:** `Ari,Mina`, `55`. The first result is string[] so join is available. The second result is number[] so the accumulator and age are numeric.

> [!question]- Interviewer follow-ups
>
> **What if rows are empty?** The return is still an array of T[K], but there is no runtime value from which to infer a row shape. The caller supplies that through the array type.
>
> **Can the key be any string?** No. The constraint rejects a name not in keyof T.
>
> **Does a readonly input make the result readonly?** Not with this signature. It produces a new mutable array. Use readonly T[K][] if callers should not mutate the result.

> [!hint]- Quick revision
>
> Row type T. Key K extends keyof T. Output element T[K]. No input mutation.
>
> **Search terms** · pluck, keyof, indexed access, generic collection, readonly array
>
> [TypeScript generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
>
> [Related question TS-007](<03 TypeScript Generics and relationships.md#ts-007>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)

## TS-017

What do `keyof T` and `T[K]` mean? How can a union key cause a read to produce a union of property types?

*Rank 18 · Type construction and transformations · Explain · Medium*

> [!success]- Interview answer
>
> Keyof T is a union of property names known on T. Indexed access T[K] asks for the value type at a key or union of keys K. If K includes both a string field and a boolean field, the read is string | boolean because either property may be selected. A generic helper can keep K tied to the caller's chosen key, while a runtime union key needs ordinary narrowing before type-specific operations.

> [!example]- Reasoning and worked example
>
> **Read one exact field and then read through a union of fields.**
>
> ~~~ts
> type Settings = {theme: string; enabled: boolean; retries: number};
> type SettingKey = keyof Settings;
> type SettingValue = Settings[SettingKey];
> function read(settings: Settings, key: SettingKey): SettingValue {
>   return settings[key];
> }
> const setting = read({theme: "dark", enabled: true, retries: 2}, "enabled");
> console.log(typeof setting);
> console.log(setting === true);
> ~~~
>
> **Expected:** `boolean`, `true`. SettingKey is "theme" | "enabled" | "retries". SettingValue is string | boolean | number, so a specific operation requires a runtime check.

> [!question]- Interviewer follow-ups
>
> **Can keyof include numeric or symbol keys?** Yes. Object key types can include string, number and unique symbol property names.
>
> **What does keyof a union expose?** Keys safe to use on every union member. A distributive helper can gather all member keys, but values still need narrowing.
>
> **How is this different from Object.keys?** Object.keys returns runtime enumerable string keys and does not by itself establish an exact compile-time key union.

> [!hint]- Quick revision
>
> Keyof collects known names. T[K] looks up values. A union K yields a union of possible values.
>
> **Search terms** · keyof, indexed access type, union key, Object.keys
>
> [TypeScript creating types from types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
>
> [Related question TS-030](<05 TypeScript Type construction and transformations.md#ts-030>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)

## TS-032

A typed event bus should connect each event name to its own payload. How can a mapped tuple or keyed generic preserve the pair, and how can separate union parameters lose it?

*Rank 21 · Generics and relationships · Design · Hard*

> [!success]- Interview answer
>
> I define a mapping from event names to payloads, then derive a union of tuples where each name remains paired with its payload type. Separate parameters typed as independent unions can accidentally allow any name with any payload. A keyed generic can also preserve the relationship when inference is anchored by the event name. I would keep this abstraction small and test a deliberately mismatched call.

> [!example]- Reasoning and worked example
>
> **Build one tuple per event key.** The derived union accepts valid pairs and rejects a payload belonging to another event.
>
> ~~~ts
> type Payloads = {created: {id: number}; deleted: {id: number; hard: boolean}};
> type Args = {[K in keyof Payloads]: [name: K, payload: Payloads[K]]}[keyof Payloads];
> function emit(...args: Args): void {
>   console.log(args[0]);
>   console.log(args[1].id);
> }
> emit("created", {id: 7});
> function invalidPayload() {
>   const created = {id: 7};
>   // @ts-expect-error deleted requires the hard-delete flag
>   emit("deleted", created);
> }
> ~~~
>
> **Expected:** `created`, `7`. The mapped type creates a correlated tuple for each key. If name and payload were separately typed as unions, the invalid combination could slip through.

> [!question]- Interviewer follow-ups
>
> **Can a single Record value type give every handler its exact payload?** A mapped type gives each handler its corresponding argument type, for example `{[K in keyof Payloads]: (payload: Payloads[K]) => void}`. A Record with one shared value type applies that type to every key.
>
> **What if emit receives data from a message broker?** Static tuple types do not validate bytes. Parse and validate the event name and payload at the runtime boundary.
>
> **Why not use one enormous conditional type?** It can preserve relationships but makes diagnostics harder. Prefer the clearest signature that keeps the actual contract safe.

> [!hint]- Quick revision
>
> Map key to payload. Distribute into correlated tuples. Avoid independent name and payload unions.
>
> **Search terms** · correlated union, mapped tuple, keyed generic, event bus, indexed access
>
> [TypeScript generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
>
> [Related question TS-009](<03 TypeScript Generics and relationships.md#ts-009>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)

## TS-040

When does variance matter for a callback type? Explain why a callback that handles only `Dog` should not automatically be accepted where one may receive any `Animal`.

*Rank 32 · Generics and relationships · Choose · Medium*

> [!success]- Interview answer
>
> A callback parameter is an input position. A consumer promising to call a handler with any Animal cannot safely accept one that only understands Dog, because it might send a Cat. Under strictFunctionTypes, function parameter checking is contravariant for ordinary function types. Outputs are covariant: a function returning Dog can be used where Animal is expected. I would keep strict mode enabled and check method syntax carefully because some method declarations retain more permissive behavior for compatibility.

> [!example]- Reasoning and worked example
>
> **Register a handler that promises to accept every animal.** A Dog-only callback cannot fulfil that contract.
>
> ~~~ts
> type Animal = {name: string};
> type Dog = Animal & {bark(): void};
> function register(handler: (animal: Animal) => void): void {
>   handler({name: "cat"});
> }
> const anyAnimal = (animal: Animal) => console.log(animal.name);
> register(anyAnimal);
> const dogOnly = (dog: Dog) => dog.bark();
> function invalidRegistration() {
>   // @ts-expect-error this handler cannot accept every Animal
>   register(dogOnly);
> }
> ~~~
>
> **Expected:** `cat`. The valid callback can handle the value register supplies. The unused invalid function tests that strict checking rejects the narrower input callback.

> [!question]- Interviewer follow-ups
>
> **Why is the opposite direction safe?** A callback that handles any Animal can also handle a Dog, so it can satisfy an API that only promises Dog inputs.
>
> **What is covariance?** A producer of Dog can safely be treated as a producer of Animal because every Dog is an Animal.
>
> **Do arrays follow the same rule?** TypeScript has compatibility behaviors around mutable arrays and method signatures. Explain the actual code path and keep strict function contracts for callbacks.

> [!hint]- Quick revision
>
> Callback consumes its parameter. Broader consumer can stand in for narrower; Dog-only cannot promise to handle any Animal.
>
> **Search terms** · variance, contravariance, covariance, strictFunctionTypes, callback safety
>
> [TypeScript function types](https://www.typescriptlang.org/docs/handbook/2/functions.html)
>
> [Related question TS-009](<03 TypeScript Generics and relationships.md#ts-009>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)

## TS-043

A dictionary read may miss, but its type is declared `Record<string, User>`. How does `noUncheckedIndexedAccess` change the result type and what runtime check remains necessary?

*Rank 35 · Generics and relationships · Code · Medium*

> [!success]- Interview answer
>
> Without noUncheckedIndexedAccess, an index signature can make a missing key look like a definite User. With the option enabled, an indexed read includes undefined, reflecting that the key may not exist. The caller must handle absence before reading User fields. The option improves static honesty but does not look up or validate a value; ordinary runtime control flow is still needed.

> [!example]- Reasoning and worked example
>
> **Treat the lookup as optional and branch before reading the user.**
>
> ~~~ts
> type User = {name: string};
> const users: Record<string, User> = {"u-7": {name: "Ari"}};
> function find(id: string): string {
>   if (!Object.hasOwn(users, id)) return "missing";
>   const user = users[id];
>   return user ? user.name : "missing";
> }
> console.log(find("u-7"));
> console.log(find("u-9"));
> console.log(find("toString"));
> ~~~
>
> **Expected:** `Ari`, `missing`, `missing`. Object.hasOwn excludes inherited keys such as toString. Under noUncheckedIndexedAccess, the indexed read still has type User | undefined, so the value is checked before reading name.

> [!question]- Interviewer follow-ups
>
> **Does this option affect array indexing?** Yes. An array element lookup can also be undefined, even when the array's element type is User.
>
> **Can a non-null assertion fix the lookup?** It suppresses the warning but does not ensure the key exists. Use it only when another invariant truly proves presence.
>
> **What if absence is an error?** Return a Result or throw a documented not-found error after checking the lookup.

> [!hint]- Quick revision
>
> Index signature read becomes possibly undefined. Check presence before property access. Runtime lookup semantics stay in the code.
>
> **Search terms** · noUncheckedIndexedAccess, index signature, undefined, dictionary lookup
>
> [TypeScript compiler options](https://www.typescriptlang.org/tsconfig/noUncheckedIndexedAccess.html)
>
> [Related question TS-018](<05 TypeScript Type construction and transformations.md#ts-018>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)
