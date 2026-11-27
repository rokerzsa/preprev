# Audit 06 — Reading, Revision and Interview Flow

[[Start Here|← Revision Library]] · [[05 Organization and Indexing|← Audit 05]]

**Status:** Simulated reader journey, not a learner study or Obsidian UI test. The main route inspected was foundations → hashing → a related problem.

## Existing guidance

[[Start Here]] gives a topic order, and [[00.01 - Memory and References|Memory and References]] gives a local foundation order. [[00.00 - Problem Solving|Problem Solving]] describes the interview reasoning sequence: clarify, establish a baseline, improve, justify, test, and communicate. [[99.01 - Google SWE Interview Readiness|Google SWE Interview Readiness]] already describes cold attempts, debriefs and mocks without unsolicited hints; [[99.02 - Practice Quick Capture|Practice Quick Capture]] can record evidence and a next action.

These are useful components. The difficulty is joining them into a concrete session.

## Findings

1. **A reading list does not yet tell the learner how to use a note.** The start page says what comes next, but not what to understand from the overview, which question tests that understanding, when an optional deep note is worth opening, or when to move on. The course intent describes those choices mainly as an authoring rule.
2. **There is no worked first session.** A learner can follow the hashing path into [[02.00 - Hash Tables|Hash Tables]] and [[02.02 - HashMap in Java|HashMap in Java]], but receives no example of a complete cycle: read a small concept, predict a state, check the reasoning, attempt a related problem, and decide what to revisit. The collision and frequency facts are there; the connected learning journey has to be assembled by the reader.
3. **The next step after difficulty is underspecified.** The capture template lets the learner record a mistake, but does not show how to choose the next activity. Trouble explaining an invariant, a Java API bug, and a correct solution reached with hints call for different follow-ups. This is a gap in operational guidance, not evidence that the learner has any particular weakness.
4. **Guided learning and cold interviews need distinct routes.** The practice map recommends reviewing relevant theory first, which suits guided revision. The readiness guide supports an unprimed attempt. A reader needs to know when to choose each mode, especially because the [[01.00 - Pair Sum Interview Path|Pair Sum Interview Path]] currently reveals technique names in its visible graph.
5. **The interview sequence exists at a high level, but needs a concrete demonstration.** A worked example could show clarification → a baseline and its bottleneck → a reasoned improvement → correctness and tests → one changed constraint → debrief. This would be a training pattern, not a promise that every interview follows a fixed script or that a specific company asks a particular question.
6. **Custom prompts need an actionable practice route.** Some vault exercises have custom contracts. The reader should be able to solve them locally or compare the exact contract with an external platform variant, rather than assume every prompt has a matching platform page.

## Candidate direction — not yet the fix plan

Provide short routes for a first theory pass, targeted revision and a cold mock. Include one concrete example with a decision point: if a learner cannot explain an invariant or predict a boundary case, revisit a linked explanation; if the reasoning is sound but an API detail fails, revisit that detail; if an attempt needed hints, try an appropriate fresh variation independently. Keep this flexible and evidence-based, without fixed quotas or claims of mastery.

## Limits

This is one simulated route through representative notes. It does not measure how the user reads or solves problems. Topic completeness is assessed separately; file and index roles are covered in Audit 05.
