# Java Collections and Hashing

[Core Java interview index](<00 - Core Java Interview Index.md>)

[Deeper lesson · HashMap Internals (OpenJDK 21)](<../../../Core Java - Syntax and Basic Coding/03 Exceptions Resources and Core API Contracts/03.03 - Core Java - HashMap Internals (OpenJDK 21).md>)

[Rank 1 · JAVA-014](#java-014) · [Rank 2 · JAVA-003](#java-003) · [Rank 5 · JAVA-012](#java-012) · [Rank 17 · JAVA-011](#java-011) · [Rank 25 · JAVA-013](#java-013) · [Rank 27 · JAVA-015](#java-015) · [Rank 31 · JAVA-016](#java-016) · [Rank 45 · JAVA-010](#java-010)

## JAVA-014

How does a `HashMap` store and retrieve a key in OpenJDK 21? Walk me through a collision and a resize.

*Rank 1 · Collections and hashing · Explain · Medium*

> [!success]- Interview answer
>
> A HashMap chooses a bucket using a hash, then checks keys in that bucket for a match. Two unequal keys can land in the same bucket and keep separate values. A matching key replaces its value. In OpenJDK 21 the table normally doubles when the size crosses its threshold. A resize changes the bucket layout, so an individual insertion can be expensive even when lookups are fast on average.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Can you separate the public Map contract from one JDK implementation? The contract defines which key a lookup should find. The table size, hash spreading and tree bins are OpenJDK details.
>
> Consider a table of length 16 and load factor 0.75. For a non-null key OpenJDK mixes the high bits into the low bits with `h ^ (h >>> 16)`. A null key uses zero. The bucket is `(length - 1) & mixedHash`.
>
> 1. Insert integer keys 1 and 17. Both land in bucket 1 because only the low four bits select a bucket. Different hashes can therefore collide at the bucket level.
> 2. Put key 1 again. With a matching stored hash and an identical or equal key, the map replaces the value. Its size stays two.
> 3. With this table and distinct, well-distributed additions, inserting the thirteenth mapping crosses the threshold of 12. In a 32-slot table the extra mask bit separates 1 from 17. Nodes from bucket 1 stay there or move to 17. The implementation reuses their stored hashes.
>
> **Try a broken key.** Predict the two printed values. No resize is necessary for this bug.
>
> ~~~java
> import java.util.HashMap;
>
> class MutableKey {
>     int id;
>     MutableKey(int id) { this.id = id; }
>     public int hashCode() { return id; }
>     public boolean equals(Object o) {
>         return o instanceof MutableKey k && id == k.id;
>     }
>
>     public static void main(String[] args) {
>         var map = new HashMap<MutableKey, String>();
>         var k = new MutableKey(1);
>         map.put(k, "seat");
>         k.id = 2;
>         System.out.println(map.get(k));
>         System.out.println(map.size());
>     }
> }
> ~~~
>
> **Expected on OpenJDK 21:** `null` then `1`. The lookup now goes to another bucket. The entry is still present. Java leaves map behavior unspecified when equality-relevant key data changes during membership. Use an immutable ID as the key.

> [!question]- Interviewer follow-ups
>
> **Does the eighth collision always produce a tree?** No. On the ordinary OpenJDK 21 `put` path, adding a ninth entry to a list of eight requests treeification. Below capacity 64 the implementation tries resizing instead. This is a performance safeguard, not an API guarantee.
>
> **Is lookup always constant time?** Expect constant time with suitably distributed hashes and inexpensive key operations. Long bins cost more. Balanced trees help, but identical hashes and keys without a usable ordering can still force a broader search.
>
> **I know the expected mapping count. How do I reduce resizing?** In Java 21, `HashMap.newHashMap(expectedMappings)` accepts a mapping count. A constructor capacity of 1,000 is not a promise that 1,000 entries fit without growing. Oversizing also costs memory and increases iteration work.

> [!hint]- Quick revision
>
> Hash selects candidates. Equality selects the key. Growth adds a bucket-selection bit. Keep key identity stable.
>
> **Search terms** · buckets, treeification, load factor, mutable keys
>
> [Map key contract](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Map.html) · [OpenJDK 21 HashMap source](https://github.com/openjdk/jdk21u/blob/master/src/java.base/share/classes/java/util/HashMap.java)
>
> [Related question JAVA-003](<01 - Java Collections and Hashing.md#java-003>) · [Return to ranked index](<00 - Core Java Interview Index.md>)

## JAVA-003

Two employee objects represent the same employee ID, but a `HashSet` keeps both. What contract must `equals` and `hashCode` satisfy?

*Rank 2 · Object contracts and dispatch · Debug · Medium*

> [!success]- Interview answer
>
> First I’d ask whether employee ID really defines equality, including across tenants. If it does, both equals and hashCode must use that stable identity. Equal objects must have the same hash. Unequal objects can share a hash. A set can retain two instances if they inherit reference equality or use inconsistent hashes. If only this particular lookup needs ID-based uniqueness, I’d key a map by ID instead of changing equality everywhere.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Equality is a domain decision. An employee profile and a historical snapshot of that profile may have different rules. A HashSet uses hashing to narrow its search before checking equality. Overriding only `equals` can put equal keys in different search locations.
>
> Here a tenant and a number jointly identify an employee. The profile keeps its own value equality. Choose the first observed profile per identity.
>
> ~~~java
> import java.util.LinkedHashMap;
>
> class Directory {
>     record Id(String tenant, long number) {}
>     record Profile(Id id, String name) {}
>
>     public static void main(String[] args) {
>         var first = new LinkedHashMap<Id, Profile>();
>         for (var p : new Profile[] {
>             new Profile(new Id("a", 7), "Mira"),
>             new Profile(new Id("a", 7), "Mira K"),
>             new Profile(new Id("b", 7), "Isha")
>         }) first.putIfAbsent(p.id(), p);
>         System.out.println(first.size());
>         System.out.println(first.get(new Id("a", 7)).name());
>     }
> }
> ~~~
>
> **Expected:** `2` then `Mira`. The second tenant survives. Replacing `putIfAbsent` with `put` would choose the latest name. A set of the full profile records would keep all three because the generated equality also compares names.

> [!question]- Interviewer follow-ups
>
> **What rules does equals have to satisfy?** A non-null object equals itself. Equality must be symmetric, transitive and consistent while relevant state stays unchanged. No non-null object equals null. Test both argument orders and a third equal instance, then test an independently constructed equal key in the actual collection.
>
> **Could every object return hash code 1?** Yes, the equality implication still holds. Distribution would be terrible. A collision is not proof of equality.
>
> **What if the ID is assigned after insertion?** Changing an identity field while the object is in a hash collection can break lookup. Use a stable identifier created earlier or defer indexing until assignment. Do not collapse all unassigned IDs into one accidental identity.

> [!hint]- Quick revision
>
> Choose the identity and duplicate policy first. Equal implies same hash. The reverse does not follow.
>
> **Search terms** · equals, hashCode, duplicate IDs
>
> [Object equality and hashing](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#equals(java.lang.Object)) · [HashSet](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashSet.html)
>
> [Related question JAVA-014](<01 - Java Collections and Hashing.md#java-014>) · [Return to ranked index](<00 - Core Java Interview Index.md>)

## JAVA-012

Which map would you choose for insertion-order iteration, sorted range queries, access-order eviction and concurrent lookups? Explain the trade-offs.

*Rank 5 · Collections and hashing · Choose · Medium*

> [!success]- Interview answer
>
> For insertion order I’d use LinkedHashMap. For ranges by sorted key I’d use TreeMap. For a small, single-threaded least-recently-used cache I’d use an access-ordered LinkedHashMap with a size bound. For concurrent key lookups and updates without ordering I’d use ConcurrentHashMap. I’d ask whether these are separate use cases because ordering, eviction and concurrent compound updates have different costs.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** State the operation that must be cheap and the guarantee that must survive. Insertion order records when a key first appeared. Access order changes after a successful get. A sorted range depends on comparison order, not time.
>
> ~~~java
> import java.util.LinkedHashMap;
> import java.util.Map;
> import java.util.TreeMap;
>
> class MapChoice {
>     public static void main(String[] args) {
>         var lru = new LinkedHashMap<Integer, String>(4, 0.75f, true) {
>             protected boolean removeEldestEntry(Map.Entry<Integer, String> e) {
>                 return size() > 2;
>             }
>         };
>         lru.put(3, "A");
>         lru.put(1, "B");
>         lru.get(3);
>         lru.put(2, "C");
>         System.out.println(lru.keySet());
>         var sorted = new TreeMap<>(lru);
>         System.out.println(sorted.subMap(2, true, 3, false).keySet());
>     }
> }
> ~~~
>
> **Expected:** `[3, 2]` then `[2]`. Reading 3 moves it to the recent end, so 1 leaves. The sorted interval includes 2 and excludes 3. The range is a live view of the sorted map.
>
> LinkedHashMap spends extra links per entry to maintain order, with expected constant-time basic lookup. TreeMap spends logarithmic time on lookup, insertion and removal. Its sorted traversal can start at a range boundary.

> [!question]- Interviewer follow-ups
>
> **Can readers share that LRU implementation without coordination?** Even a get can change access order. Coordinate all access or use a concurrent cache with an eviction policy. ConcurrentHashMap alone does not impose a capacity bound.
>
> **What if the comparator ignores case?** TreeMap treats keys comparing as zero as the same mapping. A case-insensitive comparator can therefore merge distinct strings. Check that comparison matches your intended identity.
>
> **Can I store a null value?** HashMap and LinkedHashMap allow it. TreeMap allows null values and only accepts null keys if the comparator handles them. ConcurrentHashMap rejects null keys and values. When null values are allowed, a null get alone cannot distinguish absence.

> [!hint]- Quick revision
>
> Ask which order matters, whether reads mutate it, and which updates must be atomic.
>
> **Search terms** · LinkedHashMap, TreeMap, LRU, ConcurrentHashMap
>
> [LinkedHashMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/LinkedHashMap.html) · [TreeMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/TreeMap.html)
>
> [Related question JAVA-027](<02 - Java Concurrency and Shared State.md#java-027>) · [Return to ranked index](<00 - Core Java Interview Index.md>)

## JAVA-011

How do `List`, `Set`, `Queue` and `Map` fit into Java’s collections framework? Choose structures for ordered work, unique IDs and lookup by ID.

*Rank 17 · Collections and hashing · Choose · Easy*

> [!success]- Interview answer
>
> I’d ask whether ordered means position, arrival time or priority. I’d use a List for an indexed sequence that may repeat, an ArrayDeque as a FIFO Queue for one worker, a Set for unique IDs and a Map for lookup by ID. List, Set and Queue are Collection subtypes. Map belongs to the framework through a separate key-value contract and exposes collection views. If I already store each job by ID, the map’s key set might cover uniqueness.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Choose based on the operation. Suppose jobs B, A and a retry of B arrive in that order. Keep the first payload and enqueue each ID once for the lifetime of this batch.
>
> ~~~java
> import java.util.*;
>
> class Work {
>     public static void main(String[] args) {
>         List<String> input = List.of("B", "A", "B");
>         Map<String,Integer> first = new HashMap<>();
>         Queue<String> pending = new ArrayDeque<>();
>         Set<String> ids = first.keySet();
>         for (int i = 0; i < input.size(); i++) {
>             String id = input.get(i);
>             if (first.putIfAbsent(id, i) == null) pending.offer(id);
>         }
>         System.out.println(ids.size());
>         while (!pending.isEmpty()) {
>             String id = pending.remove();
>             System.out.println(id + "@" + first.get(id));
>         }
>     }
> }
> ~~~
>
> **Expected:** `2`, `B@0`, `A@1`. The key view reflects later inserts. The deque determines processing order. The map never stores null values, so the null return reliably signals an absent key here. Expect linear total processing time under normal hashing and space proportional to unique IDs.

> [!question]- Interviewer follow-ups
>
> **Does Queue always mean FIFO?** A PriorityQueue chooses its head by priority. Iteration over that heap does not guarantee sorted order. Repeated polling follows priority.
>
> **How would you retain unique IDs in arrival order without payloads?** A LinkedHashSet maintains insertion order. A plain HashSet makes no such promise.
>
> **Can I just swap in concurrent implementations?** A map insert followed by queue submission still has a failure window. If submission fails, decide whether to release the reservation or use a durable handoff.

> [!hint]- Quick revision
>
> Pick an access pattern, ordering guarantee and duplicate policy. Reuse a key view if the map already owns identity.
>
> **Search terms** · Collection, List, Queue, Set, Map, encounter order
>
> [Java 21 Collection](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Collection.html)
>
> [Related question JAVA-012](<01 - Java Collections and Hashing.md#java-012>) · [Return to ranked index](<00 - Core Java Interview Index.md>)

## JAVA-013

An employee list needs sorting by name, with null names last and ties broken by ID. Show the Java code and explain when to use `Comparable` versus `Comparator`.

*Rank 25 · Collections and hashing · Code · Medium*

> [!success]- Interview answer
>
> I’d use an external Comparator because sorting by display name is one view of employees. I’d compare the extracted names with nullsLast around natural string order, then compare numeric IDs. Putting nullsLast around the whole employee comparator would handle a null employee, leaving a null name unprotected. I’d reserve Comparable for a single meaningful natural order that belongs to the type itself.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Place the null policy at the right level. Assume every employee exists, IDs are unique, and the desired ordering is case-sensitive Java string order.
>
> ~~~java
> import java.util.*;
>
> class Roster {
>     record Employee(String name, long id) {}
>     public static void main(String[] args) {
>         var rows = List.of(new Employee(null, 8), new Employee("Zoe", 2),
>             new Employee("Ada", 9), new Employee(null, 3), new Employee("Ada", 1));
>         Comparator<Employee> order = Comparator
>             .comparing(Employee::name, Comparator.nullsLast(Comparator.naturalOrder()))
>             .thenComparingLong(Employee::id);
>         System.out.println(rows.stream().sorted(order).map(Employee::id).toList());
>         System.out.println(rows.getFirst().id());
>     }
> }
> ~~~
>
> **Expected:** `[1, 9, 2, 3, 8]` then `8`. Both Ada entries compare equal on name, as do both missing names. Each pair therefore reaches the ID comparison. The source remains unchanged. Sorting takes O(n log n) comparisons in the worst case and this pipeline buffers O(n) elements. String comparisons may examine a long common prefix.

> [!question]- Interviewer follow-ups
>
> **What if names should descend while null stays last?** Put reverseOrder inside nullsLast and leave thenComparingLong unchanged. Reversing the whole chain would also reverse the null policy and ID order.
>
> **Can I compare IDs by subtracting and casting to int?** Large differences can overflow or truncate and violate ordering. Use Long.compare or thenComparingLong.
>
> **Why might a TreeSet drop two employees named Ada into one entry?** It treats a zero comparator result as the same position. Comparing only names would collapse the pair. Include the ID and check consistency with equality.

> [!hint]- Quick revision
>
> Handle null at the key. Apply the tie breaker after name comparison. Test equal names and two missing names.
>
> **Search terms** · Comparator, Comparable, nullsLast, thenComparing, tie breaker
>
> [Java 21 Comparator](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Comparator.html)
>
> [Related question JAVA-012](<01 - Java Collections and Hashing.md#java-012>) · [Return to ranked index](<00 - Core Java Interview Index.md>)

## JAVA-015

A loop removes expired entries from an `ArrayList` by calling `list.remove(item)` inside an enhanced `for`. Why might it fail or skip work? Show a safe implementation.

*Rank 27 · Collections and hashing · Debug · Medium*

> [!success]- Interview answer
>
> An enhanced for over an ArrayList uses an iterator. Calling list.remove directly changes the structure behind that iterator, so its cursor and modification count may no longer match the list. A later operation can throw ConcurrentModificationException, or iteration can end before the check runs. I’d use removeIf for a predicate and Iterator.remove for a per-item decision. Neither approach by itself makes concurrent access safe.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Trace a silent skip. In the ordinary OpenJDK 21 ArrayList iterator, after reading the first of two elements the cursor is 1. Removing that element directly reduces the size to 1. The next hasNext can report false because cursor equals size. The expired second entry survives. The fail-fast mechanism is best effort.
>
> ~~~java
> import java.util.*;
>
> class Expiry {
>     public static void main(String[] args) {
>         var times = new ArrayList<>(List.of(1, 2, 5, 2));
>         var other = new ArrayList<>(times);
>         int now = 2;
>         times.removeIf(t -> t <= now);
>         for (var it = other.iterator(); it.hasNext();) {
>             if (it.next() <= now) it.remove();
>         }
>         System.out.println(times);
>         System.out.println(other);
>     }
> }
> ~~~
>
> **Expected:** `[5]` then `[5]`. Both remove adjacent expired entries and handle the exact boundary. ArrayList can compact survivors in a bulk removeIf pass. Repeated iterator removal can shift the remaining array each time, giving quadratic worst-case work.

> [!question]- Interviewer follow-ups
>
> **Does ConcurrentModificationException prove a second thread was involved?** No. One thread can invalidate its own iterator. Catching and retrying the exception can repeat side effects or conceal missed entries.
>
> **Does set invalidate this iterator?** Replacing an existing ArrayList element leaves size and positions intact. It is ordinarily nonstructural. That gives no synchronization guarantee.
>
> **What about ConcurrentHashMap?** Its iterators are weakly consistent. They tolerate concurrent changes but need not give a single snapshot. For conditional expiration avoid deleting a renewed value by checking the observed mapping during removal.

> [!hint]- Quick revision
>
> The iterator owns its cursor. Use its removal method or bulk filtering. A missing exception is no evidence of correctness.
>
> **Search terms** · ConcurrentModificationException, fail-fast, Iterator.remove, removeIf
>
> [ArrayList](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/ArrayList.html) · [OpenJDK iterator](https://github.com/openjdk/jdk21u/blob/master/src/java.base/share/classes/java/util/ArrayList.java)
>
> [Related question JAVA-027](<02 - Java Concurrency and Shared State.md#java-027>) · [Return to ranked index](<00 - Core Java Interview Index.md>)

## JAVA-016

A queue frequently adds and removes at both ends. Another workload mostly reads elements by index. Compare `ArrayList`, `LinkedList` and `ArrayDeque` for these workloads.

*Rank 31 · Collections and hashing · Choose · Medium*

> [!success]- Interview answer
>
> I’d choose ArrayDeque for frequent work at both ends and ArrayList for indexed reads. ArrayDeque uses a resizable circular array with amortized constant-time end operations but has no indexed get. ArrayList has constant-time indexing and amortized append, but front updates shift elements. LinkedList gives constant-time end operations too. I’d weigh that against allocating and traversing separate nodes, especially for random reads.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Relate complexity to the actual access path. A retry goes to the front, new work to the back and a worker can take from either side.
>
> ~~~java
> import java.util.*;
>
> class Ends {
>     public static void main(String[] args) {
>         Deque<String> work = new ArrayDeque<>();
>         work.addLast("normal");
>         work.addFirst("retry");
>         work.addLast("later");
>         System.out.println(work.removeFirst());
>         System.out.println(work.removeLast());
>         System.out.println(work.pollFirst());
>         System.out.println(work.pollFirst());
>     }
> }
> ~~~
>
> **Expected:** `retry`, `later`, `normal`, `null`. ArrayDeque prohibits null, so an empty poll is unambiguous. RemoveFirst throws NoSuchElementException on empty. Use that form when emptiness indicates an invariant violation.

> [!question]- Interviewer follow-ups
>
> **Why can two constant-time operations differ in practice?** A contiguous reference array tends to need fewer allocations and pointer traversals. The referenced objects themselves need not be contiguous. Benchmark with realistic sizes.
>
> **Is insertion into a LinkedList always cheap?** Relinking at an already positioned iterator is cheap. Finding a middle index requires traversal from an end. Repeated indexed traversal can become quadratic.
>
> **What about multiple producers and consumers?** None of these three provides safe unsynchronized concurrent mutation. Consider a bounded LinkedBlockingDeque if callers need blocking end operations.

> [!hint]- Quick revision
>
> State the operation, locate its cost and choose empty behavior explicitly.
>
> **Search terms** · ArrayDeque, LinkedList, ArrayList, locality, pollFirst
>
> [Java 21 ArrayDeque](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/ArrayDeque.html)
>
> [Related question JAVA-011](<01 - Java Collections and Hashing.md#java-011>) · [Return to ranked index](<00 - Core Java Interview Index.md>)

## JAVA-010

A `HashMap` with ten million entries develops long pauses during bulk inserts. How would you distinguish collision-heavy keys, resizing and GC pressure using evidence?

*Rank 45 · Collections and hashing · Diagnose · Hard*

> [!success]- Interview answer
>
> I’d record insert latency against map size, then correlate spikes with CPU samples, allocation stacks and GC events. A step near a growth threshold with a large table allocation suggests resizing. Repeated equality work and long bins suggest poor key distribution. Pauses across unrelated threads suggest a JVM-wide event. I’d replay the same keys with a presized map and a controlled hash distribution before changing the production design.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Use separate experiments for causes that can coexist. In a conventional OpenJDK 21 table of 8,388,608 buckets at load factor 0.75, the threshold is 6,291,456 mappings. The next ordinary insertion can allocate a 16,777,216-slot table and redistribute nodes. Ten million entries fit under its next threshold of 12,582,912. A stall exactly at ten million deserves another explanation if these assumptions hold.
>
> | Simulated observation | Experiment | Interpretation |
> | --- | --- | --- |
> | Table allocation and resize stack near 6.29 million | Replay with `HashMap.newHashMap(10_000_000)` on Java 21 and adequate memory | A vanished growth spike supports resizing. The first large allocation can still be expensive. |
> | Slow inserts across sizes and many key comparisons | Inspect representative bucket distribution offline and compare equivalent immutable keys with better hashes | If comparisons and CPU drop together, investigate hash quality or expensive equality. |
> | Unrelated requests stall at the same time | Compare GC pauses, allocation rate and retained heap before and after the batch | Growth can trigger GC. Measure both costs before assigning blame. |
>
> Keep input cardinality and replacement ratio identical. Compare warmed runs under the same heap and CPU limits. Ten million inserts need not mean ten million distinct mappings.

> [!question]- Interviewer follow-ups
>
> **Will tree bins solve a constant hash?** They can help under some conditions. Keys with identical hashes and no useful ordering may still require extensive equality searches. Repair the key contract and distribution.
>
> **Is presizing always worth it?** An overestimate retains a large table, increases iteration cost and can create an early memory spike. Check actual cardinality and available heap first.
>
> **What if several threads write the same plain map?** Correct the unsafe sharing before interpreting performance. Partition ownership or use appropriate concurrency controls, then remeasure.

> [!hint]- Quick revision
>
> Plot latency against cardinality and time. Separate table growth, key work and global pauses using controlled replays.
>
> **Search terms** · HashMap, resize, collisions, allocation profile, pre-sizing
>
> [Java 21 HashMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashMap.html)
>
> [Related question JAVA-014](<01 - Java Collections and Hashing.md#java-014>) · [Return to ranked index](<00 - Core Java Interview Index.md>)
