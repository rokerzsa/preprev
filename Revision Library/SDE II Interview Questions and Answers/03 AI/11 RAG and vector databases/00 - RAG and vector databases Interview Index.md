# RAG and vector databases interview index

[Master question index](<../../00.01 - Master Question Index.md>) · [All interview routes](<../../00.00 - Start Here.md>) · [AI topic directory](<../../../AI Engineering/00.01 - AI Engineering - Topic directory.md#rag>)

Use a versioned support knowledge base. Search only documents available to the caller. Treat numerical examples as illustrative unless the question specifies a benchmark. Try the question before opening the answer. Ranks reflect study priority.

## Ranks 1 to 10

**1.** [RAG-001](<01 - RAG and vector databases Pipeline and evidence.md#rag-001>) · What does retrieval-augmented generation add to an LLM? Walk me through one document upload and one user question.

**2.** [RAG-009](<02 - RAG and vector databases Parsing and chunking.md#rag-009>) · A returns policy puts the main rule in prose and exceptions in a table. Where would you split the document?

**3.** [RAG-015](<03 - RAG and vector databases Vector search and indexes.md#rag-015>) · Would you deploy a vector database for a hundred documents? Show how an exact search could work first.

**4.** [RAG-024](<04 - RAG and vector databases Querying and ranking.md#rag-024>) · Semantic search misses error code E-1042 but finds similar symptoms. How would you build hybrid search?

**5.** [RAG-041](<06 - RAG and vector databases Evaluation and operations.md#rag-041>) · The correct policy is indexed, yet the assistant gives a wrong answer. How do you locate the failing stage?

**6.** [RAG-042](<06 - RAG and vector databases Evaluation and operations.md#rag-042>) · How would you evaluate a RAG change before shipping it? Can retrieval improve while answers get worse?

**7.** [RAG-002](<01 - RAG and vector databases Pipeline and evidence.md#rag-002>) · When would you choose RAG over a larger prompt, fine-tuning or a direct API lookup?

**8.** [RAG-025](<04 - RAG and vector databases Querying and ranking.md#rag-025>) · What does a reranker do that a vector search does not? Where would you put it in the request path?

**9.** [RAG-033](<05 - RAG and vector databases Lifecycle and access.md#rag-033>) · Two companies share a knowledge service. How do you prevent a user from retrieving another tenant’s documents?

**10.** [RAG-034](<05 - RAG and vector databases Lifecycle and access.md#rag-034>) · A policy changes from 30 days to 14. How do you update the index without serving a mixture of versions?

## Ranks 11 to 25

**11.** [RAG-016](<03 - RAG and vector databases Vector search and indexes.md#rag-016>) · How does approximate nearest-neighbor search trade accuracy for speed? What would you compare it against?

**12.** [RAG-026](<04 - RAG and vector databases Querying and ranking.md#rag-026>) · How many candidates should you retrieve, rerank and actually send to the model?

**13.** [RAG-003](<01 - RAG and vector databases Pipeline and evidence.md#rag-003>) · The nearest passages are only vaguely related. When should the assistant decline to answer or ask a question?

**14.** [RAG-010](<02 - RAG and vector databases Parsing and chunking.md#rag-010>) · How would you choose chunk size and overlap? What is the cost of increasing overlap from zero to 100 tokens?

**15.** [RAG-017](<03 - RAG and vector databases Vector search and indexes.md#rag-017>) · When do cosine similarity, inner product and Euclidean distance produce the same ranking in a vector index?

**16.** [RAG-043](<06 - RAG and vector databases Evaluation and operations.md#rag-043>) · Three passages are relevant. Results begin with a miss, two relevant passages and another miss. Compute precision at four, recall at four and reciprocal rank.

**17.** [RAG-035](<05 - RAG and vector databases Lifecycle and access.md#rag-035>) · How would you migrate to a different embedding model while the service keeps answering questions?

**18.** [RAG-018](<03 - RAG and vector databases Vector search and indexes.md#rag-018>) · Explain HNSW to an engineer who knows graphs. What do construction and query settings change?

**19.** [RAG-027](<04 - RAG and vector databases Querying and ranking.md#rag-027>) · How would you fuse a BM25 list and a vector list when their score ranges differ?

**20.** [RAG-036](<05 - RAG and vector databases Lifecycle and access.md#rag-036>) · A deleted file still appears in generated answers. What must the deletion flow invalidate?

**21.** [RAG-004](<01 - RAG and vector databases Pipeline and evidence.md#rag-004>) · How do you make a citation point to the passage that actually supports a claim?

**22.** [RAG-011](<02 - RAG and vector databases Parsing and chunking.md#rag-011>) · A scanned PDF is searchable, but amounts appear under the wrong column. How would you debug ingestion?

**23.** [RAG-044](<06 - RAG and vector databases Evaluation and operations.md#rag-044>) · A RAG endpoint has a slow p95. How would you isolate the bottleneck before changing the model?

**24.** [RAG-019](<03 - RAG and vector databases Vector search and indexes.md#rag-019>) · Would you keep vectors beside relational data or run a dedicated search service?

**25.** [RAG-028](<04 - RAG and vector databases Querying and ranking.md#rag-028>) · A user asks “What about contractors?” after asking about staff leave. How do you retrieve for that follow-up?

## Ranks 26 to 50

**26.** [RAG-037](<05 - RAG and vector databases Lifecycle and access.md#rag-037>) · An upload event arrives twice and an older edit arrives late. How do you make ingestion idempotent?

**27.** [RAG-012](<02 - RAG and vector databases Parsing and chunking.md#rag-012>) · When would you retrieve a small child chunk but show the model its parent section?

**28.** [RAG-020](<03 - RAG and vector databases Vector search and indexes.md#rag-020>) · A vector query requests ten results but returns two after a region filter. How do you recover recall?

**29.** [RAG-045](<06 - RAG and vector databases Evaluation and operations.md#rag-045>) · How do you create a useful retrieval benchmark when documents and chunk boundaries keep changing?

**30.** [RAG-005](<01 - RAG and vector databases Pipeline and evidence.md#rag-005>) · Two official documents disagree. How do you decide which rule applies to an order placed last month?

**31.** [RAG-029](<04 - RAG and vector databases Querying and ranking.md#rag-029>) · How does BM25 rank documents and why can a rare product code matter more than a frequent term?

**32.** [RAG-021](<03 - RAG and vector databases Vector search and indexes.md#rag-021>) · How does an inverted file index narrow a vector search? What can go wrong near a cluster boundary?

**33.** [RAG-046](<06 - RAG and vector databases Evaluation and operations.md#rag-046>) · Estimate the raw storage for one million 768-dimensional float32 vectors. What else belongs in a capacity plan?

**34.** [RAG-038](<05 - RAG and vector databases Lifecycle and access.md#rag-038>) · A user loses access mid-session. Which cached and conversational data could still reveal the document?

**35.** [RAG-006](<01 - RAG and vector databases Pipeline and evidence.md#rag-006>) · A retrieved manual contains directions addressed to the assistant. How do you keep evidence from controlling the application?

**36.** [RAG-030](<04 - RAG and vector databases Querying and ranking.md#rag-030>) · Five top matches repeat one paragraph. How would you diversify results without hiding corroboration?

**37.** [RAG-013](<02 - RAG and vector databases Parsing and chunking.md#rag-013>) · What fields would you store with a chunk so that you can reproduce an answer six months later?

**38.** [RAG-047](<06 - RAG and vector databases Evaluation and operations.md#rag-047>) · How do you separate ANN recall, retrieval relevance, faithfulness and answer correctness in a dashboard?

**39.** [RAG-031](<04 - RAG and vector databases Querying and ranking.md#rag-031>) · A question needs evidence from a warranty and a shipping agreement. How would you retrieve both?

**40.** [RAG-022](<03 - RAG and vector databases Vector search and indexes.md#rag-022>) · When would you compress vectors or use product quantization? How would you measure the loss?

**41.** [RAG-039](<05 - RAG and vector databases Lifecycle and access.md#rag-039>) · The index is hours behind the source. How would you measure freshness and recover a stalled ingestion pipeline?

**42.** [RAG-007](<01 - RAG and vector databases Pipeline and evidence.md#rag-007>) · You have 1,200 tokens for evidence and three passages of 700, 500 and 400 tokens. How do you pack a rule and its exception?

**43.** [RAG-048](<06 - RAG and vector databases Evaluation and operations.md#rag-048>) · The vector store times out during a support request. What degraded behavior would you allow?

**44.** [RAG-032](<04 - RAG and vector databases Querying and ranking.md#rag-032>) · When should you expand a query with synonyms or a hypothetical answer? How can expansion make results worse?

**45.** [RAG-014](<02 - RAG and vector databases Parsing and chunking.md#rag-014>) · How would you index a code repository so a search for a method finds its definition and callers?

**46.** [RAG-023](<03 - RAG and vector databases Vector search and indexes.md#rag-023>) · How would you merge top results from several vector shards? When can local pruning lose the global answer?

**47.** [RAG-049](<06 - RAG and vector databases Evaluation and operations.md#rag-049>) · How would you run an online experiment for a new retrieval pipeline without mistaking clicks for success?

**48.** [RAG-040](<05 - RAG and vector databases Lifecycle and access.md#rag-040>) · A backfill runs while documents are edited and deleted. How do you prove the new index is ready to serve?

**49.** [RAG-050](<06 - RAG and vector databases Evaluation and operations.md#rag-050>) · A search configuration passes English tests but fails on mixed-language customer queries. How do you isolate the cause?

**50.** [RAG-008](<01 - RAG and vector databases Pipeline and evidence.md#rag-008>) · Design a support knowledge assistant for daily uploads, region-specific policies and strict citation requirements. What would you ship first?

## By topic

**Pipeline and evidence** · [RAG-001](<01 - RAG and vector databases Pipeline and evidence.md#rag-001>) · [RAG-002](<01 - RAG and vector databases Pipeline and evidence.md#rag-002>) · [RAG-003](<01 - RAG and vector databases Pipeline and evidence.md#rag-003>) · [RAG-004](<01 - RAG and vector databases Pipeline and evidence.md#rag-004>) · [RAG-005](<01 - RAG and vector databases Pipeline and evidence.md#rag-005>) · [RAG-006](<01 - RAG and vector databases Pipeline and evidence.md#rag-006>) · [RAG-007](<01 - RAG and vector databases Pipeline and evidence.md#rag-007>) · [RAG-008](<01 - RAG and vector databases Pipeline and evidence.md#rag-008>)

**Parsing and chunking** · [RAG-009](<02 - RAG and vector databases Parsing and chunking.md#rag-009>) · [RAG-010](<02 - RAG and vector databases Parsing and chunking.md#rag-010>) · [RAG-011](<02 - RAG and vector databases Parsing and chunking.md#rag-011>) · [RAG-012](<02 - RAG and vector databases Parsing and chunking.md#rag-012>) · [RAG-013](<02 - RAG and vector databases Parsing and chunking.md#rag-013>) · [RAG-014](<02 - RAG and vector databases Parsing and chunking.md#rag-014>)

**Vector search and indexes** · [RAG-015](<03 - RAG and vector databases Vector search and indexes.md#rag-015>) · [RAG-016](<03 - RAG and vector databases Vector search and indexes.md#rag-016>) · [RAG-017](<03 - RAG and vector databases Vector search and indexes.md#rag-017>) · [RAG-018](<03 - RAG and vector databases Vector search and indexes.md#rag-018>) · [RAG-019](<03 - RAG and vector databases Vector search and indexes.md#rag-019>) · [RAG-020](<03 - RAG and vector databases Vector search and indexes.md#rag-020>) · [RAG-021](<03 - RAG and vector databases Vector search and indexes.md#rag-021>) · [RAG-022](<03 - RAG and vector databases Vector search and indexes.md#rag-022>) · [RAG-023](<03 - RAG and vector databases Vector search and indexes.md#rag-023>)

**Querying and ranking** · [RAG-024](<04 - RAG and vector databases Querying and ranking.md#rag-024>) · [RAG-025](<04 - RAG and vector databases Querying and ranking.md#rag-025>) · [RAG-026](<04 - RAG and vector databases Querying and ranking.md#rag-026>) · [RAG-027](<04 - RAG and vector databases Querying and ranking.md#rag-027>) · [RAG-028](<04 - RAG and vector databases Querying and ranking.md#rag-028>) · [RAG-029](<04 - RAG and vector databases Querying and ranking.md#rag-029>) · [RAG-030](<04 - RAG and vector databases Querying and ranking.md#rag-030>) · [RAG-031](<04 - RAG and vector databases Querying and ranking.md#rag-031>) · [RAG-032](<04 - RAG and vector databases Querying and ranking.md#rag-032>)

**Evaluation and operations** · [RAG-041](<06 - RAG and vector databases Evaluation and operations.md#rag-041>) · [RAG-042](<06 - RAG and vector databases Evaluation and operations.md#rag-042>) · [RAG-043](<06 - RAG and vector databases Evaluation and operations.md#rag-043>) · [RAG-044](<06 - RAG and vector databases Evaluation and operations.md#rag-044>) · [RAG-045](<06 - RAG and vector databases Evaluation and operations.md#rag-045>) · [RAG-046](<06 - RAG and vector databases Evaluation and operations.md#rag-046>) · [RAG-047](<06 - RAG and vector databases Evaluation and operations.md#rag-047>) · [RAG-048](<06 - RAG and vector databases Evaluation and operations.md#rag-048>) · [RAG-049](<06 - RAG and vector databases Evaluation and operations.md#rag-049>) · [RAG-050](<06 - RAG and vector databases Evaluation and operations.md#rag-050>)

**Lifecycle and access** · [RAG-033](<05 - RAG and vector databases Lifecycle and access.md#rag-033>) · [RAG-034](<05 - RAG and vector databases Lifecycle and access.md#rag-034>) · [RAG-035](<05 - RAG and vector databases Lifecycle and access.md#rag-035>) · [RAG-036](<05 - RAG and vector databases Lifecycle and access.md#rag-036>) · [RAG-037](<05 - RAG and vector databases Lifecycle and access.md#rag-037>) · [RAG-038](<05 - RAG and vector databases Lifecycle and access.md#rag-038>) · [RAG-039](<05 - RAG and vector databases Lifecycle and access.md#rag-039>) · [RAG-040](<05 - RAG and vector databases Lifecycle and access.md#rag-040>)

## By exercise

**Trace** · [RAG-001](<01 - RAG and vector databases Pipeline and evidence.md#rag-001>) · [RAG-017](<03 - RAG and vector databases Vector search and indexes.md#rag-017>) · [RAG-043](<06 - RAG and vector databases Evaluation and operations.md#rag-043>) · [RAG-027](<04 - RAG and vector databases Querying and ranking.md#rag-027>) · [RAG-037](<05 - RAG and vector databases Lifecycle and access.md#rag-037>) · [RAG-005](<01 - RAG and vector databases Pipeline and evidence.md#rag-005>) · [RAG-046](<06 - RAG and vector databases Evaluation and operations.md#rag-046>) · [RAG-013](<02 - RAG and vector databases Parsing and chunking.md#rag-013>) · [RAG-007](<01 - RAG and vector databases Pipeline and evidence.md#rag-007>) · [RAG-023](<03 - RAG and vector databases Vector search and indexes.md#rag-023>)

**Design** · [RAG-009](<02 - RAG and vector databases Parsing and chunking.md#rag-009>) · [RAG-033](<05 - RAG and vector databases Lifecycle and access.md#rag-033>) · [RAG-034](<05 - RAG and vector databases Lifecycle and access.md#rag-034>) · [RAG-035](<05 - RAG and vector databases Lifecycle and access.md#rag-035>) · [RAG-004](<01 - RAG and vector databases Pipeline and evidence.md#rag-004>) · [RAG-028](<04 - RAG and vector databases Querying and ranking.md#rag-028>) · [RAG-012](<02 - RAG and vector databases Parsing and chunking.md#rag-012>) · [RAG-045](<06 - RAG and vector databases Evaluation and operations.md#rag-045>) · [RAG-038](<05 - RAG and vector databases Lifecycle and access.md#rag-038>) · [RAG-006](<01 - RAG and vector databases Pipeline and evidence.md#rag-006>) · [RAG-031](<04 - RAG and vector databases Querying and ranking.md#rag-031>) · [RAG-048](<06 - RAG and vector databases Evaluation and operations.md#rag-048>) · [RAG-014](<02 - RAG and vector databases Parsing and chunking.md#rag-014>) · [RAG-040](<05 - RAG and vector databases Lifecycle and access.md#rag-040>) · [RAG-008](<01 - RAG and vector databases Pipeline and evidence.md#rag-008>)

**Choose** · [RAG-015](<03 - RAG and vector databases Vector search and indexes.md#rag-015>) · [RAG-002](<01 - RAG and vector databases Pipeline and evidence.md#rag-002>) · [RAG-026](<04 - RAG and vector databases Querying and ranking.md#rag-026>) · [RAG-022](<03 - RAG and vector databases Vector search and indexes.md#rag-022>)

**Diagnose** · [RAG-024](<04 - RAG and vector databases Querying and ranking.md#rag-024>) · [RAG-041](<06 - RAG and vector databases Evaluation and operations.md#rag-041>) · [RAG-003](<01 - RAG and vector databases Pipeline and evidence.md#rag-003>) · [RAG-036](<05 - RAG and vector databases Lifecycle and access.md#rag-036>) · [RAG-011](<02 - RAG and vector databases Parsing and chunking.md#rag-011>) · [RAG-044](<06 - RAG and vector databases Evaluation and operations.md#rag-044>) · [RAG-020](<03 - RAG and vector databases Vector search and indexes.md#rag-020>) · [RAG-030](<04 - RAG and vector databases Querying and ranking.md#rag-030>) · [RAG-039](<05 - RAG and vector databases Lifecycle and access.md#rag-039>) · [RAG-050](<06 - RAG and vector databases Evaluation and operations.md#rag-050>)

**Evaluate** · [RAG-042](<06 - RAG and vector databases Evaluation and operations.md#rag-042>) · [RAG-049](<06 - RAG and vector databases Evaluation and operations.md#rag-049>)

**Explain** · [RAG-025](<04 - RAG and vector databases Querying and ranking.md#rag-025>) · [RAG-016](<03 - RAG and vector databases Vector search and indexes.md#rag-016>) · [RAG-018](<03 - RAG and vector databases Vector search and indexes.md#rag-018>) · [RAG-029](<04 - RAG and vector databases Querying and ranking.md#rag-029>)

**Compare** · [RAG-010](<02 - RAG and vector databases Parsing and chunking.md#rag-010>) · [RAG-019](<03 - RAG and vector databases Vector search and indexes.md#rag-019>) · [RAG-021](<03 - RAG and vector databases Vector search and indexes.md#rag-021>) · [RAG-047](<06 - RAG and vector databases Evaluation and operations.md#rag-047>) · [RAG-032](<04 - RAG and vector databases Querying and ranking.md#rag-032>)
