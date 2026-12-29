# Python · Names and object semantics

[Python interview index](<00 - Python Interview Index.md>)

[Rank 2 · PY-001](#py-001) · [Rank 6 · PY-003](#py-003) · [Rank 11 · PY-002](#py-002) · [Rank 17 · PY-004](#py-004) · [Rank 34 · PY-005](#py-005)

## PY-001

A function is defined as `def collect(x, seen=[]): seen.append(x); return seen`. What do `a = collect(1)` and `b = collect(2)` leave in `a` and `b`? Fix the contract without discarding a caller-supplied empty list.

*Rank 2 · Names and object semantics · Trace · Easy*

> [!success]- Interview answer
>
> Both names end up pointing to the same list containing 1 and 2. Python evaluates the default expression when it executes the function definition. Each omitted argument reuses that object. After the first call a refers to the list containing 1. The second call appends to that same list, so reading a again shows both values. I’d create a fresh list inside the function when the argument is omitted and preserve a list the caller supplies.

> [!example]- Reasoning and worked example
>
> **Check identity as well as content.** This version reserves a private sentinel for omission. Explicit None is invalid here. A simpler None default is enough if None and omission mean the same thing.
>
> ~~~python
> def original(x, seen=[]):
>     seen.append(x)
>     return seen
>
> a = original(1)
> b = original(2)
> print(a, b, a is b)
>
> _missing = object()
>
> def collect(x, seen=_missing):
>     if seen is _missing:
>         seen = []
>     if not isinstance(seen, list):
>         raise TypeError("expected a list")
>     seen.append(x)
>     return seen
>
> print(collect(1), collect(2))
> provided = []
> print(collect(3, provided) is provided, provided)
> ~~~
>
> **Expected:** `[1, 2] [1, 2] True`, `[1] [2]`, `True [3]`. The third output catches a tempting bug. Using `seen = seen or []` would replace an empty caller-owned list because it is falsy.

> [!question]- Interviewer follow-ups
>
> **Would assigning seen = [x] update the caller?** That changes the local binding. Appending changes the object the caller still references.
>
> **Does it only affect lists?** A dictionary, set or custom mutable default can carry state between calls too. Even a timestamp expression evaluated in a default can become stale.
>
> **What if shared state is intentional?** Make its owner, lifetime, synchronization and reset policy explicit. A bounded cache with a clear operation is easier to test than a hidden list in function defaults.

> [!hint]- Quick revision
>
> Ask when the default was built, which calls share it and whether the caller owns the supplied value.
>
> **Search terms** · mutable defaults, aliasing, sentinel, argument binding
>
> [Python 3.13 reference](https://docs.python.org/3.13/tutorial/controlflow.html)
>
> [Related question PY-013](<03 - Python Functions and decorators.md#py-013>) · [Return to ranked index](<00 - Python Interview Index.md>)

## PY-003

You copy a list of customer dictionaries with `rows.copy()`. Changing a nested address in the copy changes the original. Draw the references and choose a safe copy strategy.

*Rank 6 · Names and object semantics · Debug · Medium*

> [!success]- Interview answer
>
> Rows.copy creates a new outer list. Both lists still point to the same dictionaries, and those dictionaries point to the same address objects. If I only need to edit one address, I’d copy the list, the affected row and that address along the path. If the caller needs an independent mutable graph I’d consider deepcopy after checking cost and which references should remain shared.

> [!example]- Reasoning and worked example
>
> **Draw the ownership path.** In the first version both list slots reach the same row. The second version replaces just the paths it intends to edit.
>
> ~~~python
> from copy import deepcopy
>
> shared = {"city": "Pune"}
> rows = [{"address": shared}, {"address": shared}]
> shallow = rows.copy()
> shallow[0]["address"]["city"] = "Delhi"
> print(rows[0]["address"]["city"], shallow is rows)
>
> edited = rows.copy()
> edited[0] = {**rows[0], "address": {**shared, "city": "Kochi"}}
> print(edited[0]["address"]["city"], rows[0]["address"]["city"])
>
> clone = deepcopy(rows)
> print(clone[0]["address"] is clone[1]["address"])
> print(clone[0]["address"] is shared)
> ~~~
>
> **Expected:** `Delhi False`, `Kochi Delhi`, `True`, `False`. Deepcopy keeps a memo of objects it has already copied. Here the two cloned rows still share one cloned address. They no longer share the original. Copying only the affected path avoids traversing unrelated data, though the outer list copy still takes linear time.

> [!question]- Interviewer follow-ups
>
> **Would copying every row dictionary be enough?** Each new row would still point at its old address. Copy through the last object you plan to mutate.
>
> **What if the graph contains a cycle?** The memo helps deepcopy recognize visited objects and preserve cycles. A custom copy implementation must cooperate with it.
>
> **Would you deepcopy a database session?** A session owns external resources and transaction state. Copy the data needed by the caller and give the session an explicit lifetime.

> [!hint]- Quick revision
>
> Trace aliases one level at a time. Choose the smallest copy that enforces the promised isolation.
>
> **Search terms** · shallow copy, deepcopy, aliases, selective copying
>
> [Python 3.13 reference](https://docs.python.org/3.13/library/copy.html)
>
> [Related question PY-001](<01 - Python Names and object semantics.md#py-001>) · [Return to ranked index](<00 - Python Interview Index.md>)

## PY-002

When do `is` and `==` give different answers? Explain why a check against `None` should behave differently from a check against a customer ID.

*Rank 11 · Names and object semantics · Compare · Easy*

> [!success]- Interview answer
>
> Is asks whether two expressions refer to the very same object. Double equals asks whether their values compare equal under the type’s comparison rules. A customer ID is usually a value, so I’d compare it by equality. None is a singleton sentinel. Checking identity expresses exactly what I need and avoids running user-defined equality code. I would never rely on two equal strings sharing an object.

> [!example]- Reasoning and worked example
>
> **Distinguish three cases.** Equal contents can live in separate objects. Two names can also refer to one object. Finally, a custom comparison can claim equality with an unrelated object.
>
> ~~~python
> a = ["C7"]
> b = ["C7"]
> alias = a
> print(a == b, a is b)
> print(alias is a)
>
> class Loose:
>     def __eq__(self, other):
>         return True
>
> v = Loose()
> print(v == None, v is None)
> print(bool(0), 0 is None)
> ~~~
>
> **Expected:** `True False`, `True`, `True False`, `False False`. The intentionally bad equality method shows why a comparison can misclassify a present value. The final case shows that falsy values such as zero can still be valid data.

> [!question]- Interviewer follow-ups
>
> **Why did is appear to work on two strings in the shell?** An implementation may share constants or intern some strings. A separately decoded value can behave differently. Use equality for content.
>
> **What should `__eq__` return for an unsupported comparison?** Returning NotImplemented lets Python try the other operand’s comparison logic when appropriate. That differs from deliberately returning False.
>
> **Can a value compare unequal to itself?** A floating-point NaN does. Binding that same object to two names still makes their identity comparison true.

> [!hint]- Quick revision
>
> Use identity for exact objects and sentinels. Use equality for business values. Test falsy-but-present input.
>
> **Search terms** · is, equality, identity, None, interning
>
> [Python 3.13 reference](https://docs.python.org/3.13/reference/datamodel.html)
>
> [Related question PY-006](<02 - Python Collections and transformations.md#py-006>) · [Return to ranked index](<00 - Python Interview Index.md>)

## PY-004

A function mutates a list with `append`, then assigns a new list to its parameter. What does the caller see? How can `+=` change the answer for a list versus a tuple?

*Rank 17 · Names and object semantics · Trace · Easy*

> [!success]- Interview answer
>
> Passing a list binds a local parameter to the same object the caller can reach. Append mutates that object so the caller sees it. Reassigning the parameter only changes the local binding. Plus-equals depends on the type. A list normally extends itself in place. A tuple cannot change its elements, so concatenation creates a tuple and rebinds the local name. I’d check what any other aliases see.

> [!example]- Reasoning and worked example
>
> **Track the original object after the call.** A returned value and a caller’s existing binding can tell different stories.
>
> ~~~python
> def change(xs):
>     xs.append(1)
>     xs = [9]
>     return xs
>
> def extend(xs, extra):
>     xs += extra
>     return xs
>
> a = []
> print(change(a), a)
> b = [1]
> c = (1,)
> new_b = extend(b, [2])
> new_c = extend(c, (2,))
> print(b, new_b is b)
> print(c, new_c, new_c is c)
> ~~~
>
> **Expected:** `[9] [1]`, `[1, 2] True`, `(1,) (1, 2) False`. An in-place operation can return the existing object. The assignment step still binds the result to the target. Replacing the list operation with `xs = xs + extra` would leave the original list unchanged.

> [!question]- Interviewer follow-ups
>
> **Can a tuple still expose mutable state?** Yes. A list stored inside it can be modified. The tuple still points at the same list.
>
> **What does a custom type control?** Its `__iadd__` can mutate in place or return a new value. Python can fall back to ordinary addition if the in-place operation is unavailable.
>
> **How would you promise no caller-visible mutation?** Build a fresh result and avoid editing shared nested objects. Document any intentional sharing and test both contents and identity.

> [!hint]- Quick revision
>
> Follow each binding to an object. Ask whether the operation mutates it, creates a replacement or does both.
>
> **Search terms** · argument sharing, mutation, rebinding, augmented assignment, `__iadd__`
>
> [Python 3.13 reference](https://docs.python.org/3.13/reference/simple_stmts.html)
>
> [Related question PY-003](<01 - Python Names and object semantics.md#py-003>) · [Return to ranked index](<00 - Python Interview Index.md>)

## PY-005

Why does `grid = [[0] * 3] * 2` update both rows after `grid[0][1] = 9`? Fix it and explain how this differs from repeating an immutable scalar.

*Rank 34 · Names and object semantics · Trace · Medium*

> [!success]- Interview answer
>
> The inner list is built once. Repeating the outer list copies two references to that same row. Assigning through the first row changes the shared object, so the second row shows 9 too. I’d create each row separately with a comprehension. Repeating the integer zero inside a row is fine here because integers cannot be changed in place and assignment replaces just one slot.

> [!example]- Reasoning and worked example
>
> **Check object identity before comparing values.** Two newly constructed rows can look identical and still be independent.
>
> ~~~python
> bad = [[0] * 3] * 2
> bad[0][1] = 9
> print(bad, bad[0] is bad[1])
>
> good = [[0] * 3 for _ in range(2)]
> good[0][1] = 9
> print(good, good[0] is good[1])
>
> cells = [[[] for _ in range(2)] for _ in range(2)]
> cells[0][0].append(7)
> print(cells[0][1], cells[1][0])
> ~~~
>
> **Expected:** `[[0, 9, 0], [0, 9, 0]] True`, `[[0, 9, 0], [0, 0, 0]] False`, `[] []`. The last case constructs each mutable cell independently. A real r by c grid needs O(r × c) slots and independent state wherever mutation is expected.

> [!question]- Interviewer follow-ups
>
> **Would bad.copy fix it?** That copies just the outer list. Its entries still reach the shared row.
>
> **Would deepcopy automatically create independent rows?** Deepcopy normally preserves sharing within the copied graph using its memo. Reconstruct each row when you want to break the alias deliberately.
>
> **What if I assign bad[0] = [9, 9, 9]?** That replaces one outer reference. The second row still refers to the old object. Editing a slot inside a row targets a different object.

> [!hint]- Quick revision
>
> Count object constructions, then count references. Build fresh mutable state at every level that must vary independently.
>
> **Search terms** · list repetition, shared rows, nested comprehensions, mutable cells
>
> [Python 3.13 reference](https://docs.python.org/3.13/library/stdtypes.html)
>
> [Related question PY-003](<01 - Python Names and object semantics.md#py-003>) · [Return to ranked index](<00 - Python Interview Index.md>)
