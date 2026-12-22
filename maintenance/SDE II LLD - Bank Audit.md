# Low-Level Design documentation audit

[Progress](<SDE II Interview Revision - Progress.md>) · [Coverage review](<SDE II Low-Level Design - Coverage Review.md>)

The 50 answers include contracts, failure traces, answered follow-ups, revision cues and links to related design material. Source checks through LLD matched 950 prompts in both rank orders and checked 9,178 links across 166 notes.

Running `node maintenance/check-sde-lld.cjs --complete` extracted the nine Java programs from the answer notes, compiled them for Java 21 and ran them with assertions enabled.

| Case | Executed behavior | Changed requirement to revisit |
| --- | --- | --- |
| Seat | Two gated contenders, one winner, expired and replaced token, wrong owner and completed booking | Group holds and payment after expiry |
| Parking | Charger eligibility, exhaustion, release and stale exit | Tariff versions and nearest eligible spot |
| Cache | Promotion, capacity eviction and clock-driven expiration | Concurrent fills and weighted capacity |
| Expenses | Weighted minor units, duplicate and conflicting request | Concurrent settlements and currency conversion |
| Limiter | Burst, tenant isolation and partial refill | Rolling quota and safe reclamation |
| Vend | Confirmed failure, repeated evidence and uncertain delivery | Crash recovery after a motor command |
| Delivery | Opt-out, retryable rejection, acceptance and unknown result | Late consent and callback ordering |
| Schedule | Running task, queued retry, cancellation and exit | Deadline ordering and recurring work |
| Editor | Undo, redo, fresh branch and empty history | Shared versions and asynchronous saves |

The two-thread seat test exercises one contested execution. It does not exhaust possible schedules. The other examples isolate critical operations with in-memory state, controlled inputs and fake effects. The later extensions are design traces. No live provider, database, device, browser or website build was used. Rendered verification remains pending.
