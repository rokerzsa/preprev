# Audit 04 — Problem-Solving Depth and Relationships

[[Start Here|← Revision Library]] · [[03 Topic Inventory Against the Handoff|← Audit 03]]

**Status:** Sampled investigation. **Sample:** pair sums, contiguous range sums, graph routes, and the shared problem-solving workflow. This examines the quality of existing paths; missing named topics are recorded in Audit 03.

## What already works

- [[00.00 - Problem Solving|Problem Solving]] gives a useful general sequence: clarify, find a baseline, improve, justify, test, and communicate. [[99.02 - Practice Quick Capture|Practice Quick Capture]] provides a separate place to record attempts and hints.
- [[01.01 - Two Sum|Two Sum]] includes a contract, examples, progressive hints, two complete approaches, their costs and a key invariant. [[01.03 - Closest Pair Sum|Closest Pair Sum]] includes alternative approaches and a pointer-elimination argument.
- The paths do express meaningful changes: [[04.00 - Contiguous Range Sum Interview Path|Contiguous Range Sum Interview Path]] keeps the objective but permits negative values; [[08.00 - Graph Connections Interview Path|Graph Connections Interview Path]] moves from reachability to fewest edges to weighted cost. The path graphs are educational relationships, not claims about actual Google questions.
- [[00.01 - Topic Practice Map|Topic Practice Map]] identifies full paths separately from shorter transfer prompts. A short prompt is useful practice, but is not a full explanation of all approaches.

## Where the learning experience breaks down

1. **Approaches are shown, but often not derived or traced.** Two Sum states the earlier-values invariant but does not show the map after each iteration, contrast a one-element case with `[3, 3]`, or walk from repeated searching to the complement idea. Closest Pair Sum states a discard proof but lacks a small table of sorted values, original indices, pointer moves and the current best result. Range-sum notes similarly lack a step-by-step window or prefix-map trace.
2. **Follow-up edges state the change more clearly than they explain its consequences.** The pair path changes exact equality to closest distance, but does not explicitly explain why one exact-complement lookup alone cannot compare near misses, or ask the reader to choose a new strategy from that change. The graph route path could use a small counterexample showing why the first DFS route need not use the fewest edges.
3. **The Pair Sum path can spoil a cold attempt.** Its visible diagram names techniques before the reader opens the problem, unlike the folded technique previews on the range and graph paths. The problem pages themselves keep their hints and implementations folded.
4. **The graph is partly visual rather than independently navigable.** Labeled Mermaid edges differentiate a problem, an approach, and a changed-objective follow-up. The path pages link to problem notes, but labels inside the diagrams are not themselves Obsidian links, and approaches generally live inside problem notes rather than as separate reusable nodes. Whether separate approach notes are worth maintaining depends on genuine reuse.
5. **Practice instructions need to account for custom contracts.** The hub directs practice to LeetCode or another platform, while Closest Pair Sum has a custom contract. The reader needs a clear way to attempt such a prompt locally and to check whether an external variant has the same constraints.

## Candidate direction — not yet the fix plan

For a representative path, preserve the independent prompt and add optional layers: contract and constraint changes; baseline and its bottleneck; how an improvement is derived; a short state trace; why the invariant is safe; costs and applicable alternatives; boundary tests; and a follow-up that tests transfer. Use labeled links between reusable techniques and problem-specific approaches where useful, without forcing an extra note for every graph vertex or inventing a slower method for every problem.

## Limits

The assessment is based on selected paths, not a review of every solution. It does not establish the learner's mastery. Broader topic coverage and the vault's overall index/readability are separate audit items.
