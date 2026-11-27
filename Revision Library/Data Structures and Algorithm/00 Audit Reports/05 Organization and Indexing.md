# Audit 05 — Organization and Indexing

[[Start Here|← Revision Library]] · [[04 Problem Solving Depth and Relationships|← Audit 04]]

**Status:** Static inspection and two traced reader journeys, not an Obsidian UI test. Before this report was added, the vault contained 95 course notes and four draft audit reports.

## What is already organized

The vault separates data structures, algorithms and problem solving into numbered folders. Many theory topics use a hub and focused notes: [[02.00 - Hash Tables|Hash Tables]] gives a reading order to [[02.02 - HashMap in Java|HashMap in Java]] and [[02.03 - HashSet in Java|HashSet in Java]], and those focused notes link back. Problem paths such as [[01.00 - Pair Sum Interview Path|Pair Sum Interview Path]] link to their problem pages, which link back to the path.

A static directed wikilink walk found the 95 course notes reachable from [[Start Here]] within three outgoing links at this checkpoint. That is a connectivity check, not proof that a reader can find the right next action easily: some links are inside folded callouts, and the app's rendering and heading anchors were not tested.

## Friction found

1. **Theory-to-practice routes are indirect.** A reader in [[02.02 - HashMap in Java|HashMap in Java]] can go back to its theory hub, but there is no explicit forward link from that hub to [[01.01 - Two Sum|Two Sum]]. The problem links back to theory inside an approach-revealing fold. In the inspected link graph, one explicit route is HashMap in Java → Hash Tables → Start Here → Pair Sum Interview Path → Two Sum (four links). Similarly, local routes from queue or binary-search theory to related practice depend on global indexes or backlinks.
2. **Indexes repeat rather than clearly divide responsibilities.** [[Start Here]], [[Overall Roadmap]], [[00.00 - Problem Solving|Problem Solving]] and [[00.01 - Topic Practice Map|Topic Practice Map]] each contain some overlapping topic or path inventory. The roadmap's path summary and the practice map's list are useful, but repeated copies can drift; the algorithm sequence on the start page is also dense.
3. **The diagram is not the same as the Obsidian note graph.** Mermaid labels show concepts, approaches and relationships inside a note, but they are not automatically separate clickable notes or labeled Obsidian graph edges. Actual wikilinks exist for the problem pages; approaches usually remain inside those pages. This distinction matters if the intended memory graph is expected to support navigation as well as visualization.
4. **Current audit reports lack an entry point.** Reports 01–04 link back to the library or an earlier report, but at this checkpoint neither Start Here nor the roadmap links forward to them. They are available through the file explorer/search, and this can be resolved once the audit index is prepared.
5. **Local structure is consistent in the sample, but topic-first lookup is limited.** The practice map lists full paths and transfer collections; it does not provide a comprehensive topic → theory → worked or short practice → gap view. This matters when starting from a weak concept rather than a named problem.

## Candidate direction — not yet the fix plan

Give entry pages distinct roles: an actionable start page, a canonical roadmap for topic order and coverage, and a practice map for topic-to-problem relationships. Add selective theory-to-practice links and a navigable audit index. Preserve the existing hub/path pattern where it works; do not create separate files for every diagram node without a learning or reuse reason.

## Limits

Static checks cannot verify the Obsidian UI, the learner's preferred browsing path, rendered Mermaid or heading-anchor behavior. Reading order and teaching guidance are examined separately in Audit 06.

