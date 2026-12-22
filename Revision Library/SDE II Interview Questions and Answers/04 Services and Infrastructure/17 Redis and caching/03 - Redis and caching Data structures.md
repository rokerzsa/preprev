# Redis and caching · Data structures

[Redis and caching interview index](<00 - Redis and caching Interview Index.md>)

[Rank 4 · REDIS-016](#redis-016) · [Rank 19 · REDIS-017](#redis-017) · [Rank 24 · REDIS-018](#redis-018) · [Rank 28 · REDIS-019](#redis-019) · [Rank 34 · REDIS-020](#redis-020) · [Rank 39 · REDIS-021](#redis-021) · [Rank 47 · REDIS-022](#redis-022)

## REDIS-016

When would you use a Redis string, hash, list, set or sorted set? Give an access pattern for each.

*Rank 4 · Data structures · Choose · Easy*

> [!success]- Interview answer
>
> I choose by the operation the application needs. Strings fit opaque values and integer counters. Hashes support named field reads and updates. Lists preserve insertion order and allow operations at either end. Sets enforce unique membership. Sorted sets associate each unique member with a score for ordered queries and rank.

> [!example]- Reasoning and worked example
>
> For a game I’d INCR a page counter, HSET a player’s display name, LPUSH recent matches and trim the list, SADD players to a tournament, and ZADD scores to a leaderboard. A top-ten query can now read ten ordered members instead of loading and sorting every profile.

> [!question]- Interviewer follow-ups
>
> **What if two scores tie?** Sorted sets order equal scores by member bytes, reversed for descending traversal.
>
> **Would a list prevent duplicate players?** No. Use a set when membership must be unique.
>
> **Why avoid reading an entire set?** Response size, server work and client memory grow with cardinality.

> [!hint]- Quick revision
>
> Start with the query. Match count, field, sequence, membership or rank to the structure.
>
> **Search terms** · Redis strings hashes lists sets sorted sets
>
> [Reference](https://redis.io/docs/latest/develop/data-types/)
>
> [Related question REDIS-001](<01 - Redis and caching Cache strategies.md#redis-001>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-017

How would you build a leaderboard with top ten, individual rank and score updates?

*Rank 19 · Data structures · Design · Medium*

> [!success]- Interview answer
>
> I’d use a sorted set per competition. The player ID is the unique member and the score determines order. Use ZADD for an absolute score, ZINCRBY for a delta, ZRANGE with REV and WITHSCORES for the top ten, and ZREVRANK for one player. Agree on the tie rule before exposing ranks.

> [!example]- Reasoning and worked example
>
> ZADD board 90 amy 90 bob 100 chen gives descending order chen, bob, amy because equal scores use reverse byte order in descending traversal. ZREVRANK board amy returns 2, which is third place after converting from zero-based indexing. ZRANGE board 0 9 REV WITHSCORES reads at most ten entries.

> [!question]- Interviewer follow-ups
>
> **What if equal scores must share rank?** Count members with strictly greater scores and add one.
>
> **What if a delta is retried?** It can double-count. Deduplicate score events or publish authoritative totals with version checks.
>
> **Why avoid fetching the whole board?** A small range limits transfer and client work.

> [!hint]- Quick revision
>
> Pick score update semantics, descending order, rank base and tie behavior.
>
> **Search terms** · leaderboard sorted set ZRANGE ZREVRANK ZINCRBY
>
> [Reference](https://redis.io/docs/latest/develop/data-types/sorted-sets/)
>
> [Related question REDIS-016](<03 - Redis and caching Data structures.md#redis-016>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-018

Would you use Redis Pub/Sub, Streams or a list for background jobs?

*Rank 24 · Data structures · Compare · Medium*

> [!success]- Interview answer
>
> Pub/Sub suits live notifications where disconnected subscribers can miss messages. A list with a blocking pop fits simple work distribution, but a worker can die after removing a job. Streams retain entries and support consumer groups, pending work and acknowledgements. I’d choose Streams when workers need recoverable delivery and replay within a retention period.

> [!example]- Reasoning and worked example
>
> A thumbnail worker reads a stream entry using XREADGROUP. It writes the thumbnail under a stable job ID and then acknowledges with XACK. If it crashes after writing, another worker can claim the pending entry and check that output before repeating work. A live dashboard can separately use Pub/Sub for best-effort updates.

> [!question]- Interviewer follow-ups
>
> **Does XACK delete the stream entry?** It removes that group’s pending record. Retention is separate.
>
> **Could a list recover jobs?** Move each job to a processing list atomically and implement acknowledgement and reclamation.
>
> **Do Streams guarantee durable exactly-once effects?** Persistence, retention and idempotent external work still matter.

> [!hint]- Quick revision
>
> Choose by what happens to an offline subscriber or crashed worker.
>
> **Search terms** · Pub/Sub Streams list XREADGROUP XACK consumer groups
>
> [Reference](https://redis.io/docs/latest/develop/data-types/streams/)
>
> [Related question REDIS-016](<03 - Redis and caching Data structures.md#redis-016>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-019

Should a user profile be a JSON string or a Redis hash?

*Rank 28 · Data structures · Choose · Easy*

> [!success]- Interview answer
>
> A serialized JSON string works well for a small profile usually read and replaced as one snapshot. A hash lets me read or update individual fields without moving the whole object. I’d consider read shape, field relationships, encoding cost and update conflicts. Redis treats JSON stored in a normal string as opaque bytes.

> [!example]- Reasoning and worked example
>
> If a 40 KiB profile is read mostly for its display name, HGET profile:7 name avoids returning the whole document. If name and locale must change together, one HSET with both field-value pairs updates them in one command. A full snapshot may be simpler if every request needs the complete object.

> [!question]- Interviewer follow-ups
>
> **Can two JSON writers lose changes?** Yes, concurrent read-modify-write needs version checks or serialization.
>
> **Does HGETALL always save bandwidth?** No. It returns every field and value.
>
> **Is a hash always smaller?** Encoding, field count and value sizes matter. Measure representative records.

> [!hint]- Quick revision
>
> Choose the smallest operation that preserves the required snapshot.
>
> **Search terms** · Redis hash JSON string HGET HSET partial updates
>
> [Reference](https://redis.io/docs/latest/develop/data-types/hashes/)
>
> [Related question REDIS-016](<03 - Redis and caching Data structures.md#redis-016>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-020

A Streams consumer crashes after processing a job but before acknowledging it. How do you recover?

*Rank 34 · Data structures · Trace · Hard*

> [!success]- Interview answer
>
> With consumer groups, delivered but unacknowledged entries remain pending. I’d monitor pending age, reclaim abandoned work with XAUTOCLAIM after a suitable idle period and make the business effect idempotent. Acknowledge only after that effect is durable. Claiming changes delivery ownership but cannot undo a side effect the previous worker completed.

> [!example]- Reasoning and worked example
>
> Worker A credits a refund and crashes before XACK. Worker B claims the entry. The ledger already has a unique record for that refund ID, created atomically with the credit. B verifies the outcome and acknowledges without issuing another credit. For an external provider use its operation key and reconcile uncertain outcomes.

> [!question]- Interviewer follow-ups
>
> **What if A is merely slow?** Claims can overlap execution. Set the idle threshold carefully and enforce deduplication at the destination.
>
> **How do you scan more pending entries?** Continue with the returned cursor and bound each batch.
>
> **What if retention trims the payload?** A pending reference alone cannot reconstruct the work. Keep sufficient history or a durable source for replay.

> [!hint]- Quick revision
>
> A pending entry means acknowledgement is missing. Check the effect before repeating it.
>
> **Search terms** · Redis Streams XAUTOCLAIM pending XACK idempotency
>
> [Reference](https://redis.io/docs/latest/commands/xautoclaim/)
>
> [Related question REDIS-018](<03 - Redis and caching Data structures.md#redis-018>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-021

When would you use a bitmap or HyperLogLog for daily active users?

*Rank 39 · Data structures · Choose · Medium*

> [!success]- Interview answer
>
> I’d choose a bitmap for exact membership and counts when users map to stable, reasonably dense nonnegative offsets. A HyperLogLog estimates the number of distinct elements with bounded memory and does not answer whether a specific user is present. The key decision is whether exact membership or an approximate aggregate is required.

> [!example]- Reasoning and worked example
>
> For eight million dense user IDs, one bit per ID needs about one million bytes per day before overhead. SETBIT records visits and BITCOUNT counts them. For sparse external identifiers and an approximate weekly audience, add IDs with PFADD and use PFCOUNT across compatible daily sketches to estimate the union.

> [!question]- Interviewer follow-ups
>
> **Why avoid using a huge sparse ID directly?** A high bit offset can allocate a large mostly empty string or exceed the supported range.
>
> **Can I sum daily unique counts?** Returning users would be counted repeatedly. Use a union.
>
> **Could I use a sketch to bill a specific customer?** It cannot prove a particular user was present.

> [!hint]- Quick revision
>
> Bitmap for exact dense membership. HyperLogLog for estimated cardinality.
>
> **Search terms** · bitmap SETBIT BITCOUNT HyperLogLog PFADD PFCOUNT
>
> [Reference](https://redis.io/docs/latest/develop/data-types/probabilistic/hyperloglogs/)
>
> [Related question REDIS-016](<03 - Redis and caching Data structures.md#redis-016>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-022

How would you support exact unique visitors and intersections across campaigns at scale?

*Rank 47 · Data structures · Design · Medium*

> [!success]- Interview answer
>
> I’d store one canonical user ID per campaign in a set. SADD handles repeat visits and SCARD returns exact unique counts. For an exact overlap count use SINTERCARD where supported. If the caller needs IDs, budget for result size and avoid expensive intersections on a busy serving shard. Plan key placement before relying on multi-key operations.

> [!example]- Reasoning and worked example
>
> Campaign A contains users 1, 2 and 3. B contains 2, 3 and 4. SINTERCARD 2 A B returns two. For larger deployments partition both campaigns by the same user bucket, colocate corresponding sets with a hash tag and sum the disjoint bucket counts under a consistent reporting cutoff.

> [!question]- Interviewer follow-ups
>
> **Why not use LIMIT for the exact answer?** A positive limit can stop counting early. Use it for threshold queries.
>
> **Can I replace sets with HyperLogLog?** It estimates cardinality and does not directly return exact intersections.
>
> **What if visits change during aggregation?** Use sealed time partitions or a snapshot if the report requires a consistent point in time.

> [!hint]- Quick revision
>
> Deduplicate users, colocate comparable buckets and decide whether counts or IDs are needed.
>
> **Search terms** · SADD SCARD SINTERCARD campaign set intersection
>
> [Reference](https://redis.io/docs/latest/commands/sintercard/)
>
> [Related question REDIS-021](<03 - Redis and caching Data structures.md#redis-021>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)
