# Java Generics and Type Safety

[Core Java interview index](<00 - Core Java Interview Index.md>)

[Deeper lesson · Generics and Erasure](<../../../Core Java - Syntax and Basic Coding/02 Objects Types and Contracts/02.03 - Core Java - Generics and Erasure.md>)

[Rank 34 · JAVA-045](#java-045) · [Rank 47 · JAVA-046](#java-046)

## JAVA-045

Write a generic method that copies elements from a `List<Integer>` into a `List<Number>` and also works for other compatible types. Explain your wildcard choices.

*Rank 34 · Generics and type safety · Code · Medium*

> [!success]- Interview answer
>
> I’d clarify whether copy should append or overwrite. For append, I’d take a source of List of extends T and a destination of List of super T. I can read each source element as T and safely add it to the destination. Integer works as T for an Integer source and Number destination. A plain List of Number parameter for both would reject a List of Integer, because allowing that substitution would let someone insert a Double into the integer list.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Use one type parameter to relate both ends. Two independent unbounded wildcards lose that relationship.
>
> ~~~java
> import java.util.*;
>
> class Copy {
>     static <T> void append(List<? extends T> src, List<? super T> dst) {
>         for (T item : new ArrayList<T>(src)) dst.add(item);
>     }
>     public static void main(String[] args) {
>         List<Number> dst = new ArrayList<>(List.of(0.5));
>         append(List.of(1, 2), dst);
>         append(List.<Integer>of(), dst);
>         System.out.println(dst);
>         var words = new ArrayList<>(List.of("ok"));
>         append(words, words);
>         System.out.println(words);
>     }
> }
> ~~~
>
> **Expected:** `[0.5, 1, 2]` then `[ok, ok]`. Copying references into a snapshot first handles self-append and overlapping views. With an ArrayList destination, n additions take amortized O(n) time and the snapshot costs O(n) extra space. For disjoint inputs, iterate directly to avoid the snapshot. Require a destination supporting add and compatible elements.
>
> **Negative compilation test.** Replace the first append call with `append(List.of(1), new ArrayList<String>())`. Integer would have to fit into a String destination. No T meets both bounds.

> [!question]- Interviewer follow-ups
>
> **Why can’t I add an Integer to List<? extends Number>?** It might be a list of Double. The bound tells you what you can safely read. Even a type-correct operation can fail on an immutable list.
>
> **What can I read from List<? super Integer>?** Only Object is guaranteed. A List of Number may already hold a Double.
>
> **What if the interviewer wants replacement?** Use `Collections.copy(dst, src)`. It replaces positions starting at zero and requires a writable destination with enough existing elements. Reserved capacity alone gives an empty list no positions to replace.

> [!hint]- Quick revision
>
> Producer extends, consumer super. Specify append versus replacement, mutation support and whether the inputs can overlap.
>
> **Search terms** · PECS, generics, invariance, wildcards, Collections.copy
>
> [Collections.copy contract](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Collections.html)
>
> [Related question JAVA-006](<03 - Java Objects and Dispatch.md#java-006>) · [Return to ranked index](<00 - Core Java Interview Index.md>)

## JAVA-046

Can a class overload `process(List<String>)` and `process(List<Integer>)`? Explain type erasure and redesign the API without sacrificing type safety.

*Rank 47 · Generics and type safety · Trace · Medium*

> [!success]- Interview answer
>
> No. Both declarations erase to process with a List parameter. The compiler can’t emit two methods distinguished only by those generic arguments. If the operations mean different things I’d use different names or distinct wrapper types. If the traversal is the same and only the element operation changes, I’d pass a typed function into one generic method. That keeps the relationship between input and output visible to the compiler.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Move the varying behavior to the call site. The same traversal can compute text lengths and convert IDs to display strings. Even an empty list works because the operation is supplied explicitly.
>
> ~~~java
> import java.util.*;
> import java.util.function.Function;
>
> class Processing {
>     static <T,R> List<R> process(List<T> items, Function<T,R> operation) {
>         return items.stream().map(operation).toList();
>     }
>     public static void main(String[] args) {
>         System.out.println(process(List.of("abc", "x"), String::length));
>         System.out.println(process(List.of(7, 8), n -> "#" + n));
>         System.out.println(process(List.<String>of(), String::length));
>     }
> }
> ~~~
>
> **Expected:** `[3, 1]`, `[#7, #8]`, `[]`. Add both one-argument declarations with empty bodies to the class to reproduce the name clash. The generic traversal is O(n) for constant-time operations and holds an O(n) result. Actual conversion costs depend on element size.

> [!question]- Interviewer follow-ups
>
> **Can I inspect the first element instead?** An empty list or a null first element gives no evidence of the intended type. Also, instanceof cannot test an arbitrary object against List of String. Use a declared operation or an explicit type token with validation.
>
> **What does heap pollution look like?** Assign a List of String to a raw List variable. An unchecked add of an Integer can then succeed. Reading through the original typed reference as String can fail with ClassCastException. Treat unchecked warnings at legacy boundaries seriously.
>
> **Does erasure remove all type metadata?** Generic signatures on declarations can be available to reflection. That does not generally reveal the element argument of an arbitrary ArrayList instance.

> [!hint]- Quick revision
>
> Erase parameter types first. Rename different operations or express one typed operation as a parameter.
>
> **Search terms** · type erasure, raw type, heap pollution, Function, overload clash
>
> [JLS erasure](https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.6)
>
> [Related question JAVA-045](<04 - Java Generics and Type Safety.md#java-045>) · [Return to ranked index](<00 - Core Java Interview Index.md>)
