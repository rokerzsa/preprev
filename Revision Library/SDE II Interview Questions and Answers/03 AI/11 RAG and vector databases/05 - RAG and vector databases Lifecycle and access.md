# RAG and vector databases · Lifecycle and access

[RAG and vector databases interview index](<00 - RAG and vector databases Interview Index.md>)

[Rank 9 · RAG-033](#rag-033) · [Rank 10 · RAG-034](#rag-034) · [Rank 17 · RAG-035](#rag-035) · [Rank 20 · RAG-036](#rag-036) · [Rank 26 · RAG-037](#rag-037) · [Rank 34 · RAG-038](#rag-038) · [Rank 41 · RAG-039](#rag-039) · [Rank 48 · RAG-040](#rag-040)

## RAG-033

Two companies share a knowledge service. How do you prevent a user from retrieving another tenant’s documents?

*Rank 9 · Lifecycle and access · Design · Hard*

> [!success]- Interview answer
>
> I’d derive tenant membership and document permissions from the authenticated user on the server. Every retrieval path applies that scope, including keyword search, vector search and fetching a parent section. I’d recheck eligibility before evidence leaves the service and when opening a citation. Cache entries must reflect the access context and permission changes. If the service cannot establish a valid scope, it should withhold protected results.

> [!example]- Reasoning and worked example
>
> Two companies have a document called Benefits. The highest-scoring passage belongs to company B, while the caller belongs to A. Search A’s eligible set. If an A passage references a B parent through a bad import, the expansion check must reject it. Repeat the query as B and verify the first user’s cached response cannot be reused.

> [!question]- Interviewer follow-ups
>
> **Is a tenant filter sufficient?** Only when everyone in that tenant has identical document access. Otherwise enforce finer permissions.
>
> **What about a shared reranker?** Send only authorized text to a processing environment approved for that data.
>
> **How do you test isolation?** Seed distinct synthetic markers and check candidates, context, citations and cache hits across identities.

> [!hint]- Quick revision
>
> Derive scope from identity and enforce it at every evidence read.
>
> **Search terms** · multi-tenancy, document permissions, security trimming, cache isolation
>
> [Reference](https://learn.microsoft.com/en-us/azure/search/search-document-level-access-overview)
>
> [Related question RAG-015](<03 - RAG and vector databases Vector search and indexes.md#rag-015>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-034

A policy changes from 30 days to 14. How do you update the index without serving a mixture of versions?

*Rank 10 · Lifecycle and access · Design · Medium*

> [!success]- Interview answer
>
> I’d keep a stable policy ID and write a new immutable revision under separate chunk IDs. Build and verify its text, vectors, metadata and citations before changing the published version. Each request resolves one consistent snapshot for all search paths and expansions. I’d change the active pointer conditionally so an older worker can’t overwrite a newer release. Include the revision in cache identity and retain old versions only where permitted and needed.

> [!example]- Reasoning and worked example
>
> Revision 7 has five passages giving a 30-day window. Revision 8 has only three and changes the window to 14 days. Overwriting the first three leaves two stale passages. Instead stage all three together, confirm both search paths see them, then switch the manifest. New requests select only revision 8 for current purchases.

> [!question]- Interviewer follow-ups
>
> **What about earlier purchases?** Resolve the effective date separately from publication time if the old policy still governs them.
>
> **What if the lexical index lags?** Keep the new revision unpublished until readiness checks pass or disable the inconsistent path under an explicit fallback.
>
> **How would you recover from a bad import?** Restore a validated permitted snapshot or withhold the rule if the previous policy is no longer valid.

> [!hint]- Quick revision
>
> Build a complete revision, verify both paths and switch one manifest.
>
> **Search terms** · atomic publication, document revision, cache invalidation, snapshot
>
> [Reference](https://www.elastic.co/guide/en/elasticsearch/reference/current/aliases.html)
>
> [Related question RAG-041](<06 - RAG and vector databases Evaluation and operations.md#rag-041>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-035

How would you migrate to a different embedding model while the service keeps answering questions?

*Rank 17 · Lifecycle and access · Design · Hard*

> [!success]- Interview answer
>
> I’d build a parallel index with the new document encoder and bind each index to its matching query encoder, preprocessing and distance metric. Backfill a consistent snapshot while capturing later changes, including deletions. Run shadow queries against both versions, compare labeled relevance, answer quality, latency and cost, then shift a small traffic share. Keep the previous path current until rollback is no longer needed.

> [!example]- Reasoning and worked example
>
> Both encoders emit 768 numbers, so a dimension check passes even if their coordinate systems differ. Route one request through old-query plus old-index and separately through new-query plus new-index. If the new path misses a recently edited policy, compare source revision IDs before blaming the encoder. Switch the whole configuration together.

> [!question]- Interviewer follow-ups
>
> **Do I need to reparse all documents?** Reuse verified source chunks if the new preprocessing and length limits allow it.
>
> **Can I reuse query-vector caches?** Include encoder and preprocessing versions in cache keys to prevent incompatible reuse.
>
> **Why avoid comparing raw scores directly?** Their distributions may change even when ranked relevance improves.

> [!hint]- Quick revision
>
> Pair encoder and index, backfill and catch up, compare outcomes, switch together.
>
> **Search terms** · embedding migration, shadow traffic, rollback, backfill
>
> [Reference](https://github.com/facebookresearch/faiss/wiki/MetricType-and-distances)
>
> [Related question RAG-034](<05 - RAG and vector databases Lifecycle and access.md#rag-034>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-036

A deleted file still appears in generated answers. What must the deletion flow invalidate?

*Rank 20 · Lifecycle and access · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d first block the document from serving through an authoritative deletion record checked on reads. Then propagate removal to vector and keyword indexes, stored chunks, derived summaries, cached results and any conversation context that could reintroduce it. I’d prevent delayed upload events from recreating the file and verify deletion by querying each path. Physical cleanup and retention handling need separate evidence.

> [!example]- Reasoning and worked example
>
> File F was indexed at revision 7. Deletion arrives as revision 8, followed by a delayed indexing retry for 7. Keep the deletion watermark at 8 so the retry cannot publish. Replay a previously cached question, a direct citation lookup and a fresh search. None should serve the removed passage even while cleanup jobs run.

> [!question]- Interviewer follow-ups
>
> **Why can the same answer still appear?** Another document or the model itself may contain the fact. Inspect provenance before concluding the deleted file was read.
>
> **What about restoring a backup?** Reapply deletion records before restored data becomes queryable.
>
> **How would you detect stuck cleanup?** Track outstanding deletion work per store and reconcile it against the source deletion ledger.

> [!hint]- Quick revision
>
> Block reads first, remove derivatives, reject stale writes and verify every path.
>
> **Search terms** · tombstone, deletion propagation, cache invalidation, reconciliation
>
> [Reference](https://learn.microsoft.com/en-us/azure/search/search-document-level-access-overview)
>
> [Related question RAG-034](<05 - RAG and vector databases Lifecycle and access.md#rag-034>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-037

An upload event arrives twice and an older edit arrives late. How do you make ingestion idempotent?

*Rank 26 · Lifecycle and access · Trace · Medium*

> [!success]- Interview answer
>
> I’d make the intended index state reproducible from source identity and version. Use a unique job key for tenant, document, revision and pipeline version, and deterministic chunk IDs within that build. Retrying a job writes the same records. Publish the completed manifest with an atomic version check so a late worker cannot replace a newer revision. Acknowledge completion only after the durable state is recorded.

> [!example]- Reasoning and worked example
>
> Revision 12 arrives twice. The first worker writes two of three chunks and crashes. A retry upserts all three and verifies the manifest. Meanwhile revision 13 finishes first and becomes current. The conditional publish for 12 fails, leaving revision 13 visible. Clean up the unused staging records after readers release them.

> [!question]- Interviewer follow-ups
>
> **Is an event ID enough?** Different events can describe the same source change. Use source revision for ordering and identity.
>
> **What if timestamps collide?** Prefer an authoritative sequence or compare against the current source version before publishing.
>
> **How do you handle deletion?** Retain a deletion watermark so older retries cannot recreate visible content.

> [!hint]- Quick revision
>
> Stable write keys absorb repeats. Conditional publication rejects older work.
>
> **Search terms** · idempotent ingestion, upsert, compare and set, out-of-order events
>
> [Reference](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)
>
> [Related question RAG-036](<05 - RAG and vector databases Lifecycle and access.md#rag-036>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-038

A user loses access mid-session. Which cached and conversational data could still reveal the document?

*Rank 34 · Lifecycle and access · Design · Hard*

> [!success]- Interview answer
>
> I’d treat a permission change as a change to what the session may use. Recheck the caller against current authorization before retrieval and before returning protected content. Identify cached passages, generated replies, conversation summaries and queued work that depend on revoked sources. Invalidate them or rebuild context from still-permitted material. Recheck citation access independently and stop further delivery if an in-flight response loses authorization.

> [!example]- Reasoning and worked example
>
> A manager reads a restricted guide, then moves teams and asks “Repeat that allowance.” Even with a fresh search returning nothing, yesterday’s assistant message may contain the number. Remove affected turns and summaries from future prompts, reject stale cache entries and prevent the old attachment link from opening. Content already delivered cannot be recalled from the reader.

> [!question]- Interviewer follow-ups
>
> **What if a summary has no source tracking?** Discard the affected summary and reconstruct it from authorized inputs.
>
> **Why include permission versions in keys?** A changed version prevents reuse of entries created under the earlier grant.
>
> **What if permission checks fail?** Withhold protected evidence until access can be established.

> [!hint]- Quick revision
>
> Reauthorize reads and delivery. Trace derived content through history, caches and active work.
>
> **Search terms** · revocation, conversation history, cache scope, authorization
>
> [Reference](https://cheatsheetseries.owasp.org/cheatsheets/RAG_Security_Cheat_Sheet.html)
>
> [Related question RAG-033](<05 - RAG and vector databases Lifecycle and access.md#rag-033>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-039

The index is hours behind the source. How would you measure freshness and recover a stalled ingestion pipeline?

*Rank 41 · Lifecycle and access · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d measure the delay from each source commit to the moment the revision is searchable. Track the oldest outstanding change and the highest contiguous processed position per partition. Then compare queue age, worker throughput, retries and failures across parsing, embedding and publication. Restore the failing stage, replay safely from the last confirmed position and reconcile the index against the source before declaring recovery.

> [!example]- Reasoning and worked example
>
> Partition A has processed through event 120. Partition B has completed 101 through 119 except 105. A dashboard showing only the largest event ID hides that hole. B can certify through 104. Repair the malformed document at 105, replay it with revision checks and verify that queries can see the expected version.

> [!question]- Interviewer follow-ups
>
> **Why measure visibility after a write succeeds?** An accepted write can still be waiting for refresh or publication.
>
> **What about a quiet partition?** Compare with its own source position. An old last event alone does not imply lag.
>
> **How do you protect urgent removals?** Enforce revocation at read time while cleanup catches up.

> [!hint]- Quick revision
>
> Track the oldest gap, repair the stage, replay idempotently and verify visibility.
>
> **Search terms** · watermark, ingestion lag, reconciliation, replay
>
> [Reference](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)
>
> [Related question RAG-037](<05 - RAG and vector databases Lifecycle and access.md#rag-037>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-040

A backfill runs while documents are edited and deleted. How do you prove the new index is ready to serve?

*Rank 48 · Lifecycle and access · Design · Hard*

> [!success]- Interview answer
>
> I’d take a consistent snapshot tied to a source change position and retain changes from that boundary. Load the snapshot into a separate index, then apply newer revisions and deletion records with ordering checks. Pick a cutover position per partition and verify every change through it has been applied. Compare the eligible IDs, revisions and content digests with the source at that same boundary, then run representative queries before switching readers.

> [!example]- Reasoning and worked example
>
> At snapshot 100 the source contains A1 and B1. Event 101 updates A to A2, 102 deletes B and 103 creates C1. The expected live set is A2 and C1. A broken backfill with A1 and B1 also contains two documents. Counts alone would pass. Compare identities and revisions, and confirm a late B1 replay cannot resurrect B.

> [!question]- Interviewer follow-ups
>
> **How do you avoid losing writes during cutover?** Keep applying the change stream and switch the read target only after verifying the catch-up boundary.
>
> **What if change history expired?** Obtain a new snapshot with a valid change boundary or perform a complete reconciliation.
>
> **What permits rollback?** Keep the old path synchronized with edits and deletions until the rollback window closes.

> [!hint]- Quick revision
>
> Snapshot plus ordered changes, verify at one boundary, compare contents and keep following writes.
>
> **Search terms** · backfill, change stream, cutover, tombstone
>
> [Reference](https://debezium.io/documentation/reference/stable/connectors/postgresql.html)
>
> [Related question RAG-039](<05 - RAG and vector databases Lifecycle and access.md#rag-039>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)
