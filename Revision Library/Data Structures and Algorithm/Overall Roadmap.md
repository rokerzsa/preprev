# Overall Roadmap

[[Start Here|← Start Here]] · [[Course Intent]] · [[Topic Coverage and Outcomes]] · [[00.01 - Topic Practice Map|Topic Practice Map]]

This DSA course is part of a broader software engineering interview revision library. Work through its Java-focused theory topic by topic, then connect it to interview problems. Each part stays small; expand only when an idea needs more explanation.

Use [[Topic Coverage and Outcomes]] to find worked examples and implementations, then open the [[00.01 - Topic Practice Map|Topic Practice Map]] to pick an exercise. To study by week, open the library's [Amazon SDE II](/preprev/goals/amazon-sde-2) or [Google SDE II](/preprev/goals/google-sde-2) goal.

~~~mermaid
flowchart LR
    F["Foundations"] --> D["Data structure theory"]
    D --> A["Algorithm theory"]
    D --> P["Problem solving"]
    A --> P
    P --> I["Interview readiness"]
~~~

## Track 1 — Data structure theory
Follow the [[00.00 - Data Structures Reading Index|Data Structures Reading Index]] from references and complexity through the core structures. Use its three optional references as needed, then move to Track 2.

## Track 2 — Algorithm theory
The single detailed sequence is the [[00.00 - Algorithms Reading Index|Algorithms Reading Index]]. It covers the core techniques through bit manipulation, marks six optional deep dives for specialized practice, and links forward to Problem Solving. The DP recursion-to-tabulation note consolidates approaches; it is not a prerequisite for the core 1D and 2D ideas.

## Track 3 — Problem solving and interview practice {#track-3--after-data-structure-and-algorithm-theory-problem-solving-and-google-interview-preparation}

The [[00.00 - Problem Solving#Numbered reading sequence|practice sequence]] now has 36 groups. Start with array scans, selection, voting, and lookup. Continue through pointer and traversal problems, dynamic programming, stateful designs, graph optimization, range queries, string searching, graph structure, sorting, and [[36.00 - Advanced Tree and Range Queries Interview Path|advanced tree queries]]. Use the guided paths to compare problem contracts after an independent attempt.

After the data-structure and algorithm theory passes, start with [[00.00 - Problem Solving|Problem Solving]] and connect each topic to interview reasoning. Use the [[00.01 - Topic Practice Map|Topic Practice Map]] to see the guided paths and three independent comparisons, the shorter [[90.02 - Text and Search Transfer|Text and Search Transfer]], [[90.03 - Graph Ordering and Connectivity Transfer|Graph Ordering and Connectivity Transfer]], and [[90.01 - Core Operations Transfer|Core Operations Transfer]] prompts, and theory topics still waiting for dedicated practice. The transfer notes are brief checks of whether you can apply the earlier reasoning. A problem graph should distinguish:

- A **problem** from its **approaches**.
- A baseline from an improvement or alternative for the same problem.
- A related follow-up from an alternative solution.
- A change in constraints or objective from a mere restatement.

Use the guide for the kind of change you want to practise.

- **Change the input guarantee.** [[05.00 - Pair Sum Interview Path|Pair Sum]] compares unsorted, sorted, and changed-objective problems. [[07.00 - Contiguous Range Sum Interview Path|Contiguous Range Sum]] keeps the exact-sum objective while allowing negative values. [[12.07 - Tree Rank Interview Path|Tree Rank]] moves between a BST and an arbitrary binary tree, and [[12.10 - Lowest Common Ancestor Interview Path|Lowest Common Ancestor]] adds BST ordering to the same identity-based question.
- **Change the result or operation.** [[10.04 - Linked List Reversal Interview Path|Linked List Reversal]] moves from a whole list to a range. [[10.07 - Linked List Cycle Interview Path|Linked List Cycle]] moves from a Boolean result to the entry node. [[15.01 - Graph Connections Interview Path|Graph Connections]] compares existence, fewest edges, and minimum cost.
- **Change the representation or counting rule.** [[15.05 - Connected Components Interview Path|Connected Components]] counts groups in an explicit graph or a grid. [[18.00 - Subset Choices Interview Path|Subset Choices]] adds repeated input values, and [[18.03 - Fixed-Size Choices Interview Path|Fixed-Size Choices]] makes output order significant. [[17.04 - Interval Optimization Interview Path|Interval Optimization]] changes the goal from maximum count to maximum weight.
- **Compare independent contracts.** [[19.01 - Text Pair and Container Interview Path|Text Pair and Container]] contrasts a text predicate, a sorted-pair result, and a capacity calculation.

Record your own attempts, timing, hints, and mistakes in [[99.02 - Practice Quick Capture|Practice Quick Capture]].

Practise on LeetCode or another platform. The library supports practice and recall; it does not replace independent attempts. Add timed work, mock interviews, weak-area review, system design, project discussion, and behavioral preparation when those topics enter scope.

## References and timing

The supplied weekly and multi-month plans are planning examples. Keep the library paced by learning and evidence rather than a fixed schedule or problem quota. Interview processes vary by role and time; verify current details from authoritative sources if they become part of the plan.

## Working method

One small topic at a time: overview → useful graph or diagram → important Java detail → recall questions → optional deeper notes. Preserve a clear reading order, review changes, and update the roadmap when evidence or learner direction warrants it.








