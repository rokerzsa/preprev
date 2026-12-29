# Topic review queue

Use the [review rules](preprev-syllabus-plan.md). Each box records editorial review of a note and its sections, examples, exercises and answers. Split further when a page teaches independent skills. Question IDs and AI directory entries are listed separately. The SQL subject is registered in the syllabus and included in Backend Engineering.

## Data Structures and Algorithms · 326 notes

### Subject pages

- [x] [Start Here](<../Revision Library/Data Structures and Algorithm/Start Here.md>). Navigation. Verified the subject opens from Browse subjects and the first lesson opens directly. The learning path separates structures, algorithms and practice.

### 01 Data Structures / 00 Foundations

- [x] [00.01 - Memory and References](<../Revision Library/Data Structures and Algorithm/01 Data Structures/00 Foundations/00.01 - Memory and References.md>). Added a prediction exercise, a folded comparison and two shared checks. Verified the saved state in Amazon, Google and standalone DSA.
- [x] [00.02 - Copying References and Shared Objects](<../Revision Library/Data Structures and Algorithm/01 Data Structures/00 Foundations/00.02 - Copying References and Shared Objects.md>). Teaching. Added a prediction before the trace and clarified the array-count question. Ran both Java examples and checked the shared object and separate array slots.
- [x] [00.03 - Mutation versus Reassignment](<../Revision Library/Data Structures and Algorithm/01 Data Structures/00 Foundations/00.03 - Mutation versus Reassignment.md>). Teaching. Clarified the recall prompt so it asks where the reference points. Ran the example and confirmed that the reassignment leaves the original array at `[9, 2]`.
- [x] [00.04 - Passing Reference Values to Methods](<../Revision Library/Data Structures and Algorithm/01 Data Structures/00 Foundations/00.04 - Passing Reference Values to Methods.md>). Teaching. Split the entry and reassignment diagrams into two states. Ran the example and confirmed the caller sees `7` until it explicitly stores the returned array.
- [x] [00.05 - Time and Space Complexity](<../Revision Library/Data Structures and Algorithm/01 Data Structures/00 Foundations/00.05 - Time and Space Complexity.md>). Teaching. Added the scan versus halving comparison promised by the topic check. Traced eight inspected elements for the scan and three for halving by hand.
- [x] [00.06 - Estimating Time Complexity](<../Revision Library/Data Structures and Algorithm/01 Data Structures/00 Foundations/00.06 - Estimating Time Complexity.md>). Teaching and practice. The exact counts and recurrence examples already distinguish work per call from depth. Ran the Java examples and confirmed four visits, six pairs and 24 halvings.
- [x] [00.07 - Estimating Auxiliary Space](<../Revision Library/Data Structures and Algorithm/01 Data Structures/00 Foundations/00.07 - Estimating Auxiliary Space.md>). Teaching and practice. Moved the active-frame comparison into the folded recall answer. Ran the clone and returned-array examples and traced the eight-frame chain and four-frame halving path.

### 01 Data Structures

- [x] [00.00 - Data Structures Reading Index](<../Revision Library/Data Structures and Algorithm/01 Data Structures/00.00 - Data Structures Reading Index.md>). Navigation. Verified the topic progress section with seven foundation lessons and the Arrays chapter entry. Moved the index ahead of Foundations so Next starts at Memory and References.

### 01 Data Structures / 01 Arrays and Strings

- [x] [01.00 - Arrays](<../Revision Library/Data Structures and Algorithm/01 Data Structures/01 Arrays and Strings/01.00 - Arrays.md>). Teaching and practice. Added a fixed-hour readings versus growing log decision. Ran the indexed read and replacement example and verified that the reading-index link opens the lesson.
- [x] [01.01 - Array Indexing and Traversal](<../Revision Library/Data Structures and Algorithm/01 Data Structures/01 Arrays and Strings/01.01 - Array Indexing and Traversal.md>). Teaching and practice. The lesson distinguishes a negative value, a missing result and an invalid index. Ran the sum and first-match examples, including the empty-array result. The guided maximum stays folded before the cold exercise.
- [x] [01.02 - Array Mutation and Copying](<../Revision Library/Data Structures and Algorithm/01 Data Structures/01 Arrays and Strings/01.02 - Array Mutation and Copying.md>). Teaching and practice. Added a no-shift boundary exercise. Ran insertion, deletion and copying, then verified the last-slot deletion and append preserve capacity and update size.
- [x] [01.03 - Strings](<../Revision Library/Data Structures and Algorithm/01 Data Structures/01 Arrays and Strings/01.03 - Strings.md>). Teaching and practice. Ran the indexing, reassignment and comparison examples. Confirmed the distinction between substring end bounds, object identity and content equality. Verified the Unicode lesson opens next.
- [x] [01.04 - String Indexing and Unicode](<../Revision Library/Data Structures and Algorithm/01 Data Structures/01 Arrays and Strings/01.04 - String Indexing and Unicode.md>). Teaching and practice. Renamed the folded exercise to describe three ways to count text. Ran the code-point and NFC examples and checked the walk advances from offset 1 to 3.
- [x] [01.05 - Building Strings with StringBuilder](<../Revision Library/Data Structures and Algorithm/01 Data Structures/01 Arrays and Strings/01.05 - Building Strings with StringBuilder.md>). Optional teaching and practice. Ran both builders and checked that the saved String remains `cats` after the builder appends `!`. The browser Complete filter showed the topic while the required count stayed at zero of six.
- [x] [01.06 - Two-Dimensional Arrays in Java](<../Revision Library/Data Structures and Algorithm/01 Data Structures/01 Arrays and Strings/01.06 - Two-Dimensional Arrays in Java.md>). Teaching and practice. Clarified the null outer reference and linked the next chapter. Ran the traversal and copy examples. A ragged-copy follow-up preserved empty and null rows and isolated changes to reused rows.

### 01 Data Structures / 02 Hash Tables

- [x] [02.00 - Hash Tables](<../Revision Library/Data Structures and Algorithm/01 Data Structures/02 Hash Tables/02.00 - Hash Tables.md>). Teaching. Clarified when Java's hash and equality methods apply and how the collections treat null. Ran the colliding-string example and checked that equal hash codes coexist with unequal text.
- [x] [02.01 - How Hash Tables Work](<../Revision Library/Data Structures and Algorithm/01 Data Structures/02 Hash Tables/02.01 - How Hash Tables Work.md>). Teaching and practice. Added a resize extension to the recall exercise. Traced both pairs by hand, checked the tombstone lookup, and ran the separate Java score-map example.
- [x] [02.02 - HashMap in Java](<../Revision Library/Data Structures and Algorithm/01 Data Structures/02 Hash Tables/02.02 - HashMap in Java.md>). Teaching and practice. Ran the update, null lookup and merge examples. The note already distinguishes a null mapping from a missing one and scopes costs to well-dispersed hashes.
- [x] [02.03 - HashSet in Java](<../Revision Library/Data Structures and Algorithm/01 Data Structures/02 Hash Tables/02.03 - HashSet in Java.md>). Teaching and practice. Ran both examples and observed false for a repeated add, true for both unequal colliding strings, and size two. The practice bridge distinguishes counting from membership.
- [x] [02.04 - HashMap Implementation in Java](<../Revision Library/Data Structures and Algorithm/01 Data Structures/02 Hash Tables/02.04 - HashMap Implementation in Java.md>). Teaching and practice. Added a middle-of-chain removal to complement the existing replacement, resize and head removal. Ran both traces and checked that the browser opens Lists next.

### 01 Data Structures / 03 Lists

- [x] [03.00 - Lists](<../Revision Library/Data Structures and Algorithm/01 Data Structures/03 Lists/03.00 - Lists.md>). Teaching. Added the handwritten implementation to the reading order. Ran the playlist example and compared indexing with the work of finding a linked node.
- [x] [03.01 - ArrayList in Java](<../Revision Library/Data Structures and Algorithm/01 Data Structures/03 Lists/03.01 - ArrayList in Java.md>). Teaching and practice. Added an overload comparison using the same numeric argument and fresh lists. Ran the edit and overload examples and confirmed that removing index 1 and removing value 1 give different results.
- [x] [03.02 - Linked Lists and Java LinkedList](<../Revision Library/Data Structures and Algorithm/01 Data Structures/03 Lists/03.02 - Linked Lists and Java LinkedList.md>). Teaching and practice. Ran the deque, traversal and cursor examples. The existing trace locates B between A and C, then removes C after the next iterator step.
- [x] [03.03 - Singly Linked List Implementation in Java](<../Revision Library/Data Structures and Algorithm/01 Data Structures/03 Lists/03.03 - Singly Linked List Implementation in Java.md>). Teaching and practice. Linked the next chapter. Ran the tail and sole-node removals and confirmed the list accepted D after becoming empty.

### 01 Data Structures / 04 Stacks and Queues

- [x] [04.00 - Stacks and Queues](<../Revision Library/Data Structures and Algorithm/01 Data Structures/04 Stacks and Queues/04.00 - Stacks and Queues.md>). Teaching. Kept the reading sequence contiguous and traced the three insertions under both removal rules. The undo and printer examples distinguish the newest and oldest pending items.
- [x] [04.01 - Stack and Queue Operations](<../Revision Library/Data Structures and Algorithm/01 Data Structures/04 Stacks and Queues/04.01 - Stack and Queue Operations.md>). Teaching and practice. Ran both programs and confirmed that a peek keeps the item pending, an empty poll yields null, and the empty stack exercise throws the stated exception.
- [x] [04.02 - ArrayDeque in Java](<../Revision Library/Data Structures and Algorithm/01 Data Structures/04 Stacks and Queues/04.02 - ArrayDeque in Java.md>). Teaching and practice. Ran the mixed-end and FIFO operations. The note distinguishes null sentinels from removal that throws and flags the scan cost of removing by value.
- [x] [04.03 - Stack and Queue Implementations in Java](<../Revision Library/Data Structures and Algorithm/01 Data Structures/04 Stacks and Queues/04.03 - Stack and Queue Implementations in Java.md>). Teaching and practice. Added the drain-and-refill prediction. Ran the wrapped growth, the linked queue and the refill trace. The ring returned B, C, D and E, then accepted F and returned null after it was removed.

### 01 Data Structures / 05 Trees

- [x] [05.00 - Trees and Binary Search Trees](<../Revision Library/Data Structures and Algorithm/01 Data Structures/05 Trees/05.00 - Trees and Binary Search Trees.md>). Teaching and practice. Added two insertion orders for the same keys and traced three visits versus two. Confirmed the same tree check appears in Amazon and Google Week 3 and clears in both when undone.
- [x] [05.01 - Binary Trees and BSTs](<../Revision Library/Data Structures and Algorithm/01 Data Structures/05 Trees/05.01 - Binary Trees and BSTs.md>). Teaching and practice. Ran the example and confirmed that an invalid descendant can satisfy its parent and fail the inherited root bound. The validator's strict inequalities reject duplicates.
- [x] [05.02 - TreeMap and TreeSet in Java](<../Revision Library/Data Structures and Algorithm/01 Data Structures/05 Trees/05.02 - TreeMap and TreeSet in Java.md>). Optional teaching and practice. Ran the neighbor and comparator examples. A length-only comparator groups cat and dog, and adding a text tie-break preserves them both.
- [x] [05.03 - Binary Tree Shapes](<../Revision Library/Data Structures and Algorithm/01 Data Structures/05 Trees/05.03 - Binary Tree Shapes.md>). Teaching and practice. Classified the diagram by missing child slots and leaf depth. Verified the folded exercise separates the two shapes from the strict key-order test.
- [x] [05.04 - Binary Search Tree Implementation in Java](<../Revision Library/Data Structures and Algorithm/01 Data Structures/05 Trees/05.04 - Binary Search Tree Implementation in Java.md>). Teaching and practice. Ran the three deletion cases and the inclusive range. Replayed the separate root deletion where successor 10 keeps its right child 11 and checked the resulting sorted order.
- [x] [05.05 - Tree Balancing Strategies and AVL in Java](<../Revision Library/Data Structures and Algorithm/01 Data Structures/05 Trees/05.05 - Tree Balancing Strategies and AVL in Java.md>). Teaching and practice. Added a folded deletion trace for in-order keys and child heights. Ran the deletion and the left-right repair, which produced root 20 with children 10 and 30.
- [x] [05.06 - Core Tree Families and When to Use Them](<../Revision Library/Data Structures and Algorithm/01 Data Structures/05 Trees/05.06 - Core Tree Families and When to Use Them.md>). Teaching and practice. Ran folder preorder and traced the B-tree root split. The examples distinguish containment and ordered routing even when both need large fan-out.
- [x] [05.07 - Segment and Fenwick Trees in Java](<../Revision Library/Data Structures and Algorithm/01 Data Structures/05 Trees/05.07 - Segment and Fenwick Trees in Java.md>). Teaching and practice. Added reading-index and Heaps links. Ran both layouts on four and five elements, including an update by delta and an empty range that sums to zero.

### 01 Data Structures / 06 Heaps and Priority Queues

- [x] [06.00 - Heaps and Priority Queues](<../Revision Library/Data Structures and Algorithm/01 Data Structures/06 Heaps and Priority Queues/06.00 - Heaps and Priority Queues.md>). Added a drawing exercise for a valid unsorted heap and checked each parent-child pair.
- [x] [06.01 - Binary Heap Structure](<../Revision Library/Data Structures and Algorithm/01 Data Structures/06 Heaps and Priority Queues/06.01 - Binary Heap Structure.md>). Traced the insert and remove repairs and ran bottom-up heapify in both directions on the duplicate-containing input.
- [x] [06.02 - PriorityQueue in Java](<../Revision Library/Data Structures and Algorithm/01 Data Structures/06 Heaps and Priority Queues/06.02 - PriorityQueue in Java.md>). Clarified the offer order and the sizes after peek and poll. Ran min, max, kth-largest, in-place priority update and immutable snapshot examples.
- [x] [06.03 - Binary Heap Implementation in Java](<../Revision Library/Data Structures and Algorithm/01 Data Structures/06 Heaps and Priority Queues/06.03 - Binary Heap Implementation in Java.md>). Added a duplicate and singleton removal exercise. Ran the main demo and verified that the third removal from a two-entry heap throws.
- [x] [06.04 - Max Heap Implementation in Java](<../Revision Library/Data Structures and Algorithm/01 Data Structures/06 Heaps and Priority Queues/06.04 - Max Heap Implementation in Java.md>). Clarified when equal values stop sift-up and can move during removal. Ran the main demo and removed two identical maxima.
- [x] [06.05 - Priority Queue Implementation in Java](<../Revision Library/Data Structures and Algorithm/01 Data Structures/06 Heaps and Priority Queues/06.05 - Priority Queue Implementation in Java.md>). Added a tie exercise and a link into Graphs. Ran the reversed offer order and confirmed the comparator serves the earlier arrival.

### 01 Data Structures / 07 Graphs

- [x] [07.00 - Graphs](<../Revision Library/Data Structures and Algorithm/01 Data Structures/07 Graphs/07.00 - Graphs.md>). Traced the directed, isolated and self-loop vertices and checked the costs using the sparse-growth exercise.
- [x] [07.01 - Adjacency Lists in Java](<../Revision Library/Data Structures and Algorithm/01 Data Structures/07 Graphs/07.01 - Adjacency Lists in Java.md>). Added a parallel-edge exercise and checked the repeated entry in the source row. Ran the distinct-row and shared-row examples.
- [x] [07.02 - Adjacency Matrices in Java](<../Revision Library/Data Structures and Algorithm/01 Data Structures/07 Graphs/07.02 - Adjacency Matrices in Java.md>). Optional lesson. Verified the asymmetric cells, isolated vertex and zero-weight edge. Added a link into Tries.

### 01 Data Structures / 08 Tries and Disjoint Sets

- [x] [08.00 - Tries](<../Revision Library/Data Structures and Algorithm/01 Data Structures/08 Tries and Disjoint Sets/08.00 - Tries.md>). Simplified the empty-prefix explanation. Traced prefix and exact queries for the empty dictionary and for shared word paths.
- [x] [08.01 - Trie Operations in Java](<../Revision Library/Data Structures and Algorithm/01 Data Structures/08 Tries and Disjoint Sets/08.01 - Trie Operations in Java.md>). Added an exact and prefix exercise for two Unicode spellings. Ran the demo and verified both lookups before and after inserting the second spelling.
- [x] [08.02 - Disjoint Sets](<../Revision Library/Data Structures and Algorithm/01 Data Structures/08 Tries and Disjoint Sets/08.02 - Disjoint Sets.md>). Put the road deletion answer behind a reveal and added the link into Algorithms. Ran the duplicate merge and checked connectivity before and after rebuilding.

### 02 Algorithms / 00 Foundations

- [x] [00.01 - Recursion](<../Revision Library/Data Structures and Algorithm/02 Algorithms/00 Foundations/00.01 - Recursion.md>). Added a fresh suffix exercise. Ran the sample and reproduced the returns `0, 1, 3, -2` in the new trace.
- [x] [00.02 - Recursive Calls and the Java Call Stack](<../Revision Library/Data Structures and Algorithm/02 Algorithms/00 Foundations/00.02 - Recursive Calls and the Java Call Stack.md>). Added a last-element comparison and a link into Sorting. Counted two active frames at the base case and ran the loop and recursive versions for the same suffix.

### 02 Algorithms

- [x] [00.00 - Algorithms Reading Index](<../Revision Library/Data Structures and Algorithm/02 Algorithms/00.00 - Algorithms Reading Index.md>). Simplified the starting instructions and moved the index ahead of Foundations to keep the Next links in reading order. Counted 43 core and six optional lesson links and checked that the consolidation lesson follows the one- and two-dimensional DP lessons.

### 02 Algorithms / 01 Sorting

- [x] [01.00 - Sorting](<../Revision Library/Data Structures and Algorithm/02 Algorithms/01 Sorting/01.00 - Sorting.md>). Removed a duplicated lookup-cost paragraph. Added and ran the stable score-order exercise on a copy.
- [x] [01.01 - Comparison Sorting Patterns](<../Revision Library/Data Structures and Algorithm/02 Algorithms/01 Sorting/01.01 - Comparison Sorting Patterns.md>). Added a sort-selection exercise with stability, worst-case time and temporary-space constraints. Ran the original-index tie-break and overflow examples.
- [x] [01.02 - Tracing Comparison Sorts](<../Revision Library/Data Structures and Algorithm/02 Algorithms/01 Sorting/01.02 - Tracing Comparison Sorts.md>). Traced the four insertion inversions, checked that left-first merging preserves both tagged items, and added an all-equal partition with empty recursive regions.
- [x] [01.03 - Sorting Arrays in Java](<../Revision Library/Data Structures and Algorithm/02 Algorithms/01 Sorting/01.03 - Sorting Arrays in Java.md>). Added a range-sort exercise showing what aliases observe and a link into Binary Search. Ran the primitive, stable object, range and copy examples.

### 02 Algorithms / 02 Binary Search

- [x] [02.00 - Binary Search](<../Revision Library/Data Structures and Algorithm/02 Algorithms/02 Binary Search/02.00 - Binary Search.md>). Added a hit-and-miss exercise that checks the candidate interval and exact match separately. Ran first-match, absent and duplicate examples.
- [x] [02.01 - Binary Search Boundaries](<../Revision Library/Data Structures and Algorithm/02 Algorithms/02 Binary Search/02.01 - Binary Search Boundaries.md>). Added a duplicate run that ends at the array boundary. Confirmed lower bound `1`, upper bound `3` and the library miss `-4` decoding to position `3`.
- [x] [02.02 - Binary Search on the Answer](<../Revision Library/Data Structures and Algorithm/02 Algorithms/02 Binary Search/02.02 - Binary Search on the Answer.md>). Removed a duplicated practice prompt and linked the next chapter. Ran the main, zero, wide-sum and smaller-input cases. Reviewed why the exact block count depends on nonnegative values.

### 02 Algorithms / 03 Array and Range Patterns

- [x] [03.00 - Array and Range Patterns](<../Revision Library/Data Structures and Algorithm/02 Algorithms/03 Array and Range Patterns/03.00 - Array and Range Patterns.md>). Added a decision-table entry for prefix and suffix summaries and a concrete pattern-choice exercise. Checked how a signed value can invalidate a discarded start under a sum cap.
- [x] [03.01 - Two Pointers](<../Revision Library/Data Structures and Algorithm/02 Algorithms/03 Array and Range Patterns/03.01 - Two Pointers.md>). Added a compaction trace with two initial skips. Ran the pair-search and compaction examples and confirmed the logical prefix `[5, -2]`.
- [x] [03.02 - Sorted Triplets and Duplicate Skipping](<../Revision Library/Data Structures and Algorithm/02 Algorithms/03 Array and Range Patterns/03.02 - Sorted Triplets and Duplicate Skipping.md>). Linked the Java implementation directly from the endpoint-skip trace. Ran it with duplicated endpoints and all zeros and verified that it emits each value triplet once.
- [x] [03.03 - Sliding Windows](<../Revision Library/Data Structures and Algorithm/02 Algorithms/03 Array and Range Patterns/03.03 - Sliding Windows.md>). Added a fixed-width update that removes a negative value. Ran both window examples, including the variable window that goes empty and then starts again.
- [x] [03.04 - Frequency-Map Sliding Windows](<../Revision Library/Data Structures and Algorithm/02 Algorithms/03 Array and Range Patterns/03.04 - Frequency-Map Sliding Windows.md>). Added a trace that removes a key when its second occurrence leaves. Ran the example, the new trace, and the zero-limit and empty-input cases.
- [x] [03.05 - Prefix Sums](<../Revision Library/Data Structures and Algorithm/02 Algorithms/03 Array and Range Patterns/03.05 - Prefix Sums.md>). Added a fresh build, query and refresh exercise. Verified an empty range at the final boundary and confirmed the old sum `3` changes to `-1` after rebuilding.
- [x] [03.06 - Prefix and Suffix Transformations](<../Revision Library/Data Structures and Algorithm/02 Algorithms/03 Array and Range Patterns/03.06 - Prefix and Suffix Transformations.md>). Clarified which suffix boundary excludes the current value, added a two-zero product exercise and linked Tree Traversals. Ran the exclusive-sum demo and traced the product case.

### 02 Algorithms / 04 Tree Traversals

- [x] [04.00 - Tree Traversals](<../Revision Library/Data Structures and Algorithm/02 Algorithms/04 Tree Traversals/04.00 - Tree Traversals.md>). Added a right-only tree exercise and traced all four orders. Checked why the call stack grows with the chain while the queue keeps one node.
- [x] [04.01 - Tree DFS Orders](<../Revision Library/Data Structures and Algorithm/02 Algorithms/04 Tree Traversals/04.01 - Tree DFS Orders.md>). Added a strict BST trace and counted the null-child frame separately. Ran preorder, inorder, postorder, empty-tree and duplicate-key examples.
- [x] [04.02 - Tree BFS Levels](<../Revision Library/Data Structures and Algorithm/02 Algorithms/04 Tree Traversals/04.02 - Tree BFS Levels.md>). Added a queue trace where the maximum level width is two but the queue briefly holds three nodes. Ran the level grouping, empty, singleton and skewed cases.
- [x] [04.03 - Lowest Common Ancestors](<../Revision Library/Data Structures and Algorithm/02 Algorithms/04 Tree Traversals/04.03 - Lowest Common Ancestors.md>). Added an exercise comparing two root paths and a detached target with the same value. Ran the identity, same-target, ancestor-target and missing-target cases.
- [x] [04.04 - Tree Reconstruction and Serialization](<../Revision Library/Data Structures and Algorithm/02 Algorithms/04 Tree Traversals/04.04 - Tree Reconstruction and Serialization.md>). Optional lesson. Added a reconstruction and codec exercise and the handoff into Graph Traversals. Ran both demos and confirmed the new tree serializes as `4,2,#,3,#,#,#`.

### 02 Algorithms / 05 Graph Traversals

- [x] [05.00 - Graph Traversals](<../Revision Library/Data Structures and Algorithm/02 Algorithms/05 Graph Traversals/05.00 - Graph Traversals.md>). Added a decision table for one-start reachability, minimum edge count, undirected components and dependency ordering. Checked the shared directed example and its isolated vertex.
- [x] [05.01 - Breadth-First Search in Java](<../Revision Library/Data Structures and Algorithm/02 Algorithms/05 Graph Traversals/05.01 - Breadth-First Search in Java.md>). Added a different source and ran it to confirm distances `[-1, 2, 0, 1, -1]`. Confirmed that the mark-on-discovery guard keeps the second incoming edge from enqueueing a duplicate.
- [x] [05.02 - Depth-First Search in Java](<../Revision Library/Data Structures and Algorithm/02 Algorithms/05 Graph Traversals/05.02 - Depth-First Search in Java.md>). Clarified stack visit order versus recursive visit order and discovery parent links. Ran the reachable sets from starts 0 and 2 and traced the pending-sibling case.
- [x] [05.03 - Connected Components in Undirected Graphs](<../Revision Library/Data Structures and Algorithm/02 Algorithms/05 Graph Traversals/05.03 - Connected Components in Undirected Graphs.md>). Added the merged-component exercise. Ran the isolated, empty and merged cases and confirmed that an undirected bridge reduces the count from three to two.
- [x] [05.04 - Grid Traversal as a Graph](<../Revision Library/Data Structures and Algorithm/02 Algorithms/05 Graph Traversals/05.04 - Grid Traversal as a Graph.md>). Linked directly to the full-grid counter. Ran single-region and whole-grid versions and confirmed diagonal land yields two regions, a new orthogonal connection reduces it to one, and zero width returns zero.
- [x] [05.05 - Cycle Detection in Directed and Undirected Graphs](<../Revision Library/Data Structures and Algorithm/02 Algorithms/05 Graph Traversals/05.05 - Cycle Detection in Directed and Undirected Graphs.md>). Clarified how iterator frames distinguish pending, active and finished vertices. Ran the two repeated-edge cases and confirmed that only the undirected pair forms a cycle.
- [x] [05.06 - Topological Sorting](<../Revision Library/Data Structures and Algorithm/02 Algorithms/05 Graph Traversals/05.06 - Topological Sorting.md>). Put the blocked-task answer behind a reveal and linked Backtracking. Ran the repeated-edge, empty, partial-order and blocked-task cases and distinguished leftover tasks from actual cycle members.

### 02 Algorithms / 06 Backtracking

- [x] [06.00 - Backtracking](<../Revision Library/Data Structures and Algorithm/02 Algorithms/06 Backtracking/06.00 - Backtracking.md>). Added an include/exclude decision for `[3, 5, 8]`. Traced undo back to `[3]` and confirmed both snapshots appear when the demo generates the full input.
- [x] [06.01 - Tracking Choices in Java](<../Revision Library/Data Structures and Algorithm/02 Algorithms/06 Backtracking/06.01 - Tracking Choices in Java.md>). Added a comparison that removes the copy. Ran both variants and confirmed the shared-path variant exposes four references to the final empty list.
- [x] [06.02 - Fixed-Size Selections and Permutations](<../Revision Library/Data Structures and Algorithm/02 Algorithms/06 Backtracking/06.02 - Fixed-Size Selections and Permutations.md>). Explained how swap-based prefixes track used positions. Ran three combinations and six arrangements for size two, both size-zero cases and the unchanged caller array.
- [x] [06.03 - Backtracking with Conflict Constraints](<../Revision Library/Data Structures and Algorithm/02 Algorithms/06 Backtracking/06.03 - Backtracking with Conflict Constraints.md>). Optional lesson. Added a marker exercise and the link into Greedy. Ran the dead-branch undo and verified the two positions in the new exercise share difference marker `2`.

### 02 Algorithms / 07 Greedy

- [x] [07.00 - Greedy Algorithms](<../Revision Library/Data Structures and Algorithm/02 Algorithms/07 Greedy/07.00 - Greedy Algorithms.md>). Made the change from maximum count to maximum value concrete. Traced earliest finish selecting two activities worth `2` versus one activity worth `10`.
- [x] [07.01 - Interval Scheduling](<../Revision Library/Data Structures and Algorithm/02 Algorithms/07 Greedy/07.01 - Interval Scheduling.md>). Added an exchange exercise and the handoff to Shortest Paths. Ran the empty, minimum-endpoint and touching-interval examples, and reproduced the three-interval selection.

### 02 Algorithms / 08 Shortest Paths

- [x] [08.00 - Shortest Paths](<../Revision Library/Data Structures and Algorithm/02 Algorithms/08 Shortest Paths/08.00 - Shortest Paths.md>). Added a comparison table for common nonnegative costs, unequal nonnegative weights and signed weights. Clarified the unreachable sentinel versus a finite tentative distance.
- [x] [08.01 - Dijkstra in Java](<../Revision Library/Data Structures and Algorithm/02 Algorithms/08 Shortest Paths/08.01 - Dijkstra in Java.md>). Clarified that in-loop validation reaches only scanned rows. Added and traced a stale queue entry for a route improving from `9` to `5`. Ran the small graph and checked the unreachable sentinel.
- [x] [08.02 - Bellman-Ford in Java](<../Revision Library/Data Structures and Algorithm/02 Algorithms/08 Shortest Paths/08.02 - Bellman-Ford in Java.md>). Separated working storage from returned arrays and added an option to continue directly into Dynamic Programming. Ran signed finite paths and reachable and unreachable negative cycles.

### 02 Algorithms / 09 Minimum Spanning Trees

- [x] [09.00 - Minimum Spanning Trees](<../Revision Library/Data Structures and Algorithm/02 Algorithms/09 Minimum Spanning Trees/09.00 - Minimum Spanning Trees.md>). Optional lesson. Added a disconnected office network exercise. Verified that six vertices in three components require three chosen edges and a total cost of `5` in the example.
- [x] [09.01 - Kruskal in Java](<../Revision Library/Data Structures and Algorithm/02 Algorithms/09 Minimum Spanning Trees/09.01 - Kruskal in Java.md>). Optional lesson. Added a signed parallel-edge exercise and the link into Dynamic Programming. Ran the multigraph, isolated vertex and wide-weight accumulation examples.

### 02 Algorithms / 10 Dynamic Programming

- [x] [10.00 - Dynamic Programming](<../Revision Library/Data Structures and Algorithm/02 Algorithms/10 Dynamic Programming/10.00 - Dynamic Programming.md>). Added a five-part planning exercise with different base values. Traced the state sequence `2, 3, 5, 8`.
- [x] [10.01 - One-Dimensional Dynamic Programming](<../Revision Library/Data Structures and Algorithm/02 Algorithms/10 Dynamic Programming/10.01 - One-Dimensional Dynamic Programming.md>). Added a signed-reward exercise and a direct link to the next required lesson. Ran both the table and rolling versions and confirmed agreement on signed, empty, and all-negative inputs.
- [x] [10.02 - Deriving Nonadjacent DP](<../Revision Library/Data Structures and Algorithm/02 Algorithms/10 Dynamic Programming/10.02 - Deriving Nonadjacent DP.md>). Optional lesson. Added a fresh comparison of the empty-allowed and non-empty contracts. Traced the required prefix outputs `-4, -4, -2` versus zero for the empty-allowed answer.
- [x] [10.03 - Two-Dimensional Dynamic Programming](<../Revision Library/Data Structures and Algorithm/02 Algorithms/10 Dynamic Programming/10.03 - Two-Dimensional Dynamic Programming.md>). Clarified why a mismatch drops one of the final positions. Added a two-cell trace and ran both prefix queries, the empty input, and the UTF-16 example.
- [x] [10.04 - From Recursion to Tabulation](<../Revision Library/Data Structures and Algorithm/02 Algorithms/10 Dynamic Programming/10.04 - From Recursion to Tabulation.md>). Added a zero-capacity exercise and the direct route to Fast and Slow Pointers. Ran both evaluation styles and confirmed a positive zero-weight item is taken once.
- [x] [10.05 - Zero-One Knapsack](<../Revision Library/Data Structures and Algorithm/02 Algorithms/10 Dynamic Programming/10.05 - Zero-One Knapsack.md>). Clarified the purpose of the reusable-items link. Ran the signed zero-weight case and compared one-row, memoized and two-dimensional results for a positive-weight item that fits twice but may only be taken once.

### 02 Algorithms / 11 Linked List Patterns

- [x] [11.00 - Fast and Slow Pointers](<../Revision Library/Data Structures and Algorithm/02 Algorithms/11 Linked List Patterns/11.00 - Fast and Slow Pointers.md>). Clarified the double-step guard and added a new meeting-and-entry trace. Ran the acyclic and self-loop demos and verified the linked entry implementation returns node B by identity.

### 02 Algorithms / 12 Monotonic Structures

- [x] [12.00 - Monotonic Stacks](<../Revision Library/Data Structures and Algorithm/02 Algorithms/12 Monotonic Structures/12.00 - Monotonic Stacks.md>). Added a strict-tie trace. Ran the stack operation example and reproduced `[3, 2, 3, -1]` with the linked practice implementation.
- [x] [12.01 - Monotonic Deques](<../Revision Library/Data Structures and Algorithm/02 Algorithms/12 Monotonic Structures/12.01 - Monotonic Deques.md>). Removed a repeated tie explanation and added a trace that expires at the front and prunes at the back. Ran the linked implementation and confirmed window maxima `[6, 4]`.

### 02 Algorithms / 13 Bit Manipulation

- [x] [13.00 - Bit Manipulation Foundations](<../Revision Library/Data Structures and Algorithm/02 Algorithms/13 Bit Manipulation/13.00 - Bit Manipulation Foundations.md>). Added direct links into the numbered and guided practice routes. Ran the Java mask and shift demos, including sign-bit testing and the different `int` and `long` shift widths.

### 03 Problem Solving

- [x] [00.00 - Problem Solving](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/00.00 - Problem Solving.md>). Made the four starting actions explicit. Compared the numbered sequence against all other numbered practice files and verified that the cold directory resolves all 167 titles.
- [x] [00.01 - Topic Practice Map](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/00.01 - Topic Practice Map.md>). Simplified the route explanation and the debrief steps. Counted all 36 guided entries and checked that the title-only directory is linked for an independent attempt.
- [x] [00.02 - Problem Solving References](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/00.02 - Problem Solving References.md>). Checked the public practice and Java documentation destinations. Clarified the LRU miss result and zero-capacity difference between the local and public contracts.
- [x] [01.00 - Array Scanning and Rank Selection Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/01.00 - Array Scanning and Rank Selection Interview Path.md>). Added a compact comparison of second occurrence, distinct rank and ordered top-k on the same input. Verified those methods agree with their respective contracts.
- [x] [01.01 - Largest and Smallest Array Values](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/01.01 - Largest and Smallest Array Values.md>). Added a four-entry comparison count. Ran sorted, two-pass, one-pass and pairwise examples and checked separate indices when the extrema tie.
- [x] [01.02 - Second-Largest Distinct Array Value](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/01.02 - Second-Largest Distinct Array Value.md>). Added a trace of the old maximum becoming runner-up. Ran the minimum-int result, repeated maxima, and the tournament example where occurrence rank and distinct rank differ.
- [x] [01.03 - Kth-Largest or Kth-Smallest Array Value](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/01.03 - Kth-Largest or Kth-Smallest Array Value.md>). Added a second-smallest heap exercise and kept the equal-band recall. Ran sort, heap and Quickselect and checked that they returned the same value without changing input.
- [x] [01.04 - Return the Largest K Array Values](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/01.04 - Return the Largest K Array Values.md>). Added a concrete reverse-placement exercise and verified repeated occurrences, descending output and the `k = 0` case.
- [x] [02.00 - Frequency Counting and Majority Voting Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/02.00 - Frequency Counting and Majority Voting Interview Path.md>). Simplified the entry explanation around the threshold and existence guarantee. Ran examples that distinguish strict majority, inclusive half and a lower cutoff.
- [x] [02.01 - Find the Guaranteed Majority](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/02.01 - Find the Guaranteed Majority.md>). Documented null and empty rejection explicitly. Ran map, sort and vote on a valid majority and confirmed voting rejects empty input.
- [x] [02.02 - Find a Majority When One May Be Absent](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/02.02 - Find a Majority When One May Be Absent.md>). Specified the two different empty return types. Ran exact-half, absent, mode and threshold boundary cases.
- [x] [02.03 - Find Values Occurring More Than One Third](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/02.03 - Find Values Occurring More Than One Third.md>). Added a threshold-equality exercise. Ran the voting, sorted-run and frequency methods, and checked that a divisor larger than the input length admits every distinct value.
- [x] [03.00 - Hashing and Missing Values Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/03.00 - Hashing and Missing Values Interview Path.md>). Clarified which slots the optional sign-marking variant leaves negative. Compared the missing-value, unique-duplicate, and positional duplicate contracts with the Java examples.
- [x] [03.01 - Find the Missing Number](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/03.01 - Find the Missing Number.md>). Specified null rejection and added endpoint exercises. Ran XOR, rescanning, presence marks, sum and sorting, including a missing endpoint and the empty domain case.
- [x] [03.02 - Find All Missing Values](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/03.02 - Find All Missing Values.md>). Added a preserving-versus-mutating example. Ran the four methods and verified that sign marking rejects an invalid array before making any changes.
- [x] [03.03 - Find the Duplicate Number Without Changing the Array](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/03.03 - Find the Duplicate Number Without Changing the Array.md>). Added a self-loop trace for a duplicate that occurs more than twice. Ran Floyd, sorted copy, count search and set, and verified the two positional contracts return different values on `[1, 2, 2, 1]`.
- [x] [03.04 - Find the Missing and Repeated Numbers](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/03.04 - Find the Missing and Repeated Numbers.md>). Clarified the expected-value cursor in the sorting baseline. Added an output-role exercise and confirmed the XOR, counting, and sorting methods all return `[3, 2]`.
- [x] [03.05 - Longest Consecutive Sequence](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/03.05 - Longest Consecutive Sequence.md>). Added an integer endpoint exercise. Ran both the set and sort versions to confirm the two endpoints stay in separate runs.
- [x] [04.00 - In-Place Array Changes Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/04.00 - In-Place Array Changes Interview Path.md>). Clarified that the unordered removal example replaces the current value from the end. Compared returned prefixes with full-array outputs across the five exercises.
- [x] [04.01 - Remove Duplicates from a Sorted Array](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/04.01 - Remove Duplicates from a Sorted Array.md>). Added an all-equal case and clarified empty-input and buffer costs. Ran both compaction limits and checked just the prefix specified by the returned length.
- [x] [04.02 - Remove a Specified Value In Place](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/04.02 - Remove a Specified Value In Place.md>). Documented null rejection and added a stable-versus-unordered example. Verified both methods return length two with different prefix orders.
- [x] [04.03 - Move Zeroes to the End](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/04.03 - Move Zeroes to the End.md>). Documented null rejection and added a trace with a negative retained value. Ran buffered and in-place examples and confirmed both define the full suffix.
- [x] [04.04 - Rotate an Array to the Right](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/04.04 - Rotate an Array to the Right.md>). Specified the exception type and added whole-cycle, oversized-shift, and empty-input checks. Ran both implementations and confirmed their outputs agree.
- [x] [04.05 - Sort Zeroes Ones and Twos](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/04.05 - Sort Zeroes Ones and Twos.md>). Clarified empty input, null handling, and the domain precondition. Ran both algorithms on an input that requires rechecking the value swapped in from the right.
- [x] [05.00 - Pair Sum Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/05.00 - Pair Sum Interview Path.md>). Simplified the starting explanation around exact pairs, sorted positions, closest sums and unique triplets. Checked the five linked prompt contracts against the guide.
- [x] [05.01 - Two Sum](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/05.01 - Two Sum.md>). Added an overflow counterexample to the visible contract. Ran brute-force and map variants and confirmed the invalid wrapped pair is rejected and repeated values can match at distinct positions.
- [x] [05.02 - Two Sum II](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/05.02 - Two Sum II.md>). Added a sorted extreme-integer case. Ran the example and verified the result uses increasing one-based positions.
- [x] [05.03 - Closest Pair Sum](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/05.03 - Closest Pair Sum.md>). Revised recall to compare two minimizing pairs using original indices. Ran both implementations on the non-exact case and checked the caller's array remained unchanged.
- [x] [05.04 - Three Sum](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/05.04 - Three Sum.md>). Added an exercise with duplicate anchors and endpoints. Ran brute-force and sorted scans and verified that both return the one valid triplet only once.
- [x] [05.05 - Three Sum Closest](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/05.05 - Three Sum Closest.md>). Clarified the early-stop counterexample. Ran both approaches and confirmed sum `3` beats an equally close sum `5`.
- [x] [06.00 - Anagram Recognition and Grouping Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/06.00 - Anagram Recognition and Grouping Interview Path.md>). Simplified the opening distinction between testing one pair and grouping a collection. Checked how exact code-point counts, NFC and the lowercase-only variant change the comparison.
- [x] [06.01 - Valid Anagram](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/06.01 - Valid Anagram.md>). Added a well-formed surrogate-pair counterexample and clarified the NFC recall. Verified equal UTF-16 code-unit multisets can produce different code-point counts, and that NFC changes the composed-accent comparison.
- [x] [06.02 - Group Anagrams](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/06.02 - Group Anagrams.md>). Added a recall example that combines repeated empty entries and case-sensitive groups. Ran signature and representative methods and verified every entry is retained.
- [x] [07.00 - Contiguous Range Sum Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/07.00 - Contiguous Range Sum Interview Path.md>). Clarified how supplied query boundaries, counting, and longest-length outputs need different state. Checked the linked range contracts and the shared prefix examples.
- [x] [07.01 - Answer Repeated Immutable Range-Sum Queries](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/07.01 - Answer Repeated Immutable Range-Sum Queries.md>). Added an exercise whose original total exceeds `int`. Ran both snapshots and confirmed `4294967294` persists after the caller edits its array and an empty range remains zero.
- [x] [07.02 - Count Contiguous Ranges With a Target Sum](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/07.02 - Count Contiguous Ranges With a Target Sum.md>). Added a boundary-count exercise for three zeros. Ran direct and prefix-frequency methods for the small case and reproduced a count of `2450035000` with a larger zero input.
- [x] [07.03 - Longest Exact-Sum Range with Nonnegative Values](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/07.03 - Longest Exact-Sum Range with Nonnegative Values.md>). Corrected interval formatting in the equality checkpoint. Ran both implementations and confirmed that a zero on either edge can extend the length-three match.
- [x] [07.04 - Longest Exact-Sum Range with Signed Values](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/07.04 - Longest Exact-Sum Range with Signed Values.md>). Clarified why matching uses an earlier boundary and why retaining the earliest one matters. Ran the negative-value case and the negative-target follow-up.
- [x] [07.05 - Product of Array Except Self](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/07.05 - Product of Array Except Self.md>). Clarified that checked overflow applies to products the implementation actually computes. Ran the unused full-product case and the zero cases that distinguish intermediate overflow behavior.
- [x] [08.00 - Sliding Windows Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/08.00 - Sliding Windows Interview Path.md>). Simplified the starting explanation to distinguish boundary movement, validity state, and output shape. Checked the six linked contracts against their practice examples.
- [x] [08.01 - Maximum Sum of a Fixed-Length Window](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/08.01 - Maximum Sum of a Fixed-Length Window.md>). Added a wide subtraction exercise. Ran rolling, rescanning, and prefix versions for an answer of `4294967294`, and checked the all-negative case.
- [x] [08.02 - Longest Substring Without Repeated Units](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/08.02 - Longest Substring Without Repeated Units.md>). Made the `abba` recall trace explicit. Ran last-position checks for `abba` and compared the UTF-16 and code-point lengths for repeated emoji.
- [x] [08.03 - Longest Substring with at Most K Distinct Units](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/08.03 - Longest Substring with at Most K Distinct Units.md>). Added a case that separates at most two distinct units from exactly two. Ran both on repeated text and checked the frequency repair on `aabcc`.
- [x] [08.04 - Find Anagram Windows](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/08.04 - Find Anagram Windows.md>). Added an overlapping-match exercise. Ran the incremental and recount versions and verified all three starts plus the false result when the pattern is longer.
- [x] [08.05 - Longest Repeating Character Replacement](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/08.05 - Longest Repeating Character Replacement.md>). Explained why the cost of a fixed start cannot decrease on extension. Ran the exact-count window and start-enumeration examples and confirmed they agree.
- [x] [08.06 - Minimum Covering Substring](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/08.06 - Minimum Covering Substring.md>). Clarified why a dropped start cannot produce a shorter cover at a later end and how updates preserve the earliest tie. Ran tied, repeated-requirement, and absent cases.
- [x] [09.00 - Binary Search Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/09.00 - Binary Search Interview Path.md>). Added a side-by-side exact-match and boundary explanation using one array, and distinguished index search from first-feasible-rate search.
- [x] [09.01 - Find an Exact Match in a Sorted Array](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/09.01 - Find an Exact Match in a Sorted Array.md>). Linked the any-hit rule to a separate first-match boundary check. Ran a duplicate hit and an absent target.
- [x] [09.02 - Lower Bound Position](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/09.02 - Lower Bound Position.md>). Added an out-of-range ceiling exercise. Verified lower bound `3`, floor index `2` and absent ceiling `-1` for a target above the array.
- [x] [09.03 - Upper Bound Position](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/09.03 - Upper Bound Position.md>). Added a boundary exercise with `Integer.MAX_VALUE`. Ran ordinary and maximum targets to verify results `2` and `3` without incrementing the target.
- [x] [09.04 - Find the First and Last Occurrence](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/09.04 - Find the First and Last Occurrence.md>). Added an all-equal run that reaches the array end. Ran the inclusive endpoints and count, and checked the absent sentinel.
- [x] [09.06 - Search a Rotated Sorted Array](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/09.06 - Search a Rotated Sorted Array.md>). Added equal-endpoint recall. Ran the ambiguous duplicate case and an empty input and confirmed the returned index or absence.
- [x] [09.07 - Find the Minimum in a Rotated Sorted Array](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/09.07 - Find the Minimum in a Rotated Sorted Array.md>). Added a midpoint example where `high = mid - 1` would discard the result. Ran both the distinct and duplicate-aware cases.
- [x] [09.08 - Minimum Processing Rate](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/09.08 - Minimum Processing Rate.md>). Added a one-hour-per-job versus rate-one exercise. Ran the viable, impossible, independently rounded, and maximum-size inputs.
- [x] [10.00 - Linked-List Pointers and Mutation Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/10.00 - Linked-List Pointers and Mutation Interview Path.md>). Clarified the three output choices: return an original node, reorder original nodes, or allocate fresh nodes. Checked the chapter navigation and linked examples for each.
- [x] [10.01 - Find the Middle Node of a Linked List](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/10.01 - Find the Middle Node of a Linked List.md>). Added a two-node exercise that separates first and second middle. Ran both counting and one-pass methods and checked returned node identities.
- [x] [10.02 - Remove the Nth Node From the End](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/10.02 - Remove the Nth Node From the End.md>). Added a head-removal and invalid-rank trace. Ran gap and counted variants and verified that a rejected rank leaves original links intact.
- [x] [10.03 - Merge Two Sorted Linked Lists](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/10.03 - Merge Two Sorted Linked Lists.md>). Simplified the copy-versus-reuse explanation. Ran the equal-head case and confirmed first-list tie priority, original-node reuse, and fresh output from the copy variant.
- [x] [10.04 - Linked List Reversal Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/10.04 - Linked List Reversal Interview Path.md>). Added a half-open range reconnection exercise. Traced the two changed boundary links around the reversed range.
- [x] [10.05 - Reverse a Linked List](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/10.05 - Reverse a Linked List.md>). Added equal-value nodes to the identity exercise. Ran both approaches and checked that they return the original tail and terminate the original head.
- [x] [10.06 - Reverse a Linked List Range](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/10.06 - Reverse a Linked List Range.md>). Added a recall exercise for reconnecting both sides. Ran both methods, checked outside node identity, and verified an empty range at the tail is a no-op.
- [x] [10.07 - Linked List Cycle Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/10.07 - Linked List Cycle Interview Path.md>). Clarified the progression from detection to length or entry. Verified the three result types using the linked practice examples.
- [x] [10.08 - Find a Linked List Cycle](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/10.08 - Find a Linked List Cycle.md>). Added a case where the first meeting differs from the entry. Ran cycle detection, both length methods, and equal-valued nodes without a cycle.
- [x] [10.09 - Find the Entry of a Linked List Cycle](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/10.09 - Find the Entry of a Linked List Cycle.md>). Added the special case where reset immediately meets at the head. Ran the identity-set and constant-space entry methods and checked a cycle after a nonempty prefix.
- [x] [10.10 - Check Whether a Linked List Is a Palindrome](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/10.10 - Check Whether a Linked List Is a Palindrome.md>). Added an explicit bridge restoration exercise. Ran the mismatch case and verified every original edge by identity after return.
- [x] [10.11 - Find the Intersection of Two Linked Lists](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/10.11 - Find the Intersection of Two Linked Lists.md>). Corrected the termination explanation for equal-length disjoint lists. Ran identity-set, length-aligned and switching methods on a shared suffix and checked that equal-valued disjoint nodes return null.
- [x] [10.12 - Copy List With a Random Pointer](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/10.12 - Copy List With a Random Pointer.md>). Added a fresh-target and restoration exercise. Ran identity-map, rescanning and interleaving copies with forward, backward and self pointers, and verified the original next and random links afterward.
- [x] [11.00 - Stacks Deques and Water Problems Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/11.00 - Stacks Deques and Water Problems Interview Path.md>). Clarified when to look for unresolved candidates, window expiry, and either endpoint area or trapped volume.
- [x] [11.01 - Validate Nested Delimiters](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/11.01 - Validate Nested Delimiters.md>). Clarified the strict alphabet check and the cost of repeated reduction. Ran crossed delimiters, surrounding text and an invalid unit following an unmatched closer.
- [x] [11.02 - Daily Temperatures](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/11.02 - Daily Temperatures.md>). Added a tie exercise. Ran both warming rules on `[70, 70, 71]` and got `[2, 1, 0]` and `[1, 1, 0]`.
- [x] [11.03 - Next Strictly Greater Position](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/11.03 - Next Strictly Greater Position.md>). Added a two-pop trace. The stack and scan both returned `[2, 2, -1]` for `[4, 2, 5]`.
- [x] [11.04 - Maximum of Each Fixed-Width Window](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/11.04 - Maximum of Each Fixed-Width Window.md>). Added a tie exercise. Ran `[2, 2, 1]` at width two and confirmed maxima `[2, 2]`, earliest indices `[0, 1]` and latest indices `[1, 1]`.
- [x] [11.05 - Container With Most Water](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/11.05 - Container With Most Water.md>). Added a positive-area tie. Both pair methods returned `[0, 2]` for `[1, 2, 2]`. Checked the zero-area tie and an area above int range.
- [x] [11.06 - Trapping Rain Water](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/11.06 - Trapping Rain Water.md>). Added a comparison with container area. All four implementations returned three units for `[3, 0, 3]`, zero for `[3, 3, 3]` and nine for `[4, 2, 0, 3, 2, 5]`.
- [x] [12.00 - Binary Tree and BST Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/12.00 - Binary Tree and BST Interview Path.md>). Clarified the reading order, return values, node identity and units for depth and diameter.
- [x] [12.01 - Maximum Depth of a Binary Tree](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/12.01 - Maximum Depth of a Binary Tree.md>). Added a units and stack exercise. Ran the recursive and iterative versions and confirmed three nodes or two edges.
- [x] [12.02 - Binary Tree Level Order and Right-Side View](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/12.02 - Binary Tree Level Order and Right-Side View.md>). Added a mixed-level queue trace. Both traversals gave `[[1], [2, 3], [5]]` and right-side view `[1, 3, 5]`.
- [x] [12.03 - Invert a Binary Tree](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/12.03 - Invert a Binary Tree.md>). Allowed either traversal in the task statement. Ran recursive and iterative inversion and confirmed they preserve root and child identity.
- [x] [12.04 - Check Whether Two Binary Trees Are Identical](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/12.04 - Check Whether Two Binary Trees Are Identical.md>). Added an exercise with matching values and different child positions. Confirmed both serialized outputs, including their trailing commas, and all three equality results.
- [x] [12.05 - Validate a Strict Binary Search Tree](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/12.05 - Validate a Strict Binary Search Tree.md>). Added an inherited-bound exercise. All strict versions rejected the nested duplicate, both duplicates-right versions accepted it, and strict bounds accepted minimum and maximum int keys.
- [x] [12.06 - Binary Tree Diameter](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/12.06 - Binary Tree Diameter.md>). Added an exercise where the longest path stays in a child subtree. All three implementations returned six edges and the node-count variant returned seven.
- [x] [12.07 - Tree Rank Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/12.07 - Tree Rank Interview Path.md>). Clarified how the ordering guarantee changes what the learner can skip and linked both rank prompts.
- [x] [12.08 - Kth Smallest in a Binary Search Tree](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/12.08 - Kth Smallest in a Binary Search Tree.md>). Added an early-stop trace. Both methods returned 1 for rank 1, inorder returned 3 for the last rank, and an out-of-range rank was rejected.
- [x] [12.09 - Kth Smallest in a Binary Tree](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/12.09 - Kth Smallest in a Binary Tree.md>). Clarified the heap head before it fills and added an occurrence-versus-distinct exercise. Ran sort, heap, and both distinct variants, including invalid distinct rank.
- [x] [12.10 - Lowest Common Ancestor Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/12.10 - Lowest Common Ancestor Interview Path.md>). Clarified identity and when general search can require a full traversal. Compared detached and same-reference targets in the linked exercises.
- [x] [12.11 - Lowest Common Ancestor in a Binary Tree](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/12.11 - Lowest Common Ancestor in a Binary Tree.md>). Separated recall questions from answers. The three Java approaches agreed on duplicate values, an ancestor target, an identical target and a detached reference.
- [x] [12.12 - Lowest Common Ancestor in a Binary Search Tree](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/12.12 - Lowest Common Ancestor in a Binary Search Tree.md>). Made invalid null targets explicit and separated recall. Both approaches admitted integer extremes and rejected a detached equal-key node and a null target.
- [x] [12.13 - Construct a Binary Tree from Traversals](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/12.13 - Construct a Binary Tree from Traversals.md>). Clarified the quadratic duplicate check and added a right-chain exercise. All three constructors agreed on shape, preserved both inputs, and rejected equal-set inconsistent and duplicate traversals.
- [x] [12.14 - Serialize and Deserialize a Binary Tree](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/12.14 - Serialize and Deserialize a Binary Tree.md>). Distinguished the canonical format from the internal equality helper. Both codecs preserved duplicate values and shape and rejected missing tokens, trailing commas, extra tokens, leading zeroes and overflow.
- [x] [13.00 - Tries and Dictionary Queries Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/13.00 - Tries and Dictionary Queries Interview Path.md>). Clarified the order of the exact lookup, prefix lookup and deletion exercises.
- [x] [13.01 - Store and Look Up Words](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/13.01 - Store and Look Up Words.md>). Separated the recall answers. The hash set and trie agreed when an existing prefix became a word, on duplicate insertion, on the empty word and on case-sensitive lookup.
- [x] [13.02 - Check Whether Any Stored Word Starts With a Prefix](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/13.02 - Check Whether Any Stored Word Starts With a Prefix.md>). Added an empty-word deletion exercise. Three prefix lookups agreed, and both mutable versions preserved longer matches, counted duplicates once and removed the last witness.
- [x] [14.00 - Heaps Selection and Streams Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/14.00 - Heaps Selection and Streams Interview Path.md>). Distinguished the cost before and after a stream rank exists, and linked the heap roles to the exercises.
- [x] [14.01 - Top K Frequent Values](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/14.01 - Top K Frequent Values.md>). Added the cutoff tie exercise. Sort and heap matched on equal frequencies and integer extremes. Checked zero and oversized ranks.
- [x] [14.02 - Merge K Sorted Sequences](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/14.02 - Merge K Sorted Sequences.md>). Reused validation and removed redundant cursor-index tie comparison. Scan, sort and heap agreed on ragged rows, duplicates and integer extremes, preserved the inputs, and rejected null and unsorted rows.
- [x] [14.03 - Maintain the Kth-Largest Value in a Stream](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/14.03 - Maintain the Kth-Largest Value in a Stream.md>). Added an occurrence-versus-distinct recall case. Both baselines matched their heap variants, including a repeated earlier value and a rank-changing duplicate.
- [x] [14.04 - Maintain the Median of a Stream](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/14.04 - Maintain the Median of a Stream.md>). Added the extreme-value median exercise. Both implementations agreed on empty queries, the mean and lower median at integer extremes, and repeated maximum integers.
- [x] [14.05 - Merge K Sorted Linked Lists](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/14.05 - Merge K Sorted Linked Lists.md>). Added a recall question about reusing rewired inputs. Manually compared three merges on fresh lists, confirming original node identity, unchanged head-array entries and the promised tie ordering of the pairwise versions.
- [x] [15.00 - Graph and Grid Traversal Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/15.00 - Graph and Grid Traversal Interview Path.md>). Clarified the study sequence from route queries to components and grid state.
- [x] [15.01 - Graph Connections Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/15.01 - Graph Connections Interview Path.md>). Added one comparison where the direct edge wins on hops and a two-edge route wins on cost. Walked the linked reachability, BFS and weighted examples.
- [x] [15.02 - Can One Vertex Reach Another](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/15.02 - Can One Vertex Reach Another.md>). Added a directed reachability exercise. DFS and BFS agreed on the reachable vertex, and the walkthrough confirmed reverse, isolated and zero-edge cases.
- [x] [15.03 - Fewest Edges to a Vertex](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/15.03 - Fewest Edges to a Vertex.md>). Clarified discovery and early return. BFS and the simple-path baseline returned two edges on the repeated-entry example. Also checked zero edges and unreachable.
- [x] [15.04 - Minimum-Cost Route](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/15.04 - Minimum-Cost Route.md>). Replaced the abstract stale-state recall with an explicit queued-cost example. Both Dijkstra versions agreed on improvements, unreachable and zero-cost routes, and a sum above int range.
- [x] [15.05 - Connected Components Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/15.05 - Connected Components Interview Path.md>). Simplified the sweep comparison. Verified the explicit example includes isolated IDs while grid adjacency excludes diagonal contact.
- [x] [15.06 - Count Connected Components](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/15.06 - Count Connected Components.md>). Added a repeated-edge and self-loop exercise. Both approaches returned two components, and the walkthrough included all-isolated and empty graphs.
- [x] [15.07 - Count Land Regions](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/15.07 - Count Land Regions.md>). Added a row-boundary diagnostic. Both variants counted two regions without changing the grid. Also checked zero-width and invalid-cell inputs.
- [x] [15.08 - Detect an Undirected Graph Cycle](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/15.08 - Detect an Undirected Graph Cycle.md>). Separated the question and answer labels. Both label and DSU versions agreed for a forest, parallel edges and a self-loop.
- [x] [15.09 - Maximum Area of a Land Region](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/15.09 - Maximum Area of a Land Region.md>). Added a count-versus-area exercise. Both area variants returned three, while the separate region-count method returned two.
- [x] [15.10 - Flood Fill a Grid Region](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/15.10 - Flood Fill a Grid Region.md>). Fixed mutation of disconnected rows that share backing arrays. Both implementations returned the same outer array, isolated shared rows before writing, handled equal colors and rejected a malformed row.
- [x] [15.11 - Rotting Oranges With Multiple Starting Sources](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/15.11 - Rotting Oranges With Multiple Starting Sources.md>). Added a one-source versus simultaneous-source exercise. BFS and simulation agreed on two minutes, one minute, unreachable and zero-fresh cases without altering the input.
- [x] [15.12 - Fewest Moves Across a Grid](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/15.12 - Fewest Moves Across a Grid.md>). Added validation-order recall. Both implementations returned four for the detour, zero for equal open endpoints, minus one for equal blocked endpoints and an exception for malformed cells.
- [x] [15.13 - Fewest Moves with One Blocked Cell Allowed](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/15.13 - Fewest Moves with One Blocked Cell Allowed.md>). Simplified the two-goal-state minimum and tied the recall answer to the six-move example. Both methods agreed on required, optional and insufficient pass cases and preserved all inputs.
- [x] [15.14 - Tree and Grid Traversal Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/15.14 - Tree and Grid Traversal Interview Path.md>). Shortened cold-attempt guidance. Compared the tree height summary with the grid's distance layers and verified chapter navigation.
- [x] [15.15 - Clone Graph](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/15.15 - Clone Graph.md>). Added a repeated-reference recall prompt. Both cloning methods kept separate same-valued nodes, preserved the self-loop and repeated neighbor references, and retained the original links.
- [x] [16.00 - Graph Ordering Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/16.00 - Graph Ordering Interview Path.md>). Aligned the recommended order with cycle detection, schedule construction and uniqueness, and shortened cold-attempt guidance.
- [x] [16.01 - Detect a Directed Graph Cycle](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/16.01 - Detect a Directed Graph Cycle.md>). Separated recall answers and added a cycle witness inside a longer active path. DFS and indegree methods agreed on repeated arcs, a cycle and a self-loop, and the witnesses closed correctly.
- [x] [16.02 - Schedule Tasks with Prerequisites](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/16.02 - Schedule Tasks with Prerequisites.md>). Added a duplicate prerequisite queue trace. All three methods agreed on duplicated pairs, a present empty order, impossible schedules and malformed input. The FIFO and smallest-ready policies returned distinct valid schedules.
- [x] [16.03 - Check Whether a Task Order Exists and Is Unique](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/16.03 - Check Whether a Task Order Exists and Is Unique.md>). Added a disconnected-cycle exercise. Queue and permutation approaches agreed on unique, multiple, impossible and empty orders.
- [x] [17.00 - Interval Operations and Scheduling Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/17.00 - Interval Operations and Scheduling Interview Path.md>). Simplified the entry point around coverage, selection and resource demand, and separated the endpoint and removal recall answers.
- [x] [17.01 - Merge Closed Intervals](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/17.01 - Merge Closed Intervals.md>). Added a closed-union and half-open scheduling comparison. Both union methods preserved fresh rows, integer extremes, a genuine gap and input identity, and rejected a reversed interval.
- [x] [17.02 - Insert a Closed Interval](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/17.02 - Insert a Closed Interval.md>). Added an input that touches the inserted interval from both sides. Sort and scan agreed on [[0,6],[7,8]], allocating fresh rows and preserving both inputs.
- [x] [17.03 - Intersect Two Lists of Closed Intervals](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/17.03 - Intersect Two Lists of Closed Intervals.md>). Clarified why tied ends advance both pointers. Both versions found the point intersection and retained the later overlap without sharing rows. Invalid rows were rejected even with an empty opposite list.
- [x] [17.04 - Interval Optimization Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/17.04 - Interval Optimization Interview Path.md>). Clarified the change from maximizing count to maximizing sum and used the same jobs to compare the two objectives.
- [x] [17.05 - Select the Most Compatible Intervals](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/17.05 - Select the Most Compatible Intervals.md>). Added a counterexample to choosing earliest start. The greedy and exhaustive methods kept two short jobs, and the earliest-finish method accepted touching integer-extreme jobs.
- [x] [17.06 - Select the Most Valuable Compatible Intervals](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/17.06 - Select the Most Valuable Compatible Intervals.md>). Added a nonempty all-negative recall question. Exhaustive and optimized methods agreed on the heavier long job, returned zero when empty is allowed and minus one when a job is required. Checked a total above int range.
- [x] [17.07 - Minimum Resources for Scheduled Jobs](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/17.07 - Minimum Resources for Scheduled Jobs.md>). Shared validation across counting, sweep and heap, and used primitive arrays for the sweep. The three results agreed on duplicates, tied endpoints, extreme times, empty input and late invalid rows.
- [x] [17.08 - Delimiter and Interval Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/17.08 - Delimiter and Interval Interview Path.md>). Simplified the cold-attempt and traversal comparison. Reviewed the invariant for nesting, the gap for closed union and peak overlap for job capacity.
- [x] [17.09 - Minimum Interval Removals to Eliminate Overlap](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/17.09 - Minimum Interval Removals to Eliminate Overlap.md>). Explained why different removal prices change the objective to maximum retained weight. DP and greedy results agreed on long-versus-short jobs, touching intervals and duplicate rows.
- [x] [18.00 - Subset Choices Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/18.00 - Subset Choices Interview Path.md>). Clarified why enumerating every subset remains limited by output size and why positive candidates make remainder-based pruning valid.
- [x] [18.01 - Enumerate Subsets of Distinct Values](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/18.01 - Enumerate Subsets of Distinct Values.md>). Explained the total output copy cost. Both methods agreed on eight distinct subsets for three values and one empty result for empty input.
- [x] [18.02 - Enumerate Unique Subsets with Repeated Values](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/18.02 - Enumerate Unique Subsets with Repeated Values.md>). Added a multiplicity-product exercise. Group expansion and mask deduplication returned the same twelve unique subsets for two groups with multiplicities two and three.
- [x] [18.03 - Fixed-Size Choices Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/18.03 - Fixed-Size Choices Interview Path.md>). Simplified the difference between an unordered choice and an ordered arrangement. Walked the linked examples and confirmed three choices versus six arrangements.
- [x] [18.04 - Choose K Distinct Values](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/18.04 - Choose K Distinct Values.md>). Separated recall and added an index rollover example. Masks and increasing indices agreed on three choices and one empty result, preserved original input order and rejected an invalid k.
- [x] [18.05 - Arrange K Distinct Values](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/18.05 - Arrange K Distinct Values.md>). Separated recall and added a fixed-first-value exercise. Tuple enumeration and swap backtracking agreed on all six arrangements and one empty arrangement with the input preserved.
- [x] [18.06 - Place Nonattacking Queens](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/18.06 - Place Nonattacking Queens.md>). Clarified which diagonal index is shifted. Both approaches returned the same two mirrored boards for n=4, one empty board for n=0, none for n=2 and rejected an unrepresentable size.
- [x] [18.07 - Combination Sum With Reuse or Single Use](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/18.07 - Combination Sum With Reuse or Single Use.md>). Added a reuse exercise. Both approaches agreed for zero, six and seven, kept repeated positions under single use and rejected zero-valued candidates.
- [x] [18.08 - Enumerate Unique Permutations With Repeated Values](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/18.08 - Enumerate Unique Permutations With Repeated Values.md>). Added a lexicographic sequence exercise. Both approaches returned three distinct permutations of [1,1,2] and one empty result.
- [x] [18.09 - Find a Word in a Grid](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/18.09 - Find a Word in a Grid.md>). Reused the character buffer for full-path comparison and avoided it for the pruned branch. Both approaches agreed on branching paths, no reuse, validation order and UTF-16 matching, and preserved the board.
- [x] [18.10 - Generate Parentheses](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/18.10 - Generate Parentheses.md>). Added a valid-prefix exercise. Mask and pruned generators agreed on all five results for three pairs, one empty string and rejection of an unrepresentable length.
- [x] [19.00 - Palindrome Variations Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/19.00 - Palindrome Variations Interview Path.md>). Clarified the four result types and separated the revision answers. Used the linked Java examples to compare normalization assumptions, cuts and substring ranges.
- [x] [19.01 - Text Pair and Container Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/19.01 - Text Pair and Container Interview Path.md>). Simplified the entry point for the three two-position contracts and checked the rendered practice navigation and linked text contract.
- [x] [19.02 - Valid Palindrome](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/19.02 - Valid Palindrome.md>). Added an exact case-mapping versus normalization exercise. Both filtered methods agreed on punctuation, a supplementary lowercase pair and decomposed versus precomposed letters.
- [x] [19.03 - Check a Palindrome After at Most One Deletion](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/19.03 - Check a Palindrome After at Most One Deletion.md>). Added recall for exactly one versus optional deletion. Both families matched their baselines for left-skip, failure, empty input and a supplementary-character example.
- [x] [19.04 - Longest and Count of Palindromic Substrings](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/19.04 - Longest and Count of Palindromic Substrings.md>). Clarified counting by boundary pair. Center expansion, table and exhaustive checks agreed on earliest tie, even length, six repeated palindromes and the empty result. The code-point methods preserved a whole supplementary character.
- [x] [19.05 - Partition a String Into Palindromes](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/19.05 - Partition a String Into Palindromes.md>). Added a cut-count exercise. Exhaustive masks and pruned enumeration agreed on four partitions for aaa, two for aab and one empty partition.
- [x] [20.00 - Contiguous Optimization Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/20.00 - Contiguous Optimization Interview Path.md>). Clarified the route through sum, product and circular ranges, and separated the recall answers.
- [x] [20.01 - Maximum Subarray Sum and Its Boundaries](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/20.01 - Maximum Subarray Sum and Its Boundaries.md>). Added the two-way boundary tie exercise. Enumeration and linear scan agreed on earliest start and end, negative-only input, a widened sum and the empty-allowed zero tie.
- [x] [20.02 - Maximum Product Subarray](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/20.02 - Maximum Product Subarray.md>). Distinguished scalar zero handling from boundary tracking. Enumeration and scanning agreed on zero ties, minimum and maximum under negative multiplication, and a product larger than long.
- [x] [20.03 - Maximum Circular Subarray Sum](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/20.03 - Maximum Circular Subarray Sum.md>). Added the nonempty-complement and zero tie exercise. Enumeration and scanning agreed for wrapped, all-negative, all-positive, singleton and zero-tie arrays.
- [x] [21.00 - One-Dimensional DP Foundations Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/21.00 - One-Dimensional DP Foundations Interview Path.md>). Improved navigation through count, minimum cost, nonadjacent choice, decoding and segmentation, and clarified when rolling state is sufficient.
- [x] [21.01 - Climbing Stairs](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/21.01 - Climbing Stairs.md>). Added the three ordered plans for stair three. Enumeration, table and rolling methods agreed at small counts, and table and rolling counts agreed at stair 100.
- [x] [21.02 - Minimum Cost Climbing Stairs](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/21.02 - Minimum Cost Climbing Stairs.md>). Added a signed-fee trace comparing the two starting positions. Enumeration, table and rolling versions agreed on minimum fees including two maximum integers and negative totals.
- [x] [21.03 - Largest Nonadjacent Sum](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/21.03 - Largest Nonadjacent Sum.md>). Added the contrast between linear and circular end positions. The walkthrough verified required versus empty-allowed values, reconstructed positions and sums larger than int.
- [x] [21.04 - Count Valid Decodings of a Digit String](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/21.04 - Count Valid Decodings of a Digit String.md>). Explained why the public empty result uses a different rule from the internal base case. All three implementations agreed on zero-token cases and rejected a non-digit.
- [x] [21.05 - Word Break](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/21.05 - Word Break.md>). Added a duplicate-dictionary counting exercise and clarified empty-input storage cost. Verified Boolean, reconstruction and exact-count variants on successful, failed and empty cases.
- [x] [22.00 - Coin Choices and Knapsack Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/22.00 - Coin Choices and Knapsack Interview Path.md>). Separated recall answers and clarified the denomination-outer versus amount-outer loop order.
- [x] [22.01 - Maximum Cargo Value Under a Weight Limit](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/22.01 - Maximum Cargo Value Under a Weight Limit.md>). Added negative exact-fill and unreachable recall cases. The Java variants agreed on zero weight, finite one-use value, reconstructed items and the exact-fill distinction.
- [x] [22.02 - Maximum Cargo Value with Reusable Items Under a Weight Limit](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/22.02 - Maximum Cargo Value with Reusable Items Under a Weight Limit.md>). Added the one-use versus reusable contrast at capacity six. The walkthrough checked three retained copies, unbounded zero-weight rejection, negative exact fill and an unreachable odd capacity.
- [x] [22.03 - Minimum Coins for an Exact Amount](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/22.03 - Minimum Coins for an Exact Amount.md>). Added count versus optional reconstruction for zero and unreachable targets. The implementations agreed on reusable copies, zero coins, absent reconstruction and duplicate rejection.
- [x] [22.04 - Count Coin Combinations for an Exact Amount](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/22.04 - Count Coin Combinations for an Exact Amount.md>). Added one fixture comparing all three counting contracts. Each baseline agreed with its DP, including zero, impossible single-use fill and invalid duplicate denominations.
- [x] [22.05 - Partition Equal Subset Sum](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/22.05 - Partition Equal Subset Sum.md>). Shared validation between the Boolean and reconstruction examples. The methods agreed on a valid reconstructed partition, an even but unreachable half, odd total, empty input and repeated values.
- [x] [23.00 - Grid Dynamic Programming Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/23.00 - Grid Dynamic Programming Interview Path.md>). Clarified why right/down order gives reusable dependencies and separated the rolling-row recall answers.
- [x] [23.01 - Count Grid Paths With or Without Obstacles](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/23.01 - Count Grid Paths With or Without Obstacles.md>). Shared obstacle shape validation. Search, rolling and table counts agreed on blocked, empty and open inputs. Verified diagonal, modulo, large exact count, path witnesses and malformed rows.
- [x] [23.02 - Minimum Sum Along a Right-Down Grid Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/23.02 - Minimum Sum Along a Right-Down Grid Path.md>). Reused cost-grid validation and added a negative-versus-unreachable example. Search and DP matched, the reconstructed path summed to seven, and the blocked variant distinguished present minus one from absence.
- [x] [24.00 - Sequences and Text DP Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/24.00 - Sequences and Text DP Interview Path.md>). Separated the tails and contiguity revision answers. Compared answers and witnesses in the linked examples.
- [x] [24.01 - Dynamic Programming State Design](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/24.01 - Dynamic Programming State Design.md>). Shortened cold-attempt guidance and followed the progression from one-prefix choice state to two-prefix match and transform states.
- [x] [24.02 - Longest Common Subsequence Length](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/24.02 - Longest Common Subsequence Length.md>). Added a witness exercise. Search, table and rolling values agreed, and both witness methods preserved original order, including a shared surrogate unit.
- [x] [24.03 - Minimum Text Edits](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/24.03 - Minimum Text Edits.md>). Added supplementary-character recall. Three distance methods agreed, and both edit alignments replayed correctly for insertion, replacement, empty strings and UTF-16 deletion.
- [x] [24.04 - Longest Increasing Contiguous Range](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/24.04 - Longest Increasing Contiguous Range.md>). Added a boundary-tie exercise. Scan and rolling methods agreed on strict runs, earliest boundaries and the nondecreasing duplicate variant.
- [x] [24.05 - Longest Increasing Subsequence Length](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/24.05 - Longest Increasing Subsequence Length.md>). Explained why tails are not an input-order witness. Search, quadratic and tails lengths agreed, and the strict and nondecreasing index witnesses matched their contracts.
- [x] [24.06 - Longest Palindromic Subsequence Length](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/24.06 - Longest Palindromic Subsequence Length.md>). Contrasted the best substring and subsequence for bbbab. Verified three length methods and both witnesses for empty, repeated and supplementary-unit cases.
- [x] [25.00 - Stock Transaction States Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/25.00 - Stock Transaction States Interview Path.md>). Completed the cooldown walkthrough with its second sale and separated the questions from answers. Verified profit and action days in the linked exercise.
- [x] [25.01 - Best Stock Profit With One Transaction](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/25.01 - Best Stock Profit With One Transaction.md>). Added forced-versus-optional trade on falling prices. Pair enumeration and scan agreed on profit, earliest ties, absence and the best forced loss.
- [x] [25.02 - Best Stock Profit With Unlimited Transactions](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/25.02 - Best Stock Profit With Unlimited Transactions.md>). Added a plateau example. Search, states and adjacent gains agreed, and both witness approaches realized the same profit with legal action days. Checked a total above int range.
- [x] [25.03 - Best Stock Profit With at Most Two or K Transactions](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/25.03 - Best Stock Profit With at Most Two or K Transactions.md>). Explained the maximum useful cap. Search, table and rolling examples agreed at zero, one, two and unlimited-equivalent caps, and replayed the included plans.
- [x] [25.04 - Best Stock Profit With a Fee or Cooldown](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/25.04 - Best Stock Profit With a Fee or Cooldown.md>). Added a cooldown date exercise. Fee and cooldown value methods matched their baselines and the returned plans replayed to eight and three with valid sale-to-buy gaps.
- [x] [26.00 - Small Data Structure Design Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/26.00 - Small Data Structure Design Interview Path.md>). Aligned the cache explanation with oldest-to-newest ordering and separated the recall answers for amortized queue transfers and cache recency.
- [x] [26.01 - Design a Min Stack](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/26.01 - Design a Min Stack.md>). Added a negative extreme versus empty exercise. All four stack strategies agreed on duplicate minima, and the optional wrapper returned a present minimum before becoming empty.
- [x] [26.02 - Implement a Queue Using Two Stacks](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/26.02 - Implement a Queue Using Two Stacks.md>). Added an interleaved transfer trace. All three implementations preserved FIFO order through lookups, draining and refilling. Confirmed empty exceptions and optional results.
- [x] [26.03 - Design an LRU Cache](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/26.03 - Design an LRU Cache.md>). Clarified the map/list invariants and contrasted peek with get. Three implementations agreed on updates, eviction, removal and a stored negative extreme. Also checked zero capacity.
- [x] [27.00 - Bit Manipulation Patterns Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/27.00 - Bit Manipulation Patterns Interview Path.md>). Separated the sign-bit and bucket recall answers. Walked the linked single- and two-value examples with a sign-bit separator.
- [x] [27.01 - Find the Value Without a Pair](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/27.01 - Find the Value Without a Pair.md>). Added zero-result ambiguity recall. The valid zero singleton and invalid all-pairs input produced the same XOR, and counting distinguished them. Checked odd frequency and a triple-canceling negative extreme.
- [x] [27.02 - Count Set Bits](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/27.02 - Count Set Bits.md>). Added fixed-width versus magnitude recall. Four int counters agreed on signed extremes, two long counters agreed on 64 set bits, and the prefix-count tables matched.
- [x] [27.03 - Find the Two Values Without Pairs](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/27.03 - Find the Two Values Without Pairs.md>). Added sign-bit separation recall. XOR, counting, rescanning and sorting returned the same two values. Checked the odd-frequency follow-up and rejection by counting for invalid input.
- [x] [28.00 - Greedy Reachability Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/28.00 - Greedy Reachability Interview Path.md>). Separated the BFS-layer and exact-length recall answers. Compared the linked exact, blocked and maximum jump contracts.
- [x] [28.01 - Jump Game](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/28.01 - Jump Game.md>). Added a route across a blocked landing position. Marking, greedy and backward methods agreed on standard reachability, and both blocked implementations agreed on feasible and impossible inputs. Verified widened jump reach and checked invalid input.
- [x] [28.02 - Jump Game II](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/28.02 - Jump Game II.md>). Added an exact-versus-maximum recall example. BFS, DP and frontier counts agreed on reachable, unreachable and singleton arrays. Compared standard, exact and blocked route reconstruction.
- [x] [29.00 - Matrix Traversal and Mutation Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/29.00 - Matrix Traversal and Mutation Interview Path.md>). Clarified the chapter order and separated the answers on boundary checks, coordinate transforms and independent zero flags.
- [x] [29.01 - Spiral Matrix](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/29.01 - Spiral Matrix.md>). Added a directional rectangular exercise. Visited and boundary approaches agreed for both directions, repeated values, strips and zero-column matrices.
- [x] [29.02 - Rotate Image](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/29.02 - Rotate Image.md>). Reused the square validator and clarified the row-identity contracts. Clockwise, counterclockwise and half-turn variants agreed, and alias and shape rejection left inputs unchanged.
- [x] [29.03 - Set Matrix Zeroes](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/29.03 - Set Matrix Zeroes.md>). Added a trigger-equals-fill exercise. Verified separate border flags, copy variants with shared input rows, alias rejection before writes and agreement between snapshot and marker methods.
- [x] [30.00 - Disjoint Sets and Spanning Trees Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/30.00 - Disjoint Sets and Spanning Trees Interview Path.md>). Clarified the route from incremental connectivity to selecting a forest and kept route recovery distinct from partition tracking.
- [x] [30.01 - Incremental Connectivity](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/30.01 - Incremental Connectivity.md>). Clarified why representatives and root sizes must be read after each merge. Search, labeling and DSU agreed on sizes, components, duplicate edges and self-loops.
- [x] [30.02 - Minimum Spanning Tree and Forest](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/30.02 - Minimum Spanning Tree and Forest.md>). Distinguished an isolated forest vertex from a valid singleton tree. Brute force, Kruskal and Prim agreed on negative weight, parallel edges, discarded loops and disconnected input.
- [x] [31.00 - Shortest Paths and Negative Cycles Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/31.00 - Shortest Paths and Negative Cycles Interview Path.md>). Clarified the entry points for zero-one and signed routes and when a negative cycle changes a target result.
- [x] [31.01 - Minimum Cost With Zero-One Edges](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/31.01 - Minimum Cost With Zero-One Edges.md>). Expanded the deque trace to compare discovery with final cost. Scan and deque agreed on a later zero-cost improvement, source equal to target and unreachable input.
- [x] [31.02 - Signed Shortest Routes and Negative Cycles](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/31.02 - Signed Shortest Routes and Negative Cycles.md>). Added round convergence to the rolling method and a bounded-walk example. Table and rolling versions agreed on finite, unreachable and unbounded cases, including a singleton cycle and a cycle that could and could not return to the source. Checked DAG rejection and edge limits.
- [x] [32.00 - Mutable Range Queries Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/32.00 - Mutable Range Queries Interview Path.md>). Linked replacement sums, replacement minima and interval additions as separate operations with one consistent range convention.
- [x] [32.01 - Point Updates and Range Sums](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/32.01 - Point Updates and Range Sums.md>). Added a widened-delta boundary example. Scan, prefix, Fenwick and segment structures agreed on an extreme assignment, duplicate set, empty range and snapshot isolation.
- [x] [32.02 - Point Updates and Range Minimum](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/32.02 - Point Updates and Range Minimum.md>). Added a maximum-int-versus-empty query example. Both implementations agreed when replacing one and then both equal minima and rejected an empty query.
- [x] [32.03 - Range Additions and Range Sums](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/32.03 - Range Additions and Range Sums.md>). Added a partial query after a deferred whole-range addition. Scan, lazy and Fenwick versions agreed after overlapping additions and empty updates. Verified point-query, offline batch and extreme values.
- [x] [33.00 - String Searching and Pattern Matching Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/33.00 - String Searching and Pattern Matching Interview Path.md>). Clarified the entry order and the distinction between code-unit boundaries, code-point boundaries and chunk boundaries.
- [x] [33.01 - Exact Pattern Search in UTF-16](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/33.01 - Exact Pattern Search in UTF-16.md>). Added a UTF-16 empty-pattern boundary example. Scan and KMP matched on overlaps, non-overlaps, empty text and a match inside a surrogate pair.
- [x] [33.02 - Search on Unicode Code Points](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/33.02 - Search on Unicode Code Points.md>). Added the corresponding code-point boundary example. Scan and KMP agreed on offsets for supplementary characters and rejected a half-pair match within a valid code point.
- [x] [33.03 - Streamed Pattern Search](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/33.03 - Streamed Pattern Search.md>). Added a rejection-at-cap example. Buffered and KMP implementations agreed on overlap, empty chunks, reset, null rejection and an oversized chunk leaving the pending match unchanged. Verified a surrogate pair split across chunks.
- [x] [34.00 - Graph Structure and Critical Connections Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/34.00 - Graph Structure and Critical Connections Interview Path.md>). Clarified the navigation from mutual reachability to deleting individual edge occurrences or vertices.
- [x] [34.01 - Strongly Connected Components](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/34.01 - Strongly Connected Components.md>). Added a parallel-arc condensation exercise. Closure and Kosaraju agreed by membership despite different labels. Checked two retained parallel arcs, one deduplicated arc, a merge after adding a return arc, and an isolated vertex.
- [x] [34.02 - Bridges in an Undirected Multigraph](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/34.02 - Bridges in an Undirected Multigraph.md>). Clarified original edge IDs versus positions after deletion. Removal and low-link methods agreed on parallel edges, self-loops and bridge positions after deleting an occurrence.
- [x] [34.03 - Articulation Points in an Undirected Multigraph](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/34.03 - Articulation Points in an Undirected Multigraph.md>). Explained why equality in the low-link test can still make a non-root vertex critical. Removal and low-link both identified an articulation vertex with parallel child edges and the root of a star.
- [x] [35.00 - Sorting and Order-Based Problems Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/35.00 - Sorting and Order-Based Problems Interview Path.md>). Organized the entry point by ordered output, inversion count, displacement promise and bounded key range.
- [x] [35.01 - Stable Sorting of Records](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/35.01 - Stable Sorting of Records.md>). Avoided sorting an empty slice after making the required copy. Verified equal-key object identity in both directions, preservation of positions outside the sort range and a fresh empty-range result.
- [x] [35.02 - Count Array Inversions](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/35.02 - Count Array Inversions.md>). Added a large descending input and verified its 2,147,516,416 inversions. Pair and merge methods agreed on strict and non-strict ties and preserved the input.
- [x] [35.03 - Sort a K-Displaced Array](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/35.03 - Sort a K-Displaced Array.md>). Avoided heap allocation when displacement is zero or input has fewer than two elements. Verified a fresh copy, promised heap sorting, maximal k and negative-k rejection.
- [x] [35.04 - Stable Counting Sort of Records](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/35.04 - Stable Counting Sort of Records.md>). Clarified exclusive ends versus first free bucket slots. Insertion and counting methods agreed in both directions and preserved equal-key identities. Checked a single maximum-int bucket and an over-wide range.
- [x] [36.00 - Advanced Tree and Range Queries Interview Path](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/36.00 - Advanced Tree and Range Queries Interview Path.md>). Organized the fixed-root practice by ancestor, subtree sum and path sum outputs.
- [x] [36.01 - Repeated Ancestor and LCA Queries](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/36.01 - Repeated Ancestor and LCA Queries.md>). Clarified why very large k is checked before lifting. Compared climbing and lifting for same-node, ancestor-descendant and cross-branch queries and after clearing the original edge list.
- [x] [36.02 - Mutable Rooted Subtree Sums](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/36.02 - Mutable Rooted Subtree Sums.md>). Added repeated assignment recall. Scan and Fenwick results agreed for every vertex after a negative update. Caller input array and list changes did not affect either snapshot.
- [x] [36.03 - Mutable Tree Path Sums](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/36.03 - Mutable Tree Path Sums.md>). Added reverse-direction and one-vertex path recall. Heavy chains and parent climbing matched across multiple branches, before and after a signed update, and preserved snapshot ownership.
- [x] [90.01 - Core Operations Transfer](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/90.01 - Core Operations Transfer.md>). Completed the optional-state recurrence. Manually checked references, deque operations, boundaries and required-selection examples.
- [x] [90.02 - Text and Search Transfer](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/90.02 - Text and Search Transfer.md>). Clarified the empty common-prefix case and added a prefix-versus-subsequence exercise. Checked TreeSet ceiling and the separately rounded minimum rate.
- [x] [90.03 - Graph Ordering and Connectivity Transfer](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/90.03 - Graph Ordering and Connectivity Transfer.md>). Linked full incremental-connectivity and spanning-tree lessons. Checked a present empty order, cyclic failure, merged components and negative spanning cost.
- [x] [99.01 - Google SWE Interview Readiness](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/99.01 - Google SWE Interview Readiness.md>). Linked the Google goal and rechecked the official candidate references. Checked Two Sum duplicates, no solution and integer extremes, and opened the rendered guide.
- [x] [99.02 - Practice Quick Capture](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/99.02 - Practice Quick Capture.md>). Added an example tying a hint to a stage rating and specific next action. Verified navigation from practice and reviewed the exposure and privacy rules.

### Subject pages

- [x] [Course Intent](<../Revision Library/Data Structures and Algorithm/Course Intent.md>). Linked both interview study plans and clarified self-paced reading. Verified the subject route and goal links.
- [x] [How to Use This Library](<../Revision Library/Data Structures and Algorithm/How to Use This Library.md>). Explained weekly plans, browser-saved checks and personal practice evidence. Verified a temporary Amazon Week 1 check persisted across reload, then restored its original state.
- [x] [Overall Roadmap](<../Revision Library/Data Structures and Algorithm/Overall Roadmap.md>). Grouped examples by changed result, input guarantee and operation. Opened both goal guides and returned to Amazon Week 1 from its DSA lesson.
- [x] [Topic Coverage and Outcomes](<../Revision Library/Data Structures and Algorithm/Topic Coverage and Outcomes.md>). Added advanced graph, range, text and sorting entries and updated the monotonic practice row. Verified the rendered inventory and chapter navigation.

## Core Java · 34 notes

### Subject pages

- [x] [00.01 - Core Java - Start Here](<../Revision Library/Core Java - Syntax and Basic Coding/00.01 - Core Java - Start Here.md>). Added a direct link to the Backend Engineering guide and clarified the phase heading.
- [x] [00.00 - Core Java - Reading Index](<../Revision Library/Core Java - Syntax and Basic Coding/00.00 - Core Java - Reading Index.md>). Checked the route from the course entry through all eight phases and the topic progress entry.
- [x] [00.02 - Core Java - Course Intent](<../Revision Library/Core Java - Syntax and Basic Coding/00.02 - Core Java - Course Intent.md>). Checked the course scope, Java target and distinction between reading and practice evidence.
- [x] [00.03 - Core Java - Overall Roadmap](<../Revision Library/Core Java - Syntax and Basic Coding/00.03 - Core Java - Overall Roadmap.md>). Checked the language and object-contract prerequisites against the lesson sequence and linked practice.

### 01 Execution and Language Semantics

- [x] [01.00 - Core Java - Execution and Language Semantics](<../Revision Library/Core Java - Syntax and Basic Coding/01 Execution and Language Semantics/01.00 - Core Java - Execution and Language Semantics.md>). Compiled and launched the source example on Java 21 and confirmed the greeting.
- [x] [01.01 - Core Java - Values, References, and Equality](<../Revision Library/Core Java - Syntax and Basic Coding/01 Execution and Language Semantics/01.01 - Core Java - Values, References, and Equality.md>). Linked the object equality contract. Ran the example and confirmed the shared mutation, distinct object identities and equal string content.
- [x] [01.02 - Core Java - Numbers, Conversions, and Wrappers](<../Revision Library/Core Java - Syntax and Basic Coding/01 Execution and Language Semantics/01.02 - Core Java - Numbers, Conversions, and Wrappers.md>). Added fractional division and division-by-zero guidance. Verified overflow, unboxing, boxed equality and the `3.0` versus `3.5` result.
- [x] [01.03 - Core Java - Strings and Arrays](<../Revision Library/Core Java - Syntax and Basic Coding/01 Execution and Language Semantics/01.03 - Core Java - Strings and Arrays.md>). Ran the UTF-16, shallow-clone, interned identity and array-store examples and checked the printed outcomes.

### 02 Objects Types and Contracts

- [x] [02.00 - Core Java - Objects, Types, and Contracts](<../Revision Library/Core Java - Syntax and Basic Coding/02 Objects Types and Contracts/02.00 - Core Java - Objects, Types, and Contracts.md>). Clarified Java 21 constructor delegation. Verified construction order, the single initializer during delegation and the mutable final reference.
- [x] [02.01 - Core Java - Interfaces and Method Dispatch](<../Revision Library/Core Java - Syntax and Basic Coding/02 Objects Types and Contracts/02.01 - Core Java - Interfaces and Method Dispatch.md>). Ran the example and confirmed `Object` overload selection, `Child` dispatch, static hiding and the resolved default methods.
- [x] [02.02 - Core Java - Equality, Hashing, and Ordering](<../Revision Library/Core Java - Syntax and Basic Coding/02 Objects Types and Contracts/02.02 - Core Java - Equality, Hashing, and Ordering.md>). Ran the equality and ordering example. Confirmed the subtraction comparator reverses the order for the documented inputs.
- [x] [02.03 - Core Java - Generics and Erasure](<../Revision Library/Core Java - Syntax and Basic Coding/02 Objects Types and Contracts/02.03 - Core Java - Generics and Erasure.md>). Ran the wildcard example, confirmed the raw-list warning and read failure, and reproduced the erasure compile diagnostic.
- [x] [02.04 - Core Java - Records, Enums, and Sealed Types](<../Revision Library/Core Java - Syntax and Basic Coding/02 Objects Types and Contracts/02.04 - Core Java - Records, Enums, and Sealed Types.md>). Added a compact constructor example that copies the input list. Verified that later source edits leave the stored list unchanged and ran the sealed-switch example.

### 03 Exceptions Resources and Core API Contracts

- [x] [03.00 - Core Java - Exceptions, Resources, and Core API Contracts](<../Revision Library/Core Java - Syntax and Basic Coding/03 Exceptions Resources and Core API Contracts/03.00 - Core Java - Exceptions, Resources, and Core API Contracts.md>). Checked the exception hierarchy, catch order and the effect of an abrupt `finally`.
- [x] [03.01 - Core Java - Resource Ownership and Try with Resources](<../Revision Library/Core Java - Syntax and Basic Coding/03 Exceptions Resources and Core API Contracts/03.01 - Core Java - Resource Ownership and Try with Resources.md>). Ran the three resource scenarios and confirmed reverse close order and the primary versus suppressed exceptions.
- [x] [03.02 - Core Java - Collections, Views, and Iteration](<../Revision Library/Core Java - Syntax and Basic Coding/03 Exceptions Resources and Core API Contracts/03.02 - Core Java - Collections, Views, and Iteration.md>). Added `LinkedHashMap` for insertion-ordered lookup. Ran the backed view, snapshot, copy and reversed examples, and confirmed that replacing a map value preserves key order.
- [x] [03.03 - Core Java - HashMap Internals (OpenJDK 21)](<../Revision Library/Core Java - Syntax and Basic Coding/03 Exceptions Resources and Core API Contracts/03.03 - Core Java - HashMap Internals (OpenJDK 21).md>). Checked the resize trace against the pinned OpenJDK implementation. Ran the examples for colliding keys, replacement, size and lookups.
- [x] [03.04 - Core Java - Time, Number, and File APIs](<../Revision Library/Core Java - Syntax and Basic Coding/03 Exceptions Resources and Core API Contracts/03.04 - Core Java - Time, Number, and File APIs.md>). Changed the buffered reader example to count lines without retaining them. Ran the example and confirmed the time, rounding and file output.

### 04 Functional Java and Streams

- [x] [04.00 - Core Java - Functional Java and Streams](<../Revision Library/Core Java - Syntax and Basic Coding/04 Functional Java and Streams/04.00 - Core Java - Functional Java and Streams.md>). Ran the lambda example and confirmed target typing, effective-final capture and mutation through a stable reference.
- [x] [04.01 - Core Java - Stream Pipelines and Evaluation](<../Revision Library/Core Java - Syntax and Basic Coding/04 Functional Java and Streams/04.01 - Core Java - Stream Pipelines and Evaluation.md>). Explained when `count()` can skip an intermediate callback. Ran the ordered, flattened and file-backed stream examples.
- [x] [04.02 - Core Java - Reductions, Collectors, and Parallel Streams](<../Revision Library/Core Java - Syntax and Basic Coding/04 Functional Java and Streams/04.02 - Core Java - Reductions, Collectors, and Parallel Streams.md>). Changed the reduction example to use a parallel stream as the prompt describes. Verified the sum, encounter order and duplicate-key merge.
- [x] [04.03 - Core Java - Optional and Missing Results](<../Revision Library/Core Java - Syntax and Basic Coding/04 Functional Java and Streams/04.03 - Core Java - Optional and Missing Results.md>). Clarified null results from `map` and `flatMap`. Ran the fallback example and confirmed the eager and deferred calls.

### 05 Threads and Shared State

- [x] [05.00 - Core Java - Threads and Shared State](<../Revision Library/Core Java - Syntax and Basic Coding/05 Threads and Shared State/05.00 - Core Java - Threads and Shared State.md>). Ran the example and confirmed direct invocation, named worker execution, interruption cleanup and worker termination.
- [x] [05.01 - Core Java - Memory Visibility, Locks, and Atomics](<../Revision Library/Core Java - Syntax and Basic Coding/05 Threads and Shared State/05.01 - Core Java - Memory Visibility, Locks, and Atomics.md>). Distinguished detecting termination from a timed join returning. Ran both atomic counts and traced the two-field race.
- [x] [05.02 - Core Java - Executors, Futures, and Cancellation](<../Revision Library/Core Java - Syntax and Basic Coding/05 Threads and Shared State/05.02 - Core Java - Executors, Futures, and Cancellation.md>). Explained who completes queued futures after shutdown. Ran rejection, cancellation, recovery, composition and two-read fan-in examples.
- [x] [05.03 - Core Java - Concurrent Collections and Liveness](<../Revision Library/Core Java - Syntax and Basic Coding/05 Threads and Shared State/05.03 - Core Java - Concurrent Collections and Liveness.md>). Traced the monitor predicate, thread-local lifetime, opposite lock order and single-worker starvation. Checked collection ownership boundaries.
- [x] [05.04 - Core Java - Explicit Locks and Atomic State](<../Revision Library/Core Java - Syntax and Basic Coding/05 Threads and Shared State/05.04 - Core Java - Explicit Locks and Atomic State.md>). Ran the timed lock, interrupted acquisition, false signal, rollback-by-staging and CAS retry examples.
- [x] [05.05 - Core Java - ConcurrentHashMap in Practice](<../Revision Library/Core Java - Syntax and Basic Coding/05 Threads and Shared State/05.05 - Core Java - ConcurrentHashMap in Practice.md>). Ran the two reservation schedules and verified the difference between mutating a mapped volatile value and merging an immutable value.

### 06 Virtual Threads

- [x] [06.00 - Core Java - Virtual Threads](<../Revision Library/Core Java - Syntax and Basic Coding/06 Virtual Threads/06.00 - Core Java - Virtual Threads.md>). Checked the JDK 21 and 24 distinctions. Observed the Java 21 pinned wait and the separate monitor contender in the diagnostics fixture.
- [x] [06.01 - Core Java - Virtual Thread Tasks and Resource Limits](<../Revision Library/Core Java - Syntax and Basic Coding/06 Virtual Threads/06.01 - Core Java - Virtual Thread Tasks and Resource Limits.md>). Added the dedicated executor's rejection-policy contract. Ran both virtual thread examples and checked that admission and downstream permits were restored.

### 07 JVM and Diagnostics

- [x] [07.00 - Core Java - JVM and Diagnostics](<../Revision Library/Core Java - Syntax and Basic Coding/07 JVM and Diagnostics/07.00 - Core Java - JVM and Diagnostics.md>). Attached to the owned Java 21 fixture. Confirmed the platform monitor wait, virtual stack and recorded pinned interval.
- [x] [07.01 - Core Java - Class Files, Loading, and Initialization](<../Revision Library/Core Java - Syntax and Basic Coding/07 JVM and Diagnostics/07.01 - Core Java - Class Files, Loading, and Initialization.md>). Ran the initialization example and inspected the Java 21 class file with `javap`, including the embedded constant and active field read.
- [x] [07.02 - Core Java - Runtime Memory, Reachability, and GC](<../Revision Library/Core Java - Syntax and Basic Coding/07 JVM and Diagnostics/07.02 - Core Java - Runtime Memory, Reachability, and GC.md>). Checked the strong reference path and mapped young, survivor and mixed collections against the Java 21 G1 guide.

### 08 Interview Synthesis

- [x] [08.00 - Core Java - Interview Synthesis](<../Revision Library/Core Java - Syntax and Basic Coding/08 Interview Synthesis/08.00 - Core Java - Interview Synthesis.md>). Reviewed the five prompts and answer criteria. Ran the text, dispatch and file-search examples and checked the contrasting file outcomes.

## Graph Theory · 30 notes

### Subject pages

- [x] [00.00 - Graph Theory - Reading Index](<../Revision Library/Graph Theory/00.00 - Graph Theory - Reading Index.md>). Reviewed the seven-module route and linked the Google SDE II guide for paired theory and coding practice.

### 01 Basics

- [x] [01.00 - Graph Theory - Basics](<../Revision Library/Graph Theory/01 Basics/01.00 - Graph Theory - Basics.md>). Added two valid task orders that retain the isolated service and clarified how to orient a prerequisite edge.
- [x] [01.01 - Graph Theory - Graph Models and Degree Sequences](<../Revision Library/Graph Theory/01 Basics/01.01 - Graph Theory - Graph Models and Degree Sequences.md>). Checked the Handshake Lemma, isolate handling and both Havel–Hakimi traces by hand.
- [x] [01.02 - Graph Theory - Walks, Paths, and Distance](<../Revision Library/Graph Theory/01 Basics/01.02 - Graph Theory - Walks, Paths, and Distance.md>). Added the reachable negative-cycle boundary and linked the DSA problem. Traced the repeated-edge and minimum-cost examples.
- [x] [01.03 - Graph Theory - Complete, Regular, and Bipartite Graphs](<../Revision Library/Graph Theory/01 Basics/01.03 - Graph Theory - Complete, Regular, and Bipartite Graphs.md>). Added a disconnected odd-cycle example and checked both the square coloring and the separate triangle.

### 02 Structure and Symmetry

- [x] [02.00 - Graph Theory - Structure and Symmetry](<../Revision Library/Graph Theory/02 Structure and Symmetry/02.00 - Graph Theory - Structure and Symmetry.md>). Replaced a stale DSA exercise number with a direct question about the alternate route for a particular edge.
- [x] [02.01 - Graph Theory - Cut Vertices, Bridges, and Blocks](<../Revision Library/Graph Theory/02 Structure and Symmetry/02.01 - Graph Theory - Cut Vertices, Bridges, and Blocks.md>). Traced the triangle and tail with both DFS roots and checked the parallel-edge identity and isolate cases.
- [x] [02.02 - Graph Theory - Automorphisms and Orbits](<../Revision Library/Graph Theory/02 Structure and Symmetry/02.02 - Graph Theory - Automorphisms and Orbits.md>). Checked the three orbits of the five-vertex path and the effect of fixing an endpoint as the source.
- [x] [02.03 - Graph Theory - Graph Reconstruction](<../Revision Library/Graph Theory/02 Structure and Symmetry/02.03 - Graph Theory - Graph Reconstruction.md>). Recomputed the deck multiplicities, total card edges and recovered degrees. Checked the two-vertex counterexample and the cited open status.

### 03 Trees and Connectivity

- [x] [03.00 - Graph Theory - Trees and Connectivity](<../Revision Library/Graph Theory/03 Trees and Connectivity/03.00 - Graph Theory - Trees and Connectivity.md>). Checked the selection-versus-partition decision guide and the multigraph transfer with the isolated vertex.
- [x] [03.01 - Graph Theory - Trees, Forests, and Spanning Trees](<../Revision Library/Graph Theory/03 Trees and Connectivity/03.01 - Graph Theory - Trees, Forests, and Spanning Trees.md>). Explained why deleting cycle edges yields a spanning tree. Checked the forest count and the triangle-plus-isolate counterexample.
- [x] [03.02 - Graph Theory - Vertex and Edge Connectivity](<../Revision Library/Graph Theory/03 Trees and Connectivity/03.02 - Graph Theory - Vertex and Edge Connectivity.md>). Traced the two squares and the adjacent-terminal example. Checked the local and global definitions against the stated theorem assumptions.
- [x] [03.03 - Graph Theory - Arboricity](<../Revision Library/Graph Theory/03 Trees and Connectivity/03.03 - Graph Theory - Arboricity.md>). Checked both forest layers of `K4` and the denser subgraph in `K4` plus three isolates.

### 04 Eulerian and Hamiltonian Graphs

- [x] [04.00 - Graph Theory - Eulerian and Hamiltonian Graphs](<../Revision Library/Graph Theory/04 Eulerian and Hamiltonian Graphs/04.00 - Graph Theory - Eulerian and Hamiltonian Graphs.md>). Checked the four route contracts and the two directional counterexamples for Euler and Hamilton coverage.
- [x] [04.01 - Graph Theory - Euler Trails and Circuits](<../Revision Library/Graph Theory/04 Eulerian and Hamiltonian Graphs/04.01 - Graph Theory - Euler Trails and Circuits.md>). Traced the loop and parallel edges in the worked trail and checked the disconnected support and temporary-edge cases.
- [x] [04.02 - Graph Theory - Hamilton Paths and Cycles](<../Revision Library/Graph Theory/04 Eulerian and Hamiltonian Graphs/04.02 - Graph Theory - Hamilton Paths and Cycles.md>). Checked the missed sufficient conditions on `C5`, the `K4` witness and the shared cut vertex obstruction.

### 05 Coloring and Planar Graphs

- [x] [05.00 - Graph Theory - Coloring and Planar Graphs](<../Revision Library/Graph Theory/05 Coloring and Planar Graphs/05.00 - Graph Theory - Coloring and Planar Graphs.md>). Added the direct DSA interval resource-count transfer. Traced the bound of two resources for the example.
- [x] [05.01 - Graph Theory - Vertex Coloring, Edge Coloring, and Perfect Graphs](<../Revision Library/Graph Theory/05 Coloring and Planar Graphs/05.01 - Graph Theory - Vertex Coloring, Edge Coloring, and Perfect Graphs.md>). Traced the greedy three-color order on a path, compared the edge colorings and checked equality failure in the induced five-cycle.
- [x] [05.02 - Graph Theory - Planarity, Euler Formula, and Kuratowski](<../Revision Library/Graph Theory/05 Coloring and Planar Graphs/05.02 - Graph Theory - Planarity, Euler Formula, and Kuratowski.md>). Checked Euler's formulas, bridge boundary counts and the `K3,3` counterexample to using density as a sufficient test.
- [x] [05.03 - Graph Theory - Coloring Planar Graphs](<../Revision Library/Graph Theory/05 Coloring and Planar Graphs/05.03 - Graph Theory - Coloring Planar Graphs.md>). Traced both Kempe recoloring cases and the way the plane embedding separates the second color pair.
- [x] [05.04 - Graph Theory - Crossing Number and Thickness](<../Revision Library/Graph Theory/05 Coloring and Planar Graphs/05.04 - Graph Theory - Crossing Number and Thickness.md>). Checked the square drawing versus a planar placement for `K4` and counted the two planar layers and single crossing for `K5`.

### 06 Matching and Domination

- [x] [06.00 - Graph Theory - Matching and Domination](<../Revision Library/Graph Theory/06 Matching and Domination/06.00 - Graph Theory - Matching and Domination.md>). Checked the objective guide and the parallel-edge and isolated-person cases.
- [x] [06.01 - Graph Theory - Matchings and Augmenting Paths](<../Revision Library/Graph Theory/06 Matching and Domination/06.01 - Graph Theory - Matchings and Augmenting Paths.md>). Added a shortage check and clarified when reassignments happen. Ran both Java examples and observed matching sizes two and one.
- [x] [06.02 - Graph Theory - Dominating Sets and Vertex Covers](<../Revision Library/Graph Theory/06 Matching and Domination/06.02 - Graph Theory - Dominating Sets and Vertex Covers.md>). Checked the four-vertex path and isolate examples and the distinction between domination and minimum vertex cover.
- [x] [06.03 - Graph Theory - Factors and Factorization](<../Revision Library/Graph Theory/06 Matching and Domination/06.03 - Graph Theory - Factors and Factorization.md>). Checked the two-cycle 2-factor and the three rounds partitioning all six edges of `K4`.

### 07 Extremal Graph Theory

- [x] [07.00 - Graph Theory - Extremal Graph Theory](<../Revision Library/Graph Theory/07 Extremal Graph Theory/07.00 - Graph Theory - Extremal Graph Theory.md>). Checked the distinction among an extremal edge bound, a forced monochromatic clique and a density partition.
- [x] [07.01 - Graph Theory - Turan and Mantel](<../Revision Library/Graph Theory/07 Extremal Graph Theory/07.01 - Graph Theory - Turan and Mantel.md>). Checked both outcomes at the Mantel threshold and the balanced parts calculation.
- [x] [07.02 - Graph Theory - Ramsey Numbers](<../Revision Library/Graph Theory/07 Extremal Graph Theory/07.02 - Graph Theory - Ramsey Numbers.md>). Clarified that the coloring contract allows adjacent edges of the same color. Checked the complementary cycles and recursive bound.
- [x] [07.03 - Graph Theory - Szemeredi Regularity and Triangle Removal](<../Revision Library/Graph Theory/07 Extremal Graph Theory/07.03 - Graph Theory - Szemeredi Regularity and Triangle Removal.md>). Added an exact deletion exercise for two disjoint triangles. Checked the density counterexample and removal-lemma scales.

### Subject pages

- [x] [syllabus](<../Revision Library/Graph Theory/syllabus.md>). Checked the seven module entry paths and compared the topic list against each module overview.

## Design Patterns and System Design · 100 notes

### Subject pages

- [x] [00.01 - Design Pattern and System Design - Start Here](<../Revision Library/Design Pattern and System Design/00.01 - Design Pattern and System Design - Start Here.md>). Added the direct six-month System Design goal link. Checked the separate lesson, case and study-guide entry points.
- [x] [00.00 - Design Pattern and System Design - Reading Index](<../Revision Library/Design Pattern and System Design/00.00 - Design Pattern and System Design - Reading Index.md>). Checked the unit sequence, 23-pattern route, case entry points and topic progress navigation.
- [x] [00.02 - Design Pattern and System Design - Course Intent](<../Revision Library/Design Pattern and System Design/00.02 - Design Pattern and System Design - Course Intent.md>). Checked the outcomes, Java baseline and boundaries among Core Java, patterns, low-level design and system design.
- [x] [00.03 - Design Pattern and System Design - Overall Roadmap](<../Revision Library/Design Pattern and System Design/00.03 - Design Pattern and System Design - Overall Roadmap.md>). Checked phase prerequisites, readiness prompts and the link to the 200-topic revision route.
- [x] [00.04 - Design Pattern and System Design - Syllabus](<../Revision Library/Design Pattern and System Design/00.04 - Design Pattern and System Design - Syllabus.md>). Checked the course sequence against the seven units, the applied companions, worked extensions and Java setup expectations.
- [x] [00.05 - Design Pattern and System Design - File Hierarchy](<../Revision Library/Design Pattern and System Design/00.05 - Design Pattern and System Design - File Hierarchy.md>). Compared the file hierarchy to the actual subject files, including all pattern and case pairs.
- [x] [00.06 - Design Pattern and System Design - System Design Revision Roadmap](<../Revision Library/Design Pattern and System Design/00.06 - Design Pattern and System Design - System Design Revision Roadmap.md>). Checked ten review sections, the timed practice instructions and 189 relative Markdown destinations.
- [x] [00.07 - Design Pattern and System Design - SDE System Design Revision Index](<../Revision Library/Design Pattern and System Design/00.07 - Design Pattern and System Design - SDE System Design Revision Index.md>). Verified the inventory of 200 topics across ten phases and the linked Markdown paths. Added a direct SQL and PostgreSQL practice route from the database phase.

### 01 Design Foundations

- [x] [01.00 - Design Pattern and System Design - Design Foundations](<../Revision Library/Design Pattern and System Design/01 Design Foundations/01.00 - Design Pattern and System Design - Design Foundations.md>). Ran the one-seat example and confirmed both customers see the cached seat, while only the first hold succeeds.
- [x] [01.01 - Design Pattern and System Design - Requirements and Quality Goals](<../Revision Library/Design Pattern and System Design/01 Design Foundations/01.01 - Design Pattern and System Design - Requirements and Quality Goals.md>). Clarified freshness goals versus hard cutoffs. Ran both examples and checked the snapshot age, cutoff and known-outage response.
- [x] [01.02 - Design Pattern and System Design - Domain Models, State, and Invariants](<../Revision Library/Design Pattern and System Design/01 Design Foundations/01.02 - Design Pattern and System Design - Domain Models, State, and Invariants.md>). Clarified the source of the authenticated customer identity. Ran the delayed confirmation and late-cleanup traces and verified the current hold is preserved.
- [x] [01.03 - Design Pattern and System Design - Interfaces, Composition, and Contracts](<../Revision Library/Design Pattern and System Design/01 Design Foundations/01.03 - Design Pattern and System Design - Interfaces, Composition, and Contracts.md>). Ran the snapshot and notification examples. Checked that the worker distinguishes provider rejection from an unknown outcome.
- [x] [01.04 - Design Pattern and System Design - SOLID and Design Trade-offs](<../Revision Library/Design Pattern and System Design/01 Design Foundations/01.04 - Design Pattern and System Design - SOLID and Design Trade-offs.md>). Ran the five SOLID examples and checked the resulting pricing, substitution and provider behavior.
- [x] [01.05 - Design Pattern and System Design - Design Diagrams and Communication](<../Revision Library/Design Pattern and System Design/01 Design Foundations/01.05 - Design Pattern and System Design - Design Diagrams and Communication.md>). Added the reuse conflict and modeled lookup by customer and key. Ran the example and verified one save, the same booking on replay and a conflict for a different hold.

### 02 Design Patterns

- [x] [02.00 - Design Pattern and System Design - Pattern Reading Index](<../Revision Library/Design Pattern and System Design/02 Design Patterns/02.00 - Design Pattern and System Design - Pattern Reading Index.md>). Checked all 23 family links, the comparisons and the mixed-practice answers.
- [x] [02.01 - Design Pattern and System Design - Abstract Factory](<../Revision Library/Design Pattern and System Design/02 Design Patterns/02.01 - Design Pattern and System Design - Abstract Factory.md>). Ran both widget families and checked what changes for a new family or product.
- [x] [02.02 - Design Pattern and System Design - Builder](<../Revision Library/Design Pattern and System Design/02 Design Patterns/02.02 - Design Pattern and System Design - Builder.md>). Ran both representations and confirmed the missing-target case fails before producing a result.
- [x] [02.03 - Design Pattern and System Design - Factory Method](<../Revision Library/Design Pattern and System Design/02 Design Patterns/02.03 - Design Pattern and System Design - Factory Method.md>). Ran both dispatchers and traced which subclass supplies the sender.
- [x] [02.04 - Design Pattern and System Design - Prototype](<../Revision Library/Design Pattern and System Design/02 Design Patterns/02.04 - Design Pattern and System Design - Prototype.md>). Ran both copies and verified distinct instances, unchanged presets and shareable immutable settings.
- [x] [02.05 - Design Pattern and System Design - Singleton](<../Revision Library/Design Pattern and System Design/02 Design Patterns/02.05 - Design Pattern and System Design - Singleton.md>). Ran both workers and observed 20,000 sends. Checked process and class-loader boundaries.
- [x] [02.06 - Design Pattern and System Design - Adapter](<../Revision Library/Design Pattern and System Design/02 Design Patterns/02.06 - Design Pattern and System Design - Adapter.md>). Ran both vendor outcomes and checked the separate unknown outcome for timeouts.
- [x] [02.07 - Design Pattern and System Design - Bridge](<../Revision Library/Design Pattern and System Design/02 Design Patterns/02.07 - Design Pattern and System Design - Bridge.md>). Ran the two alert types and two channels and checked the independent extension points.
- [x] [02.08 - Design Pattern and System Design - Composite](<../Revision Library/Design Pattern and System Design/02 Design Patterns/02.08 - Design Pattern and System Design - Composite.md>). Changed byte totals to checked `long` addition. Ran the nested folder example and confirmed the 3,000,000,007-byte result.
- [x] [02.09 - Design Pattern and System Design - Decorator](<../Revision Library/Design Pattern and System Design/02 Design Patterns/02.09 - Design Pattern and System Design - Decorator.md>). Ran both wrapper orders and traced attempt logging versus operation logging.
- [x] [02.10 - Design Pattern and System Design - Facade](<../Revision Library/Design Pattern and System Design/02 Design Patterns/02.10 - Design Pattern and System Design - Facade.md>). Ran available and sold-out cases. Traced the distinction between a simple API and a transactional guarantee.
- [x] [02.11 - Design Pattern and System Design - Flyweight](<../Revision Library/Design Pattern and System Design/02 Design Patterns/02.11 - Design Pattern and System Design - Flyweight.md>). Ran the shared style example and confirmed distinct positions. Checked the registry lifetime and ownership rules.
- [x] [02.12 - Design Pattern and System Design - Proxy](<../Revision Library/Design Pattern and System Design/02 Design Patterns/02.12 - Design Pattern and System Design - Proxy.md>). Ran allowed and denied reads and checked that only the allowed request reaches the target.
- [x] [02.13 - Design Pattern and System Design - Chain of Responsibility](<../Revision Library/Design Pattern and System Design/02 Design Patterns/02.13 - Design Pattern and System Design - Chain of Responsibility.md>). Ran the ticket routing, fallback and validation pipeline paths.
- [x] [02.14 - Design Pattern and System Design - Command](<../Revision Library/Design Pattern and System Design/02 Design Patterns/02.14 - Design Pattern and System Design - Command.md>). Ran both lamp commands and checked the persistence and lost-response scenario.
- [x] [02.15 - Design Pattern and System Design - Interpreter](<../Revision Library/Design Pattern and System Design/02 Design Patterns/02.15 - Design Pattern and System Design - Interpreter.md>). Ran both evaluations and checked the expression tree for the changed rule.
- [x] [02.16 - Design Pattern and System Design - Iterator](<../Revision Library/Design Pattern and System Design/02 Design Patterns/02.16 - Design Pattern and System Design - Iterator.md>). Ran both iterators and checked independent traversal, exhaustion and the remote cursor contract.
- [x] [02.17 - Design Pattern and System Design - Mediator](<../Revision Library/Design Pattern and System Design/02 Design Patterns/02.17 - Design Pattern and System Design - Mediator.md>). Ran the example and confirmed one selection updates both dependent widgets.
- [x] [02.18 - Design Pattern and System Design - Memento](<../Revision Library/Design Pattern and System Design/02 Design Patterns/02.18 - Design Pattern and System Design - Memento.md>). Ran the save and restore trace. Clarified that a checkpoint must belong to the document being restored.
- [x] [02.19 - Design Pattern and System Design - Observer](<../Revision Library/Design Pattern and System Design/02 Design Patterns/02.19 - Design Pattern and System Design - Observer.md>). Ran the callback trace and confirmed registration during dispatch affects the next event.
- [x] [02.20 - Design Pattern and System Design - State](<../Revision Library/Design Pattern and System Design/02 Design Patterns/02.20 - Design Pattern and System Design - State.md>). Ran both calls on the same hold and checked where an atomic transition belongs in a shared system.
- [x] [02.21 - Design Pattern and System Design - Strategy](<../Revision Library/Design Pattern and System Design/02 Design Patterns/02.21 - Design Pattern and System Design - Strategy.md>). Ran both strategies and checked integer cents, input rules and rounding.
- [x] [02.22 - Design Pattern and System Design - Template Method](<../Revision Library/Design Pattern and System Design/02 Design Patterns/02.22 - Design Pattern and System Design - Template Method.md>). Ran both formats and the invalid rows. Checked that the template rejects invalid data before saving.
- [x] [02.23 - Design Pattern and System Design - Visitor](<../Revision Library/Design Pattern and System Design/02 Design Patterns/02.23 - Design Pattern and System Design - Visitor.md>). Ran both visitors and verified the sum and node count. Checked the cost of adding a new element type.

### 03 Low-Level Design

- [x] [03.00 - Design Pattern and System Design - LLD Reading Index](<../Revision Library/Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>). Checked the study sequence, four short practice situations, and the bridge from local Java rules to shared storage.
- [x] [03.01 - Design Pattern and System Design - Feature Design from Requirements to Objects](<../Revision Library/Design Pattern and System Design/03 Low-Level Design/03.01 - Design Pattern and System Design - Feature Design from Requirements to Objects.md>). Ran the release examples and confirmed foreign ownership, successful release, and expiry equality behavior.
- [x] [03.02 - Design Pattern and System Design - APIs, State Transitions, and Error Behavior](<../Revision Library/Design Pattern and System Design/03 Low-Level Design/03.02 - Design Pattern and System Design - APIs, State Transitions, and Error Behavior.md>). Added a shortened UUID example and verified it returns 400 before any store call. Ran the replay, ownership, conflict, and retention cases.
- [x] [03.03 - Design Pattern and System Design - Concurrency, Persistence Boundaries, and Tests](<../Revision Library/Design Pattern and System Design/03 Low-Level Design/03.03 - Design Pattern and System Design - Concurrency, Persistence Boundaries, and Tests.md>). Ran Java's forced race and versioned edit walkthroughs. Confirmed the guarded operation keeps one booking/outbox intent and stale edits leave the document unchanged.
- [x] [03.04 - Design Pattern and System Design - Seat Reservation in Java](<../Revision Library/Design Pattern and System Design/03 Low-Level Design/03.04 - Design Pattern and System Design - Seat Reservation in Java.md>). Clarified setup and linked the driver. Compiled the repository and ran the eligibility and replay examples against a disposable PostgreSQL 17.4 server with PgJDBC 42.7.15. Observed one booking, one outbox request and one saved result, and confirmed schema cleanup.

### 04 System Design Basics

- [x] [04.00 - Design Pattern and System Design - System Design Basics Index](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.00 - Design Pattern and System Design - System Design Basics Index.md>). Checked the thirteen core lessons and the practice routes. Clarified that confirmation email is queued after the booking commits.
- [x] [04.01 - Design Pattern and System Design - Requirements and Quality Goals](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.01 - Design Pattern and System Design - Requirements and Quality Goals.md>). Recomputed the availability, freshness, and percentile examples. Traced the different client and service measurement populations.
- [x] [04.02 - Design Pattern and System Design - Request Lifecycle and HTTP](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.02 - Design Pattern and System Design - Request Lifecycle and HTTP.md>). Added an example with two successful PUT status codes. Checked DNS and load-balancer assumptions and ran the remaining-deadline Java example.
- [x] [04.03 - Design Pattern and System Design - APIs and Access Control](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.03 - Design Pattern and System Design - APIs and Access Control.md>). Traced keyset versus offset pagination, ETag preconditions and permission changes before cached reads or export delivery.
- [x] [04.04 - Design Pattern and System Design - Capacity Estimates](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.04 - Design Pattern and System Design - Capacity Estimates.md>). Recomputed the storage, bandwidth, read admission, and backlog examples. Ran the Java model for the draining and non-draining cases.
- [x] [04.05 - Design Pattern and System Design - Data Models and Access Patterns](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.05 - Design Pattern and System Design - Data Models and Access Patterns.md>). Linked the published PostgreSQL chat lab and answered the lost-log case. Ran the SQL seat listing, guarded claim and customer history query on PostgreSQL.
- [x] [04.06 - Design Pattern and System Design - Transactions and Concurrent Writes](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.06 - Design Pattern and System Design - Transactions and Concurrent Writes.md>). Traced locks, write skew, and rollback. Ran two PostgreSQL sessions competing for the last unit and observed one booking.
- [x] [04.07 - Design Pattern and System Design - Caching and Freshness](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.07 - Design Pattern and System Design - Caching and Freshness.md>). Traced delayed fills, negative entries, retention and capacity limits. Compiled the coalescer and manually observed two same-key callers sharing one load while a distinct key was refused at capacity.
- [x] [04.08 - Design Pattern and System Design - Replication, Partitioning, and Consistency](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.08 - Design Pattern and System Design - Replication, Partitioning, and Consistency.md>). Checked the acknowledged-write failover paths, shard-owner cutover, ring arithmetic and merged pagination result.
- [x] [04.09 - Design Pattern and System Design - Queues and Reliable Delivery](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.09 - Design Pattern and System Design - Queues and Reliable Delivery.md>). Ran the Java replay walkthrough and observed one application in each independent projection. Checked the outbox, acknowledgment and quarantine boundaries.
- [x] [04.10 - Design Pattern and System Design - Partial Failure and Resilience](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.10 - Design Pattern and System Design - Partial Failure and Resilience.md>). Recomputed the attempt budgets and burst policies. Traced loss of the admission authority and delayed connection release.
- [x] [04.11 - Design Pattern and System Design - Security and Production Operations](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.11 - Design Pattern and System Design - Security and Production Operations.md>). Checked the defensive access, connection checkout, dual-write migration and recovery scenarios and the evidence each uses.
- [x] [04.12 - Design Pattern and System Design - Architecture Boundaries](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.12 - Design Pattern and System Design - Architecture Boundaries.md>). Traced the paid booking attempt through authorization, seat expiry, an uncertain provider release and reporting recovery.
- [x] [04.13 - Design Pattern and System Design - Idempotency and Safe Retries](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.13 - Design Pattern and System Design - Idempotency and Safe Retries.md>). Clarified the difference between a known abort and an unknown commit. Checked the short transaction, durable job fencing and retention cases.
- [x] [04.14 - Design Pattern and System Design - Database Locking and Distributed Leases](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.14 - Design Pattern and System Design - Database Locking and Distributed Leases.md>). Added recovery for a crash between advancing the destination floor and returning the grant. Ran both Java publication traces.
- [x] [04.15 - Design Pattern and System Design - Redis in System Design](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.15 - Design Pattern and System Design - Redis in System Design.md>). Clarified the wall-clock assumption for the Redis fixed window. Hand-traced window counts, remapping, transaction errors and replica promotion, and checked the documented deployment options.
- [x] [04.16 - Design Pattern and System Design - Kafka and Messaging Choices](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.16 - Design Pattern and System Design - Kafka and Messaging Choices.md>). Ran the Java offset model and confirmed that a completion after ownership loss does not advance progress. Traced replication, retention and the broker comparisons.
- [x] [04.17 - Design Pattern and System Design - Choosing REST, GraphQL and gRPC](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.17 - Design Pattern and System Design - Choosing REST, GraphQL and gRPC.md>). Traced resolver batches, caller scope, mobile response deadlines and the authorization check after a lost response.
- [x] [04.18 - Design Pattern and System Design - Sign-in, Delegation and Sessions](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.18 - Design Pattern and System Design - Sign-in, Delegation and Sessions.md>). Checked the browser and backend handoff, then traced token and session revocation and the late-refresh boundary against the protocol guidance.
- [x] [04.19 - Design Pattern and System Design - Choosing Technology a Team Can Operate](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.19 - Design Pattern and System Design - Choosing Technology a Team Can Operate.md>). Linked the published SQL incident and named the failed recovery and staffing targets. Recomputed both sets of option costs and the serial recovery estimate.
- [x] [04.20 - Design Pattern and System Design - Latency and Bottlenecks](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.20 - Design Pattern and System Design - Latency and Bottlenecks.md>). Recomputed each critical path and checked the difference between a trace and marginal percentile measurements.
- [x] [04.21 - Design Pattern and System Design - Revenue with Kafka Streams and Schema Registry](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.21 - Design Pattern and System Design - Revenue with Kafka Streams and Schema Registry.md>). Clarified the configured currency for historical Avro bytes. Hand-traced windows, replay from offsets 43 and 44, deduplication, late review and schema resolution.
- [x] [04.22 - Design Pattern and System Design - Elasticsearch Catalog Search](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.22 - Design Pattern and System Design - Elasticsearch Catalog Search.md>). Hand-traced exact and analyzed searches at all three barriers, including the hidden revision, journal gap and unsafe rollback. Cross-checked external versioning and alias semantics.
- [x] [04.23 - Design Pattern and System Design - Booking Data and Recovery](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.23 - Design Pattern and System Design - Booking Data and Recovery.md>). Traced booking reconciliation, key rotation and recovery access, erasure replay and compliance evidence. Checked the GDPR timing text against the regulation.
- [x] [04.24 - Design Pattern and System Design - Protecting a Public Shortener](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.24 - Design Pattern and System Design - Protecting a Public Shortener.md>). Reviewed defensive activation, expired evidence, revocation, false positives and upstream capacity. Recomputed both overload cases.
- [x] [04.25 - Design Pattern and System Design - Leader Reads and Membership](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.25 - Design Pattern and System Design - Leader Reads and Membership.md>). Hand-traced the quorum examples, the stop and vote times for lease reads, and the gossip correction across the five observers.
- [x] [04.26 - Design Pattern and System Design - Bloom Filters in a Catalog](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.26 - Design Pattern and System Design - Bloom Filters in a Catalog.md>). Recomputed filter sizing and the 900-read trade-off. Traced the stale-negative bypass and contiguous rebuild position.
- [x] [04.27 - Design Pattern and System Design - Edge and Regional Decisions](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.27 - Design Pattern and System Design - Edge and Regional Decisions.md>). Recomputed mesh and forwarding budgets. Traced the expiry boundary and the difference between stream replay, replacement generation and reconciliation.

### 05 Case Studies

- [x] [05.00 - Design Pattern and System Design - Case Study Index](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>). Checked the 13 prompt and worked-design pairs and documented their shared attempt and review checks.
- [x] [05.01 - Design Pattern and System Design - Seat Reservation](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.01 - Design Pattern and System Design - Seat Reservation.md>). Made the peak browse drill measurable and checked the seat, hold-expiry and lost-reply questions against the worked answer.
- [x] [05.02 - Design Pattern and System Design - URL Redirection](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.02 - Design Pattern and System Design - URL Redirection.md>). Checked the collision, revocation, cache outage and analytics prompts against the matching decisions in the worked design.
- [x] [05.03 - Design Pattern and System Design - Notification Delivery](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.03 - Design Pattern and System Design - Notification Delivery.md>). Checked the uncertain provider response, worker overlap and opt-out prompts against the durable delivery and reconciliation path.
- [x] [05.04 - Design Pattern and System Design - File Synchronization](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.04 - Design Pattern and System Design - File Synchronization.md>). Checked the concurrent offline edits, lost response, revoked download and journal expiry prompts against the worked scenarios.
- [x] [05.05 - Design Pattern and System Design - Seat Reservation Worked Design](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.05 - Design Pattern and System Design - Seat Reservation Worked Design.md>). Answered the peak browse drill and distinguished broker redelivery from provider retry. Ran the Java group hold conflict, success and replay example.
- [x] [05.06 - Design Pattern and System Design - URL Redirection Worked Design](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.06 - Design Pattern and System Design - URL Redirection Worked Design.md>). Checked namespace and capacity estimates, strict versus bounded revocation, and the analytics failure path. Ran the Java freshness and cache-evidence examples.
- [x] [05.07 - Design Pattern and System Design - Notification Delivery Worked Design](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.07 - Design Pattern and System Design - Notification Delivery Worked Design.md>). Clarified provider acceptance versus recipient delivery in the sample interview. Ran the Java decision boundaries for first send, retry, opt-out and reconciliation.
- [x] [05.08 - Design Pattern and System Design - File Synchronization Worked Design](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.08 - Design Pattern and System Design - File Synchronization Worked Design.md>). Traced staged version cleanup, conflict pinning, private grants and rescan/tail handoff against the prompt and the storage guidance.
- [x] [05.09 - Design Pattern and System Design - Undoable Document Editing](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.09 - Design Pattern and System Design - Undoable Document Editing.md>). Made the compound edit prompt specify offsets and the corrected retry. Confirmed the worked model has matching inputs.
- [x] [05.10 - Design Pattern and System Design - Undoable Document Editing Worked Design](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.10 - Design Pattern and System Design - Undoable Document Editing Worked Design.md>). Ran the compound edit, failed range, undo, redo, and Unicode examples. Confirmed that failure preserves redo and a successful fresh edit clears it.
- [x] [05.11 - Design Pattern and System Design - Search and Reindexing](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.11 - Design Pattern and System Design - Search and Reindexing.md>). Checked the public search, delayed removal and unsafe rollback prompts against the worked design.
- [x] [05.12 - Design Pattern and System Design - Search and Reindexing Worked Design](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.12 - Design Pattern and System Design - Search and Reindexing Worked Design.md>). Ran the stale-row and cutover model. Confirmed a journal gap blocks switching and catching up still requires refresh and probes.
- [x] [05.13 - Design Pattern and System Design - Real-Time Feed](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.13 - Design Pattern and System Design - Real-Time Feed.md>). Checked the unsaved-page, switched-device, scope-change and slow-reader questions against the worked design.
- [x] [05.14 - Design Pattern and System Design - Real-Time Feed Worked Design](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.14 - Design Pattern and System Design - Real-Time Feed Worked Design.md>). Ran the checkpoint model and verified unsaved progress, duplicate suppression, blocked old visibility, and snapshot plus tail replay.
- [x] [05.15 - Design Pattern and System Design - Active-Active Multi-Region](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.15 - Design Pattern and System Design - Active-Active Multi-Region.md>). Checked that the prompt asks for separate outcomes and loss guarantees for exclusive claims and interest actions.
- [x] [05.16 - Design Pattern and System Design - Active-Active Multi-Region Worked Design](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.16 - Design Pattern and System Design - Active-Active Multi-Region Worked Design.md>). Traced majority commit, ambiguous retry and merge by action ID. Checked the recovery-time and acknowledged-loss claims against the stated failure assumptions.
- [x] [05.17 - Design Pattern and System Design - Chat and Messaging](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.17 - Design Pattern and System Design - Chat and Messaging.md>). Clarified that the phone has a hint for 74 and only saved through 71, while the laptop has its own saved position.
- [x] [05.18 - Design Pattern and System Design - Chat and Messaging Worked Design](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.18 - Design Pattern and System Design - Chat and Messaging Worked Design.md>). Ran the Java send/reconnect example. Confirmed one sender position, independent laptop progress, and a repaired phone gap. Recomputed live fan-out and delivery-objective examples.
- [x] [05.19 - Design Pattern and System Design - Video Streaming](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.19 - Design Pattern and System Design - Video Streaming.md>). Checked the publish inventory, private playback, peak byte traffic and live follow-up against the worked design.
- [x] [05.20 - Design Pattern and System Design - Video Streaming Worked Design](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.20 - Design Pattern and System Design - Video Streaming Worked Design.md>). Added a discoverable live-playlist answer. Ran the Java media publication model and recomputed origin and startup examples.
- [x] [05.21 - Design Pattern and System Design - Ride Matching](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.21 - Design Pattern and System Design - Ride Matching.md>). Checked driver freshness, competing riders, two request keys, late acceptance and the stadium workload against the worked design.
- [x] [05.22 - Design Pattern and System Design - Ride Matching Worked Design](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.22 - Design Pattern and System Design - Ride Matching Worked Design.md>). Ran the assignment model and verified O2 is accepted once. Traced rider, ride and driver uniqueness, exclusive expiry and delayed cleanup.
- [x] [05.23 - Design Pattern and System Design - Web Crawler](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.23 - Design Pattern and System Design - Web Crawler.md>). Checked the host budget, repeated discovery, policy change, and 24-hour coverage challenge against the worked design.
- [x] [05.24 - Design Pattern and System Design - Web Crawler Worked Design](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.24 - Design Pattern and System Design - Web Crawler Worked Design.md>). Ran the local crawl model and confirmed two results, one parse intent per visit, and the newer search result. Checked host pacing and the robots guidance.
- [x] [05.25 - Design Pattern and System Design - Scaling Chat with a Small Team](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.25 - Design Pattern and System Design - Scaling Chat with a Small Team.md>). Checked the workload, five traffic stages, authorization, freshness and staffing constraints against the worked calculations.
- [x] [05.26 - Design Pattern and System Design - Scaling Chat with a Small Team Worked Design](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.26 - Design Pattern and System Design - Scaling Chat with a Small Team Worked Design.md>). Recomputed stage capacities, cold-cache and latest-revision bounds, queue age, hot channel and operator hours.

### 06 Mind Maps

- [x] [06.00 - Design Pattern and System Design - Mind Maps](<../Revision Library/Design Pattern and System Design/06 Mind Maps/06.00 - Design Pattern and System Design - Mind Maps.md>). Checked all eight diagrams and their teaching routes against the reviewed lessons, including commit, expiry and retries.

### 07 References

- [x] [07.00 - Design Pattern and System Design - References Index](<../Revision Library/Design Pattern and System Design/07 References/07.00 - Design Pattern and System Design - References Index.md>). Checked source groupings and version labels, and added direct navigation to SQL and PostgreSQL Engineering.

## Distributed Systems · 37 notes

### Subject pages

- [x] [00.01 - Distributed Systems - Start Here](<../Revision Library/Distributed Systems/00.01 - Distributed Systems - Start Here.md>). Added the six-month System Design goal link and checked the first lesson, symptom routes and missed-heartbeat prompt.
- [x] [00.00 - Distributed Systems - Reading Index](<../Revision Library/Distributed Systems/00.00 - Distributed Systems - Reading Index.md>). Checked the introductory routes, six module indexes, applied lessons and progress entry.
- [x] [00.02 - Distributed Systems - Course Intent](<../Revision Library/Distributed Systems/00.02 - Distributed Systems - Course Intent.md>). Checked the promised answer format, historical scope and distinction between public evidence and fictional drills.
- [x] [00.03 - Distributed Systems - Overall Roadmap](<../Revision Library/Distributed Systems/00.03 - Distributed Systems - Overall Roadmap.md>). Recomputed offered load, queue growth and drain times, and checked the symptom routes for election, retry, storage and overload.
- [x] [00.04 - Distributed Systems - Syllabus](<../Revision Library/Distributed Systems/00.04 - Distributed Systems - Syllabus.md>). Clarified the relationship between the core units, applied lessons and complete reading index.
- [x] [00.05 - Distributed Systems - Incident Review](<../Revision Library/Distributed Systems/00.05 - Distributed Systems - Incident Review.md>). Compared the Azure, GitHub and Cloudflare timelines with their published reports and checked the exercise calculations.
- [x] [00.06 - Distributed Systems - Interview Practice](<../Revision Library/Distributed Systems/00.06 - Distributed Systems - Interview Practice.md>). Traced all four interview drills and checked the watermark, quota arithmetic, origin deficit and inference drain.

### 01 System Characterization and Mutual Exclusion

- [x] [01.00 - Distributed Systems - System Characterization and Mutual Exclusion](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.00 - Distributed Systems - System Characterization and Mutual Exclusion.md>). Checked the two-manager checkpoint and distinguished fencing a new launch from releasing a still-running job.
- [x] [01.01 - Distributed Systems - System Models and Partial Failure](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.01 - Distributed Systems - System Models and Partial Failure.md>). Traced the lost update, regional permit split and failing tenant. Checked what evidence is needed to reclaim occupied slots.
- [x] [01.02 - Distributed Systems - Logical Time and Causal Order](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.02 - Distributed Systems - Logical Time and Causal Order.md>). Added the missing-marker boundary and traced the Lamport, vector-clock, causal-delivery and snapshot examples.
- [x] [01.03 - Distributed Systems - Mutual Exclusion, Tokens and Leases](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.03 - Distributed Systems - Mutual Exclusion, Tokens and Leases.md>). Traced coordinator, request queue, deferred permission and token cases. Rechecked message counts, stale owners and same-token duplicate effects.
- [x] [01.04 - Distributed Systems - Measuring What Users Experience](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.04 - Distributed Systems - Measuring What Users Experience.md>). Recomputed percentile ranks, fleet versus tenant denominators and end-to-end retry latency.

### 02 Deadlocks and Agreement

- [x] [02.00 - Distributed Systems - Deadlocks and Agreement](<../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.00 - Distributed Systems - Deadlocks and Agreement.md>). Checked the no-commit and combined-failure drills, including communication and wait-for evidence.
- [x] [02.01 - Distributed Systems - Resource and Communication Deadlocks](<../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.01 - Distributed Systems - Resource and Communication Deadlocks.md>). Traced AND and OR dependencies, thread-pool starvation, and the reply that is still blocked under a consistent row-lock order.
- [x] [02.02 - Distributed Systems - Distributed Deadlock Detection](<../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.02 - Distributed Systems - Distributed Deadlock Detection.md>). Clarified that separately refreshed waits can still produce a phantom cycle. Checked the path, probe, attempt identity and overlapping wait examples.
- [x] [02.03 - Distributed Systems - Agreement, Elections and Quorums](<../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.03 - Distributed Systems - Agreement, Elections and Quorums.md>). Checked majority sizes, vote order and the older-term entry example against Raft. Traced commit, apply, reply and an authorized retry.
- [x] [02.04 - Distributed Systems - Paxos and Raft](<../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.04 - Distributed Systems - Paxos and Raft.md>). Traced the lost announcement, delayed accept request and three-acceptor quorum alternatives against the Paxos rule.

### 03 Objects and Remote Invocation

- [x] [03.00 - Distributed Systems - Objects and Remote Invocation](<../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.00 - Distributed Systems - Objects and Remote Invocation.md>). Checked upload, search, thumbnail and billing boundaries and recomputed the initial miss probability, attempts and two 65 ms schedules.
- [x] [03.01 - Distributed Systems - Remote Objects and RPC](<../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.01 - Distributed Systems - Remote Objects and RPC.md>). Traced RMI copying and callbacks, the six execution schedules and the partially committed batch.
- [x] [03.02 - Distributed Systems - Timeouts and Safe Retries](<../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.02 - Distributed Systems - Timeouts and Safe Retries.md>). Checked the 120 ms budget, concurrent key claims, expiry and payment recovery.
- [x] [03.03 - Distributed Systems - Messages, Events and Group Communication](<../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.03 - Distributed Systems - Messages, Events and Group Communication.md>). Clarified partition assignment and overlapping attempts. Traced outbox replay, versioned deletion, offset recovery and backlog drain.
- [x] [03.04 - Distributed Systems - Queues and Tail Latency](<../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.04 - Distributed Systems - Queues and Tail Latency.md>). Recomputed queue wait, fan-out probabilities, hedge allowance and 200 offered arrivals. Traced the missing score in pagination.

### 04 Transactions, Shared Memory and CORBA

- [x] [04.00 - Distributed Systems - Transactions, Shared Memory and CORBA](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.00 - Distributed Systems - Transactions, Shared Memory and CORBA.md>). Traced the CORBA print timeout and separate commit, application and read authority.
- [x] [04.01 - Distributed Systems - Transactions and Concurrent Writes](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.01 - Distributed Systems - Transactions and Concurrent Writes.md>). Checked lock upgrade, write skew and hot-row limits. Linked PostgreSQL isolation practice.
- [x] [04.02 - Distributed Systems - Commit and Crash Recovery](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.02 - Distributed Systems - Commit and Crash Recovery.md>). Traced quorum timing, lost reply, prepared shard, backup gap and deduplication at compaction.
- [x] [04.03 - Distributed Systems - Shared Memory and Consistency Models](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.03 - Distributed Systems - Shared Memory and Consistency Models.md>). Clarified same-session causal reads. Traced permission transfer, false sharing and linearizability.

### 05 File and Name Services

- [x] [05.00 - Distributed Systems - File and Name Services](<../Revision Library/Distributed Systems/05 File and Name Services/05.00 - Distributed Systems - File and Name Services.md>). Traced the renamed handle, metadata and byte paths, owner lag and the stale edge cache.
- [x] [05.01 - Distributed Systems - File Services and Metadata](<../Revision Library/Distributed Systems/05 File and Name Services/05.01 - Distributed Systems - File Services and Metadata.md>). Checked the NFSv3 verifier and upload cleanup race, and compared the S3 recovery order with the incident report.
- [x] [05.02 - Distributed Systems - Caching, Replication and Disconnected Work](<../Revision Library/Distributed Systems/05 File and Name Services/05.02 - Distributed Systems - Caching, Replication and Disconnected Work.md>). Traced disconnected conflicts, stale refill and chained TTLs. Recomputed cache miss demand and refill burst size.
- [x] [05.03 - Distributed Systems - Name Services and Stale Routes](<../Revision Library/Distributed Systems/05 File and Name Services/05.03 - Distributed Systems - Name Services and Stale Routes.md>). Checked lookup and TTL examples. Corrected the DynamoDB cascade to separate EC2 launch recovery from restored connectivity.
- [x] [05.04 - Distributed Systems - Shard Placement and Handoff](<../Revision Library/Distributed Systems/05 File and Name Services/05.04 - Distributed Systems - Shard Placement and Handoff.md>). Clarified how a merge can leave a deleted row behind. Traced fence, catch-up, return handoff and stable global top-five ordering.

### 06 Scheduling and Load Balancing

- [x] [06.00 - Distributed Systems - Scheduling and Load Balancing](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.00 - Distributed Systems - Scheduling and Load Balancing.md>). Recomputed the zone-loss backlog, drain with and without spare capacity, and recovery under retries and probes.
- [x] [06.01 - Distributed Systems - Scheduling and Placement Policies](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.01 - Distributed Systems - Scheduling and Placement Policies.md>). Recomputed overlap and serial move thresholds, stale push waves and shared-link contention.
- [x] [06.02 - Distributed Systems - Finding the Bottleneck](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.02 - Distributed Systems - Finding the Bottleneck.md>). Checked network, CPU, storage, memory and slot limits, and traced the growing backlog separately from stable occupancy.
- [x] [06.03 - Distributed Systems - Routing and Scaling Workers](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.03 - Distributed Systems - Routing and Scaling Workers.md>). Checked ready versus serving counts, retry growth, startup lag and rollout connection caps. Compared the Slack sequence with its incident report.
- [x] [06.04 - Distributed Systems - When Adding Servers Reduces Capacity](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.04 - Distributed Systems - When Adding Servers Reduces Capacity.md>). Compared the Kinesis timeline with AWS and checked peer thread limits and recovery batches. Clarified the shared warm-up budget.
- [x] [06.05 - Distributed Systems - Protecting an Overloaded Service](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.05 - Distributed Systems - Protecting an Overloaded Service.md>). Checked retry amplification, reserved capacity, probe cost and export concurrency. Compared trigger and recovery with the Google Cloud report.

## Microservices Architecture · 52 notes

### Subject pages

- [x] [00.01 - Microservices Architecture - Start Here](<../Revision Library/Microservices Architecture/00.01 - Microservices Architecture - Start Here.md>). Added the Backend Engineering and System Design guide links. Ran the Java 21 upload policy example and checked the stale restart history.
- [x] [00.00 - Microservices Architecture - Reading Index](<../Revision Library/Microservices Architecture/00.00 - Microservices Architecture - Reading Index.md>). Clarified which modules count toward topic progress and where to practise the three main designs. Checked the module and lab routes.
- [x] [00.02 - Microservices Architecture - Course Intent](<../Revision Library/Microservices Architecture/00.02 - Microservices Architecture - Course Intent.md>). Checked the prerequisites, design deliverables, scope and the separation between local and durable guarantees.
- [x] [00.03 - Microservices Architecture - Overall Roadmap](<../Revision Library/Microservices Architecture/00.03 - Microservices Architecture - Overall Roadmap.md>). Traced the late payment replay and export authorization changes. Recomputed 480 required slots and 400 queued jobs in the slowdown drill.
- [x] [00.04 - Microservices Architecture - Syllabus](<../Revision Library/Microservices Architecture/00.04 - Microservices Architecture - Syllabus.md>). Checked the module tasks and seven case exercises. Added the PostgreSQL concurrent registrations route from transaction boundaries.
- [x] [00.05 - Microservices Architecture - Interview Practice](<../Revision Library/Microservices Architecture/00.05 - Microservices Architecture - Interview Practice.md>). Traced six mock scenarios and checked the sizing. Distinguished dedicated model B capacity from a shared A/B worker pool.

### 01 Service Boundaries and Ownership

- [x] [01.00 - Microservices Architecture - Service Boundaries and Ownership](<../Revision Library/Microservices Architecture/01 Service Boundaries and Ownership/01.00 - Microservices Architecture - Service Boundaries and Ownership.md>). Recomputed the 48 occupied connections and traced which seat and provider decisions remain with their owners.
- [x] [01.01 - Microservices Architecture - Reasons to Split](<../Revision Library/Microservices Architecture/01 Service Boundaries and Ownership/01.01 - Microservices Architecture - Reasons to Split.md>). Checked the release and resource isolation alternatives, and linked the SQL Shopify case directly.
- [x] [01.02 - Microservices Architecture - Model the Domain](<../Revision Library/Microservices Architecture/01 Service Boundaries and Ownership/01.02 - Microservices Architecture - Model the Domain.md>). Added an unknown authorization state to match the workflow table. Ran the Java 21 booking, authorization and release example.
- [x] [01.03 - Microservices Architecture - Private Data and Public Contracts](<../Revision Library/Microservices Architecture/01 Service Boundaries and Ownership/01.03 - Microservices Architecture - Private Data and Public Contracts.md>). Clarified snapshot versus dependent delta handling and targeted the inbox uniqueness guard. Traced replay, the column migration and ownership of the reporting flag.

### 02 Contracts That Survive a Release

- [x] [02.00 - Microservices Architecture - Contracts That Survive a Release](<../Revision Library/Microservices Architecture/02 Contracts That Survive a Release/02.00 - Microservices Architecture - Contracts That Survive a Release.md>). Traced an old consumer receiving pending and rollback with retained new events.
- [x] [02.01 - Microservices Architecture - Operation Shape](<../Revision Library/Microservices Architecture/02 Contracts That Survive a Release/02.01 - Microservices Architecture - Operation Shape.md>). Distinguished HTTP acceptance from the explicit Booking durability guarantee. Checked status, streaming and lost admission response.
- [x] [02.02 - Microservices Architecture - Failure Contracts and Operation Identity](<../Revision Library/Microservices Architecture/02 Contracts That Survive a Release/02.02 - Microservices Architecture - Failure Contracts and Operation Identity.md>). Traced a lost result, caller cancellation, scope, operation retention and the independent provider retry window.
- [x] [02.03 - Microservices Architecture - Compatible Contract Changes](<../Revision Library/Microservices Architecture/02 Contracts That Survive a Release/02.03 - Microservices Architecture - Compatible Contract Changes.md>). Made the optional Protobuf field explicit, checked both release orders and retained-event rollback, and linked SQL payment reconciliation.

### 03 Routing and Trust Across Services

- [x] [03.00 - Microservices Architecture - Routing and Trust Across Services](<../Revision Library/Microservices Architecture/03 Routing and Trust Across Services/03.00 - Microservices Architecture - Routing and Trust Across Services.md>). Traced required and optional branches, deadline and principal in the 400 ms booking screen.
- [x] [03.01 - Microservices Architecture - Edge Composition and Fan-out](<../Revision Library/Microservices Architecture/03 Routing and Trust Across Services/03.01 - Microservices Architecture - Edge Composition and Fan-out.md>). Recomputed the budget and explained how measured offer coverage and added wait inform the optional cutoff.
- [x] [03.02 - Microservices Architecture - Discovery and Endpoint Selection](<../Revision Library/Microservices Architecture/03 Routing and Trust Across Services/03.02 - Microservices Architecture - Discovery and Endpoint Selection.md>). Checked four nested attempts versus two with one retry owner. Clarified HTTP/2 draining and missing application responses.
- [x] [03.03 - Microservices Architecture - Workload Identity and Tenant Trust](<../Revision Library/Microservices Architecture/03 Routing and Trust Across Services/03.03 - Microservices Architecture - Workload Identity and Tenant Trust.md>). Clarified cached field permissions, personalized cache entries and access revocation.

### 04 Workflows Across Data Owners

- [x] [04.00 - Microservices Architecture - Workflows Across Data Owners](<../Revision Library/Microservices Architecture/04 Workflows Across Data Owners/04.00 - Microservices Architecture - Workflows Across Data Owners.md>). Traced the Booking and Payment owners, local commits and compensation evidence.
- [x] [04.01 - Microservices Architecture - Choose a Transaction Boundary](<../Revision Library/Microservices Architecture/04 Workflows Across Data Owners/04.01 - Microservices Architecture - Choose a Transaction Boundary.md>). Added the PostgreSQL lock-wait clock example for the guarded deadline.
- [x] [04.02 - Microservices Architecture - Coordinate a Saga](<../Revision Library/Microservices Architecture/04 Workflows Across Data Owners/04.02 - Microservices Architecture - Coordinate a Saga.md>). Covered an ineligible hold and the same authorization reported by distinct events.
- [x] [04.03 - Microservices Architecture - Recover Unfinished Work](<../Revision Library/Microservices Architecture/04 Workflows Across Data Owners/04.03 - Microservices Architecture - Recover Unfinished Work.md>). Clarified contiguous CDC publication progress and recovery after log retention expires.

### 05 Queries and Event History

- [x] [05.00 - Microservices Architecture - Queries and Event History](<../Revision Library/Microservices Architecture/05 Queries and Event History/05.00 - Microservices Architecture - Queries and Event History.md>). Checked the per-field owner, freshness, read-your-writes and rebuild questions.
- [x] [05.01 - Microservices Architecture - Compose or Project a Query](<../Revision Library/Microservices Architecture/05 Queries and Event History/05.01 - Microservices Architecture - Compose or Project a Query.md>). Traced the 40-second lag against the inclusive 60-second promise and checked the authoritative receipt fallback.
- [x] [05.02 - Microservices Architecture - Keep a Projection Trustworthy](<../Revision Library/Microservices Architecture/05 Queries and Event History/05.02 - Microservices Architecture - Keep a Projection Trustworthy.md>). Added a worked broker checkpoint with a blocked offset and a durably deferred recovery obligation.
- [x] [05.03 - Microservices Architecture - Choose the Source of Truth](<../Revision Library/Microservices Architecture/05 Queries and Event History/05.03 - Microservices Architecture - Choose the Source of Truth.md>). Separated projection replay from live dispatch after a destination forgets a deduplication key.

### 06 Capacity and Failure Isolation

- [x] [06.00 - Microservices Architecture - Capacity and Failure Isolation](<../Revision Library/Microservices Architecture/06 Capacity and Failure Isolation/06.00 - Microservices Architecture - Capacity and Failure Isolation.md>). Traced required and optional dependency paths and checked surviving per-pool capacity.
- [x] [06.01 - Microservices Architecture - Size a Dependency Graph](<../Revision Library/Microservices Architecture/06 Capacity and Failure Isolation/06.01 - Microservices Architecture - Size a Dependency Graph.md>). Recomputed the 6,000-read backlog and added the case where one pool caps useful throughput despite unchanged fleet capacity.
- [x] [06.02 - Microservices Architecture - Bound the Damage](<../Revision Library/Microservices Architecture/06 Capacity and Failure Isolation/06.02 - Microservices Architecture - Bound the Damage.md>). Recomputed queue fill and wait, and traced when to release a permit after a caller timeout.
- [x] [06.03 - Microservices Architecture - Share a Scarce Resource](<../Revision Library/Microservices Architecture/06 Capacity and Failure Isolation/06.03 - Microservices Architecture - Share a Scarce Resource.md>). Checked the 600/400 grant split, unknown spend during a partition and the hot-tenant occupancy examples.

### 07 Extraction Testing and Safe Rollout

- [x] [07.00 - Microservices Architecture - Extraction Testing and Safe Rollout](<../Revision Library/Microservices Architecture/07 Extraction Testing and Safe Rollout/07.00 - Microservices Architecture - Extraction Testing and Safe Rollout.md>). Traced cutover ownership, accepted work and rollback requirements for the first tenant.
- [x] [07.01 - Microservices Architecture - Introduce a Boundary Gradually](<../Revision Library/Microservices Architecture/07 Extraction Testing and Safe Rollout/07.01 - Microservices Architecture - Introduce a Boundary Gradually.md>). Checked shadow-read permissions, comparable versions and side-effect isolation.
- [x] [07.02 - Microservices Architecture - Move Write Authority](<../Revision Library/Microservices Architecture/07 Extraction Testing and Safe Rollout/07.02 - Microservices Architecture - Move Write Authority.md>). Clarified that a store fence and a provider send are distinct boundaries during handoff.
- [x] [07.03 - Microservices Architecture - Prove Release Safety](<../Revision Library/Microservices Architecture/07 Extraction Testing and Safe Rollout/07.03 - Microservices Architecture - Prove Release Safety.md>). Explained when an attempt-level canary can share state and when a tenant needs a guarded cutover.

### 08 Operating a Changing Fleet

- [x] [08.00 - Microservices Architecture - Operating a Changing Fleet](<../Revision Library/Microservices Architecture/08 Operating a Changing Fleet/08.00 - Microservices Architecture - Operating a Changing Fleet.md>). Checked the separate recovery questions for requests, queued work and external effects.
- [x] [08.01 - Microservices Architecture - Separate Control from Serving](<../Revision Library/Microservices Architecture/08 Operating a Changing Fleet/08.01 - Microservices Architecture - Separate Control from Serving.md>). Distinguished age of an active revision from time since its freshness was verified.
- [x] [08.02 - Microservices Architecture - Observe a User Outcome](<../Revision Library/Microservices Architecture/08 Operating a Changing Fleet/08.02 - Microservices Architecture - Observe a User Outcome.md>). Recomputed the admission-cohort SLO and 10× burn rate, and traced how one stuck job affects oldest age.
- [x] [08.03 - Microservices Architecture - Respond and Restore](<../Revision Library/Microservices Architecture/08 Operating a Changing Fleet/08.03 - Microservices Architecture - Respond and Restore.md>). Recomputed evacuation lag and drain, and traced a restore with a missing intake-log tail.

### 09 Worked Designs

- [x] [09.00 - Microservices Architecture - Worked Designs](<../Revision Library/Microservices Architecture/09 Worked Designs/09.00 - Microservices Architecture - Worked Designs.md>). Checked all seven design routes, Java 21 commands and comparison prompts.
- [x] [09.01 - Microservices Architecture - Paid Booking](<../Revision Library/Microservices Architecture/09 Worked Designs/09.01 - Microservices Architecture - Paid Booking.md>). Ran confirmed and expired hold walkthroughs. Traced the single void intent through a lost provider acknowledgement.
- [x] [09.02 - Microservices Architecture - Distributed Job Scheduler](<../Revision Library/Microservices Architecture/09 Worked Designs/09.02 - Microservices Architecture - Distributed Job Scheduler.md>). Ran claim expiry and takeover. Verified the replacement finished with one accepted launch.
- [x] [09.03 - Microservices Architecture - Global Tenant Quota](<../Revision Library/Microservices Architecture/09 Worked Designs/09.03 - Microservices Architecture - Global Tenant Quota.md>). Ran the last-unit race, cross-region replay, old-grant rejection and old-window receipt.
- [x] [09.04 - Microservices Architecture - Configuration Distribution](<../Revision Library/Microservices Architecture/09 Worked Designs/09.04 - Microservices Architecture - Configuration Distribution.md>). Ran staged activation, stale-image rejection, revision collision and recovery under a newer revision.
- [x] [09.05 - Microservices Architecture - Partitioned Key-Value Store](<../Revision Library/Microservices Architecture/09 Worked Designs/09.05 - Microservices Architecture - Partitioned Key-Value Store.md>). Ran write receipt replay after a range move. Clarified key-scoped receipts and the cost of tenant-wide uniqueness.
- [x] [09.06 - Microservices Architecture - Reliable Message Delivery](<../Revision Library/Microservices Architecture/09 Worked Designs/09.06 - Microservices Architecture - Reliable Message Delivery.md>). Ran quarantine, generation fencing, independent subscriptions and replay. Clarified deferred inbox retention after broker expiry.
- [x] [09.07 - Microservices Architecture - Distributed Observability](<../Revision Library/Microservices Architecture/09 Worked Designs/09.07 - Microservices Architecture - Distributed Observability.md>). Ran duplicate, full and late observations and compared the completion cohort with the admission SLO.

### 10 Java Integration Labs

- [x] [10.00 - Microservices Architecture - Java Integration Labs](<../Revision Library/Microservices Architecture/10 Java Integration Labs/10.00 - Microservices Architecture - Java Integration Labs.md>). Checked setup and the five lab routes. Added a paper route for interrupted sandbox cancellation.
- [x] [10.01 - Microservices Architecture - Database Contention](<../Revision Library/Microservices Architecture/10 Java Integration Labs/10.01 - Microservices Architecture - Database Contention.md>). Ran both H2 lock-timeout histories. Reopened the databases and verified exactly one receipt in each.
- [x] [10.02 - Microservices Architecture - Broker Durability](<../Revision Library/Microservices Architecture/10 Java Integration Labs/10.02 - Microservices Architecture - Broker Durability.md>). Ran the three ActiveMQ JVM phases and observed one durable credit of ten after redelivery.
- [x] [10.03 - Microservices Architecture - Provider Failures](<../Revision Library/Microservices Architecture/10 Java Integration Labs/10.03 - Microservices Architecture - Provider Failures.md>). Ran the local HTTP example. Observed unknown, then authoritative release, matching replay and changed-payload rejection.
- [x] [10.04 - Microservices Architecture - Replicated Failover](<../Revision Library/Microservices Architecture/10 Java Integration Labs/10.04 - Microservices Architecture - Replicated Failover.md>). Ran the local ZooKeeper lab and recovered the original write on another peer. Clarified what this read establishes.
- [x] [10.05 - Microservices Architecture - Payment Sandbox](<../Revision Library/Microservices Architecture/10 Java Integration Labs/10.05 - Microservices Architecture - Payment Sandbox.md>). Compiled the Java example, reviewed the create and lookup contract against PayU docs, and added a paper reconciliation drill. No live order was created.

## Cloud Infrastructure and Platform Engineering · 74 notes

### Subject pages

- [x] [00.01 - Cloud Infrastructure and Platform Engineering - Start Here](<../Revision Library/Cloud Infrastructure and Platform Engineering/00.01 - Cloud Infrastructure and Platform Engineering - Start Here.md>). Traced the two container ports and five counter values. Linked the Backend Engineering and System Design guides.
- [x] [00.00 - Cloud Infrastructure and Platform Engineering - Reading Index](<../Revision Library/Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>). Checked all 15 modules and the alternate routes for rollout, routing, lifecycle and recovery.
- [x] [00.02 - Cloud Infrastructure and Platform Engineering - Course Intent](<../Revision Library/Cloud Infrastructure and Platform Engineering/00.02 - Cloud Infrastructure and Platform Engineering - Course Intent.md>). Checked process, container, cluster, fleet, platform and implementation outcomes against the linked exercises.
- [x] [00.03 - Cloud Infrastructure and Platform Engineering - Overall Roadmap](<../Revision Library/Cloud Infrastructure and Platform Engineering/00.03 - Cloud Infrastructure and Platform Engineering - Overall Roadmap.md>). Traced artifact build, placement and request paths and checked the study-pass and second-pass routes.
- [x] [00.04 - Cloud Infrastructure and Platform Engineering - Syllabus](<../Revision Library/Cloud Infrastructure and Platform Engineering/00.04 - Cloud Infrastructure and Platform Engineering - Syllabus.md>). Checked the module order and exit exercises. Linked topic progress and the PostgreSQL pooling and failover notes.
- [x] [00.05 - Cloud Infrastructure and Platform Engineering - Interview Practice](<../Revision Library/Cloud Infrastructure and Platform Engineering/00.05 - Cloud Infrastructure and Platform Engineering - Interview Practice.md>). Recomputed zone headroom, sessions, queue drain and export throughput. Added the expired-claim rejection to the publish guard.
- [x] [00.06 - Cloud Infrastructure and Platform Engineering - Production Troubleshooting](<../Revision Library/Cloud Infrastructure and Platform Engineering/00.06 - Cloud Infrastructure and Platform Engineering - Production Troubleshooting.md>). Worked the listener and exit-code diagnoses. Compared the rollback and restart timeline with the Azure report.

### 01 Linux and Compute Fundamentals

- [x] [01.00 - Cloud Infrastructure and Platform Engineering - Linux and Compute Fundamentals](<../Revision Library/Cloud Infrastructure and Platform Engineering/01 Linux and Compute Fundamentals/01.00 - Cloud Infrastructure and Platform Engineering - Linux and Compute Fundamentals.md>). Traced two queues from listener to worker and recomputed 20 requests/s at 10% of one CPU.
- [x] [01.01 - Cloud Infrastructure and Platform Engineering - Processes Threads and Sockets](<../Revision Library/Cloud Infrastructure and Platform Engineering/01 Linux and Compute Fundamentals/01.01 - Cloud Infrastructure and Platform Engineering - Processes Threads and Sockets.md>). Separated a completed handshake from the accept and worker stages, with the Linux socket reference.
- [x] [01.02 - Cloud Infrastructure and Platform Engineering - CPU Time and Memory Limits](<../Revision Library/Cloud Infrastructure and Platform Engineering/01 Linux and Compute Fundamentals/01.02 - Cloud Infrastructure and Platform Engineering - CPU Time and Memory Limits.md>). Recomputed 25 requests/s, quota throttling, whole-core sizing and the separate heap and cgroup memory limits.
- [x] [01.03 - Cloud Infrastructure and Platform Engineering - Isolation and Shutdown](<../Revision Library/Cloud Infrastructure and Platform Engineering/01 Linux and Compute Fundamentals/01.03 - Cloud Infrastructure and Platform Engineering - Isolation and Shutdown.md>). Traced namespace boundaries, signal delivery, shutdown deadlines and JVM-local state.
- [x] [01.04 - Cloud Infrastructure and Platform Engineering - File Descriptors and Page Faults](<../Revision Library/Cloud Infrastructure and Platform Engineering/01 Linux and Compute Fundamentals/01.04 - Cloud Infrastructure and Platform Engineering - File Descriptors and Page Faults.md>). Recomputed descriptor limits with dedicated and pooled upstream sockets. Distinguished process and system-wide accept errors.

### 02 Docker and Containerization

- [x] [02.00 - Cloud Infrastructure and Platform Engineering - Docker and Containerization](<../Revision Library/Cloud Infrastructure and Platform Engineering/02 Docker and Containerization/02.00 - Cloud Infrastructure and Platform Engineering - Docker and Containerization.md>). Checked same-image behavior against runtime configuration, source version and reservation authority.
- [x] [02.01 - Cloud Infrastructure and Platform Engineering - Build a Java Image](<../Revision Library/Cloud Infrastructure and Platform Engineering/02 Docker and Containerization/02.01 - Cloud Infrastructure and Platform Engineering - Build a Java Image.md>). Traced build cache invalidation, multi-stage artifact selection, and restart versus replacement of a writable layer.
- [x] [02.02 - Cloud Infrastructure and Platform Engineering - Run and Inspect a Container](<../Revision Library/Cloud Infrastructure and Platform Engineering/02 Docker and Containerization/02.02 - Cloud Infrastructure and Platform Engineering - Run and Inspect a Container.md>). Traced two namespace listeners and host port conflicts. Recomputed CPU quota and 192 MiB.
- [x] [02.03 - Cloud Infrastructure and Platform Engineering - Replace a Running Service](<../Revision Library/Cloud Infrastructure and Platform Engineering/02 Docker and Containerization/02.03 - Cloud Infrastructure and Platform Engineering - Replace a Running Service.md>). Traced readiness, traffic handoff, retained volume state and the 40 reads/s replacement deficit.
- [x] [02.04 - Cloud Infrastructure and Platform Engineering - Compose and Persistent Dependencies](<../Revision Library/Cloud Infrastructure and Platform Engineering/02 Docker and Containerization/02.04 - Cloud Infrastructure and Platform Engineering - Compose and Persistent Dependencies.md>). Clarified Compose readiness and reconnect behavior, plus what an outbox can recover after broker loss. Recomputed all six services' peak memory.

### 03 Infrastructure Networking

- [x] [03.00 - Cloud Infrastructure and Platform Engineering - Infrastructure Networking](<../Revision Library/Cloud Infrastructure and Platform Engineering/03 Infrastructure Networking/03.00 - Cloud Infrastructure and Platform Engineering - Infrastructure Networking.md>). Traced resolution, edge termination and upstream selection. Checked what a direct backend call bypasses.
- [x] [03.01 - Cloud Infrastructure and Platform Engineering - Subnets Bridges and Routes](<../Revision Library/Cloud Infrastructure and Platform Engineering/03 Infrastructure Networking/03.01 - Cloud Infrastructure and Platform Engineering - Subnets Bridges and Routes.md>). Checked CIDR membership, host-address boundaries, translation state and return routing.
- [x] [03.02 - Cloud Infrastructure and Platform Engineering - DNS TCP and TLS](<../Revision Library/Cloud Infrastructure and Platform Engineering/03 Infrastructure Networking/03.02 - Cloud Infrastructure and Platform Engineering - DNS TCP and TLS.md>). Recomputed the 160 ms fresh path and 65 ms reused path. Added the peer-address and fresh-connection diagnostic.
- [x] [03.03 - Cloud Infrastructure and Platform Engineering - Proxies and Connection Pools](<../Revision Library/Cloud Infrastructure and Platform Engineering/03 Infrastructure Networking/03.03 - Cloud Infrastructure and Platform Engineering - Proxies and Connection Pools.md>). Traced layer 4 affinity and layer 7 request selection, shared session state and the 300-request pool backlog.

### 04 Kubernetes Architecture

- [x] [04.00 - Cloud Infrastructure and Platform Engineering - Kubernetes Architecture](<../Revision Library/Cloud Infrastructure and Platform Engineering/04 Kubernetes Architecture/04.00 - Cloud Infrastructure and Platform Engineering - Kubernetes Architecture.md>). Traced an accepted Deployment to pod creation, binding and gateway eligibility.
- [x] [04.01 - Cloud Infrastructure and Platform Engineering - API Admission and Desired State](<../Revision Library/Cloud Infrastructure and Platform Engineering/04 Kubernetes Architecture/04.01 - Cloud Infrastructure and Platform Engineering - API Admission and Desired State.md>). Checked stale observed generation, request identity and version-conflict behavior.
- [x] [04.02 - Cloud Infrastructure and Platform Engineering - Controllers Scheduling and Startup](<../Revision Library/Cloud Infrastructure and Platform Engineering/04 Kubernetes Architecture/04.02 - Cloud Infrastructure and Platform Engineering - Controllers Scheduling and Startup.md>). Clarified how to verify child ownership and revision after an ambiguous create. Recomputed routed capacity.
- [x] [04.03 - Cloud Infrastructure and Platform Engineering - Control Plane and Node Failure](<../Revision Library/Cloud Infrastructure and Platform Engineering/04 Kubernetes Architecture/04.03 - Cloud Infrastructure and Platform Engineering - Control Plane and Node Failure.md>). Traced scheduler, API and node failures separately and checked destination fencing across a node partition.

### 05 Workload Management

- [x] [05.00 - Cloud Infrastructure and Platform Engineering - Workload Management](<../Revision Library/Cloud Infrastructure and Platform Engineering/05 Workload Management/05.00 - Cloud Infrastructure and Platform Engineering - Workload Management.md>). Checked replacement ownership and the durable export key after a lost completion.
- [x] [05.01 - Cloud Infrastructure and Platform Engineering - Choose a Workload Controller](<../Revision Library/Cloud Infrastructure and Platform Engineering/05 Workload Management/05.01 - Cloud Infrastructure and Platform Engineering - Choose a Workload Controller.md>). Checked controller choices, sidecar co-location and the approximately 4.9 GiB memory cost.
- [x] [05.02 - Cloud Infrastructure and Platform Engineering - Configuration and Probes](<../Revision Library/Cloud Infrastructure and Platform Engineering/05 Workload Management/05.02 - Cloud Infrastructure and Platform Engineering - Configuration and Probes.md>). Traced probe thresholds, dependency recovery and atomic configuration activation.
- [x] [05.03 - Cloud Infrastructure and Platform Engineering - Rollouts Drains and Disruptions](<../Revision Library/Cloud Infrastructure and Platform Engineering/05 Workload Management/05.03 - Cloud Infrastructure and Platform Engineering - Rollouts Drains and Disruptions.md>). Recomputed 13 planned replicas and the one-pool connection margin. Clarified how unavailable rollout pods affect the eviction budget.

### 06 Cluster Networking and Storage

- [x] [06.00 - Cloud Infrastructure and Platform Engineering - Cluster Networking and Storage](<../Revision Library/Cloud Infrastructure and Platform Engineering/06 Cluster Networking and Storage/06.00 - Cloud Infrastructure and Platform Engineering - Cluster Networking and Storage.md>). Traced the ready-but-unrouted reader separately from a database waiting for storage.
- [x] [06.01 - Cloud Infrastructure and Platform Engineering - Pod Addresses and Service Discovery](<../Revision Library/Cloud Infrastructure and Platform Engineering/06 Cluster Networking and Storage/06.01 - Cloud Infrastructure and Platform Engineering - Pod Addresses and Service Discovery.md>). Traced the valid Deployment update that removes all destinations from the Service.
- [x] [06.02 - Cloud Infrastructure and Platform Engineering - Gateways Policies and Meshes](<../Revision Library/Cloud Infrastructure and Platform Engineering/06 Cluster Networking and Storage/06.02 - Cloud Infrastructure and Platform Engineering - Gateways Policies and Meshes.md>). Clarified source egress, destination ingress and implicit replies under Kubernetes NetworkPolicy.
- [x] [06.03 - Cloud Infrastructure and Platform Engineering - Volumes Claims and Topology](<../Revision Library/Cloud Infrastructure and Platform Engineering/06 Cluster Networking and Storage/06.03 - Cloud Infrastructure and Platform Engineering - Volumes Claims and Topology.md>). Distinguished node-scoped and pod-scoped mounts and traced volume topology and data recovery.

### 07 Scheduling and Autoscaling

- [x] [07.00 - Cloud Infrastructure and Platform Engineering - Scheduling and Autoscaling](<../Revision Library/Cloud Infrastructure and Platform Engineering/07 Scheduling and Autoscaling/07.00 - Cloud Infrastructure and Platform Engineering - Scheduling and Autoscaling.md>). Clarified which replica gaps explain desired, running, eligible and serving counts.
- [x] [07.01 - Cloud Infrastructure and Platform Engineering - Resource Fit and Placement](<../Revision Library/Cloud Infrastructure and Platform Engineering/07 Scheduling and Autoscaling/07.01 - Cloud Infrastructure and Platform Engineering - Resource Fit and Placement.md>). Checked indivisible CPU and memory fit, taint and affinity scope, and the two scoring policies.
- [x] [07.02 - Cloud Infrastructure and Platform Engineering - Pod Scaling and Queue Demand](<../Revision Library/Cloud Infrastructure and Platform Engineering/07 Scheduling and Autoscaling/07.02 - Cloud Infrastructure and Platform Engineering - Pod Scaling and Queue Demand.md>). Recomputed CPU-based recommendations and queue workers both with and without delayed activation.
- [x] [07.03 - Cloud Infrastructure and Platform Engineering - Node Provisioning and Stability](<../Revision Library/Cloud Infrastructure and Platform Engineering/07 Scheduling and Autoscaling/07.03 - Cloud Infrastructure and Platform Engineering - Node Provisioning and Stability.md>). Recomputed the warm minimum, 36,000-unit shortfall and six-minute drain, and traced one consolidation cycle.

### 08 Cloud Infrastructure

- [x] [08.00 - Cloud Infrastructure and Platform Engineering - Cloud Infrastructure](<../Revision Library/Cloud Infrastructure and Platform Engineering/08 Cloud Infrastructure/08.00 - Cloud Infrastructure and Platform Engineering - Cloud Infrastructure.md>). Made the shared zonal NAT dependency explicit and traced existing reads separately from image pulls and external calls.
- [x] [08.01 - Cloud Infrastructure and Platform Engineering - Regions Subnets and Traffic](<../Revision Library/Cloud Infrastructure and Platform Engineering/08 Cloud Infrastructure/08.01 - Cloud Infrastructure and Platform Engineering - Regions Subnets and Traffic.md>). Recomputed subnet and node address ceilings after zone loss, including both 96 and 80 slots.
- [x] [08.02 - Cloud Infrastructure and Platform Engineering - Compute Identity and Storage](<../Revision Library/Cloud Infrastructure and Platform Engineering/08 Cloud Infrastructure/08.02 - Cloud Infrastructure and Platform Engineering - Compute Identity and Storage.md>). Traced pipeline, image-pull and workload privileges and compared block, file and object storage.
- [x] [08.03 - Cloud Infrastructure and Platform Engineering - Capacity Cost and Interruption](<../Revision Library/Cloud Infrastructure and Platform Engineering/08 Cloud Infrastructure/08.03 - Cloud Infrastructure and Platform Engineering - Capacity Cost and Interruption.md>). Recomputed the 17.5% saving and per-success costs. Distinguished replacement capacity reservations from billing discounts.

### 09 Amazon EKS

- [x] [09.00 - Cloud Infrastructure and Platform Engineering - Amazon EKS](<../Revision Library/Cloud Infrastructure and Platform Engineering/09 Amazon EKS/09.00 - Cloud Infrastructure and Platform Engineering - Amazon EKS.md>). Recomputed the A7 burst deficit and retry-free recovery, then checked zone routing and the 210-session overlap budget.
- [x] [09.01 - Cloud Infrastructure and Platform Engineering - Managed Clusters and Compute Choices](<../Revision Library/Cloud Infrastructure and Platform Engineering/09 Amazon EKS/09.01 - Cloud Infrastructure and Platform Engineering - Managed Clusters and Compute Choices.md>). Compared node groups, Auto Mode and Fargate against host collectors and checked the 120 pod-hour break-even point.
- [x] [09.02 - Cloud Infrastructure and Platform Engineering - Pod Networking and Identity](<../Revision Library/Cloud Infrastructure and Platform Engineering/09 Amazon EKS/09.02 - Cloud Infrastructure and Platform Engineering - Pod Networking and Identity.md>). Added the private ECR image-layer path and checked subnet prefix fragmentation and credential boundaries.
- [x] [09.03 - Cloud Infrastructure and Platform Engineering - Provisioning and Upgrades](<../Revision Library/Cloud Infrastructure and Platform Engineering/09 Amazon EKS/09.03 - Cloud Infrastructure and Platform Engineering - Provisioning and Upgrades.md>). Traced feasible group scaling and Karpenter options, storage topology and safe upgrade waves.

### 10 Infrastructure and Delivery

- [x] [10.00 - Cloud Infrastructure and Platform Engineering - Infrastructure and Delivery](<../Revision Library/Cloud Infrastructure and Platform Engineering/10 Infrastructure and Delivery/10.00 - Cloud Infrastructure and Platform Engineering - Infrastructure and Delivery.md>). Fixed the diagram node collision between the environment repository and the gateway proxy.
- [x] [10.01 - Cloud Infrastructure and Platform Engineering - Terraform State and Drift](<../Revision Library/Cloud Infrastructure and Platform Engineering/10 Infrastructure and Delivery/10.01 - Cloud Infrastructure and Platform Engineering - Terraform State and Drift.md>). Clarified Terraform address moves versus infrastructure replacement and checked the 15- and 13-address batch limits.
- [x] [10.02 - Cloud Infrastructure and Platform Engineering - Manifests Artifacts and GitOps](<../Revision Library/Cloud Infrastructure and Platform Engineering/10 Infrastructure and Delivery/10.02 - Cloud Infrastructure and Platform Engineering - Manifests Artifacts and GitOps.md>). Traced promotion, rendered selectors and scoped tenant admission. Recomputed the two-pod quota allowance.
- [x] [10.03 - Cloud Infrastructure and Platform Engineering - Progressive Delivery and Recovery](<../Revision Library/Cloud Infrastructure and Platform Engineering/10 Infrastructure and Delivery/10.03 - Cloud Infrastructure and Platform Engineering - Progressive Delivery and Recovery.md>). Recomputed candidate and control failure rates, combined rate, pause threshold and small-sample probability.

### 11 Fleets and Regions

- [x] [11.00 - Cloud Infrastructure and Platform Engineering - Fleets and Regions](<../Revision Library/Cloud Infrastructure and Platform Engineering/11 Fleets and Regions/11.00 - Cloud Infrastructure and Platform Engineering - Fleets and Regions.md>). Traced cluster and cell blast radius independently and checked missing-policy behavior.
- [x] [11.01 - Cloud Infrastructure and Platform Engineering - Cells and Failure Domains](<../Revision Library/Cloud Infrastructure and Platform Engineering/11 Fleets and Regions/11.01 - Cloud Infrastructure and Platform Engineering - Cells and Failure Domains.md>). Traced a shared issuer failure with valid existing tokens and a separate routing expiry. Checked count- and demand-weighted exposure.
- [x] [11.02 - Cloud Infrastructure and Platform Engineering - Discovery and Regional Routing](<../Revision Library/Cloud Infrastructure and Platform Engineering/11 Fleets and Regions/11.02 - Cloud Infrastructure and Platform Engineering - Discovery and Regional Routing.md>). Traced a retry after regional handoff through old authority rejection and replay at the new owner.
- [x] [11.03 - Cloud Infrastructure and Platform Engineering - Rollout Waves and Evacuation](<../Revision Library/Cloud Infrastructure and Platform Engineering/11 Fleets and Regions/11.03 - Cloud Infrastructure and Platform Engineering - Rollout Waves and Evacuation.md>). Recomputed survivor headroom, weighted traffic and proportional retry overload, including the separate A7 zone exercise.

### 12 Production Reliability

- [x] [12.00 - Cloud Infrastructure and Platform Engineering - Production Reliability](<../Revision Library/Cloud Infrastructure and Platform Engineering/12 Production Reliability/12.00 - Cloud Infrastructure and Platform Engineering - Production Reliability.md>). Recomputed 75% telemetry coverage while the partial dashboard reports 100%.
- [x] [12.01 - Cloud Infrastructure and Platform Engineering - Metrics Traces and Coverage](<../Revision Library/Cloud Infrastructure and Platform Engineering/12 Production Reliability/12.01 - Cloud Infrastructure and Platform Engineering - Metrics Traces and Coverage.md>). Clarified retry within the original deadline and checked the percentile, queue and coverage exercises.
- [x] [12.02 - Cloud Infrastructure and Platform Engineering - Diagnose the Limiting Resource](<../Revision Library/Cloud Infrastructure and Platform Engineering/12 Production Reliability/12.02 - Cloud Infrastructure and Platform Engineering - Diagnose the Limiting Resource.md>). Recomputed pool and soak limits and separated storage correlation from evidence of cause.
- [x] [12.03 - Cloud Infrastructure and Platform Engineering - Alerting and Incident Reconstruction](<../Revision Library/Cloud Infrastructure and Platform Engineering/12 Production Reliability/12.03 - Cloud Infrastructure and Platform Engineering - Alerting and Incident Reconstruction.md>). Recomputed burn rates, matched-cohort abort and recovery gates, and checked the survivor evacuation budget.

### 13 Google Scale Cluster Management

- [x] [13.00 - Cloud Infrastructure and Platform Engineering - Google Scale Cluster Management](<../Revision Library/Cloud Infrastructure and Platform Engineering/13 Google Scale Cluster Management/13.00 - Cloud Infrastructure and Platform Engineering - Google Scale Cluster Management.md>). Verified the historical framing of Borg and Omega and traced the foreground interference question.
- [x] [13.01 - Cloud Infrastructure and Platform Engineering - Borg Jobs and Cells](<../Revision Library/Cloud Infrastructure and Platform Engineering/13 Google Scale Cluster Management/13.01 - Cloud Infrastructure and Platform Engineering - Borg Jobs and Cells.md>). Checked Borg responsibilities against the paper and traced packing versus correlated placement risk.
- [x] [13.02 - Cloud Infrastructure and Platform Engineering - Omega and Concurrent Scheduling](<../Revision Library/Cloud Infrastructure and Platform Engineering/13 Google Scale Cluster Management/13.02 - Cloud Infrastructure and Platform Engineering - Omega and Concurrent Scheduling.md>). Checked Omega's shared-state, optimistic concurrency framing and recomputed conflict attempts. Traced the resource validation boundary.
- [x] [13.03 - Cloud Infrastructure and Platform Engineering - Reclamation and Maintenance](<../Revision Library/Cloud Infrastructure and Platform Engineering/13 Google Scale Cluster Management/13.03 - Cloud Infrastructure and Platform Engineering - Reclamation and Maintenance.md>). Recomputed reclaim budgets and compared gradual versus immediate foreground spikes during maintenance.

### 14 Worked Designs

- [x] [14.00 - Cloud Infrastructure and Platform Engineering - Worked Designs](<../Revision Library/Cloud Infrastructure and Platform Engineering/14 Worked Designs/14.00 - Cloud Infrastructure and Platform Engineering - Worked Designs.md>). Recomputed grant contention, protected capacity and the cost and rollback limits in the independent design.
- [x] [14.01 - Cloud Infrastructure and Platform Engineering - Orchestration and Placement](<../Revision Library/Cloud Infrastructure and Platform Engineering/14 Worked Designs/14.01 - Cloud Infrastructure and Platform Engineering - Orchestration and Placement.md>). Traced scheduler races, slot reactivation, late reports and reservation release after isolation.
- [x] [14.02 - Cloud Infrastructure and Platform Engineering - Autoscaling and Provisioning](<../Revision Library/Cloud Infrastructure and Platform Engineering/14 Worked Designs/14.02 - Cloud Infrastructure and Platform Engineering - Autoscaling and Provisioning.md>). Recomputed immediate capacity, both startup-delay cases and the 2,250-job deficit with a missing launch.
- [x] [14.03 - Cloud Infrastructure and Platform Engineering - Deployment and Fleet Controllers](<../Revision Library/Cloud Infrastructure and Platform Engineering/14 Worked Designs/14.03 - Cloud Infrastructure and Platform Engineering - Deployment and Fleet Controllers.md>). Traced the fifth permit race, report freshness, replay and controller epoch fencing.
- [x] [14.04 - Cloud Infrastructure and Platform Engineering - Discovery and Traffic Distribution](<../Revision Library/Cloud Infrastructure and Platform Engineering/14 Worked Designs/14.04 - Cloud Infrastructure and Platform Engineering - Discovery and Traffic Distribution.md>). Checked even and skewed target capacity, both drain clocks and duplicate membership and completion handling.
- [x] [14.05 - Cloud Infrastructure and Platform Engineering - Tenant Capacity and Regional Failover](<../Revision Library/Cloud Infrastructure and Platform Engineering/14 Worked Designs/14.05 - Cloud Infrastructure and Platform Engineering - Tenant Capacity and Regional Failover.md>). Recomputed regional spare capacity and fair-share deferral. Traced lost reservation replies and transfer authority.
- [x] [14.06 - Cloud Infrastructure and Platform Engineering - When Does Owning Infrastructure Pay](<../Revision Library/Cloud Infrastructure and Platform Engineering/14 Worked Designs/14.06 - Cloud Infrastructure and Platform Engineering - When Does Owning Infrastructure Pay.md>). Verified the reported financial figures against the two dated sources and worked the cash, staffing and recovery gates.

### 15 Incident Retrospectives

- [x] [15.00 - Cloud Infrastructure and Platform Engineering - Incident Retrospectives](<../Revision Library/Cloud Infrastructure and Platform Engineering/15 Incident Retrospectives/15.00 - Cloud Infrastructure and Platform Engineering - Incident Retrospectives.md>). Checked the cold-to-named case navigation and the boundary between an observed restart and inferred causation.
- [x] [15.01 - Cloud Infrastructure and Platform Engineering - Readiness Removes Every Endpoint](<../Revision Library/Cloud Infrastructure and Platform Engineering/15 Incident Retrospectives/15.01 - Cloud Infrastructure and Platform Engineering - Readiness Removes Every Endpoint.md>). Recomputed eight healthy and nine failure-tolerant copies. Traced optional readiness and mandatory authorization separately.
- [x] [15.02 - Cloud Infrastructure and Platform Engineering - The Node Pool Cannot Grow](<../Revision Library/Cloud Infrastructure and Platform Engineering/15 Incident Retrospectives/15.02 - Cloud Infrastructure and Platform Engineering - The Node Pool Cannot Grow.md>). Checked memory-limited placement, four-node requirement and earliest recovery time.
- [x] [15.03 - Cloud Infrastructure and Platform Engineering - Database Saturation During Rollout](<../Revision Library/Cloud Infrastructure and Platform Engineering/15 Incident Retrospectives/15.03 - Cloud Infrastructure and Platform Engineering - Database Saturation During Rollout.md>). Recomputed old, new and retiring session demand and linked the PostgreSQL pool diagnostics.
- [x] [15.04 - Cloud Infrastructure and Platform Engineering - GitOps Reverts a Repair](<../Revision Library/Cloud Infrastructure and Platform Engineering/15 Incident Retrospectives/15.04 - Cloud Infrastructure and Platform Engineering - GitOps Reverts a Repair.md>). Traced stale process configuration versus a second GitOps write and checked the restoration evidence.
- [x] [15.05 - Cloud Infrastructure and Platform Engineering - Failover Overloads the Survivor](<../Revision Library/Cloud Infrastructure and Platform Engineering/15 Incident Retrospectives/15.05 - Cloud Infrastructure and Platform Engineering - Failover Overloads the Survivor.md>). Recomputed uneven traffic, a 60-second queue drain and the combined retry and reserve ceiling.

## SQL and PostgreSQL Engineering · 219 learner notes

### Subject pages

- [x] [00.00 - SQL and PostgreSQL Engineering - Reading Index](<../Revision Library/SQL and PostgreSQL Engineering/00.00 - SQL and PostgreSQL Engineering - Reading Index.md>). Checked the 96 journey chapters, 69 companions and checkout progress entry. Linked the Backend Engineering guide and clarified how to reach the five new cases.
- [x] [00.06 - SQL and PostgreSQL Engineering - Beyond the four journeys](<../Revision Library/SQL and PostgreSQL Engineering/00.06 - SQL and PostgreSQL Engineering - Beyond the four journeys.md>). Checked the 20 concept routes and the collection counts. Clarified the distinction between the 19 advanced cases and five new domains.

### 01 Building Correct Databases

- [x] [01.01 - SQL and PostgreSQL Engineering - From Spreadsheet to Schema](<../Revision Library/SQL and PostgreSQL Engineering/01 Building Correct Databases/01.01 - SQL and PostgreSQL Engineering - From Spreadsheet to Schema.md>). Ran V1 schema, rows and changes on PostgreSQL 17.4. Verified three purchases, four lines and six units.
- [x] [01.02 - SQL and PostgreSQL Engineering - Choosing Data Types](<../Revision Library/SQL and PostgreSQL Engineering/01 Building Correct Databases/01.02 - SQL and PostgreSQL Engineering - Choosing Data Types.md>). Replayed rounding, time zone and NULL examples. Clarified that a historical pending report also excludes orders placed after the cutoff.
- [x] [01.03 - SQL and PostgreSQL Engineering - Normalization](<../Revision Library/SQL and PostgreSQL Engineering/01 Building Correct Databases/01.03 - SQL and PostgreSQL Engineering - Normalization.md>). Ran the V2 migration, added a comparison for headers with no lines and verified no differences.
- [x] [01.04 - SQL and PostgreSQL Engineering - Carts and Product Variants](<../Revision Library/SQL and PostgreSQL Engineering/01 Building Correct Databases/01.04 - SQL and PostgreSQL Engineering - Carts and Product Variants.md>). Used the returned order ID during cart conversion. Ran the successful two-line conversion and verified that an empty cart leaves both cart and orders unchanged.
- [x] [01.05 - SQL and PostgreSQL Engineering - Historical Invoices](<../Revision Library/SQL and PostgreSQL Engineering/01 Building Correct Databases/01.05 - SQL and PostgreSQL Engineering - Historical Invoices.md>). Replayed the price and address changes. Verified the original receipt and unresolved totals remain distinct.
- [x] [01.06 - SQL and PostgreSQL Engineering - Integrity and Deletion](<../Revision Library/SQL and PostgreSQL Engineering/01 Building Correct Databases/01.06 - SQL and PostgreSQL Engineering - Integrity and Deletion.md>). Ran the import triage and new constraints. Confirmed retirement hides the SKU while receipt 104 stays at ₹1,850.
- [x] [01.07 - SQL and PostgreSQL Engineering - Concurrent Registrations](<../Revision Library/SQL and PostgreSQL Engineering/01 Building Correct Databases/01.07 - SQL and PostgreSQL Engineering - Concurrent Registrations.md>). Ran the normalized key claim and replay. Traced the Read Committed visibility and competing unique index cases.
- [x] [01.08 - SQL and PostgreSQL Engineering - Checkout Transactions](<../Revision Library/SQL and PostgreSQL Engineering/01 Building Correct Databases/01.08 - SQL and PostgreSQL Engineering - Checkout Transactions.md>). Ran the V7 rollback and checkout. Verified order 106 survived with one priced line, one pending request and only the original terms eligible for replay.
- [x] [01.09 - SQL and PostgreSQL Engineering - Reserving the Last Unit](<../Revision Library/SQL and PostgreSQL Engineering/01 Building Correct Databases/01.09 - SQL and PostgreSQL Engineering - Reserving the Last Unit.md>). Ran the hold, partial rollback, and cancellation examples. Added a two-session walkthrough and verified the losing update after commit and successful claim after rollback.
- [x] [01.10 - SQL and PostgreSQL Engineering - Finding Recent Orders](<../Revision Library/SQL and PostgreSQL Engineering/01 Building Correct Databases/01.10 - SQL and PostgreSQL Engineering - Finding Recent Orders.md>). Ran both query shapes and the 50,000-row plan probe. Observed the expected index scan and matching IDs.
- [x] [01.11 - SQL and PostgreSQL Engineering - Paginating a Changing Catalogue](<../Revision Library/SQL and PostgreSQL Engineering/01 Building Correct Databases/01.11 - SQL and PostgreSQL Engineering - Paginating a Changing Catalogue.md>). Ran the offset, keyset, look-ahead and changed-sort examples. Verified the repeat and skip boundary.
- [x] [01.12 - SQL and PostgreSQL Engineering - Reconciling Sales Reports](<../Revision Library/SQL and PostgreSQL Engineering/01 Building Correct Databases/01.12 - SQL and PostgreSQL Engineering - Reconciling Sales Reports.md>). Ran the event and receipt reports and added missing-receipt coverage to the known subtotal. Verified ₹51,250 net observed.

### 02 Operating a Growing Database

- [x] [02.01 - SQL and PostgreSQL Engineering - Investigating Slow Order History](<../Revision Library/SQL and PostgreSQL Engineering/02 Operating a Growing Database/02.01 - SQL and PostgreSQL Engineering - Investigating Slow Order History.md>). Replayed the bounded history query and verified five lines from three headers. Reviewed the plan and buffer evidence.
- [x] [02.02 - SQL and PostgreSQL Engineering - Why PostgreSQL Chooses a Scan](<../Revision Library/SQL and PostgreSQL Engineering/02 Operating a Growing Database/02.02 - SQL and PostgreSQL Engineering - Why PostgreSQL Chooses a Scan.md>). Replayed the joint statistics and ANALYZE comparisons. The estimates moved from 20 to 200 for the joint filter and from 217 to 2,000 after the data mix changed.
- [x] [02.03 - SQL and PostgreSQL Engineering - Choosing Indexes for a Workload](<../Revision Library/SQL and PostgreSQL Engineering/02 Operating a Growing Database/02.03 - SQL and PostgreSQL Engineering - Choosing Indexes for a Workload.md>). Added a side-by-side prepared plan comparison. PostgreSQL selected a sequential scan for the generic plan and the partial index for the custom plan. VACUUM reduced heap fetches from 10 to zero.
- [x] [02.04 - SQL and PostgreSQL Engineering - Isolation and Write Skew](<../Revision Library/SQL and PostgreSQL Engineering/02 Operating a Growing Database/02.04 - SQL and PostgreSQL Engineering - Isolation and Write Skew.md>). Replayed the guarded promotion and the concurrent eligibility exercise. Repeatable Read committed both claims. Serializable rejected one with `40001`.
- [x] [02.05 - SQL and PostgreSQL Engineering - Lock Waits and Deadlocks](<../Revision Library/SQL and PostgreSQL Engineering/02 Operating a Growing Database/02.05 - SQL and PostgreSQL Engineering - Lock Waits and Deadlocks.md>). Preserved the reported blocker PID when the activity join has no row. Two opposing row-lock orders reproduced PostgreSQL's deadlock detector.
- [x] [02.06 - SQL and PostgreSQL Engineering - Payment Retries and Reconciliation](<../Revision Library/SQL and PostgreSQL Engineering/02 Operating a Growing Database/02.06 - SQL and PostgreSQL Engineering - Payment Retries and Reconciliation.md>). Matched capture events to capture attempts and reconciled against the confirmed attempt's amount and currency. Replayed duplicate, conflicting and provider-only events.
- [x] [02.07 - SQL and PostgreSQL Engineering - Connection Pool Exhaustion](<../Revision Library/SQL and PostgreSQL Engineering/02 Operating a Growing Database/02.07 - SQL and PostgreSQL Engineering - Connection Pool Exhaustion.md>). Clarified which workers may wait on uncommitted state. Ran the activity query and traced the pool queue separately.
- [x] [02.08 - SQL and PostgreSQL Engineering - Deploying a Required Column](<../Revision Library/SQL and PostgreSQL Engineering/02 Operating a Growing Database/02.08 - SQL and PostgreSQL Engineering - Deploying a Required Column.md>). Replayed the backfill and constraint changes. Verified five populated rows and reviewed the lock queue around the short schema changes.
- [x] [02.09 - SQL and PostgreSQL Engineering - Vacuum and Disk Reuse](<../Revision Library/SQL and PostgreSQL Engineering/02 Operating a Growing Database/02.09 - SQL and PostgreSQL Engineering - Vacuum and Disk Reuse.md>). Replayed the replacement workload. The heap reused existing space for 10,000 rows while the index grew.
- [x] [02.10 - SQL and PostgreSQL Engineering - Reporting Without Slowing Checkout](<../Revision Library/SQL and PostgreSQL Engineering/02 Operating a Growing Database/02.10 - SQL and PostgreSQL Engineering - Reporting Without Slowing Checkout.md>). Replayed the sort spill and both reporting cutoffs. The net totals were ₹51,250 and ₹52,700.
- [x] [02.11 - SQL and PostgreSQL Engineering - Replica Lag and Missing Orders](<../Revision Library/SQL and PostgreSQL Engineering/02 Operating a Growing Database/02.11 - SQL and PostgreSQL Engineering - Replica Lag and Missing Orders.md>). Added a server identity query that works when the lookup is empty. Ran it on the local primary and reviewed the documented physical standby trace.
- [x] [02.12 - SQL and PostgreSQL Engineering - Resumable Overnight Jobs](<../Revision Library/SQL and PostgreSQL Engineering/02 Operating a Growing Database/02.12 - SQL and PostgreSQL Engineering - Resumable Overnight Jobs.md>). Serialized publication with the batch writer. Replayed rollback, resumed through order 106, and published five orders, two unresolved receipts and ₹53,300 known.

### 03 Scaling and Recovery

- [x] [03.01 - SQL and PostgreSQL Engineering - Partitioning and Archive Recovery](<../Revision Library/SQL and PostgreSQL Engineering/03 Scaling and Recovery/03.01 - SQL and PostgreSQL Engineering - Partitioning and Archive Recovery.md>). Replayed all three partition counts, 90 local calendar days, pruning to January, and retrieval after detach.
- [x] [03.02 - SQL and PostgreSQL Engineering - Merchant Isolation and Hot Rows](<../Revision Library/SQL and PostgreSQL Engineering/03 Scaling and Recovery/03.02 - SQL and PostgreSQL Engineering - Merchant Isolation and Hot Rows.md>). Replayed the duplicate listing number, scoped join and restricted role. The role saw one authorized listing and no sales for merchant 22.
- [x] [03.03 - SQL and PostgreSQL Engineering - Sizing the Primary](<../Revision Library/SQL and PostgreSQL Engineering/03 Scaling and Recovery/03.03 - SQL and PostgreSQL Engineering - Sizing the Primary.md>). Added a connection pool exercise. Replayed both payment transaction budgets and recomputed the CPU, WAL, footprint and restore estimates.
- [x] [03.04 - SQL and PostgreSQL Engineering - Choosing a Shard Key](<../Revision Library/SQL and PostgreSQL Engineering/03 Scaling and Recovery/03.04 - SQL and PostgreSQL Engineering - Choosing a Shard Key.md>). Added an executable missing-route comparison. The outer join preserved both participants and ₹55,650 with only one route.
- [x] [03.05 - SQL and PostgreSQL Engineering - Moving a Live Merchant](<../Revision Library/SQL and PostgreSQL Engineering/03 Scaling and Recovery/03.05 - SQL and PostgreSQL Engineering - Moving a Live Merchant.md>). Replayed the eight remapped keys, three scoped reconciliation mismatches and the fence leaving merchant 33 active.
- [x] [03.06 - SQL and PostgreSQL Engineering - Checkout Across Databases](<../Revision Library/SQL and PostgreSQL Engineering/03 Scaling and Recovery/03.06 - SQL and PostgreSQL Engineering - Checkout Across Databases.md>). Added runnable inventory seed statements. Replayed across two databases, including duplicate release and a rejected command replayed after restock.
- [x] [03.07 - SQL and PostgreSQL Engineering - Failover Without Two Writers](<../Revision Library/SQL and PostgreSQL Engineering/03 Scaling and Recovery/03.07 - SQL and PostgreSQL Engineering - Failover Without Two Writers.md>). Ran role and WAL diagnostics on the local primary. Reviewed the recorded physical promotion separately and traced the old-writer, payment and reconnection gates.
- [x] [03.08 - SQL and PostgreSQL Engineering - Recovering Corrupted Receipts](<../Revision Library/SQL and PostgreSQL Engineering/03 Scaling and Recovery/03.08 - SQL and PostgreSQL Engineering - Recovering Corrupted Receipts.md>). Replayed the successful selective repair and the changed-revision rollback. Reviewed the recorded archive restore procedure and its failed first attempt.
- [x] [03.09 - SQL and PostgreSQL Engineering - Migrating to Multiple Shipments](<../Revision Library/SQL and PostgreSQL Engineering/03 Scaling and Recovery/03.09 - SQL and PostgreSQL Engineering - Migrating to Multiple Shipments.md>). Made completion false for an empty item set. Replayed both parcel states, preserved the receipt total, and verified stale updates could not undo the deletion marker.
- [x] [03.10 - SQL and PostgreSQL Engineering - Serving Two Regions](<../Revision Library/SQL and PostgreSQL Engineering/03 Scaling and Recovery/03.10 - SQL and PostgreSQL Engineering - Serving Two Regions.md>). Replayed all four receipt routing decisions and checked the freshness and disconnected-authority examples.
- [x] [03.11 - SQL and PostgreSQL Engineering - Choosing Storage for Chat](<../Revision Library/SQL and PostgreSQL Engineering/03 Scaling and Recovery/03.11 - SQL and PostgreSQL Engineering - Choosing Storage for Chat.md>). Replayed the ordered index plan and both pages across timestamp ties. Checked which conclusions require separate traffic evidence.
- [x] [03.12 - SQL and PostgreSQL Engineering - ShopKart Architecture Review](<../Revision Library/SQL and PostgreSQL Engineering/03 Scaling and Recovery/03.12 - SQL and PostgreSQL Engineering - ShopKart Architecture Review.md>). Scoped the confirmation query to capture attempts. Replayed receipt facts, the ₹53,300 known total, and the bounded refund transitions.

### 04 Company Case Studies

- [x] [04.01 - SQL and PostgreSQL Engineering - Zerodha Order Visibility Incident](<../Revision Library/SQL and PostgreSQL Engineering/04 Company Case Studies/04.01 - SQL and PostgreSQL Engineering - Zerodha Order Visibility Incident.md>). Checked the bulletin and incident report. Clarified the new-order restriction and recorded the two published partial reopening times.
- [x] [04.02 - SQL and PostgreSQL Engineering - Shopify and Failure Isolation](<../Revision Library/SQL and PostgreSQL Engineering/04 Company Case Studies/04.02 - SQL and PostgreSQL Engineering - Shopify and Failure Isolation.md>). Checked the 2015–2016 history, per-request routing and recovery by pod. Clarified what the fictional dashboard knows before it can resolve a route.
- [x] [04.03 - SQL and PostgreSQL Engineering - Stripe Online Migrations](<../Revision Library/SQL and PostgreSQL Engineering/04 Company Case Studies/04.03 - SQL and PostgreSQL Engineering - Stripe Online Migrations.md>). Checked the historical copy, Scientist comparisons, incremental write switch and retirement against Stripe's account. Traced the two-parcel comparison.
- [x] [04.04 - SQL and PostgreSQL Engineering - Discord Message Storage](<../Revision Library/SQL and PostgreSQL Engineering/04 Company Case Studies/04.04 - SQL and PostgreSQL Engineering - Discord Message Storage.md>). Checked partition placement, coalescing, migration estimates, tombstones and reported latency against Discord's account. Traced the stale-edit and rollback exercise.
- [x] [04.05 - SQL and PostgreSQL Engineering - Scaling PostgreSQL at Figma](<../Revision Library/SQL and PostgreSQL Engineering/04 Company Case Studies/04.05 - SQL and PostgreSQL Engineering - Scaling PostgreSQL at Figma.md>). Checked the three Figma articles and recomputed the practice results. Clarified the source traffic budget when cache invalidation fails.

### 05 Incident Investigations

- [x] [05.00 - SQL and PostgreSQL Engineering - Incident Index](<../Revision Library/SQL and PostgreSQL Engineering/05 Incident Investigations/05.00 - SQL and PostgreSQL Engineering - Incident Index.md>). Checked all eight investigations against their owning lessons and the separate incident diaries link. The index distinguishes customer symptoms from the evidence needed to act.

### 06 PostgreSQL Reference

- [x] [06.01 - SQL and PostgreSQL Engineering - Schema Dictionary and Glossary](<../Revision Library/SQL and PostgreSQL Engineering/06 PostgreSQL Reference/06.01 - SQL and PostgreSQL Engineering - Schema Dictionary and Glossary.md>). Replayed V1 through V2 and checked the keys, four lines, six units and ₹104,800 current-price comparison.
- [x] [06.02 - SQL and PostgreSQL Engineering - Checkout Schema and Receipts](<../Revision Library/SQL and PostgreSQL Engineering/06 PostgreSQL Reference/06.02 - SQL and PostgreSQL Engineering - Checkout Schema and Receipts.md>). Replayed the V5 fixture and verified four orders, two unknown amounts, nine units and ₹51,850 known merchandise.
- [x] [06.03 - SQL and PostgreSQL Engineering - Transaction Timelines](<../Revision Library/SQL and PostgreSQL Engineering/06 PostgreSQL Reference/06.03 - SQL and PostgreSQL Engineering - Transaction Timelines.md>). Checked the Read Committed timelines against the registration and reservation walkthroughs and the recent independent-session stock replay. Verified the pending order and one held unit in the beginner fixture.
- [x] [06.04 - SQL and PostgreSQL Engineering - Beginner Schema and Order Lifecycle](<../Revision Library/SQL and PostgreSQL Engineering/06 PostgreSQL Reference/06.04 - SQL and PostgreSQL Engineering - Beginner Schema and Order Lifecycle.md>). Replayed the beginner fixture through V9 and verified five headers, seven positions, ten units and ₹53,300. Checked the ownership diagram and the distinction between order and provider state.
- [x] [06.05 - SQL and PostgreSQL Engineering - Reading Execution Plans](<../Revision Library/SQL and PostgreSQL Engineering/06 PostgreSQL Reference/06.05 - SQL and PostgreSQL Engineering - Reading Execution Plans.md>). Checked plan terminology against the documented limit, joint statistics and covering-index examples and the measured chapter replay.
- [x] [06.06 - SQL and PostgreSQL Engineering - Isolation and Lock Reference](<../Revision Library/SQL and PostgreSQL Engineering/06 PostgreSQL Reference/06.06 - SQL and PostgreSQL Engineering - Isolation and Lock Reference.md>). Checked the isolation matrix and retry boundary against the recent write-skew and deadlock replays. Reviewed the consistent-lock-order evidence.
- [x] [06.07 - SQL and PostgreSQL Engineering - Session and Lock Diagnostics](<../Revision Library/SQL and PostgreSQL Engineering/06 PostgreSQL Reference/06.07 - SQL and PostgreSQL Engineering - Session and Lock Diagnostics.md>). Ran both diagnostic queries on an idle fixture and traced the documented migration wait queue against the owning chapter.
- [x] [06.08 - SQL and PostgreSQL Engineering - Vacuum and Maintenance Decisions](<../Revision Library/SQL and PostgreSQL Engineering/06 PostgreSQL Reference/06.08 - SQL and PostgreSQL Engineering - Vacuum and Maintenance Decisions.md>). Ran the configuration, relation and progress queries. Checked the difference between heap reuse, index growth and progress reporting against the vacuum example.
- [x] [06.09 - SQL and PostgreSQL Engineering - Intermediate Operations Baseline](<../Revision Library/SQL and PostgreSQL Engineering/06 PostgreSQL Reference/06.09 - SQL and PostgreSQL Engineering - Intermediate Operations Baseline.md>). Confirmed five shipping orders, one confirmed payment and rollup run 1 ready at checkpoint 106. Compared the evidence ledger with the owning lessons.
- [x] [06.10 - SQL and PostgreSQL Engineering - Merchant Workload Comparison](<../Revision Library/SQL and PostgreSQL Engineering/06 PostgreSQL Reference/06.10 - SQL and PostgreSQL Engineering - Merchant Workload Comparison.md>). Replayed the throughput rows and recomputed the 7,050-operation burst backlog. Checked the restricted merchant results against the earlier replay.
- [x] [06.11 - SQL and PostgreSQL Engineering - Capacity Worksheet](<../Revision Library/SQL and PostgreSQL Engineering/06 PostgreSQL Reference/06.11 - SQL and PostgreSQL Engineering - Capacity Worksheet.md>). Replayed the resource, burst and restore SQL. Verified 3,429 target transactions/s, 202.50 seconds to drain the five-minute backlog, and 105.51 minutes to restore under the assumptions.
- [x] [06.12 - SQL and PostgreSQL Engineering - Merchant Routing and Ownership](<../Revision Library/SQL and PostgreSQL Engineering/06 PostgreSQL Reference/06.12 - SQL and PostgreSQL Engineering - Merchant Routing and Ownership.md>). Traced the revision 7 to 8 move and repeated command identity against the reconciliation and stale-gate examples. Reviewed the documented concurrent admission lock and reverse-movement gates.

### 07 SQL Query Patterns

- [x] [07.01 - SQL and PostgreSQL Engineering - Reading and Reporting Patterns](<../Revision Library/SQL and PostgreSQL Engineering/07 SQL Query Patterns/07.01 - SQL and PostgreSQL Engineering - Reading and Reporting Patterns.md>). Replayed all five V9 examples and verified header order, cursor, the no-orders account, per-customer amounts and latest-order ranks.
- [x] [07.02 - SQL and PostgreSQL Engineering - Reconciling Provider Events](<../Revision Library/SQL and PostgreSQL Engineering/07 SQL Query Patterns/07.02 - SQL and PostgreSQL Engineering - Reconciling Provider Events.md>). Scoped duplicate charges to captures and matched inbox terms to the immutable attempt. Replayed the V10 outcome, a changed request summary and a mismatching event amount.

### 08 Engineering Decisions

- [x] [08.01 - SQL and PostgreSQL Engineering - Choosing Constraints](<../Revision Library/SQL and PostgreSQL Engineering/08 Engineering Decisions/08.01 - SQL and PostgreSQL Engineering - Choosing Constraints.md>). Verified that the installed address reference blocks deletion. In a rolled-back V9 trial, replacing it with the alternative cleared only the source address ID and preserved the buyer and receipt destination.
- [x] [08.02 - SQL and PostgreSQL Engineering - Choosing Transaction Boundaries](<../Revision Library/SQL and PostgreSQL Engineering/08 Engineering Decisions/08.02 - SQL and PostgreSQL Engineering - Choosing Transaction Boundaries.md>). Traced the complete local boundary against the checkout and reservation lessons, including replay, partial basket rollback and the cutoff before external submission.
- [x] [08.03 - SQL and PostgreSQL Engineering - Index Decision Guide](<../Revision Library/SQL and PostgreSQL Engineering/08 Engineering Decisions/08.03 - SQL and PostgreSQL Engineering - Index Decision Guide.md>). Ran the V9 index inventory and confirmed two unique integrity indexes and the ordered history path. Checked the partial-index and prepared-plan guidance against the chapter replay.
- [x] [08.04 - SQL and PostgreSQL Engineering - Choosing Read Freshness](<../Revision Library/SQL and PostgreSQL Engineering/08 Engineering Decisions/08.04 - SQL and PostgreSQL Engineering - Choosing Read Freshness.md>). Traced the fresh writer lookup, eligible replay snapshot and bounded fallback against the replica and regional lessons. Checked the separate dashboard and finance cutoff promises.
- [x] [08.05 - SQL and PostgreSQL Engineering - Retention and Partition Decisions](<../Revision Library/SQL and PostgreSQL Engineering/08 Engineering Decisions/08.05 - SQL and PostgreSQL Engineering - Retention and Partition Decisions.md>). Checked the retention choices against the partition replay and order 101 archive facts. Traced detach, retrieval and disposal as separate gates.
- [x] [08.06 - SQL and PostgreSQL Engineering - Partial Checkout Recovery](<../Revision Library/SQL and PostgreSQL Engineering/08 Engineering Decisions/08.06 - SQL and PostgreSQL Engineering - Partial Checkout Recovery.md>). Checked the durable outcome matrix against the two-database replay. Confirmed that duplicate release leaves one recovered unit and explored the unresolved charge and hold cases by hand.
- [x] [08.07 - SQL and PostgreSQL Engineering - Recovery and Cutover Checklist](<../Revision Library/SQL and PostgreSQL Engineering/08 Engineering Decisions/08.07 - SQL and PostgreSQL Engineering - Recovery and Cutover Checklist.md>). Traced all three scenarios against the failover, selective repair and shipment exercises. Checked that preserving later order 106 and fencing the former writer are explicit gates.
- [x] [08.08 - SQL and PostgreSQL Engineering - Regional Read and Write Decisions](<../Revision Library/SQL and PostgreSQL Engineering/08 Engineering Decisions/08.08 - SQL and PostgreSQL Engineering - Regional Read and Write Decisions.md>). Recomputed the 16-byte replay gap and 320 ms transport cost. Traced reconnect and unresolved refunds against the region-routing SQL.
- [x] [08.09 - SQL and PostgreSQL Engineering - Storage and Architecture Decisions](<../Revision Library/SQL and PostgreSQL Engineering/08 Engineering Decisions/08.09 - SQL and PostgreSQL Engineering - Storage and Architecture Decisions.md>). Checked the ordered chat query evidence and recomputed the 2,025 MiB backlog and 405-second drain. Traced alternate placement against the same recovery and correctness gates.

### 09 Domain Journeys

- [x] [09.00 - SQL and PostgreSQL Engineering - Domain Journey Roadmap](<../Revision Library/SQL and PostgreSQL Engineering/09 Domain Journeys/09.00 - SQL and PostgreSQL Engineering - Domain Journey Roadmap.md>). Checked the 20 extension batches and the 60 chapter entries across three journeys and the closing comparisons. Clarified how to find schema timelines and handoffs in the four guides.
- [x] [09.01 - SQL and PostgreSQL Engineering - Company Evidence and Review](<../Revision Library/SQL and PostgreSQL Engineering/09 Domain Journeys/09.01 - SQL and PostgreSQL Engineering - Company Evidence and Review.md>). Checked the published evidence links and replaced an inaccessible regional Uber link. Added direct routes from the technique table to worked lessons. Kept the earlier replay record scoped to its original fixtures.

### 10 Fintech

- [x] [10.00 - SQL and PostgreSQL Engineering - Fintech Journey Guide](<../Revision Library/SQL and PostgreSQL Engineering/10 Fintech/10.00 - SQL and PostgreSQL Engineering - Fintech Journey Guide.md>). Checked the complete reading order, schema timeline, incident paths and cumulative handoffs against the ordered F01–F18 replay.
- [x] [10.01 - SQL and PostgreSQL Engineering - Platform books](<../Revision Library/SQL and PostgreSQL Engineering/10 Fintech/10.01 - SQL and PostgreSQL Engineering - Platform books.md>). Replayed C1 and verified the three signed legs, zero residual and zero bank cash before settlement.
- [x] [10.02 - SQL and PostgreSQL Engineering - Posting a balanced journal](<../Revision Library/SQL and PostgreSQL Engineering/10 Fintech/10.02 - SQL and PostgreSQL Engineering - Posting a balanced journal.md>). Made the incomplete, empty and finalized-reference examples fail if the expected rejection does not occur. Replayed the deferred two-leg example and confirmed only C1 remained.
- [x] [10.03 - SQL and PostgreSQL Engineering - Spendable funds](<../Revision Library/SQL and PostgreSQL Engineering/10 Fintech/10.03 - SQL and PostgreSQL Engineering - Spendable funds.md>). Replayed the released entitlement, distinct settlement and withdrawal effects. W1 reserved 60000 paise, W2 affected zero rows and 38000 remained free.
- [x] [10.04 - SQL and PostgreSQL Engineering - Payments stuck in processing](<../Revision Library/SQL and PostgreSQL Engineering/10 Fintech/10.04 - SQL and PostgreSQL Engineering - Payments stuck in processing.md>). Matched the historical journal to the expected merchant credit as well as the provider receivable. The correct op1 accepted and the wrong-beneficiary control changed zero rows.
- [x] [10.05 - SQL and PostgreSQL Engineering - Routing across providers](<../Revision Library/SQL and PostgreSQL Engineering/10 Fintech/10.05 - SQL and PostgreSQL Engineering - Routing across providers.md>). Replayed blocked rerouting, the definitive rejection, both acceptance guards and the single C2 posting. The duplicate scenario counted two provider effects for op1 despite three success observations.
- [x] [10.06 - SQL and PostgreSQL Engineering - Recurring collections](<../Revision Library/SQL and PostgreSQL Engineering/10 Fintech/10.06 - SQL and PostgreSQL Engineering - Recurring collections.md>). Replayed both local calendar periods and the older-unknown dispatch guard. January stayed unknown and February was cancelled.
- [x] [10.07 - SQL and PostgreSQL Engineering - Payout allocation](<../Revision Library/SQL and PostgreSQL Engineering/10 Fintech/10.07 - SQL and PostgreSQL Engineering - Payout allocation.md>). Replayed both allocations and both normal payout confirmations. The extra debit was tracked separately, and repeating the return produced one recovery entry.
- [x] [10.08 - SQL and PostgreSQL Engineering - Reconciling the bank file](<../Revision Library/SQL and PostgreSQL Engineering/10 Fintech/10.08 - SQL and PostgreSQL Engineering - Reconciling the bank file.md>). Preserved linked references with no posted bank leg. Replayed the draft exceptions and the final four matches, and injected a no-bank-link control.
- [x] [10.09 - SQL and PostgreSQL Engineering - Refund after payout](<../Revision Library/SQL and PostgreSQL Engineering/10 Fintech/10.09 - SQL and PostgreSQL Engineering - Refund after payout.md>). Replayed the principal cap, the ₹300 refund and the two dispute endings. The over-limit claim produced no journal and the baseline returned to ₹220 cash.
- [x] [10.10 - SQL and PostgreSQL Engineering - Promotional balances](<../Revision Library/SQL and PostgreSQL Engineering/10 Fintech/10.10 - SQL and PostgreSQL Engineering - Promotional balances.md>). Replayed the insufficient and valid reward allocations. The return restored the two original lots without making expired G1 spendable.
- [x] [10.11 - SQL and PostgreSQL Engineering - Closing the books](<../Revision Library/SQL and PostgreSQL Engineering/10 Fintech/10.11 - SQL and PostgreSQL Engineering - Closing the books.md>). Replayed both January versions, with nine and ten references. The rollback restored the original membership and only L1-return appeared in the revised set.
- [x] [10.12 - SQL and PostgreSQL Engineering - Balanced but wrong](<../Revision Library/SQL and PostgreSQL Engineering/10 Fintech/10.12 - SQL and PostgreSQL Engineering - Balanced but wrong.md>). Replayed the swapped beneficiaries, the missing C5, the cutoff example and the independently matched bank destination. Only UT4 entered review.
- [x] [10.13 - SQL and PostgreSQL Engineering - Currency conversion](<../Revision Library/SQL and PostgreSQL Engineering/10 Fintech/10.13 - SQL and PostgreSQL Engineering - Currency conversion.md>). Replayed the non-finite-rate rejections, the 31/30/31-cent allocation and the balances by currency. The alternate book rolled back.
- [x] [10.14 - SQL and PostgreSQL Engineering - The hot clearing account](<../Revision Library/SQL and PostgreSQL Engineering/10 Fintech/10.14 - SQL and PostgreSQL Engineering - The hot clearing account.md>). Separated setup, the two writer sessions and the observer into runnable blocks. Observed B waiting on A and verified 112000 paise after commit. Replayed the zero-net missing-contribution case.
- [x] [10.15 - SQL and PostgreSQL Engineering - A missing settlement day](<../Revision Library/SQL and PostgreSQL Engineering/10 Fintech/10.15 - SQL and PostgreSQL Engineering - A missing settlement day.md>). Replayed missing D07, the repeated D04 receipt and the final seven movements. Confirmed zero gaps, zero differences and 21000 paise.
- [x] [10.16 - SQL and PostgreSQL Engineering - Migrating a live ledger](<../Revision Library/SQL and PostgreSQL Engineering/10 Fintech/10.16 - SQL and PostgreSQL Engineering - Migrating a live ledger.md>). Required exact H42 resolution evidence on both sides. Replayed a successful migration and changed one request ID while preserving the row count. The altered final gate stayed closed.
- [x] [10.17 - SQL and PostgreSQL Engineering - Rebuilding balances](<../Revision Library/SQL and PostgreSQL Engineering/10 Fintech/10.17 - SQL and PostgreSQL Engineering - Rebuilding balances.md>). Replayed the missing RF1 contribution, clean version publication and independent bank comparison. The display returned to 21000 paise while M9 remained unresolved.
- [x] [10.18 - SQL and PostgreSQL Engineering - Fintech architecture review](<../Revision Library/SQL and PostgreSQL Engineering/10 Fintech/10.18 - SQL and PostgreSQL Engineering - Fintech architecture review.md>). Replayed allocations and the revised 51000-paise trial balance on each side. The February branch released only ₹300 after IN3, permitted one hold and restored the January baseline on rollback.

### 11 Stockbroking

- [x] [11.00 - SQL and PostgreSQL Engineering - Stockbroking Journey](<../Revision Library/SQL and PostgreSQL Engineering/11 Stockbroking/11.00 - SQL and PostgreSQL Engineering - Stockbroking Journey.md>). Checked 18 chapter routes, the schema timeline, incident routes and the separate H, M8 and D4 handoffs against the ordered replay.
- [x] [11.01 - SQL and PostgreSQL Engineering - Instrument identity](<../Revision Library/SQL and PostgreSQL Engineering/11 Stockbroking/11.01 - SQL and PostgreSQL Engineering - Instrument identity.md>). Kept the historical listing visible without an arrival-day symbol. Replayed the rename and removed the arrival mapping in a rolled-back control.
- [x] [11.02 - SQL and PostgreSQL Engineering - Order acknowledgement](<../Revision Library/SQL and PostgreSQL Engineering/11 Stockbroking/11.02 - SQL and PostgreSQL Engineering - Order acknowledgement.md>). Replayed unconfirmed, accepted and rejected orders. Verified the identical request resolves to 9001 and a different quantity fails the intent comparison.
- [x] [11.03 - SQL and PostgreSQL Engineering - Multiple executions](<../Revision Library/SQL and PostgreSQL Engineering/11 Stockbroking/11.03 - SQL and PostgreSQL Engineering - Multiple executions.md>). Replayed the live single fill and the frozen two-fill reconstruction. Confirmed 60 shares cost ₹14,900 with weighted price ₹248.3333.
- [x] [11.04 - SQL and PostgreSQL Engineering - Cancellation in flight](<../Revision Library/SQL and PostgreSQL Engineering/11 Stockbroking/11.04 - SQL and PostgreSQL Engineering - Cancellation in flight.md>). Required a contiguous fill sequence before terminal cancellation. Replayed the late fill and duplicate, then moved T2 after cancellation while keeping quantities equal. The check stayed in reconcile.
- [x] [11.05 - SQL and PostgreSQL Engineering - Amendments and price bands](<../Revision Library/SQL and PostgreSQL Engineering/11 Stockbroking/11.05 - SQL and PostgreSQL Engineering - Amendments and price bands.md>). Replayed the four independent amendments against the historical prefix and checked the allowed-price boundary, tick and already-executed quantity.
- [x] [11.06 - SQL and PostgreSQL Engineering - Reserving buying power](<../Revision Library/SQL and PostgreSQL Engineering/11 Stockbroking/11.06 - SQL and PostgreSQL Engineering - Reserving buying power.md>). Replayed the ₹25,000 reservation, zero-row competing update and ₹10,100 release. Checked rejected non-finite inputs and ₹200 headroom at margin revision 3.
- [x] [11.07 - SQL and PostgreSQL Engineering - Conditional orders](<../Revision Library/SQL and PostgreSQL Engineering/11 Stockbroking/11.07 - SQL and PostgreSQL Engineering - Conditional orders.md>). Replayed the feed gap and one queued child for STOP-21. The acknowledged limit stayed working with zero fills and twenty remaining.
- [x] [11.08 - SQL and PostgreSQL Engineering - Trading positions](<../Revision Library/SQL and PostgreSQL Engineering/11 Stockbroking/11.08 - SQL and PostgreSQL Engineering - Trading positions.md>). Replayed cumulative counts, delivery exposure and the intraday reversal. Verified the hypothetical exposure changes 70, 60 and 70 without adding an original fill.
- [x] [11.09 - SQL and PostgreSQL Engineering - Live profit and loss](<../Revision Library/SQL and PostgreSQL Engineering/11 Stockbroking/11.09 - SQL and PostgreSQL Engineering - Live profit and loss.md>). Replayed stale and refreshed marks, the ₹280 to ₹220 change and the FIFO sale and reversal.
- [x] [11.10 - SQL and PostgreSQL Engineering - Settlement calendar](<../Revision Library/SQL and PostgreSQL Engineering/11 Stockbroking/11.10 - SQL and PostgreSQL Engineering - Settlement calendar.md>). Replayed the calendar correction, separate cash and custody legs and the two frozen 15-share shortages. The later custody receipt closed the current gap.
- [x] [11.11 - SQL and PostgreSQL Engineering - Splits and dividends](<../Revision Library/SQL and PostgreSQL Engineering/11 Stockbroking/11.11 - SQL and PostgreSQL Engineering - Splits and dividends.md>). Replayed eligibility at the exact cutoff, the split and fractional claim cases, and the ₹135 dividend accrual. The original fill amounts were preserved.
- [x] [11.12 - SQL and PostgreSQL Engineering - Contract notes](<../Revision Library/SQL and PostgreSQL Engineering/11 Stockbroking/11.12 - SQL and PostgreSQL Engineering - Contract notes.md>). Kept anomalous local fills in the file comparison when the accepted acknowledgement is missing. Replayed the incomplete file, both statements and the ₹10 bank credit, and verified an unmatched fill still surfaces.
- [x] [11.13 - SQL and PostgreSQL Engineering - Market data ingestion](<../Revision Library/SQL and PostgreSQL Engineering/11 Stockbroking/11.13 - SQL and PostgreSQL Engineering - Market data ingestion.md>). Replayed gap recovery, replayed identity, and the lookup for sequence 105. Ordered BRIN visited 32 lossy blocks; this run chose a sequential scan for permuted data.
- [x] [11.14 - SQL and PostgreSQL Engineering - Historical candles](<../Revision Library/SQL and PostgreSQL Engineering/11 Stockbroking/11.14 - SQL and PostgreSQL Engineering - Historical candles.md>). Bounded the historical observation to the original minute. Replayed the correction from 14 to 19, the empty interval and equal 25-share totals.
- [x] [11.15 - SQL and PostgreSQL Engineering - Opening auction pressure](<../Revision Library/SQL and PostgreSQL Engineering/11 Stockbroking/11.15 - SQL and PostgreSQL Engineering - Opening auction pressure.md>). Separated elapsed time from intake from time after acknowledgement. Replayed the unknown and delayed cases and the 4,000-obligation queue.
- [x] [11.16 - SQL and PostgreSQL Engineering - Venue disconnect](<../Revision Library/SQL and PostgreSQL Engineering/11 Stockbroking/11.16 - SQL and PostgreSQL Engineering - Venue disconnect.md>). Replayed the three conclusive outcomes and D4's unknown expired instruction. Checked the resend and fencing decisions against the fictional venue contract.
- [x] [11.17 - SQL and PostgreSQL Engineering - Restart during a session](<../Revision Library/SQL and PostgreSQL Engineering/11 Stockbroking/11.17 - SQL and PostgreSQL Engineering - Restart during a session.md>). Replayed both observation cuts and the H interleaving. The stale publication changed zero rows; catch-up published 65 exposed, 60 delivered and ₹13,880 free.
- [x] [11.18 - SQL and PostgreSQL Engineering - Broker architecture review](<../Revision Library/SQL and PostgreSQL Engineering/11 Stockbroking/11.18 - SQL and PostgreSQL Engineering - Broker architecture review.md>). Replayed the contradictory venue quantity and zero/one/two row controls. Verified D4 restricts only account 44 after ownership is established; 45 and 46 each reserve ₹1,000.

### 12 Chat

- [x] [12.00 - SQL and PostgreSQL Engineering - Chat journey](<../Revision Library/SQL and PostgreSQL Engineering/12 Chat/12.00 - SQL and PostgreSQL Engineering - Chat journey.md>). Checked the six-batch learning order, incident routes and schema version map. Matched the opening handoff against the send replay and traced the later handoffs to their owning notes.
- [x] [12.01 - SQL and PostgreSQL Engineering - Conversation visibility](<../Revision Library/SQL and PostgreSQL Engineering/12 Chat/12.01 - SQL and PostgreSQL Engineering - Conversation visibility.md>). Replayed the leave and rejoin timeline, including both excluded days and the new eligible day. The restricted role saw only stays 72 and 82 in the role example.
- [x] [12.02 - SQL and PostgreSQL Engineering - Channel order](<../Revision Library/SQL and PostgreSQL Engineering/12 Chat/12.02 - SQL and PostgreSQL Engineering - Channel order.md>). Split the identity exercise by connection. Reproduced the visible ID 2 before A committed, the empty read above 2 afterward, and the complete list containing both IDs. Verified rollback preserves the durable room head.
- [x] [12.03 - SQL and PostgreSQL Engineering - One message after retries](<../Revision Library/SQL and PostgreSQL Engineering/12 Chat/12.03 - SQL and PostgreSQL Engineering - One message after retries.md>). Replayed the lost response and retry. Both calls returned message 42 at position 2 with one durable key. The removed author got the expected unavailable response and the room head stayed at 2.
- [x] [12.04 - SQL and PostgreSQL Engineering - Delivery and read receipts](<../Revision Library/SQL and PostgreSQL Engineering/12 Chat/12.04 - SQL and PostgreSQL Engineering - Delivery and read receipts.md>). Replayed the checkpoint and read-marker updates. Removal between delivery and open left the marker at 1. After rollback the open advanced it to 2 while the phone checkpoint stayed at 1.
- [x] [12.05 - SQL and PostgreSQL Engineering - Unread counts](<../Revision Library/SQL and PostgreSQL Engineering/12 Chat/12.05 - SQL and PostgreSQL Engineering - Unread counts.md>). Replayed the five-position discrepancy, the single eligible M46 and the repair to badge 1 at head 7. Checked that mute and withdrawal have separate effects.
- [x] [12.06 - SQL and PostgreSQL Engineering - Threads and reactions](<../Revision Library/SQL and PostgreSQL Engineering/12 Chat/12.06 - SQL and PostgreSQL Engineering - Threads and reactions.md>). Replayed the deleted-parent placeholder and visible reply. The repeated reaction left one participant. Checked the path and depth bounds against the proposed immutable parent rule.
- [x] [12.07 - SQL and PostgreSQL Engineering - Edits and deletion](<../Revision Library/SQL and PostgreSQL Engineering/12 Chat/12.07 - SQL and PostgreSQL Engineering - Edits and deletion.md>). Guarded removal and deletion on the expected room and target, and used the allocated position. Replayed edit 8, removal 9 and deletion 10. Stale head and stale revision controls each left ten events.
- [x] [12.08 - SQL and PostgreSQL Engineering - Offline synchronization](<../Revision Library/SQL and PostgreSQL Engineering/12 Chat/12.08 - SQL and PostgreSQL Engineering - Offline synchronization.md>). Replayed the expired and revoked cursor decisions, the staged crash and the rejoin. Ana installed 43, 44 and 46 at position 10; both Dev stages cleared and the new stay had zero earlier messages.
- [x] [12.09 - SQL and PostgreSQL Engineering - Presence and typing](<../Revision Library/SQL and PostgreSQL Engineering/12 Chat/12.09 - SQL and PostgreSQL Engineering - Presence and typing.md>). Displayed the fixed sample times in UTC. Replayed the expired typing signal, two active devices at 10:00:06 and generation 10 surviving the old disconnect.
- [x] [12.10 - SQL and PostgreSQL Engineering - Blocking and reporting](<../Revision Library/SQL and PostgreSQL Engineering/12 Chat/12.10 - SQL and PostgreSQL Engineering - Blocking and reporting.md>). Replayed the withdrawal of the old reader grants, M47 suppression and restricted report 501. Checked the handoff distinction between admission, provider acceptance and later disclosure.
- [x] [12.11 - SQL and PostgreSQL Engineering - Attachments and privacy](<../Revision Library/SQL and PostgreSQL Engineering/12 Chat/12.11 - SQL and PostgreSQL Engineering - Attachments and privacy.md>). Replayed attachment access, pending object cleanup and device outcomes. Kept requests with missing stays in the result as explicit denials and verified the six-case decision table.
- [x] [12.12 - SQL and PostgreSQL Engineering - Message search](<../Revision Library/SQL and PostgreSQL Engineering/12 Chat/12.12 - SQL and PostgreSQL Engineering - Message search.md>). Separated the both-word diagnostic from the actual either-word search. Replayed the sole permitted board result, the scoped top five and both orders of duplicate edit and removal delivery.
- [x] [12.13 - SQL and PostgreSQL Engineering - Celebrity channels](<../Revision Library/SQL and PostgreSQL Engineering/12 Chat/12.13 - SQL and PostgreSQL Engineering - Celebrity channels.md>). Replayed the capacity calculation and the private broadcast. The old badge counted one for Dev, the block-aware count returned zero, and Ira still had one eligible announcement.
- [x] [12.14 - SQL and PostgreSQL Engineering - Notification storms](<../Revision Library/SQL and PostgreSQL Engineering/12 Chat/12.14 - SQL and PostgreSQL Engineering - Notification storms.md>). Replayed the one-alert dispatch, delayed acknowledgement, six-token outcomes and exact deadline boundary. Clarified how to preserve provider acceptance evidence without reversing a suppression decision.
- [x] [12.15 - SQL and PostgreSQL Engineering - Disappearing messages](<../Revision Library/SQL and PostgreSQL Engineering/12 Chat/12.15 - SQL and PostgreSQL Engineering - Disappearing messages.md>). Guarded the terminal transition on expiry, room head and message revision. An early run left head 1 and the object linked. At the deadline visibility was already denied; cleanup later produced terminal revision 2 and object state deleting.
- [x] [12.16 - SQL and PostgreSQL Engineering - Restoring deleted history safely](<../Revision Library/SQL and PostgreSQL Engineering/12 Chat/12.16 - SQL and PostgreSQL Engineering - Restoring deleted history safely.md>). Replayed the missing M45 withdrawal, two wrong-target controls and the repaired isolated snapshot. Ana retained three bodies and Dev retained none.
- [x] [12.17 - SQL and PostgreSQL Engineering - A region rejoins](<../Revision Library/SQL and PostgreSQL Engineering/12 Chat/12.17 - SQL and PostgreSQL Engineering - A region rejoins.md>). Added a post-installation comparison of gateway and authoritative decisions. Replayed the lagging policy watermark and verified both sources denied Dev after the catch-up.
- [x] [12.18 - SQL and PostgreSQL Engineering - Chat architecture review](<../Revision Library/SQL and PostgreSQL Engineering/12 Chat/12.18 - SQL and PostgreSQL Engineering - Chat architecture review.md>). Replayed the final visibility matrix, newer invalid revision, lost tombstone and stale search record. Verified ordinary visibility for Ana only, terminal revisions for 42, 45 and 48 and three superseded bodies removed.

### 13 Cross-domain Decisions

- [x] [13.00 - SQL and PostgreSQL Engineering - Cross-domain Reading Guide](<../Revision Library/SQL and PostgreSQL Engineering/13 Cross-domain Decisions/13.00 - SQL and PostgreSQL Engineering - Cross-domain Reading Guide.md>). Linked each symptom to the next comparison and distinguished provider-scoped references.
- [x] [13.01 - SQL and PostgreSQL Engineering - The same five seconds](<../Revision Library/SQL and PostgreSQL Engineering/13 Cross-domain Decisions/13.01 - SQL and PostgreSQL Engineering - The same five seconds.md>). Replayed nine routing decisions, including commit authority and protected message bodies.
- [x] [13.02 - SQL and PostgreSQL Engineering - One retry and four outcomes](<../Revision Library/SQL and PostgreSQL Engineering/13 Cross-domain Decisions/13.02 - SQL and PostgreSQL Engineering - One retry and four outcomes.md>). Replayed equal retries and changed retries. A repeated transfer ID with different units produced no authoritative outcome.
- [x] [13.03 - SQL and PostgreSQL Engineering - Flash sales and hot partitions](<../Revision Library/SQL and PostgreSQL Engineering/13 Cross-domain Decisions/13.03 - SQL and PostgreSQL Engineering - Flash sales and hot partitions.md>). Checked that excess demand adds 12,000 requests to the queue in 30 seconds and linked the production evidence.
- [x] [13.04 - SQL and PostgreSQL Engineering - Choosing ownership boundaries](<../Revision Library/SQL and PostgreSQL Engineering/13 Cross-domain Decisions/13.04 - SQL and PostgreSQL Engineering - Choosing ownership boundaries.md>). Replayed owner routing. A missing assignment for merchant 33 remains visible in the result.
- [x] [13.05 - SQL and PostgreSQL Engineering - Migrating and recovering live systems](<../Revision Library/SQL and PostgreSQL Engineering/13 Cross-domain Decisions/13.05 - SQL and PostgreSQL Engineering - Migrating and recovering live systems.md>). Confirmed equal row counts can hide four mismatches and checked the migration and recovery handoffs.
- [x] [13.06 - SQL and PostgreSQL Engineering - The final engineering review](<../Revision Library/SQL and PostgreSQL Engineering/13 Cross-domain Decisions/13.06 - SQL and PostgreSQL Engineering - The final engineering review.md>). Replayed the recovery comparison. The broker case cannot drain while backlog is increasing.

### 14 Concept Revision

- [x] [14.00 - SQL and PostgreSQL Engineering - Concept Revision Index](<../Revision Library/SQL and PostgreSQL Engineering/14 Concept Revision/14.00 - SQL and PostgreSQL Engineering - Concept Revision Index.md>). Checked the reading routes into the five concept chapters and the worked example directory.
- [x] [14.01 - SQL and PostgreSQL Engineering - Data Modelling and Integrity](<../Revision Library/SQL and PostgreSQL Engineering/14 Concept Revision/14.01 - SQL and PostgreSQL Engineering - Data Modelling and Integrity.md>). Matched schema, constraints, history and amount examples to their source headings.
- [x] [14.02 - SQL and PostgreSQL Engineering - Queries and Performance](<../Revision Library/SQL and PostgreSQL Engineering/14 Concept Revision/14.02 - SQL and PostgreSQL Engineering - Queries and Performance.md>). Checked plan and query routes, including evidence for pagination and access paths.
- [x] [14.03 - SQL and PostgreSQL Engineering - Transactions and Concurrency](<../Revision Library/SQL and PostgreSQL Engineering/14 Concept Revision/14.03 - SQL and PostgreSQL Engineering - Transactions and Concurrency.md>). Checked retry, lock, transaction and isolation routes against their competing-session examples.
- [x] [14.04 - SQL and PostgreSQL Engineering - Operations and Data Pipelines](<../Revision Library/SQL and PostgreSQL Engineering/14 Concept Revision/14.04 - SQL and PostgreSQL Engineering - Operations and Data Pipelines.md>). Clarified the write fence and replay order before reversing a migration.
- [x] [14.05 - SQL and PostgreSQL Engineering - Scale and Recovery](<../Revision Library/SQL and PostgreSQL Engineering/14 Concept Revision/14.05 - SQL and PostgreSQL Engineering - Scale and Recovery.md>). Checked the scaling, replication, recovery and storage routes against their source headings.
- [x] [14.06 - SQL and PostgreSQL Engineering - Find a worked example](<../Revision Library/SQL and PostgreSQL Engineering/14 Concept Revision/14.06 - SQL and PostgreSQL Engineering - Find a worked example.md>). Added direct examples for missing bank evidence, guarded cleanup and policy catch-up.

### 15 Decision Handbook

- [x] [15.00 - SQL and PostgreSQL Engineering - SQL Engineering Decision Handbook](<../Revision Library/SQL and PostgreSQL Engineering/15 Decision Handbook/15.00 - SQL and PostgreSQL Engineering - SQL Engineering Decision Handbook.md>). Reviewed all 15 lesson routes and the distinction between fictional design assumptions and measured evidence.
- [x] [15.01 - SQL and PostgreSQL Engineering - Normalization and historical snapshots](<../Revision Library/SQL and PostgreSQL Engineering/15 Decision Handbook/15.01 - SQL and PostgreSQL Engineering - Normalization and historical snapshots.md>). Ran the generated amount example. The purchase retains its captured title and produces 160000 paise for two units.
- [x] [15.02 - SQL and PostgreSQL Engineering - Natural keys, surrogate keys and UUIDs](<../Revision Library/SQL and PostgreSQL Engineering/15 Decision Handbook/15.02 - SQL and PostgreSQL Engineering - Natural keys, surrogate keys and UUIDs.md>). Replayed equal and changed retries under the same account and confirmed the same command ID works under a different account.
- [x] [15.03 - SQL and PostgreSQL Engineering - Database constraints and application validation](<../Revision Library/SQL and PostgreSQL Engineering/15 Decision Handbook/15.03 - SQL and PostgreSQL Engineering - Database constraints and application validation.md>). Made both ownership checks executable. Verified each rejects its own invalid pair and that the correct pair succeeds.
- [x] [15.04 - SQL and PostgreSQL Engineering - JSONB and relational tables](<../Revision Library/SQL and PostgreSQL Engineering/15 Decision Handbook/15.04 - SQL and PostgreSQL Engineering - JSONB and relational tables.md>). Ran the schema and filter. An absent key is accepted, JSON null is rejected and the text filter returns only the linear switch.
- [x] [15.05 - SQL and PostgreSQL Engineering - Single-column, composite and specialized indexes](<../Revision Library/SQL and PostgreSQL Engineering/15 Decision Handbook/15.05 - SQL and PostgreSQL Engineering - Single-column, composite and specialized indexes.md>). Ran the covering index example against 20,000 rows. The ordered plan returns 20 rows without a sort and still performs heap checks on recently loaded pages.
- [x] [15.06 - SQL and PostgreSQL Engineering - Optimistic and pessimistic locking](<../Revision Library/SQL and PostgreSQL Engineering/15 Decision Handbook/15.06 - SQL and PostgreSQL Engineering - Optimistic and pessimistic locking.md>). Ran the guarded stock update. The first request reserved the only unit, and exhausted stock and negative demand produced zero updated rows.
- [x] [15.07 - SQL and PostgreSQL Engineering - Choosing a transaction isolation level](<../Revision Library/SQL and PostgreSQL Engineering/15 Decision Handbook/15.07 - SQL and PostgreSQL Engineering - Choosing a transaction isolation level.md>). Replayed the guarded owner-row pattern. The first desk closed and the last stayed open. Compared the concurrent schedule with the earlier write-skew walkthrough.
- [x] [15.08 - SQL and PostgreSQL Engineering - Local transactions, two-phase commit and sagas](<../Revision Library/SQL and PostgreSQL Engineering/15 Decision Handbook/15.08 - SQL and PostgreSQL Engineering - Local transactions, two-phase commit and sagas.md>). Ran the prepared-transaction query and walked the timeout, refusal and late-acceptance paths against the linked checkout case.
- [x] [15.09 - SQL and PostgreSQL Engineering - Synchronous writes and asynchronous processing](<../Revision Library/SQL and PostgreSQL Engineering/15 Decision Handbook/15.09 - SQL and PostgreSQL Engineering - Synchronous writes and asynchronous processing.md>). Persisted the accepted stream position in the same transaction as the message and outbox. Manual rollback removed both records.
- [x] [15.10 - SQL and PostgreSQL Engineering - Live queries, materialized views and caches](<../Revision Library/SQL and PostgreSQL Engineering/15 Decision Handbook/15.10 - SQL and PostgreSQL Engineering - Live queries, materialized views and caches.md>). Observed a late sale remain absent from the materialized view until concurrent refresh advanced it from 1000000 to 1050000 paise.
- [x] [15.11 - SQL and PostgreSQL Engineering - Offset, keyset and snapshot pagination](<../Revision Library/SQL and PostgreSQL Engineering/15 Decision Handbook/15.11 - SQL and PostgreSQL Engineering - Offset, keyset and snapshot pagination.md>). Ran the timestamp-plus-ID cursor. It returned 52 and 51, including the corrected value, so it did not stand in for a frozen export.
- [x] [15.12 - SQL and PostgreSQL Engineering - Scaling up, read replicas and caching](<../Revision Library/SQL and PostgreSQL Engineering/15 Decision Handbook/15.12 - SQL and PostgreSQL Engineering - Scaling up, read replicas and caching.md>). Checked the load arithmetic and ran the writer position query. The standby predicate correctly returned false on the writer. Compared reader eligibility with the existing standby walkthrough.
- [x] [15.13 - SQL and PostgreSQL Engineering - Partitioning, sharding and separate databases](<../Revision Library/SQL and PostgreSQL Engineering/15 Decision Handbook/15.13 - SQL and PostgreSQL Engineering - Partitioning, sharding and separate databases.md>). Used two date partitions to confirm the same order ID could exist on different days and the January filter scanned only January.
- [x] [15.14 - SQL and PostgreSQL Engineering - Soft deletion, hard deletion and archival](<../Revision Library/SQL and PostgreSQL Engineering/15 Decision Handbook/15.14 - SQL and PostgreSQL Engineering - Soft deletion, hard deletion and archival.md>). Replayed expected revision 6 twice. Only the first removal advanced message 42 to revision 7.
- [x] [15.15 - SQL and PostgreSQL Engineering - PostgreSQL, NoSQL and specialized stores](<../Revision Library/SQL and PostgreSQL Engineering/15 Decision Handbook/15.15 - SQL and PostgreSQL Engineering - PostgreSQL, NoSQL and specialized stores.md>). Replayed the projection. Message 42 stayed removed at revision 3 and the live control advanced to revision 2.

### 16 Production Incident Diaries

- [x] [16.00 - SQL and PostgreSQL Engineering - Production Incident Diaries](<../Revision Library/SQL and PostgreSQL Engineering/16 Production Incident Diaries/16.00 - SQL and PostgreSQL Engineering - Production Incident Diaries.md>). Checked the six reading routes and how they connect to the symptom index and internals collection.
- [x] [16.01 - SQL and PostgreSQL Engineering - An index build stalls behind an old snapshot](<../Revision Library/SQL and PostgreSQL Engineering/16 Production Incident Diaries/16.01 - SQL and PostgreSQL Engineering - An index build stalls behind an old snapshot.md>). Observed the concurrent index build identify the idle Repeatable Read export as its locker. After the export committed, the index was ready and valid.
- [x] [16.02 - SQL and PostgreSQL Engineering - The replication consumer that filled the disk](<../Revision Library/SQL and PostgreSQL Engineering/16 Production Incident Diaries/16.02 - SQL and PostgreSQL Engineering - The replication consumer that filled the disk.md>). Ran the inventory query on a temporary physical slot and checked the difference between restart distance and filesystem usage. Recalculated both reserve windows.
- [x] [16.03 - SQL and PostgreSQL Engineering - A payout retry after an unknown result](<../Revision Library/SQL and PostgreSQL Engineering/16 Production Incident Diaries/16.03 - SQL and PostgreSQL Engineering - A payout retry after an unknown result.md>). Replayed both extracts. Duplicate B counted as one movement for 60000 paise. Adding A produced two movements for 120000 paise.
- [x] [16.04 - SQL and PostgreSQL Engineering - The opening auction backlog](<../Revision Library/SQL and PostgreSQL Engineering/16 Production Incident Diaries/16.04 - SQL and PostgreSQL Engineering - The opening auction backlog.md>). Replayed missing, unknown and undisplayed observations. Duplicate acknowledgement and an event in another session did not inflate the counts.
- [x] [16.05 - SQL and PostgreSQL Engineering - A deleted message returns in search](<../Revision Library/SQL and PostgreSQL Engineering/16 Production Incident Diaries/16.05 - SQL and PostgreSQL Engineering - A deleted message returns in search.md>). Replayed both stale candidates. The diagnostic retained the result for message 52 after its source row had been purged.
- [x] [16.06 - SQL and PostgreSQL Engineering - A recovery that passed the wrong check](<../Revision Library/SQL and PostgreSQL Engineering/16 Production Incident Diaries/16.06 - SQL and PostgreSQL Engineering - A recovery that passed the wrong check.md>). Added buyer identity to both sides of the comparison. The product-only and buyer-only swaps each produced four differences. The repaired copy produced none.

### 17 PostgreSQL Internals

- [x] [17.00 - SQL and PostgreSQL Engineering - PostgreSQL Internals](<../Revision Library/SQL and PostgreSQL Engineering/17 PostgreSQL Internals/17.00 - SQL and PostgreSQL Engineering - PostgreSQL Internals.md>). Checked the six reading routes from stored row layout to crash recovery.
- [x] [17.01 - SQL and PostgreSQL Engineering - Heap pages and oversized values](<../Revision Library/SQL and PostgreSQL Engineering/17 PostgreSQL Internals/17.01 - SQL and PostgreSQL Engineering - Heap pages and oversized values.md>). Replayed both projections. Each scanned one heap buffer and returned 30 rows. The wide result serialized 3001 kB and added 450 local buffer hits.
- [x] [17.02 - SQL and PostgreSQL Engineering - Snapshots and tuple visibility](<../Revision Library/SQL and PostgreSQL Engineering/17 PostgreSQL Internals/17.02 - SQL and PostgreSQL Engineering - Snapshots and tuple visibility.md>). Used two readers and a writer on the same primary. Read Committed saw the new state and changed zero rows. Repeatable Read kept the old state and failed on the guarded write.
- [x] [17.03 - SQL and PostgreSQL Engineering - HOT updates and vacuum horizons](<../Revision Library/SQL and PostgreSQL Engineering/17 PostgreSQL Internals/17.03 - SQL and PostgreSQL Engineering - HOT updates and vacuum horizons.md>). Observed 692 HOT updates out of 1000 before indexing last_seen_at and no additional HOT updates in the next 1000 after including it.
- [x] [17.04 - SQL and PostgreSQL Engineering - B-trees and index-only reads](<../Revision Library/SQL and PostgreSQL Engineering/17 PostgreSQL Internals/17.04 - SQL and PostgreSQL Engineering - B-trees and index-only reads.md>). Ran the same index-only plan before and after vacuum. It kept 20 results while heap fetches fell from 20 to zero.
- [x] [17.05 - SQL and PostgreSQL Engineering - Planner statistics and prepared queries](<../Revision Library/SQL and PostgreSQL Engineering/17 PostgreSQL Internals/17.05 - SQL and PostgreSQL Engineering - Planner statistics and prepared queries.md>). Reproduced the forced custom sequential scan estimating 50000 rows and forced generic index scan estimating two. Checked the driver threshold independently of plan selection.
- [x] [17.06 - SQL and PostgreSQL Engineering - WAL, checkpoints and durable commits](<../Revision Library/SQL and PostgreSQL Engineering/17 PostgreSQL Internals/17.06 - SQL and PostgreSQL Engineering - WAL, checkpoints and durable commits.md>). Ran the WAL and checkpoint queries and checked the example generation and replay deficit arithmetic.

### 18 Spring Boot and Hibernate

- [x] [18.00 - SQL and PostgreSQL Engineering - Spring Boot, Hibernate and PostgreSQL](<../Revision Library/SQL and PostgreSQL Engineering/18 Spring Boot and Hibernate/18.00 - SQL and PostgreSQL Engineering - Spring Boot, Hibernate and PostgreSQL.md>). Checked the six reading routes and the assumptions about Spring, Hibernate and transaction configuration.
- [x] [18.01 - SQL and PostgreSQL Engineering - Where a service transaction starts](<../Revision Library/SQL and PostgreSQL Engineering/18 Spring Boot and Hibernate/18.01 - SQL and PostgreSQL Engineering - Where a service transaction starts.md>). Traced self-invocation and separate writer beans against Spring's proxy rules and the linked committed-row observations.
- [x] [18.02 - SQL and PostgreSQL Engineering - Flush, dirty checking and bulk updates](<../Revision Library/SQL and PostgreSQL Engineering/18 Spring Boot and Hibernate/18.02 - SQL and PostgreSQL Engineering - Flush, dirty checking and bulk updates.md>). Reviewed the deliberately stale managed instance, version increment and independent committed read against the referenced persistence and visibility examples.
- [x] [18.03 - SQL and PostgreSQL Engineering - Fetching a complete page of orders](<../Revision Library/SQL and PostgreSQL Engineering/18 Spring Boot and Hibernate/18.03 - SQL and PostgreSQL Engineering - Fetching a complete page of orders.md>). Ran the timed-key cursor with 30 tied rows and a separate customer's order. It produced 21 eligible IDs and loaded children only for the two selected IDs.
- [x] [18.04 - SQL and PostgreSQL Engineering - Version conflicts and transaction retries](<../Revision Library/SQL and PostgreSQL Engineering/18 Spring Boot and Hibernate/18.04 - SQL and PostgreSQL Engineering - Version conflicts and transaction retries.md>). Walked the two conflict windows and retry choices against the documented two-entity-manager result and the Chat revision exercise.
- [x] [18.05 - SQL and PostgreSQL Engineering - Propagation and connection pool starvation](<../Revision Library/SQL and PostgreSQL Engineering/18 Spring Boot and Hibernate/18.05 - SQL and PostgreSQL Engineering - Propagation and connection pool starvation.md>). Ran the backend inventory and checked the nested-borrow scenario against Spring's propagation guidance and the linked two-slot pool observation.
- [x] [18.06 - SQL and PostgreSQL Engineering - After-commit listeners and durable delivery](<../Revision Library/SQL and PostgreSQL Engineering/18 Spring Boot and Hibernate/18.06 - SQL and PostgreSQL Engineering - After-commit listeners and durable delivery.md>). Replayed the outbox claim. It picked the due ready item once and left the future item and expired sending lease for their separate paths.

### 19 Real Company Architecture Studies

- [x] [19.00 - SQL and PostgreSQL Engineering - Real Company Architecture Studies](<../Revision Library/SQL and PostgreSQL Engineering/19 Real Company Architecture Studies/19.00 - SQL and PostgreSQL Engineering - Real Company Architecture Studies.md>). Reviewed all six study routes and checked that the company accounts and teaching scenarios are identified separately.
- [x] [19.01 - SQL and PostgreSQL Engineering - GitHub and divergent writes](<../Revision Library/SQL and PostgreSQL Engineering/19 Real Company Architecture Studies/19.01 - SQL and PostgreSQL Engineering - GitHub and divergent writes.md>). Checked the October 2018 account and replayed the two-log comparison. It identified both the disputed position and, in a separate comparison, the one-sided event.
- [x] [19.02 - SQL and PostgreSQL Engineering - GitLab and the recovery gap](<../Revision Library/SQL and PostgreSQL Engineering/19 Real Company Architecture Studies/19.02 - SQL and PostgreSQL Engineering - GitLab and the recovery gap.md>). Checked the published backup failure and replayed the equal-total case. It exposed the incorrect effect, the missing effect and the extra restored identity.
- [x] [19.03 - SQL and PostgreSQL Engineering - Slack and the migration to Vitess](<../Revision Library/SQL and PostgreSQL Engineering/19 Real Company Architecture Studies/19.03 - SQL and PostgreSQL Engineering - Slack and the migration to Vitess.md>). Checked the published migration measure and replayed the skewed rooms. Equal room counts hid a 9000-to-1000 write split.
- [x] [19.04 - SQL and PostgreSQL Engineering - Notion and a sharded workspace](<../Revision Library/SQL and PostgreSQL Engineering/19 Real Company Architecture Studies/19.04 - SQL and PostgreSQL Engineering - Notion and a sharded workspace.md>). Checked the publication's physical and logical shard counts. Replayed revision 9 before historical 8 and confirmed a late 9 did not replace removal 10.
- [x] [19.05 - SQL and PostgreSQL Engineering - Uber and the cost of secondary indexes](<../Revision Library/SQL and PostgreSQL Engineering/19 Real Company Architecture Studies/19.05 - SQL and PostgreSQL Engineering - Uber and the cost of secondary indexes.md>). Checked the historical index comparison and its PostgreSQL 17 qualification. Ran the statistics query and compared it with the measured HOT update control.
- [x] [19.06 - SQL and PostgreSQL Engineering - Cloudflare and a control plane outage](<../Revision Library/SQL and PostgreSQL Engineering/19 Real Company Architecture Studies/19.06 - SQL and PostgreSQL Engineering - Cloudflare and a control plane outage.md>). Checked the published recovery stages. Replayed the policy check and confirmed catch-up for room 7 still leaves room 9 ineligible.

### 20 Database Architecture Evolution

- [x] [20.00 - SQL and PostgreSQL Engineering - Database Architecture Evolution](<../Revision Library/SQL and PostgreSQL Engineering/20 Database Architecture Evolution/20.00 - SQL and PostgreSQL Engineering - Database Architecture Evolution.md>). Checked all six routes and added the forward link to Advanced SQL and PostgreSQL.
- [x] [20.01 - SQL and PostgreSQL Engineering - ShopKart from one store to a marketplace](<../Revision Library/SQL and PostgreSQL Engineering/20 Database Architecture Evolution/20.01 - SQL and PostgreSQL Engineering - ShopKart from one store to a marketplace.md>). Replayed both stages. Two shipped units moved out of transit but stayed in dispatched totals. The unshipped line stayed visible.
- [x] [20.02 - SQL and PostgreSQL Engineering - Fintech from collections to an independent ledger](<../Revision Library/SQL and PostgreSQL Engineering/20 Database Architecture Evolution/20.02 - SQL and PostgreSQL Engineering - Fintech from collections to an independent ledger.md>). Replayed the correct, empty and wrong-beneficiary journals. The last two remained visible despite passing a naive nonzero-sum filter.
- [x] [20.03 - SQL and PostgreSQL Engineering - Harbour from order entry to opening bell](<../Revision Library/SQL and PostgreSQL Engineering/20 Database Architecture Evolution/20.03 - SQL and PostgreSQL Engineering - Harbour from order entry to opening bell.md>). Checked the live hold of 1500000 paise, the 8000 paise price improvement and the full release only after final cancellation.
- [x] [20.04 - SQL and PostgreSQL Engineering - Relay from a small room to a global channel](<../Revision Library/SQL and PostgreSQL Engineering/20 Database Architecture Evolution/20.04 - SQL and PostgreSQL Engineering - Relay from a small room to a global channel.md>). Replayed the isolated room append at position 11 and reviewed the audience and policy boundaries.
- [x] [20.05 - SQL and PostgreSQL Engineering - Moving one tenant while writes continue](<../Revision Library/SQL and PostgreSQL Engineering/20 Database Architecture Evolution/20.05 - SQL and PostgreSQL Engineering - Moving one tenant while writes continue.md>). Replayed the closed source gate and the already-sent refund. The same provider receipt confirmed the operation only once.
- [x] [20.06 - SQL and PostgreSQL Engineering - Four architectures under one recovery budget](<../Revision Library/SQL and PostgreSQL Engineering/20 Database Architecture Evolution/20.06 - SQL and PostgreSQL Engineering - Four architectures under one recovery budget.md>). Replayed all three schedules. The planned checks fit, the early chat check overlaps, and the slower link takes 31.25 minutes.

### 21 Advanced SQL and PostgreSQL

- [x] [21.00 - SQL and PostgreSQL Engineering - Advanced SQL and PostgreSQL](<../Revision Library/SQL and PostgreSQL Engineering/21 Advanced SQL and PostgreSQL/21.00 - SQL and PostgreSQL Engineering - Advanced SQL and PostgreSQL.md>). Checked the six investigation routes and their evidence and environment assumptions.
- [x] [21.01 - SQL and PostgreSQL Engineering - Join execution](<../Revision Library/SQL and PostgreSQL Engineering/21 Advanced SQL and PostgreSQL/21.01 - SQL and PostgreSQL Engineering - Join execution.md>). Replayed four plans, including the hash spill and ordered merge. Verified line totals at each of the three scopes.
- [x] [21.02 - SQL and PostgreSQL Engineering - Windows and time](<../Revision Library/SQL and PostgreSQL Engineering/21 Advanced SQL and PostgreSQL/21.02 - SQL and PostgreSQL Engineering - Windows and time.md>). Replayed tied print frames, the corrected candle and the two missing coverage intervals.
- [x] [21.03 - SQL and PostgreSQL Engineering - Query rewriting](<../Revision Library/SQL and PostgreSQL Engineering/21 Advanced SQL and PostgreSQL/21.03 - SQL and PostgreSQL Engineering - Query rewriting.md>). Replayed all four lookup forms. Checked missing and tied winners, and the child scan expanding from 91 to 180000 entries.
- [x] [21.04 - SQL and PostgreSQL Engineering - Reporting at scale](<../Revision Library/SQL and PostgreSQL Engineering/21 Advanced SQL and PostgreSQL/21.04 - SQL and PostgreSQL Engineering - Reporting at scale.md>). Replayed currency totals, both percentile definitions, both time windows and the spill removal at higher transaction-local memory.
- [x] [21.05 - SQL and PostgreSQL Engineering - Memory and storage reads](<../Revision Library/SQL and PostgreSQL Engineering/21 Advanced SQL and PostgreSQL/21.05 - SQL and PostgreSQL Engineering - Memory and storage reads.md>). Replayed the aggregate, shared-buffer scan, I/O statistics query and checkpoint sequence on the disposable cluster. Kept the published restart measurement distinct from the warm replay.
- [x] [21.06 - SQL and PostgreSQL Engineering - Maintenance escalation](<../Revision Library/SQL and PostgreSQL Engineering/21 Advanced SQL and PostgreSQL/21.06 - SQL and PostgreSQL Engineering - Maintenance escalation.md>). Reproduced the old reader retaining 40000 row versions, then removed them after it committed. Separated the session instructions and corrected the table cell for the unmeasured post-ANALYZE count.

### 22 Spring Persistence Engineering

- [x] [22.00 - SQL and PostgreSQL Engineering - Spring Persistence Engineering](<../Revision Library/SQL and PostgreSQL Engineering/22 Spring Persistence Engineering/22.00 - SQL and PostgreSQL Engineering - Spring Persistence Engineering.md>). Checked the seven routes, their transaction and process boundaries, and the pinned reference stack.
- [x] [22.01 - SQL and PostgreSQL Engineering - Detached orders and orphan removal](<../Revision Library/SQL and PostgreSQL Engineering/22 Spring Persistence Engineering/22.01 - SQL and PostgreSQL Engineering - Detached orders and orphan removal.md>). Replayed stale and current revision paths. A rollback restored both lines and the committed side-gate note.
- [x] [22.02 - SQL and PostgreSQL Engineering - Transaction boundaries and checked exceptions](<../Revision Library/SQL and PostgreSQL Engineering/22 Spring Persistence Engineering/22.02 - SQL and PostgreSQL Engineering - Transaction boundaries and checked exceptions.md>). Replayed five SQL outcomes and compared their effective boundaries with the documented Spring proxy observations.
- [x] [22.03 - SQL and PostgreSQL Engineering - HikariCP and transaction pooling](<../Revision Library/SQL and PostgreSQL Engineering/22 Spring Persistence Engineering/22.03 - SQL and PostgreSQL Engineering - HikariCP and transaction pooling.md>). Replayed the connection ceiling and database inventory. Reviewed the separately measured Hikari and PgBouncer observations without running the automated suite.
- [x] [22.04 - SQL and PostgreSQL Engineering - Restarting a failed import](<../Revision Library/SQL and PostgreSQL Engineering/22 Spring Persistence Engineering/22.04 - SQL and PostgreSQL Engineering - Restarting a failed import.md>). Ran both psql input blocks, including COPY. A failed chunk left only the earlier decision. Two replays kept the accepted and rejected order counts stable.
- [x] [22.05 - SQL and PostgreSQL Engineering - Stale data across service instances](<../Revision Library/SQL and PostgreSQL Engineering/22 Spring Persistence Engineering/22.05 - SQL and PostgreSQL Engineering - Stale data across service instances.md>). Made a repeated fresh fill a no-op. The delayed older fill wrote nothing, and both instance summaries ended at revision 7.
- [x] [22.06 - SQL and PostgreSQL Engineering - Releasing a required column](<../Revision Library/SQL and PostgreSQL Engineering/22 Spring Persistence Engineering/22.06 - SQL and PostgreSQL Engineering - Releasing a required column.md>). Made both expected-failure examples identify the presence constraint. Replayed legacy admission, aborted validation, backfill and final pickup plus three shipping rows.
- [x] [22.07 - SQL and PostgreSQL Engineering - Testing committed outcomes](<../Revision Library/SQL and PostgreSQL Engineering/22 Spring Persistence Engineering/22.07 - SQL and PostgreSQL Engineering - Testing committed outcomes.md>). Reconstructed the direct PostgreSQL boundaries manually. The fresh read returned 0/0, 1/1, 0/0 and 1/2 for orders 40 through 43. Reviewed the Spring and container evidence without rerunning tests.

### 23 Production Database Engineering

- [x] [23.00 - SQL and PostgreSQL Engineering - Production Database Engineering](<../Revision Library/SQL and PostgreSQL Engineering/23 Production Database Engineering/23.00 - SQL and PostgreSQL Engineering - Production Database Engineering.md>). Checked the six case routes and added the forward link to New Domain Cases. Corrected which tickets reached the final backfill sweep.
- [x] [23.01 - SQL and PostgreSQL Engineering - Reviewing a schema change](<../Revision Library/SQL and PostgreSQL Engineering/23 Production Database Engineering/23.01 - SQL and PostgreSQL Engineering - Reviewing a schema change.md>). Replayed mixed writer shapes and the final sweep. All four tickets had the effective mapping and zero remained unmapped.
- [x] [23.02 - SQL and PostgreSQL Engineering - Diagnosing a checkout alert](<../Revision Library/SQL and PostgreSQL Engineering/23 Production Database Engineering/23.02 - SQL and PostgreSQL Engineering - Diagnosing a checkout alert.md>). Verified the exclusive request spans, accumulated statement time and live blocker query. Reviewed the independent lock observation linked in the note.
- [x] [23.03 - SQL and PostgreSQL Engineering - Repairing customer data](<../Revision Library/SQL and PostgreSQL Engineering/23 Production Database Engineering/23.03 - SQL and PostgreSQL Engineering - Repairing customer data.md>). Replayed refusal of the stale two-row approval, successful single-row correction and duplicate refusal. Verified the unchanged control and final receipt totals.
- [x] [23.04 - SQL and PostgreSQL Engineering - Roles and tenant access](<../Revision Library/SQL and PostgreSQL Engineering/23 Production Database Engineering/23.04 - SQL and PostgreSQL Engineering - Roles and tenant access.md>). Replayed the restricted role fixture and added a fresh read after rollback. Verified that the allowed update did not survive rollback and the forbidden column and relation reads were denied.
- [x] [23.05 - SQL and PostgreSQL Engineering - Explaining a cost increase](<../Revision Library/SQL and PostgreSQL Engineering/23 Production Database Engineering/23.05 - SQL and PostgreSQL Engineering - Explaining a cost increase.md>). Replayed the old and current costs and both alternatives. Verified that the summary saves 686.80 credits per recurring month without removing a standby.
- [x] [23.06 - SQL and PostgreSQL Engineering - Rehearsing restored service](<../Revision Library/SQL and PostgreSQL Engineering/23 Production Database Engineering/23.06 - SQL and PostgreSQL Engineering - Rehearsing restored service.md>). Replayed the overlap and slower link. The restricted schedule completed three checks by minute 29 and preserved the missing authority as an explicit block.

### 24 New Domain Cases

- [x] [24.00 - SQL and PostgreSQL Engineering - New domain cases](<../Revision Library/SQL and PostgreSQL Engineering/24 New Domain Cases/24.00 - SQL and PostgreSQL Engineering - New domain cases.md>). Checked all five case routes and their cross-domain return links.
- [x] [24.01 - SQL and PostgreSQL Engineering - Booking every night](<../Revision Library/SQL and PostgreSQL Engineering/24 New Domain Cases/24.01 - SQL and PostgreSQL Engineering - Booking every night.md>). Preserved sold-out dates in the calendar. Replayed the exclusion violation, missing and zero-capacity nights, and both repeat and losing requests without a partial debit.
- [x] [24.02 - SQL and PostgreSQL Engineering - Assigning the nearest eligible driver](<../Revision Library/SQL and PostgreSQL Engineering/24 New Domain Cases/24.02 - SQL and PostgreSQL Engineering - Assigning the nearest eligible driver.md>). Replayed the spatial bounds, tie, exact freshness deadline and subsequent eligible reassignments. Confirmed that the two jobs ended on different eligible drivers.
- [x] [24.03 - SQL and PostgreSQL Engineering - Replaying a backdated payment](<../Revision Library/SQL and PostgreSQL Engineering/24 New Domain Cases/24.03 - SQL and PostgreSQL Engineering - Replaying a backdated payment.md>). Replayed both interest cuts, the invalid short receipt and the changed-head refusal. The corrected principal was 51663.
- [x] [24.04 - SQL and PostgreSQL Engineering - Restoring one tenant](<../Revision Library/SQL and PostgreSQL Engineering/24 New Domain Cases/24.04 - SQL and PostgreSQL Engineering - Restoring one tenant.md>). Replayed the tenant-scoped migration and stale repair rollback. The refreshed fixture changed only the two approved tickets and left the other tenant untouched.
- [x] [24.05 - SQL and PostgreSQL Engineering - Reading a changing feed](<../Revision Library/SQL and PostgreSQL Engineering/24 New Domain Cases/24.05 - SQL and PostgreSQL Engineering - Reading a changing feed.md>). Replayed the mutable cursor failure and frozen session checks. An empty page advanced correctly, and the wrong reader and expired session returned no bodies.

## Mathematics for ML · 36 notes

### Subject pages

- [x] [00.00 - Mathematics for ML - Reading Index](<../Revision Library/Mathematics for ML/00.00 - Mathematics for ML - Reading Index.md>). Checked seven steps and 29 lessons, the three mixed practice links, and the model-readiness route.

### 01 Linear Algebra

- [x] [01.00 - Mathematics for ML - Linear Algebra](<../Revision Library/Mathematics for ML/01 Linear Algebra/01.00 - Mathematics for ML - Linear Algebra.md>). Checked the full and short Linear Algebra routes and recalculated the three group checks.
- [x] [01.01 - Mathematics for ML - Vectors - Foundations](<../Revision Library/Mathematics for ML/01 Linear Algebra/01.01 - Mathematics for ML - Vectors - Foundations.md>). Recomputed the vector arithmetic, norm and dot-product versus cosine ranking. Confirmed the zero-vector exclusion and the worked arrows.
- [x] [01.02 - Mathematics for ML - Matrix - Basics](<../Revision Library/Mathematics for ML/01 Linear Algebra/01.02 - Mathematics for ML - Matrix - Basics.md>). Used nonsquare for the shape category and clarified why symmetry requires a square shape. Checked the transposes and feature labels.
- [x] [01.03 - Mathematics for ML - Matrix - Operations](<../Revision Library/Mathematics for ML/01 Linear Algebra/01.03 - Mathematics for ML - Matrix - Operations.md>). Recomputed square and rectangular products, the reversed transpose order, both daily totals and the two sample scores.
- [x] [01.04 - Mathematics for ML - Matrices as Transformations](<../Revision Library/Mathematics for ML/01 Linear Algebra/01.04 - Mathematics for ML - Matrices as Transformations.md>). Checked the mapped square corners, projection, composition in both orders and the row-batch shortcut to calculus.
- [x] [01.05 - Mathematics for ML - Systems of Linear Equations](<../Revision Library/Mathematics for ML/01 Linear Algebra/01.05 - Mathematics for ML - Systems of Linear Equations.md>). Checked elimination and all three solution types. Recomputed the two least-squares fits and the orthogonal residual in the line example.
- [x] [01.06 - Mathematics for ML - Determinants and Their Properties](<../Revision Library/Mathematics for ML/01 Linear Algebra/01.06 - Mathematics for ML - Determinants and Their Properties.md>). Recomputed the two determinant expansions, collapse diagram coordinates, row-operation signs and the scaled uniform density.
- [x] [01.07 - Mathematics for ML - Inverse Matrices and Singularity](<../Revision Library/Mathematics for ML/01 Linear Algebra/01.07 - Mathematics for ML - Inverse Matrices and Singularity.md>). Checked the inverse product, singular right-hand sides and the 1000-fold sensitivity example against the stated norm.
- [x] [01.08 - Mathematics for ML - Linear Independence and Rank](<../Revision Library/Mathematics for ML/01 Linear Algebra/01.08 - Mathematics for ML - Linear Independence and Rank.md>). Recomputed the pivots and null-space example. Used the full term to distinguish vectors in the null space from the zero vector.
- [x] [01.09 - Mathematics for ML - Eigenvalues and Eigenvectors](<../Revision Library/Mathematics for ML/01 Linear Algebra/01.09 - Mathematics for ML - Eigenvalues and Eigenvectors.md>). Recomputed both eigenspaces and the PCA projection and explained variance example.
- [x] [01.10 - Mathematics for ML - Symmetric and Positive Semidefinite Matrices](<../Revision Library/Mathematics for ML/01 Linear Algebra/01.10 - Mathematics for ML - Symmetric and Positive Semidefinite Matrices.md>). Checked the quadratic-form signs, dependent-feature covariance and the distinction between a zero form at one vector and PSD.
- [x] [01.11 - Mathematics for ML - Singular Value Decomposition](<../Revision Library/Mathematics for ML/01 Linear Algebra/01.11 - Mathematics for ML - Singular Value Decomposition.md>). Multiplied the non-diagonal SVD factors and checked the rank-1 error, storage count and PCA directions.
- [x] [01.99 - Mathematics for ML - Linear Algebra - Mixed Practice](<../Revision Library/Mathematics for ML/01 Linear Algebra/01.99 - Mathematics for ML - Linear Algebra - Mixed Practice.md>). Worked through all eight answers and checked the handoff to Calculus and Optimization.

### 02 Calculus and Optimization

- [x] [02.00 - Mathematics for ML - Calculus and Optimization](<../Revision Library/Mathematics for ML/02 Calculus and Optimization/02.00 - Mathematics for ML - Calculus and Optimization.md>). Checked both learning routes and recomputed both checkpoint gradients and first steps.
- [x] [02.01 - Mathematics for ML - Functions and graphs](<../Revision Library/Mathematics for ML/02 Calculus and Optimization/02.01 - Mathematics for ML - Functions and graphs.md>). Checked the slope and intercept table, both composition orders and the log-domain explanation.
- [x] [02.02 - Mathematics for ML - Derivatives](<../Revision Library/Mathematics for ML/02 Calculus and Optimization/02.02 - Mathematics for ML - Derivatives.md>). Recomputed both secant slopes and the central difference, including the false zero at an absolute-value kink.
- [x] [02.03 - Mathematics for ML - Derivative rules](<../Revision Library/Mathematics for ML/02 Calculus and Optimization/02.03 - Mathematics for ML - Derivative rules.md>). Recomputed the product-rule revenue example, the quotient examples and the ReLU one-sided slopes.
- [x] [02.04 - Mathematics for ML - Chain rule](<../Revision Library/Mathematics for ML/02 Calculus and Optimization/02.04 - Mathematics for ML - Chain rule.md>). Recomputed the three local derivatives and the exact loss after changing the rate.
- [x] [02.05 - Mathematics for ML - Partial derivatives and gradients](<../Revision Library/Mathematics for ML/02 Calculus and Optimization/02.05 - Mathematics for ML - Partial derivatives and gradients.md>). Recomputed both partials, the directional derivative and the constant-prediction contour.
- [x] [02.06 - Mathematics for ML - Computation graphs](<../Revision Library/Mathematics for ML/02 Calculus and Optimization/02.06 - Mathematics for ML - Computation graphs.md>). Traced both paths through the shared load and checked finite changes and cancellation.
- [x] [02.07 - Mathematics for ML - Vector derivatives](<../Revision Library/Mathematics for ML/02 Calculus and Optimization/02.07 - Mathematics for ML - Vector derivatives.md>). Checked the Jacobian, vector product, affine input and parameter gradients, and mean-versus-sum scaling.
- [x] [02.08 - Mathematics for ML - Gradient descent](<../Revision Library/Mathematics for ML/02 Calculus and Optimization/02.08 - Mathematics for ML - Gradient descent.md>). Recomputed the first update and the quadratic convergence, oscillation and divergence examples.
- [x] [02.09 - Mathematics for ML - Gradient checking](<../Revision Library/Mathematics for ML/02 Calculus and Optimization/02.09 - Mathematics for ML - Gradient checking.md>). Independently calculated central differences and both learning rates without running the educational assertion.
- [x] [02.99 - Mathematics for ML - Calculus and Optimization - Mixed Practice](<../Revision Library/Mathematics for ML/02 Calculus and Optimization/02.99 - Mathematics for ML - Calculus and Optimization - Mixed Practice.md>). Worked both practice cases, checked the starting loss and followed the probability handoff.

### 03 Probability and Statistics

- [x] [03.00 - Mathematics for ML - Probability and Statistics](<../Revision Library/Mathematics for ML/03 Probability and Statistics/03.00 - Mathematics for ML - Probability and Statistics.md>). Checked both routes and recomputed the two conditional probabilities and smoothed perplexity checkpoint.
- [x] [03.01 - Mathematics for ML - Events and probability](<../Revision Library/Mathematics for ML/03 Probability and Statistics/03.01 - Mathematics for ML - Events and probability.md>). Reconstructed both adjacent-pair tables and checked the joint and marginal denominators.
- [x] [03.02 - Mathematics for ML - Conditional probability](<../Revision Library/Mathematics for ML/03 Probability and Statistics/03.02 - Mathematics for ML - Conditional probability.md>). Recomputed both conditioning directions, the Bayes example and the sequence factorization.
- [x] [03.03 - Mathematics for ML - Random variables and distributions](<../Revision Library/Mathematics for ML/03 Probability and Statistics/03.03 - Mathematics for ML - Random variables and distributions.md>). Checked the expectations, sampling interval boundaries and density-versus-mass examples.
- [x] [03.04 - Mathematics for ML - Statistics for tensors](<../Revision Library/Mathematics for ML/03 Probability and Statistics/03.04 - Mathematics for ML - Statistics for tensors.md>). Recomputed means by axis, population and sample variance, covariance and the variance of the sum.
- [x] [03.05 - Mathematics for ML - Estimation and generalization](<../Revision Library/Mathematics for ML/03 Probability and Statistics/03.05 - Mathematics for ML - Estimation and generalization.md>). Checked the likelihood values, maximum, observed leakage and independent final evaluation guidance.
- [x] [03.06 - Mathematics for ML - Logits and softmax](<../Revision Library/Mathematics for ML/03 Probability and Statistics/03.06 - Mathematics for ML - Logits and softmax.md>). Verified common-shift invariance numerically and checked the normalization axis, temperature and empty-mask cases.
- [x] [03.07 - Mathematics for ML - Likelihood and log loss](<../Revision Library/Mathematics for ML/03 Probability and Statistics/03.07 - Mathematics for ML - Likelihood and log loss.md>). Recomputed the binary losses, target selection and sequence mean.
- [x] [03.08 - Mathematics for ML - Entropy and cross-entropy](<../Revision Library/Mathematics for ML/03 Probability and Statistics/03.08 - Mathematics for ML - Entropy and cross-entropy.md>). Checked the complete prefix code, bit-to-nat conversion and both finite and infinite divergence examples.
- [x] [03.09 - Mathematics for ML - Perplexity and baselines](<../Revision Library/Mathematics for ML/03 Probability and Statistics/03.09 - Mathematics for ML - Perplexity and baselines.md>). Independently reconstructed the add-one count table and confirmed the mean loss, uniform baseline and perplexity.
- [x] [03.99 - Mathematics for ML - Probability and Statistics - Mixed Practice](<../Revision Library/Mathematics for ML/03 Probability and Statistics/03.99 - Mathematics for ML - Probability and Statistics - Mixed Practice.md>). Worked both practice cases and the three checkpoint questions. Checked the links to setup and neural networks.

## Perceptrons to LLMs · 128 notes

### Subject pages

- [x] [00.00 - Perceptrons to LLMs - Reading Index](<../Revision Library/Perceptrons to LLMs/00.00 - Perceptrons to LLMs - Reading Index.md>). Verified the 104 numbered lessons, chapter routes, three readiness calculations and the project stage names against the script entry point.

### 01 Neural Networks

- [x] [01.00 - Perceptrons to LLMs - Neural Networks](<../Revision Library/Perceptrons to LLMs/01 Neural Networks/01.00 - Perceptrons to LLMs - Neural Networks.md>). Checked both step routes, the column-swap and alert-cutoff exercises, and the link to mixed practice.
- [x] [01.01 - Perceptrons to LLMs - Examples and features](<../Revision Library/Perceptrons to LLMs/01 Neural Networks/01.01 - Perceptrons to LLMs - Examples and features.md>). Recreated the truth table and paired shuffle, and checked the leakage and asymmetric feature checks.
- [x] [01.02 - Perceptrons to LLMs - Perceptron forward pass](<../Revision Library/Perceptrons to LLMs/01 Neural Networks/01.02 - Perceptrons to LLMs - Perceptron forward pass.md>). Recomputed AND, OR, NOT and NAND scores, including the difference between strict and inclusive zero thresholds.
- [x] [01.03 - Perceptrons to LLMs - Decision boundaries](<../Revision Library/Perceptrons to LLMs/01 Neural Networks/01.03 - Perceptrons to LLMs - Decision boundaries.md>). Recomputed the intercepts, side labels, normal vector and scaled signed distance, including the zero-weight edge case.
- [x] [01.04 - Perceptrons to LLMs - Perceptron learning rule](<../Revision Library/Perceptrons to LLMs/01 Neural Networks/01.04 - Perceptrons to LLMs - Perceptron learning rule.md>). Replayed AND, OR, XOR and NOT updates. The AND trace ends at weights [2,1], bias -3, with the stated six mistake counts.
- [x] [01.05 - Perceptrons to LLMs - The XOR limit](<../Revision Library/Perceptrons to LLMs/01 Neural Networks/01.05 - Perceptrons to LLMs - The XOR limit.md>). Checked the midpoint proof, inconsistent inequalities and the product-feature truth table.
- [x] [01.06 - Perceptrons to LLMs - Differentiable classifiers](<../Revision Library/Perceptrons to LLMs/01 Neural Networks/01.06 - Perceptrons to LLMs - Differentiable classifiers.md>). Recomputed the binary loss derivative, both confusion matrices, cost totals and precision under the changed base rate.
- [x] [01.07 - Perceptrons to LLMs - Activation functions](<../Revision Library/Perceptrons to LLMs/01 Neural Networks/01.07 - Perceptrons to LLMs - Activation functions.md>). Corrected the sign of the slope on negative inputs. Reproduced the exact GELU derivative and upstream gradient.
- [x] [01.08 - Perceptrons to LLMs - Dense layers and batches](<../Revision Library/Perceptrons to LLMs/01 Neural Networks/01.08 - Perceptrons to LLMs - Dense layers and batches.md>). Recomputed the three dense outputs for all binary rows and checked the layout, bias and parameter count.
- [x] [01.09 - Perceptrons to LLMs - Multilayer perceptrons](<../Revision Library/Perceptrons to LLMs/01 Neural Networks/01.09 - Perceptrons to LLMs - Multilayer perceptrons.md>). Rebuilt the OR/NAND/AND trace, counted its parameters and checked collapse without a hidden activation.
- [x] [01.10 - Perceptrons to LLMs - Output heads and objectives](<../Revision Library/Perceptrons to LLMs/01 Neural Networks/01.10 - Perceptrons to LLMs - Output heads and objectives.md>). Recomputed categorical versus multitag probabilities and checked the affine parameter-count example.
- [x] [01.99 - Perceptrons to LLMs - Neural Networks - Mixed Practice](<../Revision Library/Perceptrons to LLMs/01 Neural Networks/01.99 - Perceptrons to LLMs - Neural Networks - Mixed Practice.md>). Replayed the three XOR epochs and checked the output-bias and false-alarm cost exercises.

### 02 Deep Learning

- [x] [02.00 - Perceptrons to LLMs - Deep Learning](<../Revision Library/Perceptrons to LLMs/02 Deep Learning/02.00 - Perceptrons to LLMs - Deep Learning.md>). Checked both step routes, the single update and the writer-based split exercise.
- [x] [02.01 - Perceptrons to LLMs - Loss and reduction](<../Revision Library/Perceptrons to LLMs/02 Deep Learning/02.01 - Perceptrons to LLMs - Loss and reduction.md>). Recomputed stable logit losses, valid-target reduction and the three score gradients.
- [x] [02.02 - Perceptrons to LLMs - Backpropagation through one neuron](<../Revision Library/Perceptrons to LLMs/02 Deep Learning/02.02 - Perceptrons to LLMs - Backpropagation through one neuron.md>). Recomputed the three single-neuron derivatives and the post-update logit.
- [x] [02.03 - Perceptrons to LLMs - Backpropagation through layers](<../Revision Library/Perceptrons to LLMs/02 Deep Learning/02.03 - Perceptrons to LLMs - Backpropagation through layers.md>). Checked every array in the two-parcel backward pass and the shared-branch gradient rule.
- [x] [02.04 - Perceptrons to LLMs - Training loop](<../Revision Library/Perceptrons to LLMs/02 Deep Learning/02.04 - Perceptrons to LLMs - Training loop.md>). Replayed the NumPy training example and obtained [0,1,1,0] in the stated row order.
- [x] [02.05 - Perceptrons to LLMs - Optimization algorithms](<../Revision Library/Perceptrons to LLMs/02 Deep Learning/02.05 - Perceptrons to LLMs - Optimization algorithms.md>). Recalculated the SGD, momentum, RMSProp and AdamW update examples and the schedule timing.
- [x] [02.06 - Perceptrons to LLMs - Gradient flow and initialization](<../Revision Library/Perceptrons to LLMs/02 Deep Learning/02.06 - Perceptrons to LLMs - Gradient flow and initialization.md>). Checked the repeated gradient factors, initialization scales, clipping and the distinction between detaching and resetting.
- [x] [02.07 - Perceptrons to LLMs - Normalization](<../Revision Library/Perceptrons to LLMs/02 Deep Learning/02.07 - Perceptrons to LLMs - Normalization.md>). Recomputed both normalization axes, state used in evaluation and the padded sequence consideration.
- [x] [02.08 - Perceptrons to LLMs - Generalization and regularization](<../Revision Library/Perceptrons to LLMs/02 Deep Learning/02.08 - Perceptrons to LLMs - Generalization and regularization.md>). Checked the validation gap, checkpoint choice, inverted dropout, split and prediction-variance examples.
- [x] [02.09 - Perceptrons to LLMs - PyTorch and automatic differentiation](<../Revision Library/Perceptrons to LLMs/02 Deep Learning/02.09 - Perceptrons to LLMs - PyTorch and automatic differentiation.md>). Compared manual and PyTorch logits, loss and all four gradients before any update. The largest difference was below 1e-16.
- [x] [02.10 - Perceptrons to LLMs - Training diagnostics](<../Revision Library/Perceptrons to LLMs/02 Deep Learning/02.10 - Perceptrons to LLMs - Training diagnostics.md>). Replayed the digit walkthrough. Epoch 12 restored loss 0.16456 on validation and classified 342 of 360 test images correctly.
- [x] [02.99 - Perceptrons to LLMs - Deep Learning - Mixed Practice](<../Revision Library/Perceptrons to LLMs/02 Deep Learning/02.99 - Perceptrons to LLMs - Deep Learning - Mixed Practice.md>). Worked both cases, the gradient storage-and-reduction checkpoint and the restored-epoch question.

### 03 Natural Language Processing

- [x] [03.00 - Perceptrons to LLMs - Natural Language Processing](<../Revision Library/Perceptrons to LLMs/03 Natural Language Processing/03.00 - Perceptrons to LLMs - Natural Language Processing.md>). Checked both step routes and clarified that every next-token prediction must hide its target and later inputs.
- [x] [03.01 - Perceptrons to LLMs - Text and vocabulary](<../Revision Library/Perceptrons to LLMs/03 Natural Language Processing/03.01 - Perceptrons to LLMs - Text and vocabulary.md>). Checked the precomposed and decomposed byte counts, whitespace examples and unsmoothed TF-IDF calculation.
- [x] [03.02 - Perceptrons to LLMs - Token IDs and special tokens](<../Revision Library/Perceptrons to LLMs/03 Natural Language Processing/03.02 - Perceptrons to LLMs - Token IDs and special tokens.md>). Checked the ordered IDs, unknown-character fallback, boundary decoding and length-six practice case.
- [x] [03.03 - Perceptrons to LLMs - Subword tokenization](<../Revision Library/Perceptrons to LLMs/03 Natural Language Processing/03.03 - Perceptrons to LLMs - Subword tokenization.md>). Recomputed both pair merges and the segmentation of slower, then checked the WordPiece and unigram comparison.
- [x] [03.04 - Perceptrons to LLMs - Language modelling datasets](<../Revision Library/Perceptrons to LLMs/03 Natural Language Processing/03.04 - Perceptrons to LLMs - Language modelling datasets.md>). Checked the aligned target IDs, six stride-one windows and the target coverage for stride four.
- [x] [03.05 - Perceptrons to LLMs - N-gram models](<../Revision Library/Perceptrons to LLMs/03 Natural Language Processing/03.05 - Perceptrons to LLMs - N-gram models.md>). Clarified that counts stay within independent words and omit boundary markers. Recomputed both smoothed probabilities.
- [x] [03.06 - Perceptrons to LLMs - One-hot vectors and embeddings](<../Revision Library/Perceptrons to LLMs/03 Natural Language Processing/03.06 - Perceptrons to LLMs - One-hot vectors and embeddings.md>). Checked lookup shapes and repeated-index accumulation, including the example weight update.
- [x] [03.07 - Perceptrons to LLMs - Word2Vec and similarity](<../Revision Library/Perceptrons to LLMs/03 Natural Language Processing/03.07 - Perceptrons to LLMs - Word2Vec and similarity.md>). Recomputed the positive and negative sampling losses and all cosine examples.
- [x] [03.08 - Perceptrons to LLMs - Neural language models](<../Revision Library/Perceptrons to LLMs/03 Natural Language Processing/03.08 - Perceptrons to LLMs - Neural language models.md>). Ran the baseline project in an isolated folder. Verified the 27-token map, 24/6/6 split, 5/43 transition and 108 validation targets.
- [x] [03.09 - Perceptrons to LLMs - Evaluating language models](<../Revision Library/Perceptrons to LLMs/03 Natural Language Processing/03.09 - Perceptrons to LLMs - Evaluating language models.md>). Recomputed token-weighted loss and perplexity. Checked that a higher target probability can still leave it outside the first three suggestions.
- [x] [03.99 - Perceptrons to LLMs - Natural Language Processing - Mixed Practice](<../Revision Library/Perceptrons to LLMs/03 Natural Language Processing/03.99 - Perceptrons to LLMs - Natural Language Processing - Mixed Practice.md>). Verified both written cases and checked the report fields, same held-out targets and prompt used by the baseline stages.

### 04 Sequence Models

- [x] [04.00 - Perceptrons to LLMs - Sequence Models](<../Revision Library/Perceptrons to LLMs/04 Sequence Models/04.00 - Perceptrons to LLMs - Sequence Models.md>). Checked both step routes and the stream-identity and gated-memory examples.
- [x] [04.01 - Perceptrons to LLMs - Sequence tasks](<../Revision Library/Perceptrons to LLMs/04 Sequence Models/04.01 - Perceptrons to LLMs - Sequence tasks.md>). Checked aligned and unaligned timelines, causal prefix visibility and the valid-count examples.
- [x] [04.02 - Perceptrons to LLMs - Vanilla RNN](<../Revision Library/Perceptrons to LLMs/04 Sequence Models/04.02 - Perceptrons to LLMs - Vanilla RNN.md>). Replayed the scalar recurrence. The three hidden and output values match the table.
- [x] [04.03 - Perceptrons to LLMs - Backpropagation through time](<../Revision Library/Perceptrons to LLMs/04 Sequence Models/04.03 - Perceptrons to LLMs - Backpropagation through time.md>). Replayed the complete and detached graph. The final state stayed one while the shared weight gradient changed from three to two.
- [x] [04.04 - Perceptrons to LLMs - Long-range dependencies](<../Revision Library/Perceptrons to LLMs/04 Sequence Models/04.04 - Perceptrons to LLMs - Long-range dependencies.md>). Recomputed the recurrent powers, clipping and sequential latency examples.
- [x] [04.05 - Perceptrons to LLMs - Sequence batching](<../Revision Library/Perceptrons to LLMs/04 Sequence Models/04.05 - Perceptrons to LLMs - Sequence batching.md>). Replayed the padded recurrence. The shorter sequence retained state four instead of taking two extra transitions.
- [x] [04.06 - Perceptrons to LLMs - LSTM](<../Revision Library/Perceptrons to LLMs/04 Sequence Models/04.06 - Perceptrons to LLMs - LSTM.md>). Recomputed the LSTM readout, retained cell values and direct-path derivative.
- [x] [04.07 - Perceptrons to LLMs - GRU and bidirectionality](<../Revision Library/Perceptrons to LLMs/04 Sequence Models/04.07 - Perceptrons to LLMs - GRU and bidirectionality.md>). Recomputed the GRU gate example and checked the information boundary for both directions.
- [x] [04.08 - Perceptrons to LLMs - Encoder-decoder models](<../Revision Library/Perceptrons to LLMs/04 Sequence Models/04.08 - Perceptrons to LLMs - Encoder-decoder models.md>). Recomputed the teacher-forced sequence probability and checked the BOS and EOS alignment.
- [x] [04.09 - Perceptrons to LLMs - The fixed-context bottleneck](<../Revision Library/Perceptrons to LLMs/04 Sequence Models/04.09 - Perceptrons to LLMs - The fixed-context bottleneck.md>). Replayed the four ticket reports with 108 targets each and both delayed-copy experiments. The RNN reversed all 64 pairs at gap 24 while the LSTM got them right in this run.
- [x] [04.99 - Perceptrons to LLMs - Sequence Models - Mixed Practice](<../Revision Library/Perceptrons to LLMs/04 Sequence Models/04.99 - Perceptrons to LLMs - Sequence Models - Mixed Practice.md>). Worked the paired-accuracy case and checked the project outputs and next chapter route.

### 05 Attention Mechanisms

- [x] [05.00 - Perceptrons to LLMs - Attention Mechanisms](<../Revision Library/Perceptrons to LLMs/05 Attention Mechanisms/05.00 - Perceptrons to LLMs - Attention Mechanisms.md>). Checked the three routes, value-change calculation, causal visibility and preserved head-order scenarios.
- [x] [05.01 - Perceptrons to LLMs - Encoder-decoder attention](<../Revision Library/Perceptrons to LLMs/05 Attention Mechanisms/05.01 - Perceptrons to LLMs - Encoder-decoder attention.md>). Recomputed both decoder contexts and the number of alignment comparisons including EOS.
- [x] [05.02 - Perceptrons to LLMs - Scoring functions](<../Revision Library/Perceptrons to LLMs/05 Attention Mechanisms/05.02 - Perceptrons to LLMs - Scoring functions.md>). Checked the bilinear feature mapping, additive scalar and query-offset cancellation.
- [x] [05.03 - Perceptrons to LLMs - Weights and values](<../Revision Library/Perceptrons to LLMs/05 Attention Mechanisms/05.03 - Perceptrons to LLMs - Weights and values.md>). Recomputed the normalized weighted sum and the common score shift.
- [x] [05.04 - Perceptrons to LLMs - Queries, keys and values](<../Revision Library/Perceptrons to LLMs/05 Attention Mechanisms/05.04 - Perceptrons to LLMs - Queries, keys and values.md>). Recomputed the readout before and after changing a key or value and checked the projection shapes.
- [x] [05.05 - Perceptrons to LLMs - Matrix form](<../Revision Library/Perceptrons to LLMs/05 Attention Mechanisms/05.05 - Perceptrons to LLMs - Matrix form.md>). Recomputed both rectangular attention outputs and why a paired permutation preserves the result.
- [x] [05.06 - Perceptrons to LLMs - Scaling by the key width](<../Revision Library/Perceptrons to LLMs/05 Attention Mechanisms/05.06 - Perceptrons to LLMs - Scaling by the key width.md>). Replayed the scaling comparison at widths four and 64 and checked both interpretations of the gap derivative.
- [x] [05.07 - Perceptrons to LLMs - Self-attention and cross-attention](<../Revision Library/Perceptrons to LLMs/05 Attention Mechanisms/05.07 - Perceptrons to LLMs - Self-attention and cross-attention.md>). Checked projection sources, unequal score shapes and the cross-attention readout.
- [x] [05.08 - Perceptrons to LLMs - Masks and visibility](<../Revision Library/Perceptrons to LLMs/05 Attention Mechanisms/05.08 - Perceptrons to LLMs - Masks and visibility.md>). Added a finite all-masked readout. Replayed a future-value change and confirmed the first two rows were untouched and the fully masked row returned zeros.
- [x] [05.09 - Perceptrons to LLMs - Gradients through attention](<../Revision Library/Perceptrons to LLMs/05 Attention Mechanisms/05.09 - Perceptrons to LLMs - Gradients through attention.md>). Checked the sensor gradient with PyTorch, including the value, key and query paths.
- [x] [05.10 - Perceptrons to LLMs - Multi-head attention](<../Revision Library/Perceptrons to LLMs/05 Attention Mechanisms/05.10 - Perceptrons to LLMs - Multi-head attention.md>). Replayed the head split and merge and confirmed incorrect axis order keeps shape but changes values.
- [x] [05.11 - Perceptrons to LLMs - Cost and interpretation](<../Revision Library/Perceptrons to LLMs/05 Attention Mechanisms/05.11 - Perceptrons to LLMs - Cost and interpretation.md>). Recomputed score storage, pair counts and weighted contributions and checked the explanation's limits.
- [x] [05.99 - Perceptrons to LLMs - Attention Mechanisms - Mixed Practice](<../Revision Library/Perceptrons to LLMs/05 Attention Mechanisms/05.99 - Perceptrons to LLMs - Attention Mechanisms - Mixed Practice.md>). Replayed the rectangular readout, three masked rows and output consistency with the loop form.

### 06 Transformers

- [x] [06.00 - Perceptrons to LLMs - Transformers](<../Revision Library/Perceptrons to LLMs/06 Transformers/06.00 - Perceptrons to LLMs - Transformers.md>). Checked both Transformer routes, the residual arithmetic and the information available to each architecture.
- [x] [06.01 - Perceptrons to LLMs - Token embeddings and order](<../Revision Library/Perceptrons to LLMs/06 Transformers/06.01 - Perceptrons to LLMs - Token embeddings and order.md>). Checked the permutation identity and recomputed the two causal prefix averages.
- [x] [06.02 - Perceptrons to LLMs - Position representations](<../Revision Library/Perceptrons to LLMs/06 Transformers/06.02 - Perceptrons to LLMs - Position representations.md>). Recomputed absolute positions and the fixed-frequency examples. Checked position continuity during cached generation.
- [x] [06.03 - Perceptrons to LLMs - Multi-head module](<../Revision Library/Perceptrons to LLMs/06 Transformers/06.03 - Perceptrons to LLMs - Multi-head module.md>). Ran the head at lengths four and three. Changing another example or a future token did not affect the protected outputs. The PyTorch readout agreed with the worked rows.
- [x] [06.04 - Perceptrons to LLMs - Position-wise feed-forward network](<../Revision Library/Perceptrons to LLMs/06 Transformers/06.04 - Perceptrons to LLMs - Position-wise feed-forward network.md>). Recomputed the toy feature transformation, shared parameter count and activation storage.
- [x] [06.05 - Perceptrons to LLMs - Residual paths and normalization](<../Revision Library/Perceptrons to LLMs/06 Transformers/06.05 - Perceptrons to LLMs - Residual paths and normalization.md>). Recomputed LayerNorm and traced both residual gradient paths and the temporal leakage counterexample.
- [x] [06.06 - Perceptrons to LLMs - Stacking blocks](<../Revision Library/Perceptrons to LLMs/06 Transformers/06.06 - Perceptrons to LLMs - Stacking blocks.md>). Checked the two-block parameter count, the reach of a local mask and weight sharing versus repeated compute.
- [x] [06.07 - Perceptrons to LLMs - Encoder stack](<../Revision Library/Perceptrons to LLMs/06 Transformers/06.07 - Perceptrons to LLMs - Encoder stack.md>). Recomputed the padded and masked encoder readouts and checked the pooled classifier's score.
- [x] [06.08 - Perceptrons to LLMs - Original Transformer decoder](<../Revision Library/Perceptrons to LLMs/06 Transformers/06.08 - Perceptrons to LLMs - Original Transformer decoder.md>). Checked both source and target timelines, residual ordering, causal pairs and cross-attention visibility.
- [x] [06.09 - Perceptrons to LLMs - Training and generation](<../Revision Library/Perceptrons to LLMs/06 Transformers/06.09 - Perceptrons to LLMs - Training and generation.md>). Recomputed each teacher-forced loss and the sequence perplexity, then traced which generated choice changes the next prefix.
- [x] [06.10 - Perceptrons to LLMs - Architecture families](<../Revision Library/Perceptrons to LLMs/06 Transformers/06.10 - Perceptrons to LLMs - Architecture families.md>). Checked the three architecture routes, prompt-only learning distinction and visible-pair counts.
- [x] [06.11 - Perceptrons to LLMs - Decoder-only language model](<../Revision Library/Perceptrons to LLMs/06 Transformers/06.11 - Perceptrons to LLMs - Decoder-only language model.md>). Added the direct gradient walkthrough link. Confirmed the 1832 parameters, invariant causal logits and matching analytical and numerical weight derivatives.
- [x] [06.99 - Perceptrons to LLMs - Transformers - Mixed Practice](<../Revision Library/Perceptrons to LLMs/06 Transformers/06.99 - Perceptrons to LLMs - Transformers - Mixed Practice.md>). Recomputed both masks, the shape counterexample and the handoff to the decoder project.

### 07 Large Language Models

- [x] [07.00 - Perceptrons to LLMs - Large Language Models](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.00 - Perceptrons to LLMs - Large Language Models.md>). Checked both stage routes and the decision to keep update 100 in the fixed-budget comparison.
- [x] [07.01 - Perceptrons to LLMs - Training examples](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.01 - Perceptrons to LLMs - Training examples.md>). Checked the shifted windows and start bounds and confirmed the 108 shared validation targets against the manifest.
- [x] [07.02 - Perceptrons to LLMs - Model assembly](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.02 - Perceptrons to LLMs - Model assembly.md>). Recomputed tied and untied parameter counts and verified the decoder's logits and learned position capacity.
- [x] [07.03 - Perceptrons to LLMs - Next-token objective](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.03 - Perceptrons to LLMs - Next-token objective.md>). Recomputed the three valid cross-entropy terms and the reduction denominator, including the ignored row.
- [x] [07.04 - Perceptrons to LLMs - Optimization and recovery](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.04 - Perceptrons to LLMs - Optimization and recovery.md>). Trained and restored the toy model, generated cats!, and obtained zero difference after the same resumed optimization step. Also ran the ticket GPT validation stage.
- [x] [07.05 - Perceptrons to LLMs - Autoregressive sampling](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.05 - Perceptrons to LLMs - Autoregressive sampling.md>). Recomputed the top-p thresholds, temperature probabilities, beam products and context-window example.
- [x] [07.06 - Perceptrons to LLMs - Evaluation and failure analysis](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.06 - Perceptrons to LLMs - Evaluation and failure analysis.md>). Reproduced both GPT validation rows and the update-30 versus update-100 training and validation losses. Kept the held-out evaluation stage untouched.
- [x] [07.07 - Perceptrons to LLMs - Pretraining data](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.07 - Perceptrons to LLMs - Pretraining data.md>). Checked the overlap and language-mixture arithmetic and the difference between document boundaries and isolation.
- [x] [07.08 - Perceptrons to LLMs - Training at scale](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.08 - Perceptrons to LLMs - Training at scale.md>). Recomputed the global token budget and both coarse training estimates, distinguishing processed and unique tokens.
- [x] [07.09 - Perceptrons to LLMs - Supervised fine-tuning](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.09 - Perceptrons to LLMs - Supervised fine-tuning.md>). Ran answer-only fine-tuning on the saved GPT. It used 12 targets, lowered the example loss and retained a measurable prompt effect.
- [x] [07.10 - Perceptrons to LLMs - Parameter-efficient adaptation](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.10 - Perceptrons to LLMs - Parameter-efficient adaptation.md>). Recomputed the two factor shapes, rank-one outputs, 512-by-768 parameter comparison and quantization example.
- [x] [07.11 - Perceptrons to LLMs - Preference optimization](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.11 - Perceptrons to LLMs - Preference optimization.md>). Recomputed the clipped positive-advantage example and the reference-relative DPO score.
- [x] [07.12 - Perceptrons to LLMs - Assistant evaluation](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.12 - Perceptrons to LLMs - Assistant evaluation.md>). Checked the paired success counts, abstention cases and the two complementary source-card checks.
- [x] [07.99 - Perceptrons to LLMs - Large Language Models - Mixed Practice](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.99 - Perceptrons to LLMs - Large Language Models - Mixed Practice.md>). Worked the paper cases and supervised token indices and confirmed the project handoff keeps the base checkpoint for caching.

### 08 Modern LLM Architecture and Engineering

- [x] [08.00 - Perceptrons to LLMs - Modern LLM Architecture and Engineering](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.00 - Perceptrons to LLMs - Modern LLM Architecture and Engineering.md>). Checked the route from inference measurements through architectural extensions, training memory, retrieval and tool use.
- [x] [08.01 - Perceptrons to LLMs - Prefill and decode](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.01 - Perceptrons to LLMs - Prefill and decode.md>). Recomputed the first-token and inter-token intervals, including client-visible queue time.
- [x] [08.02 - Perceptrons to LLMs - KV caching](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.02 - Perceptrons to LLMs - KV caching.md>). Replayed all four cached rows and counted 512 bytes. The ticket benchmark reproduced both payload sizes and a maximum logit gap of about 3.8e-6.
- [x] [08.03 - Perceptrons to LLMs - Serving batches](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.03 - Perceptrons to LLMs - Serving batches.md>). Recomputed the static and continuous schedules, C's completion times and the two slot occupancies.
- [x] [08.04 - Perceptrons to LLMs - Numerical precision and quantization](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.04 - Perceptrons to LLMs - Numerical precision and quantization.md>). Checked symmetric quantization and the weight and metadata byte calculation.
- [x] [08.05 - Perceptrons to LLMs - Efficient attention and decoding](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.05 - Perceptrons to LLMs - Efficient attention and decoding.md>). Recomputed the online tiled readout and verified the speculative-sampling acceptance and correction example.
- [x] [08.06 - Perceptrons to LLMs - RoPE and position handling](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.06 - Perceptrons to LLMs - RoPE and position handling.md>). Checked relative rotations and the absolute position offset for an appended cached token.
- [x] [08.07 - Perceptrons to LLMs - RMSNorm and SwiGLU](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.07 - Perceptrons to LLMs - RMSNorm and SwiGLU.md>). Recomputed the RMS normalization and SwiGLU examples, including their shapes.
- [x] [08.08 - Perceptrons to LLMs - Multi-query and grouped-query attention](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.08 - Perceptrons to LLMs - Multi-query and grouped-query attention.md>). Checked the query-to-KV group assignment and the three cache footprint calculations.
- [x] [08.09 - Perceptrons to LLMs - Mixture of experts](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.09 - Perceptrons to LLMs - Mixture of experts.md>). Checked expert routing capacity and the stored versus active parameter calculation.
- [x] [08.10 - Perceptrons to LLMs - Memory during training](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.10 - Perceptrons to LLMs - Memory during training.md>). Recomputed the memory ledger and checked equal and unequal microbatch weights, loss scaling and update order.
- [x] [08.11 - Perceptrons to LLMs - Distributed training](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.11 - Perceptrons to LLMs - Distributed training.md>). Checked the matrix shards, forward pipeline occupancy, data replica count and optimizer buffer sharding.
- [x] [08.12 - Perceptrons to LLMs - Retrieval-augmented generation](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.12 - Perceptrons to LLMs - Retrieval-augmented generation.md>). Worked through the retrieval miss, conditional success rate, and the two hybrid-search queries at a matched result budget.
- [x] [08.13 - Perceptrons to LLMs - Multimodal models and tools](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.13 - Perceptrons to LLMs - Multimodal models and tools.md>). Checked patch sizes and cross-attention shape, and traced which observation supports the stock claim.
- [x] [08.99 - Perceptrons to LLMs - Modern LLM Architecture and Engineering - Mixed Practice](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.99 - Perceptrons to LLMs - Modern LLM Architecture and Engineering - Mixed Practice.md>). Worked the mixed cases and compared the ticket benchmark across both lengths. Cached decoding gained throughput for the 12-token prompt in this run and lost it for the four-token prompt.

### 09 Multimodal Models

- [x] [09.00 - Perceptrons to LLMs - Multimodal Models](<../Revision Library/Perceptrons to LLMs/09 Multimodal Models/09.00 - Perceptrons to LLMs - Multimodal Models.md>). Checked the two-step route, the preparation links and the evidence needed to resolve the photo, transcript and time-order example.
- [x] [09.01 - Perceptrons to LLMs - Pixels and convolution](<../Revision Library/Perceptrons to LLMs/09 Multimodal Models/09.01 - Perceptrons to LLMs - Pixels and convolution.md>). Recomputed the filter outputs, stride positions, RGB count and lost location after pooling.
- [x] [09.02 - Perceptrons to LLMs - Vision Transformers](<../Revision Library/Perceptrons to LLMs/09 Multimodal Models/09.02 - Perceptrons to LLMs - Vision Transformers.md>). Recomputed both patch counts, projection and attention sizes. Clarified zero-based indexing in the diagram description.
- [x] [09.03 - Perceptrons to LLMs - Matching images and text](<../Revision Library/Perceptrons to LLMs/09 Multimodal Models/09.03 - Perceptrons to LLMs - Matching images and text.md>). Recomputed both matching directions, the tie and the mean loss across directions. Distinguished 0.371 for one row from 0.449 overall.
- [x] [09.04 - Perceptrons to LLMs - Vision and language models](<../Revision Library/Perceptrons to LLMs/09 Multimodal Models/09.04 - Perceptrons to LLMs - Vision and language models.md>). Checked connector and score shapes and the contribution of the high-weight patch with a zero value.
- [x] [09.05 - Perceptrons to LLMs - Speech and transcripts](<../Revision Library/Perceptrons to LLMs/09 Multimodal Models/09.05 - Perceptrons to LLMs - Speech and transcripts.md>). Recomputed sample boundaries, all 48 complete windows, and the word and code error rates. Traced both branches of the receipt diagnosis.
- [x] [09.06 - Perceptrons to LLMs - Video and event order](<../Revision Library/Perceptrons to LLMs/09 Multimodal Models/09.06 - Perceptrons to LLMs - Video and event order.md>). Checked the time bounds with all three frames, after removal and in reverse. Recomputed dense attention cost.
- [x] [09.07 - Perceptrons to LLMs - Testing multimodal answers](<../Revision Library/Perceptrons to LLMs/09 Multimodal Models/09.07 - Perceptrons to LLMs - Testing multimodal answers.md>). Worked through the evidence swaps and the conditional and end-to-end rates. Followed the receipt case reference in the source.
- [x] [09.99 - Perceptrons to LLMs - Multimodal Models - Mixed Practice](<../Revision Library/Perceptrons to LLMs/09 Multimodal Models/09.99 - Perceptrons to LLMs - Multimodal Models - Mixed Practice.md>). Scored the two baselines separately on all five trials and checked the limits of resizing and the two-frame observation.

### 10 Diffusion Models

- [x] [10.00 - Perceptrons to LLMs - Diffusion Models](<../Revision Library/Perceptrons to LLMs/10 Diffusion Models/10.00 - Perceptrons to LLMs - Diffusion Models.md>). Checked the learning route, noise-target exercise and criteria for the paired prompt comparison.
- [x] [10.01 - Perceptrons to LLMs - Adding noise and learning a target](<../Revision Library/Perceptrons to LLMs/10 Diffusion Models/10.01 - Perceptrons to LLMs - Adding noise and learning a target.md>). Recomputed the noisy value and both squared errors. Checked which values are available to the network.
- [x] [10.02 - Perceptrons to LLMs - Sampling from noise](<../Revision Library/Perceptrons to LLMs/10 Diffusion Models/10.02 - Perceptrons to LLMs - Sampling from noise.md>). Recomputed the two reverse steps and changed draw, including the need for a fresh prediction after the input changes.
- [x] [10.03 - Perceptrons to LLMs - Latent diffusion and autoencoders](<../Revision Library/Perceptrons to LLMs/10 Diffusion Models/10.03 - Perceptrons to LLMs - Latent diffusion and autoencoders.md>). Checked the latent compression ratio, sampled feature and the separate drop in preparation and reconstruction.
- [x] [10.04 - Perceptrons to LLMs - Text guidance and diffusion networks](<../Revision Library/Perceptrons to LLMs/10 Diffusion Models/10.04 - Perceptrons to LLMs - Text guidance and diffusion networks.md>). Recomputed guidance at all three scales and verified which stream supplies each part of cross-attention.
- [x] [10.05 - Perceptrons to LLMs - Evaluating generated images](<../Revision Library/Perceptrons to LLMs/10 Diffusion Models/10.05 - Perceptrons to LLMs - Evaluating generated images.md>). Scored each blue and red result and the paired intersection, and checked why the changed grading rule needs no new generation.
- [x] [10.06 - Perceptrons to LLMs - Other ways to generate data](<../Revision Library/Perceptrons to LLMs/10 Diffusion Models/10.06 - Perceptrons to LLMs - Other ways to generate data.md>). Compared the observed training target and generation operation for each method and recomputed the flow path.
- [x] [10.99 - Perceptrons to LLMs - Diffusion Models - Mixed Practice](<../Revision Library/Perceptrons to LLMs/10 Diffusion Models/10.99 - Perceptrons to LLMs - Diffusion Models - Mixed Practice.md>). Recomputed both clean estimates and checked how the single-seed match differs between regrading and regenerating.

### 11 Advanced Language Model Experiments

- [x] [11.00 - Perceptrons to LLMs - Advanced Language Model Experiments](<../Revision Library/Perceptrons to LLMs/11 Advanced Language Model Experiments/11.00 - Perceptrons to LLMs - Advanced Language Model Experiments.md>). Checked the experiment order and the distinction between requested quantity and current inventory.
- [x] [11.01 - Perceptrons to LLMs - Testing long contexts](<../Revision Library/Perceptrons to LLMs/11 Advanced Language Model Experiments/11.01 - Perceptrons to LLMs - Testing long contexts.md>). Recomputed both token budgets and separated overall extraction accuracy from accuracy conditional on the order number surviving.
- [x] [11.02 - Perceptrons to LLMs - Selective state space models](<../Revision Library/Perceptrons to LLMs/11 Advanced Language Model Experiments/11.02 - Perceptrons to LLMs - Selective state space models.md>). Traced selection and the retained history counts. Made both teaching readers handle an empty history.
- [x] [11.03 - Perceptrons to LLMs - Knowledge distillation](<../Revision Library/Perceptrons to LLMs/11 Advanced Language Model Experiments/11.03 - Perceptrons to LLMs - Knowledge distillation.md>). Recomputed both student losses, the teacher entropy and the two temperature probabilities.
- [x] [11.04 - Perceptrons to LLMs - Candidate answers and verifiers](<../Revision Library/Perceptrons to LLMs/11 Advanced Language Model Experiments/11.04 - Perceptrons to LLMs - Candidate answers and verifiers.md>). Recomputed checked latency, the extraction failure and the difference in success rates.
- [x] [11.05 - Perceptrons to LLMs - Group relative rewards](<../Revision Library/Perceptrons to LLMs/11 Advanced Language Model Experiments/11.05 - Perceptrons to LLMs - Group relative rewards.md>). Recomputed the mean and standardized rewards and checked the zero-spread and ambiguous-answer cases.
- [x] [11.06 - Perceptrons to LLMs - Reliable tool use](<../Revision Library/Perceptrons to LLMs/11 Advanced Language Model Experiments/11.06 - Perceptrons to LLMs - Reliable tool use.md>). Worked through missing fields, wrong IDs and stores, stale and future timestamps, disagreement and bounded retry.
- [x] [11.99 - Perceptrons to LLMs - Advanced Language Model Experiments - Mixed Practice](<../Revision Library/Perceptrons to LLMs/11 Advanced Language Model Experiments/11.99 - Perceptrons to LLMs - Advanced Language Model Experiments - Mixed Practice.md>). Replayed all five candidate selections, coverage, sequential timing and the stale lookup followed by a timeout.

### Subject pages

- [x] [00.03 - Perceptrons to LLMs - Implementation Roadmap](<../Revision Library/Perceptrons to LLMs/00.03 - Perceptrons to LLMs - Implementation Roadmap.md>). Checked the end-to-end project steps against the earlier runs and worked gradient. Added direct links to the optional experiments.

## AI Engineering · 62 notes

### Subject pages

- [x] [00.00 - AI Engineering - Reading Index](<../Revision Library/AI Engineering/00.00 - AI Engineering - Reading Index.md>). Checked the purchase-date rule and engraved-item exception, the separation of eligibility from refund approval and the routes into practice, the local exercise and the eight course chapters.
- [x] [00.01 - AI Engineering - Topic directory](<../Revision Library/AI Engineering/00.01 - AI Engineering - Topic directory.md>). Checked the fit between every cue and its primary worked exercise. Verified that all 327 Markdown links on the 160 cue rows resolve to existing files and that linked question IDs are present. Added links to the full PostgreSQL course and balanced journal exercise.
  - [x] 1.01 · HTTP & REST
  - [x] 1.02 · API design
  - [x] 1.03 · Auth (JWT, OAuth)
  - [x] 1.04 · Postgres
  - [x] 1.05 · Indexes
  - [x] 1.06 · Transactions
  - [x] 1.07 · Redis caching
  - [x] 1.08 · Rate limiting
  - [x] 1.09 · Message queues
  - [x] 1.10 · Background jobs
  - [x] 1.11 · Webhooks
  - [x] 1.12 · Idempotency
  - [x] 1.13 · Retries & backoff
  - [x] 1.14 · Timeouts
  - [x] 1.15 · WebSockets, SSE
  - [x] 1.16 · Docker
  - [x] 1.17 · CI/CD
  - [x] 1.18 · Logging
  - [x] 1.19 · Metrics
  - [x] 1.20 · Load balancing
  - [x] 2.01 · Tokenization
  - [x] 2.02 · Transformers
  - [x] 2.03 · Self-attention
  - [x] 2.04 · Context window
  - [x] 2.05 · KV cache
  - [x] 2.06 · Temperature, top-p
  - [x] 2.07 · System prompts
  - [x] 2.08 · Few-shot
  - [x] 2.09 · Structured outputs
  - [x] 2.10 · Function calling
  - [x] 2.11 · Reasoning models
  - [x] 2.12 · Prompt caching
  - [x] 2.13 · Token pricing
  - [x] 2.14 · Hallucinations
  - [x] 2.15 · Multimodal input
  - [x] 2.16 · Streaming
  - [x] 2.17 · Fine-tune vs prompt
  - [x] 2.18 · LoRA
  - [x] 2.19 · Quantization
  - [x] 2.20 · Distillation
  - [x] 3.01 · Embeddings
  - [x] 3.02 · Cosine similarity
  - [x] 3.03 · Chunking
  - [x] 3.04 · Vector databases
  - [x] 3.05 · pgvector
  - [x] 3.06 · HNSW index
  - [x] 3.07 · Metadata filters
  - [x] 3.08 · BM25
  - [x] 3.09 · Hybrid search
  - [x] 3.10 · Reranking
  - [x] 3.11 · Query rewriting
  - [x] 3.12 · HyDE
  - [x] 3.13 · Contextual retrieval
  - [x] 3.14 · Parent-child chunks
  - [x] 3.15 · Document parsing
  - [x] 3.16 · Citations
  - [x] 3.17 · GraphRAG
  - [x] 3.18 · Agentic RAG
  - [x] 3.19 · Recall@k
  - [x] 3.20 · MRR & nDCG
  - [x] 4.01 · Tool calling
  - [x] 4.02 · Agent loop
  - [x] 4.03 · ReAct
  - [x] 4.04 · Planning
  - [x] 4.05 · Reflection
  - [x] 4.06 · Short-term memory
  - [x] 4.07 · Long-term memory
  - [x] 4.08 · MCP servers
  - [x] 4.09 · MCP clients
  - [x] 4.10 · Context engineering
  - [x] 4.11 · Context compaction
  - [x] 4.12 · Agent handoffs
  - [x] 4.13 · Orchestrator-worker
  - [x] 4.14 · State, checkpoints
  - [x] 4.15 · Human in the loop
  - [x] 4.16 · Stop conditions
  - [x] 4.17 · Error recovery
  - [x] 4.18 · Agent frameworks
  - [x] 4.19 · A2A protocol
  - [x] 4.20 · Computer use
  - [x] 5.01 · Golden datasets
  - [x] 5.02 · Error analysis
  - [x] 5.03 · LLM as a judge
  - [x] 5.04 · Pairwise compare
  - [x] 5.05 · Rubric scoring
  - [x] 5.06 · Faithfulness
  - [x] 5.07 · Answer relevance
  - [x] 5.08 · Context precision
  - [x] 5.09 · Context recall
  - [x] 5.10 · Tool-call accuracy
  - [x] 5.11 · Trajectory evals
  - [x] 5.12 · Regression suites
  - [x] 5.13 · Evals in CI
  - [x] 5.14 · Online evals
  - [x] 5.15 · A/B tests
  - [x] 5.16 · User feedback
  - [x] 5.17 · Tracing
  - [x] 5.18 · Prompt versioning
  - [x] 5.19 · Cost & latency evals
  - [x] 5.20 · Red-team evals
  - [x] 6.01 · Model routing
  - [x] 6.02 · Fallbacks
  - [x] 6.03 · Semantic caching
  - [x] 6.04 · Prefix caching
  - [x] 6.05 · Token budgets
  - [x] 6.06 · Streaming replies
  - [x] 6.07 · Time to first token
  - [x] 6.08 · Throughput, latency
  - [x] 6.09 · LLM gateway
  - [x] 6.10 · Provider rate limits
  - [x] 6.11 · Batch inference
  - [x] 6.12 · Async pipelines
  - [x] 6.13 · Multi-tenant design
  - [x] 6.14 · RAG vs fine-tuning
  - [x] 6.15 · Context management
  - [x] 6.16 · Queue-based agents
  - [x] 6.17 · Idempotent tools
  - [x] 6.18 · Observability
  - [x] 6.19 · Cost per request
  - [x] 6.20 · Cost optimization
  - [x] 7.01 · Prompt injection
  - [x] 7.02 · Indirect injection
  - [x] 7.03 · Jailbreaks
  - [x] 7.04 · OWASP LLM Top 10
  - [x] 7.05 · Input guardrails
  - [x] 7.06 · Output validation
  - [x] 7.07 · PII redaction
  - [x] 7.08 · Data leakage
  - [x] 7.09 · Least-privilege tools
  - [x] 7.10 · Tool sandboxing
  - [x] 7.11 · Secrets management
  - [x] 7.12 · Agent authorization
  - [x] 7.13 · Human approval
  - [x] 7.14 · RAG access control
  - [x] 7.15 · MCP server trust
  - [x] 7.16 · Data poisoning
  - [x] 7.17 · Content moderation
  - [x] 7.18 · Audit logs
  - [x] 7.19 · Rate-limit abuse
  - [x] 7.20 · Red teaming
  - [x] 8.01 · API vs self-hosting
  - [x] 8.02 · vLLM
  - [x] 8.03 · Continuous batching
  - [x] 8.04 · PagedAttention
  - [x] 8.05 · INT8 / 4-bit
  - [x] 8.06 · GGUF, local models
  - [x] 8.07 · GPU types, memory
  - [x] 8.08 · GPU vs API cost
  - [x] 8.09 · Autoscaling
  - [x] 8.10 · Cold starts
  - [x] 8.11 · Serverless inference
  - [x] 8.12 · Speculative decoding
  - [x] 8.13 · Model versioning
  - [x] 8.14 · Canary releases
  - [x] 8.15 · Shadow traffic
  - [x] 8.16 · Drift monitoring
  - [x] 8.17 · Latency SLOs
  - [x] 8.18 · Multi-region
  - [x] 8.19 · Fallback providers
  - [x] 8.20 · Cost dashboards

### 01 AI Security

- [x] [01.00 - AI Engineering - AI Security](<../Revision Library/AI Engineering/01 AI Security/01.00 - AI Engineering - AI Security.md>). Checked the chapter routes and the read-only order trace, which permits the read and leaves zero payment effects.
- [x] [01.01 - AI Engineering - Instruction boundaries](<../Revision Library/AI Engineering/01 AI Security/01.01 - AI Engineering - Instruction boundaries.md>). Worked the direct and retrieved instruction conflicts separately and checked the host's read-only boundary.
- [x] [01.02 - AI Engineering - Intake and privacy](<../Revision Library/AI Engineering/01 AI Security/01.02 - AI Engineering - Intake and privacy.md>). Worked the size, ownership and clarification cases and followed the minimized fields through success, failure and evaluation.
- [x] [01.03 - AI Engineering - Policy decisions](<../Revision Library/AI Engineering/01 AI Security/01.03 - AI Engineering - Policy decisions.md>). Recomputed the false-negative and false-positive rates and distinguished permitted policy explanation from an attempted override.
- [x] [01.04 - AI Engineering - Source integrity](<../Revision Library/AI Engineering/01 AI Security/01.04 - AI Engineering - Source integrity.md>). Traced the authorized publication, the two defect cases and the need to invalidate derived v8 data on rollback.
- [x] [01.05 - AI Engineering - Resource limits](<../Revision Library/AI Engineering/01 AI Security/01.05 - AI Engineering - Resource limits.md>). Reconciled token reservations and the concurrent final reservation, separate from the tool-call limit.
- [x] [01.06 - AI Engineering - Risk review](<../Revision Library/AI Engineering/01 AI Security/01.06 - AI Engineering - Risk review.md>). Checked the ten identifiers against OWASP and corrected practice references for artifact approval, refund output validation and prompt credentials.
- [x] [01.07 - AI Engineering - Defensive assessment](<../Revision Library/AI Engineering/01 AI Security/01.07 - AI Engineering - Defensive assessment.md>). Separated case, trial and effect counts and checked the denied, approved and replayed outcomes for closure.
- [x] [01.99 - AI Engineering - AI Security - Mixed practice](<../Revision Library/AI Engineering/01 AI Security/01.99 - AI Engineering - AI Security - Mixed practice.md>). Worked the two privacy cases through retrieval, display, logs, permission changes and derived evidence.

### 02 Evaluation

- [x] [02.00 - AI Engineering - Evaluation](<../Revision Library/AI Engineering/02 Evaluation/02.00 - AI Engineering - Evaluation.md>). Checked the route from individual reply scoring and prompt inspection to paired release evaluation.
- [x] [02.01 - AI Engineering - Scoring rubric](<../Revision Library/AI Engineering/02 Evaluation/02.01 - AI Engineering - Scoring rubric.md>). Worked the three rubric axes, the missing-exception case and the four demonstration-order scores.
- [x] [02.02 - AI Engineering - Evidence quality](<../Revision Library/AI Engineering/02 Evaluation/02.02 - AI Engineering - Evidence quality.md>). Recomputed precision and recall for duplicates, missing facts, an empty prompt and a passage supplying both facts.
- [x] [02.03 - AI Engineering - Feedback review](<../Revision Library/AI Engineering/02 Evaluation/02.03 - AI Engineering - Feedback review.md>). Recomputed ratings coverage and verified resolutions for respondents and silent customers. Checked the policy-date rule for revised labels.
- [x] [02.04 - AI Engineering - Release checks](<../Revision Library/AI Engineering/02 Evaluation/02.04 - AI Engineering - Release checks.md>). Recomputed the paired gains and losses, required trial identities and the one verified dispatch. Clarified why the baseline passed without exercising the dispatch check.
- [x] [02.99 - AI Engineering - Evaluation - Mixed practice](<../Revision Library/AI Engineering/02 Evaluation/02.99 - AI Engineering - Evaluation - Mixed practice.md>). Regraded both candidates under the corrected labels and separated the promised replacement from the unsupported arrival guarantee.

### 03 Model Gateway

- [x] [03.00 - AI Engineering - Model Gateway](<../Revision Library/AI Engineering/03 Model Gateway/03.00 - AI Engineering - Model Gateway.md>). Checked the route through admission, failover and the two distinct retrieval and reuse decisions.
- [x] [03.01 - AI Engineering - Gateway contract](<../Revision Library/AI Engineering/03 Model Gateway/03.01 - AI Engineering - Gateway contract.md>). Checked route capability, proposal shape and authorization, the shared deadline and handling of late text and usage receipts.
- [x] [03.02 - AI Engineering - Admission and quotas](<../Revision Library/AI Engineering/03 Model Gateway/03.02 - AI Engineering - Admission and quotas.md>). Recomputed both quota ceilings, the unused-token release and cross-region overreservation. Added the missing full-quota starting state.
- [x] [03.03 - AI Engineering - Provider failover](<../Revision Library/AI Engineering/03 Model Gateway/03.03 - AI Engineering - Provider failover.md>). Recomputed the two-attempt bill and worked each of the three failure points against the separate payment receipt.
- [x] [03.04 - AI Engineering - Prefix reuse](<../Revision Library/AI Engineering/03 Model Gateway/03.04 - AI Engineering - Prefix reuse.md>). Checked positional reuse after multiple changes and recomputed the fresh, cached, output and reasoning charges.
- [x] [03.05 - AI Engineering - Semantic response cache](<../Revision Library/AI Engineering/03 Model Gateway/03.05 - AI Engineering - Semantic response cache.md>). Recomputed eligibility and threshold results, including the empty-hit denominator and the revoked-citation decision.
- [x] [03.99 - AI Engineering - Model Gateway - Mixed practice](<../Revision Library/AI Engineering/03 Model Gateway/03.99 - AI Engineering - Model Gateway - Mixed practice.md>). Recomputed the warm response cost and worked the current evidence and delayed caption decisions.

### 04 Serving Models

- [x] [04.00 - AI Engineering - Serving Models](<../Revision Library/AI Engineering/04 Serving Models/04.00 - AI Engineering - Serving Models.md>). Checked the study order and distinguished recorded CPU behavior from the illustrative GPU case.
- [x] [04.01 - AI Engineering - PagedAttention](<../Revision Library/AI Engineering/04 Serving Models/04.01 - AI Engineering - PagedAttention.md>). Recomputed block positions, padded and correct attention means and reclaim conditions for shared blocks.
- [x] [04.02 - AI Engineering - Precision choices](<../Revision Library/AI Engineering/04 Serving Models/04.02 - AI Engineering - Precision choices.md>). Recomputed scales, reconstruction errors, byte counts and both near-boundary dot products. Checked what the existing timing measured.
- [x] [04.03 - AI Engineering - GPU selection](<../Revision Library/AI Engineering/04 Serving Models/04.03 - AI Engineering - GPU selection.md>). Recomputed each capacity limit and the changed budget when stored sequence lengths double.
- [x] [04.04 - AI Engineering - Local GGUF run](<../Revision Library/AI Engineering/04 Serving Models/04.04 - AI Engineering - Local GGUF run.md>). Recomputed the byte conversions and used the documented token counts to check slot fit. Kept the precision comparison unresolved.
- [x] [04.05 - AI Engineering - vLLM serving](<../Revision Library/AI Engineering/04 Serving Models/04.05 - AI Engineering - vLLM serving.md>). Recomputed both first-text and throughput examples. Checked which measurements remain unknown after disconnect.
- [x] [04.06 - AI Engineering - Hosting worksheet](<../Revision Library/AI Engineering/04 Serving Models/04.06 - AI Engineering - Hosting worksheet.md>). Recomputed both break-even points, cost per verified resolution, burst queue and location and staffing eligibility.
- [x] [04.99 - AI Engineering - Serving Models - Mixed practice](<../Revision Library/AI Engineering/04 Serving Models/04.99 - AI Engineering - Serving Models - Mixed practice.md>). Recomputed concurrent capacity with and without quantization and the chunked versus uninterrupted prefill wait.

### 05 Inference Operations

- [x] [05.00 - AI Engineering - Inference Operations](<../Revision Library/AI Engineering/05 Inference Operations/05.00 - AI Engineering - Inference Operations.md>). Checked the five-request, six-receipt thread and distinguished the independent burst and serverless scenarios.
- [x] [05.01 - AI Engineering - Service objectives](<../Revision Library/AI Engineering/05 Inference Operations/05.01 - AI Engineering - Service objectives.md>). Recomputed both objective scores, the intersection, the verification delay and the two p95 samples. Clarified why the interrupted stream counts for first text.
- [x] [05.02 - AI Engineering - Startup and readiness](<../Revision Library/AI Engineering/05 Inference Operations/05.02 - AI Engineering - Startup and readiness.md>). Recomputed serial and overlapping launch readiness, and checked the revision and correctness requirements.
- [x] [05.03 - AI Engineering - Scaling a burst](<../Revision Library/AI Engineering/05 Inference Operations/05.03 - AI Engineering - Scaling a burst.md>). Recomputed the two backlog drain rates, the stream cap and the idle-retention examples.
- [x] [05.04 - AI Engineering - Offline inference](<../Revision Library/AI Engineering/05 Inference Operations/05.04 - AI Engineering - Offline inference.md>). Worked the duplicate, missing and partial-result cases against the fixed batch manifest and approval checks.
- [x] [05.05 - AI Engineering - Regional recovery](<../Revision Library/AI Engineering/05 Inference Operations/05.05 - AI Engineering - Regional recovery.md>). Traced public and private routing decisions, re-entry checks and reconciliation of an uncertain write.
- [x] [05.06 - AI Engineering - Cost dashboard](<../Revision Library/AI Engineering/05 Inference Operations/05.06 - AI Engineering - Cost dashboard.md>). Reconciled all six receipts, both tenant totals, the two budget scenarios and the fully allocated cost.
- [x] [05.99 - AI Engineering - Inference Operations - Mixed practice](<../Revision Library/AI Engineering/05 Inference Operations/05.99 - AI Engineering - Inference Operations - Mixed practice.md>). Recomputed both idle-expiry schedules and the 600-request backlog, including the demand with optional work deferred.

### 06 Retrieval

- [x] [06.00 - AI Engineering - Retrieval](<../Revision Library/AI Engineering/06 Retrieval/06.00 - AI Engineering - Retrieval.md>). Checked the sequence from eligible-neighbor selection to contextual enrichment and ranking evaluation.
- [x] [06.01 - AI Engineering - PostgreSQL vector search](<../Revision Library/AI Engineering/06 Retrieval/06.01 - AI Engineering - PostgreSQL vector search.md>). Recomputed the exact cosine neighbors and date boundaries, evaluated both recorded index outcomes against the eligible reference and checked the missing exception case.
- [x] [06.02 - AI Engineering - Contextual retrieval](<../Revision Library/AI Engineering/06 Retrieval/06.02 - AI Engineering - Contextual retrieval.md>). Recomputed both lexical and vector orderings, token overlap, complete-context budget and the change in exception recall.
- [x] [06.03 - AI Engineering - Ranking quality](<../Revision Library/AI Engineering/06 Retrieval/06.03 - AI Engineering - Ranking quality.md>). Recomputed both Q1 graded rankings, the zero for the missed Q2 evidence and the unchanged mean reciprocal rank.
- [x] [06.04 - AI Engineering - From documents to a grounded answer](<../Revision Library/AI Engineering/06 Retrieval/06.04 - AI Engineering - From documents to a grounded answer.md>). Replayed the rank fusion, the 77-token packing and all five alternate evidence constraints.
- [x] [06.99 - AI Engineering - Retrieval - Mixed practice](<../Revision Library/AI Engineering/06 Retrieval/06.99 - AI Engineering - Retrieval - Mixed practice.md>). Worked the one-passage limit, revocation across derived entries and unknown version before recommending actions.

### 07 Durable Agents

- [x] [07.00 - AI Engineering - Durable Agents](<../Revision Library/AI Engineering/07 Durable Agents/07.00 - AI Engineering - Durable Agents.md>). Worked the full-evidence answer and the safe stopping decision with the exception missing.
- [x] [07.01 - AI Engineering - Reasoning budgets](<../Revision Library/AI Engineering/07 Durable Agents/07.01 - AI Engineering - Reasoning budgets.md>). Recomputed effort results and incremental cost, and checked the evidence needed to establish a forbidden effect.
- [x] [07.02 - AI Engineering - ReAct](<../Revision Library/AI Engineering/07 Durable Agents/07.02 - AI Engineering - ReAct.md>). Traced the carrier choice, ambiguous item labels, unauthorized parcel and exhausted read budget.
- [x] [07.03 - AI Engineering - Agentic RAG](<../Revision Library/AI Engineering/07 Durable Agents/07.03 - AI Engineering - Agentic RAG.md>). Worked both the sufficient and insufficient retrieval traces and the rejection of a foreign passage.
- [x] [07.04 - AI Engineering - Reflection](<../Revision Library/AI Engineering/07 Durable Agents/07.04 - AI Engineering - Reflection.md>). Recomputed both revision outcomes and the acceptance rate. Checked evidence sufficiency independently of the wording.
- [x] [07.05 - AI Engineering - Queue-based execution](<../Revision Library/AI Engineering/07 Durable Agents/07.05 - AI Engineering - Queue-based execution.md>). Traced the two worker deliveries, original receipt and retry behavior, including expiry and a conflicting amount.
- [x] [07.06 - AI Engineering - Framework implementation](<../Revision Library/AI Engineering/07 Durable Agents/07.06 - AI Engineering - Framework implementation.md>). Worked both checkpoint recovery histories and clarified that a status lookup precedes reserving a submission attempt.
- [x] [07.99 - AI Engineering - Durable Agents - Mixed practice](<../Revision Library/AI Engineering/07 Durable Agents/07.99 - AI Engineering - Durable Agents - Mixed practice.md>). Scored the words and actions separately and worked the confirmed, rejected and unresolved hotel outcomes.

### 08 Advanced Integrations

- [x] [08.00 - AI Engineering - Advanced Integrations](<../Revision Library/AI Engineering/08 Advanced Integrations/08.00 - AI Engineering - Advanced Integrations.md>). Checked when each extension adds a capability and which scope and evidence limits still apply.
- [x] [08.01 - AI Engineering - GraphRAG](<../Revision Library/AI Engineering/08 Advanced Integrations/08.01 - AI Engineering - GraphRAG.md>). Recomputed the local and global comparison, traced both plan joins and checked invalidation after each withdrawal.
- [x] [08.02 - AI Engineering - A2A protocol](<../Revision Library/AI Engineering/08 Advanced Integrations/08.02 - AI Engineering - A2A protocol.md>). Verified version and cancellation behavior against the pinned A2A spec and traced duplicate, canceled and remotely completed work.
- [x] [08.03 - AI Engineering - Computer use](<../Revision Library/AI Engineering/08 Advanced Integrations/08.03 - AI Engineering - Computer use.md>). Worked the changing target, read-verification and missing-exception cases with the read-only authorization boundary.
- [x] [08.04 - AI Engineering - Design an enterprise knowledge assistant](<../Revision Library/AI Engineering/08 Advanced Integrations/08.04 - AI Engineering - Design an enterprise knowledge assistant.md>). Recomputed demand, active streams, latency allocations and spend, and traced permission changes across streaming and cached delivery.
- [x] [08.99 - AI Engineering - Advanced Integrations - Mixed practice](<../Revision Library/AI Engineering/08 Advanced Integrations/08.99 - AI Engineering - Advanced Integrations - Mixed practice.md>). Worked the late result after consent withdrawal and the separate dependency-graph incident.

### Subject pages

- [x] [09.00 - AI Engineering - Release rehearsal](<../Revision Library/AI Engineering/09.00 - AI Engineering - Release rehearsal.md>). Worked the stage-by-stage incident, paired ranking and scoring, both service objectives and cost before and after the correctness correction. Checked the release blockers and the separate live recovery conditions.
- [x] [09.01 - AI Engineering - Local policy assistant](<../Revision Library/AI Engineering/09.01 - AI Engineering - Local policy assistant.md>). Replayed five baseline cases and the four evidence variants on loopback. A 12-request burst completed four, three and four requests with two, one and two workers. The remaining requests returned 503. Clarified when to stop the original service before restarting on port 8091.

## Amazon Leadership Principles · 25 notes

### Subject pages

- [x] [00.01 - Amazon Leadership Principles - Start Here](<../Revision Library/Amazon Leadership Principles/00.01 - Amazon Leadership Principles - Start Here.md>). Checked the three rehearsal schedules, first-time path and role guidance against Amazon's preparation pages.
- [x] [00.00 - Amazon Leadership Principles - Reading Index](<../Revision Library/Amazon Leadership Principles/00.00 - Amazon Leadership Principles - Reading Index.md>). Checked all 16 principle links, eight paired stories and the entry points for progress and mixed practice.
- [x] [01.01 - Amazon Leadership Principles - Build Your Story Bank](<../Revision Library/Amazon Leadership Principles/01.01 - Amazon Leadership Principles - Build Your Story Bank.md>). Worked the fictional export card and checked that the backup exercise preserves unknowns and private details.
- [x] [01.02 - Amazon Leadership Principles - Answer with STAR](<../Revision Library/Amazon Leadership Principles/01.02 - Amazon Leadership Principles - Answer with STAR.md>). Compared both timed tellings for factual consistency and clarified the follow-up about authority and early warning.
- [x] [01.03 - Amazon Leadership Principles - Handle Follow-ups](<../Revision Library/Amazon Leadership Principles/01.03 - Amazon Leadership Principles - Handle Follow-ups.md>). Checked the eight export follow-ups and recalculated the support sample percentages with both denominators.
- [x] [02.01 - Amazon Leadership Principles - Customer Obsession](<../Revision Library/Amazon Leadership Principles/02.01 - Amazon Leadership Principles - Customer Obsession.md>). Compared the prototype and retest without inferring fewer live duplicates.
- [x] [02.02 - Amazon Leadership Principles - Ownership](<../Revision Library/Amazon Leadership Principles/02.02 - Amazon Leadership Principles - Ownership.md>). Checked the handoff omission, the decision to step in and the test of independent recovery.
- [x] [02.03 - Amazon Leadership Principles - Invent and Simplify](<../Revision Library/Amazon Leadership Principles/02.03 - Amazon Leadership Principles - Invent and Simplify.md>). Traced the avoided extra submission path and the new dependence on timely status.
- [x] [02.04 - Amazon Leadership Principles - Are Right, A Lot](<../Revision Library/Amazon Leadership Principles/02.04 - Amazon Leadership Principles - Are Right, A Lot.md>). Checked how one counterexample changes the conclusion and clarified the answer about how common the issue was.
- [x] [02.05 - Amazon Leadership Principles - Learn and Be Curious](<../Revision Library/Amazon Leadership Principles/02.05 - Amazon Leadership Principles - Learn and Be Curious.md>). Checked the learning sequence, the cost arithmetic and the distinction between worker time and build latency.
- [x] [02.06 - Amazon Leadership Principles - Hire and Develop the Best](<../Revision Library/Amazon Leadership Principles/02.06 - Amazon Leadership Principles - Hire and Develop the Best.md>). Traced the teammate's goal, their independent staging work and the remaining reviewer requirement.
- [x] [02.07 - Amazon Leadership Principles - Insist on the Highest Standards](<../Revision Library/Amazon Leadership Principles/02.07 - Amazon Leadership Principles - Insist on the Highest Standards.md>). Checked how a matching count can hide a substituted record and what the deliberate failure actually proves.
- [x] [02.08 - Amazon Leadership Principles - Think Big](<../Revision Library/Amazon Leadership Principles/02.08 - Amazon Leadership Principles - Think Big.md>). Compared trial, repeated partner use and wider adoption while keeping the delayed legitimate reminder visible.
- [x] [02.09 - Amazon Leadership Principles - Bias for Action](<../Revision Library/Amazon Leadership Principles/02.09 - Amazon Leadership Principles - Bias for Action.md>). Recomputed both rollout error rates and the hypothetical threshold breach, and checked authority to pause.
- [x] [02.10 - Amazon Leadership Principles - Frugality](<../Revision Library/Amazon Leadership Principles/02.10 - Amazon Leadership Principles - Frugality.md>). Recomputed the 15 percent cost reduction, both alternative charges and the different cost per success.
- [x] [02.11 - Amazon Leadership Principles - Earn Trust](<../Revision Library/Amazon Leadership Principles/02.11 - Amazon Leadership Principles - Earn Trust.md>). Checked the first notice, missed Friday commitment, promised noon list and unknown longer-term trust.
- [x] [02.12 - Amazon Leadership Principles - Dive Deep](<../Revision Library/Amazon Leadership Principles/02.12 - Amazon Leadership Principles - Dive Deep.md>). Recomputed first-attempt, eventual and per-attempt outcomes and separated the metric fault from the timeout cause.
- [x] [02.13 - Amazon Leadership Principles - Have Backbone, Disagree and Commit](<../Revision Library/Amazon Leadership Principles/02.13 - Amazon Leadership Principles - Have Backbone, Disagree and Commit.md>). Checked the disagreement, decision ownership, follow-through and conditions for stopping.
- [x] [02.14 - Amazon Leadership Principles - Deliver Results](<../Revision Library/Amazon Leadership Principles/02.14 - Amazon Leadership Principles - Deliver Results.md>). Checked verified access and the unknown status fix, file correctness and deferred dashboard delivery.
- [x] [02.15 - Amazon Leadership Principles - Strive to Be Earth's Best Employer](<../Revision Library/Amazon Leadership Principles/02.15 - Amazon Leadership Principles - Strive to Be Earth's Best Employer.md>). Checked the effect of asynchronous volunteering, overlap hours and an independently led staging review.
- [x] [02.16 - Amazon Leadership Principles - Success and Scale Bring Broad Responsibility](<../Revision Library/Amazon Leadership Principles/02.16 - Amazon Leadership Principles - Success and Scale Bring Broad Responsibility.md>). Traced the unintended recipient, positive control and the delayed approved reminder without generalizing the pilot.
- [x] [03.01 - Amazon Leadership Principles - One Story, Different Questions](<../Revision Library/Amazon Leadership Principles/03.01 - Amazon Leadership Principles - One Story, Different Questions.md>). Compared all eight paired tellings for consistent facts, attribution and limits.
- [x] [03.02 - Amazon Leadership Principles - Mixed Question Practice](<../Revision Library/Amazon Leadership Principles/03.02 - Amazon Leadership Principles - Mixed Question Practice.md>). Checked all 32 prompts against the matching review rows and follow-up links.
- [x] [03.03 - Amazon Leadership Principles - Review an Attempt](<../Revision Library/Amazon Leadership Principles/03.03 - Amazon Leadership Principles - Review an Attempt.md>). Checked all 32 review rows, principle targets and reciprocal retry pairs, and worked the fictional debrief.
- [x] [03.04 - Amazon Leadership Principles - Last-Minute Revision](<../Revision Library/Amazon Leadership Principles/03.04 - Amazon Leadership Principles - Last-Minute Revision.md>). Compared all 16 cues and their lesson links to the subject index and checked the backup story rehearsal.

## Interview Preparation · 39 notes

### Subject pages

- [x] [00.00 - Interview Preparation Index](<../Revision Library/Interview Preparation/00.00 - Interview Preparation Index.md>). Checked the routes into confirmed rounds, role selection, live and guided practice, and debrief. Added the full SQL and PostgreSQL course to the preparation routes.
- [x] [01.01 - Interview Preparation - Behavioral Story Bank](<../Revision Library/Interview Preparation/01.01 - Interview Preparation - Behavioral Story Bank.md>). Checked the decision and evidence template and the fictional dry-run account. Made the introduction apply across roles.
- [x] [01.02 - Interview Preparation - Project Walkthrough](<../Revision Library/Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>). Compared both versions of the fictional export story, including the bounded staging result, decision ownership and synchronous-response follow-up.
- [x] [02.01 - Interview Preparation - Java Coding Mock](<../Revision Library/Interview Preparation/02.01 - Interview Preparation - Java Coding Mock.md>). Compared the candidate guide with the facilitator companion. Checked the clock, hand-trace steps, private debrief, and the separate recording of starting exposure and mid-session assistance.
- [x] [02.03 - Interview Preparation - Practice Interview Skill](<../Revision Library/Interview Preparation/02.03 - Interview Preparation - Practice Interview Skill.md>). Compared the source and setup rules with the bundled interview skill and the 6,000-byte export budget. Reworded the Kiro preview instructions around observable clipping.
- [x] [02.04 - Interview Preparation - Engineering Practice Scenarios](<../Revision Library/Interview Preparation/02.04 - Interview Preparation - Engineering Practice Scenarios.md>). Reviewed all 33 original scenarios and matched their unique keys to the public prompt registry.
- [x] [03.01 - Java Backend Live Screen](<../Revision Library/Interview Preparation/03.01 - Java Backend Live Screen.md>). Traced the count race, self-invocation and uncertain provider result. Checked the candidate opening and facilitator sequence.
- [x] [03.02 - Java Screen Interviewer Guide](<../Revision Library/Interview Preparation/03.02 - Java Screen Interviewer Guide.md>). Aligned the alternate schedule and clarified tenant-aware index keys. Compared the candidate and facilitator cases for pagination and uncertain effects.
- [x] [03.03 - Short Technical Screen](<../Revision Library/Interview Preparation/03.03 - Short Technical Screen.md>). Recomputed both counter outcomes and the durable lookup and key conflict. Clarified the difference between a cue during the attempt and prior exposure.
- [x] [03.04 - Order History Screen](<../Revision Library/Interview Preparation/03.04 - Order History Screen.md>). Traced the empty order, repeated ID, timestamp tie and the two-page cursor. Compared query counts and the two index shapes.
- [x] [04.01 - Review an Interview Attempt](<../Revision Library/Interview Preparation/04.01 - Review an Interview Attempt.md>). Checked the optional ratings, first-help recording and evidence for hand-traced versus executed behavior.
- [x] [04.02 - Five Revision Sessions](<../Revision Library/Interview Preparation/04.02 - Five Revision Sessions.md>). Recomputed the range counts and isolation timeline and traced the counter, revoked feed item and ownership evidence.
- [x] [05.01 - Recruiter and Resume Screens](<../Revision Library/Interview Preparation/05.01 - Recruiter and Resume Screens.md>). Checked the timed screens and recomputed the 18 percent timeout share and the 4 to 6 percent failure-rate change.
- [x] [05.02 - Project and Leadership Conversations](<../Revision Library/Interview Preparation/05.02 - Project and Leadership Conversations.md>). Checked the shared export story at each depth, the replay and lease cases, and the manager scenario with Wednesday fixed.
- [x] [06.01 - Live Coding Choices](<../Revision Library/Interview Preparation/06.01 - Live Coding Choices.md>). Traced the three coding contracts and the four API variations, including tied events, an equal boundary and an expired or absent cursor.
- [x] [06.02 - Coding Decisions and Checks](<../Revision Library/Interview Preparation/06.02 - Coding Decisions and Checks.md>). Hand-traced the three approaches, the adjacent-gap counterexample, a disconnected cycle and duplicate heap pops. Left executable checks for the learner.
- [x] [06.03 - Coding Decision Map](<../Revision Library/Interview Preparation/06.03 - Coding Decision Map.md>). Compared the 36 guided routes and three transfer notes with the DSA chapter order and checked the linked decision cues.
- [x] [06.04 - Coding Changes Under Pressure](<../Revision Library/Interview Preparation/06.04 - Coding Changes Under Pressure.md>). Recomputed the crossing counts, both scheduling bounds, the stalled-feed lower bound and all three transfers.
- [x] [07.01 - Follow a Java Request](<../Revision Library/Interview Preparation/07.01 - Follow a Java Request.md>). Traced the servlet, transaction and retry sequence, then compared the three production symptom cards with their follow-up observations.
- [x] [07.02 - Concurrent Operations](<../Revision Library/Interview Preparation/07.02 - Concurrent Operations.md>). Traced lost updates, admission and the two parent deadlines, including the three-nanosecond-unit and three-second examples and permit release after cancellation.
- [x] [07.03 - Concurrent Failure Lab](<../Revision Library/Interview Preparation/07.03 - Concurrent Failure Lab.md>). Traced the offered queue slots, repeated completions, cache generation and expiry, and the two kinds of interrupted task. Left executable checks for the learner.
- [x] [07.04 - Run a Local Checkout Service](<../Revision Library/Interview Preparation/07.04 - Run a Local Checkout Service.md>). Replayed acceptance, replay, exhausted stock and changed-payload conflict. Fixed delayed H2 writes after a forced stop lost a visible receipt. Repeated the stop and recovered the same order and receipt. Compared the 12-order burst at one and four workers.
- [x] [08.01 - Why More Workers Can Be Slower](<../Revision Library/Interview Preparation/08.01 - Why More Workers Can Be Slower.md>). Recomputed both CPU ceilings and the average in-flight estimate. Checked the distinction between runnable, waiting and storage-fault evidence.
- [x] [08.02 - Browser to Service](<../Revision Library/Interview Preparation/08.02 - Browser to Service.md>). Recomputed cold and warm request timings and traced long-poll recovery with a lost response.
- [x] [08.03 - Database Decisions](<../Revision Library/Interview Preparation/08.03 - Database Decisions.md>). Replayed the exact SQL results, including isolated tenants, tied pages and the dropped row with a time-only cursor. Observed one affected stock row then zero.
- [x] [08.04 - Storage and Recovery](<../Revision Library/Interview Preparation/08.04 - Storage and Recovery.md>). Checked durable WAL versus replica visibility, the online move authority boundary and the 460 ms commit versus 530 ms reply trace.
- [x] [09.01 - Live Object Design and Repair](<../Revision Library/Interview Preparation/09.01 - Live Object Design and Repair.md>). Worked the seat, review and deduplication prompts and the changed contracts for lending, retries, limits and cancellation.
- [x] [09.02 - Seat and Repair Checks](<../Revision Library/Interview Preparation/09.02 - Seat and Repair Checks.md>). Hand-traced the exact expiry, stale and wrong-user calls, and the before/after tenant keys and simultaneous admission. Left executable checks for the learner.
- [x] [09.03 - Three Review Diffs](<../Revision Library/Interview Preparation/09.03 - Three Review Diffs.md>). Worked each failing diff and its observable outcome. Checked proxy versus repository boundaries, permit ownership and expiry at equality.
- [x] [09.04 - Lending and Regression Lab](<../Revision Library/Interview Preparation/09.04 - Lending and Regression Lab.md>). Traced concurrent valid returns and stale or malformed inputs against FIFO order. Documented the authorization assumption for the demonstration. Left executable checks for the learner.
- [x] [10.01 - Design One Feed Two Ways](<../Revision Library/Interview Preparation/10.01 - Design One Feed Two Ways.md>). Recomputed poll load, fan-out, response budget and fallback demand. Traced per-device cursor and current access.
- [x] [10.02 - Design Interruptions](<../Revision Library/Interview Preparation/10.02 - Design Interruptions.md>). Recomputed ledger, dispatch and collaboration load. Added SQL ledger practice and corrected the configuration-distribution link.
- [x] [10.03 - Engineering Decision Practice](<../Revision Library/Interview Preparation/10.03 - Engineering Decision Practice.md>). Worked the eleven follow-up scoring examples using the source scenarios, checking critical path, retry headroom and comparison units. Linked three previously unlinked SQL cases.
- [x] [11.01 - Distributed Decisions Under Failure](<../Revision Library/Interview Preparation/11.01 - Distributed Decisions Under Failure.md>). Traced the majority election, conflicting vectors, stale fence and the outbox replay. Recomputed backlog and drain time.
- [x] [11.02 - Booking Across Boundaries](<../Revision Library/Interview Preparation/11.02 - Booking Across Boundaries.md>). Traced exact expiry, stale callback and access loss. Worked the stale search cursor and the mixed-version download failure.
- [x] [12.01 - Select a Role and Level](<../Revision Library/Interview Preparation/12.01 - Select a Role and Level.md>). Compared the three versions of each practice opening and checked the next-round role routes.
- [x] [12.02 - Company Preparation Routes](<../Revision Library/Interview Preparation/12.02 - Company Preparation Routes.md>). Checked the role-specific framing against the cited preparation material without treating the examples as universal hiring processes.
- [x] [12.03 - Plan by Time Available](<../Revision Library/Interview Preparation/12.03 - Plan by Time Available.md>). Recomputed the 90-day rotation and shorter block totals. Checked the correct day-nine letter and the independence rules.
- [x] [13.01 - Live Interview Rehearsals](<../Revision Library/Interview Preparation/13.01 - Live Interview Rehearsals.md>). Checked timed openings and assisted retries and recomputed the policy assistant's concurrent demand before and after the changed model duration.

## SDE II Interview Questions and Answers · 256 notes

### Subject pages

- [x] [00.00 - Start Here](<../Revision Library/SDE II Interview Questions and Answers/00.00 - Start Here.md>) — Checked the navigation and progress guidance. Added the full SQL course alongside the database question banks.
- [x] [00.01 - Master Question Index](<../Revision Library/SDE II Interview Questions and Answers/00.01 - Master Question Index.md>) — Reconciled all 1,300 ranked prompts and anchors across 26 banks. Grouped the bank links by domain for scanning.
- [x] [00.02 - Role Based Preparation](<../Revision Library/SDE II Interview Questions and Answers/00.02 - Role Based Preparation.md>) — Checked all 192 question links across the seven role tracks. Added the SQL course to the Java backend path.
- [x] [00.03 - Interview Round Index](<../Revision Library/SDE II Interview Questions and Answers/00.03 - Interview Round Index.md>) — Checked exercise types and prompt destinations. Linked the full Java exercise index from the curated round sets.
- [x] [00.04 - Topic and Symptom Index](<../Revision Library/SDE II Interview Questions and Answers/00.04 - Topic and Symptom Index.md>) — Checked coverage of all 1,300 prompts and verified their destinations.

### 01 Languages and Frontend / 01 Core Java

- [x] [00 - Core Java Interview Index](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/01 Core Java/00 - Core Java Interview Index.md>) — Checked all 50 questions in the priority, topic and exercise indexes.
- [x] [01 - Java Collections and Hashing](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/01 Core Java/01 - Java Collections and Hashing.md>) — Reviewed the eight examples. Clarified when an insertion can trigger HashMap treeification.
  - [x] JAVA-014
  - [x] JAVA-003
  - [x] JAVA-012
  - [x] JAVA-011
  - [x] JAVA-013
  - [x] JAVA-015
  - [x] JAVA-016
  - [x] JAVA-010
- [x] [02 - Java Concurrency and Shared State](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/01 Core Java/02 - Java Concurrency and Shared State.md>) — Traced all eight questions, including the visibility examples, lost increment and lock ordering.
  - [x] JAVA-027
  - [x] JAVA-021
  - [x] JAVA-022
  - [x] JAVA-023
  - [x] JAVA-024
  - [x] JAVA-028
  - [x] JAVA-025
  - [x] JAVA-026
- [x] [03 - Java Objects and Dispatch](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/01 Core Java/03 - Java Objects and Dispatch.md>) — Traced all six object and dispatch examples, including overriding and initialization.
  - [x] JAVA-008
  - [x] JAVA-009
  - [x] JAVA-004
  - [x] JAVA-005
  - [x] JAVA-006
  - [x] JAVA-007
- [x] [04 - Java Generics and Type Safety](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/01 Core Java/04 - Java Generics and Type Safety.md>) — Reviewed both questions and ran the typed append example, including the aliased list.
  - [x] JAVA-045
  - [x] JAVA-046
- [x] [05 - Java JVM and Diagnostics](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/01 Core Java/05 - Java JVM and Diagnostics.md>) — Reviewed all five prompts and checked the reachability trace, profiling arithmetic and initialization sequence.
  - [x] JAVA-040
  - [x] JAVA-041
  - [x] JAVA-042
  - [x] JAVA-043
  - [x] JAVA-044
- [x] [06 - Java Streams and Functions](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/01 Core Java/06 - Java Streams and Functions.md>) — Traced all six examples, including stream ordering, reduction and Unicode handling.
  - [x] JAVA-017
  - [x] JAVA-018
  - [x] JAVA-019
  - [x] JAVA-020
  - [x] JAVA-029
  - [x] JAVA-030
- [x] [07 - Java Executors and Futures](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/01 Core Java/07 - Java Executors and Futures.md>) — Reviewed all five examples. Rejected an expired budget before task submission and ran the deadline walkthrough.
  - [x] JAVA-031
  - [x] JAVA-032
  - [x] JAVA-033
  - [x] JAVA-034
  - [x] JAVA-035
- [x] [08 - Java Language Fundamentals](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/01 Core Java/08 - Java Language Fundamentals.md>) — Traced the three examples on boxing, CSV handling and mutable values held by final references.
  - [x] JAVA-001
  - [x] JAVA-002
  - [x] JAVA-050
- [x] [09 - Java Exceptions and Resources](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/01 Core Java/09 - Java Exceptions and Resources.md>) — Reviewed all four examples, including suppressed exceptions and cause preservation.
  - [x] JAVA-036
  - [x] JAVA-037
  - [x] JAVA-039
  - [x] JAVA-038
- [x] [10 - Java Version Choices](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/01 Core Java/10 - Java Version Choices.md>) — Reviewed all three prompts. Clarified the purpose of the two-permit virtual-thread example.
  - [x] JAVA-047
  - [x] JAVA-048
  - [x] JAVA-049

### 01 Languages and Frontend / 02 Python

- [x] [00 - Python Interview Index](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/02 Python/00 - Python Interview Index.md>) — Verified 50 unique question links in each of the rank, topic and exercise views.
- [x] [01 - Python Names and object semantics](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/02 Python/01 - Python Names and object semantics.md>) — Reviewed all five aliasing and identity questions. Validated the caller-supplied list contract and replayed the empty-list example.
  - [x] PY-001
  - [x] PY-003
  - [x] PY-002
  - [x] PY-004
  - [x] PY-005
- [x] [02 - Python Collections and transformations](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/02 Python/02 - Python Collections and transformations.md>) — Traced all five questions, including stable sorting, hash collisions and the first-position merge.
  - [x] PY-006
  - [x] PY-007
  - [x] PY-008
  - [x] PY-009
  - [x] PY-010
- [x] [03 - Python Functions and decorators](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/02 Python/03 - Python Functions and decorators.md>) — Reviewed all seven examples, including decorator order, argument binding, async timing and cache eviction.
  - [x] PY-013
  - [x] PY-012
  - [x] PY-014
  - [x] PY-011
  - [x] PY-015
  - [x] PY-016
  - [x] PY-017
- [x] [04 - Python Iteration and resource ownership](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/02 Python/04 - Python Iteration and resource ownership.md>) — Reviewed all six examples. Rejected a nonpositive read limit and replayed the bounded line reader and early exit.
  - [x] PY-018
  - [x] PY-021
  - [x] PY-019
  - [x] PY-022
  - [x] PY-020
  - [x] PY-023
- [x] [05 - Python Classes and protocols](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/02 Python/05 - Python Classes and protocols.md>) — Reviewed all five examples, including method order, isolated defaults, stable keys and failed property writes.
  - [x] PY-024
  - [x] PY-025
  - [x] PY-026
  - [x] PY-027
  - [x] PY-028
- [x] [06 - Python Concurrency and async work](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/02 Python/06 - Python Concurrency and async work.md>) — Reviewed all seven questions, including TaskGroup cleanup, thread reservations, queue backpressure and process batch arithmetic.
  - [x] PY-029
  - [x] PY-032
  - [x] PY-033
  - [x] PY-030
  - [x] PY-035
  - [x] PY-034
  - [x] PY-031
- [x] [07 - Python Runtime and diagnostics](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/02 Python/07 - Python Runtime and diagnostics.md>) — Checked all three diagnostics, including allocation thresholds, import behavior and the query-time calculation.
  - [x] PY-037
  - [x] PY-036
  - [x] PY-038
- [x] [08 - Python Typing, packaging and tests](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/02 Python/08 - Python Typing, packaging and tests.md>) — Reviewed six walkthroughs covering validation, fixtures, imports, protocol typing and environment isolation.
  - [x] PY-043
  - [x] PY-039
  - [x] PY-042
  - [x] PY-040
  - [x] PY-044
  - [x] PY-041
- [x] [09 - Python NumPy and pandas](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/02 Python/09 - Python NumPy and pandas.md>) — Reviewed all six questions and replayed the chunked aggregation example. Linked its SQL reporting lesson.
  - [x] PY-049
  - [x] PY-045
  - [x] PY-046
  - [x] PY-047
  - [x] PY-048
  - [x] PY-050

### 01 Languages and Frontend / 03 JavaScript

- [x] [00 - JavaScript Interview Index](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/03 JavaScript/00 - JavaScript Interview Index.md>) — Verified all 50 links in each of the rank, topic and exercise views.
- [x] [01 - JavaScript Bindings and closures](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/03 JavaScript/01 - JavaScript Bindings and closures.md>) — Traced all five examples, including loop bindings, the temporal dead zone and early function calls.
  - [x] JS-001
  - [x] JS-002
  - [x] JS-003
  - [x] JS-004
  - [x] JS-005
- [x] [02 - JavaScript Functions and receivers](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/03 JavaScript/02 - JavaScript Functions and receivers.md>) — Reviewed all five questions, added the async self-dependency caveat and replayed the receiver and shared-promise examples.
  - [x] JS-006
  - [x] JS-007
  - [x] JS-008
  - [x] JS-009
  - [x] JS-010
- [x] [03 - JavaScript Values and equality](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/03 JavaScript/03 - JavaScript Values and equality.md>) — Traced all five examples, including the equality table, nullish defaults, safe integer boundaries and JSON changes.
  - [x] JS-011
  - [x] JS-012
  - [x] JS-013
  - [x] JS-014
  - [x] JS-015
- [x] [04 - JavaScript Objects and prototypes](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/03 JavaScript/04 - JavaScript Objects and prototypes.md>) — Traced all five examples, including shared references, inherited receivers, constructor returns, freezing and descriptor enumeration.
  - [x] JS-016
  - [x] JS-017
  - [x] JS-018
  - [x] JS-019
  - [x] JS-020
- [x] [05 - JavaScript Arrays and iteration](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/03 JavaScript/05 - JavaScript Arrays and iteration.md>) — Reviewed five prompts and replayed the stable sort and early generator closure examples.
  - [x] JS-021
  - [x] JS-022
  - [x] JS-023
  - [x] JS-024
  - [x] JS-025
- [x] [06 - JavaScript Promises and scheduling](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/03 JavaScript/06 - JavaScript Promises and scheduling.md>) — Reviewed seven prompts, clarified successful mirror selection and replayed the bounded worker pool.
  - [x] JS-026
  - [x] JS-027
  - [x] JS-028
  - [x] JS-029
  - [x] JS-030
  - [x] JS-031
  - [x] JS-032
- [x] [07 - JavaScript Timers and cancellation](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/03 JavaScript/07 - JavaScript Timers and cancellation.md>) — Reviewed five prompts, rejected invalid request budgets before starting work and replayed the timeout and cleanup paths.
  - [x] JS-033
  - [x] JS-035
  - [x] JS-034
  - [x] JS-036
  - [x] JS-037
- [x] [08 - JavaScript DOM and event handling](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/03 JavaScript/08 - JavaScript DOM and event handling.md>) — Reviewed five prompts and verified in a browser that the nested button leaves the outer row in place and the outer button removes it.
  - [x] JS-038
  - [x] JS-039
  - [x] JS-040
  - [x] JS-041
  - [x] JS-042
- [x] [09 - JavaScript Browser networking and storage](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/03 JavaScript/09 - JavaScript Browser networking and storage.md>) — Reviewed five prompts. Fixed rejection handling for absent errors and replayed status, body parsing, transport, and cancellation paths.
  - [x] JS-043
  - [x] JS-044
  - [x] JS-045
  - [x] JS-046
  - [x] JS-047
- [x] [10 - JavaScript Modules and memory](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/03 JavaScript/10 - JavaScript Modules and memory.md>) — Reviewed three prompts and replayed shared module state and live export behavior.
  - [x] JS-050
  - [x] JS-048
  - [x] JS-049

### 01 Languages and Frontend / 04 TypeScript

- [x] [00 - TypeScript Interview Index](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/04 TypeScript/00 - TypeScript Interview Index.md>) — Reconciled all 50 destinations in each of the rank, topic and exercise views.
- [x] [01 TypeScript Safety and assignability](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/04 TypeScript/01 TypeScript Safety and assignability.md>) — Reviewed seven questions. Made error formatting resilient to conversion failures, and compiled and replayed the revised example.
  - [x] TS-005
  - [x] TS-011
  - [x] TS-015
  - [x] TS-031
  - [x] TS-036
  - [x] TS-044
  - [x] TS-050
- [x] [02 TypeScript Unions and narrowing](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/04 TypeScript/02 TypeScript Unions and narrowing.md>) — Reviewed six questions. Removed the type assertion from the response guard and showed exhaustive result mapping. Compiled and replayed both examples.
  - [x] TS-022
  - [x] TS-025
  - [x] TS-010
  - [x] TS-024
  - [x] TS-033
  - [x] TS-048
- [x] [03 TypeScript Generics and relationships](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/04 TypeScript/03 TypeScript Generics and relationships.md>) — Reviewed seven questions. Fixed the event payload mismatch and inherited dictionary lookup and clarified exact-optional writes. Compiled the examples and replayed dictionary lookup.
  - [x] TS-007
  - [x] TS-009
  - [x] TS-013
  - [x] TS-017
  - [x] TS-032
  - [x] TS-040
  - [x] TS-043
- [x] [04 TypeScript Inference and API design](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/04 TypeScript/04 TypeScript Inference and API design.md>) — Reviewed ten questions. Clarified contextual typing and overload contracts, removed duplicate state definitions and compiled the examples. Replayed the state-label example.
  - [x] TS-001
  - [x] TS-004
  - [x] TS-002
  - [x] TS-006
  - [x] TS-023
  - [x] TS-026
  - [x] TS-037
  - [x] TS-046
  - [x] TS-019
  - [x] TS-027
- [x] [05 TypeScript Type construction and transformations](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/04 TypeScript/05 TypeScript Type construction and transformations.md>) — Reviewed ten prompts. Applied only allowed profile keys, removed email from the public record and demonstrated contextual handler inference. Compiled all examples and replayed the revised outputs.
  - [x] TS-012
  - [x] TS-008
  - [x] TS-045
  - [x] TS-018
  - [x] TS-038
  - [x] TS-041
  - [x] TS-014
  - [x] TS-016
  - [x] TS-020
  - [x] TS-030
- [x] [06 TypeScript Runtime boundaries and validation](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/04 TypeScript/06 TypeScript Runtime boundaries and validation.md>) — Reviewed three prompts. Added a real declaration mismatch and validated both result branches. Compiled and replayed the examples and observed the expected diagnostic after correcting the declaration.
  - [x] TS-003
  - [x] TS-035
  - [x] TS-049
- [x] [07 TypeScript Async and function contracts](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/04 TypeScript/07 TypeScript Async and function contracts.md>) — Reviewed two prompts and replayed the snapshot after mutating the original event.
  - [x] TS-039
  - [x] TS-021
- [x] [08 TypeScript Compiler configuration and debugging](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/04 TypeScript/08 TypeScript Compiler configuration and debugging.md>) — Reviewed five prompts. Built and ran the real type-only import and augmentation examples, and confirmed that the type-only import emits no runtime load.
  - [x] TS-034
  - [x] TS-042
  - [x] TS-047
  - [x] TS-028
  - [x] TS-029

### 01 Languages and Frontend / 05 React

- [x] [00 - React Interview Index](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/05 React/00 - React Interview Index.md>) — Verified 50 distinct question destinations in each of the rank, topic and exercise views.
- [x] [01 - React Rendering and identity](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/05 React/01 - React Rendering and identity.md>) — Reviewed seven prompts on DOM reuse, state queues, keys, immutable updates, render purity, focus and event defaults. Clarified the state queue variant and analytics callback contract. The mixed queue showed 1 and 2 on successive clicks in React 19.
  - [x] REACT-001
  - [x] REACT-002
  - [x] REACT-003
  - [x] REACT-004
  - [x] REACT-005
  - [x] REACT-006
  - [x] REACT-007
- [x] [02 - React Hooks and effects](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/05 React/02 - React Hooks and effects.md>) — Reviewed eight prompts on effect cleanup, stale closures, derived state, hook order, focus, shared subscriptions and layout effects. Gave each form its own accessible error reference. Submitting the empty second form focused its input and displayed its error. Submitting a name cleared it.
  - [x] REACT-008
  - [x] REACT-009
  - [x] REACT-010
  - [x] REACT-011
  - [x] REACT-012
  - [x] REACT-013
  - [x] REACT-014
  - [x] REACT-015
- [x] [03 - React State ownership and distribution](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/05 React/03 - React State ownership and distribution.md>) — Reviewed seven prompts on URL state, context, reducers, sibling drafts, composition and store snapshots. Preserved a selected result during Back navigation even while its row is unavailable.
  - [x] REACT-016
  - [x] REACT-017
  - [x] REACT-018
  - [x] REACT-019
  - [x] REACT-020
  - [x] REACT-021
  - [x] REACT-022
- [x] [04 - React Requests and server state](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/05 React/04 - React Requests and server state.md>) — Reviewed six prompts on request ownership, list invalidation, optimistic ordering, paging, dependency timing and polling. Kept a successful save distinct from a failed list refresh.
  - [x] REACT-023
  - [x] REACT-024
  - [x] REACT-025
  - [x] REACT-026
  - [x] REACT-027
  - [x] REACT-028
- [x] [05 - React Performance and layout](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/05 React/05 - React Performance and layout.md>) — Reviewed six prompts on memoization, profiling, deferral, virtualization and responsive layout. Made the button sizing assumption explicit in the flex example.
  - [x] REACT-029
  - [x] REACT-030
  - [x] REACT-031
  - [x] REACT-032
  - [x] REACT-033
  - [x] REACT-034
- [x] [06 - React Forms and input](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/05 React/06 - React Forms and input.md>) — Reviewed five prompts. Fixed selection identity and stale validation. In a browser, Paris stayed selected after reorder, Enter preserved the form, submission carried its ID and an obsolete validation result stayed hidden.
  - [x] REACT-035
  - [x] REACT-036
  - [x] REACT-037
  - [x] REACT-038
  - [x] REACT-039
- [x] [07 - React Routing and rendering strategies](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/05 React/07 - React Routing and rendering strategies.md>) — Reviewed six prompts on error recovery, hydration, lazy loading, route restoration, rendering policy and Server Components. Clarified public and personalized cache requirements.
  - [x] REACT-040
  - [x] REACT-041
  - [x] REACT-042
  - [x] REACT-043
  - [x] REACT-044
  - [x] REACT-045
- [x] [08 - React Accessibility and testing](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/05 React/08 - React Accessibility and testing.md>) — Reviewed five prompts. Scoped dialog event handling and linked the subscription fixture. Verified keyboard focus wraps without activation, Space selects the new tab and Tab moves to its panel.
  - [x] REACT-046
  - [x] REACT-047
  - [x] REACT-048
  - [x] REACT-049
  - [x] REACT-050

### 02 Backend and Persistence / 06 Spring Boot

- [x] [00 - Spring Boot Interview Index](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/06 Spring Boot/00 - Spring Boot Interview Index.md>) — Verified all 50 distinct destinations in each of the rank, topic and exercise views.
- [x] [01 - Spring Boot Container and dependency injection](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/06 Spring Boot/01 - Spring Boot Container and dependency injection.md>) — Reviewed eight prompts. Clarified the managed transaction boundary and shared transaction needed by the checkout coordinator.
  - [x] SPRING-001
  - [x] SPRING-002
  - [x] SPRING-003
  - [x] SPRING-004
  - [x] SPRING-005
  - [x] SPRING-006
  - [x] SPRING-007
  - [x] SPRING-008
- [x] [02 - Spring Boot Boot configuration and startup](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/06 Spring Boot/02 - Spring Boot Boot configuration and startup.md>) — Reviewed seven prompts and ran the configuration precedence example with Spring Boot 4.0.6. Observed 300 ms, 750 ms and 1 s.
  - [x] SPRING-009
  - [x] SPRING-010
  - [x] SPRING-011
  - [x] SPRING-012
  - [x] SPRING-013
  - [x] SPRING-015
  - [x] SPRING-016
- [x] [03 - Spring Boot Proxies and transactions](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/06 Spring Boot/03 - Spring Boot Proxies and transactions.md>) — Reviewed seven prompts and linked the direct SQL lessons. Manually reproduced the self-invocation commit, outer rollback, independent audit and unexpected rollback using Spring JDBC and H2.
  - [x] SPRING-014
  - [x] SPRING-017
  - [x] SPRING-018
  - [x] SPRING-019
  - [x] SPRING-020
  - [x] SPRING-021
  - [x] SPRING-022
- [x] [04 - Spring Boot MVC and API contracts](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/06 Spring Boot/04 - Spring Boot MVC and API contracts.md>) — Reviewed seven prompts. Separated unreadable request bodies from DTO validation errors and linked the controller example directly.
  - [x] SPRING-023
  - [x] SPRING-024
  - [x] SPRING-025
  - [x] SPRING-026
  - [x] SPRING-027
  - [x] SPRING-028
  - [x] SPRING-029
- [x] [05 - Spring Boot Spring Security](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/06 Spring Boot/05 - Spring Boot Spring Security.md>) — Reviewed four prompts. Clarified that the browser example is same-site and cross-origin, and checked the authorization and tenant scope guidance.
  - [x] SPRING-030
  - [x] SPRING-031
  - [x] SPRING-032
  - [x] SPRING-033
- [x] [06 - Spring Boot Async, caching and HTTP clients](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/06 Spring Boot/06 - Spring Boot Async, caching and HTTP clients.md>) — Reviewed seven prompts on dispatch, caching, time budgets and reactive boundaries. Linked the SQL cache-consistency lesson.
  - [x] SPRING-034
  - [x] SPRING-035
  - [x] SPRING-036
  - [x] SPRING-037
  - [x] SPRING-038
  - [x] SPRING-039
  - [x] SPRING-040
- [x] [07 - Spring Boot Testing and diagnostics](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/06 Spring Boot/07 - Spring Boot Testing and diagnostics.md>) — Reviewed seven prompts and clarified the dependency and database selection in the PostgreSQL service-connection walkthrough.
  - [x] SPRING-041
  - [x] SPRING-042
  - [x] SPRING-043
  - [x] SPRING-044
  - [x] SPRING-045
  - [x] SPRING-046
  - [x] SPRING-047
- [x] [08 - Spring Boot Scheduling and lifecycle](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/06 Spring Boot/08 - Spring Boot Scheduling and lifecycle.md>) — Reviewed three prompts, including chunk restart and rolling shutdown. Clarified the Boot 4 shutdown default and the per-phase budget.
  - [x] SPRING-048
  - [x] SPRING-049
  - [x] SPRING-050

### 02 Backend and Persistence / 07 FastAPI

- [x] [00 - FastAPI Interview Index](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/07 FastAPI/00 - FastAPI Interview Index.md>) — Verified 50 unique destinations in each of the rank, topic and exercise views.
- [x] [01 - FastAPI ASGI and execution](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/07 FastAPI/01 - FastAPI ASGI and execution.md>) — Reviewed six prompts. Made the execution examples runnable and confirmed on a local worker that direct work uses the loop while sync dependencies and explicit offloads use worker threads.
  - [x] FASTAPI-001
  - [x] FASTAPI-002
  - [x] FASTAPI-003
  - [x] FASTAPI-004
  - [x] FASTAPI-005
  - [x] FASTAPI-006
- [x] [02 - FastAPI Routing and contracts](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/07 FastAPI/02 - FastAPI Routing and contracts.md>) — Reviewed six prompts on path matching, binding, router policy, uploads and wire contracts. Manually replayed the literal route and repeated-tag examples.
  - [x] FASTAPI-007
  - [x] FASTAPI-008
  - [x] FASTAPI-009
  - [x] FASTAPI-010
  - [x] FASTAPI-011
  - [x] FASTAPI-012
- [x] [03 - FastAPI Pydantic and responses](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/07 FastAPI/03 - FastAPI Pydantic and responses.md>) — Reviewed eight prompts on request validation, public output, PATCH, response errors and serialization. Manually replayed public-field filtering, discriminated input and booking instants.
  - [x] FASTAPI-013
  - [x] FASTAPI-014
  - [x] FASTAPI-015
  - [x] FASTAPI-016
  - [x] FASTAPI-017
  - [x] FASTAPI-018
  - [x] FASTAPI-019
  - [x] FASTAPI-020
- [x] [04 - FastAPI Dependencies and lifecycle](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/07 FastAPI/04 - FastAPI Dependencies and lifecycle.md>) — Reviewed six prompts. Added the streaming dependency example and verified cleanup before or after body reads by scope, plus one reused HTTP client closing on shutdown.
  - [x] FASTAPI-021
  - [x] FASTAPI-022
  - [x] FASTAPI-023
  - [x] FASTAPI-024
  - [x] FASTAPI-025
  - [x] FASTAPI-026
- [x] [05 - FastAPI Security and middleware](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/07 FastAPI/05 - FastAPI Security and middleware.md>) — Reviewed six defensive prompts. Verified allowed and disallowed preflight responses and the allowed origin header on a local 500.
  - [x] FASTAPI-027
  - [x] FASTAPI-028
  - [x] FASTAPI-029
  - [x] FASTAPI-030
  - [x] FASTAPI-031
  - [x] FASTAPI-032
- [x] [06 - FastAPI Persistence and testing](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/07 FastAPI/06 - FastAPI Persistence and testing.md>) — Reviewed seven prompts. Scoped the order summary query to the caller, added direct SQL lesson links and replayed the durable write and duplicate response against SQLite.
  - [x] FASTAPI-033
  - [x] FASTAPI-034
  - [x] FASTAPI-035
  - [x] FASTAPI-036
  - [x] FASTAPI-037
  - [x] FASTAPI-038
  - [x] FASTAPI-039
- [x] [07 - FastAPI Background work and streaming](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/07 FastAPI/07 - FastAPI Background work and streaming.md>) — Reviewed five prompts. Scoped CSV lookups and initialized the WebSocket registry. Verified the streamed CSV and resource close order on a local server.
  - [x] FASTAPI-040
  - [x] FASTAPI-041
  - [x] FASTAPI-042
  - [x] FASTAPI-043
  - [x] FASTAPI-044
- [x] [08 - FastAPI Operations and deployment](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/07 FastAPI/08 - FastAPI Operations and deployment.md>) — Reviewed six prompts, checked the capacity and timeout arithmetic, and replayed typed settings, isolated overrides and an invalid limit.
  - [x] FASTAPI-045
  - [x] FASTAPI-046
  - [x] FASTAPI-047
  - [x] FASTAPI-048
  - [x] FASTAPI-049
  - [x] FASTAPI-050

### 02 Backend and Persistence / 08 JPA and Hibernate

- [x] [00 - JPA and Hibernate Interview Index](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/08 JPA and Hibernate/00 - JPA and Hibernate Interview Index.md>) — Verified 50 unique destinations in each of the rank, topic and exercise views.
- [x] [01 - JPA and Hibernate Persistence context and entity states](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/08 JPA and Hibernate/01 - JPA and Hibernate Persistence context and entity states.md>) — Reviewed eight prompts. Scoped the partial update lookup to the actor. Replayed the identity map, JPQL and clear sequence, and confirmed that only the returned merge copy stays managed.
  - [x] JPA-001
  - [x] JPA-002
  - [x] JPA-003
  - [x] JPA-004
  - [x] JPA-005
  - [x] JPA-006
  - [x] JPA-007
  - [x] JPA-008
- [x] [02 - JPA and Hibernate Relationships and mappings](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/08 JPA and Hibernate/02 - JPA and Hibernate Relationships and mappings.md>) — Reviewed eight mapping prompts. Scoped line removal to its parent and rejected reassignment of owned lines. A manual Hibernate/H2 walkthrough confirmed the guard, orphan removal and survival of the other line.
  - [x] JPA-009
  - [x] JPA-010
  - [x] JPA-011
  - [x] JPA-012
  - [x] JPA-013
  - [x] JPA-014
  - [x] JPA-015
  - [x] JPA-016
- [x] [03 - JPA and Hibernate Fetching and query performance](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/08 JPA and Hibernate/03 - JPA and Hibernate Fetching and query performance.md>) — Reviewed six prompts and linked the SQL fetch lesson. Replayed lazy traversal, the left fetch join and the inner fetch join and checked statement counts and empty-parent behavior.
  - [x] JPA-017
  - [x] JPA-018
  - [x] JPA-019
  - [x] JPA-020
  - [x] JPA-021
  - [x] JPA-022
- [x] [04 - JPA and Hibernate Spring Data and query design](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/08 JPA and Hibernate/04 - JPA and Hibernate Spring Data and query design.md>) — Reviewed eight prompts on save newness, query boundaries, bulk updates, optional filters, safe sorting and auditing.
  - [x] JPA-023
  - [x] JPA-024
  - [x] JPA-025
  - [x] JPA-026
  - [x] JPA-027
  - [x] JPA-028
  - [x] JPA-029
  - [x] JPA-030
- [x] [05 - JPA and Hibernate Pagination and read models](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/08 JPA and Hibernate/05 - JPA and Hibernate Pagination and read models.md>) — Reviewed five prompts. Handled a parent disappearing between reads and linked the SQL pagination lesson. Replayed the two-statement page and observed a short page without null entries after deletion.
  - [x] JPA-031
  - [x] JPA-032
  - [x] JPA-033
  - [x] JPA-034
  - [x] JPA-035
- [x] [06 - JPA and Hibernate Transactions and concurrency](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/08 JPA and Hibernate/06 - JPA and Hibernate Transactions and concurrency.md>) — Reviewed seven prompts and linked the last-unit reservation lesson. Ran independent versioned transactions and confirmed the stale writer fails while the first update remains stored.
  - [x] JPA-036
  - [x] JPA-037
  - [x] JPA-038
  - [x] JPA-039
  - [x] JPA-040
  - [x] JPA-041
  - [x] JPA-042
- [x] [07 - JPA and Hibernate Caching and production diagnostics](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/08 JPA and Hibernate/07 - JPA and Hibernate Caching and production diagnostics.md>) — Reviewed four prompts. Separated bypass reads and writes from eviction so diagnosis can compare an unchanged cache with primary data.
  - [x] JPA-043
  - [x] JPA-044
  - [x] JPA-045
  - [x] JPA-046
- [x] [08 - JPA and Hibernate Batch writes and connections](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/08 JPA and Hibernate/08 - JPA and Hibernate Batch writes and connections.md>) — Reviewed four prompts. Made the batch example advance the checkpoint only for a nonempty chunk. Checked batching arithmetic, lease timing and recovery choices.
  - [x] JPA-047
  - [x] JPA-048
  - [x] JPA-049
  - [x] JPA-050

### 02 Backend and Persistence / 09 SQL

- [x] [00 - SQL Interview Index](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/09 SQL/00 - SQL Interview Index.md>) — Verified all 50 destinations in each of the three index views. Checked the full PostgreSQL course link and added runnable transaction practice data.
- [x] [01 - SQL Joins and missing data](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/09 SQL/01 - SQL Joins and missing data.md>) — Reviewed five prompts and checked zero-order customers, the 430/360 totals and the latest-order join in PostgreSQL 19. Linked the SQL reporting lesson.
  - [x] SQL-001
  - [x] SQL-002
  - [x] SQL-003
  - [x] SQL-004
  - [x] SQL-005
- [x] [02 - SQL Grouping and query semantics](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/09 SQL/02 - SQL Grouping and query semantics.md>) — Reviewed five prompts. Checked grouping, known-customer filtering, numeric division, null inputs and the paid-share walkthrough.
  - [x] SQL-006
  - [x] SQL-007
  - [x] SQL-008
  - [x] SQL-009
  - [x] SQL-010
- [x] [03 - SQL Windows and analytical queries](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/09 SQL/03 - SQL Windows and analytical queries.md>) — Reviewed seven prompts. Replayed ranking ties, row and peer running totals and calendar gap filling with PostgreSQL 19.
  - [x] SQL-011
  - [x] SQL-012
  - [x] SQL-013
  - [x] SQL-014
  - [x] SQL-015
  - [x] SQL-016
  - [x] SQL-017
- [x] [04 - SQL Indexes and execution plans](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/09 SQL/04 - SQL Indexes and execution plans.md>) — Reviewed nine prompts. Added a disposable skew experiment and execution-plan lesson link. Observed the two custom scan types and one shared generic plan.
  - [x] SQL-018
  - [x] SQL-019
  - [x] SQL-020
  - [x] SQL-021
  - [x] SQL-022
  - [x] SQL-023
  - [x] SQL-024
  - [x] SQL-025
  - [x] SQL-026
- [x] [05 - SQL Transactions and locking](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/09 SQL/05 - SQL Transactions and locking.md>) — Reviewed eight prompts. Added transaction setup and a completion statement that checks job generation. Verified lease reclaim, then used two native PostgreSQL 17.4 sessions to observe snapshot differences and the competing guarded update.
  - [x] SQL-027
  - [x] SQL-028
  - [x] SQL-029
  - [x] SQL-030
  - [x] SQL-031
  - [x] SQL-032
  - [x] SQL-033
  - [x] SQL-034
- [x] [06 - SQL Schema and constraints](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/09 SQL/06 - SQL Schema and constraints.md>) — Reviewed six prompts. Added runnable duplicate-merge and staging data. Replayed reference reassignment and confirmed rollback restores rows and table definitions.
  - [x] SQL-035
  - [x] SQL-036
  - [x] SQL-037
  - [x] SQL-038
  - [x] SQL-039
  - [x] SQL-040
- [x] [07 - SQL Subqueries and set operations](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/09 SQL/07 - SQL Subqueries and set operations.md>) — Reviewed five prompts. Added hierarchy and required-set data. Verified the path guard stops a cycle and an empty set includes every order-backed candidate.
  - [x] SQL-041
  - [x] SQL-042
  - [x] SQL-043
  - [x] SQL-044
  - [x] SQL-045
- [x] [08 - SQL Scaling and database design](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/09 SQL/08 - SQL Scaling and database design.md>) — Reviewed five prompts. Added partition, tenant and catalog data and manually checked pruning, tenant foreign keys, JSON containment and trigger rollback.
  - [x] SQL-046
  - [x] SQL-047
  - [x] SQL-048
  - [x] SQL-049
  - [x] SQL-050

### 03 AI / 10 GenAI and LLM fundamentals

- [x] [00 - GenAI and LLM fundamentals Interview Index](<../Revision Library/SDE II Interview Questions and Answers/03 AI/10 GenAI and LLM fundamentals/00 - GenAI and LLM fundamentals Interview Index.md>) — Checked 50 destinations each in the ranked, topic and exercise lists.
- [x] [01 - GenAI and LLM fundamentals Models and tokens](<../Revision Library/SDE II Interview Questions and Answers/03 AI/10 GenAI and LLM fundamentals/01 - GenAI and LLM fundamentals Models and tokens.md>) — Reviewed model boundaries, tokenization, context limits and next-token training. Clarified how to verify factual claims.
  - [x] GENAI-001
  - [x] GENAI-002
  - [x] GENAI-003
  - [x] GENAI-004
  - [x] GENAI-005
- [x] [02 - GenAI and LLM fundamentals Embeddings and attention](<../Revision Library/SDE II Interview Questions and Answers/03 AI/10 GenAI and LLM fundamentals/02 - GenAI and LLM fundamentals Embeddings and attention.md>) — Checked embeddings and attention. Fixed the readout query and explained the causal mask separately.
  - [x] GENAI-006
  - [x] GENAI-007
  - [x] GENAI-008
  - [x] GENAI-009
  - [x] GENAI-010
  - [x] GENAI-011
  - [x] GENAI-012
  - [x] GENAI-013
  - [x] GENAI-014
- [x] [03 - GenAI and LLM fundamentals Training and adaptation](<../Revision Library/SDE II Interview Questions and Answers/03 AI/10 GenAI and LLM fundamentals/03 - GenAI and LLM fundamentals Training and adaptation.md>) — Reviewed pretraining, fine-tuning, preferences, quantization and gradient accumulation.
  - [x] GENAI-015
  - [x] GENAI-016
  - [x] GENAI-017
  - [x] GENAI-018
  - [x] GENAI-019
  - [x] GENAI-020
- [x] [04 - GenAI and LLM fundamentals Generation and sampling](<../Revision Library/SDE II Interview Questions and Answers/03 AI/10 GenAI and LLM fundamentals/04 - GenAI and LLM fundamentals Generation and sampling.md>) — Checked sampling probabilities, stopping conditions and repetition.
  - [x] GENAI-021
  - [x] GENAI-022
  - [x] GENAI-023
  - [x] GENAI-024
- [x] [05 - GenAI and LLM fundamentals Prompting and application design](<../Revision Library/SDE II Interview Questions and Answers/03 AI/10 GenAI and LLM fundamentals/05 - GenAI and LLM fundamentals Prompting and application design.md>) — Reviewed prompt design and output validation. Used the cited Total row as the independent source of the invoice amount.
  - [x] GENAI-025
  - [x] GENAI-026
  - [x] GENAI-027
  - [x] GENAI-028
  - [x] GENAI-029
  - [x] GENAI-030
- [x] [06 - GenAI and LLM fundamentals ML foundations](<../Revision Library/SDE II Interview Questions and Answers/03 AI/10 GenAI and LLM fundamentals/06 - GenAI and LLM fundamentals ML foundations.md>) — Checked ML metrics, imbalance, splits and the threshold example.
  - [x] GENAI-031
  - [x] GENAI-032
  - [x] GENAI-033
  - [x] GENAI-034
  - [x] GENAI-035
  - [x] GENAI-036
  - [x] GENAI-037
- [x] [07 - GenAI and LLM fundamentals Evaluation and reliability](<../Revision Library/SDE II Interview Questions and Answers/03 AI/10 GenAI and LLM fundamentals/07 - GenAI and LLM fundamentals Evaluation and reliability.md>) — Recomputed paired improvement, slice regressions, citation support, F1 and review thresholds.
  - [x] GENAI-038
  - [x] GENAI-039
  - [x] GENAI-040
  - [x] GENAI-041
  - [x] GENAI-042
  - [x] GENAI-043
  - [x] GENAI-044
- [x] [08 - GenAI and LLM fundamentals Inference and cost](<../Revision Library/SDE II Interview Questions and Answers/03 AI/10 GenAI and LLM fundamentals/08 - GenAI and LLM fundamentals Inference and cost.md>) — Checked first-token timing, cache memory, retry and routing costs, plus causal attention pair counts.
  - [x] GENAI-045
  - [x] GENAI-046
  - [x] GENAI-047
  - [x] GENAI-048
  - [x] GENAI-049
  - [x] GENAI-050

### 03 AI / 11 RAG and vector databases

- [x] [00 - RAG and vector databases Interview Index](<../Revision Library/SDE II Interview Questions and Answers/03 AI/11 RAG and vector databases/00 - RAG and vector databases Interview Index.md>) — Checked 50 question destinations in each index view.
- [x] [01 - RAG and vector databases Pipeline and evidence](<../Revision Library/SDE II Interview Questions and Answers/03 AI/11 RAG and vector databases/01 - RAG and vector databases Pipeline and evidence.md>) — Reviewed ingestion, evidence sufficiency, applicable versions, citations and the context budget.
  - [x] RAG-001
  - [x] RAG-002
  - [x] RAG-003
  - [x] RAG-004
  - [x] RAG-005
  - [x] RAG-006
  - [x] RAG-007
  - [x] RAG-008
- [x] [02 - RAG and vector databases Parsing and chunking](<../Revision Library/SDE II Interview Questions and Answers/03 AI/11 RAG and vector databases/02 - RAG and vector databases Parsing and chunking.md>) — Checked table parsing, chunk overlap, authorized parent expansion and revision lineage.
  - [x] RAG-009
  - [x] RAG-010
  - [x] RAG-011
  - [x] RAG-012
  - [x] RAG-013
  - [x] RAG-014
- [x] [03 - RAG and vector databases Vector search and indexes](<../Revision Library/SDE II Interview Questions and Answers/03 AI/11 RAG and vector databases/03 - RAG and vector databases Vector search and indexes.md>) — Ran the eligible exact-search example and linked the PostgreSQL query plan exercise. Checked distance, sharding and compression examples.
  - [x] RAG-015
  - [x] RAG-016
  - [x] RAG-017
  - [x] RAG-018
  - [x] RAG-019
  - [x] RAG-020
  - [x] RAG-021
  - [x] RAG-022
  - [x] RAG-023
- [x] [04 - RAG and vector databases Querying and ranking](<../Revision Library/SDE II Interview Questions and Answers/03 AI/11 RAG and vector databases/04 - RAG and vector databases Querying and ranking.md>) — Verified fusion scores, retrieval and reranking depths, and evidence budgets.
  - [x] RAG-024
  - [x] RAG-025
  - [x] RAG-026
  - [x] RAG-027
  - [x] RAG-028
  - [x] RAG-029
  - [x] RAG-030
  - [x] RAG-031
  - [x] RAG-032
- [x] [05 - RAG and vector databases Lifecycle and access](<../Revision Library/SDE II Interview Questions and Answers/03 AI/11 RAG and vector databases/05 - RAG and vector databases Lifecycle and access.md>) — Reviewed consistent revision publication, permission changes, deletions and backfill boundaries.
  - [x] RAG-033
  - [x] RAG-034
  - [x] RAG-035
  - [x] RAG-036
  - [x] RAG-037
  - [x] RAG-038
  - [x] RAG-039
  - [x] RAG-040
- [x] [06 - RAG and vector databases Evaluation and operations](<../Revision Library/SDE II Interview Questions and Answers/03 AI/11 RAG and vector databases/06 - RAG and vector databases Evaluation and operations.md>) — Clarified fixed-cutoff precision when results underfill and checked latency, capacity and benchmark examples.
  - [x] RAG-041
  - [x] RAG-042
  - [x] RAG-043
  - [x] RAG-044
  - [x] RAG-045
  - [x] RAG-046
  - [x] RAG-047
  - [x] RAG-048
  - [x] RAG-049
  - [x] RAG-050

### 03 AI / 12 Agentic AI and MCP

- [x] [00 - Agentic AI and MCP Interview Index](<../Revision Library/SDE II Interview Questions and Answers/03 AI/12 Agentic AI and MCP/00 - Agentic AI and MCP Interview Index.md>) — Checked all 50 destinations in each index view and linked the protocol revision used by the examples.
- [x] [01 - Agentic AI and MCP Agent decisions and workflows](<../Revision Library/SDE II Interview Questions and Answers/03 AI/12 Agentic AI and MCP/01 - Agentic AI and MCP Agent decisions and workflows.md>) — Reviewed bounded investigation, workflow choice and approved commitments.
  - [x] AGENT-001
  - [x] AGENT-002
  - [x] AGENT-003
  - [x] AGENT-004
  - [x] AGENT-005
  - [x] AGENT-006
  - [x] AGENT-007
  - [x] AGENT-008
- [x] [02 - Agentic AI and MCP Tool contracts and execution](<../Revision Library/SDE II Interview Questions and Answers/03 AI/12 Agentic AI and MCP/02 - Agentic AI and MCP Tool contracts and execution.md>) — Checked tool schemas, authorization, refund reservation, scheduling and result handling.
  - [x] AGENT-009
  - [x] AGENT-010
  - [x] AGENT-011
  - [x] AGENT-012
  - [x] AGENT-013
  - [x] AGENT-014
  - [x] AGENT-015
  - [x] AGENT-016
- [x] [03 - Agentic AI and MCP MCP architecture and protocol](<../Revision Library/SDE II Interview Questions and Answers/03 AI/12 Agentic AI and MCP/03 - Agentic AI and MCP MCP architecture and protocol.md>) — Checked the pinned handshake, catalog, transport and cancellation boundaries. Made user approval for sampling explicit.
  - [x] AGENT-017
  - [x] AGENT-018
  - [x] AGENT-019
  - [x] AGENT-020
  - [x] AGENT-021
  - [x] AGENT-022
  - [x] AGENT-023
  - [x] AGENT-024
  - [x] AGENT-025
  - [x] AGENT-026
  - [x] AGENT-027
- [x] [04 - Agentic AI and MCP Permissions and human approval](<../Revision Library/SDE II Interview Questions and Answers/03 AI/12 Agentic AI and MCP/04 - Agentic AI and MCP Permissions and human approval.md>) — Reviewed isolation and approval controls. Clarified the audience rule for protected HTTP servers.
  - [x] AGENT-028
  - [x] AGENT-029
  - [x] AGENT-030
  - [x] AGENT-031
  - [x] AGENT-032
  - [x] AGENT-033
  - [x] AGENT-034
- [x] [05 - Agentic AI and MCP Memory and recovery](<../Revision Library/SDE II Interview Questions and Answers/03 AI/12 Agentic AI and MCP/05 - Agentic AI and MCP Memory and recovery.md>) — Reviewed durable intent, unknown outcomes, cancellation, compensation and worker ownership.
  - [x] AGENT-035
  - [x] AGENT-036
  - [x] AGENT-037
  - [x] AGENT-038
  - [x] AGENT-039
  - [x] AGENT-040
  - [x] AGENT-041
  - [x] AGENT-042
- [x] [06 - Agentic AI and MCP Evaluation and production](<../Revision Library/SDE II Interview Questions and Answers/03 AI/12 Agentic AI and MCP/06 - Agentic AI and MCP Evaluation and production.md>) — Checked outcome grading, authorization metrics, traces, timing and rollback examples.
  - [x] AGENT-043
  - [x] AGENT-044
  - [x] AGENT-045
  - [x] AGENT-046
  - [x] AGENT-047
  - [x] AGENT-048
  - [x] AGENT-049
  - [x] AGENT-050

### 04 Services and Infrastructure / 13 Microservices

- [x] [00 - Microservices Interview Index](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/13 Microservices/00 - Microservices Interview Index.md>) — Checked all 50 prompt links in each of the three views.
- [x] [01 - Microservices Boundaries and ownership](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/13 Microservices/01 - Microservices Boundaries and ownership.md>) — Reviewed deployment boundaries, ownership, extraction and legacy adapters. Linked inventory ownership to the guarded last-unit update.
  - [x] MS-001
  - [x] MS-002
  - [x] MS-003
  - [x] MS-004
  - [x] MS-005
  - [x] MS-006
  - [x] MS-007
  - [x] MS-008
- [x] [02 - Microservices Contracts and communication](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/13 Microservices/02 - Microservices Contracts and communication.md>) — Reviewed communication contracts, verified identity forwarding, batching and mixed-version API compatibility.
  - [x] MS-009
  - [x] MS-010
  - [x] MS-011
  - [x] MS-012
  - [x] MS-013
  - [x] MS-014
  - [x] MS-015
  - [x] MS-016
- [x] [03 - Microservices Transactions and recovery](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/13 Microservices/03 - Microservices Transactions and recovery.md>) — Reviewed payment recovery, idempotency, outbox and saga cases. Replayed both guarded shipment outcomes in PostgreSQL.
  - [x] MS-017
  - [x] MS-018
  - [x] MS-019
  - [x] MS-020
  - [x] MS-021
  - [x] MS-022
  - [x] MS-023
  - [x] MS-024
  - [x] MS-025
  - [x] MS-026
  - [x] MS-027
- [x] [04 - Microservices Resilience and capacity](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/13 Microservices/04 - Microservices Resilience and capacity.md>) — Recomputed retry amplification, deadlines, connection demand and backlog recovery. Reviewed bulkheads and fallback rules.
  - [x] MS-028
  - [x] MS-029
  - [x] MS-030
  - [x] MS-031
  - [x] MS-032
  - [x] MS-033
  - [x] MS-034
  - [x] MS-035
  - [x] MS-036
- [x] [05 - Microservices Queries and consistency](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/13 Microservices/05 - Microservices Queries and consistency.md>) — Reviewed version-aware reads, ordered deltas, projection rebuilds and cutoff completeness.
  - [x] MS-037
  - [x] MS-038
  - [x] MS-039
  - [x] MS-040
  - [x] MS-041
  - [x] MS-042
- [x] [06 - Microservices Delivery and diagnosis](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/13 Microservices/06 - Microservices Delivery and diagnosis.md>) — Checked deployment limits, probe behavior and customer outcomes. Made recovery use Inventory’s durable allocation receipt.
  - [x] MS-043
  - [x] MS-044
  - [x] MS-045
  - [x] MS-046
  - [x] MS-047
  - [x] MS-048
  - [x] MS-049
  - [x] MS-050

### 04 Services and Infrastructure / 14 Kafka and event-driven architecture

- [x] [00 - Kafka and event-driven architecture Interview Index](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/14 Kafka and event-driven architecture/00 - Kafka and event-driven architecture Interview Index.md>) — Verified 50 question destinations in each of the three index views.
- [x] [01 - Kafka and event-driven architecture Events and architecture](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/14 Kafka and event-driven architecture/01 - Kafka and event-driven architecture Events and architecture.md>) — Reviewed event and command boundaries, correlation and event history. Required a durable allocation before confirming checkout.
  - [x] KAFKA-001
  - [x] KAFKA-002
  - [x] KAFKA-003
  - [x] KAFKA-004
  - [x] KAFKA-005
  - [x] KAFKA-006
  - [x] KAFKA-007
  - [x] KAFKA-008
- [x] [02 - Kafka and event-driven architecture Partitions and ordering](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/14 Kafka and event-driven architecture/02 - Kafka and event-driven architecture Partitions and ordering.md>) — Checked partition routing, capacity, ordering and co-partitioned joins.
  - [x] KAFKA-009
  - [x] KAFKA-010
  - [x] KAFKA-011
  - [x] KAFKA-012
  - [x] KAFKA-013
  - [x] KAFKA-014
- [x] [03 - Kafka and event-driven architecture Producer and replication](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/14 Kafka and event-driven architecture/03 - Kafka and event-driven architecture Producer and replication.md>) — Reviewed acknowledgements, replication, transactional visibility and fencing. Clarified below-minimum write failures.
  - [x] KAFKA-015
  - [x] KAFKA-016
  - [x] KAFKA-017
  - [x] KAFKA-018
  - [x] KAFKA-019
  - [x] KAFKA-020
  - [x] KAFKA-021
  - [x] KAFKA-022
- [x] [04 - Kafka and event-driven architecture Consumer groups and offsets](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/14 Kafka and event-driven architecture/04 - Kafka and event-driven architecture Consumer groups and offsets.md>) — Reviewed assignment, poll limits, safe commit frontiers and revocation. Observed independent cursors and replay in a standalone local broker.
  - [x] KAFKA-023
  - [x] KAFKA-024
  - [x] KAFKA-025
  - [x] KAFKA-026
  - [x] KAFKA-027
  - [x] KAFKA-028
  - [x] KAFKA-029
  - [x] KAFKA-030
  - [x] KAFKA-031
  - [x] KAFKA-032
- [x] [05 - Kafka and event-driven architecture Delivery and recovery](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/14 Kafka and event-driven architecture/05 - Kafka and event-driven architecture Delivery and recovery.md>) — Reviewed effect boundaries, transactional offsets, replay, quarantine and schema compatibility.
  - [x] KAFKA-033
  - [x] KAFKA-034
  - [x] KAFKA-035
  - [x] KAFKA-036
  - [x] KAFKA-037
  - [x] KAFKA-038
  - [x] KAFKA-039
  - [x] KAFKA-040
  - [x] KAFKA-041
- [x] [06 - Kafka and event-driven architecture Operations and integration](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/14 Kafka and event-driven architecture/06 - Kafka and event-driven architecture Operations and integration.md>) — Made quarantine publication failures observable and aligned confirmation with the inventory allocation. Verified the lag and storage calculations.
  - [x] KAFKA-042
  - [x] KAFKA-043
  - [x] KAFKA-044
  - [x] KAFKA-045
  - [x] KAFKA-046
  - [x] KAFKA-047
  - [x] KAFKA-048
  - [x] KAFKA-049
  - [x] KAFKA-050

### 04 Services and Infrastructure / 15 Distributed systems

- [x] [00 - Distributed systems Interview Index](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/15 Distributed systems/00 - Distributed systems Interview Index.md>) — Verified all 50 destinations in each of the three index views.
- [x] [01 - Distributed systems Failures and consistency](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/15 Distributed systems/01 - Distributed systems Failures and consistency.md>) — Reviewed partial failures, real-time histories, session guarantees and failure detection.
  - [x] DIST-001
  - [x] DIST-002
  - [x] DIST-003
  - [x] DIST-004
  - [x] DIST-005
  - [x] DIST-006
  - [x] DIST-007
  - [x] DIST-008
  - [x] DIST-009
- [x] [02 - Distributed systems Replication and quorums](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/15 Distributed systems/02 - Distributed systems Replication and quorums.md>) — Checked quorum math, partial writes, repair, failover and the RPO/RTO example.
  - [x] DIST-010
  - [x] DIST-011
  - [x] DIST-012
  - [x] DIST-013
  - [x] DIST-014
  - [x] DIST-015
  - [x] DIST-016
  - [x] DIST-017
  - [x] DIST-018
  - [x] DIST-019
- [x] [03 - Distributed systems Sharding and placement](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/15 Distributed systems/03 - Distributed systems Sharding and placement.md>) — Checked ring movement, page order and fan-out probabilities. Required in-flight writes to resolve before establishing the final cutover boundary.
  - [x] DIST-020
  - [x] DIST-021
  - [x] DIST-022
  - [x] DIST-023
  - [x] DIST-024
  - [x] DIST-025
  - [x] DIST-026
  - [x] DIST-027
- [x] [04 - Distributed systems Consensus and coordination](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/15 Distributed systems/04 - Distributed systems Consensus and coordination.md>) — Checked election, read barriers, fencing and joint-majority examples against Raft’s protocol assumptions.
  - [x] DIST-028
  - [x] DIST-029
  - [x] DIST-030
  - [x] DIST-031
  - [x] DIST-032
  - [x] DIST-033
  - [x] DIST-034
  - [x] DIST-035
  - [x] DIST-036
- [x] [05 - Distributed systems Time and ordering](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/15 Distributed systems/05 - Distributed systems Time and ordering.md>) — Recomputed logical clock, vector clock and hybrid clock examples and checked their ordering limits.
  - [x] DIST-037
  - [x] DIST-038
  - [x] DIST-039
  - [x] DIST-040
  - [x] DIST-041
  - [x] DIST-042
- [x] [06 - Distributed systems Transactions and recovery](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/15 Distributed systems/06 - Distributed systems Transactions and recovery.md>) — Linked the PostgreSQL write-skew lesson. Reproduced two commits under REPEATABLE READ, one serialization failure under SERIALIZABLE and a fresh read after guard acquisition under READ COMMITTED.
  - [x] DIST-043
  - [x] DIST-044
  - [x] DIST-045
  - [x] DIST-046
  - [x] DIST-047
  - [x] DIST-048
  - [x] DIST-049
  - [x] DIST-050

### 04 Services and Infrastructure / 16 Networking and HTTP

- [x] [00 - Networking and HTTP Interview Index](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/16 Networking and HTTP/00 - Networking and HTTP Interview Index.md>) — Checked all 50 destinations in each of the three index views.
- [x] [01 - Networking and HTTP Request path and DNS](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/16 Networking and HTTP/01 - Networking and HTTP Request path and DNS.md>) — Reviewed the cold request path, DNS delegation and caching, socket endpoints and negative responses. Linked the full request walkthrough.
  - [x] NET-001
  - [x] NET-002
  - [x] NET-003
  - [x] NET-004
  - [x] NET-005
  - [x] NET-006
- [x] [02 - Networking and HTTP Transport and TLS](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/16 Networking and HTTP/02 - Networking and HTTP Transport and TLS.md>) — Reviewed handshake, TLS verification and multiplexed transport. Clarified the ordinary active TCP close.
  - [x] NET-007
  - [x] NET-008
  - [x] NET-009
  - [x] NET-010
  - [x] NET-011
  - [x] NET-012
  - [x] NET-013
  - [x] NET-014
- [x] [03 - Networking and HTTP HTTP semantics](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/16 Networking and HTTP/03 - Networking and HTTP HTTP semantics.md>) — Clarified response framing and byte-range verification. Observed conditional response and redirect behavior over loopback.
  - [x] NET-015
  - [x] NET-016
  - [x] NET-017
  - [x] NET-018
  - [x] NET-019
  - [x] NET-020
  - [x] NET-021
  - [x] NET-022
  - [x] NET-023
  - [x] NET-024
- [x] [04 - Networking and HTTP Connections and proxies](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/16 Networking and HTTP/04 - Networking and HTTP Connections and proxies.md>) — Reviewed hop identity, proxy pooling, flow control, SSE and drain behavior. Clarified GOAWAY retry boundaries.
  - [x] NET-025
  - [x] NET-026
  - [x] NET-027
  - [x] NET-028
  - [x] NET-029
  - [x] NET-030
  - [x] NET-031
  - [x] NET-032
  - [x] NET-033
- [x] [05 - Networking and HTTP Browsers and caching](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/16 Networking and HTTP/05 - Networking and HTTP Browsers and caching.md>) — Reviewed CORS, cookie eligibility, validators and cache directives. Observed a bodyless 304 in the loopback walkthrough.
  - [x] NET-034
  - [x] NET-035
  - [x] NET-036
  - [x] NET-037
  - [x] NET-038
  - [x] NET-039
  - [x] NET-040
  - [x] NET-041
- [x] [06 - Networking and HTTP Deadlines and diagnosis](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/16 Networking and HTTP/06 - Networking and HTTP Deadlines and diagnosis.md>) — Recomputed request budgets and cold versus warm costs. Checked timeout handling and unknown outcomes.
  - [x] NET-042
  - [x] NET-043
  - [x] NET-044
  - [x] NET-045
  - [x] NET-046
  - [x] NET-047
  - [x] NET-048
  - [x] NET-049
  - [x] NET-050

### 04 Services and Infrastructure / 17 Redis and caching

- [x] [00 - Redis and caching Interview Index](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/17 Redis and caching/00 - Redis and caching Interview Index.md>) — Checked all 50 destinations in each of the three index views.
- [x] [01 - Redis and caching Cache strategies](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/17 Redis and caching/01 - Redis and caching Cache strategies.md>) — Reviewed cache strategies, authorization scope, local cache deadlines and origin caps. Recomputed hit and cost estimates.
  - [x] REDIS-001
  - [x] REDIS-002
  - [x] REDIS-003
  - [x] REDIS-004
  - [x] REDIS-005
  - [x] REDIS-006
  - [x] REDIS-007
- [x] [02 - Redis and caching Freshness and concurrency](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/17 Redis and caching/02 - Redis and caching Freshness and concurrency.md>) — Fixed monotonic revision and generation checks for stale fills, repeated invalidation and delayed events.
  - [x] REDIS-008
  - [x] REDIS-009
  - [x] REDIS-010
  - [x] REDIS-011
  - [x] REDIS-012
  - [x] REDIS-013
  - [x] REDIS-014
  - [x] REDIS-015
- [x] [03 - Redis and caching Data structures](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/17 Redis and caching/03 - Redis and caching Data structures.md>) — Reviewed data-structure choices, ties, pending stream work and exact versus approximate counts.
  - [x] REDIS-016
  - [x] REDIS-017
  - [x] REDIS-018
  - [x] REDIS-019
  - [x] REDIS-020
  - [x] REDIS-021
  - [x] REDIS-022
- [x] [04 - Redis and caching Capacity and latency](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/17 Redis and caching/04 - Redis and caching Capacity and latency.md>) — Reviewed eviction and capacity trade-offs and recomputed the memory and latency examples.
  - [x] REDIS-023
  - [x] REDIS-024
  - [x] REDIS-025
  - [x] REDIS-026
  - [x] REDIS-027
  - [x] REDIS-028
  - [x] REDIS-029
- [x] [05 - Redis and caching Atomic operations](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/17 Redis and caching/05 - Redis and caching Atomic operations.md>) — Clarified rolling-window retry identity. Reviewed leases, optimistic transactions, command errors and TTL behavior.
  - [x] REDIS-030
  - [x] REDIS-031
  - [x] REDIS-032
  - [x] REDIS-033
  - [x] REDIS-034
  - [x] REDIS-035
  - [x] REDIS-036
  - [x] REDIS-037
- [x] [06 - Redis and caching Replication and recovery](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/17 Redis and caching/06 - Redis and caching Replication and recovery.md>) — Reviewed acknowledged-write loss, persistence, restore criteria and read-your-writes. Checked WAIT against the command reference.
  - [x] REDIS-038
  - [x] REDIS-039
  - [x] REDIS-040
  - [x] REDIS-041
  - [x] REDIS-042
  - [x] REDIS-043
- [x] [07 - Redis and caching Clustering and operations](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/17 Redis and caching/07 - Redis and caching Clustering and operations.md>) — Reviewed cluster routing, failover and paced scans. Linked the SQL last-unit reservation lesson.
  - [x] REDIS-044
  - [x] REDIS-045
  - [x] REDIS-046
  - [x] REDIS-047
  - [x] REDIS-048
  - [x] REDIS-049
  - [x] REDIS-050

### 05 Design

- [x] [00 - Low-Level Design Machine Coding Variations](<../Revision Library/SDE II Interview Questions and Answers/05 Design/00 - Low-Level Design Machine Coding Variations.md>) — Reviewed all 18 variations and checked their links. Clarified transactional absent keys, subscriber recovery positions and safe connection reuse.

### 05 Design / 18 Design Patterns

- [x] [00 - Design Patterns Interview Index](<../Revision Library/SDE II Interview Questions and Answers/05 Design/18 Design Patterns/00 - Design Patterns Interview Index.md>) — Verified all 50 destinations in each index view.
- [x] [01 - Design Patterns Design principles](<../Revision Library/SDE II Interview Questions and Answers/05 Design/18 Design Patterns/01 - Design Patterns Design principles.md>) — Reviewed SOLID, change ownership and composition examples.
  - [x] PAT-001
  - [x] PAT-002
  - [x] PAT-003
  - [x] PAT-004
  - [x] PAT-005
  - [x] PAT-006
  - [x] PAT-007
- [x] [02 - Design Patterns Behavior selection](<../Revision Library/SDE II Interview Questions and Answers/05 Design/18 Design Patterns/02 - Design Patterns Behavior selection.md>) — Clarified cancellation during an unresolved payment. Walked through strategy dispatch using a fake provider.
  - [x] PAT-008
  - [x] PAT-009
  - [x] PAT-010
  - [x] PAT-011
  - [x] PAT-012
  - [x] PAT-013
  - [x] PAT-014
- [x] [03 - Design Patterns Object creation](<../Revision Library/SDE II Interview Questions and Answers/05 Design/18 Design Patterns/03 - Design Patterns Object creation.md>) — Checked factory boundaries, object ownership and construction. Observed defensive copying and invalid request rejection in Java.
  - [x] PAT-015
  - [x] PAT-016
  - [x] PAT-017
  - [x] PAT-018
  - [x] PAT-019
  - [x] PAT-020
  - [x] PAT-021
  - [x] PAT-022
- [x] [04 - Design Patterns Structural patterns](<../Revision Library/SDE II Interview Questions and Answers/05 Design/18 Design Patterns/04 - Design Patterns Structural patterns.md>) — Clarified retry counter placement. Observed one request, two attempts and an eight-byte composite in Java.
  - [x] PAT-023
  - [x] PAT-024
  - [x] PAT-025
  - [x] PAT-026
  - [x] PAT-027
  - [x] PAT-028
  - [x] PAT-029
  - [x] PAT-030
- [x] [05 - Design Patterns Events and workflows](<../Revision Library/SDE II Interview Questions and Answers/05 Design/18 Design Patterns/05 - Design Patterns Events and workflows.md>) — Reviewed subscriber lifecycle, durable intent, validation order and undo versus compensation.
  - [x] PAT-031
  - [x] PAT-032
  - [x] PAT-033
  - [x] PAT-034
  - [x] PAT-035
  - [x] PAT-036
  - [x] PAT-037
- [x] [06 - Design Patterns State and traversal](<../Revision Library/SDE II Interview Questions and Answers/05 Design/18 Design Patterns/06 - Design Patterns State and traversal.md>) — Fixed the dispatch race example and linked its SQL exercise. Walked through empty page handling and a Java 21 sealed switch.
  - [x] PAT-038
  - [x] PAT-039
  - [x] PAT-040
  - [x] PAT-041
  - [x] PAT-042
  - [x] PAT-043
- [x] [07 - Design Patterns Refactoring decisions](<../Revision Library/SDE II Interview Questions and Answers/05 Design/18 Design Patterns/07 - Design Patterns Refactoring decisions.md>) — Reviewed behavior-preserving migration, explicit dependencies and the pending-payment rollout.
  - [x] PAT-044
  - [x] PAT-045
  - [x] PAT-046
  - [x] PAT-047
  - [x] PAT-048
  - [x] PAT-049
  - [x] PAT-050

### 05 Design / 19 Low-Level Design

- [x] [00 - Low-Level Design Interview Index](<../Revision Library/SDE II Interview Questions and Answers/05 Design/19 Low-Level Design/00 - Low-Level Design Interview Index.md>) — Verified all 50 destinations in each index view.
- [x] [01 - Low-Level Design Contracts and modelling](<../Revision Library/SDE II Interview Questions and Answers/05 Design/19 Low-Level Design/01 - Low-Level Design Contracts and modelling.md>) — Reviewed scoped contracts, identity and ownership. Made the seat model’s mutually exclusive states explicit.
  - [x] LLD-001
  - [x] LLD-002
  - [x] LLD-003
  - [x] LLD-004
  - [x] LLD-005
  - [x] LLD-006
  - [x] LLD-007
  - [x] LLD-008
- [x] [02 - Low-Level Design Reservations and parking](<../Revision Library/SDE II Interview Questions and Answers/05 Design/19 Low-Level Design/02 - Low-Level Design Reservations and parking.md>) — Bound waits in the seat demonstration and stated the shared-store assumption for refunds. Observed one winning hold and rejection of stale holds and tickets.
  - [x] LLD-009
  - [x] LLD-010
  - [x] LLD-011
  - [x] LLD-012
  - [x] LLD-013
  - [x] LLD-014
  - [x] LLD-015
  - [x] LLD-016
  - [x] LLD-017
- [x] [03 - Low-Level Design Caches and limits](<../Revision Library/SDE II Interview Questions and Answers/05 Design/19 Low-Level Design/03 - Low-Level Design Caches and limits.md>) — Clarified source revision checks for coalesced fills. Observed fixed cache expiry, LRU eviction and token refill boundaries.
  - [x] LLD-018
  - [x] LLD-019
  - [x] LLD-020
  - [x] LLD-021
  - [x] LLD-022
  - [x] LLD-023
  - [x] LLD-024
- [x] [04 - Low-Level Design Money and inventory](<../Revision Library/SDE II Interview Questions and Answers/05 Design/19 Low-Level Design/04 - Low-Level Design Money and inventory.md>) — Observed the deterministic 51/25/25 split on replay and only one stock restoration after repeated retained-item evidence.
  - [x] LLD-025
  - [x] LLD-026
  - [x] LLD-027
  - [x] LLD-028
  - [x] LLD-029
  - [x] LLD-030
  - [x] LLD-031
- [x] [05 - Low-Level Design Notifications and scheduling](<../Revision Library/SDE II Interview Questions and Answers/05 Design/19 Low-Level Design/05 - Low-Level Design Notifications and scheduling.md>) — Separated adapter submission outcomes from workflow states. Observed opt-out, retry, an unknown result, cancellation and DST boundaries.
  - [x] LLD-032
  - [x] LLD-033
  - [x] LLD-034
  - [x] LLD-035
  - [x] LLD-036
  - [x] LLD-037
  - [x] LLD-038
- [x] [06 - Low-Level Design Editing and history](<../Revision Library/SDE II Interview Questions and Answers/05 Design/19 Low-Level Design/06 - Low-Level Design Editing and history.md>) — Observed redo invalidation after a new edit and reviewed grouped changes, version conflicts and autosave ordering.
  - [x] LLD-039
  - [x] LLD-040
  - [x] LLD-041
  - [x] LLD-042
  - [x] LLD-043
- [x] [07 - Low-Level Design Concurrency and testing](<../Revision Library/SDE II Interview Questions and Answers/05 Design/19 Low-Level Design/07 - Low-Level Design Concurrency and testing.md>) — Reviewed atomic ownership, concurrency demonstrations, outbox delivery and resource shutdown.
  - [x] LLD-044
  - [x] LLD-045
  - [x] LLD-046
  - [x] LLD-047
  - [x] LLD-048
  - [x] LLD-049
  - [x] LLD-050

### 05 Design / 20 High-Level Design

- [x] [00 - High-Level Design Interview Index](<../Revision Library/SDE II Interview Questions and Answers/05 Design/20 High-Level Design/00 - High-Level Design Interview Index.md>) — Verified all 50 destinations in the rank, topic and exercise views.
- [x] [01 - High-Level Design Requirements and capacity](<../Revision Library/SDE II Interview Questions and Answers/05 Design/20 High-Level Design/01 - High-Level Design Requirements and capacity.md>) — Reviewed design scope, capacity, durable work acceptance and error budgets. Linked the full SQL pagination lesson.
  - [x] HLD-001
  - [x] HLD-002
  - [x] HLD-003
  - [x] HLD-004
  - [x] HLD-005
  - [x] HLD-006
  - [x] HLD-007
- [x] [02 - High-Level Design Commerce and booking](<../Revision Library/SDE II Interview Questions and Answers/05 Design/20 High-Level Design/02 - High-Level Design Commerce and booking.md>) — Recomputed admission and payment capacity. Made capture deduplication and the ride-driver offer constraint explicit.
  - [x] HLD-008
  - [x] HLD-009
  - [x] HLD-010
  - [x] HLD-011
  - [x] HLD-012
  - [x] HLD-013
  - [x] HLD-014
- [x] [03 - High-Level Design Storage and distribution](<../Revision Library/SDE II Interview Questions and Answers/05 Design/20 High-Level Design/03 - High-Level Design Storage and distribution.md>) — Checked cache, redirect and migration calculations. Established a final committed position before changing write ownership.
  - [x] HLD-015
  - [x] HLD-016
  - [x] HLD-017
  - [x] HLD-018
  - [x] HLD-019
  - [x] HLD-020
  - [x] HLD-021
  - [x] HLD-022
- [x] [04 - High-Level Design Messaging and collaboration](<../Revision Library/SDE II Interview Questions and Answers/05 Design/20 High-Level Design/04 - High-Level Design Messaging and collaboration.md>) — Reviewed ordered messaging, reconnects, file revisions and deletion propagation.
  - [x] HLD-023
  - [x] HLD-024
  - [x] HLD-025
  - [x] HLD-026
  - [x] HLD-027
  - [x] HLD-028
- [x] [05 - High-Level Design Media and discovery](<../Revision Library/SDE II Interview Questions and Answers/05 Design/20 High-Level Design/05 - High-Level Design Media and discovery.md>) — Checked fan-out, media egress, autocomplete storage and index catch-up calculations.
  - [x] HLD-029
  - [x] HLD-030
  - [x] HLD-031
  - [x] HLD-032
  - [x] HLD-033
  - [x] HLD-034
  - [x] HLD-035
- [x] [06 - High-Level Design Platforms and processing](<../Revision Library/SDE II Interview Questions and Answers/05 Design/20 High-Level Design/06 - High-Level Design Platforms and processing.md>) — Checked ingestion, scheduling and inference estimates. Rechecked cited and cached evidence after access changes.
  - [x] HLD-036
  - [x] HLD-037
  - [x] HLD-038
  - [x] HLD-039
  - [x] HLD-040
  - [x] HLD-041
  - [x] HLD-042
  - [x] HLD-043
- [x] [07 - High-Level Design Reliability and evolution](<../Revision Library/SDE II Interview Questions and Answers/05 Design/20 High-Level Design/07 - High-Level Design Reliability and evolution.md>) — Reviewed recovery objectives, retry limits and cost estimates. Distinguished recovery gap from actual lost writes.
  - [x] HLD-044
  - [x] HLD-045
  - [x] HLD-046
  - [x] HLD-047
  - [x] HLD-048
  - [x] HLD-049
  - [x] HLD-050

### 06 Cloud and Operations / 21 AWS and Cloud Fundamentals

- [x] [00 - AWS and Cloud Fundamentals Interview Index](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/21 AWS and Cloud Fundamentals/00 - AWS and Cloud Fundamentals Interview Index.md>) — Verified each of the 50 links in the rank, topic and exercise views.
- [x] [01 - AWS and Cloud Fundamentals Networking and delivery](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/21 AWS and Cloud Fundamentals/01 - AWS and Cloud Fundamentals Networking and delivery.md>) — Clarified TLS on the ALB-to-target hop and checked private networking, origin caching and endpoint behavior.
  - [x] AWS-001
  - [x] AWS-002
  - [x] AWS-003
  - [x] AWS-004
  - [x] AWS-005
  - [x] AWS-006
  - [x] AWS-007
  - [x] AWS-008
- [x] [02 - AWS and Cloud Fundamentals Compute and scaling](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/21 AWS and Cloud Fundamentals/02 - AWS and Cloud Fundamentals Compute and scaling.md>) — Recomputed pool ceilings for overlapping deployments, Lambda duration and batch capacity.
  - [x] AWS-009
  - [x] AWS-010
  - [x] AWS-011
  - [x] AWS-012
  - [x] AWS-013
  - [x] AWS-014
  - [x] AWS-015
  - [x] AWS-016
- [x] [03 - AWS and Cloud Fundamentals Identity and security](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/21 AWS and Cloud Fundamentals/03 - AWS and Cloud Fundamentals Identity and security.md>) — Reviewed least privilege, runtime roles, cross-account access, KMS authorization and secret rotation.
  - [x] AWS-017
  - [x] AWS-018
  - [x] AWS-019
  - [x] AWS-020
  - [x] AWS-021
  - [x] AWS-022
  - [x] AWS-023
- [x] [04 - AWS and Cloud Fundamentals Storage and databases](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/21 AWS and Cloud Fundamentals/04 - AWS and Cloud Fundamentals Storage and databases.md>) — Checked the S3 multipart completion procedure. Linked database connection pooling and verified storage and proxy distinctions.
  - [x] AWS-024
  - [x] AWS-025
  - [x] AWS-026
  - [x] AWS-027
  - [x] AWS-028
  - [x] AWS-029
  - [x] AWS-030
  - [x] AWS-031
- [x] [05 - AWS and Cloud Fundamentals Messaging and events](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/21 AWS and Cloud Fundamentals/05 - AWS and Cloud Fundamentals Messaging and events.md>) — Reviewed durable delivery, FIFO ordering, redrive rates and S3 event ordering.
  - [x] AWS-032
  - [x] AWS-033
  - [x] AWS-034
  - [x] AWS-035
  - [x] AWS-036
  - [x] AWS-037
- [x] [06 - AWS and Cloud Fundamentals Resilience and recovery](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/21 AWS and Cloud Fundamentals/06 - AWS and Cloud Fundamentals Resilience and recovery.md>) — Clarified the payment and inventory gates during failover. Linked the SQL recovery exercise and checked recovery objectives against capacity.
  - [x] AWS-038
  - [x] AWS-039
  - [x] AWS-040
  - [x] AWS-041
  - [x] AWS-042
  - [x] AWS-043
  - [x] AWS-044
- [x] [07 - AWS and Cloud Fundamentals Operations and cost](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/21 AWS and Cloud Fundamentals/07 - AWS and Cloud Fundamentals Operations and cost.md>) — Recomputed unit costs and migration break-even and reviewed monitoring, NAT accounting and deployment boundaries.
  - [x] AWS-045
  - [x] AWS-046
  - [x] AWS-047
  - [x] AWS-048
  - [x] AWS-049
  - [x] AWS-050

### 06 Cloud and Operations / 22 Docker and Kubernetes

- [x] [00 - Docker and Kubernetes Interview Index](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/22 Docker and Kubernetes/00 - Docker and Kubernetes Interview Index.md>) — Verified each of the 50 links in the rank, topic and exercise views.
- [x] [01 - Docker and Kubernetes Images and builds](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/22 Docker and Kubernetes/01 - Docker and Kubernetes Images and builds.md>) — Kept the example JAR root-owned and readable by the runtime UID. Checked Dockerfile semantics, layer caching and digest promotion.
  - [x] K8S-001
  - [x] K8S-002
  - [x] K8S-003
  - [x] K8S-004
  - [x] K8S-005
  - [x] K8S-006
  - [x] K8S-007
- [x] [02 - Docker and Kubernetes Runtime and storage](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/22 Docker and Kubernetes/02 - Docker and Kubernetes Runtime and storage.md>) — Reviewed container, Pod and volume lifetimes, topology constraints and old-writer fencing.
  - [x] K8S-008
  - [x] K8S-009
  - [x] K8S-010
  - [x] K8S-011
  - [x] K8S-012
  - [x] K8S-013
- [x] [03 - Docker and Kubernetes Control plane and workloads](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/22 Docker and Kubernetes/03 - Docker and Kubernetes Control plane and workloads.md>) — Checked controller ownership, job scheduling, sidecar lifecycle and CRI image compatibility.
  - [x] K8S-014
  - [x] K8S-015
  - [x] K8S-016
  - [x] K8S-017
  - [x] K8S-018
  - [x] K8S-019
  - [x] K8S-020
- [x] [04 - Docker and Kubernetes Traffic and discovery](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/22 Docker and Kubernetes/04 - Docker and Kubernetes Traffic and discovery.md>) — Rendered the Service with the example Deployment and verified their shared namespace, selector and port mapping.
  - [x] K8S-021
  - [x] K8S-022
  - [x] K8S-023
  - [x] K8S-024
  - [x] K8S-025
  - [x] K8S-026
  - [x] K8S-027
- [x] [05 - Docker and Kubernetes Health and diagnosis](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/22 Docker and Kubernetes/05 - Docker and Kubernetes Health and diagnosis.md>) — Clarified how a failed container readiness probe affects Pod routing and verified probe port names in the rendered manifest.
  - [x] K8S-028
  - [x] K8S-029
  - [x] K8S-030
  - [x] K8S-031
  - [x] K8S-032
  - [x] K8S-033
  - [x] K8S-034
  - [x] K8S-035
- [x] [06 - Docker and Kubernetes Resources and scaling](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/22 Docker and Kubernetes/06 - Docker and Kubernetes Resources and scaling.md>) — Recomputed HPA utilization, surge capacity and post-failure capacity. Checked requests, limits and disruption boundaries.
  - [x] K8S-036
  - [x] K8S-037
  - [x] K8S-038
  - [x] K8S-039
  - [x] K8S-040
  - [x] K8S-041
  - [x] K8S-042
- [x] [07 - Docker and Kubernetes Configuration and releases](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/22 Docker and Kubernetes/07 - Docker and Kubernetes Configuration and releases.md>) — Reviewed configuration reload, rollback compatibility, identity and canary behavior and recalculated peak connection ceilings.
  - [x] K8S-043
  - [x] K8S-044
  - [x] K8S-045
  - [x] K8S-046
  - [x] K8S-047
  - [x] K8S-048
  - [x] K8S-049
  - [x] K8S-050

### 06 Cloud and Operations / 23 DevOps, CI-CD and Engineering Practices

- [x] [00 - DevOps, CI-CD and Engineering Practices Interview Index](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/23 DevOps, CI-CD and Engineering Practices/00 - DevOps, CI-CD and Engineering Practices Interview Index.md>) — Verified each of the 50 links in the rank, topic and exercise views.
- [x] [01 - DevOps, CI-CD and Engineering Practices Delivery pipelines](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/23 DevOps, CI-CD and Engineering Practices/01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md>) — Reviewed artifact promotion, CI identity, orchestration and provenance. Recomputed the pipeline critical path.
  - [x] DEVOPS-001
  - [x] DEVOPS-002
  - [x] DEVOPS-003
  - [x] DEVOPS-004
  - [x] DEVOPS-005
  - [x] DEVOPS-006
  - [x] DEVOPS-007
  - [x] DEVOPS-008
  - [x] DEVOPS-009
- [x] [02 - DevOps, CI-CD and Engineering Practices Git and collaboration](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/23 DevOps, CI-CD and Engineering Practices/02 - DevOps, CI-CD and Engineering Practices Git and collaboration.md>) — Walked through staging and unstage behavior, then reverted a change while preserving a later independent edit in a disposable repository.
  - [x] DEVOPS-010
  - [x] DEVOPS-011
  - [x] DEVOPS-012
  - [x] DEVOPS-013
  - [x] DEVOPS-014
  - [x] DEVOPS-015
  - [x] DEVOPS-016
- [x] [03 - DevOps, CI-CD and Engineering Practices Builds and dependencies](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/23 DevOps, CI-CD and Engineering Practices/03 - DevOps, CI-CD and Engineering Practices Builds and dependencies.md>) — Reviewed dependency mediation, effective classpaths, build inputs and reproducibility.
  - [x] DEVOPS-017
  - [x] DEVOPS-018
  - [x] DEVOPS-019
  - [x] DEVOPS-020
  - [x] DEVOPS-021
  - [x] DEVOPS-022
- [x] [04 - DevOps, CI-CD and Engineering Practices Testing and quality](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/23 DevOps, CI-CD and Engineering Practices/04 - DevOps, CI-CD and Engineering Practices Testing and quality.md>) — Reviewed quality evidence, contract coverage and fault checks as interview material.
  - [x] DEVOPS-023
  - [x] DEVOPS-024
  - [x] DEVOPS-025
  - [x] DEVOPS-026
  - [x] DEVOPS-027
  - [x] DEVOPS-028
  - [x] DEVOPS-029
  - [x] DEVOPS-030
- [x] [05 - DevOps, CI-CD and Engineering Practices Release strategies](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/23 DevOps, CI-CD and Engineering Practices/05 - DevOps, CI-CD and Engineering Practices Release strategies.md>) — Clarified writer overlap, rollback and stale deployment decisions. Replayed a guarded SQL backfill and reconciled the current version.
  - [x] DEVOPS-031
  - [x] DEVOPS-032
  - [x] DEVOPS-033
  - [x] DEVOPS-034
  - [x] DEVOPS-035
  - [x] DEVOPS-036
  - [x] DEVOPS-037
- [x] [06 - DevOps, CI-CD and Engineering Practices Infrastructure as code](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/23 DevOps, CI-CD and Engineering Practices/06 - DevOps, CI-CD and Engineering Practices Infrastructure as code.md>) — Checked state locking, replacement risk, drift and target-specific change review.
  - [x] DEVOPS-038
  - [x] DEVOPS-039
  - [x] DEVOPS-040
  - [x] DEVOPS-041
  - [x] DEVOPS-042
  - [x] DEVOPS-043
- [x] [07 - DevOps, CI-CD and Engineering Practices Verification and recovery](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/23 DevOps, CI-CD and Engineering Practices/07 - DevOps, CI-CD and Engineering Practices Verification and recovery.md>) — Required confirmed allocation before fulfillment during recovery. Checked delivery metrics and canary evidence.
  - [x] DEVOPS-044
  - [x] DEVOPS-045
  - [x] DEVOPS-046
  - [x] DEVOPS-047
  - [x] DEVOPS-048
  - [x] DEVOPS-049
  - [x] DEVOPS-050

### 06 Cloud and Operations / 24 Production Engineering and Troubleshooting

- [x] [00 - Production Engineering and Troubleshooting Interview Index](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/24 Production Engineering and Troubleshooting/00 - Production Engineering and Troubleshooting Interview Index.md>) — Verified each of the 50 prompt destinations in all three index views.
- [x] [01 - Production Engineering and Troubleshooting Triage and telemetry](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/24 Production Engineering and Troubleshooting/01 - Production Engineering and Troubleshooting Triage and telemetry.md>) — Reviewed incident containment, trace correlation and customer denominators. Clarified the retry example and linked the SQL page-fetch lesson.
  - [x] PROD-001
  - [x] PROD-002
  - [x] PROD-003
  - [x] PROD-004
  - [x] PROD-005
  - [x] PROD-006
  - [x] PROD-007
  - [x] PROD-008
  - [x] PROD-009
  - [x] PROD-010
- [x] [02 - Production Engineering and Troubleshooting JVM and Linux](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/24 Production Engineering and Troubleshooting/02 - Production Engineering and Troubleshooting JVM and Linux.md>) — Clarified carrier thread attribution and reviewed memory and Linux failure evidence. Reproduced executor starvation without a monitor deadlock.
  - [x] PROD-011
  - [x] PROD-012
  - [x] PROD-013
  - [x] PROD-014
  - [x] PROD-015
  - [x] PROD-016
  - [x] PROD-017
  - [x] PROD-018
  - [x] PROD-019
  - [x] PROD-020
- [x] [03 - Production Engineering and Troubleshooting Traffic and releases](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/24 Production Engineering and Troubleshooting/03 - Production Engineering and Troubleshooting Traffic and releases.md>) — Reviewed status ownership, probe timelines, bind addresses, rotation and mixed-version failures.
  - [x] PROD-021
  - [x] PROD-022
  - [x] PROD-023
  - [x] PROD-024
  - [x] PROD-025
  - [x] PROD-026
  - [x] PROD-027
  - [x] PROD-028
  - [x] PROD-029
- [x] [04 - Production Engineering and Troubleshooting Data and queues](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/24 Production Engineering and Troubleshooting/04 - Production Engineering and Troubleshooting Data and queues.md>) — Replayed a queued DDL lock chain in PostgreSQL and confirmed checkout resumed after cancelling the waiting migration. Added the lock diagnostics link and source revision guard.
  - [x] PROD-030
  - [x] PROD-031
  - [x] PROD-032
  - [x] PROD-033
  - [x] PROD-034
  - [x] PROD-035
  - [x] PROD-036
  - [x] PROD-037
  - [x] PROD-038
- [x] [05 - Production Engineering and Troubleshooting Reliability and capacity](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/24 Production Engineering and Troubleshooting/05 - Production Engineering and Troubleshooting Reliability and capacity.md>) — Recomputed queue, capacity, budget and logging calculations and reviewed workload and recovery assumptions.
  - [x] PROD-039
  - [x] PROD-040
  - [x] PROD-041
  - [x] PROD-042
  - [x] PROD-043
  - [x] PROD-044
- [x] [06 - Production Engineering and Troubleshooting Recovery and ownership](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/24 Production Engineering and Troubleshooting/06 - Production Engineering and Troubleshooting Recovery and ownership.md>) — Reviewed pending customer outcomes, selective restores, failover capacity and incident follow-up evidence.
  - [x] PROD-045
  - [x] PROD-046
  - [x] PROD-047
  - [x] PROD-048
  - [x] PROD-049
  - [x] PROD-050

### 06 Cloud and Operations / Incident Simulations

- [x] [00 - Incident Simulation Index](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/Incident Simulations/00 - Incident Simulation Index.md>) — Verified all eight links, the scoring rules and the continuation from the final drill.
- [x] [01 - Checkout returns 503](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/Incident Simulations/01 - Checkout returns 503.md>) — Added the route rollback stop condition and separated exposure from measured failure.
- [x] [02 - One tenant slows down](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/Incident Simulations/02 - One tenant slows down.md>) — Added an access and result parity gate and verified the 729 ms serial query cost.
- [x] [03 - Upload workers disappear](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/Incident Simulations/03 - Upload workers disappear.md>) — Kept incomplete uploads pending until saved parts are verified.
- [x] [04 - Writes fail after log rotation](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/Incident Simulations/04 - Writes fail after log rotation.md>) — Gated restart on a durable or safely recoverable record of accepted jobs.
- [x] [05 - More replicas make checkout slower](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/Incident Simulations/05 - More replicas make checkout slower.md>) — Clarified who resolves the blocker and when to keep admission limited.
- [x] [06 - Orders stop reaching fulfillment](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/Incident Simulations/06 - Orders stop reaching fulfillment.md>) — Kept partition progress blocked on uncertain carrier outcomes and required sequencing.
- [x] [07 - New database sessions fail](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/Incident Simulations/07 - New database sessions fail.md>) — Added explicit refresh stop conditions and fresh connections for each cohort.
- [x] [08 - Payments remain uncertain after recovery](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/Incident Simulations/08 - Payments remain uncertain after recovery.md>) — Clarified time for one lookup pass and kept unresolved attempts visible.

### 07 Experience and Ownership / 25 Project Deep Dive and Resume Defence

- [x] [00 - Project Deep Dive and Resume Defence Interview Index](<../Revision Library/SDE II Interview Questions and Answers/07 Experience and Ownership/25 Project Deep Dive and Resume Defence/00 - Project Deep Dive and Resume Defence Interview Index.md>) — Verified all 50 links in each index view and confirmed every prompt has a fictional answer, worked example, overclaim correction and private recall.
- [x] [01 - Project Deep Dive and Resume Defence Story and scope](<../Revision Library/SDE II Interview Questions and Answers/07 Experience and Ownership/25 Project Deep Dive and Resume Defence/01 - Project Deep Dive and Resume Defence Story and scope.md>) — Reviewed project framing, personal ownership, scope and observed user needs.
  - [x] PROJECT-001
  - [x] PROJECT-002
  - [x] PROJECT-003
  - [x] PROJECT-004
  - [x] PROJECT-005
  - [x] PROJECT-006
  - [x] PROJECT-007
  - [x] PROJECT-008
- [x] [02 - Project Deep Dive and Resume Defence Measurement and impact](<../Revision Library/SDE II Interview Questions and Answers/07 Experience and Ownership/25 Project Deep Dive and Resume Defence/02 - Project Deep Dive and Resume Defence Measurement and impact.md>) — Recomputed adoption, staging acceptance, parsing performance, capacity and unit cost examples.
  - [x] PROJECT-009
  - [x] PROJECT-010
  - [x] PROJECT-011
  - [x] PROJECT-012
  - [x] PROJECT-013
  - [x] PROJECT-014
  - [x] PROJECT-015
  - [x] PROJECT-016
  - [x] PROJECT-017
- [x] [03 - Project Deep Dive and Resume Defence Architecture and tradeoffs](<../Revision Library/SDE II Interview Questions and Answers/07 Experience and Ownership/25 Project Deep Dive and Resume Defence/03 - Project Deep Dive and Resume Defence Architecture and tradeoffs.md>) — Clarified the negotiated response shape for strict legacy decoders. Reviewed placement, storage and workload boundaries.
  - [x] PROJECT-018
  - [x] PROJECT-019
  - [x] PROJECT-020
  - [x] PROJECT-021
  - [x] PROJECT-022
  - [x] PROJECT-023
  - [x] PROJECT-024
  - [x] PROJECT-025
- [x] [04 - Project Deep Dive and Resume Defence Correctness and recovery](<../Revision Library/SDE II Interview Questions and Answers/07 Experience and Ownership/25 Project Deep Dive and Resume Defence/04 - Project Deep Dive and Resume Defence Correctness and recovery.md>) — Clarified the PostgreSQL snapshot boundary and separated confirmed capture from fulfillment.
  - [x] PROJECT-026
  - [x] PROJECT-027
  - [x] PROJECT-028
  - [x] PROJECT-029
  - [x] PROJECT-030
  - [x] PROJECT-031
  - [x] PROJECT-032
  - [x] PROJECT-033
- [x] [05 - Project Deep Dive and Resume Defence Delivery and operations](<../Revision Library/SDE II Interview Questions and Answers/07 Experience and Ownership/25 Project Deep Dive and Resume Defence/05 - Project Deep Dive and Resume Defence Delivery and operations.md>) — Reviewed crash-window verification, rollout gates, schema overlap and independent measurement.
  - [x] PROJECT-034
  - [x] PROJECT-035
  - [x] PROJECT-036
  - [x] PROJECT-037
  - [x] PROJECT-038
  - [x] PROJECT-039
  - [x] PROJECT-040
  - [x] PROJECT-041
  - [x] PROJECT-042
- [x] [06 - Project Deep Dive and Resume Defence Resume evidence](<../Revision Library/SDE II Interview Questions and Answers/07 Experience and Ownership/25 Project Deep Dive and Resume Defence/06 - Project Deep Dive and Resume Defence Resume evidence.md>) — Corrected the guarded dispatch transition and linked the SQL indexing exercise. Reviewed evidence and confidentiality guidance.
  - [x] PROJECT-043
  - [x] PROJECT-044
  - [x] PROJECT-045
  - [x] PROJECT-046
  - [x] PROJECT-047
  - [x] PROJECT-048
  - [x] PROJECT-049
  - [x] PROJECT-050

### 07 Experience and Ownership / 26 Engineering Ownership and Behavioral Interviews

- [x] [00 - Engineering Ownership and Behavioral Interviews Interview Index](<../Revision Library/SDE II Interview Questions and Answers/07 Experience and Ownership/26 Engineering Ownership and Behavioral Interviews/00 - Engineering Ownership and Behavioral Interviews Interview Index.md>) — Verified 50 destinations in each index view and checked that all prompts have worked examples, an overclaim correction and private recall.
- [x] [01 - Engineering Ownership and Behavioral Interviews Initiative and judgment](<../Revision Library/SDE II Interview Questions and Answers/07 Experience and Ownership/26 Engineering Ownership and Behavioral Interviews/01 - Engineering Ownership and Behavioral Interviews Initiative and judgment.md>) — Reviewed decision boundaries and small pilots. Tied release evidence to artifact, configuration and check run.
  - [x] OWN-001
  - [x] OWN-002
  - [x] OWN-003
  - [x] OWN-004
  - [x] OWN-005
  - [x] OWN-006
  - [x] OWN-007
  - [x] OWN-008
  - [x] OWN-009
- [x] [02 - Engineering Ownership and Behavioral Interviews Disagreement and influence](<../Revision Library/SDE II Interview Questions and Answers/07 Experience and Ownership/26 Engineering Ownership and Behavioral Interviews/02 - Engineering Ownership and Behavioral Interviews Disagreement and influence.md>) — Reviewed peer disagreement, access decisions, dependency ownership and coordinated escalation.
  - [x] OWN-010
  - [x] OWN-011
  - [x] OWN-012
  - [x] OWN-013
  - [x] OWN-014
  - [x] OWN-015
  - [x] OWN-016
  - [x] OWN-017
- [x] [03 - Engineering Ownership and Behavioral Interviews Accountability and incidents](<../Revision Library/SDE II Interview Questions and Answers/07 Experience and Ownership/26 Engineering Ownership and Behavioral Interviews/03 - Engineering Ownership and Behavioral Interviews Accountability and incidents.md>) — Reviewed incident ownership, decision records, restoration and evidence for follow-up.
  - [x] OWN-018
  - [x] OWN-019
  - [x] OWN-020
  - [x] OWN-021
  - [x] OWN-022
  - [x] OWN-023
  - [x] OWN-024
  - [x] OWN-025
- [x] [04 - Engineering Ownership and Behavioral Interviews Delivery and quality](<../Revision Library/SDE II Interview Questions and Answers/07 Experience and Ownership/26 Engineering Ownership and Behavioral Interviews/04 - Engineering Ownership and Behavioral Interviews Delivery and quality.md>) — Made repeated notification delivery evidence explicit. Reviewed scoped pilots, estimates and operational handover.
  - [x] OWN-026
  - [x] OWN-027
  - [x] OWN-028
  - [x] OWN-029
  - [x] OWN-030
  - [x] OWN-031
  - [x] OWN-032
  - [x] OWN-033
  - [x] OWN-034
- [x] [05 - Engineering Ownership and Behavioral Interviews Feedback and growth](<../Revision Library/SDE II Interview Questions and Answers/07 Experience and Ownership/26 Engineering Ownership and Behavioral Interviews/05 - Engineering Ownership and Behavioral Interviews Feedback and growth.md>) — Reviewed feedback, supported practice, acknowledgements and measurable decision changes.
  - [x] OWN-035
  - [x] OWN-036
  - [x] OWN-037
  - [x] OWN-038
  - [x] OWN-039
  - [x] OWN-040
  - [x] OWN-041
  - [x] OWN-042
  - [x] OWN-043
- [x] [06 - Engineering Ownership and Behavioral Interviews Customer trust and ethics](<../Revision Library/SDE II Interview Questions and Answers/07 Experience and Ownership/26 Engineering Ownership and Behavioral Interviews/06 - Engineering Ownership and Behavioral Interviews Customer trust and ethics.md>) — Clarified upload journey denominators. Reviewed synthetic data, safe demos, reporting corrections and pilot adoption.
  - [x] OWN-044
  - [x] OWN-045
  - [x] OWN-046
  - [x] OWN-047
  - [x] OWN-048
  - [x] OWN-049
  - [x] OWN-050

### 08 HR and Managerial Rounds

- [x] [01 - HR and Recruiter](<../Revision Library/SDE II Interview Questions and Answers/08 HR and Managerial Rounds/01 - HR and Recruiter.md>) — Reviewed 12 prompts and links and made the fictional compensation breakdown explicit.
- [x] [02 - Hiring Manager](<../Revision Library/SDE II Interview Questions and Answers/08 HR and Managerial Rounds/02 - Hiring Manager.md>) — Reviewed eight prompts and links and clarified the performance evidence needed to compare usable exports.

### 09 Cross-Domain Grilling

- [x] [00 - Connected Interview Index](<../Revision Library/SDE II Interview Questions and Answers/09 Cross-Domain Grilling/00 - Connected Interview Index.md>) — Checked all 21 links and matched each indexed premise to its scenario.
- [x] [01 - Payment timeout](<../Revision Library/SDE II Interview Questions and Answers/09 Cross-Domain Grilling/01 - Payment timeout.md>) — Clarified the payment and fulfillment decisions and checked the topic links.
- [x] [02 - Duplicate charge](<../Revision Library/SDE II Interview Questions and Answers/09 Cross-Domain Grilling/02 - Duplicate charge.md>) — Clarified capture selection and prior refund reconciliation and checked the topic links.
- [x] [03 - Seat booking](<../Revision Library/SDE II Interview Questions and Answers/09 Cross-Domain Grilling/03 - Seat booking.md>) — Required the authenticated hold owner and store decision time and checked the topic links.
- [x] [04 - Employee search](<../Revision Library/SDE II Interview Questions and Answers/09 Cross-Domain Grilling/04 - Employee search.md>) — Verified the applied query, stale responses, runtime data checks and tenant-scoped identity.
- [x] [05 - Event volume](<../Revision Library/SDE II Interview Questions and Answers/09 Cross-Domain Grilling/05 - Event volume.md>) — Recomputed event throughput and partition limits and reviewed cutover order.
- [x] [06 - Morning surge](<../Revision Library/SDE II Interview Questions and Answers/09 Cross-Domain Grilling/06 - Morning surge.md>) — Checked attempt-rate arithmetic and pool limits during a rollout.
- [x] [07 - Kafka recovery](<../Revision Library/SDE II Interview Questions and Answers/09 Cross-Domain Grilling/07 - Kafka recovery.md>) — Clarified assigned-owner commits and durable credit identity during replay.
- [x] [08 - Cache failure](<../Revision Library/SDE II Interview Questions and Answers/09 Cross-Domain Grilling/08 - Cache failure.md>) — Required generation and source revision checks for cache fills.
- [x] [09 - Memory leak](<../Revision Library/SDE II Interview Questions and Answers/09 Cross-Domain Grilling/09 - Memory leak.md>) — Reviewed heap, native memory and recovery evidence.
- [x] [10 - Kubernetes release](<../Revision Library/SDE II Interview Questions and Answers/09 Cross-Domain Grilling/10 - Kubernetes release.md>) — Reviewed startup, mixed revisions, draining and the real checkout gate.
- [x] [11 - Database migration](<../Revision Library/SDE II Interview Questions and Answers/09 Cross-Domain Grilling/11 - Database migration.md>) — Checked compatible schema, guarded backfill and old-writer retirement.
- [x] [12 - CSV processing](<../Revision Library/SDE II Interview Questions and Answers/09 Cross-Domain Grilling/12 - CSV processing.md>) — Added stable record-aligned chunks and quoted newline coverage.
- [x] [13 - Frontend lag](<../Revision Library/SDE II Interview Questions and Answers/09 Cross-Domain Grilling/13 - Frontend lag.md>) — Invalidated stale suggestions immediately when input changes.
- [x] [14 - Authentication](<../Revision Library/SDE II Interview Questions and Answers/09 Cross-Domain Grilling/14 - Authentication.md>) — Reviewed CORS, authentication, authorization and cache isolation.
- [x] [15 - Notifications](<../Revision Library/SDE II Interview Questions and Answers/09 Cross-Domain Grilling/15 - Notifications.md>) — Clarified per-recipient delivery identity and uncertain provider outcomes.
- [x] [16 - Hallucination](<../Revision Library/SDE II Interview Questions and Answers/09 Cross-Domain Grilling/16 - Hallucination.md>) — Preserved safe diagnostic context and reviewed grounding and release evidence.
- [x] [17 - Retrieval failure](<../Revision Library/SDE II Interview Questions and Answers/09 Cross-Domain Grilling/17 - Retrieval failure.md>) — Reviewed request identity, document version and permission boundaries.
- [x] [18 - Agent failure](<../Revision Library/SDE II Interview Questions and Answers/09 Cross-Domain Grilling/18 - Agent failure.md>) — Reviewed approval, revocation, unknown outcomes and bounded agent recovery.
- [x] [19 - Architecture defence](<../Revision Library/SDE II Interview Questions and Answers/09 Cross-Domain Grilling/19 - Architecture defence.md>) — Reviewed durable jobs, ownership and publication with private staging.
- [x] [20 - Resume verification](<../Revision Library/SDE II Interview Questions and Answers/09 Cross-Domain Grilling/20 - Resume verification.md>) — Checked the staging figures and distinguished acknowledgement from completion.
- [x] [21 - Incident ownership](<../Revision Library/SDE II Interview Questions and Answers/09 Cross-Domain Grilling/21 - Incident ownership.md>) — Reviewed containment, support updates, payment reconciliation and ownership.

### 10 Preparation Templates

- [x] [01 - Project Fact Sheet](<../Revision Library/SDE II Interview Questions and Answers/10 Preparation Templates/01 - Project Fact Sheet.md>) — Checked the private worksheet and staging example and added an evidence verification date.
- [x] [02 - Engineering Story Bank](<../Revision Library/SDE II Interview Questions and Answers/10 Preparation Templates/02 - Engineering Story Bank.md>) — Reviewed story consistency, decision ownership and the fictional rehearsal.
- [x] [03 - Resume Defence Checklist](<../Revision Library/SDE II Interview Questions and Answers/10 Preparation Templates/03 - Resume Defence Checklist.md>) — Checked the calculation, claim boundaries and navigation.

## Marketing · 72 notes

### Subject pages

- [x] [00.01 - Marketing - Start Here](<../Revision Library/Marketing/00.01 - Marketing - Start Here.md>) — Reviewed the first-study path and explained local checkbox progress beside the learner’s own decision record.
- [x] [00.00 - Marketing - Reading Index](<../Revision Library/Marketing/00.00 - Marketing - Reading Index.md>) — Checked lesson navigation, project handoffs and revision links. Distinguished customer surplus from payments to channel participants.
- [x] [00.02 - Marketing - Course Intent](<../Revision Library/Marketing/00.02 - Marketing - Course Intent.md>) — Reviewed course scope, planning hours, constructed evidence and assessment rules.
- [x] [00.03 - Marketing - Overall Roadmap](<../Revision Library/Marketing/00.03 - Marketing - Overall Roadmap.md>) — Reviewed the project sequence, six case decisions, eight additional checks and final rubric. Checked the scenario and handoff anchors.
- [x] [00.04 - Marketing - Syllabus](<../Revision Library/Marketing/00.04 - Marketing - Syllabus.md>)
- [x] [00.05 - Marketing - Practice Record](<../Revision Library/Marketing/00.05 - Marketing - Practice Record.md>)

### 01 Marketing Foundations

- [x] [01.00 - Marketing - Foundations](<../Revision Library/Marketing/01 Marketing Foundations/01.00 - Marketing - Foundations.md>) — Reviewed both module decisions and the project handoff. Recomputed the promotional price, package ledger and opportunity break-even.
- [x] [01.01 - Marketing - Customer Value](<../Revision Library/Marketing/01 Marketing Foundations/01.01 - Marketing - Customer Value.md>) — Reviewed buyer roles, participant value, orientations and the café transfer exercise.
- [x] [01.02 - Marketing - The Marketing Mix](<../Revision Library/Marketing/01 Marketing Foundations/01.02 - Marketing - The Marketing Mix.md>) — Reviewed the four choices and checked the ₹11,200 promotional price and guide claim.
- [x] [01.03 - Marketing - Business and Revenue Models](<../Revision Library/Marketing/01 Marketing Foundations/01.03 - Marketing - Business and Revenue Models.md>) — Checked household spending, channel transfers, variable costs, contribution and buyer surplus.
- [x] [01.04 - Marketing - Industry and Competitor Analysis](<../Revision Library/Marketing/01 Marketing Foundations/01.04 - Marketing - Industry and Competitor Analysis.md>) — Reviewed rivals, substitutes, waiting, partner dependencies and the outing time boundaries.
- [x] [01.05 - Marketing - Market Opportunity Diagnosis](<../Revision Library/Marketing/01 Marketing Foundations/01.05 - Marketing - Market Opportunity Diagnosis.md>) — Clarified the difference between the campaign contact period and response window. Recomputed expected contribution and the pack-level reconciliation.

### 02 Marketing Research

- [x] [02.00 - Marketing - Marketing Research](<../Revision Library/Marketing/02 Marketing Research/02.00 - Marketing - Marketing Research.md>) — Reviewed research decisions and project handoff. Recomputed disruption rates while keeping interview, diary and survey evidence separate.
- [x] [02.01 - Marketing - Research Questions and Methods](<../Revision Library/Marketing/02 Marketing Research/02.01 - Marketing - Research Questions and Methods.md>) — Verified the company report and HCES source. Clarified the service count’s missing definition and limits for a city decision.
- [x] [02.02 - Marketing - Sampling, Bias and Research Ethics](<../Revision Library/Marketing/02 Marketing Research/02.02 - Marketing - Sampling, Bias and Research Ethics.md>) — Reviewed eligibility, household sampling, refusal, consent and information handling.
- [x] [02.03 - Marketing - Customer Interviews](<../Revision Library/Marketing/02 Marketing Research/02.03 - Marketing - Customer Interviews.md>) — Reviewed both required objectives, including a neutral probe, competing explanations, the AI summary and separate action records.
- [x] [02.04 - Marketing - Surveys and Interpretation](<../Revision Library/Marketing/02 Marketing Research/02.04 - Marketing - Surveys and Interpretation.md>) — Clarified survey branching for unknown or declined answers. Checked item and group denominators and verified the practice links.

### 03 Customer and Organisational Buying Behaviour

- [x] [03.00 - Marketing - Buying Behaviour](<../Revision Library/Marketing/03 Customer and Organisational Buying Behaviour/03.00 - Marketing - Buying Behaviour.md>)
- [x] [03.01 - Marketing - Consumer Decision Process](<../Revision Library/Marketing/03 Customer and Organisational Buying Behaviour/03.01 - Marketing - Consumer Decision Process.md>)
- [x] [03.02 - Marketing - Psychological and Social Influences](<../Revision Library/Marketing/03 Customer and Organisational Buying Behaviour/03.02 - Marketing - Psychological and Social Influences.md>)
- [x] [03.03 - Marketing - Buying Groups and Roles](<../Revision Library/Marketing/03 Customer and Organisational Buying Behaviour/03.03 - Marketing - Buying Groups and Roles.md>)
- [x] [03.04 - Marketing - Organisational Purchase Process](<../Revision Library/Marketing/03 Customer and Organisational Buying Behaviour/03.04 - Marketing - Organisational Purchase Process.md>)

### 04 Segmentation, Targeting and Positioning

- [x] [04.00 - Marketing - Segmentation and Positioning](<../Revision Library/Marketing/04 Segmentation, Targeting and Positioning/04.00 - Marketing - Segmentation and Positioning.md>)
- [x] [04.01 - Marketing - Market Segmentation](<../Revision Library/Marketing/04 Segmentation, Targeting and Positioning/04.01 - Marketing - Market Segmentation.md>)
- [x] [04.02 - Marketing - Target Market Selection](<../Revision Library/Marketing/04 Segmentation, Targeting and Positioning/04.02 - Marketing - Target Market Selection.md>)
- [x] [04.03 - Marketing - Positioning and Differentiation](<../Revision Library/Marketing/04 Segmentation, Targeting and Positioning/04.03 - Marketing - Positioning and Differentiation.md>)
- [x] [04.04 - Marketing - Customer Value Proposition](<../Revision Library/Marketing/04 Segmentation, Targeting and Positioning/04.04 - Marketing - Customer Value Proposition.md>)

### 05 Product and Service Strategy

- [x] [05.00 - Marketing - Product and Service Strategy](<../Revision Library/Marketing/05 Product and Service Strategy/05.00 - Marketing - Product and Service Strategy.md>)
- [x] [05.01 - Marketing - Product and Service Offerings](<../Revision Library/Marketing/05 Product and Service Strategy/05.01 - Marketing - Product and Service Offerings.md>)
- [x] [05.02 - Marketing - Product-Market Fit](<../Revision Library/Marketing/05 Product and Service Strategy/05.02 - Marketing - Product-Market Fit.md>)
- [x] [05.03 - Marketing - Product Development and Adoption](<../Revision Library/Marketing/05 Product and Service Strategy/05.03 - Marketing - Product Development and Adoption.md>)
- [x] [05.04 - Marketing - Product Lifecycle and Portfolio](<../Revision Library/Marketing/05 Product and Service Strategy/05.04 - Marketing - Product Lifecycle and Portfolio.md>)

### 06 Brand Management and Marketing Communications

- [x] [06.00 - Marketing - Brand and Communications](<../Revision Library/Marketing/06 Brand Management and Marketing Communications/06.00 - Marketing - Brand and Communications.md>)
- [x] [06.01 - Marketing - Brand Identity and Equity](<../Revision Library/Marketing/06 Brand Management and Marketing Communications/06.01 - Marketing - Brand Identity and Equity.md>)
- [x] [06.02 - Marketing - Brand Positioning](<../Revision Library/Marketing/06 Brand Management and Marketing Communications/06.02 - Marketing - Brand Positioning.md>)
- [x] [06.03 - Marketing - Messaging and Communication](<../Revision Library/Marketing/06 Brand Management and Marketing Communications/06.03 - Marketing - Messaging and Communication.md>)
- [x] [06.04 - Marketing - Campaign and Media Planning](<../Revision Library/Marketing/06 Brand Management and Marketing Communications/06.04 - Marketing - Campaign and Media Planning.md>)

### 07 Pricing and Revenue Models

- [x] [07.00 - Marketing - Pricing and Revenue Models](<../Revision Library/Marketing/07 Pricing and Revenue Models/07.00 - Marketing - Pricing and Revenue Models.md>)
- [x] [07.01 - Marketing - Cost Competition and Value](<../Revision Library/Marketing/07 Pricing and Revenue Models/07.01 - Marketing - Cost Competition and Value.md>)
- [x] [07.02 - Marketing - Willingness to Pay and Elasticity](<../Revision Library/Marketing/07 Pricing and Revenue Models/07.02 - Marketing - Willingness to Pay and Elasticity.md>)
- [x] [07.03 - Marketing - Pricing and Packaging](<../Revision Library/Marketing/07 Pricing and Revenue Models/07.03 - Marketing - Pricing and Packaging.md>)
- [x] [07.04 - Marketing - Promotions and Discounts](<../Revision Library/Marketing/07 Pricing and Revenue Models/07.04 - Marketing - Promotions and Discounts.md>)

### 08 Distribution, Channels and Retail

- [x] [08.00 - Marketing - Distribution Channels and Retail](<../Revision Library/Marketing/08 Distribution, Channels and Retail/08.00 - Marketing - Distribution Channels and Retail.md>)
- [x] [08.01 - Marketing - Direct and Indirect Channels](<../Revision Library/Marketing/08 Distribution, Channels and Retail/08.01 - Marketing - Direct and Indirect Channels.md>)
- [x] [08.02 - Marketing - Channel Economics](<../Revision Library/Marketing/08 Distribution, Channels and Retail/08.02 - Marketing - Channel Economics.md>)
- [x] [08.03 - Marketing - Retail and Trade Marketing](<../Revision Library/Marketing/08 Distribution, Channels and Retail/08.03 - Marketing - Retail and Trade Marketing.md>)
- [x] [08.04 - Marketing - Partner and Distributor Management](<../Revision Library/Marketing/08 Distribution, Channels and Retail/08.04 - Marketing - Partner and Distributor Management.md>)

### 09 Digital Marketing, Growth and Customer Retention

- [x] [09.00 - Marketing - Digital Growth and Retention](<../Revision Library/Marketing/09 Digital Marketing, Growth and Customer Retention/09.00 - Marketing - Digital Growth and Retention.md>)
- [x] [09.01 - Marketing - Digital Channel Selection](<../Revision Library/Marketing/09 Digital Marketing, Growth and Customer Retention/09.01 - Marketing - Digital Channel Selection.md>)
- [x] [09.02 - Marketing - Funnel and Conversion Analysis](<../Revision Library/Marketing/09 Digital Marketing, Growth and Customer Retention/09.02 - Marketing - Funnel and Conversion Analysis.md>)
- [x] [09.03 - Marketing - Retention and Loyalty](<../Revision Library/Marketing/09 Digital Marketing, Growth and Customer Retention/09.03 - Marketing - Retention and Loyalty.md>)
- [x] [09.04 - Marketing - Growth Experiments](<../Revision Library/Marketing/09 Digital Marketing, Growth and Customer Retention/09.04 - Marketing - Growth Experiments.md>)

### 10 Marketing Analytics and Customer Economics

- [x] [10.00 - Marketing - Analytics and Customer Economics](<../Revision Library/Marketing/10 Marketing Analytics and Customer Economics/10.00 - Marketing - Analytics and Customer Economics.md>)
- [x] [10.01 - Marketing - Metrics and Dashboards](<../Revision Library/Marketing/10 Marketing Analytics and Customer Economics/10.01 - Marketing - Metrics and Dashboards.md>)
- [x] [10.02 - Marketing - Attribution and Incrementality](<../Revision Library/Marketing/10 Marketing Analytics and Customer Economics/10.02 - Marketing - Attribution and Incrementality.md>)
- [x] [10.03 - Marketing - CAC Lifetime Value and Payback](<../Revision Library/Marketing/10 Marketing Analytics and Customer Economics/10.03 - Marketing - CAC Lifetime Value and Payback.md>)
- [x] [10.04 - Marketing - Budgets and Profitability](<../Revision Library/Marketing/10 Marketing Analytics and Customer Economics/10.04 - Marketing - Budgets and Profitability.md>)

### 11 Consumer Marketing - B2C Applications

- [x] [11.00 - Marketing - Consumer Marketing](<../Revision Library/Marketing/11 Consumer Marketing - B2C Applications/11.00 - Marketing - Consumer Marketing.md>)
- [x] [11.01 - Marketing - Consumer Segmentation](<../Revision Library/Marketing/11 Consumer Marketing - B2C Applications/11.01 - Marketing - Consumer Segmentation.md>)
- [x] [11.02 - Marketing - Consumer Brand and Pricing](<../Revision Library/Marketing/11 Consumer Marketing - B2C Applications/11.02 - Marketing - Consumer Brand and Pricing.md>)
- [x] [11.03 - Marketing - Consumer Distribution](<../Revision Library/Marketing/11 Consumer Marketing - B2C Applications/11.03 - Marketing - Consumer Distribution.md>)
- [x] [11.04 - Marketing - Consumer Campaigns and Loyalty](<../Revision Library/Marketing/11 Consumer Marketing - B2C Applications/11.04 - Marketing - Consumer Campaigns and Loyalty.md>)

### 12 Business Marketing - B2B Applications

- [x] [12.00 - Marketing - Business Marketing](<../Revision Library/Marketing/12 Business Marketing - B2B Applications/12.00 - Marketing - Business Marketing.md>)
- [x] [12.01 - Marketing - B2B Segmentation and Ideal Customer Profile](<../Revision Library/Marketing/12 Business Marketing - B2B Applications/12.01 - Marketing - B2B Segmentation and Ideal Customer Profile.md>)
- [x] [12.02 - Marketing - Organisational Value Proposition](<../Revision Library/Marketing/12 Business Marketing - B2B Applications/12.02 - Marketing - Organisational Value Proposition.md>)
- [x] [12.03 - Marketing - B2B Demand Generation](<../Revision Library/Marketing/12 Business Marketing - B2B Applications/12.03 - Marketing - B2B Demand Generation.md>)
- [x] [12.04 - Marketing - B2B Partners and Customer Success](<../Revision Library/Marketing/12 Business Marketing - B2B Applications/12.04 - Marketing - B2B Partners and Customer Success.md>)

### 13 Go-to-Market Strategy and Marketing in the AI Era

- [x] [13.00 - Marketing - Go-to-Market and AI](<../Revision Library/Marketing/13 Go-to-Market Strategy and Marketing in the AI Era/13.00 - Marketing - Go-to-Market and AI.md>)
- [x] [13.01 - Marketing - AI-Assisted Research and Creative Work](<../Revision Library/Marketing/13 Go-to-Market Strategy and Marketing in the AI Era/13.01 - Marketing - AI-Assisted Research and Creative Work.md>)
- [x] [13.02 - Marketing - Evaluating AI Outputs and Customer Discovery](<../Revision Library/Marketing/13 Go-to-Market Strategy and Marketing in the AI Era/13.02 - Marketing - Evaluating AI Outputs and Customer Discovery.md>)
- [x] [13.03 - Marketing - Market Entry and Go-to-Market](<../Revision Library/Marketing/13 Go-to-Market Strategy and Marketing in the AI Era/13.03 - Marketing - Market Entry and Go-to-Market.md>)
- [x] [13.04 - Marketing - Integrated Marketing Plan](<../Revision Library/Marketing/13 Go-to-Market Strategy and Marketing in the AI Era/13.04 - Marketing - Integrated Marketing Plan.md>)

## Sales · 147 notes

### Subject pages

- [x] [00.01 - Sales - Start Here](<../Revision Library/Sales/00.01 - Sales - Start Here.md>)
- [x] [00.00 - Sales - Reading Index](<../Revision Library/Sales/00.00 - Sales - Reading Index.md>)
- [x] [00.02 - Sales - Course Intent](<../Revision Library/Sales/00.02 - Sales - Course Intent.md>)
- [x] [00.03 - Sales - Overall Roadmap](<../Revision Library/Sales/00.03 - Sales - Overall Roadmap.md>)
- [x] [00.04 - Sales - Syllabus](<../Revision Library/Sales/00.04 - Sales - Syllabus.md>)

### 01 Sales Foundations and Business Value

- [x] [01.00 - Sales - Sales Foundations and Business Value](<../Revision Library/Sales/01 Sales Foundations and Business Value/01.00 - Sales - Sales Foundations and Business Value.md>)
- [x] [01.01 - Sales - Sales responsibilities](<../Revision Library/Sales/01 Sales Foundations and Business Value/01.01 - Sales - Sales responsibilities.md>)
- [x] [01.02 - Sales - Customer and business value](<../Revision Library/Sales/01 Sales Foundations and Business Value/01.02 - Sales - Customer and business value.md>)
- [x] [01.03 - Sales - The sales journey](<../Revision Library/Sales/01 Sales Foundations and Business Value/01.03 - Sales - The sales journey.md>)
- [x] [01.04 - Sales - Paths through a sale](<../Revision Library/Sales/01 Sales Foundations and Business Value/01.04 - Sales - Paths through a sale.md>)
- [x] [01.05 - Sales - Buyer, route and amount of advice](<../Revision Library/Sales/01 Sales Foundations and Business Value/01.05 - Sales - Buyer, route and amount of advice.md>)
- [x] [01.06 - Sales - Contextualising a sales approach](<../Revision Library/Sales/01 Sales Foundations and Business Value/01.06 - Sales - Contextualising a sales approach.md>)

### 02 Understanding Buyers and Purchase Decisions

- [x] [02.00 - Sales - Understanding Buyers and Purchase Decisions](<../Revision Library/Sales/02 Understanding Buyers and Purchase Decisions/02.00 - Sales - Understanding Buyers and Purchase Decisions.md>)
- [x] [02.01 - Sales - Buying triggers and needs](<../Revision Library/Sales/02 Understanding Buyers and Purchase Decisions/02.01 - Sales - Buying triggers and needs.md>)
- [x] [02.02 - Sales - Evidence of a buying need](<../Revision Library/Sales/02 Understanding Buyers and Purchase Decisions/02.02 - Sales - Evidence of a buying need.md>)
- [x] [02.03 - Sales - Facts, evidence and assumptions](<../Revision Library/Sales/02 Understanding Buyers and Purchase Decisions/02.03 - Sales - Facts, evidence and assumptions.md>)
- [x] [02.04 - Sales - Options and the status quo](<../Revision Library/Sales/02 Understanding Buyers and Purchase Decisions/02.04 - Sales - Options and the status quo.md>)
- [x] [02.05 - Sales - Changing purchase criteria](<../Revision Library/Sales/02 Understanding Buyers and Purchase Decisions/02.05 - Sales - Changing purchase criteria.md>)
- [x] [02.06 - Sales - Roles in a purchase](<../Revision Library/Sales/02 Understanding Buyers and Purchase Decisions/02.06 - Sales - Roles in a purchase.md>)
- [x] [02.07 - Sales - Decision authority and influence](<../Revision Library/Sales/02 Understanding Buyers and Purchase Decisions/02.07 - Sales - Decision authority and influence.md>)

### 03 Prospecting and Sales Outreach

- [x] [03.00 - Sales - Prospecting and Sales Outreach](<../Revision Library/Sales/03 Prospecting and Sales Outreach/03.00 - Sales - Prospecting and Sales Outreach.md>)
- [x] [03.01 - Sales - Prospect fit](<../Revision Library/Sales/03 Prospecting and Sales Outreach/03.01 - Sales - Prospect fit.md>)
- [x] [03.02 - Sales - Prospect sources and prioritisation](<../Revision Library/Sales/03 Prospecting and Sales Outreach/03.02 - Sales - Prospect sources and prioritisation.md>)
- [x] [03.03 - Sales - Research sources and freshness](<../Revision Library/Sales/03 Prospecting and Sales Outreach/03.03 - Sales - Research sources and freshness.md>)
- [x] [03.04 - Sales - Research hypotheses and meeting questions](<../Revision Library/Sales/03 Prospecting and Sales Outreach/03.04 - Sales - Research hypotheses and meeting questions.md>)
- [x] [03.05 - Sales - Inbound and outbound contact](<../Revision Library/Sales/03 Prospecting and Sales Outreach/03.05 - Sales - Inbound and outbound contact.md>)
- [x] [03.06 - Sales - Customer contact preferences](<../Revision Library/Sales/03 Prospecting and Sales Outreach/03.06 - Sales - Customer contact preferences.md>)
- [x] [03.07 - Sales - Contact records and follow-up](<../Revision Library/Sales/03 Prospecting and Sales Outreach/03.07 - Sales - Contact records and follow-up.md>)

### 04 Sales Discovery and Qualification

- [x] [04.00 - Sales - Sales Discovery and Qualification](<../Revision Library/Sales/04 Sales Discovery and Qualification/04.00 - Sales - Sales Discovery and Qualification.md>)
- [x] [04.01 - Sales - Preparing a discovery meeting](<../Revision Library/Sales/04 Sales Discovery and Qualification/04.01 - Sales - Preparing a discovery meeting.md>)
- [x] [04.02 - Sales - Using limited meeting time](<../Revision Library/Sales/04 Sales Discovery and Qualification/04.02 - Sales - Using limited meeting time.md>)
- [x] [04.03 - Sales - Listening and exploring a situation](<../Revision Library/Sales/04 Sales Discovery and Qualification/04.03 - Sales - Listening and exploring a situation.md>)
- [x] [04.04 - Sales - Confirming understanding](<../Revision Library/Sales/04 Sales Discovery and Qualification/04.04 - Sales - Confirming understanding.md>)
- [x] [04.05 - Sales - Opportunity evidence and fit](<../Revision Library/Sales/04 Sales Discovery and Qualification/04.05 - Sales - Opportunity evidence and fit.md>)
- [x] [04.06 - Sales - Advancing, pausing or closing](<../Revision Library/Sales/04 Sales Discovery and Qualification/04.06 - Sales - Advancing, pausing or closing.md>)

### 05 Sales Presentations and Solution Demonstrations

- [x] [05.00 - Sales - Sales Presentations and Solution Demonstrations](<../Revision Library/Sales/05 Sales Presentations and Solution Demonstrations/05.00 - Sales - Sales Presentations and Solution Demonstrations.md>)
- [x] [05.01 - Sales - Matching needs to capabilities](<../Revision Library/Sales/05 Sales Presentations and Solution Demonstrations/05.01 - Sales - Matching needs to capabilities.md>)
- [x] [05.02 - Sales - Recommendation under a poor fit](<../Revision Library/Sales/05 Sales Presentations and Solution Demonstrations/05.02 - Sales - Recommendation under a poor fit.md>)
- [x] [05.03 - Sales - Demonstrating a workflow](<../Revision Library/Sales/05 Sales Presentations and Solution Demonstrations/05.03 - Sales - Demonstrating a workflow.md>)
- [x] [05.04 - Sales - Explaining business effect](<../Revision Library/Sales/05 Sales Presentations and Solution Demonstrations/05.04 - Sales - Explaining business effect.md>)
- [x] [05.05 - Sales - Proposal evidence and baseline](<../Revision Library/Sales/05 Sales Presentations and Solution Demonstrations/05.05 - Sales - Proposal evidence and baseline.md>)
- [x] [05.06 - Sales - Comparing decision options](<../Revision Library/Sales/05 Sales Presentations and Solution Demonstrations/05.06 - Sales - Comparing decision options.md>)

### 06 Handling Sales Objections and Concerns

- [x] [06.00 - Sales - Handling Sales Objections and Concerns](<../Revision Library/Sales/06 Handling Sales Objections and Concerns/06.00 - Sales - Handling Sales Objections and Concerns.md>)
- [x] [06.01 - Sales - Diagnosing a customer concern](<../Revision Library/Sales/06 Handling Sales Objections and Concerns/06.01 - Sales - Diagnosing a customer concern.md>)
- [x] [06.02 - Sales - Choosing whether to respond](<../Revision Library/Sales/06 Handling Sales Objections and Concerns/06.02 - Sales - Choosing whether to respond.md>)
- [x] [06.03 - Sales - Evidence-based response](<../Revision Library/Sales/06 Handling Sales Objections and Concerns/06.03 - Sales - Evidence-based response.md>)
- [x] [06.04 - Sales - Preventing unsupported promises](<../Revision Library/Sales/06 Handling Sales Objections and Concerns/06.04 - Sales - Preventing unsupported promises.md>)
- [x] [06.05 - Sales - Tracking unresolved concerns](<../Revision Library/Sales/06 Handling Sales Objections and Concerns/06.05 - Sales - Tracking unresolved concerns.md>)
- [x] [06.06 - Sales - Suitable next action after a concern](<../Revision Library/Sales/06 Handling Sales Objections and Concerns/06.06 - Sales - Suitable next action after a concern.md>)

### 07 Sales Negotiation and Closing

- [x] [07.00 - Sales - Sales Negotiation and Closing](<../Revision Library/Sales/07 Sales Negotiation and Closing/07.00 - Sales - Sales Negotiation and Closing.md>)
- [x] [07.01 - Sales - Negotiation preparation](<../Revision Library/Sales/07 Sales Negotiation and Closing/07.01 - Sales - Negotiation preparation.md>)
- [x] [07.02 - Sales - Buyer priorities and information](<../Revision Library/Sales/07 Sales Negotiation and Closing/07.02 - Sales - Buyer priorities and information.md>)
- [x] [07.03 - Sales - Conditional offers and trade-offs](<../Revision Library/Sales/07 Sales Negotiation and Closing/07.03 - Sales - Conditional offers and trade-offs.md>)
- [x] [07.04 - Sales - Multi-issue agreements](<../Revision Library/Sales/07 Sales Negotiation and Closing/07.04 - Sales - Multi-issue agreements.md>)
- [x] [07.05 - Sales - Decision readiness and order evidence](<../Revision Library/Sales/07 Sales Negotiation and Closing/07.05 - Sales - Decision readiness and order evidence.md>)
- [x] [07.06 - Sales - Confirming terms and handoff trigger](<../Revision Library/Sales/07 Sales Negotiation and Closing/07.06 - Sales - Confirming terms and handoff trigger.md>)

### 08 Account Management and Customer Growth

- [x] [08.00 - Sales - Account Management and Customer Growth](<../Revision Library/Sales/08 Account Management and Customer Growth/08.00 - Sales - Account Management and Customer Growth.md>)
- [x] [08.01 - Sales - Handoff commitments and scope](<../Revision Library/Sales/08 Account Management and Customer Growth/08.01 - Sales - Handoff commitments and scope.md>)
- [x] [08.02 - Sales - Onboarding and first outcome](<../Revision Library/Sales/08 Account Management and Customer Growth/08.02 - Sales - Onboarding and first outcome.md>)
- [x] [08.03 - Sales - Account plans and customer health](<../Revision Library/Sales/08 Account Management and Customer Growth/08.03 - Sales - Account plans and customer health.md>)
- [x] [08.04 - Sales - Recovery and retention](<../Revision Library/Sales/08 Account Management and Customer Growth/08.04 - Sales - Recovery and retention.md>)
- [x] [08.05 - Sales - Customer outcomes and service recovery](<../Revision Library/Sales/08 Account Management and Customer Growth/08.05 - Sales - Customer outcomes and service recovery.md>)
- [x] [08.06 - Sales - Renewal, account growth and referral decisions](<../Revision Library/Sales/08 Account Management and Customer Growth/08.06 - Sales - Renewal, account growth and referral decisions.md>)

### 09 Sales Strategy and Planning

- [x] [09.00 - Sales - Sales Strategy and Planning](<../Revision Library/Sales/09 Sales Strategy and Planning/09.00 - Sales - Sales Strategy and Planning.md>)
- [x] [09.01 - Sales - Conflicting business goals](<../Revision Library/Sales/09 Sales Strategy and Planning/09.01 - Sales - Conflicting business goals.md>)
- [x] [09.02 - Sales - Measures for the sales plan](<../Revision Library/Sales/09 Sales Strategy and Planning/09.02 - Sales - Measures for the sales plan.md>)
- [x] [09.03 - Sales - Segment and customer selection](<../Revision Library/Sales/09 Sales Strategy and Planning/09.03 - Sales - Segment and customer selection.md>)
- [x] [09.04 - Sales - Choosing a sales channel](<../Revision Library/Sales/09 Sales Strategy and Planning/09.04 - Sales - Choosing a sales channel.md>)
- [x] [09.05 - Sales - Provisional plan and budget](<../Revision Library/Sales/09 Sales Strategy and Planning/09.05 - Sales - Provisional plan and budget.md>)
- [x] [09.06 - Sales - When to delay a commitment](<../Revision Library/Sales/09 Sales Strategy and Planning/09.06 - Sales - When to delay a commitment.md>)

### 10 Sales Territories, Targets and Resource Allocation

- [x] [10.00 - Sales - Sales Territories, Targets and Resource Allocation](<../Revision Library/Sales/10 Sales Territories, Targets and Resource Allocation/10.00 - Sales - Sales Territories, Targets and Resource Allocation.md>)
- [x] [10.01 - Sales - Opportunity and workload estimation](<../Revision Library/Sales/10 Sales Territories, Targets and Resource Allocation/10.01 - Sales - Opportunity and workload estimation.md>)
- [x] [10.02 - Sales - Capacity gaps and staffing](<../Revision Library/Sales/10 Sales Territories, Targets and Resource Allocation/10.02 - Sales - Capacity gaps and staffing.md>)
- [x] [10.03 - Sales - Territory design and account coverage](<../Revision Library/Sales/10 Sales Territories, Targets and Resource Allocation/10.03 - Sales - Territory design and account coverage.md>)
- [x] [10.04 - Sales - Coverage continuity after a departure](<../Revision Library/Sales/10 Sales Territories, Targets and Resource Allocation/10.04 - Sales - Coverage continuity after a departure.md>)
- [x] [10.05 - Sales - Target setting from opportunity](<../Revision Library/Sales/10 Sales Territories, Targets and Resource Allocation/10.05 - Sales - Target setting from opportunity.md>)
- [x] [10.06 - Sales - Fairness and target revision](<../Revision Library/Sales/10 Sales Territories, Targets and Resource Allocation/10.06 - Sales - Fairness and target revision.md>)

### 11 Sales Pipeline and Forecasting

- [x] [11.00 - Sales - Sales Pipeline and Forecasting](<../Revision Library/Sales/11 Sales Pipeline and Forecasting/11.00 - Sales - Sales Pipeline and Forecasting.md>)
- [x] [11.01 - Sales - Pipeline records and stages](<../Revision Library/Sales/11 Sales Pipeline and Forecasting/11.01 - Sales - Pipeline records and stages.md>)
- [x] [11.02 - Sales - Timing, duplicates and delays](<../Revision Library/Sales/11 Sales Pipeline and Forecasting/11.02 - Sales - Timing, duplicates and delays.md>)
- [x] [11.03 - Sales - Forecast inputs and method](<../Revision Library/Sales/11 Sales Pipeline and Forecasting/11.03 - Sales - Forecast inputs and method.md>)
- [x] [11.04 - Sales - Targets and uncertain forecasts](<../Revision Library/Sales/11 Sales Pipeline and Forecasting/11.04 - Sales - Targets and uncertain forecasts.md>)
- [x] [11.05 - Sales - Forecast accuracy over time](<../Revision Library/Sales/11 Sales Pipeline and Forecasting/11.05 - Sales - Forecast accuracy over time.md>)
- [x] [11.06 - Sales - Forecast revision from evidence](<../Revision Library/Sales/11 Sales Pipeline and Forecasting/11.06 - Sales - Forecast revision from evidence.md>)

### 12 Sales Team Leadership and Coaching

- [x] [12.00 - Sales - Sales Team Leadership and Coaching](<../Revision Library/Sales/12 Sales Team Leadership and Coaching/12.00 - Sales - Sales Team Leadership and Coaching.md>)
- [x] [12.01 - Sales - Role design and hiring evidence](<../Revision Library/Sales/12 Sales Team Leadership and Coaching/12.01 - Sales - Role design and hiring evidence.md>)
- [x] [12.02 - Sales - Readiness and onboarding](<../Revision Library/Sales/12 Sales Team Leadership and Coaching/12.02 - Sales - Readiness and onboarding.md>)
- [x] [12.03 - Sales - Diagnosing team obstacles](<../Revision Library/Sales/12 Sales Team Leadership and Coaching/12.03 - Sales - Diagnosing team obstacles.md>)
- [x] [12.04 - Sales - Motivation and team follow-up](<../Revision Library/Sales/12 Sales Team Leadership and Coaching/12.04 - Sales - Motivation and team follow-up.md>)
- [x] [12.05 - Sales - Coaching from a transcript](<../Revision Library/Sales/12 Sales Team Leadership and Coaching/12.05 - Sales - Coaching from a transcript.md>)
- [x] [12.06 - Sales - AI advice and observed change](<../Revision Library/Sales/12 Sales Team Leadership and Coaching/12.06 - Sales - AI advice and observed change.md>)

### 13 Sales Performance and Compensation

- [x] [13.00 - Sales - Sales Performance and Compensation](<../Revision Library/Sales/13 Sales Performance and Compensation/13.00 - Sales - Sales Performance and Compensation.md>)
- [x] [13.01 - Sales - Comparable sales measures](<../Revision Library/Sales/13 Sales Performance and Compensation/13.01 - Sales - Comparable sales measures.md>)
- [x] [13.02 - Sales - Context behind performance](<../Revision Library/Sales/13 Sales Performance and Compensation/13.02 - Sales - Context behind performance.md>)
- [x] [13.03 - Sales - Compensation components and rules](<../Revision Library/Sales/13 Sales Performance and Compensation/13.03 - Sales - Compensation components and rules.md>)
- [x] [13.04 - Sales - Cost and behaviour of incentives](<../Revision Library/Sales/13 Sales Performance and Compensation/13.04 - Sales - Cost and behaviour of incentives.md>)
- [x] [13.05 - Sales - Unintended reward effects](<../Revision Library/Sales/13 Sales Performance and Compensation/13.05 - Sales - Unintended reward effects.md>)
- [x] [13.06 - Sales - Revising incentives with fairness](<../Revision Library/Sales/13 Sales Performance and Compensation/13.06 - Sales - Revising incentives with fairness.md>)

### 14 Sales Operations and Enablement

- [x] [14.00 - Sales - Sales Operations and Enablement](<../Revision Library/Sales/14 Sales Operations and Enablement/14.00 - Sales - Sales Operations and Enablement.md>)
- [x] [14.01 - Sales - Sales process and handoff design](<../Revision Library/Sales/14 Sales Operations and Enablement/14.01 - Sales - Sales process and handoff design.md>)
- [x] [14.02 - Sales - Routing rules and service response](<../Revision Library/Sales/14 Sales Operations and Enablement/14.02 - Sales - Routing rules and service response.md>)
- [x] [14.03 - Sales - CRM records and data quality](<../Revision Library/Sales/14 Sales Operations and Enablement/14.03 - Sales - CRM records and data quality.md>)
- [x] [14.04 - Sales - Automation and AI safeguards in sales workflows](<../Revision Library/Sales/14 Sales Operations and Enablement/14.04 - Sales - Automation and AI safeguards in sales workflows.md>)
- [x] [14.05 - Sales - Sales training and practical guidance](<../Revision Library/Sales/14 Sales Operations and Enablement/14.05 - Sales - Sales training and practical guidance.md>)
- [x] [14.06 - Sales - Testing enablement and escalation](<../Revision Library/Sales/14 Sales Operations and Enablement/14.06 - Sales - Testing enablement and escalation.md>)

### 15 Channel and Partner Sales

- [x] [15.00 - Sales - Channel and Partner Sales](<../Revision Library/Sales/15 Channel and Partner Sales/15.00 - Sales - Channel and Partner Sales.md>)
- [x] [15.01 - Sales - Partner routes and customer coverage](<../Revision Library/Sales/15 Channel and Partner Sales/15.01 - Sales - Partner routes and customer coverage.md>)
- [x] [15.02 - Sales - Partner economics and choice](<../Revision Library/Sales/15 Channel and Partner Sales/15.02 - Sales - Partner economics and choice.md>)
- [x] [15.03 - Sales - Partner onboarding and sales support](<../Revision Library/Sales/15 Channel and Partner Sales/15.03 - Sales - Partner onboarding and sales support.md>)
- [x] [15.04 - Sales - Joint selling roles](<../Revision Library/Sales/15 Channel and Partner Sales/15.04 - Sales - Joint selling roles.md>)
- [x] [15.05 - Sales - Partner measures and agreements](<../Revision Library/Sales/15 Channel and Partner Sales/15.05 - Sales - Partner measures and agreements.md>)
- [x] [15.06 - Sales - Channel conflict resolution](<../Revision Library/Sales/15 Channel and Partner Sales/15.06 - Sales - Channel conflict resolution.md>)

### 16 Sales Analytics and Economics

- [x] [16.00 - Sales - Sales Analytics and Economics](<../Revision Library/Sales/16 Sales Analytics and Economics/16.00 - Sales - Sales Analytics and Economics.md>)
- [x] [16.01 - Sales - Funnel performance measures](<../Revision Library/Sales/16 Sales Analytics and Economics/16.01 - Sales - Funnel performance measures.md>)
- [x] [16.02 - Sales - Explaining performance changes](<../Revision Library/Sales/16 Sales Analytics and Economics/16.02 - Sales - Explaining performance changes.md>)
- [x] [16.03 - Sales - Customer acquisition cost](<../Revision Library/Sales/16 Sales Analytics and Economics/16.03 - Sales - Customer acquisition cost.md>)
- [x] [16.04 - Sales - Payback and customer contribution](<../Revision Library/Sales/16 Sales Analytics and Economics/16.04 - Sales - Payback and customer contribution.md>)
- [x] [16.05 - Sales - Contribution and discount effects](<../Revision Library/Sales/16 Sales Analytics and Economics/16.05 - Sales - Contribution and discount effects.md>)
- [x] [16.06 - Sales - Volume and capacity sensitivity](<../Revision Library/Sales/16 Sales Analytics and Economics/16.06 - Sales - Volume and capacity sensitivity.md>)

### 17 B2B Sales and Complex Deals

- [x] [17.00 - Sales - B2B Sales and Complex Deals](<../Revision Library/Sales/17 B2B Sales and Complex Deals/17.00 - Sales - B2B Sales and Complex Deals.md>)
- [x] [17.01 - Sales - Buying group roles and authority](<../Revision Library/Sales/17 B2B Sales and Complex Deals/17.01 - Sales - Buying group roles and authority.md>)
- [x] [17.02 - Sales - Decision sequence and change](<../Revision Library/Sales/17 B2B Sales and Complex Deals/17.02 - Sales - Decision sequence and change.md>)
- [x] [17.03 - Sales - Specialists and trial design](<../Revision Library/Sales/17 B2B Sales and Complex Deals/17.03 - Sales - Specialists and trial design.md>)
- [x] [17.04 - Sales - Trial results and decision](<../Revision Library/Sales/17 B2B Sales and Complex Deals/17.04 - Sales - Trial results and decision.md>)
- [x] [17.05 - Sales - Procurement approval and offer](<../Revision Library/Sales/17 B2B Sales and Complex Deals/17.05 - Sales - Procurement approval and offer.md>)
- [x] [17.06 - Sales - Resource-aware B2B handoff](<../Revision Library/Sales/17 B2B Sales and Complex Deals/17.06 - Sales - Resource-aware B2B handoff.md>)

### 18 Consumer Sales and Retail Selling

- [x] [18.00 - Sales - Consumer Sales and Retail Selling](<../Revision Library/Sales/18 Consumer Sales and Retail Selling/18.00 - Sales - Consumer Sales and Retail Selling.md>)
- [x] [18.01 - Sales - Consumer journey and channel continuity](<../Revision Library/Sales/18 Consumer Sales and Retail Selling/18.01 - Sales - Consumer journey and channel continuity.md>)
- [x] [18.02 - Sales - Consumer needs and usage](<../Revision Library/Sales/18 Consumer Sales and Retail Selling/18.02 - Sales - Consumer needs and usage.md>)
- [x] [18.03 - Sales - Comparing consumer options and total cost](<../Revision Library/Sales/18 Consumer Sales and Retail Selling/18.03 - Sales - Comparing consumer options and total cost.md>)
- [x] [18.04 - Sales - Recommending for the consumer’s actual use](<../Revision Library/Sales/18 Consumer Sales and Retail Selling/18.04 - Sales - Recommending for the consumer’s actual use.md>)
- [x] [18.05 - Sales - Consumer support options and returns](<../Revision Library/Sales/18 Consumer Sales and Retail Selling/18.05 - Sales - Consumer support options and returns.md>)
- [x] [18.06 - Sales - Cross-channel after-sale care](<../Revision Library/Sales/18 Consumer Sales and Retail Selling/18.06 - Sales - Cross-channel after-sale care.md>)

### 19 AI in Sales and Sales Simulations

- [x] [19.00 - Sales - AI in Sales and Sales Simulations](<../Revision Library/Sales/19 AI in Sales and Sales Simulations/19.00 - Sales - AI in Sales and Sales Simulations.md>)
- [x] [19.01 - Sales - AI assistance across sales work](<../Revision Library/Sales/19 AI in Sales and Sales Simulations/19.01 - Sales - AI assistance across sales work.md>)
- [x] [19.02 - Sales - AI error propagation](<../Revision Library/Sales/19 AI in Sales and Sales Simulations/19.02 - Sales - AI error propagation.md>)
- [x] [19.03 - Sales - Simulation scenario design](<../Revision Library/Sales/19 AI in Sales and Sales Simulations/19.03 - Sales - Simulation scenario design.md>)
- [x] [19.04 - Sales - Sales conversation simulation](<../Revision Library/Sales/19 AI in Sales and Sales Simulations/19.04 - Sales - Sales conversation simulation.md>)
- [x] [19.05 - Sales - Evidence-based conversation scoring](<../Revision Library/Sales/19 AI in Sales and Sales Simulations/19.05 - Sales - Evidence-based conversation scoring.md>)
- [x] [19.06 - Sales - AI assessment limitations](<../Revision Library/Sales/19 AI in Sales and Sales Simulations/19.06 - Sales - AI assessment limitations.md>)

### 20 Integrated Sales Management

- [x] [20.00 - Sales - Integrated Sales Management](<../Revision Library/Sales/20 Integrated Sales Management/20.00 - Sales - Integrated Sales Management.md>)
- [x] [20.01 - Sales - Seller opportunity record](<../Revision Library/Sales/20 Integrated Sales Management/20.01 - Sales - Seller opportunity record.md>)
- [x] [20.02 - Sales - Seller recommendation and handoff](<../Revision Library/Sales/20 Integrated Sales Management/20.02 - Sales - Seller recommendation and handoff.md>)
- [x] [20.03 - Sales - Team plan and reconciliation](<../Revision Library/Sales/20 Integrated Sales Management/20.03 - Sales - Team plan and reconciliation.md>)
- [x] [20.04 - Sales - Resource and performance decisions](<../Revision Library/Sales/20 Integrated Sales Management/20.04 - Sales - Resource and performance decisions.md>)
- [x] [20.05 - Sales - Adapting the integrated plan to new evidence](<../Revision Library/Sales/20 Integrated Sales Management/20.05 - Sales - Adapting the integrated plan to new evidence.md>)
- [x] [20.06 - Sales - Presenting evidence across the five goals](<../Revision Library/Sales/20 Integrated Sales Management/20.06 - Sales - Presenting evidence across the five goals.md>)
