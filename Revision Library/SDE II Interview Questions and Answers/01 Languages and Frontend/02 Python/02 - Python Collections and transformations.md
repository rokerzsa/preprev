# Python · Collections and transformations

[Python interview index](<00 - Python Interview Index.md>)

[Rank 8 · PY-006](#py-006) · [Rank 12 · PY-007](#py-007) · [Rank 19 · PY-008](#py-008) · [Rank 25 · PY-009](#py-009) · [Rank 38 · PY-010](#py-010)

## PY-006

How does a Python dictionary find a key? Can `(1, 2)`, `(1, [])` and an instance whose hash depends on a mutable field serve as reliable keys?

*Rank 8 · Collections and transformations · Explain · Medium*

> [!success]- Interview answer
>
> A dictionary uses a hash to locate candidate entries and checks identity or equality to find a match. Equal keys must have equal hashes, and a key’s hash must stay stable. A tuple of integers works. A tuple containing a list fails because hashing the tuple needs the list’s hash. A custom key whose hash changes with a field is unsafe. I’d key the dictionary by a stable identifier and keep the changing state in the value.

> [!example]- Reasoning and worked example
>
> **A collision is a candidate match.** Force every key to have the same hash and let equality decide. This artificial hash is for testing only.
>
> ~~~python
> from dataclasses import dataclass
>
> @dataclass(frozen=True)
> class Key:
>     id: int
>     def __hash__(self):
>         return 1
>
> labels = {Key(1): "A", Key(2): "B"}
> labels[Key(1)] = "new"
> print(len(labels), labels[Key(2)], labels[Key(1)])
> print({(1, 2): "ok"}[(1, 2)])
> try:
>     hash((1, []))
> except TypeError:
>     print("unhashable")
> ~~~
>
> **Expected:** `2 B new`, `ok`, `unhashable`. Equal keys replace the same mapping. Different IDs survive despite their collision. CPython uses a probing scheme over a table. With a useful hash distribution and cheap equality, expect constant-time lookup on average. Severe collisions can make individual operations linear.

> [!question]- Interviewer follow-ups
>
> **Does every immutable container work as a key?** Its hash implementation matters. Tuple contents must be hashable, and freezing a container does not recursively freeze its members.
>
> **What if I implement only `__eq__` on a normal class?** Python ordinarily sets `__hash__` to None when equality is overridden without an explicit hash. That prevents an incompatible inherited identity hash.
>
> **Why can True replace 1 in a dictionary?** They compare equal and have equal hashes. Normalize or tag keys if the business treats booleans and integers differently.

> [!hint]- Quick revision
>
> Check equality, hash consistency and stability for the full lifetime of membership. Test equal-but-distinct keys and real collisions.
>
> **Search terms** · dictionary, hashability, equality, tuple, collisions
>
> [Python 3.13 reference](https://docs.python.org/3.13/reference/datamodel.html)
>
> [Related question PY-003](<01 - Python Names and object semantics.md#py-003>) · [Return to ranked index](<00 - Python Interview Index.md>)

## PY-007

Remove duplicate event IDs while preserving the first occurrence. The input is an iterator of strings. How would your design change if it never ended?

*Rank 12 · Collections and transformations · Code · Easy*

> [!success]- Interview answer
>
> If the input is finite, list of dict.fromkeys gives one entry per distinct string in first-insertion order. For streaming output I’d keep a set of IDs already encountered and yield each new ID immediately. Both need memory proportional to the number of distinct IDs. For a potentially endless input I’d clarify whether deduplication must be exact forever or only within a time or size window.

> [!example]- Reasoning and worked example
>
> **Compare delivery and storage.** The first implementation cannot emit a result until the input ends. The generator can produce a prefix immediately.
>
> ~~~python
> from itertools import islice
>
> def unique(source):
>     seen = set()
>     for ident in source:
>         if ident not in seen:
>             seen.add(ident)
>             yield ident
>
> ids = ["b", "a", "b", "c", "a"]
> print(list(dict.fromkeys(iter(ids))))
> print(list(islice(unique(iter(ids)), 2)))
> print(list(unique([])))
> ~~~
>
> **Expected:** `['b', 'a', 'c']`, `['b', 'a']`, `[]`. Hash lookups give expected O(n) time for n fixed-size IDs and O(u) retained keys for u unique values. The set is used only for membership. Output order follows the input.

> [!question]- Interviewer follow-ups
>
> **Does a generator cap memory automatically?** No. Every distinct ID stays reachable from seen. Even asking for two unique values can wait indefinitely if the stream repeats its first value forever.
>
> **How would you limit the window?** Track arrival times and expire IDs using a queue plus an index. Define whether repeats extend expiry. After expiry an old ID may be emitted again.
>
> **What if duplicate delivery is unacceptable across restarts?** Use a persistent uniqueness constraint and coordinate recording the ID with the business change. An in-memory set disappears on restart.

> [!hint]- Quick revision
>
> Specify first occurrence, when output is available and how long uniqueness must last.
>
> **Search terms** · ordered deduplication, dict.fromkeys, seen set, stream window
>
> [Python 3.13 reference](https://docs.python.org/3.13/library/stdtypes.html)
>
> [Related question PY-006](<02 - Python Collections and transformations.md#py-006>) · [Return to ranked index](<00 - Python Interview Index.md>)

## PY-008

Choose Python containers for a FIFO work queue, fast membership checks, an immutable coordinate and a frequency table. What are the performance traps in each choice?

*Rank 19 · Collections and transformations · Choose · Medium*

> [!success]- Interview answer
>
> I’d use a deque for FIFO work, a set for fast membership, a tuple of immutable coordinates as a key and Counter for frequencies. The access pattern decides the structure. Removing index zero from a list shifts the remaining references. A deque can remove from the left efficiently, but middle indexing isn’t its strength. Hash-based lookups are usually fast given stable and reasonably distributed hashes.

> [!example]- Reasoning and worked example
>
> **Walk one batch through all four choices.** Count every event but schedule each coordinate only once.
>
> ~~~python
> from collections import Counter, deque
>
> queue = deque()
> seen = set()
> counts = Counter()
> for point in [(2, 1), (1, 2), (2, 1)]:
>     counts[point] += 1
>     if point not in seen:
>         queue.append(point)
>         seen.add(point)
>
> while queue:
>     point = queue.popleft()
>     print(point, counts[point])
> print(counts[(9, 9)])
> ~~~
>
> **Expected:** `(2, 1) 2`, `(1, 2) 1`, `0`. The deque preserves the observed order. The set enforces membership. A missing Counter lookup returns zero. Processing takes expected O(n) time for fixed-size keys and O(u) space for u distinct positions.

> [!question]- Interviewer follow-ups
>
> **Do I need both seen and counts?** For positive increments only, enqueue when the count first reaches one. Keep separate membership state if counts can be reset or decremented.
>
> **What about deque(maxlen=100)?** An append to a full bounded deque can drop an item from the opposite end. For work that must never disappear silently use a blocking queue and a defined overload policy.
>
> **Can several threads share the example?** A safe individual deque operation does not protect the membership check and enqueue together. Coordinate the compound step and use queue.Queue for blocking producer-consumer behavior.

> [!hint]- Quick revision
>
> List the operations before picking containers. Test duplicates, empty access and what happens at capacity.
>
> **Search terms** · deque, Counter, set, tuple, FIFO, complexity
>
> [Python 3.13 reference](https://docs.python.org/3.13/library/collections.html)
>
> [Related question PY-007](<02 - Python Collections and transformations.md#py-007>) · [Return to ranked index](<00 - Python Interview Index.md>)

## PY-009

Group employees by department and order each group by descending score, with missing scores last and equal scores retaining input order. How would you implement and test it?

*Rank 25 · Collections and transformations · Code · Medium*

> [!success]- Interview answer
>
> I’d append each record to a list keyed by department, preserving arrival order. Then sort each group with a two-part key. The first part marks missing scores, placing those rows last. For present values I’d negate the numeric score to get descending order. Python sorting is stable, so equal keys keep their original order. I’d explicitly distinguish zero from None and ask how to handle NaN.

> [!example]- Reasoning and worked example
>
> **Test ties, negative scores and missing values together.** Assume finite integer scores or None. The input interleaves departments.
>
> ~~~python
> from collections import defaultdict
>
> rows = [("A", "M", 7), ("B", "K", None), ("A", "R", None),
>         ("A", "L", 7), ("A", "T", -2), ("A", "C", 0)]
> groups = defaultdict(list)
> for department, name, score in rows:
>     groups[department].append((name, score))
>
> def key(row):
>     score = row[1]
>     return (score is None, 0 if score is None else -score)
>
> for department, entries in groups.items():
>     entries.sort(key=key)
>     print(department, [name for name, _ in entries])
> ~~~
>
> **Expected:** `A ['M', 'L', 'C', 'T', 'R']` then `B ['K']`. The two sevens preserve M before L. Zero remains above the negative value. The boolean first component ensures even a negative score precedes a missing one. Grouping takes expected O(n) time. Sorting costs the sum of each group’s size times its logarithm, bounded by O(n log n). The groups retain O(n) records.

> [!question]- Interviewer follow-ups
>
> **Can I use itertools.groupby directly?** It groups consecutive keys. The interleaved input would split department A. Sort by department first or use a dictionary.
>
> **Why avoid reverse=True on this key?** It would also reverse the missing flag and bring absent scores to the front.
>
> **What if input order is unstable across pages?** Stability only preserves the supplied order. Define a durable tie breaker such as a sequence number if pagination must be reproducible.

> [!hint]- Quick revision
>
> Group without losing order. Sort missingness first and score second. Test ties, negative values and zero.
>
> **Search terms** · stable sorting, defaultdict, grouping, tuple key, None last
>
> [Python 3.13 reference](https://docs.python.org/3.13/howto/sorting.html)
>
> [Related question PY-007](<02 - Python Collections and transformations.md#py-007>) · [Return to ranked index](<00 - Python Interview Index.md>)

## PY-010

Merge two ordered lists of customer updates by ID. The latest payload must win while the ID keeps its first position. What changes if duplicate IDs must be rejected instead?

*Rank 38 · Collections and transformations · Code · Medium*

> [!success]- Interview answer
>
> I’d traverse both lists in order and assign each payload under its ID in a dictionary. The first insertion fixes that key’s position. A later assignment replaces its value in place. Returning the values gives first-seen order with the latest payload. If duplicates are errors, check membership before assignment and reject the conflicting ID. I’d confirm that latest means input order rather than an event timestamp.

> [!example]- Reasoning and worked example
>
> **Use a duplicate across the boundary.** Chain consumes the sources without first building a combined list.
>
> ~~~python
> from itertools import chain
>
> def merge(first, second, strict=False):
>     by_id = {}
>     for row in chain(first, second):
>         ident, value = row
>         if strict and ident in by_id:
>             raise ValueError(ident)
>         by_id[ident] = (ident, value)
>     return list(by_id.values())
>
> a = [("B", 1), ("A", 2)]
> b = [("B", 3), ("C", 4)]
> print(merge(a, b))
> print(merge([], []))
> try:
>     merge(a, b, strict=True)
> except ValueError as exc:
>     print("duplicate", exc)
> ~~~
>
> **Expected:** `[('B', 3), ('A', 2), ('C', 4)]`, `[]`, `duplicate B`. Updated B remains first. Deleting the key and inserting it again would move it to the end. Expected time is O(n + m) for the two lists with normal hashing. Storage scales with distinct IDs.

> [!question]- Interviewer follow-ups
>
> **What if the inputs can arrive out of order?** Store the highest accepted version alongside the payload and define a tie rule. Keep the key’s original position even when rejecting a stale update.
>
> **Why avoid converting both inputs to dictionaries before strict validation?** That can erase duplicates within a single source before the check runs.
>
> **What if a payload is a mutable dictionary?** Storing it directly preserves an alias. Snapshot any fields the result must own independently.

> [!hint]- Quick revision
>
> Choose first position and winning payload separately. Validate before overwriting evidence of a duplicate.
>
> **Search terms** · dict insertion order, updates, duplicate rejection, chain
>
> [Python 3.13 reference](https://docs.python.org/3.13/library/stdtypes.html)
>
> [Related question PY-007](<02 - Python Collections and transformations.md#py-007>) · [Return to ranked index](<00 - Python Interview Index.md>)
