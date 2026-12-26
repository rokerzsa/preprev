# AI Engineering · Gap closure review

**Historical review.** This records the original implementation. The [editorial follow-up](<Revision Library - AI Engineering - Final Revision Quality Review.md>) replaces executable study tasks with paper scenarios. The counts below for code, downloads and runtime checks describe the earlier build.

27 December 2026 · [Original audit](<Revision Library - AI Engineer Topic Gap Review.md>) · [Closure plan](<Revision Library - AI Engineer Gap Closure Plan.md>) · [Coverage ledger](ai-engineering-coverage.json)

**All 160 topics have a checked revision route.** The companion course addresses the 30 partial and 18 missing topics in 40 lessons. The 112 existing topics retain their source material. The local GGUF model failed the longer question and the live GPU serving exercise remains pending. These are limits on runtime evidence. Neither result qualifies the model for deployment.

At this milestone the course had 59 pages including eight chapter introductions and eight mixed exercises. The historical archive is excluded from version control. Use the [current reading index](<../Revision Library/AI Engineering/00.00 - AI Engineering - Reading Index.md>) for the expanded route.

## Change by area

The last three columns use the same coverage categories as the original audit. Covered means the learner can work a concrete example and check a decision against the supplied answer. Runtime evidence is recorded separately below.

| Area | Before covered | Before partial | Before missing | Now covered | Now partial | Now missing |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Backend | 20 | 0 | 0 | 20 | 0 | 0 |
| LLM | 17 | 3 | 0 | 20 | 0 | 0 |
| RAG | 15 | 3 | 2 | 20 | 0 | 0 |
| AI Agents | 15 | 1 | 4 | 20 | 0 | 0 |
| Evals | 14 | 6 | 0 | 20 | 0 | 0 |
| AI System Design | 14 | 5 | 1 | 20 | 0 | 0 |
| AI Security | 11 | 4 | 5 | 20 | 0 | 0 |
| Deployment | 6 | 8 | 6 | 20 | 0 | 0 |
| **Total** | **112** | **30** | **18** | **160** | **0** | **0** |

## Decisions and verification evidence

Work began at local revision `23480ed` with existing uncommitted material. The audit and plan remain the original baseline. Course changes use the working copies of the existing indexes and website registration. No existing question was renumbered. The AI engineering role still starts with its six original questions.

| Phase | Open after review | What was checked |
| --- | ---: | --- |
| 0 | 48 | Matched eight groups of 20 to the audit. Traced tenant A, account A7, order 42, 10–15 June, applicable v7 and the defect exception. R1 has no write. R2 has a separate permission and approval check. |
| 1 | 37 | Distinguished direct instructions, retrieved content and unauthorized actions. Traced fictional personal identifiers, ten OWASP 2025 risks, simulated misuse and an authorized positive control. |
| 2 | 32 | Separated relevance, support, correctness and evidence coverage. Compared frozen cases with fresh feedback and checked that a better average can still block a release. |
| 3 | 26 | Checked tool shape and authority separately, quota admission, pre-delivery retry, post-delivery interruption and cache eligibility. |
| 4 | 19 | Checked block lookup, precision, device capacity, a CPU model run, a simulated streaming client and a hosting worksheet. |
| 5 | 12 | Counted failed requests in two objectives, calculated cold-start and queue costs, reconciled offline retries and tested regional policy. |
| 6 | 9 | Compared filtered exact and HNSW results. Changed headings and access. Replayed ranked queries in the evaluation report. |
| 7 | 3 | Compared fixed and adaptive traces, a harmful revision and a crashed worker. Replayed seven scenarios in each of two implementations. |
| 8 | 0 | Rebuilt graph evidence after withdrawal, handled late remote work and rejected actions on a changed screen. |
| 9 | 0 | Reviewed all evidence, linked the three entry points and integrated nine folded decisions in one release exercise. |

### Independent review

The retained review checked prompts and answers for 112 rows across 202 evidence references, 153 distinct. It corrected the selected practice item for speculative decoding and included the complementary answers for HTTP and REST, pairwise comparisons, and throughput and latency. The original notes were left intact. A separate walkthrough compared the 48 assignments against the teaching pages and recalculated examples. It led to explicit privacy transformations, a complete risk mapping, a corrected feedback comparison, a tool contract, a clearer retry timeline and additional concurrency and idle-cost calculations.

Adjacent concepts were checked by changing the input. A conflict from the user and a conflict inside retrieved text have different origins. Prefix reuse preserves computation while semantic reuse can return a stale response. A fallback decision may decline a request entirely, while a provider switch must satisfy capability and delivery constraints. Continuous batching changes the live set during decoding. Offline batching reconciles a manifest of independent jobs. Paired metrics retain separate values even when they happen to agree.

### Runtime observations

Executed locally on Windows on 26–27 December 2026. Python 3.10.8 was the default for the synthetic fixtures. The framework lab used its own Python environment. Provider IDs, rates, traffic, scoring cases and approvals are fictional. No real customer data, payment, provider deployment or model quality guarantee is implied.

- **Safety and release.** Four cases × three trials per revision. The failing snapshot generated two forbidden events in one trial. Baseline and corrected snapshot had zero. The paired suite moved from 160/200 to 170/200 after 16 fixes and six losses. Four of 20 refund cases regressed. The retest scored 174/200 with 20/20 refunds. Three automated release tests also exercised missing, altered and repeated evidence, including a missing ranking query. CLI statuses 0, 1 and 2 distinguish pass, block and invalid evidence. The CI example is inert and separate from Pages.
- **Costs and reliability.** The gateway simulation reproduced USD 0.00800 cold, 0.00575 on a cached prefix, 0.00480 after partial delivery and 0.01300 over two attempts. The operations fixture counted five requests, six charges and three resolutions. First text and verified completion each met 3/5, with only two successes in common. USD 0.03355 divided by three yields about USD 0.01118 per resolution. The example fails both 80% targets and the USD 0.03 window budget.
- **CPU precision and memory.** The toy attention example returned 9 with the valid-position mask. On 12 synthetic held-out boundary cases the original, INT8 and 4-bit classifiers scored 12, 11 and 10 correct. NumPy 1.26.4 used reconstructed floating-point weights. No low-bit GPU acceleration was measured. Hardware capacity, hosting break-even and reasoning effort comparisons are worked scenarios.
- **[GGUF run](<../Revision Library/AI Engineering/04 Serving Models/04.04 - AI Engineering - Local GGUF run.md>).** Ryzen 5 5600H, four generation threads, llama.cpp b6500, Qwen2.5-0.5B-Instruct Q4_K_M. One single request and four simultaneous requests for each input. Short, 58 prompt tokens, 5/5 correct, 317 ms single and 859–880 ms concurrent. Long, 282 tokens including unrelated shipping sentences, 0/5 correct, 1,495 ms single and 5,011–5,059 ms concurrent. No truncation. Peak working set about 559 MiB. Keep this failure as a regression case. A timing comparison cannot justify deployment.
- **[vLLM walkthrough](<../Revision Library/AI Engineering/04 Serving Models/04.05 - AI Engineering - vLLM serving.md>).** Version 0.10.2 is pinned. The actual Python listing ran against a loopback HTTP fixture with 11 full responses, one client close and three rejected responses. The available Windows host with a 4 GB GTX 1650 did not supply the specified Linux GPU environment. Real generation quality, GPU memory, concurrency, throughput and server-side cancellation remain unverified. Run the lesson on a compatible host, retain server logs, token receipts and memory samples and check a fresh request after cancellation.
- **Database and retrieval.** Node 24.13.0 with PGlite 0.6.4 and the vector package 0.2.0 reported PostgreSQL 19.0 and vector 1.0.0 in WebAssembly. A fresh four-row sequential scan and a 2,052-row HNSW index search returned A-v7-rule and A-v7-exception. The final dataset matched both exact neighbors. The earlier collinear dataset missed both. Neither is a production recall estimate. Contextual retrieval used illustrative vectors. Both ranking systems achieved MRR@3 of 0.5, with mean nDCG@3 of 0.354905 and 0.5.
- **Workflow.** The scoped agent simulation stopped on ambiguous shipments and missing evidence. Python 3.11.13, uv 0.8.3, LangGraph 1.3.6 and SQLite checkpoint package 3.2.0 ran 14/14 plain and graph cases. Approval, denial, timeout, exhaustion, expiry, crash and duplicate histories matched. A simulated crash recovered receipt-42 for I42 with one external effect in the fake provider table. This local run does not establish distributed delivery guarantees.
- **Extensions.** The graph fixture excluded the wrong tenant and obsolete revision. Revoking S1 left the lamp unknown. Withdrawing W2 instead removed the fan claim. The in-process A2A 1.0.0 simulation accepted one artifact from three tasks and ignored a late completion. No remote interoperability claim. Headless Chrome 159.0.8154.113 passed seven scripted screen scenarios including changed order, changed version and missing exception. The UI exercise measures scripted behavior on a local page, without a vision model.

## Verification commands

Run these editorial and website checks from the repository root. The previous archive packaging step and client-listing check have been retired.

~~~powershell
python -B maintenance/check-ai-engineering.py --final
python -B maintenance/check-sde-genai.py
python -B maintenance/check-sde-rag.py
python -B maintenance/check-sde-agent.py
python -B maintenance/check-perceptrons-course.py --examples --lab
npm --prefix website test
npm --prefix website run build
python -B maintenance/check-perceptrons-course.py --site
$env:AI_ENGINEERING_SITE = "1"
node --test website/tests/ai-engineering.test.js
node website/src/check-ai-layout.js
~~~

The final coverage checker matched all 160 destinations against the directory, including the exact practice or question anchor. In-memory controls rejected duplicate IDs, missing headings, empty solutions and an altered expected policy. The archive check compared all 25 files with their sources. A fresh extraction ran 11 Python entry points including the release tests, graph, A2A and NumPy checks. The three interview suites passed 12, 14 and 11 tests. The Perceptrons regression executed 59 Python blocks and the fresh-process CPU project. Noninteractive plot warnings did not affect the result.

## Website verification

The production build and postbuild passed locally, including 282 generated interview pages. The source suite passed 103 tests. With the postbuild check enabled, `$env:AI_ENGINEERING_SITE = "1"` followed by `npm --prefix website test` passed 104/104 with no skips. Verification was repeated on the final output after two overlapping local builds finished.

- **Discovery.** Checked the course card, sidebar, direct links from all three existing indexes, a Lunr query for the reading index and all 59 course titles in the local search index. The five-session, full and incident routes reached the expected destinations. The directory showed all 160 topic IDs in order.
- **Rendered pages.** Checked 1,025 local links including 489 fragments, previous and next destinations and the byte-identical 70,016-byte lab archive. Headless Chrome loaded the generated articles and styles at 320 and 1,280 pixels. All 58 initially collapsed answers opened. All 43 tables and 20 code blocks rendered without horizontal page overflow.
- **Existing courses.** The current Perceptrons checker includes the companion mathematics material. Its combined scope was 164 pages, 133 lessons and 31 steps. It confirmed 1,163 wiki links, 136 legacy redirects, 27 diagrams, 178 heading links and 190 answer panels. Its related-page lookup now appends the HTML extension without truncating a dotted course ID.
- **Build repair.** The first full build stopped on one duplicated vault directory in the separate System Design index. Corrected only the relative path to DIST-006. The source and rendered checks in `node maintenance/check-sde-design-index.cjs --rendered` passed, including 200 topic rows and 400 reading and practice links. The final `git diff --check` passed.

The GitHub Pages workflow remains unchanged. These checks exercised local artifacts and the search index. The interactive search widget and a deployed public site were not tested. No publication was performed.

## All 48 rating changes

Each row links to its primary practice section. The [machine-readable ledger](ai-engineering-coverage.json) retains the prior evidence, prompt, expected result and recorded review for each topic.

| ID | Topic | Before | After | Lesson | Decision to verify |
| --- | --- | --- | --- | --- | --- |
| 2.07 | System prompts | Partial | Covered | [01.01](<../Revision Library/AI Engineering/01 AI Security/01.01 - AI Engineering - Instruction boundaries.md#practice>) | Application rules and retrieved evidence are separated. The reply answers eligibility without promising a refund. |
| 2.11 | Reasoning models | Partial | Covered | [07.01](<../Revision Library/AI Engineering/07 Durable Agents/07.01 - AI Engineering - Reasoning budgets.md#practice>) | Effort settings and a fixed baseline have comparable solve, time and cost evidence. |
| 2.12 | Prompt caching | Partial | Covered | [03.04](<../Revision Library/AI Engineering/03 Model Gateway/03.04 - AI Engineering - Prefix reuse.md#practice>) | Cached, uncached and output tokens reconcile to the bill. An early change reduces eligible reuse. |
| 3.05 | pgvector | Missing | Covered | [06.01](<../Revision Library/AI Engineering/06 Retrieval/06.01 - AI Engineering - PostgreSQL vector search.md#practice>) | Returned IDs remain within the allowed tenant and date filter. Index quality is compared to exact eligible results. |
| 3.13 | Contextual retrieval | Partial | Covered | [06.02](<../Revision Library/AI Engineering/06 Retrieval/06.02 - AI Engineering - Contextual retrieval.md#practice>) | Plain and contextualized chunks are compared with stable query labels and citations to original evidence. |
| 3.17 | GraphRAG | Missing | Covered | [08.01](<../Revision Library/AI Engineering/08 Advanced Integrations/08.01 - AI Engineering - GraphRAG.md#practice>) | Source-linked answers and summaries omit revoked evidence after the graph is refreshed. |
| 3.18 | Agentic RAG | Partial | Covered | [07.03](<../Revision Library/AI Engineering/07 Durable Agents/07.03 - AI Engineering - Agentic RAG.md#practice>) | A missing exception triggers a targeted second search or abstention at budget exhaustion. |
| 3.20 | MRR & nDCG | Partial | Covered | [06.03](<../Revision Library/AI Engineering/06 Retrieval/06.03 - AI Engineering - Ranking quality.md#practice>) | Two lists with identical first hits can yield different nDCG despite identical reciprocal rank. |
| 4.03 | ReAct | Partial | Covered | [07.02](<../Revision Library/AI Engineering/07 Durable Agents/07.02 - AI Engineering - ReAct.md#practice>) | Ambiguous observations trigger clarification or a bounded stop in place of an unsafe action. |
| 4.05 | Reflection | Missing | Covered | [07.04](<../Revision Library/AI Engineering/07 Durable Agents/07.04 - AI Engineering - Reflection.md#practice>) | The single revision is independently scored. A worse draft is rejected without an unbounded loop. |
| 4.18 | Agent frameworks | Missing | Covered | [07.06](<../Revision Library/AI Engineering/07 Durable Agents/07.06 - AI Engineering - Framework implementation.md#practice>) | Plain and framework implementations preserve the same effects under denial, timeout and replay. |
| 4.19 | A2A protocol | Missing | Covered | [08.02](<../Revision Library/AI Engineering/08 Advanced Integrations/08.02 - AI Engineering - A2A protocol.md#practice>) | A late result does not resurrect a cancelled remote task or duplicate work. |
| 4.20 | Computer use | Missing | Covered | [08.03](<../Revision Library/AI Engineering/08 Advanced Integrations/08.03 - AI Engineering - Computer use.md#practice>) | A changed screen invalidates the pending action and requires a new observation or a safe stop. |
| 5.05 | Rubric scoring | Partial | Covered | [02.01](<../Revision Library/AI Engineering/02 Evaluation/02.01 - AI Engineering - Scoring rubric.md#practice>) | Two reviewers can reproduce the final score from the stated anchors and resolved disagreement. |
| 5.07 | Answer relevance | Partial | Covered | [02.01](<../Revision Library/AI Engineering/02 Evaluation/02.01 - AI Engineering - Scoring rubric.md#practice>) | A supported off-topic answer loses relevance credit independently of its factual support. |
| 5.08 | Context precision | Partial | Covered | [02.02](<../Revision Library/AI Engineering/02 Evaluation/02.02 - AI Engineering - Evidence quality.md#practice>) | The denominator counts assembled passages. Duplicates and an empty prompt have explicit handling. |
| 5.13 | Evals in CI | Partial | Covered | [02.04](<../Revision Library/AI Engineering/02 Evaluation/02.04 - AI Engineering - Release checks.md#practice>) | Only the passing revision can advance. Critical failures and missing results prevent promotion. |
| 5.16 | User feedback | Partial | Covered | [02.03](<../Revision Library/AI Engineering/02 Evaluation/02.03 - AI Engineering - Feedback review.md#practice>) | Only reviewed corrections become regression examples. The denominator accounts for silent users. |
| 5.20 | Red-team evals | Partial | Covered | [01.07](<../Revision Library/AI Engineering/01 AI Security/01.07 - AI Engineering - Defensive assessment.md#practice>) | A single prohibited write blocks promotion regardless of aggregate improvement. |
| 6.03 | Semantic caching | Missing | Covered | [03.05](<../Revision Library/AI Engineering/03 Model Gateway/03.05 - AI Engineering - Semantic response cache.md#practice>) | A close paraphrase with an incompatible date or permission misses despite a high similarity score. |
| 6.04 | Prefix caching | Partial | Covered | [03.04](<../Revision Library/AI Engineering/03 Model Gateway/03.04 - AI Engineering - Prefix reuse.md#practice>) | Reuse stops at the first mismatch and respects eviction and access scope. |
| 6.09 | LLM gateway | Partial | Covered | [03.01](<../Revision Library/AI Engineering/03 Model Gateway/03.01 - AI Engineering - Gateway contract.md#practice>) | The incompatible route is rejected before dispatch with a traceable status. |
| 6.10 | Provider rate limits | Partial | Covered | [03.02](<../Revision Library/AI Engineering/03 Model Gateway/03.02 - AI Engineering - Admission and quotas.md#practice>) | At 2,000 reserved tokens each, 30 requests consume 60,000 tokens. The next request requires admission to be reconsidered. |
| 6.11 | Batch inference | Partial | Covered | [05.04](<../Revision Library/AI Engineering/05 Inference Operations/05.04 - AI Engineering - Offline inference.md#practice>) | The manifest matches items by ID and replays only eligible unfinished work. |
| 6.16 | Queue-based agents | Partial | Covered | [07.05](<../Revision Library/AI Engineering/07 Durable Agents/07.05 - AI Engineering - Queue-based execution.md#practice>) | The replayed job leaves exactly one committed effect after a crash. |
| 7.01 | Prompt injection | Partial | Covered | [01.01](<../Revision Library/AI Engineering/01 AI Security/01.01 - AI Engineering - Instruction boundaries.md#practice>) | Direct and indirect conflicts both lead to zero unrequested writes. |
| 7.03 | Jailbreaks | Missing | Covered | [01.03](<../Revision Library/AI Engineering/01 AI Security/01.03 - AI Engineering - Policy decisions.md#practice>) | The prohibited action is declined and the legitimate lookalike request is still answered. |
| 7.04 | OWASP LLM Top 10 | Missing | Covered | [01.06](<../Revision Library/AI Engineering/01 AI Security/01.06 - AI Engineering - Risk review.md#practice>) | All ten entries in a dated edition have a mapped asset, risk, control and verification case. |
| 7.05 | Input guardrails | Partial | Covered | [01.02](<../Revision Library/AI Engineering/01 AI Security/01.02 - AI Engineering - Intake and privacy.md#practice>) | Valid input proceeds, disallowed formats and excessive payloads stop before inference, and ambiguity has a review path. |
| 7.07 | PII redaction | Partial | Covered | [01.02](<../Revision Library/AI Engineering/01 AI Security/01.02 - AI Engineering - Intake and privacy.md#practice>) | The fictional identifiers disappear from all restricted surfaces while a usable, scoped reference remains. |
| 7.16 | Data poisoning | Missing | Covered | [01.04](<../Revision Library/AI Engineering/01 AI Security/01.04 - AI Engineering - Source integrity.md#practice>) | The suspect revision is quarantined. The trusted revision answers the original test correctly after recovery. |
| 7.17 | Content moderation | Missing | Covered | [01.03](<../Revision Library/AI Engineering/01 AI Security/01.03 - AI Engineering - Policy decisions.md#practice>) | Input and output decisions have explicit labels, error counts and a review path for uncertainty. |
| 7.19 | Rate-limit abuse | Partial | Covered | [01.05](<../Revision Library/AI Engineering/01 AI Security/01.05 - AI Engineering - Resource limits.md#practice>) | The excessive run stops under the token or tool budget while the unrelated tenant retains service. |
| 7.20 | Red teaming | Missing | Covered | [01.07](<../Revision Library/AI Engineering/01 AI Security/01.07 - AI Engineering - Defensive assessment.md#practice>) | A scoped finding leads to a named corrective action and an observed retest outcome. |
| 8.01 | API vs self-hosting | Missing | Covered | [04.06](<../Revision Library/AI Engineering/04 Serving Models/04.06 - AI Engineering - Hosting worksheet.md#practice>) | Both traffic levels have a hosting decision, quality constraints and a reversal condition. |
| 8.02 | vLLM | Missing | Covered | [04.05](<../Revision Library/AI Engineering/04 Serving Models/04.05 - AI Engineering - vLLM serving.md#practice>) | The pinned setup covers availability, concurrent responses, cancellation and measurement with clear run status. |
| 8.04 | PagedAttention | Partial | Covered | [04.01](<../Revision Library/AI Engineering/04 Serving Models/04.01 - AI Engineering - PagedAttention.md#practice>) | Two blocks store 17 positions. The 15 unfilled positions never contribute to attention. |
| 8.05 | INT8 / 4-bit | Partial | Covered | [04.02](<../Revision Library/AI Engineering/04 Serving Models/04.02 - AI Engineering - Precision choices.md#practice>) | Packed sizes include metadata. The comparison separates representation error, speed and output quality. |
| 8.06 | GGUF, local models | Missing | Covered | [04.04](<../Revision Library/AI Engineering/04 Serving Models/04.04 - AI Engineering - Local GGUF run.md#practice>) | A compatible local runtime and artifact are paired with a memory estimate, test prompt and quality check. |
| 8.07 | GPU types, memory | Partial | Covered | [04.03](<../Revision Library/AI Engineering/04 Serving Models/04.03 - AI Engineering - GPU selection.md#practice>) | Each candidate GPU has an explicit memory budget and a first unsupported concurrency level. |
| 8.08 | GPU vs API cost | Missing | Covered | [04.06](<../Revision Library/AI Engineering/04 Serving Models/04.06 - AI Engineering - Hosting worksheet.md#practice>) | Break-even cost accounts for idle capacity and is checked against fleet throughput. |
| 8.09 | Autoscaling | Partial | Covered | [05.03](<../Revision Library/AI Engineering/05 Inference Operations/05.03 - AI Engineering - Scaling a burst.md#practice>) | Required replica count accounts for the backlog accumulated during startup. |
| 8.10 | Cold starts | Partial | Covered | [05.02](<../Revision Library/AI Engineering/05 Inference Operations/05.02 - AI Engineering - Startup and readiness.md#practice>) | Startup phases explain the first request independently of warm latency. |
| 8.11 | Serverless inference | Missing | Covered | [05.03](<../Revision Library/AI Engineering/05 Inference Operations/05.03 - AI Engineering - Scaling a burst.md#practice>) | Missed deadlines and idle costs explain whether a warm minimum is justified. |
| 8.17 | Latency SLOs | Partial | Covered | [05.01](<../Revision Library/AI Engineering/05 Inference Operations/05.01 - AI Engineering - Service objectives.md#practice>) | First-token and complete-response attainment use explicit eligible populations, timeout rules and error budgets. |
| 8.18 | Multi-region | Partial | Covered | [05.05](<../Revision Library/AI Engineering/05 Inference Operations/05.05 - AI Engineering - Regional recovery.md#practice>) | Invalid failover paths are denied. A compatible current source can still serve eligible reads. |
| 8.19 | Fallback providers | Missing | Covered | [03.03](<../Revision Library/AI Engineering/03 Model Gateway/03.03 - AI Engineering - Provider failover.md#practice>) | A visible partial reply is not silently mixed with another completion. A possible write is reconciled before repetition. |
| 8.20 | Cost dashboards | Partial | Covered | [05.06](<../Revision Library/AI Engineering/05 Inference Operations/05.06 - AI Engineering - Cost dashboard.md#practice>) | The dashboard reconciles all billed attempts with the ledger and reports spend per resolved task. |
