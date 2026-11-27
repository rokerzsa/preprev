# Audit 03 — Topic Inventory Against the Handoff

[[Start Here|← Revision Library]] · [[02 General Concepts and Java Specifics|← Audit 02]]

**Status:** Initial source crosswalk. **Basis:** the supplied master handoff's DSA scope and Week 1 examples, compared with the current vault using targeted searches and representative note inspection. “Worked” means a substantive note or example exists; it does not mean the learner has mastered it. “Missing” means no dedicated treatment was found by this search. The old weekly schedule is reference material, not a current deadline.

| Area | Worked or substantially present | Partial or not found |
|---|---|---|
| Arrays, hashing and pair search | [[01.00 - Arrays\|Arrays]], [[02.00 - Hash Tables\|Hash Tables]], [[03.01 - Two Pointers\|Two Pointers]], [[01.01 - Two Sum\|Two Sum]], [[01.03 - Closest Pair Sum\|Closest Pair Sum]]; original-index preservation in the closest-pair approach | Suffix computations and prefix/suffix transformations; triplets and pair/triplet duplicate skipping. Contains Duplicate is a short prompt in [[90.01 - Core Operations Transfer\|Core Operations Transfer]], not a full path. |
| Windows and search | [[03.03 - Sliding Windows\|Sliding Windows]], [[03.05 - Prefix Sums\|Prefix Sums]], [[02.01 - Binary Search Boundaries\|Binary Search Boundaries]], [[02.02 - Binary Search on the Answer\|Binary Search on the Answer]] | No worked frequency-map sliding window found. |
| Linked lists, stacks and queues | [[03.02 - Linked Lists and Java LinkedList\|Linked Lists and Java LinkedList]], [[05.01 - Reverse a Linked List\|Reverse a Linked List]], [[04.00 - Stacks and Queues\|Stacks and Queues]] | Fast/slow pointers, linked-list cycle detection, monotonic stacks and monotonic queues not found as dedicated lessons. |
| Trees and heaps | [[04.00 - Tree Traversals\|Tree Traversals]], BST validation in [[05.01 - Binary Trees and BSTs\|Binary Trees and BSTs]], [[06.00 - Heaps and Priority Queues\|Heaps and Priority Queues]], [[06.00 - Tree Rank Interview Path\|Tree Rank Interview Path]] | Lowest common ancestor, tree construction and serialization, top-K frequency and k-way merge lack dedicated worked material. Rank with a heap is related, but is not the same as these topics. |
| Recursion and backtracking | [[00.01 - Recursion\|Recursion]], [[06.00 - Backtracking\|Backtracking]], subsets and repeated values in [[10.00 - Subset Choices Interview Path\|Subset Choices Interview Path]] | No dedicated permutations or fixed-size combinations lesson was found. Interval-selection baselines do use compatibility constraints, but no dedicated constrained-backtracking lesson such as N-Queens was found. |
| Graphs and greedy | [[05.00 - Graph Traversals\|Graph Traversals]], [[05.06 - Topological Sorting\|Topological Sorting]], [[08.02 - Disjoint Sets\|Disjoint Sets]], [[08.01 - Dijkstra in Java\|Dijkstra in Java]], [[09.01 - Kruskal in Java\|Kruskal in Java]], [[07.01 - Interval Scheduling\|Interval Scheduling]] | Disconnected traversal and some cycle-related cases appear, but dedicated connected-component enumeration, grid traversal and general cycle-detection treatments were not found. |
| Dynamic programming | [[10.00 - Dynamic Programming\|Dynamic Programming]], [[10.01 - One-Dimensional Dynamic Programming\|One-Dimensional Dynamic Programming]], [[10.03 - Two-Dimensional Dynamic Programming\|Two-Dimensional Dynamic Programming]] | Memoization is contrasted with tabulation, but no complete recursion → memoization → tabulation walkthrough was found. Knapsack-style state and updates are not covered in a dedicated worked note. |

## Week 1 problem examples

The handoff lists eleven candidate problems and recommends selecting a smaller set based on progress. The library has full notes for [[01.01 - Two Sum|Two Sum]] and [[01.03 - Closest Pair Sum|Closest Pair Sum]], and a short Contains Duplicate transfer prompt. Searches did not find dedicated prompts for Valid Anagram, Group Anagrams, Top K Frequent Elements, Valid Palindrome, Two Sum II, Container With Most Water, 3Sum, or Product of Array Except Self. Their presence in the handoff is evidence of intended examples—not an instruction to meet a fixed problem quota or duplicate every platform page.

## What this implies

The main families have initial notes, but the earlier completion checkpoint did not measure or crosswalk the handoff's **subtopics** in this detail. Adjacent topics do not substitute for the missing invariants: list reversal is not cycle detection; a pair-search note is not a triplet or duplicate-skipping walkthrough; and an LCS example is not a knapsack lesson.

The handoff also discusses system design, CS fundamentals, behavioral preparation and applications. The current [[99.01 - Google SWE Interview Readiness|Google SWE Interview Readiness]] note provides a readiness workflow, not a full curriculum for those areas. Their eventual scope should be planned explicitly rather than silently treated as completed.

## Limits and next use

This is a comparison with supplied references, not yet a claim that every important DSA category is included. The broader completeness question is audit item 7; problem-path quality is item 4. Prioritization and implementation belong in the consolidated fix plan after the seven reports.

