# Low-Level Design · Editing and history

[Low-Level Design interview index](<00 - Low-Level Design Interview Index.md>)

[Rank 10 · LLD-039](#lld-039) · [Rank 28 · LLD-040](#lld-040) · [Rank 37 · LLD-041](#lld-041) · [Rank 44 · LLD-042](#lld-042) · [Rank 49 · LLD-043](#lld-043)

## LLD-039

How would you implement undo and redo in a document editor?

*Rank 10 · Editing and history · Design · Medium*

> [!success]- Interview answer
>
> For a small single-user editor I’d keep current content plus stacks of previous and undone snapshots. A successful edit saves the current state and clears redo. Undo moves current state to redo and restores the last previous state. Redo does the reverse. Keep all three pieces under one editor owner. A rejected edit must not change history.

> [!example]- Reasoning and worked example
>
> Save as `Editor.java` and run `java -ea Editor.java` on Java 21. A passing run is silent. Without `-ea`, Java skips the assertions.
>
> ~~~java
> import java.util.ArrayDeque;
> class Editor {
>     private String text = "";
>     private final ArrayDeque<String> past = new ArrayDeque<>(), future = new ArrayDeque<>();
>     void append(String s) {
>         if (s.isEmpty()) return;
>         past.push(text);
>         text += s;
>         future.clear();
>     }
>     void undo() {
>         if (past.isEmpty()) return;
>         future.push(text);
>         text = past.pop();
>     }
>     void redo() {
>         if (future.isEmpty()) return;
>         past.push(text);
>         text = future.pop();
>     }
>     public static void main(String[] args) {
>         var e = new Editor();
>         e.undo(); assert e.text.isEmpty();
>         e.append("A"); assert e.text.equals("A");
>         e.append("B"); assert e.text.equals("AB");
>         e.undo(); assert e.text.equals("A");
>         e.append(""); assert e.text.equals("A") && e.past.size() == 1;
>         e.redo(); assert e.text.equals("AB");
>         e.undo(); assert e.text.equals("A");
>         e.append("C"); assert e.text.equals("AC");
>         e.redo(); assert e.text.equals("AC");
>     }
> }
> ~~~
>
> Type A then B, undo to A, redo to AB and undo again. Appending C creates AC and invalidates the old AB branch. The program checks visible text after each step. Strings avoid shared mutable snapshots. Storing entire documents becomes costly for long histories.

> [!question]- Interviewer follow-ups
>
> **Who serializes simultaneous edits?** In this model one UI thread owns the editor. Multiple writers need a versioned edit protocol.
>
> **Should a no-op clear redo?** Here empty input does nothing and preserves history.
>
> **How do you reduce memory?** Store reversible changes with periodic snapshots and a byte budget.

> [!hint]- Quick revision
>
> Every successful edit starts a new branch. Verify text after undo, redo and divergence.
>
> **Search terms** · editor undo redo history stacks snapshot
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/ArrayDeque.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-033](<05 - Low-Level Design Notifications and scheduling.md#lld-033>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-040

How would you support a million-character document without copying the whole text on every edit?

*Rank 28 · Editing and history · Choose · Medium*

> [!success]- Interview answer
>
> I’d ask whether edits cluster around a cursor or jump around a large document. A gap buffer makes nearby inserts cheap but moving the gap can copy many characters. A piece table stores the original text and appended edits separately and represents visible text through spans. A balanced index with subtree lengths helps locate arbitrary positions.

> [!example]- Reasoning and worked example
>
> For ABCDEF insert xy after B. Keep original spans AB and CDEF with an inserted span xy between them. Undo can restore the prior span sequence without copying the six source characters. For a million-character document, keep a balanced tree of spans and avoid materializing the full string for every screen repaint.

> [!question]- Interviewer follow-ups
>
> **Is every insertion constant time?** Locating and splitting spans costs work, plus copying the inserted text. A flat span list can degrade to linear time.
>
> **What happens after many tiny edits?** Coalesce adjacent compatible pieces and compact when history permits.
>
> **What does a character offset mean?** Define UTF-16 units, code points or user-visible grapheme boundaries and translate consistently.
>
> **How do you test a deletion that crosses piece boundaries?** After inserting xy into ABCDEF after B, remove yC. Expect ABxDEF. Undo must restore ABxyCDEF with unchanged source buffers.

> [!hint]- Quick revision
>
> Match the structure to edit locality and include lookup, rendering and history costs.
>
> **Search terms** · piece table gap buffer rope editor text spans
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-039](<06 - Low-Level Design Editing and history.md#lld-039>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-041

How would you group a sequence of editor commands into one undoable action?

*Rank 37 · Editing and history · Trace · Medium*

> [!success]- Interview answer
>
> I’d define a composite edit that validates and applies its child operations to a working state. Publish the result and one history entry only if every child succeeds. For reversible commands, undo children in reverse order because each inverse assumes the state immediately after its own forward action. Keep redo unchanged when the group fails.

> [!example]- Reasoning and worked example
>
> Start with abc. Delete b to get ac, then insert XY at index one to get aXYc. Group undo removes XY first, then reinserts b and restores abc. If the insert uses an invalid index, discard the working copy so the user never sees a half-completed replacement.
>
> For the example alone, one replace operation storing the old and new text suffices. Use a composite when a macro also changes formatting or selection and the user expects one undo. Force the formatting step to fail and verify the text, selection and redo stack are unchanged and no observer saw a partial edit.

> [!question]- Interviewer follow-ups
>
> **Why not remove the partial history entries after failure?** The visible document may already have changed and observers may have reacted.
>
> **What if the command edits a selection?** Include selection and cursor state in the restoration contract.
>
> **Can typing be grouped automatically?** Yes, with explicit boundaries such as cursor movement or a pause. Test the grouping rule.

> [!hint]- Quick revision
>
> Stage the batch, publish once and undo children in reverse order.
>
> **Search terms** · editor composite command transaction undo inverse
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Deque.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-039](<06 - Low-Level Design Editing and history.md#lld-039>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-042

Two users edit the same document version. Can you still apply a local undo stack?

*Rank 44 · Editing and history · Diagnose · Hard*

> [!success]- Interview answer
>
> A local undo stack assumes the document still matches the state produced by the last local action. With another editor that assumption fails. I’d first offer optimistic concurrency using an expected version and a conflict response. For real-time collaboration, represent edits with stable identities and define how to transform or merge them before supporting selective undo.

> [!example]- Reasoning and worked example
>
> Both users load AB at version 7. A inserts X between the letters, producing AXB at version 8. B’s stale deletion of index one intended to remove B but would remove X. Reject the stale version. If the product supports rebasing, map the target to B’s new position and preserve X. The result is AX at version 9. Now undo the first user’s insertion by removing the element identified as X against version 9. Expect A at version 10. Restoring AB would resurrect the other user’s deletion. If X has already disappeared, report a no-op under this policy.

> [!question]- Interviewer follow-ups
>
> **Why not restore a saved snapshot?** It could erase other users’ accepted changes.
>
> **What should undo mean here?** Reverse the requesting user’s operation where it still applies and preserve unrelated edits.
>
> **How would you test a merge algorithm?** Deliver concurrent operations in varied orders and verify convergence plus the documented user-intent rules.

> [!hint]- Quick revision
>
> Tie edits to versions or stable targets. Never blindly restore a stale shared snapshot.
>
> **Search terms** · collaborative editing optimistic version conflict undo
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/atomic/AtomicStampedReference.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-041](<06 - Low-Level Design Editing and history.md#lld-041>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-043

How would you autosave an editor while typing continues and writes finish out of order?

*Rank 49 · Editing and history · Design · Hard*

> [!success]- Interview answer
>
> I’d capture an immutable document snapshot and monotonically increasing revision on the editor thread. Save asynchronously with a conditional write that rejects older revisions. Track which revision was durably accepted, and clear the dirty indicator only when the saved revision covers the current content. Debouncing reduces work but cannot enforce ordering.

> [!example]- Reasoning and worked example
>
> Revision 8 starts saving, then revision 9 saves first. The store already holds 9 when 8 arrives, so the older write must be rejected. If the user has meanwhile typed revision 10, the successful callback for 9 leaves the editor dirty. A local callback check alone would still let a stale write overwrite the stored file.

> [!question]- Interviewer follow-ups
>
> **Can I serialize saves instead?** Yes, one writer per document can coalesce queued snapshots. Other writers still require store-level coordination.
>
> **What about multiple devices?** Use a shared base version and conflict handling. Independent local counters cannot establish a global order.
>
> **How would you test it?** Control completion using futures, finish 9 before 8 and assert both persisted content and the dirty flag.

> [!hint]- Quick revision
>
> Guard persisted revision and visible save status independently.
>
> **Search terms** · editor autosave out of order snapshot version dirty flag
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/CompletableFuture.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-042](<06 - Low-Level Design Editing and history.md#lld-042>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)
