# Python · Classes and protocols

[Python interview index](<00 - Python Interview Index.md>)

[Rank 14 · PY-024](#py-024) · [Rank 18 · PY-025](#py-025) · [Rank 26 · PY-026](#py-026) · [Rank 31 · PY-027](#py-027) · [Rank 40 · PY-028](#py-028)

## PY-024

Design a `User.from_row` alternate constructor that still returns the correct subtype. Where would you use an instance method, class method or static method?

*Rank 14 · Classes and protocols · Choose · Medium*

> [!success]- Interview answer
>
> I’d make from_row a class method and call cls so a subclass receives its own type. An instance method receives the actual user and can read its fields. A static method gets no automatic first argument. I’d use one for a helper tied to the domain that doesn’t depend on instance or class state. If the helper is useful across domains I’d choose a module-level function.

> [!example]- Reasoning and worked example
>
> **Call the factory through a subclass.** A hard-coded User constructor would silently discard the requested subtype.
>
> ~~~python
> class User:
>     def __init__(self, name):
>         self.name = name
>
>     @staticmethod
>     def clean(raw):
>         return raw.strip()
>
>     @classmethod
>     def from_row(cls, row):
>         return cls(cls.clean(row["name"]))
>
>     def label(self):
>         return self.name
>
> class Admin(User):
>     def label(self):
>         return "admin " + super().label()
>
> u = Admin.from_row({"name": " Mira "})
> print(type(u).__name__, u.label())
> print(User.label(u))
> print(User.clean(" Kai "))
> ~~~
>
> **Expected:** `Admin admin Mira`, `Mira`, `Kai`. Accessing u.label binds the selected function to u. Calling User.label explicitly chooses the base implementation and passes u manually. The static method receives only its supplied argument.

> [!question]- Interviewer follow-ups
>
> **What if Admin requires an additional constructor argument?** The inherited factory assumes compatible construction. Override from_row to extract the additional field or delegate to a subtype-specific construction hook.
>
> **Why call cls.clean rather than User.clean?** It permits a subclass to provide a different normalization rule. Decide whether that variation is valid before allowing it.
>
> **Does `__init__` return the instance?** Construction normally creates it through `__new__` and then initializes it with `__init__`, which must return None. The factory returns the constructed object.

> [!hint]- Quick revision
>
> Instance methods bind an object, class methods bind the receiving class and static methods bind neither.
>
> **Search terms** · classmethod, staticmethod, self, cls, descriptor binding
>
> [Python 3.13 reference](https://docs.python.org/3.13/tutorial/classes.html)
>
> [Related question PY-012](<03 - Python Functions and decorators.md#py-012>) · [Return to ranked index](<00 - Python Interview Index.md>)

## PY-025

In a diamond hierarchy `D(B, C)` where B and C both extend A, each method logs its class and calls `super()` until A stops. What is the order for `D().run()`?

*Rank 18 · Classes and protocols · Trace · Hard*

> [!success]- Interview answer
>
> The log is D, B, C, A. Python computes a method resolution order for the actual class. Super starts its search after the class containing the current method in that order, while retaining the same instance. So when B runs on a D, its next implementation is C. The shared ancestor A appears only once. Every participating class must cooperate for this chain to work.

> [!example]- Reasoning and worked example
>
> **Run B in two contexts.** Keep its implementation unchanged and change the receiver.
>
> ~~~python
> class A:
>     def run(self):
>         return ["A"]
>
> class B(A):
>     def run(self):
>         return ["B"] + super().run()
>
> class C(A):
>     def run(self):
>         return ["C"] + super().run()
>
> class D(B, C):
>     def run(self):
>         return ["D"] + super().run()
>
> print([t.__name__ for t in D.__mro__])
> print(" ".join(D().run()))
> print(" ".join(B().run()))
> ~~~
>
> **Expected:** `['D', 'B', 'C', 'A', 'object']`, `D B C A`, `B A`. The C3 linearization respects local base ordering and preserves established ancestor order. A is deferred until both branches that precede it have been considered. B alone has no C in its search path.

> [!question]- Interviewer follow-ups
>
> **What if B calls A.run(self) directly?** It jumps to A and skips C. Calling each base manually can also execute a shared ancestor twice.
>
> **How do constructors cooperate?** Adopt compatible signatures. Each class consumes its own arguments and passes the remainder onward, ensuring no stray arguments reach object.`__init__`.
>
> **When would you stop using this design?** If delivery, auditing and validation require an explicit order or independent replacement, inject collaborators and make the sequence visible instead of relying on a fragile inheritance chain.

> [!hint]- Quick revision
>
> Read the receiver’s MRO. Start after the current class. Every intermediate implementation must pass control onward.
>
> **Search terms** · MRO, C3, super, cooperative inheritance, diamond
>
> [Python 3.13 reference](https://docs.python.org/3.13/howto/mro.html)
>
> [Related question PY-024](<05 - Python Classes and protocols.md#py-024>) · [Return to ranked index](<00 - Python Interview Index.md>)

## PY-026

Two instances unexpectedly share a list declared on their class. Why? Show a fix using a normal class and another using a dataclass.

*Rank 26 · Classes and protocols · Debug · Easy*

> [!success]- Interview answer
>
> A list defined in the class body is created when that body runs. If an instance has no attribute of its own with that name, lookup can find the shared class list. Appending mutates the same object for both instances. I’d create a fresh list in each initializer or use a dataclass field with default_factory=list. The factory has to create a new object each time.

> [!example]- Reasoning and worked example
>
> **Show the broken case before testing the fix.** Keep two instances alive together so the test catches accidental sharing.
>
> ~~~python
> from dataclasses import dataclass, field
>
> class Shared:
>     tags = []
>
> class Normal:
>     def __init__(self):
>         self.tags = []
>
> @dataclass
> class Ticket:
>     tags: list[str] = field(default_factory=list)
>
> for kind in (Shared, Normal, Ticket):
>     first, second = kind(), kind()
>     first.tags.append("urgent")
>     print(kind.__name__, second.tags, first.tags is second.tags)
> ~~~
>
> **Expected:** `Shared ['urgent'] True`, `Normal [] False`, `Ticket [] False`. Each field factory is called when that instance needs its default. Passing an existing list explicitly can still share it. Define whether the constructor should defensively copy supplied data.

> [!question]- Interviewer follow-ups
>
> **What if first.tags = [] runs before append?** The assignment creates an instance attribute in this ordinary class and hides the class value for first. Other instances still see the class attribute.
>
> **Why not write tags: list[str] = [] in the dataclass?** Modern dataclasses reject that unhashable default. Use a factory. A factory returning one global list would still recreate the bug.
>
> **When is a class attribute appropriate?** For intentionally shared configuration such as a constant category name. Annotate class-only dataclass attributes with ClassVar when they should be excluded from instance fields.

> [!hint]- Quick revision
>
> Ask where the object was created. Test two instances and distinguish assigning an attribute from mutating its value.
>
> **Search terms** · class attributes, instance attributes, dataclass, default_factory
>
> [Python 3.13 reference](https://docs.python.org/3.13/library/dataclasses.html)
>
> [Related question PY-001](<01 - Python Names and object semantics.md#py-001>) · [Return to ranked index](<00 - Python Interview Index.md>)

## PY-027

An order should compare by tenant and order ID, while the display label can change. Would you use a frozen dataclass as a dictionary key? Show a design that keeps lookups safe.

*Rank 31 · Classes and protocols · Design · Medium*

> [!success]- Interview answer
>
> I’d put tenant and order ID into a small frozen dataclass and use that as the key. I’d keep the mutable display label on the order stored as the value. With the default equality settings, a frozen dataclass can generate a hash based on the comparable fields. Those fields must themselves have stable hashes. Separating identity makes it obvious that a label change should never affect a lookup.

> [!example]- Reasoning and worked example
>
> **Test reconstruction and tenant isolation.** Two requests can independently construct the same logical key. A second tenant can legitimately use the same order number.
>
> ~~~python
> from dataclasses import dataclass, field
>
> @dataclass(frozen=True)
> class OrderKey:
>     tenant: str
>     order_id: int
>
> @dataclass
> class Order:
>     key: OrderKey
>     label: str = field(compare=False)
>
> key = OrderKey("A", 3)
> orders = {key: Order(key, "new")}
> orders[key].label = "shipped"
> assert orders[key] == Order(OrderKey("A", 3), "different label")
> print(orders[OrderKey("A", 3)].label)
> print(OrderKey("B", 3) in orders)
> print(len({key, OrderKey("A", 3)}))
> ~~~
>
> **Expected:** `shipped`, `False`, `1`. The display label can change without changing the lookup path. The assertion verifies a separate promise about the order itself. Excluding the label from comparison lets orders with the same key compare equal even when their labels differ.

> [!question]- Interviewer follow-ups
>
> **What if the frozen key contains a list?** Freezing blocks ordinary field assignment but leaves nested objects untouched. A generated hash that includes a list fails. Use immutable components throughout the key.
>
> **Why not unsafe_hash=True?** Generating a method cannot make mutable identity stable. A field change can strand an entry in a dictionary.
>
> **What if a tenant is corrected?** Construct a new key, check for conflicts and update the index and order together. Avoid mutating an indexed identity in place.

> [!hint]- Quick revision
>
> Separate identity from display state. Test equality with a fresh key, another tenant and a changed label.
>
> **Search terms** · frozen dataclass, generated hash, equality, composite key
>
> [Python 3.13 reference](https://docs.python.org/3.13/library/dataclasses.html)
>
> [Related question PY-006](<02 - Python Collections and transformations.md#py-006>) · [Return to ranked index](<00 - Python Interview Index.md>)

## PY-028

A public `balance` attribute now requires validation on every write. Can you introduce a property without changing callers? What happens if the setter assigns to `self.balance`?

*Rank 40 · Classes and protocols · Design · Medium*

> [!success]- Interview answer
>
> Yes. I’d expose a property named balance so existing reads and assignments retain attribute syntax. The getter reads a separate backing field. The setter validates first and updates that field only after success. Assigning self.balance inside its own setter triggers the same descriptor again and eventually raises RecursionError. I’d route initialization through the setter as well so new objects follow the same rule.

> [!example]- Reasoning and worked example
>
> **Check what happens after a failed write.** For this example balances must be nonnegative integer cents. A real ledger might permit overdrafts or require explicit transactions.
>
> ~~~python
> class Account:
>     def __init__(self, cents):
>         self.balance = cents
>
>     @property
>     def balance(self):
>         return self._cents
>
>     @balance.setter
>     def balance(self, value):
>         if type(value) is not int or value < 0:
>             raise ValueError("invalid cents")
>         self._cents = value
>
> account = Account(100)
> account.balance = 50
> try:
>     account.balance = -1
> except ValueError as exc:
>     print(exc)
> print(account.balance)
> try:
>     Account(True)
> except ValueError:
>     print("invalid initial value")
> ~~~
>
> **Expected:** `invalid cents`, `50`, `invalid initial value`. A property is a data descriptor. Normal attribute assignment uses its setter, and a failed validation leaves the previous backing value intact. The leading underscore is a convention for internal use. It cannot prevent direct edits by arbitrary callers.

> [!question]- Interviewer follow-ups
>
> **Is this a fully compatible change?** Attribute syntax stays the same, but previously accepted writes can fail and code that inspects `__dict__` may see different keys. Audit serialization and migration paths.
>
> **Does this make balance += 1 atomic?** No. Reading, computing and writing are separate operations. Coordinate the entire update or use a transactional operation.
>
> **When would a method be clearer?** For debit and credit operations that require authorization, persistence, audit or side effects, explicit methods communicate intent better than assignment.

> [!hint]- Quick revision
>
> Keep the public name. Validate before touching separate storage. Test initialization, rejection and the previous value.
>
> **Search terms** · property, descriptor, setter, validation, backing field
>
> [Python 3.13 reference](https://docs.python.org/3.13/library/functions.html)
>
> [Related question PY-024](<05 - Python Classes and protocols.md#py-024>) · [Return to ranked index](<00 - Python Interview Index.md>)
