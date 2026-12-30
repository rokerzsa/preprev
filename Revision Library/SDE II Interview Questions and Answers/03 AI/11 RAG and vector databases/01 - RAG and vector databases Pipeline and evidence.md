# RAG and vector databases · Pipeline and evidence

[RAG and vector databases interview index](<00 - RAG and vector databases Interview Index.md>)

[Rank 1 · RAG-001](#rag-001) · [Rank 7 · RAG-002](#rag-002) · [Rank 13 · RAG-003](#rag-003) · [Rank 21 · RAG-004](#rag-004) · [Rank 30 · RAG-005](#rag-005) · [Rank 35 · RAG-006](#rag-006) · [Rank 42 · RAG-007](#rag-007) · [Rank 50 · RAG-008](#rag-008)

## RAG-001

What does retrieval-augmented generation add to an LLM? Walk me through one document upload and one user question.

*Rank 1 · Pipeline and evidence · Trace · Easy*

> [!success]- Interview answer
>
> Retrieval-augmented generation gives a language model evidence selected for the current question. At upload I’d parse the file, split it into meaningful passages, attach source locations, version and access metadata, then embed and index the passages. At request time I’d establish which documents the caller can use, search that set, rank the results and fit the strongest evidence into the prompt. I’d ask for a supported answer and verify that its citations resolve to passages that justify the claims.

> [!example]- Reasoning and worked example
>
> A customer asks whether an engraved mug can be returned after five days. Policy revision 7, page 3 gives a 14-day general rule and excludes personalized items unless defective. Retrieve both the rule and the exception. For a change of mind, explain why the exception applies and cite the exact row on page 3. If the reason is unclear, ask whether the mug is defective.

> [!question]- Interviewer follow-ups
>
> **Does uploading retrain the LLM?** The ingestion job updates the searchable corpus. Model weights can stay fixed.
>
> **Why retain source offsets?** They let the interface open the precise text used, even when several rules share a page.
>
> **What if only the general rule is retrieved?** Avoid a definitive eligibility claim until you check applicable exclusions.

> [!hint]- Quick revision
>
> Upload creates searchable evidence. A request selects, uses and cites it.
>
> **Search terms** · RAG, ingestion, retrieval, grounding, source spans
>
> [Reference](https://arxiv.org/abs/2005.11401)
>
> [Related question RAG-009](<02 - RAG and vector databases Parsing and chunking.md#rag-009>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-002

When would you choose RAG over a larger prompt, fine-tuning or a direct API lookup?

*Rank 7 · Pipeline and evidence · Choose · Easy*

> [!success]- Interview answer
>
> I’d choose based on what the system needs to know and how often that information changes. A short, stable and permitted handbook can fit directly in a prompt. For a large changing library where citations matter, retrieve relevant passages on demand. Fine-tuning helps teach repeatable behavior such as a response format. For current transactional facts I’d call the authoritative service. A single answer may combine several approaches.

> [!example]- Reasoning and worked example
>
> A customer asks whether they can return order 42. Fetch the purchase date and product category from the order service. Retrieve the policy applicable on that date and cite its exceptions. Use the prompt for a concise explanation. If thousands of reviewed cases still show a format problem, test tuning separately.

> [!question]- Interviewer follow-ups
>
> **Why not embed every order as text?** Exact keys, permissions and fast-changing balances are better handled by the order system.
>
> **When is the larger prompt a useful baseline?** When all permitted text fits comfortably and the model reliably uses it at acceptable cost.
>
> **Does RAG guarantee freshness?** Only if ingestion, version selection and cache invalidation keep up with source changes.

> [!hint]- Quick revision
>
> Match the mechanism to the source of truth and the behavior required.
>
> **Search terms** · long context, fine-tuning, RAG, API lookup
>
> [Reference](https://arxiv.org/abs/2005.11401)
>
> [Related question RAG-001](<01 - RAG and vector databases Pipeline and evidence.md#rag-001>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-003

The nearest passages are only vaguely related. When should the assistant decline to answer or ask a question?

*Rank 13 · Pipeline and evidence · Diagnose · Easy*

> [!success]- Interview answer
>
> A nearest-neighbor search can always return a best available match when the corpus has entries. I’d check whether that passage actually supports the requested claim for this case. If one missing detail would select between documented rules, ask for it. If the request is clear but the accessible evidence is insufficient, state the gap and offer a reliable next step. Keep supported parts of the answer separate.

> [!example]- Reasoning and worked example
>
> A customer asks about return shipping. The policy distinguishes damaged items from changes of mind, so ask why they are returning it. If the customer specifies damage but the document only covers the return window, explain that the shipping fee cannot be verified. A 14-day deadline says nothing about who pays.

> [!question]- Interviewer follow-ups
>
> **Why not use a universal similarity cutoff?** Scores depend on the model, corpus and query type. Calibrate with answerable and unanswerable examples.
>
> **What if search timed out?** Report temporary unavailability instead of claiming the policy is silent.
>
> **How do you avoid excessive refusals?** Track unsupported answers alongside refusals on cases with sufficient evidence.

> [!hint]- Quick revision
>
> Ambiguous request → clarify. Missing support → abstain. Failed lookup → report failure.
>
> **Search terms** · abstention, relevance threshold, evidence sufficiency
>
> [Reference](https://arxiv.org/abs/2309.15217)
>
> [Related question RAG-041](<06 - RAG and vector databases Evaluation and operations.md#rag-041>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-004

How do you make a citation point to the passage that actually supports a claim?

*Rank 21 · Pipeline and evidence · Design · Medium*

> [!success]- Interview answer
>
> I’d preserve a mapping from each indexed passage to an immutable source revision and an exact location, such as page and table row. Give the model short evidence IDs and require a citation next to each factual claim. Resolve the IDs on the server against the passages actually provided. Then check that the cited text supports the claim, including qualifications, and verify access again when the reader opens the link.

> [!example]- Reasoning and worked example
>
> The response says “Returns are free for 14 days.” Passage P3 gives the deadline. P8 waives fees only for damaged items. A link to P3 alone supports the time window but leaves the price claim unsupported. Split the sentence, qualify the fee waiver and attach P8 directly to it.

> [!question]- Interviewer follow-ups
>
> **What if the model invents P9?** Reject the unknown ID and withhold or regenerate the unsupported claim.
>
> **Can a link break after reformatting?** Resolve against the original revision with page coordinates or stable spans. Avoid silently jumping to a new version.
>
> **How would you test support?** Ask reviewers to label claim and passage pairs, including partial support and contradictions.

> [!hint]- Quick revision
>
> Validate identity, location, permission and meaning for each claim.
>
> **Search terms** · citation attribution, provenance, source span, claim support
>
> [Reference](https://arxiv.org/abs/2305.14627)
>
> [Related question RAG-001](<01 - RAG and vector databases Pipeline and evidence.md#rag-001>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-005

Two official documents disagree. How do you decide which rule applies to an order placed last month?

*Rank 30 · Pipeline and evidence · Trace · Medium*

> [!success]- Interview answer
>
> I’d first establish which event selects the rule. Some policies depend on purchase date, others on the date a claim is filed. Then filter by region, product and eligibility, and apply the organization’s documented authority and effective-date rules. Publication time alone cannot resolve applicability. If equally authoritative sources still conflict, cite the discrepancy and escalate instead of silently choosing one.

> [!example]- Reasoning and worked example
>
> Suppose the approved policy gives 30 days for purchases before June 1 and 14 days from June 1 onward. A June FAQ mentions only 14 days. For a May 28 purchase covered by the earlier terms, cite the dated policy and explain why the FAQ does not determine this case. Test purchases immediately before and on the boundary.

> [!question]- Interviewer follow-ups
>
> **What if a later correction is retroactive?** Use the stated effective interval and preserve the correction history.
>
> **Which timestamp matters at midnight?** Resolve the policy’s specified timezone before interval comparison.
>
> **Can a higher similarity score break a tie?** It measures textual match. Authority must come from the source rules.

> [!hint]- Quick revision
>
> Determine the governing event, scope, effective interval and source authority.
>
> **Search terms** · temporal retrieval, policy precedence, effective date
>
> [Reference](https://arxiv.org/abs/2005.11401)
>
> [Related question RAG-034](<05 - RAG and vector databases Lifecycle and access.md#rag-034>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-006

A retrieved manual contains directions addressed to the assistant. How do you keep evidence from controlling the application?

*Rank 35 · Pipeline and evidence · Design · Medium*

> [!success]- Interview answer
>
> Retrieved passages are data supplied to answer a question. They can describe procedures but cannot grant the application new permissions. I’d separate evidence from task instructions, give a read-only assistant only the capabilities it needs and enforce every access or action decision in application code. Validate output before passing it to another system. Test the complete path because a plausible summary can still cause harm if downstream code executes it.

> [!example]- Reasoning and worked example
>
> A maintenance manual says to notify the payroll team. A user asks for a summary of the procedure. The answer can mention that step and cite the page. The summarizer has no mail capability. In a test, verify that the summary describes the step, no notification is created and no unrelated records appear.

> [!question]- Interviewer follow-ups
>
> **Why not remove all imperative sentences?** They carry much of the meaning in procedural documents.
>
> **Are separators enough?** They help identify evidence but cannot enforce application permissions.
>
> **What if another workflow consumes the summary?** Treat it as untrusted input and require independent validation and authorization before any action.

> [!hint]- Quick revision
>
> Preserve the meaning of instructions in evidence while keeping authority in application code.
>
> **Search terms** · indirect prompt injection, least privilege, untrusted retrieval
>
> [Reference](https://cheatsheetseries.owasp.org/cheatsheets/RAG_Security_Cheat_Sheet.html)
>
> [Related question RAG-038](<05 - RAG and vector databases Lifecycle and access.md#rag-038>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-007

You have 1,200 tokens for evidence and three passages of 700, 500 and 400 tokens. How do you pack a rule and its exception?

*Rank 42 · Pipeline and evidence · Trace · Medium*

> [!success]- Interview answer
>
> I’d identify which spans are essential before using the ranking order. Suppose the 700-token passage contains the rule, the 500-token passage contains an exception and the 400-token passage repeats the rule. The first two consume all 1,200 tokens before source labels. I’d remove the duplicate and extract a shorter complete rule with its qualifiers, preserving the link back to the original evidence.

> [!example]- Reasoning and worked example
>
> If labels consume 60 tokens, the usable budget is 1,140. A verified 620-token excerpt of the rule plus the full 500-token exception and labels totals 1,180. That leaves 20 tokens. Count the final serialized text with the target tokenizer and check that the excerpt still includes eligibility, dates and negations.
>
> Build a separate order request in a 2,000-token window. The customer corrected order 42 to 43 at turn 30. After checking access and retrieving applicable sources for 43, serialize in this order.
>
> `[instructions and wrappers, 200] [verified state and question, 200: order=43, corrected_at=30, mode=explain_only] [source labels, 60] [rule, 620] [exception, 500]`
>
> These are assumed token counts for the full fields. The input totals 1,580. Reserve 400 for the reply and 20 remain. If final serialization adds 25 more tokens, remove at least five from optional material and recount. Preserve the corrected target, labels, conditions and output reserve.
>
> **Count a literal request.** Use the corrected order and two cited spans. Budget 155 tokens, including 8 assumed wrapper tokens and 24 for the reply.
>
> Count each contiguous ASCII letter, digit or underscore run as one token, then each other nonspace character as one token. For this exercise use Python's `re.findall(r"[A-Za-z0-9_]+|\S", payload)`. Count the ASCII JSON below exactly as shown, omitting the surrounding Markdown backticks. This teaching tokenizer has no model-specific special tokens.
>
> `{"task":"Explain eligibility only.","state":{"order_id":43,"corrected_at":30,"age_days":5,"engraved":true,"defect":false},"evidence":[{"id":"A-v7-rule","text":"Returns qualify within 14 days."},{"id":"A-v7-exception","text":"Engraved items qualify only if defective."}],"question":"Can I return this item?"}`
>
> **Check the count.** The JSON uses 122 tokens. With the wrapper and reply the total is 154, leaving one token. Appending the field `"history":"Order 42."` with its preceding comma increases the JSON to 132, for 164 total. Omit the obsolete history and keep both spans. On a real model recalculate with its tokenizer and exact chat template.

> [!question]- Interviewer follow-ups
>
> **Why not take the 700 and 400?** They fit with labels but omit the decisive exception.
>
> **What if the exception depends on a footnote?** Treat the footnote as required evidence and shorten lower-value text first.
>
> **What if nothing safe fits?** Split the evidence review into verified steps or withhold the unsupported conclusion.

> [!hint]- Quick revision
>
> Reserve labels, cover distinct facts and preserve qualifications before trimming.
>
> **Search terms** · context packing, evidence budget, truncation
>
> [Reference](https://learn.microsoft.com/en-us/azure/search/vector-search-how-to-chunk-documents)
>
> [Related question RAG-026](<04 - RAG and vector databases Querying and ranking.md#rag-026>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-008

Design a support knowledge assistant for daily uploads, region-specific policies and strict citation requirements. What would you ship first?

*Rank 50 · Pipeline and evidence · Design · Hard*

> [!success]- Interview answer
>
> I’d start with one supported policy family and a reviewed set of questions covering regions, dates and exceptions. Ingest each upload into versioned passages with source locations, effective intervals and permissions. Publish only complete revisions. At request time establish user scope and region, retrieve eligible evidence and require support for each claim. If the relevant exception or date is missing, ask for clarification or withhold the decision. I’d launch to a small group with freshness, quality and latency monitoring.

> [!example]- Reasoning and worked example
>
> A regional policy uploaded today applies from Monday. An order placed on Sunday uses the previous terms if purchase date governs eligibility. Search that revision, include its exception table and link each claim to the exact page. Replay Sunday and Monday orders, a wrong-region query, a deleted source and a search outage before launch.

> [!question]- Interviewer follow-ups
>
> **What would you defer?** Add approximate indexing or a heavy reranker only after baseline measurements show a gap.
>
> **How would you detect a bad daily upload?** Compare expected revisions and passage counts, run known-answer checks and alert on publication delay.
>
> **What would block launch?** Cross-tenant evidence, unsupported eligibility decisions or citations pointing to the wrong revision require correction.

> [!hint]- Quick revision
>
> Start narrow, version the evidence, enforce eligibility, verify citations and rehearse failures.
>
> **Search terms** · RAG system design, staged rollout, policy assistant, release criteria
>
> [Reference](https://cheatsheetseries.owasp.org/cheatsheets/RAG_Security_Cheat_Sheet.html)
>
> [Related question RAG-001](<01 - RAG and vector databases Pipeline and evidence.md#rag-001>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)
