# Course Intent

[[Start Here|← Start Here]] · [[Overall Roadmap]]

## Purpose

Build a long-term, Obsidian-readable revision library for software engineering interviews, with Google preparation as an initial focus. This course covers data structures and algorithms from the ground up and applies them to interview problems in Java. Future subject courses belong alongside this one in the library.

The Obsidian vault root is `Revision Library/`. Keep future subject libraries beside `Data Structures and Algorithm/`, and keep the vault's `.obsidian/` settings at that root.

## Three ordered tracks

1. **Data structure theory:** learn what each structure is, how it behaves, when it fits, and how to use its Java form. Start with memory and references, then complexity and arrays.
2. **Algorithm theory:** study algorithms topic by topic, connecting each to its prerequisites, data structures, invariants, costs, and Java details.
3. **Problem solving:** connect problems in an interview-like flow. For each problem, trace the baseline approach, useful improvements or alternatives, and follow-up problems that change a constraint or objective.

The order is intentional: establish the structures first, learn the algorithms that use them, then connect both to interview problem solving. This is a long-term library, not a fixed-duration schedule.

## Data structures include Java interview APIs

Present reusable concepts in language-neutral terms before Java-specific behavior or APIs. Then teach the underlying structure and the Java collection or API used to work with it. Coverage should include relevant behavior and contracts, common operations, expected complexity and its assumptions, choosing between alternatives, and easy-to-miss pitfalls.

Examples include arrays and strings; **HashMap** and **HashSet**; **ArrayList** and **LinkedList**; **ArrayDeque** for stack or queue use; **PriorityQueue**; ordered maps and sets; and graph representations. Include Java-specific details when they affect interview correctness, such as key equality and hashing, comparator behavior, mutability, and overflow. Treat this as an explicit scope to assess topic by topic, not a claim about question frequency or a requirement to study every API implementation detail.

## Note and graph style

- Compact notes with short phrases, diagrams, Java examples, and recall questions.
- A **memory graph**: concepts, structures, algorithms, problems, and approaches are vertices; labeled edges explain their relationships.
- Start with a clear topic overview. Add a focused note when the idea has enough detail, pitfalls, trade-offs, connections, or questions to warrant it.
- Link optional deeper explanations instead of making every note exhaustive.
- Keep knowledge notes distinct from learner attempts, mistakes, and assessment evidence.

## Problem-solving flow

A problem can connect to multiple approaches. Compare approaches for the same problem with edges such as **BASELINE_FOR**, **IMPROVES_ON**, and **ALTERNATIVE_TO**. Connect a related interview follow-up with an edge that names what changed, such as **CHANGES_OBJECTIVE_TO** or **VARIANT_WITH**.

Example: Two Sum has a brute-force pair scan and a HashMap complement lookup. Closest Pair Sum is a related follow-up with a changed objective; it gets its own baseline and candidate approaches. A graph should show this progression without implying there is only one valid route or revealing full solutions in the theory notes.

The [[00.00 - Problem Solving#Numbered reading sequence|problem reading sequence]] builds from array scans and rank to traversal, dynamic programming, and data-structure design. Each guided path explains which techniques carry over and which problem requirements change.

## Practice and interview preparation

Practise independently on LeetCode or another platform. Use the library to understand and connect the material, then capture useful discoveries and mistakes for later revision. For coaching, attempt first and use progressive hints; interview simulations can use a stricter interviewer style.

Google interview preparation is the eventual focus. Supplied preparation plans and audits are references to consider, not binding timelines, quotas, or claims about the current hiring process. Verify role-specific process details from current authoritative sources when needed.

## Background

Java is the interview language. I am comfortable reading Java variables, methods, classes, and objects, and want to revise data structures from scratch. Earlier handoff notes record previous discussion of Two Sum and Closest Pair Sum, with independent reassessment still useful.
