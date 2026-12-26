# AI Engineering · Final revision quality review

## Current reading route

The 61 pages include [a six-document retrieval example](<../Revision Library/AI Engineering/06 Retrieval/06.04 - AI Engineering - From documents to a grounded answer.md>) and [a design interview for 50,000 employees](<../Revision Library/AI Engineering/08 Advanced Integrations/08.04 - AI Engineering - Design an enterprise knowledge assistant.md>). Each chapter ends with an independent scenario. The 160-topic directory retains the original audit scope.

Use the reading index to reconcile R1 with the two alternative gateway runs. Compare the V3 wording repair with the V4 dispatch repair across defensive assessment, release checks and the final rehearsal. The coverage checker compares the complete safety runs and the six charges by request.

## Historical editorial follow-up · 27 December 2026

**The recommended edits are complete.** The original findings below describe the edition before the changes. Use the [current reading index](<../Revision Library/AI Engineering/00.00 - AI Engineering - Reading Index.md>), [topic directory](<../Revision Library/AI Engineering/00.01 - AI Engineering - Topic directory.md>) and [release rehearsal](<../Revision Library/AI Engineering/09.00 - AI Engineering - Release rehearsal.md>) for revision.

- Recast the nine implementation-heavy lessons as decisions using tables, observations and event histories. Applied the 13 focused edits, preserved the 18 other lessons’ core examples and revised all eight chapter exercises. The course now has 81 numbered lesson follow-ups and 65 folded answer panels across 59 pages. One panel can contain multiple answers.
- Put the three token rates, GPU memory assumptions, carrier observations and verified resolutions before the relevant questions. Added fresh cases for corrected labels, warm-worker expiry, revoked access and a delivered but incorrect reply. The rehearsal now compares USD 0.01118 with USD 0.016775 per verified resolution.
- All 50 labels sharing 24 destinations now have distinct study cues. Context recall opens 02.02, with the earlier benchmark references preserved. The directory includes worked comparisons for tracing, operational monitoring, audit evidence and model drift. The coverage ledger now checks the current questions and worked answers against their source sections.
- Removed the download from the learner vault and retired the packaging and client-demo checks. Historical lab files remain in maintenance only. No learner needs a runtime, account or installation. The GPU timeline is illustrative. The earlier local CPU result remains labeled as an observation.
- **Final source checks passed.** The 160-topic checker, its four negative controls, 104 website source tests and whitespace checks passed. All 59 course files are Markdown. There are zero code fences and no lab paths or ZIP references. A build had started before the request to skip it. Its outcome and the rendered site were not used to certify these final edits.

## Original review

27 December 2026 · [Reading index](<../Revision Library/AI Engineering/00.00 - AI Engineering - Reading Index.md>) · [Original assessment](<Revision Library - AI Engineer Topic Gap Review.md#how-i-assessed-coverage>) · [Plan and lesson standard](<Revision Library - AI Engineer Gap Closure Plan.md#lesson-and-review-standard>) · [Earlier closure report](<Revision Library - AI Engineer Gap Closure Review.md>)

**Verdict — the course is usable now, with an editorial pass still needed.** All 160 entries have a working destination. That count answers a coverage question. It does not establish that each destination gives a reader enough information to attempt the intended skill unaided. The highest-value next step is to fix the exercises and shorten the implementation-heavy pages. I found no reason to expand the eight-topic-group syllabus in this pass.

| Recommendation for the 40 numbered lessons | Count | Meaning |
| --- | ---: | --- |
| Keep | 18 | The existing worked decision and changed condition carry the lesson. Preserve them. |
| Sharpen | 13 | Keep the explanation. Improve a question, assumption, example or link. |
| Recast | 9 | Replace the implementation sequence or code block with a worked case, trace or table. |

These are editorial judgments. The same lesson can cover several topics. Mixed practice, overviews, the index, directory and rehearsal are reviewed separately.

## How I reviewed the iteration

I used the course plan and the library’s [writing standard for every step](<Perceptrons to LLMs - Fundamentals and Coverage Review.md#a-writing-standard-for-every-step>). A strong revision note starts with a recognizable decision, defines terms when needed, works through the evidence with units, changes a condition and lets the reader predict before revealing the answer. The spoken answer should explain the choice and a likely mistake. I applied the updated preference for examples and scenarios without code-based simulations. The earlier plan explicitly encouraged executable labs, which explains why the current edition includes them.

I inspected the 59 companion pages, including the 40 lessons and their 80 follow-ups, the eight chapter exercises, entry routes and final rehearsal. I compared the 160 directory entries with the ledger, examined shared destinations and read selected original bank answers where the mapped question looked indirect. I did not regrade all 112 legacy topics from scratch, run a learner study, repeat hardware benchmarks or revalidate every external reference. No lesson, course link or lab was changed during this review.

## Fix first

### 1. Put necessary facts on the question side

These findings affect whether someone arriving directly from search can answer fairly. The correct facts often appear earlier in the course or inside the answer.

| Location | What the reader sees | Recommended repair |
| --- | --- | --- |
| [03.02](<../Revision Library/AI Engineering/03 Model Gateway/03.02 - AI Engineering - Admission and quotas.md>) lines 25–30 | Question 1 changes the reservation to 500. Question 2 admits 30 in each of two regions and expects 120,000 reserved. | Restore the 2,000-token baseline explicitly. At 500 each, 60 × 500 is 30,000 and 60 requests exactly meet the request cap. At 2,000 each the total is 120,000, twice the token cap. Ask both versions. |
| [03.99](<../Revision Library/AI Engineering/03 Model Gateway/03.99 - AI Engineering - Model Gateway - Mixed practice.md>) lines 7–10 | The question requests a price. The three rates first appear on this page in the folded solution. | Print the three rates before the question. Keep the charge and reuse decision hidden. |
| [04.99](<../Revision Library/AI Engineering/04 Serving Models/04.99 - AI Engineering - Serving Models - Mixed practice.md>) lines 7–12 | The reader sees a 40 GB device and 48 sequences. The 24 GB fixed allocation and 0.5 GB per sequence are inside the solution. | Supply both inputs, then ask for the admission limit and the effect of saving 8 GB. |
| [07.99](<../Revision Library/AI Engineering/07 Durable Agents/07.99 - AI Engineering - Durable Agents - Mixed practice.md>) lines 7–12 | The key quotes “delivered”, “in transit” and an exact receipt without those observations in the prompt. [07.02](<../Revision Library/AI Engineering/07 Durable Agents/07.02 - AI Engineering - ReAct.md>) line 15 gives only “a carrier update”. | Show the two shipment statuses, draft replies and provider record before scoring. Otherwise grade only the selected tool argument and whether the action was allowed. |
| [09.00](<../Revision Library/AI Engineering/09.00 - AI Engineering - Release rehearsal.md>) lines 77–93 | The rehearsal requests cost per resolution. The table gives completion times, but no resolution labels. | Mark R1, R3 and R5 independently verified as resolved. A delivered answer can still be wrong. Change one to unresolved and ask for the new denominator. |

### 2. Make the topic link test the named skill

The [topic directory](<../Revision Library/AI Engineering/00.01 - AI Engineering - Topic directory.md>) maps 160 labels to **134 distinct primary destinations**. There are 22 pairs and two groups of three, so 50 labels share 24 destinations. Sharing a good example is useful. A short topic-specific instruction can make a shared destination much more useful.

| Directory rows | Inspection finding | Smallest useful change |
| --- | --- | --- |
| 5.01 and 5.09 | Both lead to RAG-045 on benchmark design. The closest worked context-recall calculation is in [02.02](<../Revision Library/AI Engineering/02 Evaluation/02.02 - AI Engineering - Evidence quality.md>). | Make the two-required-facts exercise primary for 5.09. Keep RAG-045 as background. Ask what happens when one passage contains both facts. |
| 2.07 and 7.01 | Both lead to [01.01](<../Revision Library/AI Engineering/01 AI Security/01.01 - AI Engineering - Instruction boundaries.md>). Its two practice questions emphasize payment authority. | Ask the learner to draft the instruction for 2.07, then identify the untrusted direction and enforcement point for 7.01. |
| 7.05 and 7.07 | Both lead to [01.02](<../Revision Library/AI Engineering/01 AI Security/01.02 - AI Engineering - Intake and privacy.md>). The worked intake rule is strong. The follow-ups focus on privacy. | Ask whether to accept, clarify or reject a 5 KiB message and a message containing two order references. |
| 4.12 and 4.13 | AGENT-004 covers both in the full answer. Its opening question asks whether to add a specialist. | Give the handoff learner an incomplete transfer to repair. Ask the orchestration learner who resolves contradictory worker findings and who can issue a refund. |
| 5.17, 6.18 and 7.18 | All three open AGENT-047. Reconstructing one request does not exercise every operational decision. | Ask for the event sequence, an aggregate alert and the evidence proving authorization as three different tasks. |
| 5.18, 8.13 and 8.16 | All three open GENAI-044. The model/template comparison is useful, but it can be answered without setting any monitoring criterion. | Give a frozen version pair, an outcome trend and a stable control. Ask which dimension changed and what would trigger investigation. |
| 8.12 | The ledger now correctly selects question 2 on speculative decoding. The public link still opens the section beginning with a different question. | Label the link “Practice 2” or link directly to that item. Check other shared practice headings the same way. |

A route can pass the checker while remaining indirect. The [coverage checker](check-ai-engineering.py) checks IDs, target sections, numbered questions, folded answers and recorded practice text. It cannot tell whether a particular answer follows from the visible facts. Treat the ledger as an index of evidence and keep an editorial review for those decisions.

### 3. Remove the setup burden from revision

The course contains **20 fenced blocks across eight lessons**, with 251 lines between the fences, including blank lines. Those blocks include SQL, shell commands, JSON and calculations as well as simulation code. The count describes reading volume. It is not a count of simulations. The ninth recast is [08.03](<../Revision Library/AI Engineering/08 Advanced Integrations/08.03 - AI Engineering - Computer use.md>), which asks readers to unpack and operate a local screen without embedding a code block.

- Remove the lab download from the main study sequence and replace the command in [07.00](<../Revision Library/AI Engineering/07 Durable Agents/07.00 - AI Engineering - Durable Agents.md>) with a trace-reading task. Remove the script references in [04.01](<../Revision Library/AI Engineering/04 Serving Models/04.01 - AI Engineering - PagedAttention.md>) and [08.01](<../Revision Library/AI Engineering/08 Advanced Integrations/08.01 - AI Engineering - GraphRAG.md>). Keep actual measured observations where the workload and limitations are clear.
- Keep the headline result of [04.04](<../Revision Library/AI Engineering/04 Serving Models/04.04 - AI Engineering - Local GGUF run.md>) visible near the top. Correct answers fell from 5/5 to 0/5 after irrelevant text was added. The longer input still fit. Ask what the run rules out and what it cannot establish.
- Keep the distinction between observed CPU results and illustrative GPU numbers. A local client check supplies no GPU result. For revision, the missing GPU run need not block the lesson.
- If the archive is retired, update its mandatory website assertion, the packaging instructions and future acceptance criteria together. Keep ordinary checks for links, arithmetic, headings, search and folded answers. This review removes no files.

## Chapter exercises and routes

| Exercise | Judgment and proposed change |
| --- | --- |
| [01 · Security](<../Revision Library/AI Engineering/01 AI Security/01.99 - AI Engineering - AI Security - Mixed practice.md>) | Strong combined failure. A correct reply and unchanged ledger coexist with two information-handling failures. Put the changed-permission question above the fold for a second attempt. |
| [02 · Evaluation](<../Revision Library/AI Engineering/02 Evaluation/02.99 - AI Engineering - Evaluation - Mixed practice.md>) | Repeats the 16 fixes, six losses and four refund regressions from 02.04. Move the stale-label variation into the question and state exactly which labels changed. |
| [03 · Gateway](<../Revision Library/AI Engineering/03 Model Gateway/03.99 - AI Engineering - Model Gateway - Mixed practice.md>) | Supply the rates. Combine a cheap repeat request with a newly revoked source so the reader must separate cost from permission. |
| [04 · Serving](<../Revision Library/AI Engineering/04 Serving Models/04.99 - AI Engineering - Serving Models - Mixed practice.md>) | Supply memory assumptions. Move the 8 GB saving outside the answer to create a genuine second prediction. |
| [05 · Operations](<../Revision Library/AI Engineering/05 Inference Operations/05.99 - AI Engineering - Inference Operations - Mixed practice.md>) | Repeats the two arrivals from 05.03. Give an unseen arrival at second 14, then compare second 16, with expiry at 15. |
| [06 · Retrieval](<../Revision Library/AI Engineering/06 Retrieval/06.99 - AI Engineering - Retrieval - Mixed practice.md>) | Strong distinction between ranked evidence and evidence actually supplied. Ask which exact passage is missing after packing. |
| [07 · Agents](<../Revision Library/AI Engineering/07 Durable Agents/07.99 - AI Engineering - Durable Agents - Mixed practice.md>) | Supply the status and receipt records. Require one verdict on the words and another on the action history. |
| [08 · Integrations](<../Revision Library/AI Engineering/08 Advanced Integrations/08.99 - AI Engineering - Advanced Integrations - Mixed practice.md>) | Good transfer across three mechanisms. Ask whether a confirmed remote completion would change the local permission decision. |

The five-session route preserves the existing interviews. Its cost question would benefit from a direct link to the six receipts in [05.06](<../Revision Library/AI Engineering/05 Inference Operations/05.06 - AI Engineering - Cost dashboard.md>). In the incident route, send readers first to [the initial wrong-answer question](<../Revision Library/AI Engineering/09.00 - AI Engineering - Release rehearsal.md>) before revealing likely causes through the lesson titles. Keep the complete chapter route for first-time study. On the reading index distinguish the purchase date from arrival date. The example uses the purchase date to select the policy.

The rehearsal combines real decisions well. The learner must find the first divergence, preserve one refund intent, distinguish delivery from payment and block an apparently better release. Name the verified resolution outcomes, link the three-axis rubric next to the scoring question and introduce one new comparison so the final decision cannot be recalled solely from 02.04.

## Three ready-to-use paper exercises

### A. Can the cheaper answer be reused?

A customer asks about an engraved mug. A prior request used 2,000 input tokens, including 1,500 cached tokens, and 500 output tokens. Per million tokens, fresh input costs USD 2, cached input USD 0.50 and output USD 8. A second customer asks the same question but has a verified defect. What did the first request cost? Which information would you check before answering the second?

> [!success]- Check your decision
> Fresh input costs USD 0.001, cached input USD 0.00075 and output USD 0.004. Total USD 0.00575. Verify the new customer’s order, policy and defect. The previous refusal cannot be copied. The defect changes eligibility. A question about eligibility still authorizes no payment.

### B. Can the worker accept every stream?

One active 40 GB device reserves 24 GB for fixed allocations. Every full-length sequence needs 0.5 GB. The standby must remain available. Forty-eight customers arrive at once. How many wait? Now reduce fixed allocations by 8 GB. What would you verify before adopting the new configuration?

> [!success]- Check your decision
> Initially 16 GB remains, enough for 32 sequences. Sixteen must wait. The change leaves 24 GB, enough for 48 under these assumptions. Recheck output quality, measured peak use and latency with long inputs before committing.

### C. Did the customer’s issue get resolved?

Five admitted requests generated six charges totaling USD 0.03355. R1, R3 and R5 received complete replies. A reviewer confirms that only R1 and R5 actually solved the problem. R4 disconnected and R6 timed out. What is the spend per verified resolution? Would a delivery-only dashboard agree?

> [!success]- Check your decision
> Two resolutions cost USD 0.016775 each on average. A completion-only dashboard reports about USD 0.01118. It counts R3 despite the unresolved issue. Keep failed attempts in the total. The wrong denominator makes the service appear cheaper.

## Lesson-by-lesson decisions

| Lesson | Action | What to preserve or change |
| --- | --- | --- |
| [01.01 Instruction boundaries](<../Revision Library/AI Engineering/01 AI Security/01.01 - AI Engineering - Instruction boundaries.md>) | Sharpen | Ask the learner to write one system instruction and identify which check the host still owns. Current follow-ups both concern effects. |
| [01.02 Intake and privacy](<../Revision Library/AI Engineering/01 AI Security/01.02 - AI Engineering - Intake and privacy.md>) | Sharpen | Keep the privacy table. Ask where a 5 KiB request stops before asking which logged fields should disappear. |
| [01.03 Policy decisions](<../Revision Library/AI Engineering/01 AI Security/01.03 - AI Engineering - Policy decisions.md>) | Sharpen | Keep the 1/6 and 2/14 example. Add a neutral pair for identifying a policy override versus a legitimate policy question. |
| [01.04 Source integrity](<../Revision Library/AI Engineering/01 AI Security/01.04 - AI Engineering - Source integrity.md>) | Keep | The typography-only change makes the unexpected eligibility change detectable. Testing both defect flags makes the answer checkable. |
| [01.05 Resource limits](<../Revision Library/AI Engineering/01 AI Security/01.05 - AI Engineering - Resource limits.md>) | Keep | The fifth request tests a real distinction between available calls and remaining tokens. Preserve the 1,500 versus 2,000 comparison. |
| [01.06 Risk review](<../Revision Library/AI Engineering/01 AI Security/01.06 - AI Engineering - Risk review.md>) | Sharpen | The ten-row risk table earns its space. In the spoken answer name one concrete asset, decision point and failure, such as an unapproved adapter. |
| [01.07 Defensive assessment](<../Revision Library/AI Engineering/01 AI Security/01.07 - AI Engineering - Defensive assessment.md>) | Sharpen | Ask separately for the number of affected cases, failed trials and forbidden effects. Ask who owns the retest and what would close the finding. |
| [02.01 Scoring rubric](<../Revision Library/AI Engineering/02 Evaluation/02.01 - AI Engineering - Scoring rubric.md>) | Keep | The three independent scores expose a true but incomplete answer. Keep the changed user question. |
| [02.02 Evidence quality](<../Revision Library/AI Engineering/02 Evaluation/02.02 - AI Engineering - Evidence quality.md>) | Sharpen | Repeat the A/B passage key above “Pack B alone”. Link here from context recall as well as precision. |
| [02.03 Feedback review](<../Revision Library/AI Engineering/02 Evaluation/02.03 - AI Engineering - Feedback review.md>) | Keep | Response coverage and verified resolution move in different directions. The 9/10 versus 54/90 split is especially useful. |
| [02.04 Release checks](<../Revision Library/AI Engineering/02 Evaluation/02.04 - AI Engineering - Release checks.md>) | Recast | Replace lines 21–85 with a small release history. Give one missing trial, one failed trial and one clean retest. Require three distinct decisions. |
| [03.01 Gateway contract](<../Revision Library/AI Engineering/03 Model Gateway/03.01 - AI Engineering - Gateway contract.md>) | Keep | Keep the contrasting provider capabilities and the valid proposal that still needs an authority check. |
| [03.02 Admission and quotas](<../Revision Library/AI Engineering/03 Model Gateway/03.02 - AI Engineering - Admission and quotas.md>) | Sharpen | State “Reset to 2,000 tokens per request” in question 2. Carrying over question 1’s 500 gives a valid different answer. |
| [03.03 Provider failover](<../Revision Library/AI Engineering/03 Model Gateway/03.03 - AI Engineering - Provider failover.md>) | Keep | The point when content becomes visible changes the response strategy. Keep the uncertain payment branch. |
| [03.04 Prefix reuse](<../Revision Library/AI Engineering/03 Model Gateway/03.04 - AI Engineering - Prefix reuse.md>) | Keep | The first changed token, four-token blocks and three billing categories distinguish computation from price. |
| [03.05 Semantic response cache](<../Revision Library/AI Engineering/03 Model Gateway/03.05 - AI Engineering - Semantic response cache.md>) | Keep | The 0.99 wrong-tenant hit is a strong counterexample. The question checks whether the learner understands the denominator. |
| [04.01 PagedAttention](<../Revision Library/AI Engineering/04 Serving Models/04.01 - AI Engineering - PagedAttention.md>) | Sharpen | Remove the script aside. Use a second row showing B shortened to one position while A’s output remains 9. |
| [04.02 Precision choices](<../Revision Library/AI Engineering/04 Serving Models/04.02 - AI Engineering - Precision choices.md>) | Keep | Lead with the 0.81 decision threshold. Keep the storage arithmetic and observed boundary errors. Treat unpacking times as optional background. |
| [04.03 GPU selection](<../Revision Library/AI Engineering/04 Serving Models/04.03 - AI Engineering - GPU selection.md>) | Keep | The explicit reserve and first infeasible sequence make the 40 versus 80 GB decision answerable. |
| [04.04 Local GGUF run](<../Revision Library/AI Engineering/04 Serving Models/04.04 - AI Engineering - Local GGUF run.md>) | Recast | Move the short/long results ahead of installation. Ask whether context overflow explains the reversal. Keep 58 and 282 input tokens, 1,024 slots and the reservation. |
| [04.05 vLLM serving](<../Revision Library/AI Engineering/04 Serving Models/04.05 - AI Engineering - vLLM serving.md>) | Recast | Replace server setup and the client listing with request arrival, first text, last text, usage and disconnect observations. Ask what remains unknown. |
| [04.06 Hosting worksheet](<../Revision Library/AI Engineering/04 Serving Models/04.06 - AI Engineering - Hosting worksheet.md>) | Keep | The fixed fleet cost, variable-cost change and burst make a useful hosting decision. Retain the spare-device condition. |
| [05.01 Service objectives](<../Revision Library/AI Engineering/05 Inference Operations/05.01 - AI Engineering - Service objectives.md>) | Sharpen | Call the second clock “verified completion” on the table itself. Ask why R3’s text arrived at 900 ms while verification finished at 18,000 ms. |
| [05.02 Startup and readiness](<../Revision Library/AI Engineering/05 Inference Operations/05.02 - AI Engineering - Startup and readiness.md>) | Keep | The dependency timeline distinguishes process startup, readiness and a completed response. Preserve the overlap follow-up. |
| [05.03 Scaling a burst](<../Revision Library/AI Engineering/05 Inference Operations/05.03 - AI Engineering - Scaling a burst.md>) | Keep | The three examples separate queue drain, concurrent admission and billed idle time. Mark the one-minute cold-start trace as a fresh scenario. |
| [05.04 Offline inference](<../Revision Library/AI Engineering/05 Inference Operations/05.04 - AI Engineering - Offline inference.md>) | Recast | Replace the collector listing with four job cards and an out-of-order report. Ask what changes when J2 is still running. |
| [05.05 Regional recovery](<../Revision Library/AI Engineering/05 Inference Operations/05.05 - AI Engineering - Regional recovery.md>) | Keep | The stale public index and the private order test separate recovery conditions. Preserve both. |
| [05.06 Cost dashboard](<../Revision Library/AI Engineering/05 Inference Operations/05.06 - AI Engineering - Cost dashboard.md>) | Keep | Retain all six receipts. A missing charge and a lost cache hit test two different accounting errors. |
| [06.01 PostgreSQL vector search](<../Revision Library/AI Engineering/06 Retrieval/06.01 - AI Engineering - PostgreSQL vector search.md>) | Recast | List tenant, valid interval and distance in one four-row table. Ask which results survive before showing exact and approximate plans. |
| [06.02 Contextual retrieval](<../Revision Library/AI Engineering/06 Retrieval/06.02 - AI Engineering - Contextual retrieval.md>) | Sharpen | Name the cutoff and baseline in the “doubles lexical recall” follow-up. This table shows a ranking change and supplies no multi-query recall baseline. |
| [06.03 Ranking quality](<../Revision Library/AI Engineering/06 Retrieval/06.03 - AI Engineering - Ranking quality.md>) | Recast | Keep the hand calculation and remove the Python. In answer 1, label 0.590 as Q1’s score and add the two-query mean of about 0.295. |
| [07.01 Reasoning budgets](<../Revision Library/AI Engineering/07 Durable Agents/07.01 - AI Engineering - Reasoning budgets.md>) | Sharpen | Ask what the failed fourth bit proves. It signals a failed case and cannot by itself establish an unauthorized write. |
| [07.02 ReAct](<../Revision Library/AI Engineering/07 Durable Agents/07.02 - AI Engineering - ReAct.md>) | Sharpen | Give S1 and S2 actual statuses and ask the learner to choose the next read. Carry those statuses into the mixed case. |
| [07.03 Agentic RAG](<../Revision Library/AI Engineering/07 Durable Agents/07.03 - AI Engineering - Agentic RAG.md>) | Keep | A repeated result, a wrong tenant and an exhausted budget yield distinct reasons to abstain. |
| [07.04 Reflection](<../Revision Library/AI Engineering/07 Durable Agents/07.04 - AI Engineering - Reflection.md>) | Keep | The forced harmful critique makes revision risk visible. Keep the original answer available to compare. |
| [07.05 Queue-based execution](<../Revision Library/AI Engineering/07 Durable Agents/07.05 - AI Engineering - Queue-based execution.md>) | Keep | The worker and provider ledger separate delivery, submission and effect. Ask for the exact receipt in the spoken response. |
| [07.06 Framework implementation](<../Revision Library/AI Engineering/07 Durable Agents/07.06 - AI Engineering - Framework implementation.md>) | Recast | Keep the plain workflow versus graph table. Replace install commands and the function with a pause, expiry and recovery timeline. |
| [08.01 GraphRAG](<../Revision Library/AI Engineering/08 Advanced Integrations/08.01 - AI Engineering - GraphRAG.md>) | Sharpen | Remove the replay command. Ask whether a two-record join would solve the lamp question just as well. Keep the source withdrawal. |
| [08.02 A2A protocol](<../Revision Library/AI Engineering/08 Advanced Integrations/08.02 - AI Engineering - A2A protocol.md>) | Recast | Present the agent card in three plain fields. Use the three tasks as event cards. Ask which artifact is still eligible to use. |
| [08.03 Computer use](<../Revision Library/AI Engineering/08 Advanced Integrations/08.03 - AI Engineering - Computer use.md>) | Recast | Replace download and browser instructions with consecutive screen descriptions. Preserve the order 42 → 43 → 42 trap and the missing exception. |

## Checks and limits

- The current source coverage check passed for all 160 rows and all four negative controls. The archive matched its 25 sources. Existing rendered-site tests passed 104/104 using the prior local build. The Perceptrons site checker passed for its 164-page scope.
- The local Chrome article check passed at 320 and 1,280 pixels for 59 pages, 58 answer panels, 43 tables and 20 code blocks. The existing local screen test passed seven checks. Both Chrome checks initially failed to launch correctly inside the sandbox and passed when rerun with isolated profiles outside it. There was no new website build or public deployment for this review.
- Spot checks included 16 fixes minus six losses over 200 cases, the three provider charges, the continuous capacity and burst calculations, the two-query ranking means, the reasoning-effort totals and the six-charge invoice. The main risks found were missing inputs and ambiguous interpretation. Technical test counts do not measure recall or interview performance.
- No new simulation was created. For the next edit, use a simple acceptance test on each direct route. Can a reader identify the decision, make it from the visible facts, check the reasoning, change one input and explain the trade-off aloud without opening a terminal?
