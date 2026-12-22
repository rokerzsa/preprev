# Redis and caching — 50 ranked SDE II interview questions

[Coverage review](<SDE II Redis and caching - Coverage Review.md>) · [Ranking notes](#ranking-notes)

Start with the access pattern, name the source of truth and say what happens if Redis fails. IDs stay fixed across rank changes.

## Ranks 1 to 10

### REDIS-001

**1.** Walk me through a cache-aside read. What happens on a hit, a miss and a failed fill?

*Cache strategies · Trace · Easy*

### REDIS-008

**2.** A popular key expires as 50,000 requests arrive. How many database reads happen with one application instance and with twenty?

*Freshness and concurrency · Diagnose · Hard*

### REDIS-009

**3.** A reader repopulates stale data just after a successful update and invalidation. How can that happen and how would you fix it?

*Freshness and concurrency · Trace · Hard*

### REDIS-016

**4.** When would you use a Redis string, hash, list, set or sorted set? Give an access pattern for each.

*Data structures · Choose · Easy*

### REDIS-023

**5.** How do TTL expiration and memory eviction differ? What happens when Redis reaches maxmemory?

*Capacity and latency · Compare · Easy*

### REDIS-002

**6.** Compare cache-aside, read-through, write-through and write-behind. Which would you use for a product catalogue?

*Cache strategies · Compare · Medium*

### REDIS-030

**7.** Design a Redis rate limiter for 100 requests per user per minute. What breaks at a window boundary?

*Atomic operations · Design · Medium*

### REDIS-024

**8.** One key overwhelms a shard despite a high cache hit rate. How would you detect and relieve it?

*Capacity and latency · Diagnose · Medium*

### REDIS-003

**9.** Redis goes down during peak traffic. Should every request fall back to the database?

*Cache strategies · Evaluate · Medium*

### REDIS-031

**10.** Can a Redis lock guarantee that only one worker updates a resource? Walk through acquisition, expiry and release.

*Atomic operations · Evaluate · Hard*

## Ranks 11 to 20

### REDIS-010

**11.** How would you choose a TTL for prices, inventory and product descriptions?

*Freshness and concurrency · Choose · Medium*

### REDIS-025

**12.** Why is Redis fast, and how can one command delay unrelated clients?

*Capacity and latency · Explain · Easy*

### REDIS-038

**13.** Compare RDB snapshots and AOF persistence. What data could be lost in a crash?

*Replication and recovery · Compare · Medium*

### REDIS-044

**14.** How does Redis Cluster place keys and route requests when slots move?

*Clustering and operations · Explain · Hard*

### REDIS-032

**15.** When would you use pipelining, MULTI/EXEC or a Lua script?

*Atomic operations · Compare · Medium*

### REDIS-011

**16.** How would you stop repeated lookups for nonexistent products from overwhelming the database?

*Freshness and concurrency · Diagnose · Medium*

### REDIS-004

**17.** A cache has a 99% hit rate but users still see slow requests. What would you measure next?

*Cache strategies · Evaluate · Medium*

### REDIS-039

**18.** A primary acknowledges a write and fails. Can the promoted replica lose it?

*Replication and recovery · Trace · Hard*

### REDIS-017

**19.** How would you build a leaderboard with top ten, individual rank and score updates?

*Data structures · Design · Medium*

### REDIS-026

**20.** How would you choose between LRU, LFU, volatile policies and noeviction?

*Capacity and latency · Choose · Medium*

## Ranks 21 to 30

### REDIS-012

**21.** How would you serve stale data during refresh while bounding its age?

*Freshness and concurrency · Design · Medium*

### REDIS-045

**22.** When would you use Sentinel instead of Redis Cluster?

*Clustering and operations · Compare · Medium*

### REDIS-033

**23.** Two clients update the same cart. How does WATCH prevent a lost update?

*Atomic operations · Trace · Medium*

### REDIS-018

**24.** Would you use Redis Pub/Sub, Streams or a list for background jobs?

*Data structures · Compare · Medium*

### REDIS-005

**25.** How would you design cache keys for a multi-tenant API with filters and pagination?

*Cache strategies · Design · Medium*

### REDIS-027

**26.** How do you find and safely remove a very large Redis key without stalling other requests?

*Capacity and latency · Diagnose · Medium*

### REDIS-013

**27.** What changes when thousands of different keys expire together instead of one popular key?

*Freshness and concurrency · Compare · Medium*

### REDIS-019

**28.** Should a user profile be a JSON string or a Redis hash?

*Data structures · Choose · Easy*

### REDIS-040

**29.** A user reads an old value from a replica immediately after saving. What guarantees can you offer?

*Replication and recovery · Diagnose · Medium*

### REDIS-034

**30.** How would you implement a rolling request limit instead of a fixed window?

*Atomic operations · Design · Hard*

## Ranks 31 to 40

### REDIS-046

**31.** A multi-key command works locally but returns CROSSSLOT in production. What would you change?

*Clustering and operations · Diagnose · Medium*

### REDIS-006

**32.** Would you add an in-process cache in front of Redis? How would you keep instances consistent?

*Cache strategies · Compare · Medium*

### REDIS-028

**33.** Estimate the memory needed for ten million cached records. Why is payload size insufficient?

*Capacity and latency · Evaluate · Medium*

### REDIS-020

**34.** A Streams consumer crashes after processing a job but before acknowledging it. How do you recover?

*Data structures · Trace · Hard*

### REDIS-035

**35.** A Redis transaction encounters an error halfway through. Which changes survive?

*Atomic operations · Diagnose · Medium*

### REDIS-047

**36.** Why is KEYS risky on a busy server? How would you inspect a changing keyspace with SCAN?

*Clustering and operations · Diagnose · Medium*

### REDIS-014

**37.** A database commit succeeds but cache invalidation fails. How would you recover reliably?

*Freshness and concurrency · Design · Hard*

### REDIS-029

**38.** Redis latency spikes while the slow log is empty. How do you isolate the delay?

*Capacity and latency · Diagnose · Medium*

### REDIS-021

**39.** When would you use a bitmap or HyperLogLog for daily active users?

*Data structures · Choose · Medium*

### REDIS-041

**40.** Can Redis be the only store for shopping carts or sessions?

*Replication and recovery · Evaluate · Medium*

## Ranks 41 to 50

### REDIS-036

**41.** What happens to a key’s TTL after SET, INCR or a hash field update?

*Atomic operations · Trace · Easy*

### REDIS-048

**42.** How do you roll out a new cache value schema while old and new application versions coexist?

*Clustering and operations · Design · Medium*

### REDIS-007

**43.** When would caching make an endpoint slower or more expensive?

*Cache strategies · Evaluate · Medium*

### REDIS-042

**44.** Why might a background snapshot increase memory use and latency under heavy writes?

*Replication and recovery · Diagnose · Hard*

### REDIS-015

**45.** Can keyspace notifications reliably drive cache invalidation or scheduled jobs?

*Freshness and concurrency · Evaluate · Medium*

### REDIS-049

**46.** After failover, clients keep timing out and reconnecting. How would you stabilize recovery?

*Clustering and operations · Diagnose · Hard*

### REDIS-022

**47.** How would you support exact unique visitors and intersections across campaigns at scale?

*Data structures · Design · Medium*

### REDIS-037

**48.** Can SET NX with an expiry safely deduplicate payment requests?

*Atomic operations · Evaluate · Hard*

### REDIS-043

**49.** How would you test a Redis backup and recovery plan before an incident?

*Replication and recovery · Design · Medium*

### REDIS-050

**50.** Design the caching layer for a flash sale. How would you keep the site responsive without overselling?

*Clustering and operations · Design · Hard*

## Ranking notes

The order prioritizes common SDE II decisions about correctness, load and failure recovery before narrower command details. It is an editorial study order without measured company frequencies. The [Redis documentation](https://redis.io/docs/latest/) supports technical checks.
