# Java Streams and Functions

[Core Java interview index](<00 - Core Java Interview Index.md>)

[Deeper lesson · Stream Pipelines and Evaluation](<../../../Core Java - Syntax and Basic Coding/04 Functional Java and Streams/04.01 - Core Java - Stream Pipelines and Evaluation.md>)

[Rank 6 · JAVA-017](#java-017) · [Rank 11 · JAVA-018](#java-018) · [Rank 15 · JAVA-019](#java-019) · [Rank 22 · JAVA-020](#java-020) · [Rank 43 · JAVA-029](#java-029) · [Rank 48 · JAVA-030](#java-030)

## JAVA-017

How does a stream differ from a collection? Trace how much work `filter`, `map` and `findFirst` do on a sequential stream when the second element is the first match.

*Rank 6 · Functional Java and streams · Trace · Medium*

> [!success]- Interview answer
>
> A collection holds elements. A stream describes a computation over a source, which can even be generated on demand. Filter and map are lazy intermediate operations. In a straightforward sequential filter–map–findFirst pipeline, findFirst triggers traversal. The first element fails the predicate. The second passes, gets mapped, and supplies the result. That’s two predicate calls and one mapping in this trace. I wouldn’t rely on side effects inside those functions as a general counting mechanism.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Follow one element through the stages before moving to the next. Filtering the entire list first would do unnecessary work.
>
> ~~~java
> import java.util.List;
>
> class Pipeline {
>     static boolean even(int n) {
>         System.out.println("test " + n);
>         return n % 2 == 0;
>     }
>     static int square(int n) {
>         System.out.println("map " + n);
>         return n * n;
>     }
>     public static void main(String[] args) {
>         var values = List.of(3, 4, 6);
>         var pipeline = values.stream().filter(Pipeline::even).map(Pipeline::square);
>         System.out.println("ready");
>         System.out.println(pipeline.findFirst());
>     }
> }
> ~~~
>
> **Expected on OpenJDK 21:** `ready`, `test 3`, `test 4`, `map 4`, `Optional[16]`. The method reference `Pipeline::even` supplies the same test as `n -> Pipeline.even(n)`. The trace prints only for demonstration. With no match a finite source is exhausted and the result is empty. With an infinite source and no match this operation may never finish.

> [!question]- Interviewer follow-ups
>
> **Can I call count on the same stream next?** No. The terminal operation consumed it. Request another stream from values. Reuse may throw IllegalStateException.
>
> **What if I map before filtering?** Then the first element also gets mapped. A change in order can even change the result. For example, adding one before testing parity makes 3 pass.
>
> **Does parallel findFirst do exactly this much work?** Several partitions can start before the answer is known. An ordered stream still has to respect encounter order. Use findAny when any match is acceptable.

> [!hint]- Quick revision
>
> Trace source order and each stage. A terminal operation requests a result. Short-circuiting can stop traversal early.
>
> **Search terms** · laziness, intermediate operations, terminal operations, findFirst, method reference
>
> [Stream API](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html)
>
> [Related question JAVA-045](<04 - Java Generics and Type Safety.md#java-045>) · [Return to ranked index](<00 - Core Java Interview Index.md>)

## JAVA-018

Given a list of orders, each containing a list of items, return the distinct product IDs in first-seen order. Where would you use `map` and `flatMap`?

*Rank 11 · Functional Java and streams · Code · Medium*

> [!success]- Interview answer
>
> I’d use flatMap where one order contributes zero or more items, then map each item to its product ID. Distinct belongs after that projection because the same product may occur on different lines with different quantities. With ordered lists at both levels the first occurrence survives. I’d confirm whether IDs can be null and whether the result needs to be mutable. Here I assume valid IDs and return an unmodifiable list.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Show the element type at every step. Mapping each order to its list gives a stream of lists. Flattening changes that to one stream of items.
>
> ~~~java
> import java.util.*;
>
> class Products {
>     record Item(String id, int quantity) {}
>     record Order(List<Item> items) {}
>     static List<String> ids(List<Order> orders) {
>         return orders.stream()
>             .flatMap(o -> o.items().stream())
>             .map(Item::id)
>             .distinct()
>             .toList();
>     }
>     public static void main(String[] args) {
>         var a = new Order(List.of(new Item("Z", 1), new Item("A", 2)));
>         var b = new Order(List.of(new Item("Z", 3), new Item("B", 1)));
>         System.out.println(ids(List.of(a, new Order(List.of()), b)));
>         System.out.println(ids(List.of()));
>     }
> }
> ~~~
>
> **Expected:** `[Z, A, B]` then `[]`. The empty order contributes zero elements. The projected sequence is Z, A, Z, B. Deduplicating items first would keep both quantities of Z. With m orders and n lines, expect O(m + n) time with normal hashing and O(u) space for u unique IDs.

> [!question]- Interviewer follow-ups
>
> **Would collecting into a HashSet work?** It loses the first-seen order guarantee. Use a LinkedHashSet if the caller needs a set that preserves insertion order.
>
> **What if the outer source is an unordered set?** First-seen order lacks a stable business meaning. Define a sequence, such as creation time with order ID as a tie breaker, before flattening.
>
> **Can I stop at ten distinct products?** Put limit after distinct. Limiting lines first could return fewer than ten even when additional unique products exist.

> [!hint]- Quick revision
>
> Flatten orders, project the identity, then deduplicate. Confirm whose order counts.
>
> **Search terms** · flatMap, map, distinct, encounter order, nested lists
>
> [Stream operations](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html)
>
> [Related question JAVA-017](<06 - Java Streams and Functions.md#java-017>) · [Return to ranked index](<00 - Core Java Interview Index.md>)

## JAVA-019

Given `Employee(String department, long salary)` records, use streams to find the second-highest distinct salary in each department. Keep departments with no second salary in the result.

*Rank 15 · Functional Java and streams · Code · Medium*

> [!success]- Interview answer
>
> I’d group by department before ranking so even a department with one salary gets a result. Inside each group I’d map to salaries, remove duplicates, sort descending and skip the first. I’d represent the missing second salary with OptionalLong.empty. This is simple to review. For a large stream I’d keep only the two largest distinct values per department.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Clarify whether ties consume a position and how a missing result differs from zero. Assume non-null department names and salaries in the same units.
>
> ~~~java
> import java.util.*;
> import static java.util.stream.Collectors.*;
>
> class Pay {
>     record Employee(String department, long salary) {}
>     static Map<String, OptionalLong> second(List<Employee> staff) {
>         return staff.stream().collect(groupingBy(Employee::department, TreeMap::new,
>             collectingAndThen(toList(), group -> group.stream()
>                 .map(Employee::salary).distinct()
>                 .sorted(Comparator.reverseOrder()).skip(1)
>                 .mapToLong(Long::longValue).findFirst())));
>     }
>     public static void main(String[] args) {
>         System.out.println(second(List.of(new Employee("A", 90),
>             new Employee("A", 90), new Employee("A", 70),
>             new Employee("B", 50), new Employee("B", 50),
>             new Employee("C", 1), new Employee("C", 0))));
>         System.out.println(second(List.of()));
>     }
> }
> ~~~
>
> **Expected:** `{A=OptionalLong[70], B=OptionalLong.empty, C=OptionalLong[0]}` then `{}`. Without distinct, A would incorrectly return 90. Filtering whole departments before grouping could lose B. TreeMap gives deterministic department order. For n employees and d departments, grouping costs O(n log(d + 1)) and sorting costs at most O(n log(n + 1)). The groups retain O(n) elements.

> [!question]- Interviewer follow-ups
>
> **How would you avoid the sort?** Track two optional values per department. Ignore an equal maximum. A new maximum pushes the old maximum into second place. Otherwise replace second only if absent or smaller. With a hash map that takes expected O(n) time and O(d) state.
>
> **Can that reduction run in parallel?** Give each partition independent state. Merge by feeding the other partition’s present top two values through the same update rule. A discarded value already had two distinct larger values in its partition and cannot win globally.
>
> **What if a department has no employees?** The input cannot identify it. Seed the output from a department catalogue or join against it.

> [!hint]- Quick revision
>
> Group first. Rank distinct values. Keep a real zero separate from an absent runner-up.
>
> **Search terms** · groupingBy, collectingAndThen, OptionalLong, ties, top two
>
> [Collectors](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Collectors.html)
>
> [Related question JAVA-018](<06 - Java Streams and Functions.md#java-018>) · [Return to ranked index](<00 - Core Java Interview Index.md>)

## JAVA-020

A sequential stream became slower after a switch to `parallelStream()`. How would you decide whether parallel execution suits this workload and verify the result?

*Rank 22 · Functional Java and streams · Choose · Hard*

> [!success]- Interview answer
>
> I’d check correctness first. A parallel reduction needs independent work and a valid way to combine partial results. Then I’d compare the per-element work with splitting, scheduling, coordination and merging costs. A short list of cheap operations can easily get slower. For this service I’d compare the sequential and parallel versions on representative data under realistic CPU limits and concurrent requests. I’d keep the simpler version unless the measurements justify the change.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Explain how a computation can be both slower and wrong. Try subtracting values with a zero identity. Sequentially, zero minus 1 minus 2 minus 3 is −6. If one partition produces −1 and the other −5, subtracting the partial results gives 4. Subtraction fails the reduction contract. Sum is a safer baseline for the following workload.
>
> ~~~java
> import java.util.stream.IntStream;
>
> class Sum {
>     static long run(int n, boolean parallel) {
>         var xs = IntStream.rangeClosed(1, n);
>         if (parallel) xs = xs.parallel();
>         return xs.filter(x -> x % 2 == 0).mapToLong(x -> (long) x * x).sum();
>     }
>     public static void main(String[] args) {
>         System.out.println(run(6, false));
>         System.out.println(run(6, true));
>         System.out.println(run(0, true));
>     }
> }
> ~~~
>
> **Expected:** `56`, `56`, `0`. Both paths add 4, 16 and 36. This establishes sample correctness only. For a benchmark, vary input size and per-item CPU work in JMH, prepare inputs outside the timed operation, return the result, warm up and use multiple forks. Then replay realistic traffic at equal offered load. Compare throughput, p95 and p99 latency, CPU saturation and allocations under the same container quota.

> [!question]- Interviewer follow-ups
>
> **Why can it win in a benchmark and lose in production?** Concurrent requests may already saturate the cores. Parallel streams commonly compete for shared fork-join workers on OpenJDK. A single-request test hides that contention.
>
> **What if the mapper calls a remote API?** Waiting occupies workers, and parallelism alone does not enforce the service’s concurrency budget. Use explicit bounded concurrency and client timeouts.
>
> **Can I drop ordering?** Only if the result contract allows it. Ordered distinct and limit can require coordination. Validate behavior with duplicates before changing the contract.

> [!hint]- Quick revision
>
> Check reduction laws, cost per item and contention. Measure the application under load as well as the isolated operation.
>
> **Search terms** · parallelStream, splitting, common pool, JMH, associativity
>
> [Stream package guidance](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/package-summary.html)
>
> [Related question JAVA-017](<06 - Java Streams and Functions.md#java-017>) · [Return to ranked index](<00 - Core Java Interview Index.md>)

## JAVA-029

What makes an interface functional? Does `int n = 0; names.forEach(s -> n++);` compile for a `List<String> names`? Show how you would count nonblank names instead.

*Rank 43 · Functional Java and streams · Trace · Medium*

> [!success]- Interview answer
>
> A functional interface must not be declared `sealed`. It has one abstract function contract after inheritance and the rules for public Object methods. Default and static methods can coexist with it. An ordinary single-method Rule can accept a lambda. A sealed Rule with the same method and a permitted implementation cannot. The increment fails because a captured local must be final or effectively final and n++ reassigns n. I’d express the calculation as a filter followed by count so the result belongs to the stream reduction. That also avoids sharing a counter between parallel workers.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Make the input policy explicit. This version ignores null, empty and whitespace-only names.
>
> ~~~java
> import java.util.*;
>
> class CountNames {
>     @FunctionalInterface
>     interface Rule {
>         boolean accept(String s);
>         default boolean reject(String s) { return !accept(s); }
>     }
>     public static void main(String[] args) {
>         List<String> names = Arrays.asList("A", " ", null, "B", "");
>         Rule valid = s -> s != null && !s.isBlank();
>         long count = names.stream().filter(valid::accept).count();
>         System.out.println(count);
>         System.out.println(names.parallelStream().filter(valid::accept).count());
>     }
> }
> ~~~
>
> **Expected:** `2` then `2`. Both traversals read the same stable data and use a stateless rule. Replace the count assignment with `int n = 0; names.forEach(s -> n++); long count = n;` to see the capture error. Count returns long and scans the input in linear time for this filtered pipeline.

> [!question]- Interviewer follow-ups
>
> **Why would an array of length one compile?** The captured variable still points to the same array. Mutating its element leaves the reference effectively final. An unsynchronized increment inside a parallel traversal can still lose updates.
>
> **Would AtomicInteger work?** Atomic increments can protect the counter but add shared contention and unnecessary side effects for a simple reduction.
>
> **Is the annotation required?** No. It asks the compiler to check the interface’s intended shape. Adding another unrelated abstract method would fail that check.

> [!hint]- Quick revision
>
> Check the abstract contract and captured bindings. Prefer returning a reduction result over mutating external state.
>
> **Search terms** · functional interface, effectively final, lambda, reduction
>
> [Functional interfaces](https://docs.oracle.com/javase/specs/jls/se21/html/jls-9.html#jls-9.8) · [Lambda bodies](https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.27.2)
>
> [Related question JAVA-017](<06 - Java Streams and Functions.md#java-017>) · [Return to ranked index](<00 - Core Java Interview Index.md>)

## JAVA-030

Use a Java stream to count occurrences of each Unicode code point in a string, preserving first appearance. How would you test it with a repeated emoji?

*Rank 48 · Functional Java and streams · Code · Medium*

> [!success]- Interview answer
>
> I’d use String.codePoints because Java chars are UTF-16 code units. A supplementary emoji takes two of those units but should count once here. I’d box the integer code points and group them into a LinkedHashMap with counting so keys keep first appearance and counts are long values. I’d clarify whether the application really wants code points or visible grapheme clusters, since those can differ.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** The string starts with a supplementary symbol so a sorted map would visibly change the order. Keep integer keys for unambiguous test output across consoles.
>
> ~~~java
> import java.util.*;
> import java.util.function.Function;
> import static java.util.stream.Collectors.*;
>
> class Points {
>     static Map<Integer,Long> counts(String s) {
>         return s.codePoints().boxed().collect(groupingBy(
>             Function.identity(), LinkedHashMap::new, counting()));
>     }
>     public static void main(String[] args) {
>         String face = new String(Character.toChars(0x1F600));
>         String text = face + "A" + face;
>         System.out.println(text.length());
>         System.out.println(counts(text));
>         System.out.println(counts(""));
>     }
> }
> ~~~
>
> **Expected:** `5`, `{128512=2, 65=1}`, `{}`. The two faces take four UTF-16 units together. Each contributes one occurrence of decimal 128512. The A contributes 65. Expected time is linear in the input length with normal hashing and extra space scales with distinct code points.

> [!question]- Interviewer follow-ups
>
> **How would you list duplicates?** Traverse the linked map’s entries, filter counts greater than one and map each key through Character.toChars to build display strings. The example yields only the face.
>
> **What if I want the first repeated symbol as I scan?** Track a seen set and stop at the first failed add. In ABBA that is B. Filtering the frequency map by first appearance would list A first.
>
> **Why might two visually identical accents get separate counts?** A precomposed letter and a base letter plus combining mark use different sequences. Agree on normalization and segmentation before counting user-visible characters.

> [!hint]- Quick revision
>
> Choose the counting unit and the ordering rule separately. Test supplementary characters, duplicates and empty input.
>
> **Search terms** · Unicode, codePoints, UTF-16, LinkedHashMap, groupingBy
>
> [Java 21 String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html)
>
> [Related question JAVA-019](<06 - Java Streams and Functions.md#java-019>) · [Return to ranked index](<00 - Core Java Interview Index.md>)
