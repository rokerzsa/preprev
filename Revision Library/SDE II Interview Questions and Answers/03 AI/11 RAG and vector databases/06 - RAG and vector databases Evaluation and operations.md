# RAG and vector databases · Evaluation and operations

[RAG and vector databases interview index](<00 - RAG and vector databases Interview Index.md>)

[Rank 5 · RAG-041](#rag-041) · [Rank 6 · RAG-042](#rag-042) · [Rank 16 · RAG-043](#rag-043) · [Rank 23 · RAG-044](#rag-044) · [Rank 29 · RAG-045](#rag-045) · [Rank 33 · RAG-046](#rag-046) · [Rank 38 · RAG-047](#rag-047) · [Rank 43 · RAG-048](#rag-048) · [Rank 47 · RAG-049](#rag-049) · [Rank 49 · RAG-050](#rag-050)

## RAG-041

The correct policy is indexed, yet the assistant gives a wrong answer. How do you locate the failing stage?

*Rank 5 · Evaluation and operations · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d replay the failing request against the same document version and user scope. First verify that the parsed text actually contains the expected answer. Then inspect eligible candidates, reranked results, the evidence that survived prompt assembly, the raw completion and the displayed response. I’d find the first stage that loses or changes the fact, then replace that stage’s output with known-good evidence to test the diagnosis.

> [!example]- Reasoning and worked example
>
> The index contains the engraved-item exception. It ranks eighth among 20 candidates and second after reranking. The prompt builder takes the entire first passage and silently truncates the second before the exception. Inject the two required sentences into the same budget. If the answer improves consistently, fix packing and test that the exception survives.

> [!question]- Interviewer follow-ups
>
> **What if the row never entered the candidate set?** Compare the exact filtered scan, lexical lookup and approximate results.
>
> **What if the final prompt is correct?** Inspect conflicting examples, generation behavior and any cached response.
>
> **How do you trace without copying private documents into logs?** Record restricted identifiers, versions, ranks and token counts. Reproduce with authorized access or a synthetic fixture.

> [!hint]- Quick revision
>
> Locate the first missing fact, substitute the expected input and replay.
>
> **Search terms** · retrieval debugging, prompt packing, stage isolation
>
> [Reference](https://arxiv.org/abs/2309.15217)
>
> [Related question RAG-001](<01 - RAG and vector databases Pipeline and evidence.md#rag-001>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-042

How would you evaluate a RAG change before shipping it? Can retrieval improve while answers get worse?

*Rank 6 · Evaluation and operations · Evaluate · Medium*

> [!success]- Interview answer
>
> I’d freeze a representative corpus and replay the same questions through both pipelines. Reviewers label required evidence spans, expected answers and when to abstain. Measure whether retrieval finds the spans, whether they reach the prompt, whether the reply is correct and whether each citation supports its claim. Compare latency and cost too. I’d inspect changed outcomes by slice and block a release on any confirmed unauthorized evidence exposure.

> [!example]- Reasoning and worked example
>
> On 100 single-evidence questions, top-ten retrieval finds 90 required passages instead of 80. Correct answers fall from 75 to 70. Examine the cases that changed. If extra distractors push the right excerpt out of the prompt, improve selection or packing before increasing retrieval depth again.

> [!question]- Interviewer follow-ups
>
> **How do you score an unanswerable case?** Measure appropriate abstention separately because there is no relevant passage to recall.
>
> **Why label source spans?** Different chunkers can cover the same supporting text with different IDs.
>
> **Can a correct answer fail grounding?** Yes. A model can guess the right result while citing irrelevant evidence.

> [!hint]- Quick revision
>
> Score discovery, inclusion, answer quality and support separately.
>
> **Search terms** · RAG evaluation, retrieval recall, groundedness, abstention
>
> [Reference](https://arxiv.org/abs/2309.15217)
>
> [Related question RAG-041](<06 - RAG and vector databases Evaluation and operations.md#rag-041>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-043

Three passages are relevant. Results begin with a miss, two relevant passages and another miss. Compute precision at four, recall at four and reciprocal rank.

*Rank 16 · Evaluation and operations · Trace · Easy*

> [!success]- Interview answer
>
> Two of four returned passages are relevant, so precision at four is one half. We found two of the three known relevant passages, so recall at four is two thirds. The first relevant passage occurs at position two, so reciprocal rank is one half. Each metric answers a different question about the result list, and none tells us directly whether the model has every fact needed.

> [!example]- Reasoning and worked example
>
> Let B, C and E be relevant. The result order A, B, C, D misses E. Moving B to first place makes reciprocal rank one while leaving precision and recall unchanged. Replacing D with E instead raises recall to one and precision to three quarters, while reciprocal rank remains one half.

> [!question]- Interviewer follow-ups
>
> **What is MRR?** Average the reciprocal ranks across queries, counting zero when no relevant hit is found in the evaluated list.
>
> **What if no source is relevant?** Recall has a zero denominator. Report unanswerable cases separately.
>
> **What if fewer than k results are returned?** For fixed-cutoff precision at k, divide by k so missing results earn no credit. If you also report precision among the results actually returned, label it separately.
>
> **What if B and C repeat the same rule?** Add coverage by distinct required evidence spans to avoid rewarding redundancy.

> [!hint]- Quick revision
>
> Precision at k divides relevant hits by k. Recall divides relevant hits by the number of relevant passages. Reciprocal rank uses the first hit.
>
> **Search terms** · precision at k, recall at k, MRR
>
> [Reference](https://nlp.stanford.edu/IR-book/html/htmledition/evaluation-of-ranked-retrieval-results-1.html)
>
> [Related question RAG-016](<03 - RAG and vector databases Vector search and indexes.md#rag-016>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-044

A RAG endpoint has a slow p95. How would you isolate the bottleneck before changing the model?

*Rank 23 · Evaluation and operations · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d trace individual requests around the 95th percentile, with spans for queueing, embedding, each search path, reranking, context assembly and generation. Separate time to first token from completion time. Compare slow and ordinary requests by tenant size, filter selectivity, candidate count, input length and cache state. For parallel calls I’d follow the critical path. Adding stage percentiles can misrepresent any actual request.

> [!example]- Reasoning and worked example
>
> One trace spends 40 ms embedding, then runs lexical search in 80 ms and vector search in 420 ms concurrently. Reranking adds 90 ms and generation 600 ms. Ignoring other overhead the total is 1,150 ms. Reducing lexical time to 20 ms saves nothing on this trace. Investigate why filtered vector requests take 420 ms.

> [!question]- Interviewer follow-ups
>
> **What if time is spent before search starts?** Inspect pool waits, throttling and queue depth under concurrent load.
>
> **How would you reproduce the tail?** Replay the observed query mix at similar concurrency with warm and cold caches.
>
> **What must stay stable after tuning?** Check recall, answer quality, error rate and throughput alongside p95.

> [!hint]- Quick revision
>
> Trace slow requests and optimize the longest dependent path.
>
> **Search terms** · p95, critical path, distributed tracing, queueing
>
> [Reference](https://opentelemetry.io/docs/concepts/signals/traces/)
>
> [Related question RAG-041](<06 - RAG and vector databases Evaluation and operations.md#rag-041>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-045

How do you create a useful retrieval benchmark when documents and chunk boundaries keep changing?

*Rank 29 · Evaluation and operations · Design · Medium*

> [!success]- Interview answer
>
> I’d label questions against versioned source passages and required facts rather than generated chunk IDs. Keep one frozen snapshot for paired comparisons and a rolling set for recent edits, deletions and newly answerable questions. Group paraphrases and related documents to reduce leakage between tuning and test data. Evaluate retrieval and answer quality separately, and have reviewers resolve ambiguous evidence labels.

> [!example]- Reasoning and worked example
>
> A question requires the deadline in paragraph two and an exception in paragraph three. Chunker A returns one passage containing both. Chunker B returns two passages. Give both full evidence credit if both facts reach the prompt. If a later revision removes the exception, relabel the rolling case and retain the frozen expectation only with its original snapshot.

> [!question]- Interviewer follow-ups
>
> **What if several sources are equally valid?** Label alternative evidence sets so any complete supported path earns credit.
>
> **How do you detect stale labels?** Diff source versions and queue affected spans for review.
>
> **Do synthetic questions suffice?** Include independently written and appropriately sanitized real queries so the benchmark reflects actual language.

> [!hint]- Quick revision
>
> Freeze source truth, label facts and spans, refresh affected cases separately.
>
> **Search terms** · retrieval benchmark, golden set, span coverage, leakage
>
> [Reference](https://arxiv.org/abs/2104.08663)
>
> [Related question RAG-042](<06 - RAG and vector databases Evaluation and operations.md#rag-042>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-046

Estimate the raw storage for one million 768-dimensional float32 vectors. What else belongs in a capacity plan?

*Rank 33 · Evaluation and operations · Trace · Medium*

> [!success]- Interview answer
>
> Each float32 coordinate takes four bytes, so a 768-dimensional vector occupies 3,072 bytes. One million require 3,072,000,000 bytes, about 3.07 decimal gigabytes or 2.86 GiB. That is the raw vector payload. I’d measure the actual index, IDs, text, metadata and engine overhead, then plan for replication, growth and simultaneous old and new versions during rebuilds.

> [!example]- Reasoning and worked example
>
> A primary and one replica store two copies, or 6.144 decimal GB of raw vectors. If both versions coexist with the same replica count during migration, the raw payload peaks at 12.288 GB. Add graph links, temporary build space and operational headroom before selecting a machine.

> [!question]- Interviewer follow-ups
>
> **Is disk size equal to RAM demand?** No. Residency depends on access patterns, caching and the index implementation.
>
> **What if documents average five chunks each?** Capacity scales with indexed vectors. One million such documents produce five million vectors.
>
> **Would float16 halve total storage?** It halves the coordinate bytes under that representation. IDs, text and other structures remain.

> [!hint]- Quick revision
>
> Multiply vector count by dimensions and bytes, then account for copies and rebuilds.
>
> **Search terms** · vector capacity, float32, replication, peak storage
>
> [Reference](https://github.com/facebookresearch/faiss/wiki/Faiss-indexes)
>
> [Related question RAG-015](<03 - RAG and vector databases Vector search and indexes.md#rag-015>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-047

How do you separate ANN recall, retrieval relevance, faithfulness and answer correctness in a dashboard?

*Rank 38 · Evaluation and operations · Compare · Medium*

> [!success]- Interview answer
>
> ANN recall measures agreement with exact neighbors under the same metric and filters. Retrieval relevance compares returned evidence with human judgments about the question. Faithfulness checks whether the response follows from the supplied evidence. Correctness compares the answer with the applicable truth. I’d present separate denominators and drill down by query type so an improvement at one stage cannot conceal failures elsewhere.

> [!example]- Reasoning and worked example
>
> A stale index returns the same five neighbors as an exact scan. ANN recall is 100%. None contains the current rule. The model accurately quotes the retired 30-day limit, so it is faithful to its context but wrong for a new purchase governed by 14 days. Increasing graph search effort cannot repair the missing revision.

> [!question]- Interviewer follow-ups
>
> **Can a correct answer be unfaithful?** A guessed 14 days can match the truth while lacking support.
>
> **What if multiple passages are needed?** Track coverage of every required fact as well as any relevant hit.
>
> **How do you handle abstentions?** Report correct refusals and missed answerable cases separately from scored claims.

> [!hint]- Quick revision
>
> Compare against exact neighbors, labeled evidence, supplied context and applicable truth.
>
> **Search terms** · ANN recall, relevance, faithfulness, correctness
>
> [Reference](https://arxiv.org/abs/2309.15217)
>
> [Related question RAG-043](<06 - RAG and vector databases Evaluation and operations.md#rag-043>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-048

The vector store times out during a support request. What degraded behavior would you allow?

*Rank 43 · Evaluation and operations · Design · Medium*

> [!success]- Interview answer
>
> I’d set an overall request deadline and allocate part of it to search. If vector search times out, use an independent lexical result only when it has the required permissions, freshness and evidence quality. Otherwise explain that lookup is temporarily unavailable. I’d bound retries, stop waiting for unnecessary calls and record which answers came from the fallback so degraded quality is visible.

> [!example]- Reasoning and worked example
>
> A one-second deadline leaves 600 ms for answer generation and 100 ms for other work. Search gets 300 ms. Lexical search finds an exact approved error-code page in 90 ms. At 300 ms the vector path times out. Proceed if that page answers the question. For a vague symptom with no supporting text, report the lookup failure.

> [!question]- Interviewer follow-ups
>
> **Would you retry immediately?** Only if the remaining budget and failure mode justify it. Repeated retries can amplify overload.
>
> **What if both paths share the same backend?** They may fail together. Verify independence during a failure drill.
>
> **Why distinguish unavailable from no match?** A failed lookup cannot establish that the corpus lacks an answer.

> [!hint]- Quick revision
>
> Budget time, validate fallback evidence and distinguish failure from absence.
>
> **Search terms** · timeout, graceful degradation, lexical fallback, retry budget
>
> [Reference](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/)
>
> [Related question RAG-044](<06 - RAG and vector databases Evaluation and operations.md#rag-044>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-049

How would you run an online experiment for a new retrieval pipeline without mistaking clicks for success?

*Rank 47 · Evaluation and operations · Evaluate · Medium*

> [!success]- Interview answer
>
> I’d define success as a resolved task, with evidence from a verified outcome or a reviewed sample. Randomize consistently by user or account so related conversations stay in the same group. Hold other components steady, log assignment and actual exposure, and choose a sample size and observation window before launch. Track repeat contacts, unsupported answers, latency and cost alongside clicks.

> [!example]- Reasoning and worked example
>
> In two groups of 1,000 eligible sessions, clicks rise from 300 to 420 while confirmed resolutions fall from 700 to 660. The click rate gained 12 percentage points but resolution lost four. Investigate whether users opened citations because the new answers were confusing. Quantify uncertainty at the randomization unit before deciding.

> [!question]- Interviewer follow-ups
>
> **Why keep users in one group?** Earlier answers can affect later questions and contaminate comparisons.
>
> **What about delayed escalations?** Allow the same follow-up window for both groups before analysis.
>
> **What triggers an immediate stop?** A confirmed protected-data leak warrants containment independent of average outcomes.

> [!hint]- Quick revision
>
> Randomize consistently, measure resolution, inspect guardrails and allow delayed outcomes.
>
> **Search terms** · A/B testing, resolution rate, guardrail metrics, exposure
>
> [Reference](https://www.microsoft.com/en-us/research/group/experimentation-platform-exp/)
>
> [Related question RAG-042](<06 - RAG and vector databases Evaluation and operations.md#rag-042>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-050

A search configuration passes English tests but fails on mixed-language customer queries. How do you isolate the cause?

*Rank 49 · Evaluation and operations · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d build paired questions in English, the other language and mixed language with equivalent intent and verified source labels. Inspect text normalization, tokenization, translation and any query rewriting. Compare lexical and dense results separately. If both find the right passage, inspect reranking, prompt selection and the generated response. A fluent translation can still lose a product code, region or negation.

> [!example]- Reasoning and worked example
>
> A customer writes “E-1042 ka refund nahi mila”, meaning the refund for E-1042 was not received. A rewrite that drops “nahi” reverses the meaning. Compare the original query, a bilingual reviewer’s translation and the production rewrite against the same corpus. Preserve the code and verify that the missing-refund guide reaches the prompt.

> [!question]- Interviewer follow-ups
>
> **What if no local-language guide exists?** Test cross-language retrieval against a known relevant English passage and report content gaps separately.
>
> **How do you isolate encoder quality?** Use exact search with fixed text and labels to remove ANN pruning as a variable.
>
> **What should the dashboard show?** Report evidence coverage and correct answers per language pair, including mixed queries.

> [!hint]- Quick revision
>
> Align intent across languages and trace where the code, negation or evidence disappears.
>
> **Search terms** · multilingual retrieval, code switching, translation drift
>
> [Reference](https://arxiv.org/abs/2210.09984)
>
> [Related question RAG-028](<04 - RAG and vector databases Querying and ranking.md#rag-028>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)
