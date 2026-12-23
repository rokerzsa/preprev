# System design roadmap · Final review

## Follow-up verification

**F1–F3 closed locally.** The findings below describe the earlier version. Their source line numbers and test counts refer to that snapshot.

| Finding | Change | Evidence |
| --- | --- | --- |
| F1 | In [CrawlBudget](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.24 - Design Pattern and System Design - Web Crawler Worked Design.md>), A now attempts a commit at its exclusive deadline before B takes over. The result and intent stores must remain empty. After takeover the code checks A's identity against the current lease. | Removing only the deadline guard failed with `expired worker committed before takeover`. Removing only the identity guard failed with `stale worker committed`. |
| F2 | The same visit is retried at seconds 3 and 5, on either side of B's deadline at 4. The second retry must leave exactly blob B and one intent. Visit 2 succeeds at second 6. | Removing only the completed-visit guard failed with `completed visit reissued after expiry`. The normal result remained `results=2, intents=[1, 2], indexed=2`. |
| F3 | The [roadmap checker](<check-system-design-roadmap.cjs>) stops at the next heading, matches the four direct drills by answer summary and checks for a closed panel with body text. It also deletes the batching answer from a copy of the rendered article on every rendered run. | With the retry answer still present, removing only the batching answer failed with `Missing closed answer for row 7 #practice-scenario`. The write-around drill retained both legitimate panels. |

The rendered check passed 174 table destinations, 82 exercise links and four source-to-site Java comparisons. Four normal Java runs and 13 deliberate failures matched expectations. Independent checks passed 125 chat pages, 5,120 video completion steps, 24 ride combinations and eight crawler lease boundaries. The HLD checker passed 50 diagrams and 43 estimates. The final website run passed all 81 tests. The rendered checks used the fresh local build generated in the shared workspace.

To repeat the verification, run `npm test` and `npm run build` in `website`, then run `node maintenance/check-system-design-roadmap.cjs --rendered` and `node maintenance/check-sde-hld.cjs --complete` from the repository root.

## Original review

**Decision.** Keep all seven original corrections closed. The current lessons and examples passed the checks below. Three reproducible gaps remain in what the regression suite can detect. The two crawler cases deserve priority because they affect which worker may commit and whether a completed visit can trigger another fetch.

Reviewed the local working tree based on `326e338`, including uncommitted work. Compare the [original findings](<Revision Library - System Design Roadmap Implementation Review.md>) with the [correction record](<Revision Library - System Design Roadmap Gap Closure Plan.md#review-corrections>). Line numbers refer to the reviewed sources. All deliberate changes ran in temporary copies or in memory.

## Remaining findings

### F1 · Medium · An expired worker can pass the test before takeover

[05.24 · Web Crawler Worked Design](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.24 - Design Pattern and System Design - Web Crawler Worked Design.md>) lines 96–100 and 114–122 · [Roadmap checker](<check-system-design-roadmap.cjs>) lines 147–150

A's lease expires at second 1. In the demonstration B takes over at second 1 **before** A tries to commit. A fails two conditions at once. Its lease has expired and its generation is stale. The `no-fence` mode disables both checks together.

I removed only `now >= lease.until()` in a copy. The normal run and all four expected failures still behaved as the suite required. In a separate run I tried A's commit at second 1 **before** granting B the lease. The original refused it. The modified example accepted it, allowing an expired worker to win the result.

**Acceptance check.** Before B claims the job, reject A at the exact deadline and verify there is no result or parse intent. Then run the existing takeover and late completion sequence. Removing the deadline condition alone must fail. Keep the deliberate failure messages aligned with whichever assertion runs first.

### F2 · Medium · Redelivery is only exercised while the old lease is busy

[05.24 · Web Crawler Worked Design](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.24 - Design Pattern and System Design - Web Crawler Worked Design.md>) lines 84–89 and 117–132

B commits visit 1 at second 2 with a lease valid until second 4. C retries at second 3. The busy lease alone blocks C, even if the code forgets that the visit is complete.

I removed only `results.containsKey(visit)` from `claim` in a copy. All five crawler runs still matched expectations. When I requested the completed visit again at second 5, the original refused it and the modified example issued a fresh lease. This permits a redundant fetch. The separate commit guard still protects against a second parse intent.

**Acceptance check.** Keep the early redelivery. After the lease expires, try visit 1 again at second 5 and require a null grant. Verify that blob B and its single intent remain intact. Keep the successful visit 2 as a separate observation. Removing the completed-result check alone must fail.

### F3 · Low · A different exercise can supply the expected answer panel

[Roadmap checker](<check-system-design-roadmap.cjs>) lines 223–228 · [04.17 · Choosing REST, GraphQL and gRPC](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.17 - Design Pattern and System Design - Choosing REST, GraphQL and gRPC.md>) lines 73–85

For a level-two heading the checker searches until the next level-two heading. The GraphQL batching exercise has a nested level-three exercise about retrying after permission removal. I removed just the rendered **Check the count and the boundary** panel in memory. The checker still counted all 82 exercise links because it found **Separate business state from disclosure** below the next heading. The real page contains both answers.

**Acceptance check.** Associate each targeted drill with its own answer using a stable identifier or an expected summary within the intended heading boundary. For this exercise stop before the next subheading. Retain support for exercises with multiple legitimate panels. Deleting only the batching answer must fail row 7 with the target fragment in the error.

## Phase-by-phase assessment

| Phase | Result | Evidence |
| --- | --- | --- |
| 1 · API choice and identity | Pass | [04.17 · Choosing REST, GraphQL and gRPC](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.17 - Design Pattern and System Design - Choosing REST, GraphQL and gRPC.md>) and [04.18 · Sign-in, Delegation and Sessions](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.18 - Design Pattern and System Design - Sign-in, Delegation and Sessions.md>) distinguish retrying a committed operation from permission to see it. Twenty owner keys in batches of eight require three batches plus one list read. The inaccessible owner keeps a null slot. A second caller starts a fresh loader. |
| 2 · Chat and video | Pass · R4, R5 | [05.18 · Chat and Messaging Worked Design](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.18 - Design Pattern and System Design - Chat and Messaging Worked Design.md>) separates an ordinary missing message from rejoining a room. Removal after 71 excludes 72–80. Rejoining at 81 requires an authorized reset. The Java replay stops at 72 when 73 is missing. [05.20 · Video Streaming Worked Design](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.20 - Design Pattern and System Design - Video Streaming Worked Design.md>) switches once after all four segments arrive. |
| 3 · Dispatch and crawling | Pass · R1, R2, R5 | [05.22 · Ride Matching Worked Design](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.22 - Design Pattern and System Design - Ride Matching Worked Design.md>) protects rider, ride and driver during pending and assigned states. Cancellation releases the claim and preserves any prior receipt. The crawler correctly rejects both extra boundary cases in F1 and F2. |
| 4 · Storage and consensus | Pass | [04.05 · Data Models and Access Patterns](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.05 - Design Pattern and System Design - Data Models and Access Patterns.md>) retains the storage decision exercise. The ballot drill in [02.04 · Paxos and Raft](<../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.04 - Distributed Systems - Paxos and Raft.md>) requires carrying forward the highest accepted value observed in the responding quorum. The guide opens the intended drill. |
| 5 · Cache choices | Pass · R6 | [04.15 · Redis in System Design](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.15 - Design Pattern and System Design - Redis in System Design.md>) lines 28–35 explicitly assume equal popularity and cold moved keys. Stable placement moves 3 of 12 keys. With modulo routing only 0, 1 and 2 stay put. At 8,000 reads/s the exposed rates are 2,000 and 6,000 respectively. |
| 6 · Revision paths | Pass · R7 | [00.06 · System Design Revision Roadmap](<../Revision Library/Design Pattern and System Design/00.06 - Design Pattern and System Design - System Design Revision Roadmap.md>) covers 55 entries across ten sections. Splitting search from crawling and ride matching from payments gives 57 rows and 11 classic designs. Rows 7, 23, 26 and 29 reached owner batching, write-around, shard loss and the ballot drill in Chrome. |
| 7 · Verification | Original R3 cases pass · F1–F3 remain | The checker rejects the search-for-crawler substitution, skipping the chat gap, dropping the offer deadline and removing the duplicate crawler commit assertion. The three additional changes above survived the rendered check. |

### Recalculated latency examples · R5

| Case | Eligible | Late plus missing or additional misses | On time | Target | Additional successes needed |
| --- | ---: | ---: | ---: | ---: | ---: |
| Chat · 05.18 line 56 | 10,000 | 40 + 75 | 9,885 (98.85%) | 99% | 15 |
| Video · 05.20 line 33 | 2,000 | 75 + 30 | 1,895 (94.75%) | 95% | 5 |
| Dispatch · 05.22 line 48 | 1,000 | 35 + 20 | 945 (94.5%) | 95% | 5 |

All three examples intentionally miss their targets. They measure understanding of the denominator and failure budget. They make no live performance claim.

## Verification record

- **Repository checks.** With Node 24 and Java 21, `npm test` in `website` passed all 74 tests. From the root, `node maintenance/check-sde-hld.cjs --complete` passed 50 diagrams and 43 estimates. `git diff --check` passed.
- **Roadmap checks.** `node maintenance/check-system-design-roadmap.cjs --rendered` passed four normal Java runs and 11 expected failures. Five entry links, 174 table destinations, 82 exercise links and four rendered Java listings passed. F3 limits what the exercise count establishes.
- **Independent Java checks.** Tested 125 three-row chat pages, 5,120 video completion steps across 1,024 sequences, 24 combinations of ride identity overlap and lifecycle state, and eight crawler lease boundaries. Additional ride checks covered a wrong driver, exact expiry, a stale callback and a prior receipt replayed after reassignment. All passed on the original examples.
- **Links and search.** Across 33 notes, checked 367 Markdown links, 418 wiki links and 117 heading references. All 13 case prompts had separate answers. The local site resolved 972 article links including 305 fragments. All twelve additions appeared in search.
- **Browser.** Headless Chrome loaded nine pages. Eight tested panels opened with content, four case diagrams rendered and ten guide tables appeared. The guide and chat solution fit a 390 px viewport. The other pages were checked at 1,270 px.
- **Limits.** Reused the existing local production build. None of the 33 reviewed notes was newer than its HTML. A clean rebuild, public deployment and native Obsidian were outside this review. The Java examples exercise serialized decisions. They do not simulate durable recovery across real process crashes. Room authorization was reviewed in the written scenario and is outside the replay helper.
