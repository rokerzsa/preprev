# Course Intent

[[Start Here|← Start Here]] · [[Overall Roadmap]]

## Purpose

Learn data structures and algorithms from the ground up, with Java examples and interview-style problems. Follow [[Overall Roadmap|the subject roadmap]] for independent study, or use the existing [Amazon SDE II](/preprev/goals/amazon-sde-2) and [Google SDE II](/preprev/goals/google-sde-2) study plans to place the same lessons in a six-month schedule.

## Three ordered tracks

1. **Data structure theory:** learn what each structure is, how it behaves, when it fits, and how to use its Java form. Start with memory and references, then complexity and arrays.
2. **Algorithm theory:** study algorithms topic by topic, connecting each to its prerequisites, data structures, invariants, costs, and Java details.
3. **Problem solving:** connect problems in an interview-like flow. For each problem, trace the baseline approach, useful improvements or alternatives, and follow-up problems that change a constraint or objective.

Learn the structures first, then the algorithms that use them, and apply both in problem solving. The subject reading order also works at your own pace.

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

For interview preparation, choose a route from the [Interview Preparation index](<../Interview Preparation/00.00 - Interview Preparation Index.md>) and adapt it to the rounds you have confirmed. [[99.01 - Google SWE Interview Readiness|Google SWE Interview Readiness]] is an optional company-specific companion to the shared DSA course.

## Background

The examples assume that you can read Java variables, loops, methods and simple classes. Use [Core Java](<../Core Java - Syntax and Basic Coding/00.01 - Core Java - Start Here.md>) for a refresher or follow [[Start Here]] into the data structure foundations.
