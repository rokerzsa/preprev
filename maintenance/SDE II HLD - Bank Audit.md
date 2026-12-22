# High-Level Design documentation audit

[Progress](<SDE II Interview Revision - Progress.md>) · [Coverage review](<SDE II High-Level Design - Coverage Review.md>)

The 50 ranked conversations cover all 22 system cases from the delivery plan. Each includes a spoken answer, a text diagram, a worked scenario, three answered probes and a revision cue. The ticketing opening and regional failure closer use the same business invariant at different failure boundaries.

The source check through HLD matched 1,000 neutral prompts in both rank orders and checked 9,701 local links across 174 notes. The additional checker `node maintenance/check-sde-hld.cjs --complete` inspects diagram blocks and compares 43 numerical results with the examples in the notes.

The numbers are illustrative assumptions and calculations. No live workload, cloud resources or fault injection were used. Diagram checks confirm source structure, with visual and rendered verification deferred to the final documentation audit.
