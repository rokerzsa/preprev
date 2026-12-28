# What changed in each domain

[Review overview](README.md) · [Shared intent](shared-intent.md) · [All edited notes](edited-notes.md) · [Manual checklist](manual-checks.md) · [Interview scenarios](scenarios.md)

**The first two editing passes covered all 16 domains.** The table below describes those passes. See the [current review status](README.md#current-review) for subsequent corrections, outstanding source reviews and manual checks. No tests or builds were run on these edits.

The initial inspection covered **1,733 Markdown files**. The first pass changed 110 of them. The two passes together changed **220 distinct Markdown files**. The table links to those files and names the behavior to try. A file edited twice counts once. The counts exclude the review documents, the bank generator, the AI coverage records and the Obsidian workspace state.

The [200 System Design objectives](system-design.md) and [160 AI objectives](ai-engineering.md) keep their original ratings. All 360 had a destination. Of those, 296 supported the main decision, 37 needed refinement and 27 were partial. The first pass supplied [19 worked examples](manual-checks.md#worked-examples) for the partial routes and [follow-ups or links](manual-checks.md#follow-ups) for the 37 refinements. The second pass addressed the outstanding source issues below. The original ratings remain a baseline for comparison.

## Study order

| Order | Domain | Reviewed | Edited | Manual review |
|---|---|---:|---:|---|
| 01 | [Data structures and algorithms](#01-data-structures-and-algorithms) | 326 | [31](edited-notes.md#01-data-structures-and-algorithms) | Separate recall and answer panels |
| 02 | [Core Java](#02-core-java) | 34 | [26](edited-notes.md#02-core-java) | Prediction before explanation |
| 03 | [Design patterns and system design](#03-design-patterns-and-system-design) | 100 | [9](edited-notes.md#03-design-patterns-and-system-design) | Worked examples and phase links |
| 04 | [Distributed systems](#04-distributed-systems) | 38 | [5](edited-notes.md#04-distributed-systems) | Practice before leaving a lesson |
| 05 | [Microservices architecture](#05-microservices-architecture) | 52 | [6](edited-notes.md#05-microservices-architecture) | Paper route before each lab |
| 06 | [Cloud infrastructure and platform engineering](#06-cloud-infrastructure-and-platform-engineering) | 74 | [8](edited-notes.md#06-cloud-infrastructure-and-platform-engineering) | Two independent workloads |
| 07 | [Graph theory](#07-graph-theory) | 30 | [4](edited-notes.md#07-graph-theory) | Syllabus and multigraph links |
| 08 | [Mathematics for ML](#08-mathematics-for-ml) | 36 | [4](edited-notes.md#08-mathematics-for-ml) | Matrix hint and masked softmax |
| 09 | [Perceptrons to LLMs](#09-perceptrons-to-llms) | 128 | [2](edited-notes.md#09-perceptrons-to-llms) | Practice 2 and draft verification |
| 10 | [AI Engineering](#10-ai-engineering) | 61 | [41](edited-notes.md#10-ai-engineering) | Inputs at direct exercise links |
| 11 | [Marketing](#11-marketing) | 78 | [2](edited-notes.md#11-marketing) | Repaint figures and Sales return |
| 12 | [Sales](#12-sales) | 223 | [3](edited-notes.md#12-sales) | Matched record and nested panels |
| 13 | [Amazon Leadership Principles](#13-amazon-leadership-principles) | 25 | [1](edited-notes.md#13-amazon-leadership-principles) | Same facts in a timed retry |
| 14 | [SDE II interview questions and answers](#14-sde-ii-interview-questions-and-answers) | 256 | [24](edited-notes.md#14-sde-ii-interview-questions-and-answers) | Bookmarks and bank return links |
| 15 | [Interview preparation](#15-interview-preparation) | 39 | [6](edited-notes.md#15-interview-preparation) | Timed change and release decision |
| 16 | [SQL and PostgreSQL engineering](#16-sql-and-postgresql-engineering) | 233 | [48](edited-notes.md#16-sql-and-postgresql-engineering) | Local predictions and public alternatives |
| | **Total** | **1,733** | **220** | [Steps and expected results](manual-checks.md#first-pass) |

## 01 Data structures and algorithms

[326 files reviewed](01-dsa.md) · [31 files edited](edited-notes.md#01-data-structures-and-algorithms)

**Found** · The library already had 167 problems that could be attempted without a suggested solution. The weaker spots were earlier. A reader could recognize a definition of reference passing or auxiliary space without predicting the effect of changing a line of code.

**First pass** · Eleven lessons now ask for a prediction, including [mutation versus reassignment](<../../Revision Library/Data Structures and Algorithm/01 Data Structures/00 Foundations/00.01 - Memory and References.md>), [the cost of copying an input](<../../Revision Library/Data Structures and Algorithm/01 Data Structures/00 Foundations/00.05 - Time and Space Complexity.md>), resizing, tail removal, tree shapes, deletion, rotations, tree choice, range updates, heap repair and an unreachable negative cycle. The independent problem prompts stayed separate from the guided paths.

**Follow-up** · Added separate **Recall** and **Check your recall** panels to the 20 flagged problems in chapters 30–36. They come after the solution, before related practice. [Streamed pattern search](<../../Revision Library/Data Structures and Algorithm/03 Problem Solving/33.03 - Streamed Pattern Search.md>) changes the chunk boundaries. [Mutable tree path sums](<../../Revision Library/Data Structures and Algorithm/03 Problem Solving/36.03 - Mutable Tree Path Sums.md>) changes a root value. The 167 independent problems keep their original openings.

**Manual check** · In [00.01](<../../Revision Library/Data Structures and Algorithm/01 Data Structures/00 Foundations/00.01 - Memory and References.md>) and [00.05](<../../Revision Library/Data Structures and Algorithm/01 Data Structures/00 Foundations/00.05 - Time and Space Complexity.md>), predict the caller’s value and the cost of copying. In [33.03](<../../Revision Library/Data Structures and Algorithm/03 Problem Solving/33.03 - Streamed Pattern Search.md>), open **Recall** with **Check your recall** still closed. Repeat in [36.03](<../../Revision Library/Data Structures and Algorithm/03 Problem Solving/36.03 - Mutable Tree Path Sums.md>).

## 02 Core Java

[34 files reviewed](02-java.md) · [26 files edited](edited-notes.md#02-core-java)

**Found** · In 26 notes, 108 prediction prompts showed their answer criteria in the next column. This made it hard to tell whether the reader could predict an outcome unaided.

**First pass** · The 108 prompts are now numbered and their matching criteria sit in closed answer sections. The example code and the reasoning were preserved.

**Follow-up** · Moved the predictions in all 26 notes ahead of the teaching material and supplied the code behavior or starting conditions each question needs. [01.01](<../../Revision Library/Core Java - Syntax and Basic Coding/01 Execution and Language Semantics/01.01 - Core Java - Values, References, and Equality.md>) keeps the worked output folded too. [05.02](<../../Revision Library/Core Java - Syntax and Basic Coding/05 Threads and Shared State/05.02 - Core Java - Executors, Futures, and Cancellation.md>) specifies the active worker, occupied queue and maximum pool size without telling the reader which task runs next.

**Manual check** · Read [01.01](<../../Revision Library/Core Java - Syntax and Basic Coding/01 Execution and Language Semantics/01.01 - Core Java - Values, References, and Equality.md>) from the top, then enter at [Predict, correct, explain](<../../Revision Library/Core Java - Syntax and Basic Coding/01 Execution and Language Semantics/01.01 - Core Java - Values, References, and Equality.md#predict-correct-explain>). Answer all three items before expanding either answer or output. Repeat with [05.02](<../../Revision Library/Core Java - Syntax and Basic Coding/05 Threads and Shared State/05.02 - Core Java - Executors, Futures, and Cancellation.md>) question 4.

## 03 Design patterns and system design

[100 files reviewed](03-design.md) · [9 files edited](edited-notes.md#03-design-patterns-and-system-design)

**Found** · All 200 System Design IDs resolved. Across the courses they draw from, 166 paths supported the main decision, 22 needed refinement and 12 were partial. Examples included choosing a join, comparing rate policies and calculating what a small team can operate. The last chat question had no worked answer.

**First pass** · The [ten-phase index](<../../Revision Library/Design Pattern and System Design/00.07 - Design Pattern and System Design - SDE System Design Revision Index.md>) now includes additional examples and interview questions. The lessons cover cursor contracts, webhook delivery, zone loss, [query planning and storage](<../../Revision Library/Design Pattern and System Design/04 System Design Basics/04.05 - Design Pattern and System Design - Data Models and Access Patterns.md#from-query-text-to-a-page>), stale cache fills and [four rate policies](<../../Revision Library/Design Pattern and System Design/04 System Design Basics/04.10 - Design Pattern and System Design - Partial Failure and Resilience.md#four-policies-for-the-same-burst>). The [16-hour chat case](<../../Revision Library/Design Pattern and System Design/05 Case Studies/05.26 - Design Pattern and System Design - Scaling Chat with a Small Team Worked Design.md>) now has a closed solution. The original 13 prompt and worked-design pairs remain.

**Follow-up** · Placed **Worked examples** above the relevant phase tables in [00.07](<../../Revision Library/Design Pattern and System Design/00.07 - Design Pattern and System Design - SDE System Design Revision Index.md>). Named cues in the rows identify what to choose. For example, 02.05 and 02.08 both point readers to **Query execution**. The original lesson and question links remain in each row. The 07.13 and 10.02 paper prompts are also visible above their tables.

**Manual check** · Follow 03.18 from the index and 1.08 from AI. Both should lead to the same four-policy comparison. In chat, explain the different ceilings of approximately 15,000, 9,259 and 2,222 requests/s.

## 04 Distributed systems

[38 files reviewed](04-dist.md) · [5 files edited](edited-notes.md#04-distributed-systems)

**Found** · The notes covered time, elections, leases and retries separately. A missing reply still left three different questions for the learner. Did work commit? May this leader still answer? Is it safe to issue another operation? The recovery lesson also needed an incomplete backup chain.

**First pass** · [Logical time](<../../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.02 - Distributed Systems - Logical Time and Causal Order.md>) and [Paxos and Raft](<../../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.04 - Distributed Systems - Paxos and Raft.md>) connect to leader-read authority. [Leases](<../../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.03 - Distributed Systems - Mutual Exclusion, Tokens and Leases.md>) connects stale workers to duplicate effects. [Timeouts](<../../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.02 - Distributed Systems - Timeouts and Safe Retries.md>) carries a lost reply into a partially delivered AI response. [Crash recovery](<../../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.02 - Distributed Systems - Commit and Crash Recovery.md#restore-to-a-known-point>) provides a concrete restore decision.

**Follow-up** · Moved the questions in 01.02, 01.03, 02.04 and 03.02 ahead of the end-of-lesson links and left each answer closed. The prompts distinguish a chosen value from current read authority, a stale worker from a duplicate effect, and a lost response from a partially displayed one.

**Manual check** · Explain why sending a renewal cannot prove that it succeeded. Then remove the middle log segment and the earlier incremental in separate attempts. The recoverable points should differ.

## 05 Microservices architecture

[52 files reviewed](05-ms.md) · [6 files edited](edited-notes.md#05-microservices-architecture)

**Found** · A leader-loss lab did not by itself explain how to replace voters safely. The event projection lesson needed a case where two destinations disagree after a lost acknowledgement. Two SQL references assumed local vault access.

**First pass** · [05.02 · Keep a Projection Trustworthy](<../../Revision Library/Microservices Architecture/05 Queries and Event History/05.02 - Microservices Architecture - Keep a Projection Trustworthy.md#reconcile-a-stream-with-a-batch>) now reconciles the stream with a batch at the same cutoff. [Service boundaries](<../../Revision Library/Microservices Architecture/01 Service Boundaries and Ownership/01.01 - Microservices Architecture - Reasons to Split.md>) and [contract evolution](<../../Revision Library/Microservices Architecture/02 Contracts That Survive a Release/02.03 - Microservices Architecture - Compatible Contract Changes.md>) gained public alternatives. The System Design index adds paper exercises for [07.13](<../../Revision Library/Design Pattern and System Design/00.07 - Design Pattern and System Design - SDE System Design Revision Index.md#07-reliability-and-availability>) and [10.02](<../../Revision Library/Design Pattern and System Design/00.07 - Design Pattern and System Design - SDE System Design Revision Index.md#10-advanced-distributed>).

**Follow-up** · The [lab index](<../../Revision Library/Microservices Architecture/10 Java Integration Labs/10.00 - Microservices Architecture - Java Integration Labs.md>) and both lessons offer a paper route. In [10.03](<../../Revision Library/Microservices Architecture/10 Java Integration Labs/10.03 - Microservices Architecture - Provider Failures.md>) the learner predicts the effect of a lost receipt before the trace. In [10.04](<../../Revision Library/Microservices Architecture/10 Java Integration Labs/10.04 - Microservices Architecture - Replicated Failover.md>) they compare the voters before the diagram. DEVOPS-030 and DIST-035 remain available for further practice. The Java runs are optional.

**Manual check** · Three source events should produce two order rows and a paid total of 30. Ask which destination actually needs replay. Then explain how AB and DE can be disjoint majorities of ABC and CDE.

## 06 Cloud infrastructure and platform engineering

[74 files reviewed](06-cloud.md) · [8 files edited](edited-notes.md#06-cloud-infrastructure-and-platform-engineering)

**Found** · Container persistence and session continuity were easy to confuse. The monitoring examples needed a workload where two graphs move in opposite directions. Compute selection, load testing and profiling also needed concrete decisions.

**First pass** · Eight notes now cover [ports and storage](<../../Revision Library/Cloud Infrastructure and Platform Engineering/02 Docker and Containerization/02.03 - Cloud Infrastructure and Platform Engineering - Replace a Running Service.md>), [session handoff](<../../Revision Library/Cloud Infrastructure and Platform Engineering/03 Infrastructure Networking/03.03 - Cloud Infrastructure and Platform Engineering - Proxies and Connection Pools.md#move-a-session-between-replicas>), [a shrinking queue](<../../Revision Library/Cloud Infrastructure and Platform Engineering/12 Production Reliability/12.01 - Cloud Infrastructure and Platform Engineering - Metrics Traces and Coverage.md#read-a-shrinking-queue>), compute choices, profiling, stress and endurance, zone loss, startup delay and tenant limits.

**Follow-up** · The handoffs in 02.03, 12.03, 14.02 and 14.05 now appear before **Continue**. [Cloud 14.02](<../../Revision Library/Cloud Infrastructure and Platform Engineering/14 Worked Designs/14.02 - Cloud Infrastructure and Platform Engineering - Autoscaling and Provisioning.md>) changes only the startup delay for its 3,000-job example. The link to [AI 05.03](<../../Revision Library/AI Engineering/05 Inference Operations/05.03 - AI Engineering - Scaling a burst.md#practice>) explicitly starts a different workload with 12,000 units. Both have one minute to empty the queue.

**Manual check** · At [14.02](<../../Revision Library/Cloud Infrastructure and Platform Engineering/14 Worked Designs/14.02 - Cloud Infrastructure and Platform Engineering - Autoscaling and Provisioning.md>), change startup from 30 to 40 seconds. Follow the comparison to AI 05.03, question 1. Keep the 40-second delay and restart with the new rates. Also read [12.01](<../../Revision Library/Cloud Infrastructure and Platform Engineering/12 Production Reliability/12.01 - Cloud Infrastructure and Platform Engineering - Metrics Traces and Coverage.md#read-a-shrinking-queue>).

## 07 Graph theory

[30 files reviewed](07-graph.md) · [4 files edited](edited-notes.md#07-graph-theory)

**Found** · The public syllabus ended without an in-note route back. Connectivity and matching also needed examples where the graph model changes the conclusion.

**First pass** · The [syllabus](<../../Revision Library/Graph Theory/syllabus.md>) links to the reading index and all seven modules. [Connectivity](<../../Revision Library/Graph Theory/03 Trees and Connectivity/03.00 - Graph Theory - Trees and Connectivity.md>) and [matching](<../../Revision Library/Graph Theory/06 Matching and Domination/06.00 - Graph Theory - Matching and Domination.md>) now consider parallel edges and isolated vertices. The reading index links to an approximate neighbor-search exercise.

**Follow-up** · Added two paths from 03.00 to the DSA examples on [edge removal](<../../Revision Library/Data Structures and Algorithm/03 Problem Solving/34.02 - Bridges in an Undirected Multigraph.md>) and [vertex removal](<../../Revision Library/Data Structures and Algorithm/03 Problem Solving/34.03 - Articulation Points in an Undirected Multigraph.md>). The same multigraph can be used for both decisions. The syllabus also uses consistent terminology for Eulerian graphs.

**Manual check** · Start from the syllabus, enter a module and return. With two parallel edges, neither is a bridge. The edges still share endpoints, so a matching cannot select both.

## 08 Mathematics for ML

[36 files reviewed](08-math.md) · [4 files edited](edited-notes.md#08-mathematics-for-ml)

**Found** · An unsupported callout marker appeared literally in the matrix lesson. The short path from probability calculations to attention and model evaluation was difficult to see.

**First pass** · [01.04 · Matrices as Transformations](<../../Revision Library/Mathematics for ML/01 Linear Algebra/01.04 - Mathematics for ML - Matrices as Transformations.md>) uses a supported hint. The [reading index](<../../Revision Library/Mathematics for ML/00.00 - Mathematics for ML - Reading Index.md>) offers a paper route. [Softmax](<../../Revision Library/Mathematics for ML/03 Probability and Statistics/03.06 - Mathematics for ML - Logits and softmax.md>) asks which keys compete after masking. [Log loss](<../../Revision Library/Mathematics for ML/03 Probability and Statistics/03.07 - Mathematics for ML - Likelihood and log loss.md>) compares two models on the same target.

**Follow-up** · The paper route opens [masked softmax](<../../Revision Library/Mathematics for ML/03 Probability and Statistics/03.06 - Mathematics for ML - Logits and softmax.md#masked-softmax>) and [the two-prediction comparison](<../../Revision Library/Mathematics for ML/03 Probability and Statistics/03.07 - Mathematics for ML - Likelihood and log loss.md#one-target-two-predictions>) directly. The matrix hint now carries a four-row batch through the transpose. The softmax question asks what changes if all three keys become eligible.

**Manual check** · From the [paper route](<../../Revision Library/Mathematics for ML/00.00 - Mathematics for ML - Reading Index.md>), open masked softmax and log loss. In [01.04](<../../Revision Library/Mathematics for ML/01 Linear Algebra/01.04 - Mathematics for ML - Matrices as Transformations.md>) read **Preparing for neural networks**. Remove the mask and compare the two target probabilities.

## 09 Perceptrons to LLMs

[128 files reviewed](09-llm.md) · [2 files edited](edited-notes.md#09-perceptrons-to-llms)

**Found** · Five AI background links led into lessons containing Python without making the paper route obvious. The first recall question in 08.05 concerns attention tiling, while AI 8.12 requires speculative decoding. The multimodal route emphasized images.

**First pass** · The [AI directory](<../../Revision Library/AI Engineering/00.01 - AI Engineering - Topic directory.md#llm>) labels Python optional at five entries. [08.05](<../../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.05 - Perceptrons to LLMs - Efficient attention and decoding.md>) points to question 2 for draft verification, and [09.05](<../../Revision Library/Perceptrons to LLMs/09 Multimodal Models/09.05 - Perceptrons to LLMs - Speech and transcripts.md>) asks how to handle a receipt and transcript that disagree. The implementation project stays optional.

**Follow-up** · In AI 8.12, **Draft example** goes straight to [the multi-token verification example](<../../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.05 - Perceptrons to LLMs - Efficient attention and decoding.md#writing-a-long-answer--verify-several-guesses-together>). The instruction to try question 2 sits at the practice heading, so a reader entering through that heading also sees it.

**Manual check** · Start from 8.12 and explain why the target can score several proposed positions together. Then try 2.15 and identify which original evidence would resolve a disagreement about an amount.

## 10 AI Engineering

[61 files reviewed](10-ai.md) · [41 files edited](edited-notes.md#10-ai-engineering)

**Found** · All 160 IDs resolved. Of these, 130 paths supported the main decision, 15 needed refinement and 15 were partial. Eight of the 15 partial paths were in the 20-topic backend group. Some practice links also opened below the numbers needed to answer.

**First pass** · The [directory](<../../Revision Library/AI Engineering/00.01 - AI Engineering - Topic directory.md>) now links to shared backend examples and lesson inputs. Twelve lessons have additional givens at the practice heading. New material covers prompting, reasoning charges, chunking, [tool selection versus actual effects](<../../Revision Library/AI Engineering/02 Evaluation/02.04 - AI Engineering - Release checks.md#score-a-tool-call-through-its-effect>), [tenant and hosting constraints](<../../Revision Library/AI Engineering/04 Serving Models/04.06 - AI Engineering - Hosting worksheet.md#price-a-shared-service-with-a-location-rule>), latency, cost and vector search. Most of the shared backend material lives in Design and Cloud.

**Follow-up** · Reviewed the 42 lesson practice sections and supplied additional facts in 26 more lessons. [04.02](<../../Revision Library/AI Engineering/04 Serving Models/04.02 - AI Engineering - Precision choices.md#practice>) now gives the four weights, signed range, scale and rounding rule. [05.03](<../../Revision Library/AI Engineering/05 Inference Operations/05.03 - AI Engineering - Scaling a burst.md#practice>) separates the pool calculation from the serverless timing problem. The numbered questions and answer keys stay in place. The [practice records](../ai-engineering-coverage.json) reflect the input changes.

**Manual check** · Enter [04.02](<../../Revision Library/AI Engineering/04 Serving Models/04.02 - AI Engineering - Precision choices.md#practice>), [05.03](<../../Revision Library/AI Engineering/05 Inference Operations/05.03 - AI Engineering - Scaling a burst.md#practice>) and [06.03](<../../Revision Library/AI Engineering/06 Retrieval/06.03 - AI Engineering - Ranking quality.md#practice>) directly at **Practice**. Answer from the visible inputs without scrolling back. Compare tool selection and execution in [02.04](<../../Revision Library/AI Engineering/02 Evaluation/02.04 - AI Engineering - Release checks.md#score-a-tool-call-through-its-effect>).

## 11 Marketing

[78 files reviewed](11-mkt.md) · [2 files edited](edited-notes.md#11-marketing)

**Found** · The link labeled 01.03 in the customer-value lesson went to a syllabus section. A learner looking for a contribution calculation had to find the actual lesson again. The funnel lesson also offered an opportunity to compare missing records across subjects.

**First pass** · [01.01](<../../Revision Library/Marketing/01 Marketing Foundations/01.01 - Marketing - Customer Value.md>) links directly to [01.03 · Business and Revenue Models](<../../Revision Library/Marketing/01 Marketing Foundations/01.03 - Marketing - Business and Revenue Models.md>) and keeps the syllabus separate. [09.02](<../../Revision Library/Marketing/09 Digital Marketing, Growth and Customer Retention/09.02 - Marketing - Funnel and Conversion Analysis.md>) links to the Sales evidence exercise and the marketing practice record.

**Follow-up** · The lesson link lands at **Worked example — one repaint through a dealer**. The 09.02 comparison sits before **Continue** and directs the learner to the blank practice fields for recording the source, denominator and next observation.

**Manual check** · Start at the lesson label and reach the dealer calculation in one click. Then distinguish a refusal, an unmatched record and a confirmed lost sale.

## 12 Sales

[223 files reviewed](12-sales.md) · [3 files edited](edited-notes.md#12-sales)

**Found** · Opening the changed-record question in 02.02 also exposed its result because both were inside one quoted block. The page printed a literal answer marker. Two links in a historical walkthrough pointed at a retired heading.

**First pass** · [02.02 · Evidence of a buying need](<../../Revision Library/Sales/02 Understanding Buyers and Purchase Decisions/02.02 - Sales - Evidence of a buying need.md>) separates the question and answer. The private walkthrough retains the old wording as history and links to the current first session. [Start Here](<../../Revision Library/Sales/00.01 - Sales - Start Here.md>) returns to the Marketing funnel exercise.

**Follow-up** · The response exercise now gives the original 180 records, 108 recorded responses and the time window before the variation. The spreadsheet result stays separate from the result after matching one distinct inbox record. The owner information is still incomplete by design.

**Manual check** · Expand only **Try one matched record**. The count and rate should stay hidden until **Check your reasoning** opens. The result is 109/180, about 60.6%. The combined owner-and-response rate remains unknown. Also compare the deliberately nested exercise in [19.02](<../../Revision Library/Sales/19 AI in Sales and Sales Simulations/19.02 - Sales - AI error propagation.md>). The 76 vault-only files retain their existing publication boundary.

## 13 Amazon Leadership Principles

[25 files reviewed](13-lp.md) · [1 file edited](edited-notes.md#13-amazon-leadership-principles)

**Found** · The learner could select a real story and practice it, but the self-review had no direct route to the general debrief. The two general templates also lacked return paths.

**First pass** · [03.03 · Review an Attempt](<../../Revision Library/Amazon Leadership Principles/03.03 - Amazon Leadership Principles - Review an Attempt.md>) links to the [general debrief](<../../Revision Library/Interview Preparation/04.01 - Review an Interview Attempt.md>) and asks for another prompt based on the same facts. The interview templates now link back to [story selection](<../../Revision Library/Amazon Leadership Principles/01.01 - Amazon Leadership Principles - Build Your Story Bank.md>). The 16 principle lessons and private reference remain separate.

**Follow-up** · Moved the retry into the five-minute review, with a two-minute [private debrief](<../../Revision Library/Interview Preparation/04.01 - Review an Interview Attempt.md#record-one-attempt-in-two-minutes>) and a 90-second attempt through [mixed practice](<../../Revision Library/Amazon Leadership Principles/03.02 - Amazon Leadership Principles - Mixed Question Practice.md>). A claim without support stays unknown. Pick another event if the original experience cannot answer the retry.

**Manual check** · Use [mixed practice](<../../Revision Library/Amazon Leadership Principles/03.02 - Amazon Leadership Principles - Mixed Question Practice.md>) question 30, then [03.03](<../../Revision Library/Amazon Leadership Principles/03.03 - Amazon Leadership Principles - Review an Attempt.md>) and the private debrief. Retry question 3 in 90 seconds. Keep real details outside the shared vault.

## 14 SDE II interview questions and answers

[256 files reviewed](14-bank.md) · [24 files edited](edited-notes.md#14-sde-ii-interview-questions-and-answers)

**Found** · Six labels recurred across 17 role headings. Similar headings made it difficult to select the intended section. The three AI bank indexes offered no direct route back to their AI groups. Individual bank questions sometimes cover only one side of a topic, as in sending versus receiving webhooks.

**First pass** · The [role guide](<../../Revision Library/SDE II Interview Questions and Answers/00.02 - Role Based Preparation.md>) has descriptive headings with explicit IDs for the former website fragments. The [model](<../../Revision Library/SDE II Interview Questions and Answers/03 AI/10 GenAI and LLM fundamentals/00 - GenAI and LLM fundamentals Interview Index.md>), [retrieval](<../../Revision Library/SDE II Interview Questions and Answers/03 AI/11 RAG and vector databases/00 - RAG and vector databases Interview Index.md>) and [agent](<../../Revision Library/SDE II Interview Questions and Answers/03 AI/12 Agentic AI and MCP/00 - Agentic AI and MCP Interview Index.md>) indexes link back to their groups. The [navigation generator](../sde-banks.cjs) contains the same changes. The 1,300 ranked question IDs remain intact. The [AI 1.11 route](<../../Revision Library/AI Engineering/00.01 - AI Engineering - Topic directory.md#backend>) pairs HLD-043 with a [separate receiver exercise](<../../Revision Library/Design Pattern and System Design/04 System Design Basics/04.03 - Design Pattern and System Design - APIs and Access Control.md#receive-an-event-twice>).

**Follow-up** · Added **After your attempt** links inside **Quick revision** for 26 ranked questions, including [HLD-043](<../../Revision Library/SDE II Interview Questions and Answers/05 Design/20 High-Level Design/06 - High-Level Design Platforms and processing.md#hld-043>). The seven [questions shared by both briefs](findings.md#where-the-two-briefs-share-a-question) also have an AI-specific interviewer follow-up and links to both directories. Original prompts, ranks, IDs and the four-panel format remain in place.

**Manual check** · Open [HLD-043](<../../Revision Library/SDE II Interview Questions and Answers/05 Design/20 High-Level Design/06 - High-Level Design Platforms and processing.md#hld-043>) directly. Expand **Quick revision**, follow **Webhook receiver**, go back and choose **AI 1.11**. Try `#applied-ai-1` and `#infrastructure-3` on [the role page](<../../Revision Library/SDE II Interview Questions and Answers/00.02 - Role Based Preparation.md>). Repeat with [SQL-018](<../../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/09 SQL/04 - SQL Indexes and execution plans.md#sql-018>) and the shared-question links.

## 15 Interview preparation

[39 files reviewed](15-prep.md) · [6 files edited](edited-notes.md#15-interview-preparation)

**Found** · Two useful templates ended without an in-note way back. The AI role path emphasized failure questions without leading directly to a complete design and release decision.

**First pass** · The [behavioral story bank](<../../Revision Library/Interview Preparation/01.01 - Interview Preparation - Behavioral Story Bank.md>) and [project walkthrough](<../../Revision Library/Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>) now link to each other, the hub and leadership practice. [12.01](<../../Revision Library/Interview Preparation/12.01 - Select a Role and Level.md>) adds enterprise design and release rehearsal. [12.03](<../../Revision Library/Interview Preparation/12.03 - Plan by Time Available.md>) outlines a longer plan. Engineering decision practice gained public alternatives to local SQL material.

**Follow-up** · The role guide and time plan link to [a 45-minute policy assistant interview](<../../Revision Library/Interview Preparation/13.01 - Live Interview Rehearsals.md#design-a-policy-assistant>). The learner estimates capacity, opens an access change at minute 20 and makes a release decision. A separate review panel describes evidence at three levels. The retry changes service time while keeping the authorization requirement.

**Manual check** · Use [12.01](<../../Revision Library/Interview Preparation/12.01 - Select a Role and Level.md>) or session D in [12.03](<../../Revision Library/Interview Preparation/12.03 - Plan by Time Available.md>) to start [Design a policy assistant](<../../Revision Library/Interview Preparation/13.01 - Live Interview Rehearsals.md#design-a-policy-assistant>). At minute 20 open the change. Close by minute 45. Only then open the review and use [the private debrief](<../../Revision Library/Interview Preparation/04.01 - Review an Interview Attempt.md>).

## 16 SQL and PostgreSQL engineering

[233 files reviewed](16-sql.md) · [48 files edited](edited-notes.md#16-sql-and-postgresql-engineering)

**Found** · The 233 vault files include 165 learner chapters, plus indexes, references and editorial records. The first count and later additions were hard to reconcile. Many investigations showed a worked result before an independent decision. Seven public notes mentioned SQL material that a website reader could not open.

**First pass** · The [index](<../../Revision Library/SQL and PostgreSQL Engineering/00.00 - SQL and PostgreSQL Engineering - Reading Index.md>) now links to the later five-case review. Six cases gained prediction prompts covering [the last unit](<../../Revision Library/SQL and PostgreSQL Engineering/01 Building Correct Databases/01.09 - SQL and PostgreSQL Engineering - Reserving the Last Unit.md>), [an uncertain payment](<../../Revision Library/SQL and PostgreSQL Engineering/02 Operating a Growing Database/02.06 - SQL and PostgreSQL Engineering - Payment Retries and Reconciliation.md>), [partial executions](<../../Revision Library/SQL and PostgreSQL Engineering/11 Stockbroking/11.03 - SQL and PostgreSQL Engineering - Multiple executions.md>), [message access](<../../Revision Library/SQL and PostgreSQL Engineering/12 Chat/12.01 - SQL and PostgreSQL Engineering - Conversation visibility.md>), [room availability](<../../Revision Library/SQL and PostgreSQL Engineering/24 New Domain Cases/24.01 - SQL and PostgreSQL Engineering - Booking every night.md>) and [a tenant restore](<../../Revision Library/SQL and PostgreSQL Engineering/24 New Domain Cases/24.04 - SQL and PostgreSQL Engineering - Restoring one tenant.md>). The seven public notes gained [alternative exercises](findings.md#public-alternatives-for-vault-only-sql).

**Follow-up** · Added 40 short paper cases and brought the existing predictions ahead of explanatory text where needed. [Predict before reading](<../../Revision Library/SQL and PostgreSQL Engineering/14 Concept Revision/14.00 - SQL and PostgreSQL Engineering - Concept Revision Index.md#predict-before-reading>) now links to 46 attempts, one per core batch plus 14 companion cases across all ten collections. All five newer domains have a separate prediction and answer. The 165-chapter scope and vault-only status are unchanged.

**Manual check** · In Obsidian only, open [00.00](<../../Revision Library/SQL and PostgreSQL Engineering/00.00 - SQL and PostgreSQL Engineering - Reading Index.md>) → [Predict before reading](<../../Revision Library/SQL and PostgreSQL Engineering/14 Concept Revision/14.00 - SQL and PostgreSQL Engineering - Concept Revision Index.md#predict-before-reading>). Try batches 03, 06, 19, 25 and 32, then 24.01–24.05. Open each answer separately. On the site follow a [public alternative](findings.md#public-alternatives-for-vault-only-sql).

## Manual review

Use the [16 steps](manual-checks.md#first-pass) and compare your observations with the [expected results](manual-checks.md#expected-results). For a longer pass, the [edited-note list](edited-notes.md) follows the same order. Check public lessons in both readers and private material in the vault only. Keep interview notes private. No publication settings changed.
