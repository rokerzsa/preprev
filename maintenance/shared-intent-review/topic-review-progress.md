# Topic-by-topic review progress

[Goal plan](goal-review-plan.md) · [Original DSA inventory](01-dsa.md) · [Core Java current review](02-java-progress.md) · [Manual checks](manual-checks.md)

Manual verification remains pending. No automated tests or builds are part of this review.

## 01 DSA

### Course entry and foundations

| Inventory rows | Current review | Result |
|---|---|---|
| 001 · Start Here | The entry provides a theory-first path, a cold attempt and mixed practice. Its reference to a 29-group sequence was stale because the index now includes topics through 36 and includes standalone prompts. | Fixed the description and removed the outdated count. Manually follow the numbered index and verify guided and standalone labels. |
| 002 · Memory and References | The added prediction distinguishes mutation from reassignment and has a separate closed answer. The example also distinguishes null from an empty array. | Retain the fix. Check its answer panel and Java link manually. |
| 003 · Copying References and Shared Objects | The examples distinguish a cloned primitive array from a shallow copy of object references. The recall answers match the trace. | Retain. Check the diagram and answer panel manually. |
| 004 · Mutation versus Reassignment | The state table and diagram distinguish the two arrays before and after reassignment. | Retain. Check the diagram manually. |
| 005 · Passing Reference Values to Methods | The example identifies the copied reference, mutation, local reassignment and precondition. | Retain. Check the folded trace and recall manually. |
| 006 · Time and Space Complexity | The added copy prediction states a fixed-size element assumption and separates time from peak auxiliary space. | Retain the fix. The scan and copy are each linear. |
| 007 · Estimating Time Complexity | The note distinguishes total calls from recursion depth and states the assumptions for its recurrence examples. | Retain. Manually trace the 8-item halving and two-branch recursion examples. |
| 008 · Estimating Auxiliary Space | The note separates required output from temporary storage and states its live-space convention. | Retain. Manually trace the 15 recursive calls and four simultaneous frames. |

### Data structures index and arrays

| Inventory rows | Current review | Result |
|---|---|---|
| 009 · Data Structures Reading Index | The index presents the foundation sequence, marks optional notes, and continues to algorithms. | Retain. Manually follow the first and last links. |
| 010 · Arrays | The note separates physical length from logical size, compares arrays and lists, and identifies the independent practice route. | Retain. Manually compare an array of length three with a list of initial capacity three. |
| 011 · Array Indexing and Traversal | The search distinguishes a stored negative value from the not-found index. The maximum example remains folded with a warning about guided review. | Retain. Manually try empty, null and duplicated inputs. |
| 012 · Array Mutation and Copying | The shift counts, tracked size and separate array copies agree with the illustrated sequence. | Retain. Manually trace insertion at the end and deletion at the front. |

| 013 · Strings | Examples distinguish immutable text, reference identity, content equality and null. | Retain. Manually compare separately allocated equal strings. |
| 014 · String Indexing and Unicode | The note distinguishes UTF-16 units, code points, normalization and grapheme clusters. | Retain. Manually trace the offsets in A😀B. |
| 015 · StringBuilder | The cost comparison states its model and excludes the trace printing. | Retain. Manually compare the builder and its earlier immutable snapshot. |
| 016 · Two-Dimensional Arrays | The examples cover uneven rows, shared rows and outer versus row copies. | Retain. Manually trace a shared row and an independent row copy. |

### Hash tables

| Inventory rows | Current review | Result |
|---|---|---|
| 017 · Hash Tables | The note distinguishes equal keys, hash collisions and bucket collisions, and qualifies the cost model. | Retain. Manually compare the two colliding strings. |
| 018 · How Hash Tables Work | The toy letter-count hash is identified as hypothetical. The resize and tombstone traces specify their rules. | Retain. Manually place Amy, Ben and Charlie before and after resize. |
| 019 · HashMap in Java | The note distinguishes missing keys from null values and explains merge and unboxing. | Retain. Manually trace present-null and absent keys. |
| 020 · HashSet in Java | The example separates equal elements from unequal elements sharing a hash. | Retain. Manually trace the return value of repeated add. |
| 021 · HashMap Implementation in Java | The added prediction correctly sends hash values 1, 5 and 9 to buckets 1, 5 and 1 after doubling. | Retain the fix. Manually compare the prediction with the resize trace. |

### Lists

| Inventory rows | Current review | Result |
|---|---|---|
| 022 · Lists | The comparison separates locating an index from relinking at a known cursor. | Retain. Manually compare indexed and iterator traversal. |
| 023 · ArrayList | The note covers shifting, resizing and the two remove overloads. | Retain. Manually trace removal by index and by boxed value. |
| 024 · Linked Lists and Java LinkedList | The pointer trace states its preconditions and distinguishes the Java API from exposed nodes. | Retain. Manually follow the iterator after inserting B. |
| 025 · Singly Linked List Implementation | The added prediction precedes the core explanation and its answer explains why the predecessor must be found. | Retain the fix. Manually trace tail and singleton removals. |

### Stacks and queues

| Inventory rows | Current review | Result |
|---|---|---|
| 026 · Stacks and Queues | The overview distinguishes FIFO from the ordering of the Queue interface and provides separate practice paths. | Retain. Manually trace the first two removals. |
| 027 · Stack and Queue Operations | The examples cover both ends and empty behavior, including null unboxing. | Retain. Manually compare peek, poll and pop on empty structures. |
| 028 · ArrayDeque | The note identifies its null restriction, end operations and amortized insertion. | Retain. Manually trace offerFirst, offerLast and pollLast. |
| 029 · Stack and Queue Implementations | The circular-queue trace preserves FIFO order during wraparound and growth. The linked queue clears both endpoints when emptied. | Retain. Manually trace A through E and the empty-to-nonempty transition. |

### Trees

| Inventory rows | Current review | Result |
|---|---|---|
| 030 · Trees and Binary Search Trees | The overview states the edge-height convention, strict ordering and shape-dependent search cost. | Retain. Manually trace the search path to 7. |
| 031 · Binary Trees and BSTs | The validator carries ancestor bounds and includes the integer extremes within long bounds. | Retain. Manually locate the ancestor violation at 12. |
| 032 · TreeMap and TreeSet | The comparator example distinguishes comparison equality from object equality. | Retain. Manually compare length-only and length-then-text ordering. |
| 033 · Binary Tree Shapes | The added prediction separates shape from search ordering and its closed answer matches both trees. | Retain the fix. Manually classify both trees before expanding the answer. |

| 034 · Binary Search Tree Implementation | The deletion example preserves the successor's right child. Range pruning is explained under strict ordering. | Retain the fix. Manually remove root 8 and follow the successor's child. |
| 035 · Tree Balancing Strategies and AVL | The new left-right question and deletion example use the correct rotation direction and height updates. | Retain the fix. Manually trace 30, 10, 20. |
| 036 · Core Tree Families | The choice prompt distinguishes containment from ordered page search. | Retain the fix. Manually compare the folder and index requirements. |
| 037 · Segment and Fenwick Trees | The update example distinguishes assigning a value from adding a delta, and uses half-open ranges. | Retain the fix. Manually trace the range sum from 10 to 6. |

### Heaps and priority queues

| Inventory rows | Current review | Result |
|---|---|---|
| 038 · Heaps and Priority Queues | The overview separates priority order from FIFO order and flags the guided rank solution. | Retain. Manually choose the first job and keep the guided solution closed. |
| 039 · Binary Heap Structure | The insertion, removal and bottom-up heapify traces preserve shape and heap order. | Retain. Manually trace the min-heap removal and the min/max builds. |
| 040 · PriorityQueue in Java | The note distinguishes initial capacity from a limit and explains priority changes with repeated references. | Retain. Manually trace the mutable and immutable ticket examples. |
| 041 · Binary Heap Implementation | The min-heap copies its input and repairs downward using the smaller child. | Retain. Manually trace singleton removal and duplicate values. |
| 042 · Max Heap Implementation | The max-heap mirrors the min-heap and specifies its tie choice. | Retain. Manually follow root removal from the listed heap. |
| 043 · Priority Queue Implementation | The earlier root-repair question uses the smaller child and a separate closed answer. | Retain the fix. Manually trace the resulting heap and comparator tie-break. |

### Graphs, tries and disjoint sets

| Inventory rows | Current review | Result |
|---|---|---|
| 044 · Graphs | Directed edges, isolated vertices and representation costs are stated for the example graph. | Retain. Manually follow the self-loop and isolated vertex. |
| 045 · Adjacency Lists | The note distinguishes shared mutable rows, parallel edges and its self-loop policy. | Retain. Manually trace the shared-row mistake. |
| 046 · Adjacency Matrices | Presence is separated from weight and parallel edges are acknowledged. | Retain. Manually compare a zero-weight edge with no edge. |
| 047 · Tries | Exact membership and existential prefix lookup have separate empty-string cases. | Retain. Manually compare an empty trie with a stored empty word. |
| 048 · Trie Operations | The guided implementation is folded and states its insertion-only, UTF-16 and normalization assumptions. | Retain. Manually trace car and ca before opening the implementation. |
| 049 · Disjoint Sets | The example distinguishes component identity from routes and notes that failed unions can still compress paths. | Retain. Manually trace union(1, 3) before and after compression. |

### Algorithm foundations

| Inventory rows | Current review | Result |
|---|---|---|
| 050 · Recursion | The example checks the base case before indexing and states valid suffix bounds. | Retain. Manually trace suffix lengths zero and three. |
| 051 · Recursive Calls and the Java Call Stack | The trace separates return order, operand evaluation and maximum active frames. | Retain. Manually compare loop and recursive totals for start 1. |
| 052 · Algorithms Reading Index | The index orders the core notes and flags optional material and the independent practice route. | Retain. Manually follow the recursion and problem-solving links. |

### Sorting

| Inventory rows | Current review | Result |
|---|---|---|
| 053 · Sorting | The overview defines stable order and flags changes to original positions. | Retain. Manually sort tagged equal keys. |
| 054 · Comparison Sorting Patterns | The examples distinguish current tie order from recorded original order and avoid subtracting comparator keys. | Retain. Manually trace both object-array orders. |
| 055 · Tracing Comparison Sorts | The insertion, merge and three-way partition traces state the tie rules and show when stability is lost. | Retain. Manually follow the held key and equal-key partition. |
| 056 · Sorting Arrays in Java | The note distinguishes object stability, mutation and half-open ranges. | Retain. Manually trace the empty and [1, 3) ranges. |

### Binary search

| Inventory rows | Current review | Result |
|---|---|---|
| 057 · Binary Search | The example keeps the boundary separate from an array index and guards the final lookup. | Retain. Manually search for 6 and for a value above the last entry. |
| 058 · Binary Search Boundaries | The lower and upper bounds have distinct equality rules and the library insertion point is decoded safely. | Retain. Manually trace both bounds in [1, 2, 2, 5]. |
| 059 · Binary Search on the Answer | The exact-block problem states the nonnegative assumption and explains why an at-most-k check suffices. | Retain. Manually compare caps 17 and 18 and the signed-value counterexample. |

### Array and range patterns

| Inventory rows | Current review | Result |
|---|---|---|
| 060 · Array and Range Patterns | The overview identifies the different preconditions behind each pattern. | Retain. Manually select a pattern for a static range sum. |
| 061 · Two Pointers | The endpoint-elimination and compaction examples have separate invariants and preserve arithmetic width. | Retain. Manually trace [0, 4, 0, 7]. |
| 062 · Sorted Triplets | The trace preserves distinct positions while suppressing duplicate value tuples. | Retain. Manually trace both copies of −1. |
| 063 · Sliding Windows | The note distinguishes fixed-width sums from nonnegative variable windows and supplies a negative counterexample. | Retain. Manually trace [4, −3] with limit 1. |
| 064 · Frequency-Map Sliding Windows | Removing zero-count keys maintains the distinct-count invariant. The text unit is explicit. | Retain. Manually trace abac at k = 2 and k = 0. |
| 065 · Prefix Sums | The half-open calculation, empty range and stale snapshot examples agree. | Retain. Manually rebuild the prefix after the changed value. |
| 066 · Prefix and Suffix Transformations | The recurrence preserves order for noncommutative operations and handles identities. | Retain. Manually produce AC when excluding B. |

### Tree traversals

| Inventory rows | Current review | Result |
|---|---|---|
| 067 · Tree Traversals | The overview distinguishes DFS orders from breadth-first level grouping. | Retain. Manually derive all four orders for the six-node tree. |
| 068 · Tree DFS Orders | The in-order stack trace specifies omitted null frames and reports output separately. | Retain. Manually trace the visit to node 5. |
| 069 · Tree BFS Levels | The queue snapshot separates mixed current and next levels. | Retain. Manually trace the queue after removing node 2. |
| 070 · Lowest Common Ancestors | The identity contract includes absent and identical targets; the guided solution is folded. | Retain. Manually compare a present node with a detached node of equal value. |
| 071 · Tree Reconstruction and Serialization | The two contracts distinguish repeated-key ambiguity from null-marker serialization. | Retain. Manually compare left-child and right-child encodings. |

### Graph traversals

| Inventory rows | Current review | Result |
|---|---|---|
| 072 · Graph Traversals | The overview states representation assumptions and separates reachable sets from directed components. | Retain. Manually explain why vertex 4 is unreachable. |
| 073 · Breadth-First Search | The example marks at discovery and records unweighted edge distances. | Retain. Manually trace the two edges to vertex 3. |
| 074 · Depth-First Search | Mark-on-push is scoped to reachability and does not claim recursive preorder. | Retain. Manually compare the pending sibling and the recursive path. |
| 075 · Connected Components | The shared visited set counts isolated vertices and tolerates repeated undirected entries. | Retain. Manually count the three groups in the folded example. |
| 076 · Grid Traversal | The region contract distinguishes diagonal contact and zero-width validation. | Retain. Manually count regions and follow the water start. |
| 077 · Cycle Detection | The note distinguishes gray active-path edges from finished vertices and identifies parallel undirected edges separately. | Retain. Manually contrast a repeated directed arc with two undirected edges. |
| 078 · Topological Sorting | The indegree trace counts repeated edges and separates a partial result from an empty DAG. | Retain. Manually trace the DAG and cycle queues. |

### Backtracking and greedy choices

| Inventory rows | Current review | Result |
|---|---|---|
| 079 · Backtracking | The subset example separates working state from saved snapshots. | Retain. Manually enumerate the four subsets of [1, 2]. |
| 080 · Tracking Choices | The include branch restores the path and the empty input has one empty subset. | Retain. Manually follow add, copy and undo. |
| 081 · Fixed-Size Selections and Permutations | The two output contracts, distinct-input precondition and result counts are explicit. | Retain. Manually compare the three combinations with six arrangements. |
| 082 · Backtracking with Conflict Constraints | The marker trace records column and both diagonal IDs and restores them on return. | Retain. Manually examine all four choices after [0, 2]. |
| 083 · Greedy Algorithms | The overview distinguishes a counterexample from a proof of the choice rule. | Retain. Manually compare earliest start and earliest finish. |
| 084 · Interval Scheduling | Half-open intervals, input mutation and the exchange argument are stated. | Retain. Manually include an interval beginning at Integer.MIN_VALUE. |

### Shortest paths and spanning forests

| Inventory rows | Current review | Result |
|---|---|---|
| 085 · Shortest Paths | The overview separates minimum edge count from minimum total weight and specifies equal nonnegative weights. | Retain. Manually compare direct and two-edge routes. |
| 086 · Dijkstra | The example rejects scanned negative edges, skips stale states and justifies long distances under its stated graph bounds. | Retain. Manually trace the improved route to vertex 1. |
| 087 · Bellman-Ford | The added question distinguishes an unreachable negative cycle from an affected reachable vertex. | Retain the fix. Manually move the cycle outside the source component. |
| 088 · Minimum Spanning Trees | The overview distinguishes a minimum spanning forest from shortest paths and includes isolated vertices. | Retain. Manually compare the A-to-C route costs. |
| 089 · Kruskal | The trace accepts signed weights, skips loops and parallel cycles, and counts disconnected components. | Retain. Manually derive the three chosen edges and total 5. |

### Dynamic programming

| Inventory rows | Current review | Result |
|---|---|---|
| 090 · Dynamic Programming | The introduction identifies state, bases, transition, order and answer. | Retain. Manually derive F(4). |
| 091 · One-Dimensional Dynamic Programming | The non-adjacent sum allows an empty selection and shows table and rolling states. | Retain. Manually trace [4, 1, 1, 4]. |
| 092 · Deriving Nonadjacent DP | The note separately derives the non-empty-selection contract. | Retain. Manually compare optional 0 and required −1 for [−3, −1]. |
| 093 · Two-Dimensional Dynamic Programming | The LCS contract explicitly counts UTF-16 units and distinguishes subsequences from substrings. | Retain. Manually fill the ABC/BAC table. |
| 094 · From Recursion to Tabulation | The state transition accounts for zero-weight items even at zero capacity. | Retain. Manually trace the reused capacity-2 state. |
| 095 · Zero-One Knapsack | Descending capacity preserves one use, including zero-weight items. | Retain. Manually compare ascending and descending updates. |

### Remaining algorithm foundations

| Inventory rows | Current review | Result |
|---|---|---|
| 096 · Fast and Slow Pointers | The cycle proof checks node identity after movement and separately derives the entry. | Retain. Manually trace the meeting at D and entry at C. |
| 097 · Monotonic Stacks | The strict comparison leaves equal values unresolved. | Retain. Manually derive [2, 2, −1] for [2, 2, 3]. |
| 098 · Monotonic Deques | The note separates expiry from dominance and names the equal-value tie policy. | Retain. Manually compare oldest and newest maximum indices. |
| 099 · Bit Manipulation Foundations | The examples explain masked shift distances, sign-bit masks and integer promotion. | Retain. Manually compare 1 << 31 and 1 << 32. |

### Problem-solving entry points

| Inventory rows | Current review | Result |
|---|---|---|
| 100 · Problem Solving | The numbered sequence identifies standalone prompts and guided paths separately. The cold directory contains titles without approach cues. | Retain. Manually enter the cold directory and then return to the topic map. |
| 101 · Topic Practice Map | The map lists 36 group entries and warns that it is a guided route after an independent attempt. | Retain. Manually open one group and compare its guidance with the standalone prompt. |
| 102 · Problem Solving References | Local contracts remain the starting point and the page describes differences from public exercises. | Retain. Manually open a local contract before following a public reference. |

### Array scanning and rank selection

| Inventory rows | Current review | Result |
|---|---|---|
| 103 · Array Scanning and Rank Selection Interview Path | The route distinguishes occurrence rank, distinct rank, output positions and mutation. The interview progression is folded. | Retain. Manually compare both rank interpretations for [9, 9, 7, 4]. |
| 104 · Largest and Smallest Array Values | The prompt specifies singleton and all-equal results before folded solutions. | Retain. Manually trace the pairwise method on three and four elements. |
| 105 · Second-Largest Distinct Array Value | The absence flag admits Integer.MIN_VALUE and the tournament discussion limits its duplicate-value claim. | Retain. Manually compare [9, 1, 9, 8] under occurrence and distinct rules. |
| 106 · Kth-Largest or Kth-Smallest Array Value | The prompt preserves input and distinguishes ranks of occurrences from distinct values. | Retain. Manually trace a duplicate pivot and each rank direction. |
| 107 · Return the Largest K Array Values | The result is ordered and the heap drain fills from right to left. | Retain. Manually trace k = 0 and the two 8s. |

### Frequency counting and majority voting

| Inventory rows | Current review | Result |
|---|---|---|
| 108 · Frequency Counting and Majority Voting Interview Path | The route distinguishes guaranteed and optional majorities, thresholds, modes and frequency ranking. | Retain. Manually contrast [1, 2, 3] with [3, 1, 3]. |
| 109 · Find the Guaranteed Majority | The vote is only returned without verification under the explicit guarantee. | Retain. Manually trace unequal-pair cancellation. |
| 110 · Find a Majority When One May Be Absent | The candidate is counted again and exactly half is excluded. | Retain. Manually compare [1, 1, 2, 2] and [2, 1, 2]. |
| 111 · Find Values Occurring More Than One Third | Two candidate slots are matched before vacancies are filled and surviving counts are verified. | Retain. Manually trace the two qualifying values in [1, 1, 1, 2, 2, 2, 3]. |

### Hashing and missing values

| Inventory rows | Current review | Result |
|---|---|---|
| 112 · Hashing and Missing Values Interview Path | The route separates domain, uniqueness and mutation assumptions across five problems. | Retain. Manually compare the two duplicate ordering rules. |
| 113 · Find the Missing Number | The XOR method depends on distinct values in the given range. | Retain. Manually cancel the values in [3, 0, 1]. |
| 114 · Find All Missing Values | The preserving and in-place methods have different contracts and validate the range. | Retain. Manually trace the two marks for [2, 2]. |
| 115 · Find the Duplicate Number Without Changing the Array | The Floyd and range-counting approaches state their stronger input guarantees. | Retain. Manually follow 0 → 1 → 3 → 2 → 4 → 2. |
| 116 · Find the Missing and Repeated Numbers | The bit split produces two candidates and the final scan assigns their roles. | Retain. Manually split [2, 2] and check output order. |
| 117 · Longest Consecutive Sequence | The set method guards both integer endpoints against wraparound. | Retain. Manually compare the two integer extremes. |

### In-place array changes

| Inventory rows | Current review | Result |
|---|---|---|
| 118 · In-Place Array Changes Interview Path | The route separates logical prefixes from fully specified mutated arrays. | Retain. Manually compare stable compaction and zero filling. |
| 119 · Remove Duplicates from a Sorted Array | Sortedness and the one-copy versus two-copy rules are explicit. | Retain. Manually trace [1, 1, 1, 2, 2, 3]. |
| 120 · Remove a Specified Value In Place | The stable version and unordered alternative state different contracts. | Retain. Manually compare their possible prefixes on [3, 2, 5]. |
| 121 · Move Zeroes to the End | The second pass fills the observable suffix and preserves nonzero order. | Retain. Manually trace [0, 1, 0, 3, 12]. |
| 122 · Rotate an Array to the Right | The empty case precedes remainder calculation and each reversed block is restored. | Retain. Manually trace a shift greater than the length. |
| 123 · Sort Zeroes Ones and Twos | The partition revisits the unknown value swapped from the right. | Retain. Manually trace [1, 2, 0]. |

### Pairs and triplets

| Inventory rows | Current review | Result |
|---|---|---|
| 124 · Pair Sum Interview Path | The route separates exact and closest objectives, index bases and triplet output. | Retain. Manually compare the five contracts before opening the guided reference. |
| 125 · Two Sum | The lookup precedes insertion and the complement is widened. | Retain. Manually compare [3] and [3, 3] at target 6. |
| 126 · Two Sum II | Sorted input and one-based positions are explicit, and addition is widened. | Retain. Manually trace [1, 2, 4] at target 6. |
| 127 · Closest Pair Sum | The solution carries original indices and allows any minimum-distance tie. | Retain. Manually trace the non-exact target 11 example. |
| 128 · Three Sum | The prompt counts distinct positions but emits unique value triplets. | Retain. Manually compare [-2, -2, 4] with global deduplication. |
| 129 · Three Sum Closest | The long sum and lower-sum tie rule are accounted for before pointer movement. | Retain. Manually compare sums 3 and 5 at target 4. |

### Anagram recognition and grouping

| Inventory rows | Current review | Result |
|---|---|---|
| 130 · Anagram Recognition and Grouping Interview Path | The route preserves the same code-point multiset relation while changing the output. | Retain. Manually compare pair and group contracts. |
| 131 · Valid Anagram | The note distinguishes code points from code units and normalization, and retains multiplicities. | Retain. Manually compare aabc with abbc and the supplementary-character counterexample. |
| 132 · Group Anagrams | The canonical key uses the whole sorted signature and preserves duplicate input entries. | Retain. Manually compare the colliding Aa and BB hashes. |

### Contiguous ranges and prefix state

| Inventory rows | Current review | Result |
|---|---|---|
| 133 · Contiguous Range Sum Interview Path | The route separates snapshot queries, range counts, longest ranges and products. | Retain. Manually identify the state needed for each output. |
| 134 · Answer Repeated Immutable Range-Sum Queries | The contract uses half-open boundaries and a snapshot that ignores later changes. | Retain. Manually query [1, 3) and an empty range. |
| 135 · Count Contiguous Ranges With a Target Sum | The frequency lookup occurs before inserting the current boundary. | Retain. Manually count three ranges in [0, 0]. |
| 136 · Longest Exact-Sum Range with Nonnegative Values | The window shrinks only above target and preserves zeros. | Retain. Manually trace [0, 1, 0] at target 1. |
| 137 · Longest Exact-Sum Range with Signed Values | The prefix map stores the earliest boundary and the signed-target variation states its changed contract. | Retain. Manually trace [1, −1, 1, −1]. |
| 138 · Product of Array Except Self | The note documents checked intermediate overflow and avoids the unused full product. | Retain. Manually compare the two-zero counterexample across methods. |

### Sliding windows

| Inventory rows | Current review | Result |
|---|---|---|
| 139 · Sliding Windows Interview Path | The route distinguishes fixed widths, repeat restrictions, replacement budgets and multiplicity-sensitive covers. | Retain. Manually compare the output contracts and width rules. |
| 140 · Maximum Sum of a Fixed-Length Window | The rolling sum starts from a valid window and widens before subtraction. | Retain. Manually trace a negative-only input. |
| 141 · Longest Substring Without Repeated Units | The left boundary only moves forward and the code-point follow-up uses a different length unit. | Retain. Manually compare abba and repeated supplementary characters. |
| 142 · Longest Substring with at Most K Distinct Units | Frequency keys disappear only at zero and the exactly-k follow-up has a separate acceptance condition. | Retain. Manually trace aabcc with k = 2. |
| 143 · Find Anagram Windows | Equal window width and required multiplicities are both necessary; existence can stop early. | Retain. Manually compare aa against aaca. |
| 144 · Longest Repeating Character Replacement | The window uses its exact maximum frequency, with an uppercase alphabet precondition. | Retain. Manually trace ABAB with a budget of one. |
| 145 · Minimum Covering Substring | The window records a cover before shrinking and keeps the earliest equal-length result. | Retain. Manually trace BAAC with AA. |

### Binary search

| Inventory rows | Current review | Result |
|---|---|---|
| 146 · Binary Search Interview Path | Position boundaries, rotated arrays, and feasibility searches retain their different return contracts. | Retain. Manually compare lower bound with minimum processing rate. |
| 147 · Find an Exact Match in a Sorted Array | Any matching index is permitted and an absent insertion position is not returned as a match. | Retain. Manually trace target 2 in [1, 3, 3, 8]. |
| 148 · Lower Bound Position | The half-open search permits n and handles equal values without target arithmetic. | Retain. Manually trace target 3 and 9. |
| 149 · Upper Bound Position | The strict predicate avoids overflow at the maximum integer. | Retain. Manually trace duplicate values and Integer.MAX_VALUE. |
| 150 · Find the First and Last Occurrence | The two boundaries form an inclusive pair only when the equal run is nonempty. | Retain. Manually compare target 3 and absent target 2. |
| 151 · Search a Rotated Sorted Array | Duplicate ambiguity removes only rejected endpoints and is explicitly linear in the worst case. | Retain. Manually trace [1, 1, 3, 1]. |
| 152 · Find the Minimum in a Rotated Sorted Array | The midpoint remains a candidate and the duplicate follow-up can shrink one entry at a time. | Retain. Manually trace [1, 1, 1, 0, 1]. |
| 153 · Minimum Processing Rate | Each job rounds separately, infeasibility is checked and arithmetic is widened. | Retain. Manually compare [1, 3] at rates 2 and 3. |

### Linked lists

| Inventory rows | Current review | Result |
|---|---|---|
| 154 · Linked-List Pointers and Mutation Interview Path | The route separates identity, link mutation, temporary restoration and cycle assumptions. | Retain. Manually compare the input and mutation contracts before practice. |
| 155 · Find the Middle Node of a Linked List | The two loop guards distinguish the first and second middle. | Retain. Manually trace a two-node list. |
| 156 · Remove the Nth Node From the End | Invalid ranks are rejected before the original links change. | Retain. Manually trace head removal and an oversized rank. |
| 157 · Merge Two Sorted Linked Lists | Reuse requires disjoint lists and ties select the first input. | Retain. Manually trace two equal heads and verify node identity. |
| 158 · Linked List Reversal Interview Path | The route distinguishes whole-list reversal from half-open range reversal. | Retain. Manually identify the untouched prefix and suffix. |
| 159 · Reverse a Linked List | The successor is saved before rewiring and the original head becomes a null-terminated tail. | Retain. Manually trace a two-node list. |
| 160 · Reverse a Linked List Range | The half-open range reconnects the prefix and suffix, with bounds as preconditions. | Retain. Manually trace [1, 4) and an empty range. |
| 161 · Linked List Cycle Interview Path | Cycle existence and entry are separate read-only identity contracts. | Retain. Manually compare the two outputs. |
| 162 · Find a Linked List Cycle | The two-speed method compares identities after advancing, and the follow-up counts a cycle. | Retain. Manually trace a self-loop and equal-valued distinct nodes. |
| 163 · Find the Entry of a Linked List Cycle | A meeting is not assumed to be the entry; the reset walk finds the original object. | Retain. Manually trace a prefix leading to a cycle. |
| 164 · Check Whether a Linked List Is a Palindrome | The temporary reversal is undone even after a mismatch. | Retain. Manually check each original edge after a false result. |
| 165 · Find the Intersection of Two Linked Lists | Both alternatives compare node identity and preserve links. | Retain. Manually compare a shared suffix with equal-valued distinct nodes. |
| 166 · Copy List With a Random Pointer | Fresh copies are keyed by identity; temporary interleaving has a distinct restoration contract. | Retain. Manually trace self, forward and backward random links. |

### Stacks, deques and water problems

| Inventory rows | Current review | Result |
|---|---|---|
| 167 · Stacks Deques and Water Problems Interview Path | The route distinguishes matching, pending indices, window expiry and the two water objectives. | Retain. Manually compare the requested outputs and equality rules. |
| 168 · Validate Nested Delimiters | Alphabet validation precedes any early nesting failure. | Retain. Manually check ([)] and the invalid input )x. |
| 169 · Daily Temperatures | Strictly warmer and warmer-or-equal variants use different pop conditions. | Retain. Manually trace [30, 30, 31]. |
| 170 · Next Strictly Greater Position | One incoming value resolves every smaller pending value, and equality remains pending. | Retain. Manually trace [4, 2, 5]. |
| 171 · Maximum of Each Fixed-Width Window | Expiry uses indices and equal maxima follow the requested tie policy. | Retain. Manually compare earliest and latest indices for [2, 2, 1]. |
| 172 · Container With Most Water | Area uses widened multiplication; zero-area ties receive an explicit earliest pair. | Retain. Manually trace [0, 0, 0] and a product beyond int range. |
| 173 · Trapping Rain Water | Water is summed per bar rather than using one container area; the final meeting position is counted. | Retain. Manually trace [2, 0, 2]. |

### Binary trees and BSTs

| Inventory rows | Current review | Result |
|---|---|---|
| 174 · Binary Tree and BST Interview Path | The route separates shape, ordering, identity, mutation, rank and serialization contracts. | Retain. Manually compare BST and arbitrary-tree rank requirements. |
| 175 · Maximum Depth of a Binary Tree | Node and edge conventions have explicit empty-tree results. | Retain. Manually compare a leaf and an empty tree. |
| 176 · Binary Tree Level Order and Right-Side View | The queue snapshots the level size and the view can include nodes from the left subtree. | Retain. Manually trace the example with visible node 5. |
| 177 · Invert a Binary Tree | Both child references survive each swap and the original nodes are reused. | Retain. Manually invert twice and compare original links. |
| 178 · Check Whether Two Binary Trees Are Identical | Shape is compared as well as values, with null positions represented explicitly. | Retain. Manually compare left-only and right-only children. |
| 179 · Validate a Strict Binary Search Tree | Ancestor bounds cover extreme integer keys and the separate duplicate policy. | Retain. Manually trace root 5, right 8, and 8's left 4. |
| 180 · Binary Tree Diameter | The postorder summary retains the best path within each subtree, including paths away from the root. | Retain. Manually compare edge and node counts on a chain. |
| 181 · Tree Rank Interview Path | The route removes BST ordering while retaining a distinct-key rank contract. | Retain. Manually compare the two tree assumptions. |
| 182 · Kth Smallest in a Binary Search Tree | A node is counted when visited in inorder, not when pushed. | Retain. Manually trace rank 1 for root 2 with left child 1. |
| 183 · Kth Smallest in a Binary Tree | The bounded max-heap retains the smallest candidates; duplicate follow-ups distinguish occurrences and distinct values. | Retain. Manually trace rank 2 of [9, 1, 6, 2]. |
| 184 · Lowest Common Ancestor Interview Path | Both variants preserve target identity and absent-target semantics. | Retain. Manually compare a detached equal-key node with the original. |
| 185 · Lowest Common Ancestor in a Binary Tree | The postorder mask handles absent targets and sets both bits for the same target. | Retain. Manually trace equal targets and a detached same-valued node. |
| 186 · Lowest Common Ancestor in a Binary Search Tree | Key-directed membership confirms object identity before locating the split. | Retain. Manually trace a target that is itself the ancestor. |
| 187 · Construct a Binary Tree from Traversals | Each preorder root must fall in its active inorder range; inputs remain unchanged. | Retain. Manually trace the inconsistent equal-key-set example. |
| 188 · Serialize and Deserialize a Binary Tree | Null markers preserve shape; canonical token validation rejects incomplete and extra input. | Retain. Manually compare 1,#,1,#,# with 1,1,#,#,# and reject 01. |

### Tries and dictionary queries

| Inventory rows | Current review | Result |
|---|---|---|
| 189 · Tries and Dictionary Queries Interview Path | Exact membership, existential prefix lookup and distinct-word counts have separate contracts. | Retain. Manually compare car with a dictionary containing only cart. |
| 190 · Store and Look Up Words | A terminal marker distinguishes a complete word from an existing prefix, including the root for an empty word. | Retain. Manually insert car then ca. |
| 191 · Check Whether Any Stored Word Starts With a Prefix | The empty prefix requires a witness, and deletion preserves shared live branches. | Retain. Manually insert car and cart, then delete car. |

### Heaps, selection and streams

| Inventory rows | Current review | Result |
|---|---|---|
| 192 · Heaps Selection and Streams Interview Path | The route distinguishes frequency ties, occurrences versus distinct ranks, and merge representations. | Retain. Manually compare stream rank with median. |
| 193 · Top K Frequent Values | The weakest-first heap reverses its drain order and uses a deterministic numeric tie rule. | Retain. Manually trace a frequency tie at the cutoff. |
| 194 · Merge K Sorted Sequences | Every row is validated before allocation and each active row contributes one cursor. | Retain. Manually trace [1, 9] with [2, 3]. |
| 195 · Maintain the Kth-Largest Value in a Stream | Separate variants count occurrences or distinct values, and return absence until rank exists. | Retain. Manually compare duplicate arrivals for k = 2. |
| 196 · Maintain the Median of a Stream | Heap sizes and ordering are maintained separately, and the mean widens before adding. | Retain. Manually compare ordinary and lower median at integer extremes. |
| 197 · Merge K Sorted Linked Lists | Each polled original successor remains in the frontier; source-order ties require a stronger contract. | Retain. Manually trace equal values with fresh lists for each method. |

### Graph and grid traversal

| Inventory rows | Current review | Result |
|---|---|---|
| 198 · Graph and Grid Traversal Interview Path | The route separates reachability, distance, weighted cost, component state, mutation and multi-source traversal. | Retain. Manually compare a grid cell with and without its remaining obstacle allowance. |
| 199 · Graph Connections Interview Path | The same directed endpoints lead to different existence, edge-count and weighted-cost objectives. | Retain. Manually compare a direct route with a longer DFS witness. |
| 200 · Can One Vertex Reach Another | Only outgoing edges are followed; vertices are marked at discovery and the zero-edge route is valid. | Retain. Manually compare the two directions of a single directed edge. |
| 201 · Fewest Edges to a Vertex | BFS records distances at discovery and returns before enqueueing the target. | Retain. Manually trace a duplicate edge and the shortest two-edge route. |
| 202 · Minimum-Cost Route | Dijkstra orders cumulative distance, skips stale entries and assumes nonnegative weights. | Retain. Manually compare routes costing 5 and 4. |
| 203 · Connected Components Interview Path | Explicit undirected edges and implicit four-neighbor grids share the component-count objective. | Retain. Manually compare isolated vertices with diagonal land cells. |
| 204 · Count Connected Components | The outer sweep includes isolated IDs and repeated edges do not create additional components. | Retain. Manually trace an isolated vertex and a repeated edge. |
| 205 · Count Land Regions | Validation covers shape and binary values; coordinate bounds prevent row wraparound. | Retain. Manually compare diagonal and row-boundary cells. |
| 206 · Detect an Undirected Graph Cycle | Each edge row is a logical edge, so loops and parallel edges correctly form cycles. | Retain. Manually trace two parallel rows through the component sets. |
| 207 · Maximum Area of a Land Region | Shared visited state counts each four-neighbor region once without changing the grid. | Retain. Manually compare two regions of different sizes. |
| 208 · Flood Fill a Grid Region | Equal replacement returns immediately; changed cells are marked at discovery. | Retain. Manually trace the same-color and changed-color cases. |
| 209 · Rotting Oranges With Multiple Starting Sources | Every initial source enters time zero, with synchronous layers and a separate copy. | Retain. Manually trace [2, 1, 1, 2] and [2, 0, 1]. |
| 210 · Fewest Moves Across a Grid | Full validation happens before blocked-endpoint handling, and BFS measures moves rather than cells. | Retain. Manually trace a detour and an invalid cell after a blocked start. |
| 211 · Fewest Moves with One Blocked Cell Allowed | Visited state includes whether the pass remains; validation precedes endpoint results. | Retain. Manually trace both states at the same coordinate in the six-move example. |
| 212 · Tree and Grid Traversal Interview Path | The route compares subtree summaries with shortest-path discovery and expanded grid state. | Retain. Manually explain the different traversal states. |
| 213 · Clone Graph | Copies are assigned by identity before edges are wired, preserving order and repeated links. | Retain. Manually trace a self-loop and two references to the same neighbor. |

### Graph ordering

| Inventory rows | Current review | Result |
|---|---|---|
| 214 · Graph Ordering Interview Path | Cycle detection, a concrete schedule and uniqueness classification have distinct outputs. | Retain. Manually compare a present empty schedule with impossibility. |
| 215 · Detect a Directed Graph Cycle | Iterator frames keep gray vertices on the active path; repeated arcs alone do not create a cycle. | Retain. Manually trace the diamond DAG and a self-loop. |
| 216 · Schedule Tasks with Prerequisites | Pair direction, duplicate indegrees and empty optional semantics are explicit. | Retain. Manually trace duplicate prerequisites and a disconnected cycle. |
| 217 · Check Whether a Task Order Exists and Is Unique | An early ready choice is recorded only after full feasibility is known. | Retain. Manually compare isolated tasks plus a cycle with a valid choice. |

### Interval operations and scheduling

| Inventory rows | Current review | Result |
|---|---|---|
| 218 · Interval Operations and Scheduling Interview Path | Closed union, half-open compatibility, weighted selection and resource demand have distinct endpoint rules. | Retain. Manually compare touching closed intervals with touching half-open jobs. |
| 219 · Merge Closed Intervals | The sweep merges shared endpoints and returns fresh rows without treating an integer gap as covered. | Retain. Manually compare [1, 2] with [2, 4] and [3, 4]. |
| 220 · Insert a Closed Interval | The scan merges all overlaps as the pending range grows and clones untouched rows. | Retain. Manually insert [2, 6] into the worked example. |
| 221 · Intersect Two Lists of Closed Intervals | The earlier-ending interval advances, including a point intersection at equal endpoints. | Retain. Manually trace the [5, 5] intersection. |
| 222 · Interval Optimization Interview Path | The objective changes from maximum count to maximum signed weight while compatibility remains half-open. | Retain. Manually compare a heavy interval with two compatible lighter intervals. |
| 223 · Select the Most Compatible Intervals | Earliest finish uses an exchange argument and allows equal end/start boundaries. | Retain. Manually trace the earliest-start counterexample. |
| 224 · Select the Most Valuable Compatible Intervals | The DP searches a compatible prefix, reconstructs choices and permits the empty selection. | Retain. Manually trace negative weights and the nonempty follow-up. |
| 225 · Minimum Resources for Scheduled Jobs | Every row is validated and end times at a start time release resources first. | Retain. Manually trace [0, 2) followed by [2, 4). |
| 226 · Delimiter and Interval Interview Path | The guide distinguishes stack nesting, closed union and simultaneous resource demand. | Retain. Manually explain the different pending state for each task. |
| 227 · Minimum Interval Removals to Eliminate Overlap | Maximum compatible count is complemented, and duplicate rows remain distinct entries. | Retain. Manually compare duplicate intervals and touching intervals. |

### Subsets and backtracking

| Inventory rows | Current review | Result |
|---|---|---|
| 228 · Subset Choices Interview Path | The route distinguishes positional choices, value deduplication, ordering and path-local marks. | Retain. Manually compare reuse and single-use contracts. |
| 229 · Enumerate Subsets of Distinct Values | Each completed path is copied and the empty input yields one empty subset. | Retain. Manually trace [1] and check independent results. |
| 230 · Enumerate Unique Subsets with Repeated Values | Grouping retains each available multiplicity while suppressing duplicate subsets. | Retain. Manually list the subsets of [2, 2]. |
| 231 · Fixed-Size Choices Interview Path | Combinations preserve input-index order while arrangements distinguish output order. | Retain. Manually compare the three choices and six arrangements for k = 2. |
| 232 · Choose K Distinct Values | Increasing original indices preserve the requested order, including one empty choice for k = 0. | Retain. Manually trace [4, 1] with k = 2 and k = 0. |
| 233 · Arrange K Distinct Values | The working clone is restored after each branch and each output is a snapshot. | Retain. Manually list both arrangements of [7, 2]. |
| 234 · Place Nonattacking Queens | Both diagonal families are checked and the zero-board case precedes diagonal allocation. | Retain. Manually compare n = 0, n = 2 and the n = 4 placement. |
| 235 · Combination Sum With Reuse or Single Use | Equal sibling choices are skipped without suppressing allowed deeper multiplicity. | Retain. Manually compare reuse and single use for target 6. |
| 236 · Enumerate Unique Permutations With Repeated Values | Lexicographic value permutations produce each distinct ordering once. | Retain. Manually list the three permutations of [1, 1, 2]. |
| 237 · Find a Word in a Grid | Used cells belong to a single path and are unmarked when its frame is popped. | Retain. Manually trace ABD and the forbidden reuse in ABA. |
| 238 · Generate Parentheses | Each prefix keeps closes no greater than opens, and completed strings are independent. | Retain. Manually check the empty case and the two n = 2 results. |

### Palindrome variations

| Inventory rows | Current review | Result |
|---|---|---|
| 239 · Palindrome Variations Interview Path | Filtering, deletion, substring counts and partitions use explicitly different text units and outputs. | Retain. Manually compare a supplementary code point with its two UTF-16 units. |
| 240 · Text Pair and Container Interview Path | The guide relates three independent contracts without implying a shared solution. | Retain. Manually compare text filtering, pair indices and area. |
| 241 · Valid Palindrome | The inward scan advances code-point boundaries and uses Java's simple lowercase mapping. | Retain. Manually inspect punctuation and the Deseret example. |
| 242 · Check a Palindrome After at Most One Deletion | The first mismatch considers both endpoint deletions; exactly-one and code-point variants have distinct empty cases. | Retain. Manually trace deeee and an empty string. |
| 243 · Longest and Count of Palindromic Substrings | Both odd and even centers are considered, with earliest-start ties and boundary-pair counts. | Retain. Manually compare babad, cbbd and the six ranges of aaa. |
| 244 · Partition a String Into Palindromes | The search visits every valid prefix and snapshots each complete partition, including the empty case. | Retain. Manually list both partitions of aab. |

### Contiguous optimization

| Inventory rows | Current review | Result |
|---|---|---|
| 245 · Contiguous Optimization Interview Path | Nonempty linear sums, exact products and circular ranges have separate state and tie requirements. | Retain. Manually compare all-negative sums with an allowed-empty variant. |
| 246 · Maximum Subarray Sum and Its Boundaries | A zero preceding sum is extended to retain the earliest start; negative-only input stays nonempty. | Retain. Manually trace [0, 1, 0] and [-8, -3, -5]. |
| 247 · Maximum Product Subarray | Both ending extremes use exact arithmetic, and zero has special handling for boundary ties. | Retain. Manually trace [-2, 3, -4] and [-1, 0, 0]. |
| 248 · Maximum Circular Subarray Sum | The empty complement cannot beat the required nonempty answer, and boundary ties use start then length. | Retain. Manually trace [5, -3, 5], all-negative input and [0, 0]. |

### One-dimensional dynamic programming

| Inventory rows | Current review | Result |
|---|---|---|
| 249 · One-Dimensional DP Foundations Interview Path | Counting, cost, nonadjacent selection, decoding and segmentation use separate bases and objectives. | Retain. Manually compare empty-plan and empty-input rules. |
| 250 · Climbing Stairs | Zero stairs has one plan and the rolling recurrence keeps exact counts. | Retain. Manually derive counts 1, 1, 2, 3, 5. |
| 251 · Minimum Cost Climbing Stairs | The signed-fee follow-up changes the second starting state; the top itself is free. | Retain. Manually trace [-5, -7] under that follow-up. |
| 252 · Largest Nonadjacent Sum | The costs paragraph incorrectly attributed constant space to the table baseline, although it allocates an array. | Fixed: distinguish the O(n)-space table from the O(1)-space rolling reference. Manually compare both descriptions with their Java state. |
| 253 · Count Valid Decodings of a Digit String | Valid one- and two-digit tokens contribute separately; the public empty case differs from the internal base. | Retain. Manually trace 06, 10 and 100. |
| 254 · Word Break | Prefix boundaries require complete coverage, and the counting follow-up deduplicates dictionary entries. | Retain. Manually trace cars and count aa with duplicate a entries. |

### Coin choices and knapsack

| Inventory rows | Current review | Result |
|---|---|---|
| 255 · Coin Choices and Knapsack Interview Path | One-use and reusable choices, exact fill, ordered counts and witnesses use different state and update orders. | Retain. Manually compare ascending and descending capacity scans. |
| 256 · Maximum Cargo Value Under a Weight Limit | Descending updates include each zero-weight item once; exact fill tracks reachability separately. | Retain. Manually trace one zero-weight item and an unreachable exact capacity. |
| 257 · Maximum Cargo Value with Reusable Items Under a Weight Limit | Positive weights bound reuse, and ascending capacities permit the current type to contribute again. | Retain. Manually trace weight 2 at capacity 4 and a negative exact-fill value. |
| 258 · Minimum Coins for an Exact Amount | Unreachable states are guarded before incrementing and zero target has an empty selection. | Retain. Manually trace [1, 3, 4] at target 6 and [2] at target 3. |
| 259 · Count Coin Combinations for an Exact Amount | Denomination-first and amount-first iterations count unordered and ordered results respectively. | Retain. Manually compare the two counts for [1, 2] at target 3. |
| 260 · Partition Equal Subset Sum | Descending updates use each position once; the witness partitions original indices. | Retain. Manually trace [1, 2, 5] and the empty case. |

### Grid dynamic programming

| Inventory rows | Current review | Result |
|---|---|---|
| 261 · Grid Dynamic Programming Interview Path | Right/down counting, obstacles, witnesses, diagonal moves and signed costs have separate contracts. | Retain. Manually compare a blocked endpoint with an open 1×1 grid. |
| 262 · Count Grid Paths With or Without Obstacles | Blocked cells reset the rolling state; the diagonal variant avoids carrying the origin seed across the first row. | Retain. Manually trace a 3×3 blocked center and a 2×2 diagonal-only route. |
| 263 · Minimum Sum Along a Right-Down Grid Path | The recurrence includes both endpoints; the obstacle variant separates reachability from signed cost. | Retain. Manually trace a negative one-cell grid and a blocked path. |

### Sequences and text dynamic programming

| Inventory rows | Current review | Result |
|---|---|---|
| 264 · Sequences and Text DP Interview Path | Contiguous ranges, subsequences, edit alignment and witnesses retain their separate contracts. | Retain. Manually compare strict and nondecreasing sequences. |
| 265 · Dynamic Programming State Design | The guide distinguishes one-prefix nonempty state from two-prefix text states. | Retain. Manually explain the base case for each. |
| 266 · Longest Common Subsequence Length | Prefix-pair states permit gaps, and witness construction preserves raw UTF-16 unit order. | Retain. Manually compare ABC with BAC and the supplementary-unit example. |
| 267 · Minimum Text Edits | Insert, delete and replace operate on UTF-16 units; alignment positions refer to original prefixes. | Retain. Manually compare ab → ba and one supplementary character → empty. |
| 268 · Longest Increasing Contiguous Range | Immediate adjacency controls each restart; equality differs between strict and nondecreasing variants. | Retain. Manually trace [2, 2, 1, 1]. |
| 269 · Longest Increasing Subsequence Length | Tail summaries need not themselves be a witness, and lower versus upper bound changes equality. | Retain. Manually trace [3, 4, 1] and [2, 2]. |
| 270 · Longest Palindromic Subsequence Length | Interval states allow skipped units, and the rolling row retains the old diagonal. | Retain. Manually compare bbbab with the contiguous-substring contract. |

### Stock transaction states

| Inventory rows | Current review | Result |
|---|---|---|
| 271 · Stock Transaction States Interview Path | The route distinguishes trade caps, fees, cooldowns and optional or mandatory outcomes. | Retain. Manually compare one trade with unlimited trades. |
| 272 · Best Stock Profit With One Transaction | The sale uses an earlier minimum and the witness preserves the tie order. | Retain. Manually trace [9, 2] under optional and mandatory contracts. |
| 273 · Best Stock Profit With Unlimited Transactions | Positive daily changes can be grouped into legal rising-run trades with no shared action day. | Retain. Manually trace [1, 2, 2, 3]. |
| 274 · Best Stock Profit With at Most Two or K Transactions | Descending cap updates retain the previous-day state and the witness pairs buys and sales. | Retain. Manually compare k = 1 and k = 2 on [1, 3, 1, 3]. |
| 275 · Best Stock Profit With a Fee or Cooldown | A sale fee and the just-sold cooldown state change different transitions. | Retain. Manually trace the fee and cooldown examples. |

### Small data structure design

| Inventory rows | Current review | Result |
|---|---|---|
| 276 · Small Data Structure Design Interview Path | The guide distinguishes prefix summaries, FIFO transfer and recency-indexed lookup. | Retain. Manually compare empty behavior and amortized costs. |
| 277 · Design a Min Stack | Each prefix stores its minimum, and the alternative retains duplicate minima. | Retain. Manually push 3, 1, 1 and pop twice. |
| 278 · Implement a Queue Using Two Stacks | New items wait until the output stack empties before reversal. | Retain. Manually interleave add, front and remove. |
| 279 · Design an LRU Cache | Lookup, recency links and capacity remain synchronized; peek deliberately does not promote. | Retain. Manually compare peek and get before inserting a third key. |

### Bit manipulation

| Inventory rows | Current review | Result |
|---|---|---|
| 280 · Bit Manipulation Patterns Interview Path | Exact pair promises, odd frequencies and fixed-width bit counts are kept distinct. | Retain. Manually compare negative bit patterns with magnitudes. |
| 281 · Find the Value Without a Pair | XOR relies on its occurrence promise; the counting method validates it and the triple variant includes the sign bit. | Retain. Manually trace a negative singleton and invalid paired-only input. |
| 282 · Count Set Bits | Unsigned shift and fixed-width counting terminate for negative values; magnitude is a separate contract. | Retain. Manually compare -1 with Integer.MIN_VALUE. |
| 283 · Find the Two Values Without Pairs | A differing bit separates the distinct singleton values, including when it is the sign bit. | Retain. Manually trace Integer.MIN_VALUE and zero. |

### Greedy reachability

| Inventory rows | Current review | Result |
|---|---|---|
| 284 · Greedy Reachability Interview Path | Maximum-length, exact-length and blocked-landing variants require different reachable-state rules. | Retain. Manually compare an exact jump with the reachable prefix of maximum jumps. |
| 285 · Jump Game | The farthest boundary is widened and extends only from reachable allowed positions. | Retain. Manually compare [2, 3, 0, 0, 0] and [3, 2, 1, 0, 4]. |
| 286 · Jump Game II | The next boundary is finalized once per BFS layer; failure is reported when it stalls. | Retain. Manually trace [2, 2, 3, 0, 0, 0] and a blocked landing. |

### Matrix traversal and mutation

| Inventory rows | Current review | Result |
|---|---|---|
| 287 · Matrix Traversal and Mutation Interview Path | The guide distinguishes read-only traversal from mutation and calls out Java row aliasing. | Retain. Manually compare distinct rows with shared row objects. |
| 288 · Spiral Matrix | Boundary guards prevent revisiting a remaining single row or column. | Retain. Manually trace 2×3, one-row and one-column inputs. |
| 289 · Rotate Image | Shape validation precedes writes; distinct row identity is a precondition or explicitly checked follow-up. | Retain. Manually rotate a 2×2 matrix and check row identity. |
| 290 · Set Matrix Zeroes | Original border flags are saved before markers are written, preventing cascading from new zeros. | Retain. Manually trace a first-row zero and verify an unaffected cell survives. |

### Disjoint sets and spanning trees

| Inventory rows | Current review | Result |
|---|---|---|
| 291 · Disjoint Sets and Spanning Trees Interview Path | The guide separates a component partition, a route, and a minimum spanning forest. | Retain. Manually compare disconnected-tree and forest outputs. |
| 292 · Incremental Connectivity | The changed-contract discussion provided answers without a consistent question-first transfer cue. | Fixed the post-solution callout to ask about paths and deletions before its check. Manually open it after attempting the exercise. |
| 293 · Minimum Spanning Tree and Forest | The follow-up panel similarly presented changed conditions without a question-first cue. | Fixed the post-solution callout to prompt recall about dense graphs, updates, uniqueness and routes before its check. Manually inspect the folded panel. |

### Shortest paths and negative cycles

| Inventory rows | Current review | Result |
|---|---|---|
| 294 · Shortest Paths and Negative Cycles Interview Path | The guide separates edge-weight assumptions, finite edge limits and target-relevant negative cycles. | Retain. Manually compare an unreachable target with a target affected by a cycle. |
| 295 · Minimum Cost With Zero-One Edges | The deque handles improved distances and already had a changed-weight recall question. | Fixed its callout label to identify the changed-condition transfer consistently. Manually compare first discovery with the zero-cost detour. |
| 296 · Signed Shortest Routes and Negative Cycles | Rolling rounds, cycle propagation and bounded-edge variants have distinct result semantics. | Fixed the existing changed-condition question label for consistent transfer practice. Manually trace a cycle before and after it gains a path to the target. |

### Mutable range queries

| Inventory rows | Current review | Result |
|---|---|---|
| 297 · Mutable Range Queries Interview Path | The guide distinguishes updates, aggregates, half-open ranges and snapshot ownership. | Retain. Manually compare point replacement with range addition. |
| 298 · Point Updates and Range Sums | Assignment uses a widened delta, but the recall panel lacked a changed-aggregate prompt. | Fixed the transfer cue and added the minimum-query distinction. Manually trace repeated assignment and read the folded check. |
| 299 · Point Updates and Range Minimum | A real maximum integer is not an absence sentinel; the prior recall omitted an empty-query variation. | Fixed the transfer cue and added an explicit empty-result policy. Manually check the nonempty maximum-integer case. |
| 300 · Range Additions and Range Sums | Deferred additions and the bounded numeric contract are explicit; recall did not ask about the offline timing change. | Fixed the transfer cue and added the difference-array alternative. Manually trace overlapping and empty updates. |

### String searching and pattern matching

| Inventory rows | Current review | Result |
|---|---|---|
| 301 · String Searching and Pattern Matching Interview Path | The guide separates code-unit, code-point, overlap and streamed contracts. | Retain. Manually compare offset meanings for a supplementary character. |
| 302 · Exact Pattern Search in UTF-16 | KMP preserves overlapping borders, while a separate option excludes overlaps. | Fixed the transfer cue to ask how non-overlapping output changes the example. Manually compare aba in ababa. |
| 303 · Search on Unicode Code Points | The boundary map distinguishes code-point indices from UTF-16 offsets. | Fixed the existing changed-input question label for consistency. Manually locate B in A😀B. |
| 304 · Streamed Pattern Search | Prefix state survives chunks, and rejected feeds are checked before mutation. | Fixed the transfer cue to ask about reset before the final chunk. Manually compare offsets with and without reset. |

### Graph structure and critical connections

| Inventory rows | Current review | Result |
|---|---|---|
| 305 · Graph Structure and Critical Connections Interview Path | Directed mutual reachability, edge removal and vertex removal are separate questions. | Retain. Manually compare a bridge with an articulation point. |
| 306 · Strongly Connected Components | Labels are arbitrary, and the condensation follow-ups specify whether parallel arcs remain. | Fixed the existing changed-edge question label for consistent transfer practice. Manually add a return edge between two cycles. |
| 307 · Bridges in an Undirected Multigraph | Incoming edge identity preserves parallel return paths. | Fixed the existing changed-edge question label. Manually remove one of two parallel edges. |
| 308 · Articulation Points in an Undirected Multigraph | The root has a separate child-count rule and disconnected components count in the definition. | Fixed the existing changed-graph question label. Manually add a leaf to a triangle with an isolated vertex. |

### Sorting and order-based problems

| Inventory rows | Current review | Result |
|---|---|---|
| 309 · Sorting and Order-Based Problems Interview Path | Stability, inversion counting, bounded displacement and bounded key ranges are distinct promises. | Retain. Manually compare sorting records with counting index pairs. |
| 310 · Stable Sorting of Records | Equal keys retain occurrence order in both directions and the input array is copied. | Fixed the existing descending-order transfer label. Manually compare A and C among equal keys. |
| 311 · Count Array Inversions | The merge comparison changes when equal values count. | Fixed the transfer cue and added the non-strict answer. Manually compare four strict pairs with six non-strict pairs. |
| 312 · Sort a K-Displaced Array | The heap window is k+1 under a stated displacement precondition. | Fixed the existing changed-k transfer label. Manually compare k = 2 with k = 0. |
| 313 · Stable Counting Sort of Records | Bucket placement preserves equal-key order and widened bounds handle extreme keys. | Fixed the existing changed-placement transfer label. Manually trace exclusive bucket ends. |

### Advanced tree and range queries

| Inventory rows | Current review | Result |
|---|---|---|
| 314 · Advanced Tree and Range Queries Interview Path | Fixed-root ancestor, subtree and arbitrary-path queries have different preprocessing and output contracts. | Retain. Manually compare a subtree with a path crossing the root. |
| 315 · Repeated Ancestor and LCA Queries | Binary lifting checks depth before using the internal root sentinel. | Fixed the transfer cue to ask about a changing root. Manually trace an ancestor above root. |
| 316 · Mutable Rooted Subtree Sums | DFS entry intervals and widened assignment deltas preserve snapshot sums. | Fixed the transfer cue to distinguish arbitrary path queries. Manually update a leaf and compare affected ancestors. |
| 317 · Mutable Tree Path Sums | Heavy chains include both endpoints and the meeting vertex once; order-sensitive aggregates need more state. | Fixed the transfer cue and clarified that the example changes the root's value. Manually compare same-vertex and cross-root paths. |

### Transfer sets

| Inventory rows | Current review | Result |
|---|---|---|
| 318 · Core Operations Transfer | Existing checks covered data-structure contracts, but the inventory's two foundational transfer gaps lacked direct prompts. | Added short checks for shared mutation versus local reassignment and a defensive copy's peak space. Manually answer before opening each check. |
| 319 · Text and Search Transfer | Prefix witnesses, common subsequences and independently rounded jobs retain separate contracts. | Retain. Manually compare an empty dictionary prefix with an empty stored word. |
| 320 · Graph Ordering and Connectivity Transfer | Directed prerequisite order, additions-only connectivity and offline spanning trees are marked as short checks. | Retain. Manually distinguish an empty order from no valid order. |

### Course and practice navigation

| Inventory rows | Current review | Result |
|---|---|---|
| 321 · Google SWE Interview Readiness | The guide separates learner evidence from official or role-specific claims and records assistance. | Retain. Manually inspect the cold-attempt and debrief guidance. |
| 322 · Practice Quick Capture | Exposure at the start, session format and help received are separate fields. | Retain. Manually copy the template and label a hinted attempt. |
| 323 · Course Intent | The three ordered tracks, Java workflow and separate personal evidence match the course intent. | Retain. Manually follow the track links. |
| 324 · How to Use This Library | Guided practice and cold attempts have separate exposure rules and actionable next steps. | Retain. Manually navigate from an unseen title to its post-attempt map. |
| 325 · Overall Roadmap | The current 36-group problem sequence and theory-first order are stated. | Retain. Manually follow the reading sequence and advanced tree route. |
| 326 · Topic Coverage and Outcomes | Several entries still described existing range, string, sorting and signed-path practice as absent; the subset trace description was stale. Foundation transfer checks were also missing. | Fixed the stale scope and evidence descriptions, corrected a table link separator, and linked the two new short foundation checks. Manually inspect the topic matrix and optional/deferred table. |

All 326 DSA inventory entries have received a source-level review in this pass. Manual verification remains pending. Continue with domain 02 in the order specified by the goal plan; domains 02–16 have not yet received this topic-by-topic pass.
