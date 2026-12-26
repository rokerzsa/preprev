# System design quality follow-up

**27 December 2026 · 200/200 source routes passed.** The [original findings](<Revision Library - SDE System Design Final Quality Review.md>) describe the previous revision. The [current index](<../Revision Library/Design Pattern and System Design/00.07 - Design Pattern and System Design - SDE System Design Revision Index.md>) and [topic record](<Revision Library - SDE System Design Implementation Review.md#topic-evidence>) now point to the revised exercises.

## Changes and evidence

| Finding | Change | Verification |
| --- | --- | --- |
| F01 · Scope of evidence | Separate Markdown, modeled behavior, runtime observations and prior site results. State the tested Elasticsearch version in 04.22. | Live 8.19.6 run passed. The Kafka replay remains a model. |
| F02 · Regression checks | Added checks for the eight erroneous variants and missing phase returns. The Pages workflow runs both design checks after compilation and before artifact upload. | All eight original faults were rejected when tested separately in memory. The workflow YAML parsed and its step order was checked locally. |
| F03 · Recall | Moved the three annotated lease times inside the answer and asked for the boundaries explicitly. | The checker derives the times from the stated clock bound and expiry. It rejects visible answers and incorrect cutoffs. |
| F04 · Simpler designs | Compare scheduled ledger aggregation with continuous processing in 04.21 and a tenant-scoped database lookup with a search projection in 04.22. | Both ask what workload or measured behavior justifies changing the design. |
| F05 · Practice and navigation | Added local recovery, mobile deadline, proxy retry and successor drills. Retained the four original bank questions inside those sections. All 60 previously identified long reading links now target sections. Replaced numeric case labels with specific actions and clarified Bloom filter positions. | 185 distinct exercises across 200 topics, up from 181. The checker verifies headings, captions, follow-ups and the phase selector. |

## Regression results

The [index checker](<check-sde-design-index.cjs>) rejects a selector pointing to the wrong phase, an unrelated WAL prompt, an incorrect caption, an incorrect intake shortfall, a skipped Kafka offset, an alias pointing back to the old index, a non-owner changing rows and a late lease cutoff. It also checks each return link. The Kafka fixture now commits through 42 before the alternative crash at 43.

| Command or inspection | Result |
| --- | --- |
| node maintenance/check-sde-design-index.cjs | 200 topics, 400 links, 43 navigation links and 17 negative controls passed. |
| node maintenance/check-system-design-roadmap.cjs | 57 recall prompts, 55 topics, 11 classic designs and four executable models passed. |
| node maintenance/check-sde-hld.cjs --complete | 50 diagrams and 43 estimates passed. |
| python -X utf8 maintenance/check-sde-kafka.py | Eight tests passed. |
| python -X utf8 maintenance/check-sde-elasticsearch.py | Offline fixture passed at 100, 102 and 103. |
| python -X utf8 maintenance/check-sde-elasticsearch.py --docker | One disposable 8.19.6 node passed. See the [runner](<check-sde-elasticsearch.py>) and [runtime evidence](<check-sde-elasticsearch.json>). |
| npm --prefix website test | 104 passed with no failures or skips. |

The live test used the lesson’s mapping and queries. Exact counts were 1, 1 and 1. Text counts were 2, 0 and 1. Two stale writes received 409. The test controller kept the read alias on v2 while v1 was behind and moved it back only after comparing both at 103. The single-node run does not test production permissions, cluster failover or controller election. Disposable containers and volumes were removed. Docker Desktop returned to its prior stopped state. The image remains cached.

## Rehearsal results

A second agent simulated four routes, predicting outcomes before comparing the answers. It had prior familiarity with the security lesson. These are paper rehearsals. The time labels identify the intended session length.

| Session | First prediction and comparison | Improvement |
| --- | --- | --- |
| 15 min · Covering index | Eight heap checks and about 80 inner rows matched. All-visible pages remove those checks. Disk reads can differ. | Specified the alternate index in phase 02 and added a return link in 04.05. |
| 45 min · Booking | One winning allocation, one payment identity, reconcile an uncertain result and reapply removals before reopening. | The original exercises used different customers. A new 04.23 rehearsal now carries Mira, A7, B41 and P41 through S80. |
| 45 min · Catalog and revenue | 80, 7 and 3, restart at 44 or 43, one late correction and no stale rollback. Both search result sequences matched. | Preserve the difference between registry stalls and corrupt records. Compare the oldest pending work with search freshness. |
| 45 min · Video | 400 Gb/s of viewer traffic, 20 then 80 Gb/s from origin. Local access stops at second 28. | Verify the missing policy update, a denial and a permitted viewer before recovery. |

## Limits of this verification

An early build attempt overlapped another build and lost generated Docusaurus files. The user waived a rerun. Current results cover source and tests only for the web changes. The earlier rendered and Chrome checks in the implementation record belong to the prior revision. Nothing was deployed.

Native Obsidian interaction and timed human trials remain unmeasured. For a future observed session, record time to find the drill, the first answer, the revised decision and hints used. Check the native phase selector, a multiword reading heading, a bank ID and the return link. Keep those observations separate from the automated counts.
