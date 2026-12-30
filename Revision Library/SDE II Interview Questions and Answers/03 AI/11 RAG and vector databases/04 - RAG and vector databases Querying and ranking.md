# RAG and vector databases · Querying and ranking

[RAG and vector databases interview index](<00 - RAG and vector databases Interview Index.md>)

[Rank 4 · RAG-024](#rag-024) · [Rank 8 · RAG-025](#rag-025) · [Rank 12 · RAG-026](#rag-026) · [Rank 19 · RAG-027](#rag-027) · [Rank 25 · RAG-028](#rag-028) · [Rank 31 · RAG-029](#rag-029) · [Rank 36 · RAG-030](#rag-030) · [Rank 39 · RAG-031](#rag-031) · [Rank 44 · RAG-032](#rag-032)

## RAG-024

Semantic search misses error code E-1042 but finds similar symptoms. How would you build hybrid search?

*Rank 4 · Querying and ranking · Diagnose · Medium*

> [!success]- Interview answer
>
> Dense retrieval can match descriptions of the same symptom while overlooking a small change in an identifier. I’d inspect how E-1042 is parsed and store a normalized exact-code field alongside searchable prose. Run lexical and vector retrieval under the same access rules, combine candidates by stable passage ID and use rank fusion or a validated scoring model. Preserve an explicit code constraint when the user requires that exact code.

> [!example]- Reasoning and worked example
>
> The query “E-1042 upload stalls” gets a dense hit for E-1043 with similar symptoms. The lexical path finds the E-1042 troubleshooting page. If the code is mandatory, prefer verified E-1042 evidence and use the symptom to select among its sections. When no code matches, label any broader advice as general guidance.

> [!question]- Interviewer follow-ups
>
> **Why check the analyzer?** It might split the hyphenated identifier into unrelated terms.
>
> **Can you add raw scores?** BM25 and cosine scores have different scales. Start with rank-based fusion or calibrate them.
>
> **Which tests would expose a regression?** Include neighboring codes, punctuation variants, symptom-only queries and nonexistent codes.

> [!hint]- Quick revision
>
> Inspect tokenization, protect exact identifiers, combine complementary matches.
>
> **Search terms** · hybrid retrieval, BM25, dense search, exact match
>
> [Reference](https://learn.microsoft.com/en-us/azure/search/hybrid-search-overview)
>
> [Related question RAG-015](<03 - RAG and vector databases Vector search and indexes.md#rag-015>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-025

What does a reranker do that a vector search does not? Where would you put it in the request path?

*Rank 8 · Querying and ranking · Explain · Easy*

> [!success]- Interview answer
>
> A first-stage vector search can compare one query vector with many precomputed passage vectors quickly. A cross-encoder reranker reads each shortlisted passage together with the question and scores the pair. That lets it examine interactions such as a negation or an exception. I’d rerank eligible candidates after combining retrieval paths and before packing the prompt. Joint scoring adds work per pair, so I’d tune shortlist size against quality and latency.

> [!example]- Reasoning and worked example
>
> A search for “Can I return an unopened sale item?” brings back 30 passages. The general returns page ranks first and a sale-item exception ranks twelfth. A reranker scoring all 30 can promote the exception. Reranking only ten makes that recovery impossible. Check both shortlist coverage and final position.

> [!question]- Interviewer follow-ups
>
> **Can the scores be treated as probabilities?** Only after calibration for the task. Many rerankers provide relative scores.
>
> **Can reranking enforce access?** Authorization must already restrict the candidates before scoring.
>
> **What if reranking is slow?** Batch pairs, reduce candidate count where recall permits and compare with the first-stage ordering.

> [!hint]- Quick revision
>
> Retrieve broadly, score pairs, pack selectively. Missing candidates stay missing.
>
> **Search terms** · cross-encoder, bi-encoder, candidate recall, reranking
>
> [Reference](https://www.sbert.net/examples/sentence_transformer/applications/retrieve_rerank/README.html)
>
> [Related question RAG-024](<04 - RAG and vector databases Querying and ranking.md#rag-024>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-026

How many candidates should you retrieve, rerank and actually send to the model?

*Rank 12 · Querying and ranking · Choose · Medium*

> [!success]- Interview answer
>
> I’d tune three decisions independently. Retrieval should find the required evidence often enough. Reranking should score enough of those candidates to move useful passages up within the latency budget. Context assembly should select the smallest set that covers the necessary claims, with room for instructions, citations and the answer. I’d choose the settings from measured gains on representative queries.

> [!example]- Reasoning and worked example
>
> Suppose the exception first appears at rank 18. Fetching 50 but reranking only the first ten misses it if the remainder is discarded. Reranking 25 moves it to second. With 900 evidence tokens, a 420-token rule and a 350-token exception leave 130 for labels and other context. A third 300-token duplicate adds no coverage.

> [!question]- Interviewer follow-ups
>
> **How do you find diminishing returns?** Plot required evidence coverage and latency at increasing depths on the same questions.
>
> **Should all queries have the same depth?** A verified exact lookup may need one passage while a comparison needs several.
>
> **Can increasing depth hurt?** More near-duplicates can displace rare evidence and consume scoring time.

> [!hint]- Quick revision
>
> Candidate depth controls opportunity. Reranking orders it. Context selection spends tokens.
>
> **Search terms** · top-k, reranking depth, context budget
>
> [Reference](https://www.sbert.net/examples/sentence_transformer/applications/retrieve_rerank/README.html)
>
> [Related question RAG-025](<04 - RAG and vector databases Querying and ranking.md#rag-025>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-027

How would you fuse a BM25 list and a vector list when their score ranges differ?

*Rank 19 · Querying and ranking · Trace · Medium*

> [!success]- Interview answer
>
> I’d use reciprocal rank fusion as a baseline when raw scores are incomparable. Identify each passage consistently across both lists. For every list containing the passage, add one divided by a positive smoothing constant plus its one-based rank. Missing passages contribute zero. Sort by the resulting total. This rewards agreement across retrievers while ignoring score magnitudes.

> [!example]- Reasoning and worked example
>
> With constant 60, lexical order A, B and dense order B, C give A about 0.01639, B about 0.03252 and C about 0.01613. B wins because it appears second and first. A stays ahead of C. If A alone exactly matches a required product ID, enforce that constraint separately from the fusion score.
>
> Now require an exact E-1042 match. If B names only E-1043, discard it regardless of its fused score. Apply the identifier constraint before selecting the shortlist where possible. If no compatible candidate remains, search again or withhold the answer.

> [!question]- Interviewer follow-ups
>
> **Why add a constant?** It softens the advantage of being first over being slightly lower.
>
> **Is the constant the number of retrieved results?** No. Retrieval depth controls who enters the lists, while the constant changes rank contributions.
>
> **What information is lost?** A narrow lead and a huge score gap look identical when ranks match.

> [!hint]- Quick revision
>
> Align passage IDs, add reciprocal rank contributions and test exact constraints.
>
> **Search terms** · RRF, hybrid search, score fusion
>
> [Reference](https://learn.microsoft.com/en-us/azure/search/hybrid-search-ranking)
>
> [Related question RAG-024](<04 - RAG and vector databases Querying and ranking.md#rag-024>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-028

A user asks “What about contractors?” after asking about staff leave. How do you retrieve for that follow-up?

*Rank 25 · Querying and ranking · Design · Medium*

> [!success]- Interview answer
>
> I’d resolve the reference using only the relevant conversation turns. Carry forward the leave type, location and date if they still apply, replace the employment category with contractors and form a standalone query. Keep the original wording available so we can detect a rewrite that invents constraints. If the conversation contains multiple plausible leave types, ask which one the user means.

> [!example]- Reasoning and worked example
>
> The earlier question was “How much parental leave do staff in Ireland get?” Rewrite the follow-up as “What parental leave policy applies to contractors in Ireland?” Retrieve contractor eligibility and exclusions. If the only hit is the staff entitlement, explain the missing contractor evidence instead of giving the staff allowance.
>
> “Actually, France” corrects the place, so search for parental leave for contractors in France. “New question, can I expense a train ticket?” drops the leave context. For “Who qualifies and how do they apply?” after the original contractor follow-up, issue two scoped queries on Irish contractor parental leave, one for eligibility and one for application steps. Verify each answer independently. A match on eligibility cannot supply an absent form or deadline.

> [!question]- Interviewer follow-ups
>
> **Should the rewrite include the previous answer’s number?** Avoid it unless the user explicitly asks about that number. It could bias retrieval.
>
> **Can a rewrite change permissions?** The authenticated access scope is established independently of the rewritten text.
>
> **How would you test the rewriter?** Include corrections, topic switches and ambiguous pronouns. Compare preserved constraints and relevant hits.

> [!hint]- Quick revision
>
> Resolve references, preserve explicit constraints, verify new evidence.
>
> **Search terms** · conversational retrieval, query rewriting, coreference
>
> [Reference](https://arxiv.org/abs/2005.11723)
>
> [Related question RAG-003](<01 - RAG and vector databases Pipeline and evidence.md#rag-003>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-029

How does BM25 rank documents and why can a rare product code matter more than a frequent term?

*Rank 31 · Querying and ranking · Explain · Medium*

> [!success]- Interview answer
>
> BM25 scores matching query terms using their rarity across documents, how often they occur in a document and how long that document is relative to the average. A rare term can discriminate between pages better than a common one. Repeated occurrences add progressively less score, and length normalization compensates for longer documents having more chances to match. All of this depends on how text is tokenized.

> [!example]- Reasoning and worked example
>
> In a thousand support pages, 800 mention “upload” but only three contain “E-1042”. If the analyzer preserves the code, matching it can contribute much more than another occurrence of upload. Inspect the indexed terms first. If the code becomes separate fragments, use an exact identifier field for product codes.
>
> Compare the E-1042 term alone. Let its inverse document frequency be 2, frequency f = 2 on each page, average length 100 words, k1 = 1 and b = 0.75. For length L the contribution is `2 × f × (k1 + 1) / (f + k1 × (1 − b + b × L/100))`. At 50 words it is 8/2.625 ≈ 3.05. At 200 words it is 8/3.75 ≈ 2.13. Set b to zero and both get 8/3 ≈ 2.67. Only length normalization changed.

> [!question]- Interviewer follow-ups
>
> **Can BM25 find a synonym with no shared terms?** Plain lexical matching needs a common indexed term or expansion. Dense search can supply alternatives.
>
> **What does k1 tune?** It controls how quickly extra occurrences of a term stop adding much score.
>
> **What happens when b is zero?** Document length normalization is disabled in the standard formula.

> [!hint]- Quick revision
>
> Reward informative matches, saturate repeated terms and inspect tokenization.
>
> **Search terms** · BM25, inverse document frequency, term saturation, length normalization
>
> [Reference](https://nlp.stanford.edu/IR-book/html/htmledition/okapi-bm25-a-non-binary-model-1.html)
>
> [Related question RAG-024](<04 - RAG and vector databases Querying and ranking.md#rag-024>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-030

Five top matches repeat one paragraph. How would you diversify results without hiding corroboration?

*Rank 36 · Querying and ranking · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d first identify why the results repeat. Merge overlapping spans from the same source revision and collapse copies that share a common origin. Preserve their provenance. For distinct passages, I’d consider maximal marginal relevance, which balances relevance to the query against similarity to what we’ve already selected. I’d keep a relevance floor and protect evidence from independent authorities when corroboration matters.

> [!example]- Reasoning and worked example
>
> Three hits are overlapping windows of the same return rule, a fourth is a mirror and the fifth is an independently approved regional policy. Merge the windows, attach the mirror as another location and retain the regional policy. Use the freed space to include the exception from rank six. Compare coverage of the rule and exception before and after.

> [!question]- Interviewer follow-ups
>
> **Why not limit each document to one hit?** The exception can be in another section of the same document.
>
> **Does different wording imply independence?** A paraphrase may derive from the same source. Check provenance.
>
> **How would you tune diversity?** Vary the relevance weight and inspect distinct fact coverage and off-topic selections.

> [!hint]- Quick revision
>
> Collapse copies by origin, reward additional evidence and preserve independent support.
>
> **Search terms** · MMR, diversity, deduplication, corroboration
>
> [Reference](https://www.cs.cmu.edu/~jgc/publication/The_Use_MMR_Diversity_Based_LTMIR_1998.pdf)
>
> [Related question RAG-026](<04 - RAG and vector databases Querying and ranking.md#rag-026>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-031

A question needs evidence from a warranty and a shipping agreement. How would you retrieve both?

*Rank 39 · Querying and ranking · Design · Hard*

> [!success]- Interview answer
>
> I’d break the request into the facts needed for the decision and keep shared constraints such as product, region and purchase date. Retrieve for each fact under the same permissions. Run independent searches in parallel and use a verified result as input when a later lookup depends on it. Reserve context for both sources and check that every conclusion has supporting evidence before answering.

> [!example]- Reasoning and worked example
>
> A buyer asks if a damaged replacement ships free. The warranty establishes replacement eligibility. The shipping agreement waives fees only for standard delivery. Cite each rule and state the delivery condition. If the shipping agreement is unavailable, confirm only the warranty entitlement and leave the fee unresolved.

> [!question]- Interviewer follow-ups
>
> **Why might a single top-ten list fail?** Ten nearly identical warranty passages can crowd out the shipping agreement.
>
> **How do you prevent runaway decomposition?** Limit subqueries, elapsed time and repeated lookups, and stop once the required facts are covered.
>
> **What if two sources use different product names?** Resolve an authoritative product ID before joining their rules.

> [!hint]- Quick revision
>
> List required facts, retrieve under shared constraints, verify the join and cite each part.
>
> **Search terms** · multi-hop retrieval, decomposition, evidence coverage
>
> [Reference](https://arxiv.org/abs/1809.09600)
>
> [Related question RAG-005](<01 - RAG and vector databases Pipeline and evidence.md#rag-005>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-032

When should you expand a query with synonyms or a hypothetical answer? How can expansion make results worse?

*Rank 44 · Querying and ranking · Compare · Medium*

> [!success]- Interview answer
>
> I’d try query expansion when user language differs from the vocabulary in the corpus. Start with controlled synonyms for known terms. Another approach, HyDE, generates a hypothetical document and embeds it to locate similarly worded real documents. I’d keep the original query as a separate retrieval path, preserve exact constraints and use only verified source passages as evidence.

> [!example]- Reasoning and worked example
>
> A customer asks why a card payment is “stuck”. Expanding to “pending authorization” can find a relevant guide. A generated example that invents a seven-day release period might bias results toward the wrong provider. Search the original wording too, constrain by the actual provider and omit any deadline absent from verified documents.
>
> In a fictional provider A collection, passage P says “A pending authorization holds the amount until the merchant completes or releases it.” Passage D says “Report a duplicate posted charge within seven days.” The question asks why a card payment is stuck. Generate “The pending card hold clears automatically after seven days” only as a search probe.
>
> Suppose the top hits on that same provider collection are D for the original wording, P for “pending authorization” and D for the embedded probe. Against the required passage P, recall at one is 0, 1 and 0 respectively. Pooling the paths recovers P. Cite P for the hold mechanism. D concerns duplicate charges and the probe supplies no evidence of a release deadline. Repeat across more questions before choosing an expansion strategy.

> [!question]- Interviewer follow-ups
>
> **When would you avoid expansion?** Exact identifiers and tightly specified legal or policy phrases can be damaged by paraphrasing.
>
> **How do you detect drift?** Compare required evidence recall and new irrelevant matches on the same questions.
>
> **Can the hypothetical text be cited?** No. It was generated to guide search and has no independent authority.

> [!hint]- Quick revision
>
> Expand vocabulary, preserve constraints, retrieve real evidence and measure drift.
>
> **Search terms** · HyDE, synonym expansion, query drift
>
> [Reference](https://arxiv.org/abs/2212.10496)
>
> [Related question RAG-024](<04 - RAG and vector databases Querying and ranking.md#rag-024>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)
