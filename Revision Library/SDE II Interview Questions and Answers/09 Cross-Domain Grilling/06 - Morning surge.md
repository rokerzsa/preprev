# Morning surge

[All connected interviews](<00 - Connected Interview Index.md>) · [Start here](<../00.00 - Start Here.md>) · [Round index](<../00.03 - Interview Round Index.md>)

A gateway records 18,000 attempts in one minute. Each API pod has 20 database slots and the application budget is 200 connections.

## Turn 1 · What peak TPS did we serve?

> [!example]- Evidence and worked response
>
> **Evidence** · Separate attempts, distinct completions and time buckets.
>
> **Decision** · 18,000 divided by 60 is 300 average requests per second. I need finer buckets and deduplicated completed business operations to report peak TPS.
>
> **Go deeper** · [PROJECT-010](<../07 Experience and Ownership/25 Project Deep Dive and Resume Defence/02 - Project Deep Dive and Resume Defence Measurement and impact.md#project-010>)

## Turn 2 · A hot key expires for one second. How many reads hit storage?

> [!example]- Evidence and worked response
>
> **Evidence** · Estimate the key share and count overlapping cache misses.
>
> **Decision** · If half of a steady 300 requests target that key, about 150 calls could race to refill. I would coalesce refreshes and measure actual database reads.
>
> **Go deeper** · [REDIS-008](<../04 Services and Infrastructure/17 Redis and caching/02 - Redis and caching Freshness and concurrency.md#redis-008>)

## Turn 3 · Scaling takes us to 12 pods. Why does latency rise?

> [!example]- Evidence and worked response
>
> **Evidence** · Compare aggregate pool limits with available connections.
>
> **Decision** · Twelve times 20 allows 240 connections, exceeding 200 before any surge replicas. I would reserve headroom, bound total concurrency and inspect acquisition waits.
>
> **Go deeper** · [PROD-030](<../06 Cloud and Operations/24 Production Engineering and Troubleshooting/04 - Production Engineering and Troubleshooting Data and queues.md#prod-030>)

## Turn 4 · How do you test tomorrow’s change?

> [!example]- Evidence and worked response
>
> **Evidence** · Reproduce key skew, expiration and rollout overlap.
>
> **Decision** · I would replay the busy mix with a synchronized expiry and rolling update. Gate expansion on completion rate, tail latency and database waits through recovery.
>
> **Go deeper** · [HLD-002](<../05 Design/20 High-Level Design/01 - High-Level Design Requirements and capacity.md#hld-002>)

## Turn 5 · Who approves delaying a feature for this?

> [!example]- Evidence and worked response
>
> **Evidence** · Compare the operational risk and opportunity cost.
>
> **Decision** · I would bring the measured overload and a time-boxed mitigation to product and engineering, agree which work moves and report the repeat load test before the next peak.
>
> **Go deeper** · [OWN-004](<../07 Experience and Ownership/26 Engineering Ownership and Behavioral Interviews/01 - Engineering Ownership and Behavioral Interviews Initiative and judgment.md#own-004>)

[Return to all interviews](<00 - Connected Interview Index.md>) · Next → [Kafka recovery](<07 - Kafka recovery.md>)
