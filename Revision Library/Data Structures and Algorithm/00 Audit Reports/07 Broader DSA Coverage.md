# Audit 07 — Broader DSA Coverage

[[Start Here|← Revision Library]] · [[06 Reading Revision and Interview Flow|← Audit 06]]

**Status:** Breadth assessment, not a claim of a complete hiring syllabus. This report combines targeted vault searches, the supplied handoff, and selected educational references. A topic being present does not prove it is understood, sufficiently deep, or independently practised.

## Answer to the completeness question

**No: the current library should not be treated as covering every important DSA topic or problem category.** It has an initial pass over many foundations—arrays, strings, hashing, lists, stacks, queues, trees, heaps, graphs, sorting, binary search, recursion, traversal, greedy, backtracking and dynamic programming—but important subtopics and problem families remain incomplete. [[03 Topic Inventory Against the Handoff]] lists gaps in the original handoff; this report adds a broader comparison.

There is also no verified finite list of questions that guarantees preparation for a particular Google role. Google's [technical interview preparation video](https://www.youtube.com/watch?v=we7ba0slWrc) covers broad preparation areas; the [candidate guide](https://services.google.com/fh/files/misc/general_virtual_interviews_candidate_resource.pdf) addresses aspects of virtual interviews. Neither establishes an exhaustive DSA syllabus for every role. Confirm role-specific expectations with the recruiter.

## Categories that need a coverage decision

| Category | Current state in the vault | Candidate next work |
|---|---|---|
| Arrays, strings and hashing | Initial theory and selected pair/range paths exist. | Frequency-map windows, prefix/suffix transformations, triplet/duplicate handling, and more string and hashing variations. |
| Linked structures and monotonic patterns | Reversal, stacks and queues are present. | Fast/slow pointers, cycle detection, monotonic stack and monotonic queue invariants. |
| Trees, heaps and grids | Traversals, BSTs and rank/heap examples are present. | LCA, construction/serialization, k-way merge, grid traversal and connected components. |
| Graph algorithms | BFS/DFS, topological sorting, DSU, Dijkstra and Kruskal are present. | Worked cycle/component variations and, when useful, negative-edge shortest paths such as Bellman–Ford. Dijkstra's assumptions should not be generalized to negative weights. |
| Dynamic programming and recursion | State-based 1D/2D examples and subset enumeration exist. | Recursion → memoization → tabulation walkthrough, knapsack-style state, combinations/permutations and more sequence variations. |
| Algorithm and structure mechanics | Some costs, hashing and balanced ordered collections are described. | Worked collision-resolution, amortized-analysis and divide-and-conquer explanations; balancing or non-comparison sorting if they serve the chosen scope. |
| Bit and numeric techniques | No dedicated bit-manipulation or numeric-foundations note found in targeted searches. | Consider bitwise/XOR, integer division/modulo and selected numeric techniques based on desired interview scope. |
| Advanced structures and algorithms | No dedicated segment/Fenwick tree, network-flow or advanced string-matching coverage found in targeted searches. | Treat as optional or role/problem-driven candidates, not automatic prerequisites. |

## How to use external references

The [MIT 6.006 readings](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/pages/readings/) provide one academic comparison covering sorting, trees, hashing, graph search, shortest paths, memoization, edit distance and knapsack. The [CS2023 curriculum report](https://csed.acm.org/wp-content/uploads/2025/11/CS2023-Report.htm) provides broader educational context. These are useful for spotting omissions; an academic course is **not** a Google hiring checklist, and its advanced topics should not automatically receive the same priority in this library.

## Candidate direction — not yet the fix plan

Create an explicit topic-and-outcome matrix: whether each candidate is explained, traced, implemented, linked to practice, optional, or deferred. Prioritize transferable invariants and the learner's observed gaps; preserve room for role-dependent CS fundamentals, design and behavioral preparation. The matrix should state what is outside the initial target instead of claiming universal completeness.

## Limits

Targeted searches can miss a treatment under different wording, and the educational sources have different audiences and dates. This report does not assert topic frequency in Google interviews, a guaranteed preparation timeline, or the learner's mastery.
