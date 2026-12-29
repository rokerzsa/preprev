# Design Patterns · State and traversal

[Design Patterns interview index](<00 - Design Patterns Interview Index.md>)

[Rank 21 · PAT-038](#pat-038) · [Rank 28 · PAT-039](#pat-039) · [Rank 31 · PAT-040](#pat-040) · [Rank 37 · PAT-041](#pat-041) · [Rank 40 · PAT-042](#pat-042) · [Rank 46 · PAT-043](#pat-043)

## PAT-038

How do you implement undo and redo for an editor? Would the same approach work for payments?

*Rank 21 · State and traversal · Design · Medium*

> [!success]- Interview answer
>
> A Command can store the information needed to reverse one operation. A Memento captures enough prior state for the editor to restore itself. I’d keep undo and redo histories, moving entries between them after successful operations. An edit after undo normally creates a new branch and clears redo. Payments need a separate business action with its own outcome.

> [!example]- Reasoning and worked example
>
> Start with cat, insert s at position three and get cats. Undo removes that specific insertion, redo reapplies it. Undo again and type r to make catr. The old redo is now invalid. A settled charge instead needs a refund request, which may fail or settle later and leaves both ledger entries visible.

> [!question]- Interviewer follow-ups
>
> **What must an inverse delete remember?** The deleted content and original position, plus any state needed to restore selection.
>
> **When prefer snapshots?** When computing a correct inverse is hard and snapshots are affordable.
>
> **What changes in collaborative editing?** Positions may have shifted. Rebase the operation or use a collaboration-aware history model.

> [!hint]- Quick revision
>
> Undo restores local state. A refund is a new externally visible operation.
>
> **Search terms** · Command Memento undo redo compensation
>
> [Reference](https://refactoring.guru/design-patterns/memento) · [Memento walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.18 - Design Pattern and System Design - Memento.md>)
>
> [Related question PAT-033](<05 - Design Patterns Events and workflows.md#pat-033>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-039

Two threads try to cancel and ship the same order. Can the State pattern prevent both succeeding?

*Rank 28 · State and traversal · Trace · Hard*

> [!success]- Interview answer
>
> State can make legal transitions explicit but both threads can read the same old state. The authority must accept only one transition from the expected version. I’d use an atomic conditional update and make the loser reload the current state. Persist the winning transition and its effect intent together before triggering shipping or refunding.

> [!example]- Reasoning and worked example
>
> Suppose the order store owns permission to start dispatch. Both callers see PAID at version 7. The shipping request advances it to DISPATCH_PENDING at version 8 and records a dispatch intent in the same transaction. The losing cancellation attempt reloads that pending state and checks the carrier outcome before promising cancellation. If cancellation wins, the stale dispatch attempt creates no intent. Set SHIPPED only after dispatch is confirmed.

> [!question]- Interviewer follow-ups
>
> **Why not synchronize the Java method?** A process-local lock cannot coordinate separate JVMs sharing the row.
>
> **Can the caller just retry?** Re-evaluate the new state before attempting another transition.
>
> **How do you test both winners?** Align callers after their reads, control commit order and assert one accepted transition and one effect intent.

> [!hint]- Quick revision
>
> State defines legality. The authoritative conditional update chooses the winner.
>
> **Search terms** · State optimistic locking version race ship cancel
>
> **After your attempt** · [Replay the dispatch and cancellation race in PostgreSQL](<../../04 Services and Infrastructure/13 Microservices/03 - Microservices Transactions and recovery.md#ms-025>)
>
> [Reference](https://refactoring.guru/design-patterns/state) · [State walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.20 - Design Pattern and System Design - State.md>)
>
> [Related question PAT-009](<02 - Design Patterns Behavior selection.md#pat-009>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-040

How would you expose a paginated API as an Iterator without eagerly loading every record?

*Rank 31 · State and traversal · Design · Hard*

> [!success]- Interview answer
>
> I’d keep a cursor, a buffer and an explicit end condition. hasNext fills the buffer only when it is empty and follows empty pages that still return a continuation. next calls hasNext and throws NoSuchElementException at exhaustion. I’d define what happens on page failure and require the API to progress or terminate.

> [!example]- Reasoning and worked example
>
> ~~~java
> import java.util.*;
> class Pages implements Iterator<String> {
>     record Page(List<String> rows, int next) {}
>     private final List<Page> pages = List.of(
>         new Page(List.of(), 1), new Page(List.of("A", "B"), -1));
>     private final Deque<String> buffer = new ArrayDeque<>();
>     private int cursor, reads;
>     public boolean hasNext() {
>         while (buffer.isEmpty() && cursor != -1) {
>             var page = pages.get(cursor);
>             reads++;
>             buffer.addAll(page.rows());
>             cursor = page.next();
>         }
>         return !buffer.isEmpty();
>     }
>     public String next() {
>         if (!hasNext()) throw new NoSuchElementException();
>         return buffer.removeFirst();
>     }
>     public static void main(String[] args) {
>         var it = new Pages();
>         assert it.reads == 0;
>         assert it.hasNext() && it.hasNext() && it.reads == 2;
>         assert it.next().equals("A") && it.next().equals("B");
>         assert !it.hasNext();
>         try { it.next(); throw new AssertionError(); }
>         catch (NoSuchElementException expected) { assert it.reads == 2; }
>     }
> }
> ~~~
>
> The fake first page contains no rows but has a continuation. The second contains A and B. Calling hasNext twice must not consume A or fetch an extra page. In production, replace the integer cursor with the server token and enforce a deadline and progress checks.

> [!question]- Interviewer follow-ups
>
> **What if the fetch fails?** Retain the previous cursor until a page succeeds. Propagate failure instead of reporting exhaustion.
>
> **What if rows change during traversal?** Ask for a snapshot or stable keyset semantics if duplicates or omissions matter.
>
> **How much memory is needed?** One bounded page plus cursor bookkeeping, excluding what callers retain.

> [!hint]- Quick revision
>
> Buffer once, distinguish empty from final and keep hasNext idempotent for callers.
>
> **Search terms** · Iterator cursor pagination lazy hasNext
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Iterator.html) · [Iterator walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.16 - Design Pattern and System Design - Iterator.md>)
>
> [Related question PAT-026](<04 - Design Patterns Structural patterns.md#pat-026>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-041

How would you add export and validation to a stable hierarchy without changing every element for each operation?

*Rank 37 · State and traversal · Compare · Hard*

> [!success]- Interview answer
>
> Visitor puts a new operation in a separate object with a visit method per element type. Each element’s accept method calls the overload for its concrete type. That double dispatch is useful for a stable hierarchy with many operations. For a closed hierarchy I own, Java 21 sealed types and exhaustive pattern switches can express the same trade-off with less ceremony.

> [!example]- Reasoning and worked example
>
> ~~~java
> class Document {
>     sealed interface Element permits Text, Image {}
>     record Text(String body) implements Element {}
>     record Image(String alt) implements Element {}
>     static int utf16Units(Element element) {
>         return switch (element) {
>             case Text t -> t.body().length();
>             case Image i -> i.alt().length();
>         };
>     }
>     public static void main(String[] args) {
>         assert utf16Units(new Text("hello")) == 5;
>         assert utf16Units(new Image("map")) == 3;
>     }
> }
> ~~~
>
> A document has text and image elements. A new export operation can be a visitor or a separate exhaustive switch like the character counter below. Adding a table element requires revisiting existing operations. Leaving out a default lets compilation expose missing cases when the hierarchy changes.

> [!question]- Interviewer follow-ups
>
> **Why not overload visit and call it on a base reference?** Overload resolution uses the static argument type. Each accept method supplies the concrete type.
>
> **When put the operation on the element?** When it is intrinsic to every element and variants change frequently.
>
> **What if elements come from plugins?** An open hierarchy needs another extension contract or an explicit unknown-element policy.

> [!hint]- Quick revision
>
> Stable types favor external operations. A new type changes every exhaustive operation.
>
> **Search terms** · Visitor double dispatch sealed interface pattern switch Java 21
>
> [Reference](https://docs.oracle.com/en/java/javase/21/language/pattern-matching-switch.html) · [Visitor walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.23 - Design Pattern and System Design - Visitor.md>)
>
> [Related question PAT-026](<04 - Design Patterns Structural patterns.md#pat-026>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-042

Business users want nested eligibility expressions. When would you implement Interpreter?

*Rank 40 · State and traversal · Choose · Hard*

> [!success]- Interview answer
>
> Interpreter is useful for a small, stable language whose expressions can be represented as nodes with well-defined evaluation rules. I’d define allowed predicates, boolean composition, types and missing-value behavior. Parse and validate once, then evaluate against explicit input. For a few fixed choices I’d use structured configuration. A growing language may justify an established rules engine.

> [!example]- Reasoning and worked example
>
> Represent AND(totalAtLeast(1000), OR(member, hasCoupon)) as a tree. A basket of 900 fails without evaluating the right side. A basket of 1,200 with a coupon passes even for a nonmember. Reject unknown predicates and excessive nesting before activating a version of the rule.

> [!question]- Interviewer follow-ups
>
> **Why avoid running arbitrary expressions as application code?** The business language only needs a bounded set of operations and should have no ambient side effects.
>
> **How would you bound work?** Limit depth, node count and input size, and avoid network calls during evaluation.
>
> **How do you explain a rejected order?** Preserve the rule version and a trace of evaluated predicates without exposing private inputs.

> [!hint]- Quick revision
>
> Define a tiny grammar, evaluation semantics and explicit complexity limits.
>
> **Search terms** · Interpreter expression tree grammar rule evaluation
>
> [Reference](https://www.craftinginterpreters.com/evaluating-expressions.html) · [Interpreter walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.15 - Design Pattern and System Design - Interpreter.md>)
>
> [Related question PAT-041](<06 - Design Patterns State and traversal.md#pat-041>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-043

How do you preserve encapsulation when storing editor history under a memory limit?

*Rank 46 · State and traversal · Trace · Medium*

> [!success]- Interview answer
>
> I’d let the editor create and restore an opaque Memento. The history manager can store, order and discard snapshots without editing document internals. Use immutable state or defensive copies and enforce a retained-byte budget. For larger documents consider checkpoints plus changes or persistent structures that share unchanged content.

> [!example]- Reasoning and worked example
>
> At 2 MiB per independent snapshot, a 100 MiB payload budget holds at most 50 snapshots before overhead. On the next edit, remove the oldest eligible snapshot. If using deltas, retain a recoverable base or compact the chain first. Verify the oldest advertised undo still works.

> [!question]- Interviewer follow-ups
>
> **What about redo memory?** Count both stacks against the same budget and clear invalid redo states after a new edit.
>
> **How could snapshots corrupt one another?** A shared mutable buffer can change the contents of several historical versions.
>
> **How would you keep restoration private?** Expose an opaque token and validate its document identity within the owning editor.

> [!hint]- Quick revision
>
> Keep restoration with the owner. Bound bytes and preserve a usable base.
>
> **Search terms** · Memento opaque history snapshot memory budget
>
> [Reference](https://refactoring.guru/design-patterns/memento) · [Memento walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.18 - Design Pattern and System Design - Memento.md>)
>
> [Related question PAT-038](<06 - Design Patterns State and traversal.md#pat-038>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)
