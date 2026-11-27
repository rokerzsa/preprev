# Audit 02 — General Concepts and Java Specifics

[[Start Here|← Revision Library]] · [[01 Depth and Revision Usefulness|← Audit 01]]

**Status:** Initial investigation. **Sample includes:** arrays, strings, hash tables, stacks and queues, heaps, trees, graphs, binary search, and selected problems. This is not an inventory of every Java reference.

## Finding

The concern is supported in part: the boundary between a general concept and Java's particular API or representation is not always clear. The sampled library is not exclusively Java-specific, however; several notes already contain transferable reasoning. The issue is inconsistent presentation and missing conceptual depth, not the mere presence of Java code.

## Evidence

- [[01.00 - Arrays|Arrays]] and [[01.03 - Strings|Strings]] start with Java's array or `String` behavior. A reader has to infer the general model—indexed storage or text with a chosen unit of indexing—before seeing which details are Java-specific.
- [[02.00 - Hash Tables|Hash Tables]] explains hash-based lookup and collisions, but its overview graph uses Java's `hashCode` and `equals` names. [[02.02 - HashMap in Java|HashMap in Java]] appropriately covers Java-specific null handling, `merge`, and key contracts. A deeper explanation should distinguish equal hash values from different hash values that land in the same bucket.
- [[04.01 - Stack and Queue Operations|Stack and Queue Operations]] first illustrates LIFO and FIFO with general traces, then shows Java calls. That is a useful example of layering. The [[04.00 - Stacks and Queues|Stacks and Queues]] overview should more clearly distinguish the conventional FIFO queue abstraction from Java's broader `Queue` interface, which also includes priority queues.
- [[06.00 - Heaps and Priority Queues|Heaps and Priority Queues]] distinguishes priority-queue behavior, a heap representation, and Java's `PriorityQueue`; [[03.01 - Two Pointers|Two Pointers]] explains the sorted-order elimination argument independently of syntax. These should be preserved as useful starting points.
- Some Java details are necessary for accurate interview code: numeric overflow, `equals`/`hashCode`, null behavior, and collection access costs can change correctness or the complexity of an implementation. For example, the Java collection assumptions in [[05.00 - Graph Traversals|Graph Traversals]] matter to its stated runtime.

## Implication for the repair plan

A topic should make it easy to identify: **what the general idea is; how its representation and operations work; and what Java specifically guarantees or requires.** Some topics may need those layers within one note; Java-heavy topics may warrant a separate linked note. This is a design option to evaluate after all seven audit items, not a decision to duplicate the entire library in another language.

## Limits

This report samples examples rather than counting every concept or measuring learner comprehension. Topic coverage, problem-solving depth, and navigation are being examined in separate audit items. The learner clarified that internals should be explained when they help interviews.


