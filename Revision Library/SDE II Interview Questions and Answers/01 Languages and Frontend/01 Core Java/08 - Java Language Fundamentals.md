# Java Language Fundamentals

[Core Java interview index](<00 - Core Java Interview Index.md>)

[Deeper lesson · Values, References, and Equality](<../../../Core Java - Syntax and Basic Coding/01 Execution and Language Semantics/01.01 - Core Java - Values, References, and Equality.md>)

[Rank 28 · JAVA-001](#java-001) · [Rank 36 · JAVA-002](#java-002) · [Rank 50 · JAVA-050](#java-050)

## JAVA-001

Two separately boxed `Integer` values both represent 1000. What can you conclude about `a == b` and `a.equals(b)`, and what happens if a null `Integer` is used in `a + 1`?

*Rank 28 · Language fundamentals · Trace · Medium*

> [!success]- Interview answer
>
> For two Integer references, double equals checks whether they point to the same object. At 1000 I can’t assume either identity result from boxing alone. Their equals comparison is true because they contain the same int. For addition Java needs a primitive value. Unboxing a null Integer throws NullPointerException before the arithmetic. I’d make the missing-value policy explicit and use Objects.equals for nullable value comparison.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Separate the language guarantee from a common runtime configuration. The Java language guarantees shared identity for boxing certain constant expressions including int values from −128 to 127. Integer.valueOf also caches that range and may cache additional values.
>
> ~~~java
> import java.util.Objects;
>
> class Boxes {
>     public static void main(String[] args) {
>         Integer a = 1000, b = 1000;
>         Integer small = 127, other = 127;
>         Integer missing = null;
>         System.out.println(a.equals(b));
>         System.out.println(small == other);
>         System.out.println(Objects.equals(missing, b));
>         try { System.out.println(missing + 1); }
>         catch (NullPointerException expected) { System.out.println("null unboxed"); }
>     }
> }
> ~~~
>
> **Expected:** `true`, `true`, `false`, `null unboxed`. The test deliberately avoids asserting identity at 1000. A test suite using only tiny IDs can make a broken reference comparison look reliable.

> [!question]- Interviewer follow-ups
>
> **What about a == 1000?** One operand is primitive, so Java unboxes a and compares numeric values. That can fail when a is null.
>
> **Does Integer.valueOf(1).equals(Long.valueOf(1)) return true?** No. Integer equality requires the other object to be an Integer. Decide on a common numeric representation before comparison.
>
> **Would you default a missing quantity to zero?** Only if the domain defines missing as zero. Otherwise validate or represent absence explicitly.

> [!hint]- Quick revision
>
> Inspect both operand types. Distinguish reference identity, wrapper equality and implicit unboxing.
>
> **Search terms** · autoboxing, Integer cache, unboxing, null, Objects.equals
>
> [JLS boxing and unboxing](https://docs.oracle.com/javase/specs/jls/se21/html/jls-5.html#jls-5.1.7) · [Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html)
>
> [Related question JAVA-004](<03 - Java Objects and Dispatch.md#java-004>) · [Return to ranked index](<00 - Core Java Interview Index.md>)

## JAVA-002

When generating a large CSV, how would you choose between string concatenation, `StringBuilder` and `StringBuffer`? What changes if several threads produce rows?

*Rank 36 · Language fundamentals · Compare · Easy*

> [!success]- Interview answer
>
> For a short fixed expression, plus is readable. In a loop that keeps extending a string I’d use a local StringBuilder to avoid repeatedly copying the whole prefix. For a large CSV I’d stream completed rows to a buffered writer. StringBuffer synchronizes individual operations, but several appends making one row can still interleave. I’d have workers build rows locally and send them through a bounded queue to a single writer.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Draw the bad interleaving. Worker A appends the first field, B appends its complete row, and A appends the remaining fields. Every call can be synchronized while the file is corrupted.
>
> ~~~java
> class Csv {
>     static String row(String... fields) {
>         var b = new StringBuilder();
>         for (String field : fields) {
>             if (b.length() > 0) b.append(',');
>             b.append('"').append(field.replace("\"", "\"\"")).append('"');
>         }
>         return b.toString();
>     }
>     public static void main(String[] args) {
>         System.out.println(row("A,B", "say \"hi\""));
>         System.out.println(row("", "ok"));
>     }
> }
> ~~~
>
> **Expected:** `"A,B","say ""hi"""` then `"","ok"`. This helper assumes non-null values, always quotes fields and doubles embedded quotes. The writer supplies the record terminator. For a real export agree on encoding, nulls and the CSV dialect and use a tested writer. Building one row is linear in its character count. Holding the whole export in one builder still costs memory proportional to the entire file.

> [!question]- Interviewer follow-ups
>
> **Will the queue preserve input order?** It preserves enqueue order for a FIFO implementation. Workers can finish out of order. Attach sequence numbers and bound outstanding work or partition into ordered batches.
>
> **Could I lock a shared writer?** Yes. Assemble each row locally, then hold the same lock through writing the row and terminator. This serializes output and still needs failure handling.
>
> **What if the writer fails?** Surface the failure to producers and stop admission. Otherwise producers may block on a full queue forever. Only expose the final artifact after a successful close.

> [!hint]- Quick revision
>
> Choose the unit of atomic output. Bound buffered bytes, handle quoting and define ordering and failure.
>
> **Search terms** · StringBuilder, StringBuffer, concatenation, CSV, single writer
>
> [Java 21 StringBuffer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/StringBuffer.html)
>
> [Related question JAVA-004](<03 - Java Objects and Dispatch.md#java-004>) · [Return to ranked index](<00 - Core Java Interview Index.md>)

## JAVA-050

A class exposes `public static final List<String> ROLES = new ArrayList<>();`. Which operations can a caller perform on it? How would you expose a fixed set of roles safely?

*Rank 50 · Language fundamentals · Trace · Medium*

> [!success]- Interview answer
>
> Static makes the field belong to the class, and final prevents assigning a different list to that field after initialization. Callers can still add, remove, replace or clear elements because the object is a mutable ArrayList. For a fixed collection of unique role names I’d expose an immutable Set.of with immutable values. If order is part of the API I’d choose a representation that guarantees it. I’d also keep the actual authorization decision separate from the published names.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Predict the difference between a live view and a snapshot. This example deliberately starts with the unsafe field in the question.
>
> ~~~java
> import java.util.*;
>
> class Roles {
>     public static final List<String> ROLES = new ArrayList<>();
>     public static final Set<String> FIXED = Set.of("viewer", "editor");
>     public static void main(String[] args) {
>         ROLES.add("viewer");
>         var view = Collections.unmodifiableList(ROLES);
>         var copy = List.copyOf(ROLES);
>         ROLES.remove("viewer");
>         ROLES.add("editor");
>         System.out.println(ROLES);
>         System.out.println(view);
>         System.out.println(copy);
>         try { FIXED.add("owner"); }
>         catch (UnsupportedOperationException e) { System.out.println("fixed"); }
>     }
> }
> ~~~
>
> **Expected:** `[editor]`, `[editor]`, `[viewer]`, `fixed`. The view follows its backing list even though mutation through the view is blocked. The snapshot preserves the earlier contents. In contrast, attempting `ROLES = new ArrayList<>();` in main fails at compile time.

> [!question]- Interviewer follow-ups
>
> **What if roles are mutable objects?** CopyOf snapshots the container but can share mutable elements. Use immutable role values or copy each element at the boundary.
>
> **Does Set.of retain declaration order?** Its iteration order is unspecified. It rejects duplicate elements and nulls. For stable presentation use a documented ordered sequence and validate uniqueness separately.
>
> **Does class initialization make subsequent edits thread-safe?** It safely publishes the initial state. Later ArrayList mutations still require coordination. For changing configuration, build an immutable snapshot and publish the entire replacement through a controlled field.

> [!hint]- Quick revision
>
> Final fixes the binding. The collection contract controls edits. A live view and a snapshot behave differently after mutation.
>
> **Search terms** · static final, immutable snapshot, unmodifiable view, Set.of
>
> [Java 21 List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html)
>
> [Related question JAVA-008](<03 - Java Objects and Dispatch.md#java-008>) · [Return to ranked index](<00 - Core Java Interview Index.md>)
