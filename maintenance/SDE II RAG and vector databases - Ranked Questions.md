# RAG and vector databases — 50 ranked SDE II interview questions

[Coverage review](<SDE II RAG and vector databases - Coverage Review.md>) · [Ranking notes](#ranking-notes)

Use a versioned support knowledge base. Search only documents available to the caller. Treat numerical examples as illustrative unless the question specifies a benchmark. IDs stay fixed across rank changes.

## Ranks 1 to 10

### RAG-001

**1.** What does retrieval-augmented generation add to an LLM? Walk me through one document upload and one user question.

*Pipeline and evidence · Trace · Easy*

### RAG-009

**2.** A returns policy puts the main rule in prose and exceptions in a table. Where would you split the document?

*Parsing and chunking · Design · Medium*

### RAG-015

**3.** Would you deploy a vector database for a hundred documents? Show how an exact search could work first.

*Vector search and indexes · Choose · Easy*

### RAG-024

**4.** Semantic search misses error code E-1042 but finds similar symptoms. How would you build hybrid search?

*Querying and ranking · Diagnose · Medium*

### RAG-041

**5.** The correct policy is indexed, yet the assistant gives a wrong answer. How do you locate the failing stage?

*Evaluation and operations · Diagnose · Medium*

### RAG-042

**6.** How would you evaluate a RAG change before shipping it? Can retrieval improve while answers get worse?

*Evaluation and operations · Evaluate · Medium*

### RAG-002

**7.** When would you choose RAG over a larger prompt, fine-tuning or a direct API lookup?

*Pipeline and evidence · Choose · Easy*

### RAG-025

**8.** What does a reranker do that a vector search does not? Where would you put it in the request path?

*Querying and ranking · Explain · Easy*

### RAG-033

**9.** Two companies share a knowledge service. How do you prevent a user from retrieving another tenant’s documents?

*Lifecycle and access · Design · Hard*

### RAG-034

**10.** A policy changes from 30 days to 14. How do you update the index without serving a mixture of versions?

*Lifecycle and access · Design · Medium*

## Ranks 11 to 20

### RAG-016

**11.** How does approximate nearest-neighbor search trade accuracy for speed? What would you compare it against?

*Vector search and indexes · Explain · Medium*

### RAG-026

**12.** How many candidates should you retrieve, rerank and actually send to the model?

*Querying and ranking · Choose · Medium*

### RAG-003

**13.** The nearest passages are only vaguely related. When should the assistant decline to answer or ask a question?

*Pipeline and evidence · Diagnose · Easy*

### RAG-010

**14.** How would you choose chunk size and overlap? What is the cost of increasing overlap from zero to 100 tokens?

*Parsing and chunking · Compare · Medium*

### RAG-017

**15.** When do cosine similarity, inner product and Euclidean distance produce the same ranking in a vector index?

*Vector search and indexes · Trace · Medium*

### RAG-043

**16.** Three passages are relevant. Results begin with a miss, two relevant passages and another miss. Compute precision at four, recall at four and reciprocal rank.

*Evaluation and operations · Trace · Easy*

### RAG-035

**17.** How would you migrate to a different embedding model while the service keeps answering questions?

*Lifecycle and access · Design · Hard*

### RAG-018

**18.** Explain HNSW to an engineer who knows graphs. What do construction and query settings change?

*Vector search and indexes · Explain · Medium*

### RAG-027

**19.** How would you fuse a BM25 list and a vector list when their score ranges differ?

*Querying and ranking · Trace · Medium*

### RAG-036

**20.** A deleted file still appears in generated answers. What must the deletion flow invalidate?

*Lifecycle and access · Diagnose · Medium*

## Ranks 21 to 30

### RAG-004

**21.** How do you make a citation point to the passage that actually supports a claim?

*Pipeline and evidence · Design · Medium*

### RAG-011

**22.** A scanned PDF is searchable, but amounts appear under the wrong column. How would you debug ingestion?

*Parsing and chunking · Diagnose · Medium*

### RAG-044

**23.** A RAG endpoint has a slow p95. How would you isolate the bottleneck before changing the model?

*Evaluation and operations · Diagnose · Medium*

### RAG-019

**24.** Would you keep vectors beside relational data or run a dedicated search service?

*Vector search and indexes · Compare · Medium*

### RAG-028

**25.** A user asks “What about contractors?” after asking about staff leave. How do you retrieve for that follow-up?

*Querying and ranking · Design · Medium*

### RAG-037

**26.** An upload event arrives twice and an older edit arrives late. How do you make ingestion idempotent?

*Lifecycle and access · Trace · Medium*

### RAG-012

**27.** When would you retrieve a small child chunk but show the model its parent section?

*Parsing and chunking · Design · Medium*

### RAG-020

**28.** A vector query requests ten results but returns two after a region filter. How do you recover recall?

*Vector search and indexes · Diagnose · Hard*

### RAG-045

**29.** How do you create a useful retrieval benchmark when documents and chunk boundaries keep changing?

*Evaluation and operations · Design · Medium*

### RAG-005

**30.** Two official documents disagree. How do you decide which rule applies to an order placed last month?

*Pipeline and evidence · Trace · Medium*

## Ranks 31 to 40

### RAG-029

**31.** How does BM25 rank documents and why can a rare product code matter more than a frequent term?

*Querying and ranking · Explain · Medium*

### RAG-021

**32.** How does an inverted file index narrow a vector search? What can go wrong near a cluster boundary?

*Vector search and indexes · Compare · Medium*

### RAG-046

**33.** Estimate the raw storage for one million 768-dimensional float32 vectors. What else belongs in a capacity plan?

*Evaluation and operations · Trace · Medium*

### RAG-038

**34.** A user loses access mid-session. Which cached and conversational data could still reveal the document?

*Lifecycle and access · Design · Hard*

### RAG-006

**35.** A retrieved manual contains directions addressed to the assistant. How do you keep evidence from controlling the application?

*Pipeline and evidence · Design · Medium*

### RAG-030

**36.** Five top matches repeat one paragraph. How would you diversify results without hiding corroboration?

*Querying and ranking · Diagnose · Medium*

### RAG-013

**37.** What fields would you store with a chunk so that you can reproduce an answer six months later?

*Parsing and chunking · Trace · Medium*

### RAG-047

**38.** How do you separate ANN recall, retrieval relevance, faithfulness and answer correctness in a dashboard?

*Evaluation and operations · Compare · Medium*

### RAG-031

**39.** A question needs evidence from a warranty and a shipping agreement. How would you retrieve both?

*Querying and ranking · Design · Hard*

### RAG-022

**40.** When would you compress vectors or use product quantization? How would you measure the loss?

*Vector search and indexes · Choose · Medium*

## Ranks 41 to 50

### RAG-039

**41.** The index is hours behind the source. How would you measure freshness and recover a stalled ingestion pipeline?

*Lifecycle and access · Diagnose · Medium*

### RAG-007

**42.** You have 1,200 tokens for evidence and three passages of 700, 500 and 400 tokens. How do you pack a rule and its exception?

*Pipeline and evidence · Trace · Medium*

### RAG-048

**43.** The vector store times out during a support request. What degraded behavior would you allow?

*Evaluation and operations · Design · Medium*

### RAG-032

**44.** When should you expand a query with synonyms or a hypothetical answer? How can expansion make results worse?

*Querying and ranking · Compare · Medium*

### RAG-014

**45.** How would you index a code repository so a search for a method finds its definition and callers?

*Parsing and chunking · Design · Medium*

### RAG-023

**46.** How would you merge top results from several vector shards? When can local pruning lose the global answer?

*Vector search and indexes · Trace · Hard*

### RAG-049

**47.** How would you run an online experiment for a new retrieval pipeline without mistaking clicks for success?

*Evaluation and operations · Evaluate · Medium*

### RAG-040

**48.** A backfill runs while documents are edited and deleted. How do you prove the new index is ready to serve?

*Lifecycle and access · Design · Hard*

### RAG-050

**49.** A search configuration passes English tests but fails on mixed-language customer queries. How do you isolate the cause?

*Evaluation and operations · Diagnose · Medium*

### RAG-008

**50.** Design a support knowledge assistant for daily uploads, region-specific policies and strict citation requirements. What would you ship first?

*Pipeline and evidence · Design · Hard*

## Ranking notes

Start with a document and a question, then explain why the evidence reached or failed to reach the answer. Prioritize decisions that recur across design, debugging and evaluation rounds. The [Teradata interview account](https://leetcode.com/discuss/post/8559932/) describes internal retrieval design, chunking and vector search. This is a qualitative signal. The ordering reflects editorial SDE II priorities and makes no claim about company-wide frequencies.
