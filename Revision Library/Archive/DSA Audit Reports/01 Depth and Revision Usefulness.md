# Audit 01 — Depth and Revision Usefulness

[[Start Here|← Revision Library]]

**Status:** Initial investigation; discussion in progress. **Sample:** Hash Tables and HashMap as the primary example, with Arrays, BSTs, sorting, sliding windows, DP, Two Sum, and Closest Pair Sum as comparisons. This is not yet a finding about every note.

## What the concern means

Notes can be short while still helping a reader understand and revise. The question is whether a learner can explain an idea, trace it, decide when to use it, recognize an invalid assumption, and identify what to revisit—not whether the note has many pages.

## Findings

1. **Hashing has a useful start, but the mechanism is hard to reconstruct.** [[02.00 - Hash Tables|Hash Tables]] states that a hash narrows the candidates and equality decides a match, and shows two unequal strings with the same hash. It does not walk through insertion and lookup with a collision, or show what changes during resizing. [[02.02 - HashMap in Java|HashMap in Java]] gives useful API examples, null behavior and pitfalls, but does not fill that conceptual trace.
2. **Some explanations jump from a rule to code or a final answer.** [[10.01 - One-Dimensional Dynamic Programming|One-Dimensional Dynamic Programming]] defines the prefix state and recurrence, then states the answer for `[4, 1, 1, 4]`; it explains the skip/take choices, but the reader still has to reconstruct the sequence of table values. [[01.01 - Comparison Sorting Patterns|Comparison Sorting Patterns]] gives useful cost and stability summaries without an equivalent worked trace for each algorithm.
3. **Problem notes can show an approach without showing its evolving state.** [[01.01 - Two Sum|Two Sum]] includes baseline and optimized code, costs, hints and the previous-values invariant. It lacks a small iteration-by-iteration map trace that demonstrates why lookup precedes insertion and how duplicate values work. Its attempt-first, folded-answer structure is valuable and should be preserved.
4. **The depth is uneven, not absent everywhere.** [[05.01 - Binary Trees and BSTs|Binary Trees and BSTs]] gives a whole-subtree invariant and a counterexample. [[03.03 - Sliding Windows|Sliding Windows]] states the conditions for its technique and shows a negative-value counterexample. These are useful models to build on, not pages to expand simply because they are concise.
5. **Recall often tests definitions more than use.** The three questions in [[02.00 - Hash Tables|Hash Tables]] all revisit the hash/equality relationship. They do not ask the learner to predict a collision lookup, choose a map versus a set, or explain how a changed constraint affects the choice. The sampled notes include recall questions, but the entry point does not yet provide a compact routine for deciding what to revisit. The separate readiness guide does provide a practice debrief.

## Why this matters

A reader can memorize that a hash lookup is expected O(1) or copy a DP recurrence without being able to explain the assumptions, trace an example, or adapt it to a new problem. Those are distinct skills from recognizing a definition.

## Candidate direction — not yet the fix plan

- Keep the compact overview; link a focused deep dive only when a mechanism, invariant, trade-off or common confusion warrants it.
- For an important idea, add a small worked trace, explain **why** the step is safe, show when it applies and fails, and connect it to a relevant problem or variation.
- Add short revision prompts that require prediction or selection, with answers folded; preserve independent attempts.
- State what to remember and what to do next based on the learner's response, without implying mastery from a single answer.

## Questions and limits

The learner clarified that internals should be explained when they help interviews. The sample does not establish coverage or quality for every note; broader topic inventory, problem paths and navigation are separate audit items. No lessons were changed as part of this report.


