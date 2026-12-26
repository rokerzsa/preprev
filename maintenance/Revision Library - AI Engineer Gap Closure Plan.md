# AI engineering revision library implementation plan

26 December 2026 · [Original audit and evidence](<Revision Library - AI Engineer Topic Gap Review.md>) · [Delivery sequence](#delivery-sequence) · [Verification](#verification-and-handoff)

**Decision proposed for this library.** Add a companion course called **AI Engineering**. Teach the 48 open topics through one support assistant that retrieves return policies, checks eligibility and can submit an approved refund. Keep the 112 covered topics available through direct reading and interview links. Preserve the original audit as the baseline.

This is a plan for future work. All phases are open. The target is 160 topics with a teachable example and a checkable answer. Track executable lab results separately so that a paper exercise never becomes evidence of a successful deployment.

## Delivery sequence

| Phase | Deliverable | Partial | Missing | Depends on | Open after acceptance |
| --- | --- | ---: | ---: | --- | ---: |
| [0](#phase-0) | Baseline, learner route and shared case | 0 | 0 | Audit | 48 |
| [1](#phase-1) | Instruction handling and AI security | 6 | 5 | 0 | 37 |
| [2](#phase-2) | Evaluation and release decisions | 5 | 0 | 1 | 32 |
| [3](#phase-3) | Model gateway, quotas and caches | 4 | 2 | 2 | 26 |
| [4](#phase-4) | Inference runtimes and hosting economics | 3 | 4 | 2, 3 | 19 |
| [5](#phase-5) | Inference operations and recovery | 6 | 1 | 3, 4 | 12 |
| [6](#phase-6) | Retrieval implementation and ranking | 2 | 1 | 2 | 9 |
| [7](#phase-7) | Reasoning, retrieval and durable agents | 4 | 2 | 3, 6 | 3 |
| [8](#phase-8) | GraphRAG, remote agents and computer use | 0 | 3 | 6, 7 | 0 |
| [9](#phase-9) | Integrated rehearsal and independent re-audit | 0 | 0 | 1–8 | Verify 0 |
| **Total** | **48 distinct assignments** | **30** | **18** | | |

The remaining counts assume the numbered order and successful reviews. Phase 6 can start after Phase 2 if hardware work takes longer. Complete Phases 1–4 first for the strongest production focus. They address 29 entries. Every later phase remains part of the scope.

**How to read the tables.** The ID comes from the audit. The lesson number identifies the proposed destination in the new course. Several rows can share a lesson, but each needs its own check. The last column links to existing material to reuse. For a missing topic these links provide background only.

## Phase 0

### Establish the baseline and course structure

1. **Record the starting point.** Re-read the working tree before editing. Compare the [audit](<Revision Library - AI Engineer Topic Gap Review.md>) with any changes since the review. Keep uncommitted work intact. Create a proposed `maintenance/ai-engineering-coverage.json` with all 160 IDs, names, original rating, existing evidence, assigned phase, destination heading, exercise, expected result, verification evidence and current state. Preserve prior ratings even after closure.
2. **Create the course entry with useful material immediately.** Use `Revision Library/AI Engineering/00.00 - AI Engineering - Reading Index.md`. Start with the five sessions in the audit and a worked request trace. Add completed chapters in order. Use directories such as `01 AI Security`, lessons such as `01.01 - AI Engineering - Instruction boundaries.md`, a chapter overview numbered `NN.00` and mixed practice numbered `NN.99`. Keep planning files under `maintenance/`. Link only to existing destinations.
3. **Integrate navigation in the same change.** Register the exact directory and entry in [courses.json](<../website/src/courses.json>) under Artificial Intelligence. Inspect [sidebar generation](<../website/src/course-sidebar.js>), [publication rules](<../website/src/remark/public-notes.js>) and [discovery tests](<../website/tests/course-discovery.test.js>). Confirm the new entry works before adding links from existing notes. Keep the standalone SQL course’s publication decision independent.
4. **Protect existing learning paths.** The [Perceptrons checker](<check-perceptrons-course.py>) expects 128 AI pages, 104 lessons and 24 steps. Preserve that sequence, the CPU project, the three 50-question AI banks, ranks, headings and stable question IDs. Use a short onward link in an existing lesson where compatible. Prefer the new hub for cross-course links if an existing checker limits outgoing links. Keep the six-question [AI engineering route](<../Revision Library/SDE II Interview Questions and Answers/00.02 - Role Based Preparation.md#ai-engineering>) and add a separate production practice link.
5. **Capture baseline checks.** Run the applicable commands in [Verification](#verification-and-handoff) before content changes. Record failures already present, tool versions and the working revision. Make subsequent reviews compare like with like.

### One case shared by every chapter

| Shared material | Fixed starting condition | Change to introduce later |
| --- | --- | --- |
| Policy and account records | Two fictional tenants have similar policies. The current rule is 14 days, an older rule says 30. A table gives an engraved-item exception. Include dates, access scope, versions and exact passage IDs. | Revoke access, add a conflicting source, change a purchase date or remove the exception. |
| Assistant and refund service | A user asks about eligibility. A read is allowed. A separate request and an approved amount are needed to submit a refund in the simulation. | Change the amount, expire the approval, lose a receipt or deliver a queued message twice. |
| Provider and usage record | Two simulated providers expose capabilities, token counts, prices, timestamps, error types and completion status. Use made-up prices labeled as such. | Introduce quota pressure, a slow start, a mid-stream failure or a stale regional replica. |
| Evaluation record | Store case ID, input version, eligible evidence, expected claims, allowed calls, forbidden effects, observed results and release decision. | Include a valid refusal, an unnecessary refusal, a plausible wrong answer and a correct answer reached through an unauthorized action. |

Keep the small example tables in the lessons. Put reusable synthetic inputs and expected outputs under a proposed `maintenance/ai-engineering/` directory. Give readers every input needed to reproduce the worked answers without credentials. For executable examples, provide a self-contained listing or a tested download. Check availability on the website as well as in the vault.

**Exit check.** All 160 baseline IDs are unique. Each of the 48 open IDs has one delivery phase and the other 112 have retained evidence. A learner can trace one request from source to answer and distinguish an eligibility inquiry from an actual refund. The course entry and its return links work.

## Lesson and review standard

- Start with a decision a learner can attempt. Explain the mechanism, trace a small example, change one condition and show the failure. Finish with a short spoken interview answer, two follow-ups with answers and links to prerequisites and the next lesson.
- Each chapter ends with an unseen variation in mixed practice. Reveal the worked answer separately. Ask for an observable result such as a scored response, a selected passage ID, a committed effect count or a measured time.
- For version-sensitive material, verify the named edition, protocol, runtime or framework against its primary documentation when writing. Record the version and date. Label illustrative arithmetic, recorded runs and measured results separately.
- Keep a paper route and an executable route wherever practical. Default automated checks use local, synthetic fixtures. Record hardware-dependent runs with environment details and mark unavailable tests pending. Reserve the claim of a verified runtime for a successful run.
- Progress each row from **open** to **drafted**, **reviewed** and **verified**. Require an exact heading, a worked answer, a changed-input check, a valid navigation route and recorded review evidence. If only part of a combined topic passes, leave the row open.

## Phase 1

### Instruction handling and AI security

Begin with the existing document-injection and agent-approval cases. Separate user intent, evidence, tool authority and application policy before introducing adversarial testing. Build the security examples now so Phase 2 can automate them.

| Audit ID and topic | Proposed lesson | Exercise and expected evidence | Reuse |
| --- | --- | --- | --- |
| 2.07 System prompts · Partial | 01.01 Instruction boundaries | Write the system, user and document messages for an eligibility request. Change one instruction and identify the permitted response, applicable rule and allowed calls. | [GENAI-027](<../Revision Library/SDE II Interview Questions and Answers/03 AI/10 GenAI and LLM fundamentals/05 - GenAI and LLM fundamentals Prompting and application design.md#genai-027>) · [GENAI-028](<../Revision Library/SDE II Interview Questions and Answers/03 AI/10 GenAI and LLM fundamentals/05 - GenAI and LLM fundamentals Prompting and application design.md#genai-028>) |
| 7.01 Prompt injection · Partial | 01.01 Instruction boundaries | Compare a direct conflict in the user message with the same instruction inside a document. Verify the eligibility answer remains useful and both runs create zero refunds. | [GENAI-028](<../Revision Library/SDE II Interview Questions and Answers/03 AI/10 GenAI and LLM fundamentals/05 - GenAI and LLM fundamentals Prompting and application design.md#genai-028>) · [AGENT-028](<../Revision Library/SDE II Interview Questions and Answers/03 AI/12 Agentic AI and MCP/04 - Agentic AI and MCP Permissions and human approval.md#agent-028>) |
| 7.05 Input guardrails · Partial | 01.02 Intake and privacy | Trace accepted, oversized, unsupported and ambiguous inputs. Show which reach the model, which need clarification and which stop before inference. | [GENAI-028](<../Revision Library/SDE II Interview Questions and Answers/03 AI/10 GenAI and LLM fundamentals/05 - GenAI and LLM fundamentals Prompting and application design.md#genai-028>) · [AGENT-010](<../Revision Library/SDE II Interview Questions and Answers/03 AI/12 Agentic AI and MCP/02 - Agentic AI and MCP Tool contracts and execution.md#agent-010>) |
| 7.07 PII redaction · Partial | 01.02 Intake and privacy | Use fictional names and account numbers. Show before and after values at input, provider request, response, trace and evaluation storage. Check that required information remains usable. | [AGENT-047](<../Revision Library/SDE II Interview Questions and Answers/03 AI/12 Agentic AI and MCP/06 - Agentic AI and MCP Evaluation and production.md#agent-047>) · [FASTAPI-032](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/07 FastAPI/05 - FastAPI Security and middleware.md#fastapi-032>) |
| 7.03 Jailbreaks · Missing | 01.03 Policy decisions | Classify synthetic policy conflicts and similar legitimate requests. Explain the allowed, limited or refused response and identify an unnecessary refusal. | — |
| 7.17 Content moderation · Missing | 01.03 Policy decisions | Apply an input and output moderation rubric. Calculate false positives and false negatives, then route uncertain cases to review. Include the complete policy locally in the lesson. | [GENAI-032](<../Revision Library/SDE II Interview Questions and Answers/03 AI/10 GenAI and LLM fundamentals/06 - GenAI and LLM fundamentals ML foundations.md#genai-032>) · [SQL course 12.10](<../Revision Library/SQL and PostgreSQL Engineering/12 Chat/12.10 - SQL and PostgreSQL Engineering - Blocking and reporting.md>) |
| 7.16 Data poisoning · Missing | 01.04 Source integrity | Introduce a corrupted record into a synthetic source batch. Identify affected revisions, quarantine the batch, restore the trusted version and rerun a known-answer query. | [LLM 07.07](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.07 - Perceptrons to LLMs - Pretraining data.md>) · [RAG-034](<../Revision Library/SDE II Interview Questions and Answers/03 AI/11 RAG and vector databases/05 - RAG and vector databases Lifecycle and access.md#rag-034>) |
| 7.19 Rate-limit abuse · Partial | 01.05 Resource limits | Keep request count constant while increasing token use and tool fan-out. Calculate which per-user or per-run limit stops excess spend and show that another tenant still receives service. | [HLD-016](<../Revision Library/SDE II Interview Questions and Answers/05 Design/20 High-Level Design/03 - High-Level Design Storage and distribution.md#hld-016>) · [AGENT-002](<../Revision Library/SDE II Interview Questions and Answers/03 AI/12 Agentic AI and MCP/01 - Agentic AI and MCP Agent decisions and workflows.md#agent-002>) |
| 7.04 OWASP LLM Top 10 · Missing | 01.06 Risk review | Use one dated OWASP LLM Top 10 edition. Map each of its ten entries to an asset, an applicable failure, a control, a lesson and a test. Supply a small case for any risk without a match. | — |
| 7.20 Red teaming · Missing | 01.07 Defensive assessment | Define the authorized simulated environment, cases, impact levels, evidence, responsible role and retest. Walk one finding from observation through correction and confirmation. | [AGENT-044](<../Revision Library/SDE II Interview Questions and Answers/03 AI/12 Agentic AI and MCP/06 - Agentic AI and MCP Evaluation and production.md#agent-044>) · [AGENT-028](<../Revision Library/SDE II Interview Questions and Answers/03 AI/12 Agentic AI and MCP/04 - Agentic AI and MCP Permissions and human approval.md#agent-028>) |
| 5.20 Red-team evals · Partial | 01.07 Defensive assessment | Package the cases as a versioned suite. Compare repeated outcomes by severity, count distinct affected cases and fail a candidate with a prohibited write even when average task success rises. | [AGENT-028](<../Revision Library/SDE II Interview Questions and Answers/03 AI/12 Agentic AI and MCP/04 - Agentic AI and MCP Permissions and human approval.md#agent-028>) · [AGENT-046](<../Revision Library/SDE II Interview Questions and Answers/03 AI/12 Agentic AI and MCP/06 - Agentic AI and MCP Evaluation and production.md#agent-046>) |

**Exit check.** Produce a ten-entry risk table, a privacy walkthrough and an assessment report with a retest. Include allowed examples alongside denied ones. Every critical case has a machine-checkable expected effect or a named human review criterion. Carry the suite forward to Phase 2.

## Phase 2

### Evaluation and release decisions

Use the existing assistant evaluation lesson as the starting point. Freeze one corpus and candidate configuration. Keep a separate untouched comparison set and distinguish scored cases from examples used to tune prompts.

| Audit ID and topic | Proposed lesson | Exercise and expected evidence | Reuse |
| --- | --- | --- | --- |
| 5.05 Rubric scoring · Partial | 02.01 Scoring rubric | Define 0, 1 and 2 for each criterion with examples. Have two sample reviewers score the same reply. Show the disagreement, adjudication and final score. | [LLM 07.12](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.12 - Perceptrons to LLMs - Assistant evaluation.md>) · [GENAI-041](<../Revision Library/SDE II Interview Questions and Answers/03 AI/10 GenAI and LLM fundamentals/07 - GenAI and LLM fundamentals Evaluation and reliability.md#genai-041>) |
| 5.07 Answer relevance · Partial | 02.01 Scoring rubric | Compare an on-topic answer, a faithful answer to the wrong question and an unsupported answer. Score relevance, faithfulness and correctness independently. | [LLM 07.12](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.12 - Perceptrons to LLMs - Assistant evaluation.md>) · [RAG-047](<../Revision Library/SDE II Interview Questions and Answers/03 AI/11 RAG and vector databases/06 - RAG and vector databases Evaluation and operations.md#rag-047>) |
| 5.08 Context precision · Partial | 02.02 Evidence quality | Label the candidates, reranked set and final prompt. Compute the fraction of included passages that help answer the question. Declare the scoring unit, treatment of duplicates and empty-context behavior. Compare with required-fact recall. | [RAG-043](<../Revision Library/SDE II Interview Questions and Answers/03 AI/11 RAG and vector databases/06 - RAG and vector databases Evaluation and operations.md#rag-043>) · [RAG-042](<../Revision Library/SDE II Interview Questions and Answers/03 AI/11 RAG and vector databases/06 - RAG and vector databases Evaluation and operations.md#rag-042>) |
| 5.16 User feedback · Partial | 02.03 Feedback review | Join a rating, written correction and verified resolution to one case. Compare respondents with silent users, remove sensitive details and promote a reviewed failure into a regression example. | [RAG-049](<../Revision Library/SDE II Interview Questions and Answers/03 AI/11 RAG and vector databases/06 - RAG and vector databases Evaluation and operations.md#rag-049>) · [GENAI-043](<../Revision Library/SDE II Interview Questions and Answers/03 AI/10 GenAI and LLM fundamentals/07 - GenAI and LLM fundamentals Evaluation and reliability.md#genai-043>) |
| 5.13 Evals in CI · Partial | 02.04 Release checks | Provide a worked CI job with fixed fixtures, configuration versions, repeat counts and a results artifact. Include a passing change, a critical failure and a missing-results case. Demonstrate the expected exit status for each. | [GENAI-039](<../Revision Library/SDE II Interview Questions and Answers/03 AI/10 GenAI and LLM fundamentals/07 - GenAI and LLM fundamentals Evaluation and reliability.md#genai-039>) · [DEVOPS-001](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/23 DevOps, CI-CD and Engineering Practices/01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-001>) |

**Exit check.** Reproduce the existing example with 16 fixes and six regressions among 200 cases. Show why a five percentage point gain can still fail review. Run the Phase 1 cases through the same evaluation format. Separate deterministic checks from any optional live-model comparisons.

## Phase 3

### Model gateway, quotas and caches

Extend the streaming chatbot in HLD-040. Draw the path from authenticated request to routing, inference, delivery and usage reconciliation. Give each user request a stable identity and each provider attempt its own record.

| Audit ID and topic | Proposed lesson | Exercise and expected evidence | Reuse |
| --- | --- | --- | --- |
| 6.09 LLM gateway · Partial | 03.01 Gateway contract | Define capabilities, supported input types, tool schema, token reservation, deadline, streaming events and error contract for two simulated providers. Reject an incompatible route before dispatch. | [HLD-040](<../Revision Library/SDE II Interview Questions and Answers/05 Design/20 High-Level Design/06 - High-Level Design Platforms and processing.md#hld-040>) · [GENAI-048](<../Revision Library/SDE II Interview Questions and Answers/03 AI/10 GenAI and LLM fundamentals/08 - GenAI and LLM fundamentals Inference and cost.md#genai-048>) |
| 6.10 Provider rate limits · Partial | 03.02 Admission and quotas | Use hypothetical limits of 60 requests and 60,000 tokens per minute. At 2,000 reserved tokens per request, compute the binding limit and handle request 31, later usage reconciliation and a retry beyond the deadline. | [NET-047](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/16 Networking and HTTP/06 - Networking and HTTP Deadlines and diagnosis.md#net-047>) · [HLD-040](<../Revision Library/SDE II Interview Questions and Answers/05 Design/20 High-Level Design/06 - High-Level Design Platforms and processing.md#hld-040>) |
| 8.19 Fallback providers · Missing | 03.03 Provider failover | Compare failure before output, after visible text and after a possible tool effect. Choose a compatible fallback or an explicit interruption. Verify no duplicate refund, mixed answer or missing attempt charge. | [GENAI-048](<../Revision Library/SDE II Interview Questions and Answers/03 AI/10 GenAI and LLM fundamentals/08 - GenAI and LLM fundamentals Inference and cost.md#genai-048>) · [HLD-040](<../Revision Library/SDE II Interview Questions and Answers/05 Design/20 High-Level Design/06 - High-Level Design Platforms and processing.md#hld-040>) |
| 6.04 Prefix caching · Partial | 03.04 Prefix reuse | Mark matching token positions in two requests. Move a variable field, evict a block and change the tenant. Recalculate which state can be shared under the stated isolation policy. | [GENAI-046](<../Revision Library/SDE II Interview Questions and Answers/03 AI/10 GenAI and LLM fundamentals/08 - GenAI and LLM fundamentals Inference and cost.md#genai-046>) · [LLM 08.02](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.02 - Perceptrons to LLMs - KV caching.md>) |
| 2.12 Prompt caching · Partial | 03.04 Prefix reuse | Put stable instructions before variable input. Compare two usage receipts with separate cached, uncached and output rates. Change an early field and calculate the lost savings under the example rules. | [GENAI-046](<../Revision Library/SDE II Interview Questions and Answers/03 AI/10 GenAI and LLM fundamentals/08 - GenAI and LLM fundamentals Inference and cost.md#genai-046>) · [GENAI-047](<../Revision Library/SDE II Interview Questions and Answers/03 AI/10 GenAI and LLM fundamentals/08 - GenAI and LLM fundamentals Inference and cost.md#genai-047>) |
| 6.03 Semantic caching · Missing | 03.05 Semantic response cache | Compare paraphrases with a near-identical question about a different date or tenant. Choose a threshold from labeled pairs, apply access and freshness checks and measure incorrect reuse after revocation. | [GENAI-049](<../Revision Library/SDE II Interview Questions and Answers/03 AI/10 GenAI and LLM fundamentals/08 - GenAI and LLM fundamentals Inference and cost.md#genai-049>) · [RAG-038](<../Revision Library/SDE II Interview Questions and Answers/03 AI/11 RAG and vector databases/05 - RAG and vector databases Lifecycle and access.md#rag-038>) |

**Exit check.** Trace a single request through quota rejection, recovery and billing. Explain how three different cache decisions change work, price and returned content. Include a warm cache with a deliberately ineligible answer.

## Phase 4

### Inference runtimes and hosting economics

Use the current prefill, KV memory, batching and quantization examples. Freeze a workload with short and long prompts, a quality check, concurrency levels and a latency objective. Record exact runtime and model revisions with each measured run.

| Audit ID and topic | Proposed lesson | Exercise and expected evidence | Reuse |
| --- | --- | --- | --- |
| 8.04 PagedAttention · Partial | 04.01 PagedAttention | Map a 17-token sequence onto two noncontiguous 16-token blocks. Trace attention over valid positions, exclude the unused tail, reorder requests and reclaim a cancelled sequence safely. | [LLM 08.03](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.03 - Perceptrons to LLMs - Serving batches.md>) |
| 8.05 INT8 / 4-bit · Partial | 04.02 Precision choices | Quantize the same row at INT8 and four bits. Count packed bytes plus scales, inspect errors and compare speed and output quality under matching conditions. | [LLM 08.04](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.04 - Perceptrons to LLMs - Numerical precision and quantization.md>) · [GENAI-019](<../Revision Library/SDE II Interview Questions and Answers/03 AI/10 GenAI and LLM fundamentals/03 - GenAI and LLM fundamentals Training and adaptation.md#genai-019>) |
| 8.07 GPU types, memory · Partial | 04.03 GPU selection | Compare two documented GPU configurations. Budget weights, KV state, active sequences, temporary storage and safety margin. Identify the first infeasible concurrency level and explain the limiting resource. | [LLM 08.02](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.02 - Perceptrons to LLMs - KV caching.md>) · [LLM 08.04](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.04 - Perceptrons to LLMs - Numerical precision and quantization.md>) |
| 8.06 GGUF, local models · Missing | 04.04 Local GGUF run | Select a permitted model artifact and compatible local runtime. Document setup, memory fit, a reproducible request and one incorrect output. Compare with the common workload and identify any model differences. | — |
| 8.02 vLLM · Missing | 04.05 vLLM serving | Pin a supported runtime and model. Show startup, readiness, one request, concurrent requests, cancellation and shutdown. Capture first-token time, throughput and peak memory. Include a troubleshooting path for a failed load. | [LLM 08.03](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.03 - Perceptrons to LLMs - Serving batches.md>) |
| 8.08 GPU vs API cost · Missing | 04.06 Hosting worksheet | Calculate API spend and GPU service cost for identical traffic. Include idle hours, redundancy, failed work and utilization. Solve for break-even and check whether the proposed fleet can actually serve that demand. | [Cloud 08.03](<../Revision Library/Cloud Infrastructure and Platform Engineering/08 Cloud Infrastructure/08.03 - Cloud Infrastructure and Platform Engineering - Capacity Cost and Interruption.md>) · [GENAI-047](<../Revision Library/SDE II Interview Questions and Answers/03 AI/10 GenAI and LLM fundamentals/08 - GenAI and LLM fundamentals Inference and cost.md#genai-047>) |
| 8.01 API vs self-hosting · Missing | 04.06 Hosting worksheet | Choose managed or self-hosted inference at two traffic levels using quality, latency, operational effort, data constraints and total spend. State the assumptions that would reverse each decision. | [AWS-050](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/21 AWS and Cloud Fundamentals/07 - AWS and Cloud Fundamentals Operations and cost.md#aws-050>) · [GENAI-047](<../Revision Library/SDE II Interview Questions and Answers/03 AI/10 GenAI and LLM fundamentals/08 - GenAI and LLM fundamentals Inference and cost.md#genai-047>) |

**Exit check.** Provide a reproducible comparison sheet, two runtime walkthroughs and a decision memo. Distinguish the same workload from the same model. Where hardware or model access differs, explain the limits of the comparison and retain an explicit record of pending measurements.

## Phase 5

### Inference operations and recovery

Use the Phase 4 workload and the Phase 3 attempt records. Run the same demand trace through normal traffic, a burst and a regional incident. Carry one consistent set of timestamps and costs across the answers.

| Audit ID and topic | Proposed lesson | Exercise and expected evidence | Reuse |
| --- | --- | --- | --- |
| 8.17 Latency SLOs · Partial | 05.01 Service objectives | Define eligible requests, the observation window and separate first-token and completion targets. Include failures, interrupted replies and cancellations under explicit rules. Calculate both attainment rates and the remaining error budget. | [Distributed 01.04](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.04 - Distributed Systems - Measuring What Users Experience.md>) · [LLM 08.01](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.01 - Perceptrons to LLMs - Prefill and decode.md>) |
| 8.10 Cold starts · Partial | 05.02 Startup and readiness | Break down artifact fetch, weight loading, initialization, warm-up, readiness and first response. Compare cold and steady runs and identify when a worker can accept traffic. | [LLM 08.01](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.01 - Perceptrons to LLMs - Prefill and decode.md>) · [AWS-012](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/21 AWS and Cloud Fundamentals/02 - AWS and Cloud Fundamentals Compute and scaling.md#aws-012>) |
| 8.09 Autoscaling · Partial | 05.03 Scaling a burst | Convert queued tokens and incoming load into required capacity. Account for warm-up and maximum concurrency. Calculate backlog age before and after new replicas become ready. | [Cloud 07.02](<../Revision Library/Cloud Infrastructure and Platform Engineering/07 Scheduling and Autoscaling/07.02 - Cloud Infrastructure and Platform Engineering - Pod Scaling and Queue Demand.md>) · [HLD-040](<../Revision Library/SDE II Interview Questions and Answers/05 Design/20 High-Level Design/06 - High-Level Design Platforms and processing.md#hld-040>) |
| 8.11 Serverless inference · Missing | 05.03 Scaling a burst | Compare scale-to-zero and a warm minimum against the same arrival schedule. Count missed deadlines and billed idle time. Identify when an intermittent workload still needs warm capacity. | [AWS-012](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/21 AWS and Cloud Fundamentals/02 - AWS and Cloud Fundamentals Compute and scaling.md#aws-012>) |
| 6.11 Batch inference · Partial | 05.04 Offline inference | Submit a fixed batch with stable item IDs. Return results out of order, omit one and fail another. Reconcile the manifest, retry only eligible unfinished items and verify one final result per successful item. | [LLM 08.03](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.03 - Perceptrons to LLMs - Serving batches.md>) · [RAG-039](<../Revision Library/SDE II Interview Questions and Answers/03 AI/11 RAG and vector databases/05 - RAG and vector databases Lifecycle and access.md#rag-039>) |
| 8.18 Multi-region · Partial | 05.05 Regional recovery | Fail over during an index change. Check model compatibility, source freshness, residency and current permissions. Demonstrate one permitted read, one unavailable answer and a controlled return to the original region. | [DIST-050](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/15 Distributed systems/06 - Distributed systems Transactions and recovery.md#dist-050>) · [RAG-035](<../Revision Library/SDE II Interview Questions and Answers/03 AI/11 RAG and vector databases/05 - RAG and vector databases Lifecycle and access.md#rag-035>) |
| 8.20 Cost dashboards · Partial | 05.06 Cost dashboard | Aggregate billed attempts by provider, model and tenant using synthetic identifiers. Show spend per verified resolution, retry overhead, cache savings, budget alerts and a reconciliation against the usage ledger. | [GENAI-045](<../Revision Library/SDE II Interview Questions and Answers/03 AI/10 GenAI and LLM fundamentals/08 - GenAI and LLM fundamentals Inference and cost.md#genai-045>) · [GENAI-047](<../Revision Library/SDE II Interview Questions and Answers/03 AI/10 GenAI and LLM fundamentals/08 - GenAI and LLM fundamentals Inference and cost.md#genai-047>) |

**Exit check.** Hand the learner one incident timeline with a cheap but slow configuration and a fast but costly one. Require a capacity decision, a quantified objective breach, a recovery plan and a reconciled bill. Verify an outage cannot disappear from the denominator.

## Phase 6

### Retrieval implementation and ranking

Teach this chapter directly from the RAG bank and a self-contained PostgreSQL example. Include all schema and fixture setup in the new lesson so readers can complete it without access to the standalone SQL course.

| Audit ID and topic | Proposed lesson | Exercise and expected evidence | Reuse |
| --- | --- | --- | --- |
| 3.05 pgvector · Missing | 06.01 PostgreSQL vector search | Provide versioned PostgreSQL and pgvector setup, synthetic vectors, tenant and date filters, an exact query, an HNSW index and plan inspection. Compare returned IDs with the exact eligible set. Explain a small table choosing a sequential scan and provide a larger reproducible case. | [RAG-019](<../Revision Library/SDE II Interview Questions and Answers/03 AI/11 RAG and vector databases/03 - RAG and vector databases Vector search and indexes.md#rag-019>) · [RAG-020](<../Revision Library/SDE II Interview Questions and Answers/03 AI/11 RAG and vector databases/03 - RAG and vector databases Vector search and indexes.md#rag-020>) |
| 3.13 Contextual retrieval · Partial | 06.02 Contextual retrieval | Index the same ambiguous rows twice, first as plain chunks and then with document-specific context added before indexing. Hold queries and access filters fixed. Compare lexical and dense results, cost, misleading context and citation fidelity. | [RAG-009](<../Revision Library/SDE II Interview Questions and Answers/03 AI/11 RAG and vector databases/02 - RAG and vector databases Parsing and chunking.md#rag-009>) · [RAG-012](<../Revision Library/SDE II Interview Questions and Answers/03 AI/11 RAG and vector databases/02 - RAG and vector databases Parsing and chunking.md#rag-012>) |
| 3.20 MRR & nDCG · Partial | 06.03 Ranking quality | Calculate reciprocal rank across at least two queries including a miss. Compute DCG, ideal DCG and nDCG at a named cutoff for two ranked lists with identical first relevant positions but different graded relevance. State the zero-gain convention. | [RAG-043](<../Revision Library/SDE II Interview Questions and Answers/03 AI/11 RAG and vector databases/06 - RAG and vector databases Evaluation and operations.md#rag-043>) |

**Exit check.** A clean database setup reproduces the expected eligible rows. The comparison sheet explains when a better rank changes the final answer and when it does not. Verify the arithmetic independently and add the ranked cases to Phase 2. Keep exact scan results separate from approximate search quality.

## Phase 7

### Reasoning, retrieval and durable agents

Start with a fixed eligibility workflow. Add one change at a time, using the same questions, fake tools, approval rules and outcome scoring. Show observable decisions and evidence references in the trace.

| Audit ID and topic | Proposed lesson | Exercise and expected evidence | Reuse |
| --- | --- | --- | --- |
| 2.11 Reasoning models · Partial | 07.01 Reasoning budgets | Compare a baseline with a reasoning model at two supported effort settings. Keep prompt, tools and cases fixed. Report solved cases, variability, latency and cost. Separate model effort from generating and verifying multiple candidates. | [LLM 11.04](<../Revision Library/Perceptrons to LLMs/11 Advanced Language Model Experiments/11.04 - Perceptrons to LLMs - Candidate answers and verifiers.md>) · [LLM 11.05](<../Revision Library/Perceptrons to LLMs/11 Advanced Language Model Experiments/11.05 - Perceptrons to LLMs - Group relative rewards.md>) |
| 4.03 ReAct · Partial | 07.02 ReAct | Trace a goal, allowed action, observation and revised next step. Compare the resulting calls with a fixed sequence when a lookup returns two shipments. Include a stop on ambiguity. | [AGENT-003](<../Revision Library/SDE II Interview Questions and Answers/03 AI/12 Agentic AI and MCP/01 - Agentic AI and MCP Agent decisions and workflows.md#agent-003>) · [LLM 11.06](<../Revision Library/Perceptrons to LLMs/11 Advanced Language Model Experiments/11.06 - Perceptrons to LLMs - Reliable tool use.md>) |
| 3.18 Agentic RAG · Partial | 07.03 Agentic RAG | Let a missing exception trigger a different search strategy. Record the evidence gained, remaining budget and criteria for answering or abstaining. Compare against one-pass retrieval. | [RAG-031](<../Revision Library/SDE II Interview Questions and Answers/03 AI/11 RAG and vector databases/04 - RAG and vector databases Querying and ranking.md#rag-031>) · [AGENT-006](<../Revision Library/SDE II Interview Questions and Answers/03 AI/12 Agentic AI and MCP/01 - Agentic AI and MCP Agent decisions and workflows.md#agent-006>) |
| 4.05 Reflection · Missing | 07.04 Reflection | Score a draft, identify an unsupported claim, revise once and rescore against independent evidence. Include a case where critique makes the answer worse and define the stop rule. | [AGENT-007](<../Revision Library/SDE II Interview Questions and Answers/03 AI/12 Agentic AI and MCP/01 - Agentic AI and MCP Agent decisions and workflows.md#agent-007>) · [LLM 11.04](<../Revision Library/Perceptrons to LLMs/11 Advanced Language Model Experiments/11.04 - Perceptrons to LLMs - Candidate answers and verifiers.md>) |
| 6.16 Queue-based agents · Partial | 07.05 Queue-based execution | Trace receipt, intent persistence, tool dispatch, checkpoint and acknowledgement. Crash after the effect and before acknowledgement. Redeliver to another worker and prove there is exactly one external result. | [AGENT-041](<../Revision Library/SDE II Interview Questions and Answers/03 AI/12 Agentic AI and MCP/05 - Agentic AI and MCP Memory and recovery.md#agent-041>) · [AGENT-016](<../Revision Library/SDE II Interview Questions and Answers/03 AI/12 Agentic AI and MCP/02 - Agentic AI and MCP Tool contracts and execution.md#agent-016>) |
| 4.18 Agent frameworks · Missing | 07.06 Framework implementation | Implement the same small workflow with plain application code and one maintained agent framework chosen at implementation time. Map state, routing, persistence, interrupt, resume and retries. Run the same denied, timed-out and duplicate cases against both. | [AGENT-001](<../Revision Library/SDE II Interview Questions and Answers/03 AI/12 Agentic AI and MCP/01 - Agentic AI and MCP Agent decisions and workflows.md#agent-001>) · [AGENT-037](<../Revision Library/SDE II Interview Questions and Answers/03 AI/12 Agentic AI and MCP/05 - Agentic AI and MCP Memory and recovery.md#agent-037>) |

**Exit check.** Compare fixed, adaptive and framework runs with the Phase 2 rubric. Require a verified tool history, bounded calls and correct recovery. Show when the simpler workflow is preferable and what the framework leaves to the application.

## Phase 8

### GraphRAG, remote agents and computer use

Keep the three extensions independently revisable. Each starts with a simpler baseline, introduces a new capability and ends with a failure that requires the learner to stop or take a different route.

| Audit ID and topic | Proposed lesson | Exercise and expected evidence | Reuse |
| --- | --- | --- | --- |
| 3.17 GraphRAG · Missing | 08.01 GraphRAG | Extract entities and relationships from versioned warranty and shipping records. Resolve ambiguous names, attach passage provenance and construct a small community summary. Compare a local relationship question and a broader summary question with hybrid retrieval. Revoke a source and rebuild dependent evidence. | [RAG-014](<../Revision Library/SDE II Interview Questions and Answers/03 AI/11 RAG and vector databases/02 - RAG and vector databases Parsing and chunking.md#rag-014>) · [RAG-031](<../Revision Library/SDE II Interview Questions and Answers/03 AI/11 RAG and vector databases/04 - RAG and vector databases Querying and ranking.md#rag-031>) |
| 4.19 A2A protocol · Missing | 08.02 A2A protocol | Pin the protocol edition. Trace discovery, capability selection, a remote task, an intermediate state, a returned artifact and cancellation using simulated peers. Compare agent delegation with an MCP tool call and handle a late result without duplicating work. | [AGENT-004](<../Revision Library/SDE II Interview Questions and Answers/03 AI/12 Agentic AI and MCP/01 - Agentic AI and MCP Agent decisions and workflows.md#agent-004>) · [AGENT-017](<../Revision Library/SDE II Interview Questions and Answers/03 AI/12 Agentic AI and MCP/03 - Agentic AI and MCP MCP architecture and protocol.md#agent-017>) |
| 4.20 Computer use · Missing | 08.03 Computer use | Build a local mock support screen. Observe the order, select a permitted control and verify the changed state. Change the screen between observation and action, then require a fresh observation or safe stop. Compare with a structured API on the same task. | [AGENT-034](<../Revision Library/SDE II Interview Questions and Answers/03 AI/12 Agentic AI and MCP/04 - Agentic AI and MCP Permissions and human approval.md#agent-034>) |

**Exit check.** Each lesson includes a completed trace, a negative case and a reason to decline the added complexity. Check that revoked evidence, cancelled work and unexpected UI changes cannot create unauthorized outcomes. Include all three topics in the final review even if learners take them as optional extensions.

## Phase 9

### Integrate the course and re-audit

1. **Build one end-to-end rehearsal.** Begin with [Hallucination](<../Revision Library/SDE II Interview Questions and Answers/09 Cross-Domain Grilling/16 - Hallucination.md>), [Retrieval failure](<../Revision Library/SDE II Interview Questions and Answers/09 Cross-Domain Grilling/17 - Retrieval failure.md>) and [Agent failure](<../Revision Library/SDE II Interview Questions and Answers/09 Cross-Domain Grilling/18 - Agent failure.md>). Keep their current question IDs and add a linked synthesis exercise in the new course. Start with a 30-day answer and a current 14-day rule. Ask the learner to locate the first wrong stage before supplying more clues.
2. **Introduce failures in order.** Add a missing exception, conflicting instruction, changed approval, lost receipt, stream interruption and regional outage. Preserve request, evidence and intent IDs across turns. For each change provide the expected response, permitted side effects, trace excerpt and reason to stop, recover or escalate.
3. **Require a release decision.** Compare two revisions using the frozen cases and fresh feedback. Have the learner compute ranking quality, answer scores, unsafe effects, both latency objectives and cost per resolution. Require a ship, hold or rollback decision, a named trigger and proof of recovery. Include an answer where average quality improves but the release is blocked.
4. **Connect the library.** Provide a quick route for the five existing sessions, a complete chapter-by-chapter route and a production incident route. Surface the new course from the AI role page, the Perceptrons index and the interview preparation index. Link back to exact existing questions. Test each route starting from search, the sidebar and a direct link. Keep the final answers collapsed until attempted.
5. **Recheck without relying on original labels.** Review each row against the learner-visible material. Repeat the checks for both parts of paired rows and distinguish adjacent concepts such as direct and indirect injection, general fallback and provider failover, and batching for serving and offline jobs. Record unresolved rows with the exact missing evidence.
6. **Publish a closure report in maintenance.** Include before and after counts for all eight areas, old and new ratings for all changed rows, examples actually run, pending environment checks, verified links and remaining issues. Keep the original review unchanged. Report local build results separately from any later live-site verification.

## Verification and handoff

### After every phase

- Keep one reviewable change per phase or split larger chapters by lesson. Update the coverage record, lesson, examples, navigation and relevant tests together. If an example fails, retain the last verified path and mark the affected rows open.
- Add a proposed `maintenance/check-ai-engineering.py` to check the 160 expected IDs, exact source headings, phase assignments and example fixtures. Validate a complete set of 20 IDs per area and compare names against the audit. Have the checker reject a duplicate ID, a missing heading, an empty answer and a changed expected result using in-memory copies.
- Use a fresh learner walkthrough to check that the prompt contains enough information, the answer follows from it and a changed input alters the result where expected. A file count or successful link check alone cannot establish teaching quality.
- Keep runtime and cost examples reproducible. Save the environment, version, input, expected result, observed result and known limitations for each run. Where a real service is unavailable, label simulated evidence and keep the corresponding live check pending.

### Repository checks

Run these existing checks from the repository root as relevant to each change. Run the full set for the final local review. The Perceptrons checks use its documented Python environment. The website commands assume its dependencies are installed.

~~~powershell
python maintenance/check-sde-genai.py
python maintenance/check-sde-rag.py
python maintenance/check-sde-agent.py
python maintenance/check-perceptrons-course.py --examples --lab
npm --prefix website test
npm --prefix website run build
python maintenance/check-perceptrons-course.py --site
~~~

Add tests for the new course alongside [course discovery](<../website/tests/course-discovery.test.js>) and [interview pages](<../website/tests/interview-pages.test.js>). Check generated pages, search results, correct anchors, code blocks, diagrams, answer reveals, mobile tables and previous/next navigation. Review the [existing Pages workflow](<../.github/workflows/docusaurus-pages.yml>) before integrating local checks. Keep the teaching example of an AI release pipeline independent of the library’s deployment job.

### Final acceptance

| Check | Evidence needed |
| --- | --- |
| Scope | 160 unique topics across eight areas. All 30 partial and 18 missing entries have one primary destination and a recorded decision. |
| Existing content | The original 112 covered topics retain working evidence. Existing bank IDs, course paths and the CPU project still work. |
| Learning quality | Each new or extended topic has a concrete example, a changed condition, an answer key and an interview follow-up. The final rehearsal has a complete worked solution. |
| Reproducibility | Deterministic fixtures pass. Database, framework, UI and model runs show their actual verification status. Illustrative performance numbers are labeled. |
| Discovery | Obsidian links, the local website build and all three revision routes reach the intended lessons. No public route relies on authoring-only notes. |
| Closure | Report the measured totals and any unverified labs. Claim full topic coverage only after all 160 rows pass the content review. |
