# RAG and vector databases · Vector search and indexes

[RAG and vector databases interview index](<00 - RAG and vector databases Interview Index.md>)

[Rank 3 · RAG-015](#rag-015) · [Rank 11 · RAG-016](#rag-016) · [Rank 15 · RAG-017](#rag-017) · [Rank 18 · RAG-018](#rag-018) · [Rank 24 · RAG-019](#rag-019) · [Rank 28 · RAG-020](#rag-020) · [Rank 32 · RAG-021](#rag-021) · [Rank 40 · RAG-022](#rag-022) · [Rank 46 · RAG-023](#rag-023)

## RAG-015

Would you deploy a vector database for a hundred documents? Show how an exact search could work first.

*Rank 3 · Vector search and indexes · Choose · Easy*

> [!success]- Interview answer
>
> I’d count passages, dimensions, query rate and update frequency first. A hundred short documents might yield only a thousand vectors. I’d start with an exact scan of eligible passages and use it as a baseline even if we later add an approximate index. With unit vectors, sorting by descending dot product gives cosine order. A dedicated store becomes attractive when filtering, persistence, concurrent updates or measured latency justify its operating cost.

> [!example]- Reasoning and worked example
>
> ~~~python
> def search(query, rows, allowed, k):
>     def score(row):
>         return sum(x*y for x, y in zip(query, row[1], strict=True))
>     visible = (row for row in rows if row[0] in allowed)
>     return sorted(visible, key=lambda row: (-score(row), row[0]))[:k]
>
> rows = [("A", [0.8, 0.6]), ("B", [0, 1]), ("C", [1, 0])]
> print([row_id for row_id, _ in search([1, 0], rows, {"A", "B"}, k=2)])
> ~~~
>
> Take query [1, 0] and unit vectors A [0.8, 0.6], B [0, 1] and C [1, 0]. The service supplies an allowed set of A and B. Searching for two hits returns A then B. C has the highest global score but is ineligible. At 1,000 passages of 768 dimensions a scan evaluates 768,000 coordinate products before sorting.

> [!question]- Interviewer follow-ups
>
> **Why break ties by ID?** Stable ordering makes tests and repeated queries reproducible.
>
> **Why not always sort everything?** A bounded heap reduces selection work for small k. An optimized matrix multiply can accelerate scoring.
>
> **Can exact search still miss a relevant document?** Yes. It is exact for the chosen score, which may model relevance poorly.

> [!hint]- Quick revision
>
> Count passages, filter first, scan exactly and benchmark before indexing.
>
> **Search terms** · brute force, exact nearest neighbors, cosine, top-k
>
> [Reference](https://github.com/pgvector/pgvector)
>
> [Related question RAG-024](<04 - RAG and vector databases Querying and ranking.md#rag-024>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-016

How does approximate nearest-neighbor search trade accuracy for speed? What would you compare it against?

*Rank 11 · Vector search and indexes · Explain · Medium*

> [!success]- Interview answer
>
> An exact scan compares the query with every eligible vector. An approximate nearest-neighbor index saves work by exploring promising regions, so it can miss a true neighbor. I’d freeze the vectors, query set, distance function and filters. For each query I’d compare the approximate top results with the exact top results, then vary search effort and measure recall, tail latency and memory under representative concurrency.

> [!example]- Reasoning and worked example
>
> Exact search returns A, B, C, D and E. Approximate search returns A, C, D, E and F. Four of five IDs overlap, giving 80% ANN recall at five. If B contains the only applicable exception, that one miss could invalidate the entire answer. Assess labeled evidence coverage separately.

> [!question]- Interviewer follow-ups
>
> **Why use the same filters?** Otherwise the two searches rank different populations and disagreement can come from eligibility.
>
> **What about tied distances?** Specify deterministic tie handling or allow interchangeable results at the cutoff.
>
> **When might exact search win?** A selective filter may leave so few rows that scanning them costs less than traversing an index.

> [!hint]- Quick revision
>
> Freeze inputs, compare top sets, sweep search effort and verify answer impact.
>
> **Search terms** · ANN recall, filtered exact baseline, tail latency
>
> [Reference](https://github.com/pgvector/pgvector)
>
> [Related question RAG-015](<03 - RAG and vector databases Vector search and indexes.md#rag-015>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-017

When do cosine similarity, inner product and Euclidean distance produce the same ranking in a vector index?

*Rank 15 · Vector search and indexes · Trace · Medium*

> [!success]- Interview answer
>
> For unit vectors, cosine equals the dot product. Squared Euclidean distance expands to the sum of the squared lengths minus twice the dot product, so here it is two minus twice the cosine. Maximizing similarity therefore minimizes distance. More generally, for a fixed nonzero query, equal nonzero candidate lengths suffice. With varying lengths, magnitudes can change the ordering.

> [!example]- Reasoning and worked example
>
> Query [1, 0] scores 0.8 against [0.8, 0.6] and zero against [0, 1]. Squared distances are 0.4 and 2. Now compare [4, 3] with [1, 0]. Dot product prefers the first, 4 versus 1. Cosine prefers the second, 1 versus 0.8. Euclidean distance also prefers the exact match.
>
> Equal rankings still leave a cutoff to choose. Suppose held-out relevant pairs score 0.92 and 0.76 by cosine. Irrelevant pairs score 0.81 and 0.35. Accepting scores ≥ 0.80 gives one correct hit out of two returned and loses one relevant pair. At 0.75 both relevant pairs survive among three returns. Prefer the latter if the next stage can reject the extra candidate cheaply. Validate on a separate, representative set before deployment.

> [!question]- Interviewer follow-ups
>
> **Can I normalize only the query?** That leaves candidate lengths free to influence inner product.
>
> **What if an embedding is zero?** Cosine is undefined. Investigate the encoding failure before indexing.
>
> **Why might I keep magnitude?** Some models learn useful magnitude signals. Test the scoring rule used in training.

> [!hint]- Quick revision
>
> For unit vectors, squared distance equals two minus twice the dot product.
>
> **Search terms** · L2 distance, unit norm, maximum inner product
>
> [Reference](https://github.com/facebookresearch/faiss/wiki/MetricType-and-distances)
>
> [Related question RAG-015](<03 - RAG and vector databases Vector search and indexes.md#rag-015>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-018

Explain HNSW to an engineer who knows graphs. What do construction and query settings change?

*Rank 18 · Vector search and indexes · Explain · Medium*

> [!success]- Interview answer
>
> HNSW builds several layers of proximity graphs. Every vector is in the bottom layer and fewer vectors appear higher up. A query starts high, moves toward closer neighbors and descends using the current best location. At the bottom it explores a wider set of candidates. Connectivity affects storage and navigation. Construction search effort affects graph quality and build time. Query search breadth trades latency against recall.

> [!example]- Reasoning and worked example
>
> Imagine the upper graph gets us from a general support node to a returns node. The bottom graph contains nearby seasonal and damaged-item policies. A narrow search might stop around the seasonal policy. Keeping additional candidates can expose a path to the damaged-item exception. Check improvement against exact search on the same queries.
>
> Try this illustrative replay on one graph with the same filters, top two and 100 queries. Vary only query breadth. At 8, 170 of 200 exact eligible neighbors return, the damaged-item exception is missing on the example query and p95 is 12 ms. At 32, 194 return, including the exception, at 23 ms. At 64, 198 return at 39 ms. For recall ≥ 95% and p95 ≤ 25 ms, choose 32. The three recalls are 85%, 97% and 99%. Repeat on narrow filters before relying on that choice.

> [!question]- Interviewer follow-ups
>
> **What does M control?** The graph’s connection budget. Larger values generally consume more memory.
>
> **How do efConstruction and efSearch differ?** One controls exploration while inserting nodes and the other controls search at query time.
>
> **Can I request five results while exploring many more?** Yes. Search breadth and returned count serve different purposes.

> [!hint]- Quick revision
>
> Navigate sparse upper layers, explore the base, tune construction separately from query effort.
>
> **Search terms** · HNSW, graph index, efConstruction, efSearch
>
> [Reference](https://arxiv.org/abs/1603.09320)
>
> [Related question RAG-016](<03 - RAG and vector databases Vector search and indexes.md#rag-016>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-019

Would you keep vectors beside relational data or run a dedicated search service?

*Rank 24 · Vector search and indexes · Compare · Medium*

> [!success]- Interview answer
>
> I’d start with the existing relational database if passage metadata, access rules and source updates already live there and representative searches meet our targets. That keeps joins and transactional publication simpler. A separate service can isolate search load and support independent scaling or specialized ranking. It also creates a second copy that must follow edits, revocations and deletes. I’d compare both under mixed read and write load.

> [!example]- Reasoning and worked example
>
> A team already stores product manuals and product permissions in PostgreSQL. Test filtered vector queries while normal order traffic runs. If a rebuild pushes order latency beyond its target, try isolating the workload. If a separate index is justified, measure event-to-search delay and reconcile it with the primary database.
>
> Suppose orders must stay at or below 150 ms p95 and filtered search at or below 100 ms p95. On the same replay, shared storage gives 110 ms for orders and 70 ms for search. A rebuild raises these to 210 and 85. An isolated index during rebuild gives 120 and 90. Prefer isolation if publication lag and access enforcement also pass. If throttling the shared rebuild gives 135 and 85 within the rebuild window, keep the simpler shared design.

> [!question]- Interviewer follow-ups
>
> **Does storing vectors in SQL make embedding generation atomic?** No. Stage asynchronous work and publish only complete revisions.
>
> **When is a separate service a poor fit?** A small corpus with frequent transactional joins may gain little for the extra operational work.
>
> **Which costs would you include?** Replicas, rebuild capacity, synchronization, backups and operational ownership.

> [!hint]- Quick revision
>
> Benchmark alongside production writes and account for consistency across copies.
>
> **Search terms** · pgvector, dedicated search, workload isolation, synchronization
>
> [Reference](https://github.com/pgvector/pgvector)
>
> [Related question RAG-015](<03 - RAG and vector databases Vector search and indexes.md#rag-015>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-020

A vector query requests ten results but returns two after a region filter. How do you recover recall?

*Rank 28 · Vector search and indexes · Diagnose · Hard*

> [!success]- Interview answer
>
> First I’d count eligible rows and run exact search with the same region filter. If only two exist, returning two is correct. Otherwise an approximate index may have explored a global shortlist and applied the filter afterward. I’d examine the plan and candidate counts, then test an eligible-set scan, filtered index traversal or bounded expansion. Access and region requirements stay in force throughout.

> [!example]- Reasoning and worked example
>
> Only two of the first ten global neighbors are in Ireland, but 200 Irish rows exist. Under a roughly uniform 20% match rate, 50 candidates yield ten eligible hits in expectation. A clustered region can behave very differently. Compare the returned IDs against the exact Irish top ten and check tail latency under a search budget.

> [!question]- Interviewer follow-ups
>
> **Does filling all ten slots prove recall?** No. Ten eligible results can still exclude the nearest ones.
>
> **When would you scan exactly?** If a metadata index narrows the population to a small set, exact scoring can be cheaper.
>
> **Why cap expansion?** Rare filters can cause near-exhaustive work. Return fewer verified results when the deadline requires it.

> [!hint]- Quick revision
>
> Count eligible rows, inspect filter placement and compare with filtered exact results.
>
> **Search terms** · ANN filtering, selective predicates, iterative scan, underfilled results
>
> **After your attempt** · [Compare filtered PostgreSQL vector query plans](<../../../AI Engineering/06 Retrieval/06.01 - AI Engineering - PostgreSQL vector search.md#read-the-query-plans>)
>
> [Reference](https://github.com/pgvector/pgvector)
>
> [Related question RAG-016](<03 - RAG and vector databases Vector search and indexes.md#rag-016>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-021

How does an inverted file index narrow a vector search? What can go wrong near a cluster boundary?

*Rank 32 · Vector search and indexes · Compare · Medium*

> [!success]- Interview answer
>
> An inverted file vector index learns representative centers from sample vectors. Each stored vector is assigned to a list associated with a center. At query time the system selects nearby centers and scores vectors from their lists. Probing fewer lists can save work, but a true neighbor just across a partition boundary may never be scored. I’d tune the number of lists probed against exact neighbors and latency.

> [!example]- Reasoning and worked example
>
> In one dimension, let the centers be 0 and 10. A query at 4.9 selects center 0 first. Its list contains a point at 3, while a point at 5.1 belongs to center 10. Searching only the first list returns distance 1.9 and misses the point just 0.2 away. Probing both lists recovers it.

> [!question]- Interviewer follow-ups
>
> **What if the corpus shifts?** Monitor list imbalance and recall. Retrain centers on representative data when the old partitioning degrades.
>
> **Does probing every list guarantee exact results?** Only with exhaustive scoring of original vectors and no additional pruning or compression error.
>
> **How does this differ from HNSW?** IVF selects partitions by centers. HNSW explores links between neighboring vectors.

> [!hint]- Quick revision
>
> Choose centers, probe lists, score candidates and test boundary misses.
>
> **Search terms** · IVF, centroids, nprobe, partition recall
>
> [Reference](https://github.com/facebookresearch/faiss/wiki/Faiss-indexes)
>
> [Related question RAG-018](<03 - RAG and vector databases Vector search and indexes.md#rag-018>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-022

When would you compress vectors or use product quantization? How would you measure the loss?

*Rank 40 · Vector search and indexes · Choose · Medium*

> [!success]- Interview answer
>
> I’d consider compression when vector memory or bandwidth limits serving. Product quantization splits each vector into subvectors and learns a small codebook for each part. Store the index of the nearest representative per part. Search can add precomputed query-to-representative distances to estimate distance cheaply. I’d compare against full-precision results and test whether rescoring a shortlist with original vectors restores enough quality.

> [!example]- Reasoning and worked example
>
> Divide a 768-dimensional vector into 96 groups of eight coordinates. With 256 representatives per group each code needs one byte. The codes take 96 bytes per vector versus 3,072 bytes for float32, a 32-fold reduction for the vector payload alone. Account separately for codebooks, IDs, index structures and retained originals.

> [!question]- Interviewer follow-ups
>
> **Can rescoring recover every miss?** Only if the true neighbor entered the shortlist.
>
> **How would you isolate compression error?** Compare exhaustive compressed scoring with exhaustive full-precision scoring before introducing partition pruning.
>
> **Which slices might regress?** Near-ties and underrepresented document types deserve separate recall checks.

> [!hint]- Quick revision
>
> Encode subvector representatives, measure ranking loss and budget the full deployed index.
>
> **Search terms** · product quantization, codebook, approximate distance, rescoring
>
> [Reference](https://github.com/facebookresearch/faiss/wiki/Faiss-indexes)
>
> [Related question RAG-046](<06 - RAG and vector databases Evaluation and operations.md#rag-046>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-023

How would you merge top results from several vector shards? When can local pruning lose the global answer?

*Rank 46 · Vector search and indexes · Trace · Hard*

> [!success]- Interview answer
>
> If shards partition the records and use the same score, filters and deterministic tie order, I’d ask each for its exact local top k. Merge the sorted streams with a heap and take the best k globally. A record outside its local top k already has at least k records ahead of it on that shard, so it cannot enter the global top k. This argument depends on applying eligibility before pruning.

> [!example]- Reasoning and worked example
>
> For k equal to two, shard A scores 99, 98 and 97, while B scores 90 and 89. Local top two recover 99 and 98 globally. If 99 and 98 are both removed by a late filter, the coordinator sees only 90 and 89 and misses 97. Filtering first returns 97 and 90.

> [!question]- Interviewer follow-ups
>
> **What if scores use different embedding models?** Raw ordering may be incompatible. Use a shared scorer or validated fusion.
>
> **Does the proof cover ANN?** No. An approximate shard can omit a true neighbor before merging.
>
> **How does document deduplication change it?** Multiple chunks can collapse into one document. Fetch deeper or group before pruning.

> [!hint]- Quick revision
>
> Local top k is sufficient under a common exact order and identical eligibility.
>
> **Search terms** · sharded search, heap merge, local pruning, postfilter
>
> [Reference](https://github.com/facebookresearch/faiss/wiki/Faiss-indexes)
>
> [Related question RAG-020](<03 - RAG and vector databases Vector search and indexes.md#rag-020>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)
