# Six-month goals — domain and navigation review

Reviewed the published catalogue at `55ce516`, the six goal definitions, sidebar generation, guide rendering and pagination. This is a structural audit. It does not grade the explanations or solutions in all 1,416 public notes. The proposed month ranges are pacing examples, not changes to the live site.

## Main finding

The subjects already own the teaching sequence. Choosing a goal replaces that sequence with a hand-picked list of 18–24 pages. The learner must leave the visible sequence to find the rest. Reuse the existing subjects as the course and let a goal choose their order and emphasis.

| Where | Observed behaviour | Effect on a six-month course |
|---|---|---|
| [Goal definitions](../website/src/goals/) | Each stage names individual lesson IDs. | New public lessons do not enter the goal automatically. Shared subjects have different omissions in different goals. |
| [Guide](../website/src/GoalGuide.js) and [cards](../website/src/GoalMark.js) | The first selected page is the starting action. Counts describe the shortlist. Four schedules stop at 90 days. | Learners see a small course with no clear way to assess the full workload. |
| [Sidebar](../website/src/theme/DocSidebar/index.js) | A goal replaces the existing subject tree with its stages. | A linked index can open, but the rest of its chapter is absent from the sidebar. |
| [Pagination](../website/src/theme/DocItem/Paginator/index.js) | Previous and Next use the same shortlist. A page outside it gets a guide link and no next lesson. | Opening a deeper topic breaks sequential study even when the URL retains the goal. |
| [Subject generator](../website/src/course-sidebar.js) and [catalogue](../website/src/courses.json) | Existing logic groups DSA problems and preserves the five Perceptrons to LLMs phases. | Reuse these categories, chapter links and order. A new directory sort or flat list would lose that work. |

## DSA is the clearest example

The [subject entry](../Revision%20Library/Data%20Structures%20and%20Algorithm/Start%20Here.md) already prescribes the following order. The counts below are public pages, including indexes.

| Existing section | Pages | Amazon main route | Google main route |
|---|---:|---:|---:|
| Course entry, roadmap, usage, intent and coverage notes | 5 | 0 | 0 |
| Data Structures | 48 | 0 | 0 |
| Algorithms | 50 | 0 | 0 |
| Problem Solving | 223 | 10 | 16 |
| **All DSA** | **326** | **10** | **16** |

1. [Data Structures](../Revision%20Library/Data%20Structures%20and%20Algorithm/01%20Data%20Structures/00.00%20-%20Data%20Structures%20Reading%20Index.md) starts with memory, references, mutation and complexity. Continue through arrays, strings, hashing, lists, stacks, queues, trees, heaps, graphs, tries and disjoint sets.
2. [Algorithms](../Revision%20Library/Data%20Structures%20and%20Algorithm/02%20Algorithms/00.00%20-%20Algorithms%20Reading%20Index.md) covers foundations, sorting, search, range patterns, traversals, backtracking, greedy choices, shortest paths, spanning trees, DP, linked lists, monotonic structures and bits. Preserve its optional readings.
3. [Problem Solving](../Revision%20Library/Data%20Structures%20and%20Algorithm/03%20Problem%20Solving/00.00%20-%20Problem%20Solving.md) contains chapters 01–36, transfer prompts, practice tools and a directory of **167 standalone prompts**. Expose all of them, including guided comparisons and the uncued directory. The 223 pages include supporting material.

Both company routes start at Two Sum in chapter 05. Amazon directly includes 10 standalone prompts across 9 chapters. Google includes 15 standalone prompts plus a DP state-design page across 11 chapters. Both link to the practice map as extra material. Neither provides a complete sequence through linked lists, tries, intervals, stock DP, range updates or string matching. The Google route also links to incremental connectivity as an extra.

The [coverage inventory](../Revision%20Library/Data%20Structures%20and%20Algorithm/Topic%20Coverage%20and%20Outcomes.md) flags limited standalone implementation practice in references and complexity, and optional deeper tracing of doubly linked operations. These are narrower authoring decisions. First restore access to what already exists.

## Six goals, one subject catalogue

Counts refer to the main stage links, excluding extra links. The last column proposes complete subject trees in reading order. Shared resources such as Core Java can remain collapsed when a learner already has that background. Subject inclusion is a recommendation, not a claim about company hiring requirements.

| Goal | Main route today | Main gap | Proposed complete domains |
|---|---|---|---|
| Amazon SDE II | 24 pages. 10 DSA, 2 design, 5 leadership, 6 interview preparation, 1 Q&A | No DSA theory, design foundations or full case sequence. Only a few leadership principles appear. | Core Java, DSA, Design Patterns and System Design, Distributed Systems, Amazon Leadership Principles, Interview Preparation |
| Google SDE II | 22 pages. 16 DSA and 6 interview preparation | Graph Theory is an extra index. Design is represented by optional exercises. | Core Java, DSA, Graph Theory, Design Patterns and System Design, Interview Preparation |
| AI Engineer | 21 pages. 2 maths, 4 neural model, 13 AI engineering, 2 interview resources | Skips probability, early neural network chapters and the dedicated serving chapter. | Mathematics for ML, Perceptrons to LLMs, AI Engineering, Cloud Infrastructure and Platform Engineering |
| Backend Engineering | 22 pages. 5 Java, 2 design, 5 microservices, 10 interview and Q&A | No complete Java progression, distributed systems, cloud or service labs. The SQL bank is revision material. | Core Java, DSA, Design Patterns and System Design, Distributed Systems, Microservices Architecture, Cloud Infrastructure and Platform Engineering |
| System Design | 18 pages. 9 design, 2 distributed systems, 7 interview and Q&A | All 9 design selections come from chapter 04. None come from the 27 case-study pages. | Design Patterns and System Design, Distributed Systems, Microservices Architecture, Cloud Infrastructure and Platform Engineering |
| Sales and Marketing | 23 pages. 14 marketing and 9 sales | Only 9 of 13 marketing chapters and 6 of 20 sales chapters appear. Sales foundations, objections, forecasting and management are absent. | Marketing, Sales |

**Shared interview resources.** Keep the 256-page SDE II question bank as a clearly labelled reference for engineering interviews. It mixes frontend, AI, design, backend and management. Link the appropriate existing section from the guide and keep the full bank accessible separately. Avoid importing every unrelated branch into every sidebar. Interview Preparation also covers several companies. Its company routes can explain emphasis without duplicating DSA or creating exclusive problem sets.

**Publication gap.** The 15 public domains contain DSA 326, Core Java 34, Design 100, Distributed Systems 37, Microservices 52, Cloud 74, Graph Theory 30, Mathematics for ML 36, Perceptrons to LLMs 128, AI Engineering 61, Marketing 72, Sales 147, Leadership 25, Q&A 256 and Interview Preparation 38 pages. SQL and PostgreSQL Engineering is a sixteenth domain in the vault. It is excluded by [publication rules](../website/src/remark/public-notes.js). Assess its lessons for publication separately before promising a complete database course. Keep authoring documents private.

## Suggested six-month pacing

Use one short roadmap on each goal page. Each month points into existing subject chapters. All included domains stay accessible from day one. Months indicate focus, with room to revisit earlier material.

| Goal | Month 1 | Month 2 | Month 3 | Month 4 | Month 5 | Month 6 |
|---|---|---|---|---|---|---|
| Amazon | Java as needed, data structures | Algorithms | Problems 01–12, begin leadership stories | Problems 13–24, object design | Problems 25–36, system design and distributed concepts | Mixed coding, design cases, leadership and mocks |
| Google | Java as needed, data structures | Algorithms and graph foundations | Problems 01–12 | Problems 13–24 and Graph Theory | Problems 25–36 and design practice | Mixed problems, changed constraints, project and design rehearsals |
| AI | Maths for ML | Neural networks and sequence models | Attention, transformers and model building | Model operation, experiments and evaluation | Retrieval, agents, serving and infrastructure | Integrations, assistant design and release rehearsal |
| Backend | Java and data structures | Algorithms and DSA practice | Design patterns, object design, persistence concepts | Distributed systems and service contracts | Service integration labs and cloud | Deployment, incidents and end-to-end design review |
| System Design | Foundations, patterns and object design | Requirements, storage and capacity | Distributed systems | Microservices and service failures | Cloud and worked cases | Compare designs and rehearse incidents |
| Sales and Marketing | Marketing 01–04 | Marketing 05–09 | Marketing 10–13 and Sales 01–02 | Sales 03–08 | Sales 09–15 | Sales 16–20 and integrated cases |

**Workload constraint.** For either company route, completing 167 first attempts over 12 practice weeks means about 14 problems per week, before retries or design study. A learner doing seven per week needs about 24 weeks for problems alone. Keep every problem available. Make the six months a recommended sequence, and state when finishing every exercise will require more time. Backend can draw on the same full DSA library without assuming the same interview workload.

## Smallest useful redesign

1. Give each goal an ordered list of existing domain identifiers and a brief six-month guide. Keep all six goals and the separate subject browser.
2. Render the same published domain categories as subject mode. Expand the active chapter, collapse the others, and show the goal guide above them. Preserve the subject's own Start Here, reading indexes and exercise order.
3. Use that same order for sidebar and pagination. At a subject boundary offer the next domain by name. When a cross-link leaves the selected domains, identify it as a reference and offer a clear return to the course.
4. Move the current shortlists, diagnostics and short schedules into optional revision material only where they add value. Keep the homepage simple. Show domain counts and clearly distinguish notes from exercises.
5. Preserve existing URLs, goal context, subject bookmarks, chapter links and public-only boundaries. Leave progress tracking deferred.

## Manual acceptance after implementation

- From either company goal, reach DSA Start Here, memory and references, complexity, all algorithms and all 36 practice chapters without switching modes. Jump to chapter 36 and return to the guide.
- Open an unselected problem such as a linked-list exercise. Confirm the active chapter, previous and next links and refreshed URL stay in the same goal. Compare the same problem under both companies.
- Open every included domain and compare its nested outline with subject mode. Check AI's five model phases, Backend's service labs, System Design's case studies and both complete business domains.
- Check the final page of each domain, optional references, mobile menu and keyboard navigation. Confirm unrelated domains and vault-only notes stay out of the goal sidebar.
