# Redis and caching · Atomic operations

[Redis and caching interview index](<00 - Redis and caching Interview Index.md>)

[Rank 7 · REDIS-030](#redis-030) · [Rank 10 · REDIS-031](#redis-031) · [Rank 15 · REDIS-032](#redis-032) · [Rank 23 · REDIS-033](#redis-033) · [Rank 30 · REDIS-034](#redis-034) · [Rank 35 · REDIS-035](#redis-035) · [Rank 41 · REDIS-036](#redis-036) · [Rank 48 · REDIS-037](#redis-037)

## REDIS-030

Design a Redis rate limiter for 100 requests per user per minute. What breaks at a window boundary?

*Rank 7 · Atomic operations · Design · Medium*

> [!success]- Interview answer
>
> For a fixed window I’d identify the authenticated user and the current minute using a consistent clock. Use a short server-side script to increment that bucket, set expiry on first use and return the count. Allow the first hundred. The bucket identity determines reset time. Expiry cleans up old keys. A rolling limit needs a different algorithm.

> [!example]- Reasoning and worked example
>
> At 12:00:59.900 a user consumes 100 permits for the 12:00 bucket. At 12:01:00.100 another 100 pass in the next bucket. That is 200 in 200 milliseconds. Keep each bucket for two minutes from creation to prevent early deletion under normal clock assumptions.

> [!question]- Interviewer follow-ups
>
> **Why combine increment and expiry?** If a client crashes between commands, an unexpired counter may leak memory.
>
> **Can I pipeline them instead?** Pipelining alone cannot make the conditional sequence atomic.
>
> **What if Redis is down?** Use a conservative local allowance or deny high-cost work according to the endpoint’s risk.

> [!hint]- Quick revision
>
> Bucket identity resets the count. TTL cleans up. Test both sides of a boundary.
>
> **Search terms** · fixed window rate limiting INCR EXPIRE Lua
>
> [Reference](https://redis.io/docs/latest/commands/incr/)
>
> **After your attempt** · [Count admissions across four policies](<../../../Design Pattern and System Design/04 System Design Basics/04.10 - Design Pattern and System Design - Partial Failure and Resilience.md#four-policies-for-the-same-burst>) · [AI 1.08](<../../../AI Engineering/00.01 - AI Engineering - Topic directory.md#backend>)
>
> [Related question REDIS-008](<02 - Redis and caching Freshness and concurrency.md#redis-008>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-031

Can a Redis lock guarantee that only one worker updates a resource? Walk through acquisition, expiry and release.

*Rank 10 · Atomic operations · Evaluate · Hard*

> [!success]- Interview answer
>
> I’d acquire a short lease using SET with NX, a unique owner token and a millisecond expiry. Release only if the token still matches, using an atomic compare-and-delete. That prevents an old owner from deleting a new lease. It cannot stop a paused worker from writing to an external resource after expiry. For correctness I need enforcement at the resource.

> [!example]- Reasoning and worked example
>
> A takes a five-second lease and pauses for eight seconds. B acquires the expired lease and commits with fencing token 42. A resumes with token 41. The database must atomically reject 41 after accepting 42. A random Redis ownership token alone cannot provide this ordering.

> [!question]- Interviewer follow-ups
>
> **Why not GET followed by DEL?** Ownership can change between those commands.
>
> **Where do fencing tokens come from?** Use a monotonic authority whose ordering survives the failures in scope, or use a database version check.
>
> **When is a lease alone useful?** Avoiding duplicate cache fills where rare overlap is tolerable.

> [!hint]- Quick revision
>
> Ownership protects release. The destination must reject obsolete work.
>
> **Search terms** · Redis lease SET NX PX token fencing stale writer
>
> [Reference](https://redis.io/docs/latest/develop/clients/patterns/distributed-locks/)
>
> [Related question REDIS-009](<02 - Redis and caching Freshness and concurrency.md#redis-009>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-032

When would you use pipelining, MULTI/EXEC or a Lua script?

*Rank 15 · Atomic operations · Compare · Medium*

> [!success]- Interview answer
>
> I’d pipeline independent commands to reduce network waits. MULTI and EXEC queue a group for execution without other clients interleaving commands during that execution. For a short decision that depends on a value read inside the operation, a script can read, branch and update atomically on the server. None of these choices gives automatic rollback of every runtime error.

> [!example]- Reasoning and worked example
>
> With 100 independent GETs and a two-millisecond round trip, sequential network waits alone cost about 200 ms. One bounded pipeline can approach one round trip plus processing and transfer. A conditional quota update instead needs a script or an optimistic transaction because the write depends on the read.

> [!question]- Interviewer follow-ups
>
> **Why bound pipeline size?** Pending replies consume memory and large batches increase latency.
>
> **Can I branch on a queued GET before EXEC?** The value arrives at execution. Use WATCH and read before MULTI or use a script.
>
> **Why keep scripts short?** Other commands on the shard wait during script execution.

> [!hint]- Quick revision
>
> Batch for latency, group for isolation, script for server-side decisions.
>
> **Search terms** · Redis pipelining MULTI EXEC WATCH Lua
>
> [Reference](https://redis.io/docs/latest/develop/using-commands/pipelining/)
>
> [Related question REDIS-030](<05 - Redis and caching Atomic operations.md#redis-030>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-033

Two clients update the same cart. How does WATCH prevent a lost update?

*Rank 23 · Atomic operations · Trace · Medium*

> [!success]- Interview answer
>
> I’d WATCH the cart key before reading it on a dedicated connection, compute the new cart, then queue the write with MULTI and call EXEC. If another client modifies the watched key before execution, EXEC aborts the transaction. I’d reread and recompute with bounded retries. A direct atomic field increment can avoid this loop for simple quantities.

> [!example]- Reasoning and worked example
>
> Both clients watch and read quantity two. A wants to add one and commits three. B wants to add two, but its attempted write of four is aborted. B watches again, reads three, computes five and commits. Retrying the old value four would still lose A’s update.

> [!question]- Interviewer follow-ups
>
> **Why watch before reading?** A change in the gap before WATCH would otherwise go undetected.
>
> **What if I abandon the operation?** UNWATCH or reset the connection correctly before returning it to the pool.
>
> **Is a lost EXEC reply a known conflict?** No. Execution may have succeeded. Resolve ambiguous outcomes before retrying a delta.

> [!hint]- Quick revision
>
> Watch, read, compute, execute and recompute on a confirmed conflict.
>
> **Search terms** · WATCH optimistic concurrency cart lost update MULTI EXEC
>
> [Reference](https://redis.io/docs/latest/develop/using-commands/transactions/)
>
> [Related question REDIS-032](<05 - Redis and caching Atomic operations.md#redis-032>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-034

How would you implement a rolling request limit instead of a fixed window?

*Rank 30 · Atomic operations · Design · Hard*

> [!success]- Interview answer
>
> For an exact rolling minute I’d store accepted request IDs in a sorted set per user, scored by time. In one bounded script remove entries at or before now minus sixty seconds, check existing IDs, count remaining permits and add a unique new ID only when below the limit. Use a consistent clock and expire idle keys after the window.

> [!example]- Reasoning and worked example
>
> With a limit of three, arrivals at seconds 1, 20 and 59 succeed. At 60.5 the window still contains all three, so deny. At 61 the open lower boundary drops second 1, admitting one new request. Using timestamps as members could collapse two requests arriving at the same instant.

> [!question]- Interviewer follow-ups
>
> **How large is the active history?** At most the accepted limit per active key if denied attempts are excluded.
>
> **What if a request ID repeats?** Reuse an admission only for a verified retry of the same operation. Bind the ID to the authenticated caller and request, prevent another execution under that ID, and charge distinct operations separately. Once the window entry is pruned, it cannot prove prior admission.
>
> **What if exact history is too expensive?** Consider a token bucket if controlled bursts match the contract.

> [!hint]- Quick revision
>
> Prune, count and insert atomically. Test equal timestamps and the boundary.
>
> **Search terms** · rolling window sorted set ZREMRANGEBYSCORE ZCARD rate limit
>
> [Reference](https://redis.io/docs/latest/develop/data-types/sorted-sets/)
>
> [Related question REDIS-030](<05 - Redis and caching Atomic operations.md#redis-030>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-035

A Redis transaction encounters an error halfway through. Which changes survive?

*Rank 35 · Atomic operations · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d ask when the error occurred. A command rejected while being queued, for example for incorrect arity, can cause EXEC to abort the transaction. A valid queued command can instead fail during execution because the current key has the wrong type. Other commands can still run. Inspect every result and plan for partial business outcomes.

> [!example]- Reasoning and worked example
>
> Queue SET a hello, INCR a and SET b done. All three queue successfully. At EXEC the increment fails because hello is not an integer, but a remains hello and b becomes done. Contrast that with queuing SET with no value, which is rejected before execution and causes a transaction abort.

> [!question]- Interviewer follow-ups
>
> **What does isolation guarantee here?** Other clients cannot run commands in the middle of the group.
>
> **Does DISCARD roll back an executed transaction?** It clears queued commands before execution.
>
> **Would a script automatically roll back earlier writes?** No. Validate expected failure conditions before making changes.

> [!hint]- Quick revision
>
> Separate enqueue error, watch conflict and runtime error. Inspect each reply.
>
> **Search terms** · MULTI EXEC EXECABORT runtime error DISCARD rollback
>
> [Reference](https://redis.io/docs/latest/develop/using-commands/transactions/)
>
> [Related question REDIS-033](<05 - Redis and caching Atomic operations.md#redis-033>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-036

What happens to a key’s TTL after SET, INCR or a hash field update?

*Rank 41 · Atomic operations · Trace · Easy*

> [!success]- Interview answer
>
> An ordinary successful SET replaces the value and clears an existing TTL unless I supply a new expiry or use KEEPTTL. Commands that change an existing value in place, such as INCR or HSET on an existing hash, preserve the key’s expiration. I’d distinguish a key’s lifetime from any separate field-level expiration.

> [!example]- Reasoning and worked example
>
> At second zero set counter to 1 with EX 60. At second ten, INCR leaves roughly 50 seconds. A plain SET counter 3 removes that deadline, so TTL reports -1. For an existing hash with an expiry, changing one field with HSET keeps the key deadline.

> [!question]- Interviewer follow-ups
>
> **What does TTL of -2 mean?** The key does not exist.
>
> **Does INCR on a missing key inherit an old expiry?** No. It creates a counter without that previous deadline.
>
> **How do you replace a value while retaining its current deadline?** Use SET with KEEPTTL on a supported server.

> [!hint]- Quick revision
>
> Replacement resets TTL by default. In-place changes preserve the key deadline.
>
> **Search terms** · SET KEEPTTL INCR HSET TTL EXPIRE
>
> [Reference](https://redis.io/docs/latest/commands/expire/)
>
> [Related question REDIS-030](<05 - Redis and caching Atomic operations.md#redis-030>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-037

Can SET NX with an expiry safely deduplicate payment requests?

*Rank 48 · Atomic operations · Evaluate · Hard*

> [!success]- Interview answer
>
> SET NX with expiry can suppress concurrent attempts for a while. It cannot atomically cover an external charge and recording its result. I’d claim a durable idempotency key scoped to the caller, bind it to the intended payload and reuse the same provider operation identity. Keep pending, completed and failed outcomes and reconcile unknown results before retrying.

> [!example]- Reasoning and worked example
>
> A worker claims a Redis key for thirty seconds. The provider charges successfully, but the reply is lost. At second 31 a retry claims the expired key again. With only the Redis check it could charge twice. A durable pending record lets the service query the original provider operation and return the confirmed result.

> [!question]- Interviewer follow-ups
>
> **What if the same key arrives with a different amount?** Reject the mismatch against the stored request details.
>
> **Can Redis still help?** Cache completed responses or reduce concurrent work while the durable record controls correctness.
>
> **What if the provider cannot deduplicate or query transactions?** Escalate uncertain outcomes for reconciliation rather than automatically risking a duplicate charge.

> [!hint]- Quick revision
>
> A lease controls temporary admission. Payment safety depends on durable identity and outcome recovery.
>
> **Search terms** · SET NX idempotency duplicate charge reconciliation
>
> [Reference](https://redis.io/docs/latest/develop/clients/patterns/distributed-locks/)
>
> [Related question REDIS-031](<05 - Redis and caching Atomic operations.md#redis-031>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)
