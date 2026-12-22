# RAG and vector databases coverage and prompt review

[Ranked questions](<SDE II RAG and vector databases - Ranked Questions.md>) · [Progress](<SDE II Interview Revision - Progress.md>)

## Selection decisions

Trace evidence through six areas. Use the GenAI bank for embedding intuition and the upcoming agent bank for tool orchestration. Here candidates must identify the source, prove applicability and detect when retrieval, context assembly or generation fails.

## Verification strategy

Test small exact search and ranking examples against known results. Exercise stale updates, missing evidence and authorization changes on a synthetic corpus. For approximate search, distinguish a benchmark design from measured engine performance.

| ID | Rank | Topic | Required demonstration |
| --- | ---: | --- | --- |
| [RAG-001](<SDE II RAG and vector databases - Ranked Questions.md#rag-001>) | 1 | Pipeline and evidence | Separate ingestion from serving and verify the citation. |
| [RAG-009](<SDE II RAG and vector databases - Ranked Questions.md#rag-009>) | 2 | Parsing and chunking | Preserve headings, row labels and the governing rule. |
| [RAG-015](<SDE II RAG and vector databases - Ranked Questions.md#rag-015>) | 3 | Vector search and indexes | Count vectors and compare a filtered scan with an index. |
| [RAG-024](<SDE II RAG and vector databases - Ranked Questions.md#rag-024>) | 4 | Querying and ranking | Preserve identifiers, combine lexical and dense candidates and test both. |
| [RAG-041](<SDE II RAG and vector databases - Ranked Questions.md#rag-041>) | 5 | Evaluation and operations | Replay a single request through candidate selection, packing and generation. |
| [RAG-042](<SDE II RAG and vector databases - Ranked Questions.md#rag-042>) | 6 | Evaluation and operations | Pair evidence and answer judgments with abstention and release gates. |
| [RAG-002](<SDE II RAG and vector databases - Ranked Questions.md#rag-002>) | 7 | Pipeline and evidence | Compare freshness, behavior, evidence volume and live facts. |
| [RAG-025](<SDE II RAG and vector databases - Ranked Questions.md#rag-025>) | 8 | Querying and ranking | Contrast independent embeddings with joint scoring and candidate limits. |
| [RAG-033](<SDE II RAG and vector databases - Ranked Questions.md#rag-033>) | 9 | Lifecycle and access | Enforce trusted scope through retrieval, expansion, caching and delivery. |
| [RAG-034](<SDE II RAG and vector databases - Ranked Questions.md#rag-034>) | 10 | Lifecycle and access | Stage a complete revision, publish atomically and check cache versions. |
| [RAG-016](<SDE II RAG and vector databases - Ranked Questions.md#rag-016>) | 11 | Vector search and indexes | Use filtered exact neighbors and measure overlap, latency and memory. |
| [RAG-026](<SDE II RAG and vector databases - Ranked Questions.md#rag-026>) | 12 | Querying and ranking | Separate candidate depth from context capacity and tune marginal value. |
| [RAG-003](<SDE II RAG and vector databases - Ranked Questions.md#rag-003>) | 13 | Pipeline and evidence | Distinguish missing evidence from unresolved intent. |
| [RAG-010](<SDE II RAG and vector databases - Ranked Questions.md#rag-010>) | 14 | Parsing and chunking | Compute stride, duplicates and boundary coverage. |
| [RAG-017](<SDE II RAG and vector databases - Ranked Questions.md#rag-017>) | 15 | Vector search and indexes | Derive normalized distance and show a reversal with unequal norms. |
| [RAG-043](<SDE II RAG and vector databases - Ranked Questions.md#rag-043>) | 16 | Evaluation and operations | Use the right denominators and identify what the first hit misses. |
| [RAG-035](<SDE II RAG and vector databases - Ranked Questions.md#rag-035>) | 17 | Lifecycle and access | Version both encoders, backfill, shadow queries and switch safely. |
| [RAG-018](<SDE II RAG and vector databases - Ranked Questions.md#rag-018>) | 18 | Vector search and indexes | Trace graph layers, connectivity and search breadth. |
| [RAG-027](<SDE II RAG and vector databases - Ranked Questions.md#rag-027>) | 19 | Querying and ranking | Calculate reciprocal rank fusion with a missing candidate. |
| [RAG-036](<SDE II RAG and vector databases - Ranked Questions.md#rag-036>) | 20 | Lifecycle and access | Trace derivatives, caches, eligibility and delayed replays. |
| [RAG-004](<SDE II RAG and vector databases - Ranked Questions.md#rag-004>) | 21 | Pipeline and evidence | Track stable spans, source versions and claim support. |
| [RAG-011](<SDE II RAG and vector databases - Ranked Questions.md#rag-011>) | 22 | Parsing and chunking | Compare source layout, OCR, serialized rows and indexed text. |
| [RAG-044](<SDE II RAG and vector databases - Ranked Questions.md#rag-044>) | 23 | Evaluation and operations | Instrument stage timings and reproduce long-tail workloads. |
| [RAG-019](<SDE II RAG and vector databases - Ranked Questions.md#rag-019>) | 24 | Vector search and indexes | Compare joins, consistency, scaling, operations and measured load. |
| [RAG-028](<SDE II RAG and vector databases - Ranked Questions.md#rag-028>) | 25 | Querying and ranking | Rewrite with conversation context and preserve explicit constraints. |
| [RAG-037](<SDE II RAG and vector databases - Ranked Questions.md#rag-037>) | 26 | Lifecycle and access | Choose keys and enforce monotonic publication under retries. |
| [RAG-012](<SDE II RAG and vector databases - Ranked Questions.md#rag-012>) | 27 | Parsing and chunking | Separate precise matching from contextual expansion. |
| [RAG-020](<SDE II RAG and vector databases - Ranked Questions.md#rag-020>) | 28 | Vector search and indexes | Compare prefiltering, postfiltering and selective exact search. |
| [RAG-045](<SDE II RAG and vector databases - Ranked Questions.md#rag-045>) | 29 | Evaluation and operations | Label source spans, freeze snapshots and control leakage. |
| [RAG-005](<SDE II RAG and vector databases - Ranked Questions.md#rag-005>) | 30 | Pipeline and evidence | Resolve authority, scope and effective dates before answering. |
| [RAG-029](<SDE II RAG and vector databases - Ranked Questions.md#rag-029>) | 31 | Querying and ranking | Explain document frequency, saturation, length and tokenization. |
| [RAG-021](<SDE II RAG and vector databases - Ranked Questions.md#rag-021>) | 32 | Vector search and indexes | Explain training, probing and distribution changes. |
| [RAG-046](<SDE II RAG and vector databases - Ranked Questions.md#rag-046>) | 33 | Evaluation and operations | Separate raw payload, index, replicas and rebuild headroom. |
| [RAG-038](<SDE II RAG and vector databases - Ranked Questions.md#rag-038>) | 34 | Lifecycle and access | Reauthorize derived context and handle in-flight results. |
| [RAG-006](<SDE II RAG and vector databases - Ranked Questions.md#rag-006>) | 35 | Pipeline and evidence | Limit capabilities and test untrusted retrieved content. |
| [RAG-030](<SDE II RAG and vector databases - Ranked Questions.md#rag-030>) | 36 | Querying and ranking | Compare identity deduplication, novelty and source diversity. |
| [RAG-013](<SDE II RAG and vector databases - Ranked Questions.md#rag-013>) | 37 | Parsing and chunking | Record provenance, parsing versions and retention limits. |
| [RAG-047](<SDE II RAG and vector databases - Ranked Questions.md#rag-047>) | 38 | Evaluation and operations | Construct a case where the metrics disagree. |
| [RAG-031](<SDE II RAG and vector databases - Ranked Questions.md#rag-031>) | 39 | Querying and ranking | Decompose into bounded subqueries and check evidence completeness. |
| [RAG-022](<SDE II RAG and vector databases - Ranked Questions.md#rag-022>) | 40 | Vector search and indexes | Trade representation error against memory and rescoring cost. |
| [RAG-039](<SDE II RAG and vector databases - Ranked Questions.md#rag-039>) | 41 | Lifecycle and access | Track source watermarks, retries, failures and reconciliation. |
| [RAG-007](<SDE II RAG and vector databases - Ranked Questions.md#rag-007>) | 42 | Pipeline and evidence | Reserve provenance overhead and avoid cutting decisive text. |
| [RAG-048](<SDE II RAG and vector databases - Ranked Questions.md#rag-048>) | 43 | Evaluation and operations | Use deadlines, safe lexical fallback and explicit failure. |
| [RAG-032](<SDE II RAG and vector databases - Ranked Questions.md#rag-032>) | 44 | Querying and ranking | Test query drift, retain original terms and separate generated search text from evidence. |
| [RAG-014](<SDE II RAG and vector databases - Ranked Questions.md#rag-014>) | 45 | Parsing and chunking | Preserve symbols, versions, references and language boundaries. |
| [RAG-023](<SDE II RAG and vector databases - Ranked Questions.md#rag-023>) | 46 | Vector search and indexes | Reason about exact local top-k, score compatibility and postfilters. |
| [RAG-049](<SDE II RAG and vector databases - Ranked Questions.md#rag-049>) | 47 | Evaluation and operations | Choose randomization unit, outcome metrics and guardrails. |
| [RAG-040](<SDE II RAG and vector databases - Ranked Questions.md#rag-040>) | 48 | Lifecycle and access | Reconcile snapshot and change stream at a watermark. |
| [RAG-050](<SDE II RAG and vector databases - Ranked Questions.md#rag-050>) | 49 | Evaluation and operations | Separate translation, analyzer, encoder and evaluation gaps. |
| [RAG-008](<SDE II RAG and vector databases - Ranked Questions.md#rag-008>) | 50 | Pipeline and evidence | Integrate serving, lifecycle, evaluation and a staged rollout. |
