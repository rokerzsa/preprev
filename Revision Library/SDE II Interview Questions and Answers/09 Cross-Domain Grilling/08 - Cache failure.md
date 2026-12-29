# Cache failure

[All connected interviews](<00 - Connected Interview Index.md>) · [Start here](<../00.00 - Start Here.md>) · [Round index](<../00.03 - Interview Round Index.md>)

A product catalog normally serves 2,000 reads per second. Its database sustains 250. Descriptions may be stale for a minute, purchase prices require fresh validation.

## Turn 1 · Redis fails. Route all reads to the database?

> [!example]- Evidence and worked response
>
> **Evidence** · Compare full demand with sustainable storage capacity.
>
> **Decision** · That would offer eight times the sustainable rate. I would cap fallback work, serve bounded stale descriptions where available and shed lower-priority requests.
>
> **Go deeper** · [REDIS-003](<../04 Services and Infrastructure/17 Redis and caching/01 - Redis and caching Cache strategies.md#redis-003>)

## Turn 2 · May checkout use the displayed price?

> [!example]- Evidence and worked response
>
> **Evidence** · Compare the displayed version with the authoritative price.
>
> **Decision** · Revalidate at purchase and ask for confirmation if the price changed. Never treat a stale description policy as permission to charge a stale amount.
>
> **Go deeper** · [HLD-010](<../05 Design/20 High-Level Design/02 - High-Level Design Commerce and booking.md#hld-010>)

## Turn 3 · Redis returns empty. Refill everything?

> [!example]- Evidence and worked response
>
> **Evidence** · Inspect key popularity, miss concurrency and database headroom.
>
> **Decision** · Warm a small hot set within the fallback budget and coalesce concurrent misses. Spread expirations and observe storage load before raising traffic.
>
> **Go deeper** · [REDIS-008](<../04 Services and Infrastructure/17 Redis and caching/02 - Redis and caching Freshness and concurrency.md#redis-008>)

## Turn 4 · An old value appears after a price update. Why?

> [!example]- Evidence and worked response
>
> **Evidence** · Trace a read started before invalidation and completed after it.
>
> **Decision** · A late reader can repopulate old data. Compare the generation and minimum committed source revision atomically before storing a fill. Reproduce both a read that overlaps invalidation and a later read from a lagging replica. Checkout continues to verify price against the authority.
>
> **Go deeper** · [REDIS-009](<../04 Services and Infrastructure/17 Redis and caching/02 - Redis and caching Freshness and concurrency.md#redis-009>)

[Return to all interviews](<00 - Connected Interview Index.md>) · Next → [Memory leak](<09 - Memory leak.md>)
