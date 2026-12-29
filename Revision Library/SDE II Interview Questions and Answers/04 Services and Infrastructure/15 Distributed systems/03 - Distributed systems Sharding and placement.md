# Distributed systems · Sharding and placement

[Distributed systems interview index](<00 - Distributed systems Interview Index.md>) · [Distributed systems course](<../../../Distributed Systems/00.01 - Distributed Systems - Start Here.md>)

[Rank 4 · DIST-020](#dist-020) · [Rank 9 · DIST-021](#dist-021) · [Rank 12 · DIST-022](#dist-022) · [Rank 19 · DIST-023](#dist-023) · [Rank 26 · DIST-024](#dist-024) · [Rank 32 · DIST-025](#dist-025) · [Rank 38 · DIST-026](#dist-026) · [Rank 44 · DIST-027](#dist-027)

## DIST-020

How is sharding different from replication? Choose a shard key for a multi-tenant order system.

*Rank 4 · Sharding and placement · Design · Easy*

> [!success]- Interview answer
>
> Sharding distributes different subsets of data across owners. Replication keeps multiple copies of each subset. I’d choose a shard key from the dominant queries, the rules that need local transactions and the traffic distribution. Tenant ID is attractive when most queries stay within one tenant. I’d check the largest tenant before committing to that choice, since hashing a single hot tenant still sends it to one shard.

> [!example]- Reasoning and worked example
>
> Eight shards with three copies each give 24 shard copies, potentially colocated on fewer machines. A tenant-local order history can read one shard. If one merchant generates half the writes, route that tenant through several order-ID buckets and keep a routing directory. Its history now needs a bounded merge across buckets, and tenant-wide limits need a separate authority.

> [!question]- Interviewer follow-ups
>
> **Why not shard only by order ID?** Point lookups spread well, but a tenant history query may have to contact every shard.
>
> **Will adding a follower fix the hot writer?** It can offload eligible reads. A single write owner still handles the merchant’s changes.
>
> **What would you measure?** Compare bytes, operations, lock waits and tail latency per shard and per tenant.

> [!hint]- Quick revision
>
> Shard for distribution, replicate for redundancy and test the hottest key against the actual query mix.
>
> **Search terms** · sharding, replication, tenant locality, skew
>
> [Reference](https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf)
>
> [Related question DIST-010](<02 - Distributed systems Replication and quorums.md#dist-010>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-021

How does consistent hashing reduce key movement when adding a node? Walk through a small ring.

*Rank 9 · Sharding and placement · Trace · Medium*

> [!success]- Interview answer
>
> Consistent hashing places node tokens and keys in a shared ordered space. In a simple ring, a key belongs to the first node encountered clockwise, wrapping at the end. Inserting one node transfers the interval between its predecessor and itself from its successor. Keys outside that interval keep their primary owner if existing tokens stay fixed. Virtual nodes spread a machine’s ownership across multiple intervals.

> [!example]- Reasoning and worked example
>
> Use positions 0 through 99. A sits at 10, B at 50 and C at 90. Keys 20, 35 and 45 initially belong to B. Add D at 30. Key 20 moves to D, while 35 and 45 stay on B. Key 95 still wraps to A. The moved interval is greater than 10 through 30 inclusive, exactly 20 positions.

> [!question]- Interviewer follow-ups
>
> **What about a key at 30?** Under the first-token-at-or-after rule, D owns it.
>
> **Does a 20% interval mean 20% of traffic?** Only with uniformly distributed demand. One hot key can dominate an interval.
>
> **How do replicas change this calculation?** The example tracks primary ownership. Additional replica sets can change for keys outside the primary interval.

> [!hint]- Quick revision
>
> Walk clockwise, mark the new interval and distinguish ownership changes from load changes.
>
> **Search terms** · consistent hashing, ring, virtual nodes, rebalancing
>
> [Reference](https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf)
>
> [Related question DIST-020](<03 - Distributed systems Sharding and placement.md#dist-020>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-022

One tenant owns half the traffic. Why might adding shards fail to help, and what would you change?

*Rank 12 · Sharding and placement · Diagnose · Medium*

> [!success]- Interview answer
>
> If tenant ID determines placement, all requests for the hot tenant still reach one shard even after we add machines. I’d measure the load by tenant, operation and individual key. If independent orders dominate, add a second routing dimension such as a stable order bucket for that tenant. A tenant-wide credit limit still needs one authority or explicitly divided spending rights. Splitting storage alone cannot remove that constraint.

> [!example]- Reasoning and worked example
>
> A tenant accounts for 6,000 of 12,000 writes per second. A shard sustains 2,000. Three perfectly balanced buckets leave no reserve. Four spread across different shards average 1,500 each before other traffic. Check the busiest shard under realistic skew. Tenant history now merges four ordered result streams.

> [!question]- Interviewer follow-ups
>
> **What if most requests read one product?** Replicate or cache eligible reads within the required freshness bound before splitting writes.
>
> **Would a dedicated shard help?** It isolates neighbors but still cannot sustain 6,000 writes on a 2,000-write shard.
>
> **How do you preserve routing during migration?** Version the routing map and fence the former owner before the new one accepts writes.

> [!hint]- Quick revision
>
> Measure the hottest indivisible unit and split only where invariants allow it.
>
> **Search terms** · hot tenant, partition skew, secondary bucketing
>
> [Reference](https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf)
>
> [Related question DIST-020](<03 - Distributed systems Sharding and placement.md#dist-020>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-023

How would you move a live shard to another node without losing writes or serving two primaries?

*Rank 19 · Sharding and placement · Design · Hard*

> [!success]- Interview answer
>
> I’d take a consistent snapshot from the current owner and retain a change stream starting at its boundary. Copy the snapshot, replay later changes and verify the destination while the old owner still serves writes. At cutover, fence the old write path and resolve transactions already in flight. Capture the final committed position only after no transaction can commit under the old grant. Apply through that position and activate the new owner under a higher routing generation. Clients using stale routes must refresh or receive a safe rejection.

> [!example]- Reasoning and worked example
>
> Shard S is on A at routing generation 7. B copies through position 100 and catches up through 118. A accepts two final changes before its write gate closes at 120. B must apply 119 and 120 before serving generation 8. An old client contacting A with generation 7 cannot be allowed to commit another update.

> [!question]- Interviewer follow-ups
>
> **What if B fails before activation?** Preserve a single authority and reopen A only after confirming B cannot serve writes, using a fresh grant.
>
> **What if B already accepted changes?** Reverse the migration with another fence and catch-up. A routing flip alone would strand B’s updates.
>
> **How do you detect missing deletes?** Compare source and destination identities and revisions at the same boundary, including deletion records.

> [!hint]- Quick revision
>
> Copy a snapshot, follow changes, fence the source, verify the final boundary and switch authority.
>
> **Search terms** · resharding, snapshot, change stream, fencing
>
> [Reference](https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html)
>
> [Related question DIST-028](<04 - Distributed systems Consensus and coordination.md#dist-028>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-024

When would you use range, hash or directory-based partitioning for a growing data set?

*Rank 26 · Sharding and placement · Compare · Easy*

> [!success]- Interview answer
>
> Range partitioning puts adjacent keys together and works well for ordered scans. A growing timestamp range can concentrate writes on the newest shard. Hash partitioning spreads distinct keys across buckets and suits point lookups, but a range query can touch many shards. Directory routing stores an explicit mapping so I can place a large tenant separately. That flexibility costs a metadata lookup and a safe way to change ownership.

> [!example]- Reasoning and worked example
>
> For telemetry, partitioning by day alone sends today’s writes to one range. Split each day by a hash of device ID to spread ingestion. A one-device query knows which bucket to read per day. A fleet-wide report must merge the buckets. Use a directory override for a customer whose volume warrants dedicated placement.

> [!question]- Interviewer follow-ups
>
> **Can hashing split a single busy device?** Only if you change the key or separate its work into independent lanes.
>
> **How would you cache directory entries?** Include an ownership version and let the destination reject stale routes.
>
> **What decides the best layout?** Compare the busiest shard, number of shards per query and cost of moving data under realistic growth.

> [!hint]- Quick revision
>
> Choose by query shape, write concentration and placement flexibility.
>
> **Search terms** · range partition, hash partition, routing directory
>
> [Reference](https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf)
>
> [Related question DIST-020](<03 - Distributed systems Sharding and placement.md#dist-020>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-025

How do you paginate a globally ordered feed across shards while new posts arrive?

*Rank 32 · Sharding and placement · Design · Medium*

> [!success]- Interview answer
>
> I’d define a total order, for example descending creation time and then globally unique post ID. Ask each shard for its best eligible rows under that order and merge the sorted results. The cursor records the last returned tuple. For a stable browsing session it must also identify a consistent snapshot or equivalent version boundary. Each next page uses a strict comparison below the last tuple within that same view.

> [!example]- Reasoning and worked example
>
> Shard A has (10,9) and (8,4). B has (10,7) and (9,6). Page one of size two returns (10,9) and (10,7). The next page returns (9,6) and (8,4). A newly inserted (11,2) belongs on a refresh. A late insert with timestamp 9 could still slip into later pages without the snapshot boundary.

> [!question]- Interviewer follow-ups
>
> **Why not paginate by timestamp alone?** A page can end midway through a group of equal timestamps and skip the rest.
>
> **Why not use offset 20 on every shard?** The first 20 global rows may come disproportionately from one shard. Local offsets would discard unseen rows.
>
> **What if one shard times out?** Either retry within budget or explicitly mark the page incomplete. Advancing a global cursor without that shard can lose results.

> [!hint]- Quick revision
>
> Use a stable total order, a strict cursor and a snapshot for repeatable pages.
>
> **Search terms** · keyset pagination, shard merge, snapshot boundary
>
> [Reference](https://www.postgresql.org/docs/current/queries-limit.html)
>
> [Related question DIST-020](<03 - Distributed systems Sharding and placement.md#dist-020>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-026

A query fans out to 100 shards. Why does its tail latency rise even when individual shards look healthy?

*Rank 38 · Sharding and placement · Design · Medium*

> [!success]- Interview answer
>
> A query waiting for every shard finishes at the speed of its slowest required response. If each shard independently has a 99% chance of meeting a threshold, all 100 meet it with probability 0.99 raised to 100, about 36.6%. So roughly 63.4% of these queries see at least one slow shard. I’d verify independence assumptions and measure the actual end-to-end distribution.

> [!example]- Reasoning and worked example
>
> Imagine 100 ms is the threshold. Each shard exceeds it only 1% of the time. Reducing fan-out to ten independent shards cuts the chance of a slow branch to about 9.6%. A routing index that narrows the shard set can improve the overall tail without changing individual shard performance.

> [!question]- Interviewer follow-ups
>
> **What if every shard shares one congested network link?** The delays can be correlated, so multiplying marginal probabilities is invalid. Inspect traces and common resources.
>
> **Can we hedge slow reads?** A delayed duplicate to another eligible replica can help if spare capacity exists. Cap the extra work.
>
> **Could we return early?** Only if the contract allows partial results or the algorithm can prove unseen shards cannot affect the answer.

> [!hint]- Quick revision
>
> All-shard latency follows the maximum. Multiply probabilities only under independence.
>
> **Search terms** · tail latency, fan-out, hedged reads
>
> [Reference](https://research.google/pubs/the-tail-at-scale/)
>
> [Related question DIST-025](<03 - Distributed systems Sharding and placement.md#dist-025>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-027

How do you enforce unique usernames when account records are sharded by user ID?

*Rank 44 · Sharding and placement · Trace · Medium*

> [!success]- Interview answer
>
> I’d give each normalized username one authoritative owner, independent of where the profile is stored. Route a claim to that owner and create it conditionally under a unique constraint. Bind it to a user ID and durable request ID. Create the profile on its own shard, then finalize the claim. Keep incomplete claims visible to a repair workflow and prevent a stale attempt from finalizing after ownership changes.

> [!example]- Reasoning and worked example
>
> User 17 and user 83 live on different shards. Both request the same name under a case-insensitive policy. The name service maps both requests to one canonical key. Only user 17 wins the claim. If profile creation times out, verify the outcome using the request ID before releasing the name. A late worker must present the active claim generation.

> [!question]- Interviewer follow-ups
>
> **Why not query every profile shard first?** Concurrent callers can both observe absence and then write on different shards.
>
> **Can a region grant the name while the owner is unreachable?** It can accept a pending request but cannot promise global uniqueness independently.
>
> **How do you rename safely?** Claim the new name first, switch the verified profile reference and release the prior name according to the reuse policy.

> [!hint]- Quick revision
>
> Shard the uniqueness decision by the value that must be unique. Recover unfinished claims explicitly.
>
> **Search terms** · global uniqueness, name reservation, secondary index
>
> [Reference](https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html)
>
> [Related question DIST-023](<03 - Distributed systems Sharding and placement.md#dist-023>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)
