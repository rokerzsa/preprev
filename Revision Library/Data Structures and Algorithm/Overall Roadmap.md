# Overall Roadmap

[[Start Here|← Start Here]] · [[Course Intent]] · [[Topic Coverage and Outcomes]] · [[00.01 - Topic Practice Map|Topic Practice Map]] · [[Audit Index|Archived audit]]

This DSA course is part of a broader software engineering interview revision library. Work through its Java-focused theory topic by topic, then connect it to interview problems. Each part stays small; expand only when an idea needs more explanation.

This page defines the learner sequence. Use [[Topic Coverage and Outcomes]] to check which outcomes have evidence, [[00.01 - Topic Practice Map|Topic Practice Map]] to open a practice entry, and [[Audit Index|Archived audit]] to read the historical audit reports.

~~~mermaid
flowchart LR
    F["Foundations"] --> D["Data structure theory"]
    D --> A["Algorithm theory"]
    D --> P["Problem solving"]
    A --> P
    P --> I["Interview readiness"]
~~~

## Track 1 — Data structure theory
The single detailed sequence is [[00.00 - Data Structures Reading Index|Data Structures Reading Index]]. It orders foundations and structures, marks the three optional references, and links forward to related algorithms. Finish the core sequence before continuing here.

## Track 2 — Algorithm theory
The single detailed sequence is the [[00.00 - Algorithms Reading Index|Algorithms Reading Index]]. It covers the core techniques through bit manipulation, marks six optional deep dives for specialized practice, and links forward to Problem Solving. The DP recursion-to-tabulation note consolidates approaches; it is not a prerequisite for the core 1D and 2D ideas.

## Track 3 — After data-structure and algorithm theory: problem solving and Google interview preparation

The [[00.00 - Problem Solving#Numbered reading sequence|practice sequence]] now has 30 groups. Start with array scans, selection, voting, and lookup. Continue through pointer and traversal problems, then dynamic programming, stateful designs, and bit operations. Finally, practise [[28.00 - Greedy Reachability Interview Path|greedy reachability]], [[29.00 - Matrix Traversal and Mutation Interview Path|matrix traversal and mutation]], and [[30.00 - Disjoint Sets and Spanning Trees Interview Path|disjoint sets and spanning trees]]. Use the guided paths to compare problem contracts after an independent attempt.

After the data-structure and algorithm theory passes, start with [[00.00 - Problem Solving|Problem Solving]] and connect each topic to interview reasoning. Use the [[00.01 - Topic Practice Map|Topic Practice Map]] to see the guided paths and three independent comparisons, the shorter [[90.02 - Text and Search Transfer|Text and Search Transfer]], [[90.03 - Graph Ordering and Connectivity Transfer|Graph Ordering and Connectivity Transfer]], and [[90.01 - Core Operations Transfer|Core Operations Transfer]] prompts, and theory topics still waiting for dedicated practice. The transfer notes are brief checks of whether you can apply the earlier reasoning. A problem graph should distinguish:

- A **problem** from its **approaches**.
- A baseline from an improvement or alternative for the same problem.
- A related follow-up from an alternative solution.
- A change in constraints or objective from a mere restatement.

The [[05.00 - Pair Sum Interview Path|Pair Sum Interview Path]] shows a baseline and alternative for Two Sum, a sorted-input contract variant, then related prompts with changed objectives. The [[19.01 - Text Pair and Container Interview Path|Text Pair and Container Interview Path]] links three independent text, sorted-pair, and container contracts; they are not a sequence. The [[07.00 - Contiguous Range Sum Interview Path|Contiguous Range Sum Interview Path]] keeps the longest exact-sum objective while relaxing the nonnegative-values constraint. The [[10.04 - Linked List Reversal Interview Path|Linked List Reversal Interview Path]] starts with whole-list reversal and continues with a distinct range-reversal follow-up. The separate [[10.07 - Linked List Cycle Interview Path|Linked List Cycle Interview Path]] changes the requested result from cycle existence to the entry node. The [[12.07 - Tree Rank Interview Path|Tree Rank Interview Path]] compares the same rank objective under BST ordering and a distinct arbitrary-tree follow-up. The [[12.10 - Lowest Common Ancestor Interview Path|Lowest Common Ancestor Interview Path]] keeps the node-identity LCA result while adding a strict BST ordering invariant. The [[15.01 - Graph Connections Interview Path|Graph Connections Interview Path]] connects reachability, fewest edges, and minimum route cost as distinct objectives. The [[15.05 - Connected Components Interview Path|Connected Components Interview Path]] keeps the component-count objective while changing from explicit graph edges to implicit four-neighbor grid cells. The [[18.00 - Subset Choices Interview Path|Subset Choices Interview Path]] moves from distinct input values to repeated values while keeping output subsets unique. The [[18.03 - Fixed-Size Choices Interview Path|Fixed-Size Choices Interview Path]] keeps the distinct input and `k` while changing from input-index-ordered choices to order-sensitive arrangements. The [[17.04 - Interval Optimization Interview Path|Interval Optimization Interview Path]] changes the goal from compatible-interval count to total signed value. These are educational practice paths, not claims about Google's exact questions or interview sequence. Keep reusable problem and approach knowledge in the graph; record attempts, timing, hints, and mistakes separately as practice evidence.

Practise on LeetCode or another platform. The library supports practice and recall; it does not replace independent attempts. Add timed work, mock interviews, weak-area review, system design, project discussion, and behavioral preparation when those topics enter scope.

## References and timing

The supplied weekly and multi-month plans are planning examples. Keep the library paced by learning and evidence rather than a fixed schedule or problem quota. Interview processes vary by role and time; verify current details from authoritative sources if they become part of the plan.

## Working method

One small topic at a time: overview → useful graph or diagram → important Java detail → recall questions → optional deeper notes. Preserve a clear reading order, review changes, and update the roadmap when evidence or learner direction warrants it.








