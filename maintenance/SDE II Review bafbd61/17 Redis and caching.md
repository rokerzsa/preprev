# 17 Redis and caching · review of bafbd61

The opening sequence focuses on misses, stampedes, stale fills and practical data choices. The rolling window correctly drops the open lower boundary and avoids timestamp collisions. The lock example separates a random owner value from an ordered fencing token. The cache hit probability calculation is appropriately conditional on independence.

## Findings

### Medium · Generation validation needs a source-read assumption

[REDIS-009 · rank 3 · line 47](<../../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/17 Redis and caching/02 - Redis and caching Freshness and concurrency.md#redis-009>)

After invalidation advances the cache generation to 8, a new reader can capture 8 and still read version 7 from a lagging replica. Its generation is still current when it publishes. The proposed check stops the earlier in-flight reader but misses this schedule. State that the load reads an authoritative current snapshot, or require the loaded revision to meet the committed revision watermark before publication.

## Verification and limits

Surveyed 50 prompts and answer excerpts. Checked worked examples for invalidation, limiter boundaries, locks, request-level hit rate, stale serving, sizing, stream retries, TTL and exact intersections. All 11 local tests passed with python maintenance/check-sde-redis.py. The stale-source case below is an additional ordering to test.
