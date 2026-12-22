# Redis and caching documentation audit

[Progress](<SDE II Interview Revision - Progress.md>) · [Coverage review](<SDE II Redis and caching - Coverage Review.md>)

All 50 prompts have spoken answers, worked cases, answered follow-ups, revision cues and related questions. The complete source check through REDIS matched 850 prompts in both rank orders and checked 8,132 links across 150 notes.

Eleven deterministic checks in `maintenance/check-sde-redis.py` passed. They cover overlapping loaders, obsolete generations, fixed and rolling windows, fallback capacity, timings, page misses, sizing, cache break-even, campaign intersections and the sequential model of atomic stock reservations.

The local environment did not expose redis-server or redis-cli. These examples do not test live commands, race scheduling, replica promotion or crash recovery. The website build and rendered checks remain deferred until documentation is complete.
