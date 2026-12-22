# JavaScript · Objects and prototypes

[JavaScript interview index](<00 - JavaScript Interview Index.md>)

[Rank 8 · JS-016](#js-016) · [Rank 11 · JS-017](#js-017) · [Rank 27 · JS-018](#js-018) · [Rank 34 · JS-019](#js-019) · [Rank 47 · JS-020](#js-020)

## JS-016

You update `copy.profile.city` after `const copy = {...user}` and the original changes. Which objects were copied? Show a safe nested update and explain when to use `structuredClone`.

*Rank 8 · Objects and prototypes · Debug · Medium*

> [!success]- Interview answer
>
> Object spread creates a fresh outer object from the source’s own enumerable properties. If profile is an object, its reference is copied. Editing the city through either name therefore edits the same profile. I’d copy the path I intend to change, leaving untouched subtrees shared. When I need an independent graph of supported values, structuredClone can copy nested data and cycles, but it has different costs and type limitations.

> [!example]- Reasoning and worked example
>
> **Test identity at both levels.** Both examples begin with the same user. The first edit is deliberately unsafe.
>
> ~~~js
> const user = {profile: {city: "Pune"}, flags: ["active"]};
> const copy = {...user};
> copy.profile.city = "Delhi";
> console.log(copy === user, copy.profile === user.profile, user.profile.city);
> const updated = {...user, profile: {...user.profile, city: "Kochi"}};
> console.log(user.profile.city, updated.profile.city, updated.flags === user.flags);
> const cloned = structuredClone(user);
> cloned.flags.push("new");
> console.log(user.flags.length, cloned.flags.length);
> ~~~
>
> **Expected:** `false true Delhi`, `Delhi Kochi true`, `1 2`. The second update copies the profile but continues sharing flags. That works while neither owner mutates flags. A full clone traverses the supported graph, which can be expensive for a large state tree.

> [!question]- Interviewer follow-ups
>
> **Does destructuring create a deep copy?** Extracting profile into a local name still points at the same object. Rest syntax makes another shallow container for the remaining properties.
>
> **Can structuredClone preserve arbitrary classes and functions?** Functions cannot be cloned this way. Do not depend on custom prototype behavior, getters or original property descriptors surviving. Reconstruct domain objects explicitly.
>
> **What if the source has a large ArrayBuffer?** For transferable data, a transfer list can move ownership and detach the original buffer. Use it only when existing consumers can relinquish access.

> [!hint]- Quick revision
>
> Follow references through the changed path. Check which branches intentionally share identity after the edit.
>
> **Search terms** · spread, shallow copy, structuredClone, aliasing, immutable update
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/API/Window/structuredClone)
>
> [Related question JS-011](<03 - JavaScript Values and equality.md#js-011>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)

## JS-017

Where does JavaScript look for a method that is missing from an object itself? Trace an inherited method, an own override and deletion of that override.

*Rank 11 · Objects and prototypes · Explain · Medium*

> [!success]- Interview answer
>
> A normal property read first checks the object’s own properties. If the key is missing, lookup continues through its prototype and successively higher prototypes until a match or null. Calling an inherited method through the child still supplies that child as the receiver. An own method with the same name shadows the inherited one. Deleting a configurable own method exposes the inherited implementation again.

> [!example]- Reasoning and worked example
>
> **Separate the function’s location from its receiver.** Both objects below have a name. The method lives on the parent but reads the property of the object used at the call site.
>
> ~~~js
> const base = {name: "base", label() { return this.name; }};
> const child = Object.create(base);
> child.name = "child";
> console.log(child.label(), Object.hasOwn(child, "label"), "label" in child);
> child.label = function () { return "own"; };
> console.log(child.label(), base.label());
> delete child.label;
> console.log(child.label(), Object.getPrototypeOf(child) === base);
> ~~~
>
> **Expected:** `child false true`, `own base`, `child true`. The in operator sees the inherited member. Object.hasOwn checks one level. Removing the override leaves the link to base intact.

> [!question]- Interviewer follow-ups
>
> **What if I assign undefined instead of deleting?** A matching own property still ends lookup. Calling the resulting undefined value as a function throws TypeError.
>
> **Does assigning a property always create an own property?** No. An inherited setter can handle the assignment, and a nonwritable property can prevent it. Inspect the descriptor before assuming ordinary data-property behavior.
>
> **How would you create a dictionary with no inherited application keys?** Use Object.create(null) and Object.hasOwn for string keys, or choose a Map for explicit keyed collection operations.

> [!hint]- Quick revision
>
> Locate the property separately from the call receiver. Check own presence before interpreting an undefined result.
>
> **Search terms** · prototype, shadowing, Object.hasOwn, in, receiver
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain)
>
> [Related question JS-006](<02 - JavaScript Functions and receivers.md#js-006>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)

## JS-018

What does `new` do with a constructor function? Compare an instance field, a prototype method and a static method after rewriting it as a class.

*Rank 27 · Objects and prototypes · Explain · Medium*

> [!success]- Interview answer
>
> For a normal constructible function, new creates an object linked to the constructor’s prototype, invokes the constructor with that object as this and normally returns it. An explicitly returned object can replace it. A class gives similar prototype-based method sharing with additional rules. Fields belong to each instance, regular class methods live on the prototype and static methods belong to the class constructor itself.

> [!example]- Reasoning and worked example
>
> **Check the actual owners.** Compare two instances, then deliberately replace the object produced by a constructor.
>
> ~~~js
> function Old(name) { this.name = name; }
> Old.prototype.label = function () { return this.name; };
>
> class User {
>   constructor(name) { this.name = name; }
>   label() { return this.name; }
>   static guest() { return new User("guest"); }
> }
> const a = new User("A"), b = User.guest();
> console.log(new Old("old").label(), b.label());
> console.log(Object.hasOwn(a, "name"), Object.hasOwn(a, "label"));
> console.log(a.label === b.label, Object.getPrototypeOf(a) === User.prototype);
> console.log(typeof a.guest);
> function Override() { this.id = 1; return {id: 2}; }
> console.log(new Override().id);
> ~~~
>
> **Expected:** `old guest`, `true false`, `true true`, `undefined`, `2`. Each instance can have different data while sharing the same function. The returned object in Override replaces the newly allocated receiver. A primitive return from this base constructor would be ignored.

> [!question]- Interviewer follow-ups
>
> **Can I invoke User without new?** Class constructors reject ordinary calls. A normal function can be callable both ways, though its code may assume a constructed receiver.
>
> **Why does an arrow field compare unequal on two instances?** Its initializer constructs a new function for each instance. The lexical receiver is convenient, but the function is no longer shared on the prototype.
>
> **What changes for a derived class?** A derived constructor must initialize this through super before using it on the ordinary construction path. Base construction establishes the instance first.

> [!hint]- Quick revision
>
> Locate data, shared behavior and factories separately. Inspect the prototype link and explicit constructor return.
>
> **Search terms** · new, constructor, prototype methods, class fields, static
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/new)
>
> [Related question JS-017](<04 - JavaScript Objects and prototypes.md#js-017>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)

## JS-019

What does `Object.freeze` actually prevent? Compare it to `const`, `Object.seal` and a nested immutable update when a configuration contains arrays.

*Rank 34 · Objects and prototypes · Compare · Medium*

> [!success]- Interview answer
>
> Const protects the variable binding. Seal prevents extensions and makes existing own properties nonconfigurable, but an already writable data property can still change. Freeze also makes own data properties nonwritable. Neither recursively freezes nested values. I’d copy any array I plan to modify and freeze the relevant layers when I need runtime enforcement. I’d still document ownership of nested objects.

> [!example]- Reasoning and worked example
>
> **Run in strict mode.** A rejected assignment throws, making the distinction explicit.
>
> ~~~js
> "use strict";
> const config = Object.seal({retries: 1, labels: ["A"]});
> config.retries = 2;
> console.log(config.retries);
> Object.freeze(config);
> try { config.retries = 3; }
> catch (error) { console.log(error.name); }
> config.labels.push("B");
> const updated = Object.freeze({
>   ...config,
>   labels: Object.freeze([...config.labels, "C"])
> });
> console.log(config.labels.join(""), updated.labels.join(""));
> console.log(Object.isFrozen(config), Object.isFrozen(config.labels));
> ~~~
>
> **Expected:** `2`, `TypeError`, `AB ABC`, `true false`. The original labels array remains mutable even though the property referring to it cannot be replaced. The updated object has its own frozen array. Its elements here are immutable strings.

> [!question]- Interviewer follow-ups
>
> **What about accessor properties?** A frozen accessor can still have a setter that changes separate state. Freezing property descriptors does not make every observable behavior constant.
>
> **Can I just recursively freeze everything?** Account for cycles, shared references and objects owned by other modules. A blanket deep freeze can alter behavior far outside the intended configuration boundary.
>
> **Why create a new object for an update?** It preserves existing readers’ snapshot when all changed branches have independent storage. Replacement by itself does not protect unchanged mutable branches.

> [!hint]- Quick revision
>
> Separate rebinding, adding or deleting keys, replacing a value and editing the value’s contents.
>
> **Search terms** · Object.freeze, Object.seal, const, nested arrays, property descriptors
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/freeze)
>
> [Related question JS-016](<04 - JavaScript Objects and prototypes.md#js-016>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)

## JS-020

Design a record that exposes a computed full name and keeps an internal ID out of normal property enumeration. Which property descriptors matter, and does this make the ID private?

*Rank 47 · Objects and prototypes · Design · Medium*

> [!success]- Interview answer
>
> I’d use a getter to compute fullName from the current first and last names. For an ID that should be readable but absent from normal key enumeration, I’d define a nonenumerable own property, with writable and configurable set according to the update policy. That only changes discoverability through certain operations. If access itself must be restricted inside the class, I’d use a private field and expose only the behavior callers need.

> [!example]- Reasoning and worked example
>
> **Compare what three different readers can see.** The ID is intentionally readable, fixed and absent from Object.keys. The getter remains current after a change.
>
> ~~~js
> const record = {
>   first: "Mira",
>   last: "K",
>   get fullName() { return this.first + " " + this.last; }
> };
> Object.defineProperty(record, "id", {
>   value: 7, enumerable: false, writable: false, configurable: false
> });
> console.log(Object.keys(record).join(","));
> console.log(record.id, Reflect.ownKeys(record).includes("id"));
> record.last = "R";
> console.log(record.fullName);
> const copy = {...record};
> record.last = "S";
> console.log(copy.fullName, record.fullName, Object.hasOwn(copy, "id"));
> ~~~
>
> **Expected:** `first,last,fullName`, `7 true`, `Mira R`, `Mira R Mira S false`. Spread evaluates the enumerable getter and copies its current result as data. The getter itself does not survive that operation. The nonenumerable ID stays on the original.

> [!question]- Interviewer follow-ups
>
> **Can I mark a getter writable?** Writable belongs to data descriptors. An accessor uses get and optionally set. Mixing both descriptor kinds on one property is invalid.
>
> **What does configurable control?** It constrains deletion and changes to the descriptor. A nonconfigurable, nonwritable data property cannot be replaced with a different value through ordinary assignment.
>
> **Can I safely send this object to a client because the ID is nonenumerable?** Build an explicit response with permitted fields. A different serializer or direct access can reveal an ordinary nonenumerable property.

> [!hint]- Quick revision
>
> Separate the value calculation, visibility during enumeration, write permissions and actual access control.
>
> **Search terms** · getter, own property descriptors, enumerable, writable, configurable, private field
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/defineProperty)
>
> [Related question JS-019](<04 - JavaScript Objects and prototypes.md#js-019>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)
