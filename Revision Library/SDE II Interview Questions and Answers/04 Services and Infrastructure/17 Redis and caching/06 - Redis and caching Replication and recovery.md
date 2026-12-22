# Redis and caching · Replication and recovery

[Redis and caching interview index](<00 - Redis and caching Interview Index.md>)

[Rank 13 · REDIS-038](#redis-038) · [Rank 18 · REDIS-039](#redis-039) · [Rank 29 · REDIS-040](#redis-040) · [Rank 40 · REDIS-041](#redis-041) · [Rank 44 · REDIS-042](#redis-042) · [Rank 49 · REDIS-043](#redis-043)

## REDIS-038

Compare RDB snapshots and AOF persistence. What data could be lost in a crash?

*Rank 13 · Replication and recovery · Compare · Medium*

> [!success]- Interview answer
>
> RDB stores a point-in-time snapshot. Recovery starts from a successful snapshot, so later writes may be missing. AOF logs write operations and replays them during recovery. Its loss window depends on when data is flushed durably. I’d choose based on the allowed loss, write overhead, recovery time and whether the data can be regenerated.

> [!example]- Reasoning and worked example
>
> A snapshot represents 10:00 and the host fails at 10:07 before another snapshot succeeds. Seven minutes of changes may be absent. With AOF and an every-second fsync policy the typical loss window is around a second under normal conditions. I would test stalls and restore time before promising a bound.

> [!question]- Interviewer follow-ups
>
> **Is a replica a backup?** Accidental writes and deletes can propagate. Keep independent recoverable copies.
>
> **Why rewrite the AOF?** Compact the history into a representation of current state to limit growth.
>
> **When can I disable persistence?** For disposable data if cold recovery will not overwhelm the source.

> [!hint]- Quick revision
>
> Compare snapshot age with durable log position and measure restoration.
>
> **Search terms** · RDB AOF fsync snapshot persistence recovery
>
> [Reference](https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/)
>
> [Related question REDIS-003](<01 - Redis and caching Cache strategies.md#redis-003>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-039

A primary acknowledges a write and fails. Can the promoted replica lose it?

*Rank 18 · Replication and recovery · Trace · Hard*

> [!success]- Interview answer
>
> Yes. Redis normally replicates asynchronously. The primary can reply before a replica receives the update. If the primary fails and a lagging replica takes over, that acknowledged value may be missing. WAIT can request acknowledgements for previous writes on the same connection. I’d inspect its return count and avoid treating it as a guarantee of durable consensus.

> [!example]- Reasoning and worked example
>
> A primary stores order:7 as paid and replies OK. The replica still has pending when the primary disappears. After promotion the cache says pending. Rebuild from the payment ledger. If WAIT 1 100 returned zero, the acknowledgement target was unmet, but the write was not rolled back.

> [!question]- Interviewer follow-ups
>
> **Does a successful WAIT mean disk persistence?** Replication acknowledgement alone does not establish that the write was flushed to disk.
>
> **Why use the same connection?** WAIT tracks writes issued by that client connection.
>
> **Should I retry a non-idempotent update on timeout?** First resolve its outcome using a durable operation identity.

> [!hint]- Quick revision
>
> Primary acknowledgement, replica receipt and disk persistence are separate events.
>
> **Search terms** · Redis replication WAIT promotion acknowledged write loss
>
> [Reference](https://redis.io/docs/latest/commands/wait/)
>
> [Related question REDIS-038](<06 - Redis and caching Replication and recovery.md#redis-038>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-040

A user reads an old value from a replica immediately after saving. What guarantees can you offer?

*Rank 29 · Replication and recovery · Diagnose · Medium*

> [!success]- Interview answer
>
> A successful primary write does not mean every replica has applied it. For read-your-writes I’d route the next read to the current primary under a stable topology, return the saved value directly or require a minimum version and fall back to the authority. For unrelated readers I’d document what lag is acceptable and watch replica health.

> [!example]- Reasoning and worked example
>
> A save returns version 12. The next request carries that minimum version, but the replica returns 11. Discard it and fetch a version at least 12 from the authoritative store. If that store is unavailable, show a pending state instead of silently reverting the edit.

> [!question]- Interviewer follow-ups
>
> **Would a two-second delay guarantee freshness?** Lag can exceed any chosen sleep.
>
> **Does WAIT make any randomly selected replica current?** It reports a count, not a guarantee about the specific replica you later select.
>
> **What if the primary changes?** Promotion can lose a recent write. Check the durable authority for critical state.

> [!hint]- Quick revision
>
> Carry the minimum acceptable version and define the fallback when it is missing.
>
> **Search terms** · read your writes replica lag monotonic version
>
> [Reference](https://redis.io/docs/latest/operate/oss_and_stack/management/replication/)
>
> [Related question REDIS-039](<06 - Redis and caching Replication and recovery.md#redis-039>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-041

Can Redis be the only store for shopping carts or sessions?

*Rank 40 · Replication and recovery · Evaluate · Medium*

> [!success]- Interview answer
>
> I’d ask what loss means to the user. An expiring session that safely forces a new login may be recoverable. A cart promised across devices for weeks may require a durable backing store. If Redis is authoritative, I need explicit persistence, replication, eviction policy, backups, recovery tests and handling for unavailable writes.

> [!example]- Reasoning and worked example
>
> A cache-only session disappears and the application requires authentication again. That can meet the product contract. Losing a saved cart after an acknowledged update violates a promise to restore it tomorrow. I’d store that cart durably and use Redis to accelerate active reads.

> [!question]- Interviewer follow-ups
>
> **Can I mix disposable and durable keys?** Shared memory pressure can couple them. Isolate workloads with different policies.
>
> **What about restored sessions after logout?** Check expiration and revocation against current authority before accepting old state.
>
> **Will noeviction solve data loss?** It prevents pressure-based removal but leaves crashes, expiry and failed writes to handle.

> [!hint]- Quick revision
>
> Define acceptable loss and recovery before deciding whether Redis owns the data.
>
> **Search terms** · Redis sessions carts recovery durability source of truth
>
> [Reference](https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/)
>
> [Related question REDIS-038](<06 - Redis and caching Replication and recovery.md#redis-038>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-042

Why might a background snapshot increase memory use and latency under heavy writes?

*Rank 44 · Replication and recovery · Diagnose · Hard*

> [!success]- Interview answer
>
> With a fork-based snapshot the child initially shares memory pages with the parent. As writes modify shared pages, copy-on-write can create additional physical copies while the child preserves the snapshot view. Fork itself can pause work, and the snapshot competes for CPU and disk. I’d correlate latency and memory peaks with background save activity.

> [!example]- Reasoning and worked example
>
> Suppose a 12 GiB dataset is shared at fork and writes dirty distinct pages covering 3 GiB before the child finishes. Those copies can add roughly 3 GiB beyond the baseline, ignoring other overhead. Repeated writes to the same already-private page behave differently from writes scattered across the dataset.

> [!question]- Interviewer follow-ups
>
> **What would you inspect?** Fork duration, copy-on-write metrics, process memory, disk pressure and write rate.
>
> **Why does a slow disk matter?** A longer snapshot leaves more time for distinct pages to change.
>
> **How would you reduce risk?** Reserve memory, test under peak writes and schedule snapshots within the recovery objective.

> [!hint]- Quick revision
>
> Estimate distinct pages changed during snapshot life, then add other memory costs.
>
> **Search terms** · BGSAVE fork copy-on-write memory pressure RDB
>
> [Reference](https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/)
>
> [Related question REDIS-038](<06 - Redis and caching Replication and recovery.md#redis-038>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-043

How would you test a Redis backup and recovery plan before an incident?

*Rank 49 · Replication and recovery · Design · Medium*

> [!success]- Interview answer
>
> I’d define the maximum tolerable data loss and service downtime, then restore an actual backup into an isolated environment with compatible configuration. Record recovery time from incident declaration through usable service. Compare recovered operation markers against a trusted timeline and test representative reads, writes, expiration and application invariants before considering cutover.

> [!example]- Reasoning and worked example
>
> The target permits five minutes of loss and twenty minutes of downtime. Simulate failure at 10:00. The latest continuous recovered marker is 09:57 and application probes pass at 10:23. Three minutes of loss meets the first target, while recovery misses the second by three minutes. Time each stage to find the bottleneck.

> [!question]- Interviewer follow-ups
>
> **Why check more than key count?** A similar count can hide wrong values, missing ranges and changed expirations.
>
> **What if old keys expired while offline?** Compare against expected absolute deadlines at restore time.
>
> **How would you keep the drill safe?** Use an isolated network and credentials, disable side effects and leave production routing untouched.

> [!hint]- Quick revision
>
> Measure recoverable history and time to usable service independently.
>
> **Search terms** · Redis restore backup disaster recovery RPO RTO
>
> [Reference](https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/)
>
> [Related question REDIS-038](<06 - Redis and caching Replication and recovery.md#redis-038>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)
