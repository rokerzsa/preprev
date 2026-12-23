# System design roadmap · Implementation review

**Update · All seven findings resolved locally.** See the [corrections and verification record](<Revision Library - System Design Roadmap Gap Closure Plan.md#review-corrections>) for the implemented changes, negative tests and fresh site checks. The original findings below describe the pre-fix versions. Their line numbers refer to that snapshot.

## Original review

**Verdict — keep the material, reopen three acceptance decisions.** The guide has a working route for all 55 roadmap entries and all 11 classic problems. The current evidence supports the content inventory. It leaves two case guarantees unverified and one significant gap in the regression checker. The [original plan](<Revision Library - System Design Roadmap Gap Closure Plan.md>) records the prior completion decision. This review preserves that record and proposes corrections.

**Scope.** Local working tree based on `326e338`, including uncommitted notes. Reviewed the twelve additions, the edited lessons and indexes, the roadmap checker and the existing rendered build. Line numbers below refer to the reviewed Markdown or JavaScript source. Each case is a teaching model. The checks are about the decision it promises to demonstrate.

| Phase | Verdict | Main finding |
| --- | --- | --- |
| 1 · API and identity | Pass | Both lessons support a defensible answer. One useful combined exercise is still possible. |
| 2 · Chat and video | Pass with follow-ups | Make reconnect authorization and playback performance testable. |
| 3 · Dispatch and crawling | Reopen | Rider identity and worker recovery are missing from the demonstrated cases. |
| 4 · Storage and consensus | Pass | The storage comparison and ballot histories withstand their counterexamples. |
| 5 · Cache decisions | Pass with clarification | State what happens to unaffected keys during node loss. |
| 6 · Revision paths | Pass with follow-up | Four concept rows lead to related drills that omit the new concept. |
| 7 · Verification | Reopen | The checker accepts a misdirected route and materially weaker examples. |

## Findings to resolve first

### R1 · High · One ride and one rider are different constraints

[Plan](<Revision Library - System Design Roadmap Gap Closure Plan.md>) line 72 · [05.21 · Ride Matching](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.21 - Design Pattern and System Design - Ride Matching.md>) lines 7–13 · [05.22 · Ride Matching Worked Design](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.22 - Design Pattern and System Design - Ride Matching Worked Design.md>) lines 25–38 and 57–92

The plan requires a rider to have at most one accepted driver. The prompt limits each **ride** to one driver. The worked design makes a rider-level limit optional. The Java record contains an offer ID, ride ID, driver and expiry. The maps enforce uniqueness for the driver and ride only.

**Reproduction.** Give one customer two different request keys that create R10 and R11. Offer R10 to D10 and R11 to D11. With the original methods in a temporary harness, both offers and both acceptances succeeded. The customer relation is an assumption outside the model because it cannot express a rider. This is consistent with the narrower prompt and insufficient for the plan.

**Close when** the prompt states the intended rider policy, a stable rider ID participates in the guarded transition and two active rides for one rider cannot both become assigned. Retain separate tests for two riders competing for one driver, one ride offered to two drivers, a retry of a successful accept, cancellation ordered before and after assignment, and a stale callback after reassignment. If the narrower per-ride policy is intentional, explicitly amend the plan before claiming that check.

The existing broken mode disables the offer-ID check. It demonstrates stale acceptance. Removing the conditional claim separately in my temporary copy triggered `double claim`. Preserve both as named failure cases. Also test an expired **current** offer at its exact deadline before cleanup runs.

### R2 · High · The crawler never reclaims a job in the exercise

[05.23 · Web Crawler](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.23 - Design Pattern and System Design - Web Crawler.md>) lines 7–13 · [05.24 · Web Crawler Worked Design](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.24 - Design Pattern and System Design - Web Crawler Worked Design.md>) lines 25–35, 47–76 · [Plan](<Revision Library - System Design Roadmap Gap Closure Plan.md>) line 77

The prose distinguishes a committed result from an orphaned blob and describes a lease generation. The program calls `Set.add` twice on the same result ID in one process. There is no lease owner, expiry, reclaim, old completion or parse intent. The second insertion demonstrates set uniqueness. The promised crash and recovery sequence still needs evidence.

**Close when** a deterministic trace or small model uses shared durable state and separate workers. Record the following observations.

| Interruption | Required outcome |
| --- | --- |
| A writes bytes and stops before committing the result | B reclaims the same job with a higher generation. A late completion from A cannot replace B's result. |
| A commits the result and parse intent, then loses its acknowledgement | B finds the result, finishes acknowledgement and leaves one logical result and one parse intent. |
| A lease expires before the host becomes eligible again | B still waits for the host slot. Another eligible host can start. |
| A later scheduled revisit occurs | Its new observation ID permits a new result. An older parse completion cannot roll the index back. |

Keep the two-second pacing example. Add an expected rejection when the generation guard is removed, independently of the early-start assertion.

### R3 · High · Passing tests can hide the wrong lesson and wrong behaviour

[Roadmap checker](<check-system-design-roadmap.cjs>) lines 24–35, 42–66 and 73–105 · [00.06 · System Design Revision Roadmap](<../Revision Library/Design Pattern and System Design/00.06 - Design Pattern and System Design - System Design Revision Roadmap.md>) lines 116–120

Source checks validate row IDs, minimum link count and destination existence. Rendered checks validate an independently supplied build. Neither establishes that the crawler row still leads to the crawler or that the build contains the same table as the source. The four Java programs are exercised only along the input paths in their own main methods.

| Isolated experiment | Result | Missing assertion |
| --- | --- | --- |
| Keep the crawler label and replace its destinations with the search row's destinations. Retain the existing build. | Source and rendered checks still pass. | Compare prompt, solution and drill targets per row to an independent expected mapping, then compare the actual rendered routes with the source. |
| Replace the phone's consecutive-sequence check with any larger sequence. | Existing chat checks pass. When 73 is omitted, the original stops at 72 and the changed version advances to 74. | Supply 72 and 74 without 73. Assert that progress stops at 72 until the gap closes. |
| Remove the direct expiry check in the ride example. | Existing ride checks pass. An additional test of O1 at second 10 returns false originally and true after the change. | Attempt acceptance exactly at expiry while O1 remains current. Then test cleanup and reassignment separately. |
| Delete the crawler's duplicate-result assertion. | Existing crawler checks still pass. | Assert the result and downstream effect after actual redelivery. |

**Repair order.** Add independent expected outcomes, prove the deliberately changed copies fail, restore the originals and require the positive tests to pass. Check the set of links per row, the exact question heading and a closed answer associated with that heading. Comparing counts alone can miss substitutions. No production code or real external service is required for these checks.

## Phase-by-phase assessment

### Phase 1 · API choice and identity

[04.17 · Choosing REST, GraphQL and gRPC](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.17 - Design Pattern and System Design - Choosing REST, GraphQL and gRPC.md>) lines 19–78 · [04.18 · Sign-in, Delegation and Sessions](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.18 - Design Pattern and System Design - Sign-in, Delegation and Sessions.md>) lines 18–65

The nullable owner, error path and authorized batch example are consistent. One list read plus 20 individual loads gives 21. A single authorized batch gives two total reads. With an eight-key cap the total is four. Owner 8 keeps its slot and a different principal receives a fresh loader. This matches the [DataLoader ordering and request-scope guidance](https://github.com/graphql/dataloader).

The sign-in lesson separates identity, delegated access and current resource permission. At 10:02, 180 seconds of token life remain, but the ordered membership decision denies later writes. At 10:03, 120 seconds remain for a verifier that checks only that token locally. This is consistent with the qualifications in [OAuth security guidance](https://www.rfc-editor.org/rfc/rfc9700.html) and [token revocation](https://www.rfc-editor.org/rfc/rfc7009.html).

**Optional exercise.** Lose a confirmation reply, remove the caller's access and retry the same mutation key. Expect one business change and no disclosure of the saved booking to a caller who has lost access. The current lessons give the pieces of this answer.

### Phase 2 · Chat and streaming video

**R4 · Medium · Rejoining a room needs a concrete history rule.** [05.18 · Chat and Messaging Worked Design](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.18 - Design Pattern and System Design - Chat and Messaging Worked Design.md>) lines 11–13 and 27–31 say to bind the cursor to a membership generation. The example sends only `after=71`. That can work with server-side state, but the note does not say how to relate that number to the current membership or what a rejoining user is permitted to retrieve.

Try removal after 71, private traffic at 72–80, rejoin at 81 and replay of the old cursor. Choose whether rejoining restores history. For a forward-only policy, record a membership start position, reject or reset the old cursor and apply the visibility bound to both replay and snapshots. Show how an authorized reset can advance without fetching inaccessible records. Keep the separate expiry and missing-position exercises. This is a gap in the teaching contract. No deployed application was assessed.

**R5 · Medium · Close the loop on the user-facing targets.** The chat, video and ride prompts each specify two seconds. Their solutions estimate throughput and name useful signals. They leave the reader to decide whether a proposed design meets the target.

| Prompt and solution | What checked out | Example completion exercise |
| --- | --- | --- |
| [05.17 · Chat and Messaging](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.17 - Design Pattern and System Design - Chat and Messaging.md>) and [05.18 · Chat and Messaging Worked Design](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.18 - Design Pattern and System Design - Chat and Messaging Worked Design.md>) | 80,000 online delivery opportunities/s and 4,000 first-page requests/s for the stated reconnect wave | Define an eligible online device, time from commit to display and count lost final hints. If recovery depends on a five-second poll, how many missed hints can the 99% target tolerate? |
| [05.19 · Video Streaming](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.19 - Design Pattern and System Design - Video Streaming.md>) and [05.20 · Video Streaming Worked Design](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.20 - Design Pattern and System Design - Video Streaming Worked Design.md>) | 400 Gb/s viewer demand. Origin demand rises from 20 to 80 Gb/s as byte hits fall from 95% to 80%. The publication model rejects incomplete inventory. | For a player waiting for a full four-second segment, 1 Mb/s encoding over 3 Mb/s takes about 1.33 s to download. That leaves about 0.67 s for everything else. Include cold starts and failures in a measured cohort. |
| [05.21 · Ride Matching](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.21 - Design Pattern and System Design - Ride Matching.md>) and [05.22 · Ride Matching Worked Design](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.22 - Design Pattern and System Design - Ride Matching Worked Design.md>) | 20,000 versus 12,000 position updates/s. The guard rejects an old offer after reassignment. | Define supply at request time. Measure request to driver display, including queueing, contention and push delivery. Count eligible requests with no offer. |

These examples are proposed checks. No latency percentile follows from aggregate bandwidth alone. The single-generation video model correctly describes its own scope. A later exercise could deliver an old worker's completion after version 8 is current and verify that the pointer stays at 8. See [HLS playlist and segment availability](https://www.rfc-editor.org/rfc/rfc8216.html).

### Phase 3 · Dispatch and crawling

Reopen **R1** and **R2** above. The underlying arithmetic is sound. Two thousand hosts with one start every two seconds allow 1,000 starts/s if work is available. At 100 KB each that is 100 MB/s and 8.64 TB/day in decimal units. Three hundred workers holding a slot for 0.5 seconds cap throughput at 600/s. The 100,000th start for one host cannot occur before 199,998 seconds. The policy discussion correctly distinguishes crawl rules from access authorization and treats unreachable rules conservatively. See [RFC 9309](https://www.rfc-editor.org/rfc/rfc9309.html).

### Phase 4 · Storage and consensus

[04.05 · Data Models and Access Patterns](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.05 - Design Pattern and System Design - Data Models and Access Patterns.md>) lines 14–34 · [02.04 · Paxos and Raft](<../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.04 - Distributed Systems - Paxos and Raft.md>) lines 9–55

The storage comparison ties choices to access patterns. In particular, adding author history breaks the assumption that a channel key alone serves every query. The column about transaction scope asks readers to verify the chosen engine. The SQL lab is available locally and the web route still provides a usable storage lesson.

The Paxos example distinguishes accepted, chosen and learned. B's prior acceptance carries X into ballot 7. The alternative where A alone accepted 2,Y and B and C chose 4,X demonstrates why the highest **accepted** ballot matters. The final drill also permits a different choice when a lone vote is outside the later quorum. Checked against [Paxos Made Simple](https://lamport.azurewebsites.net/pubs/paxos-simple.pdf) and [the Raft paper](https://raft.github.io/raft.pdf). The plan's nine quorum combinations cover the simple fixed-membership trace. They do not establish protocol correctness in general. No required correction found.

### Phase 5 · Cache selection and policy

**R6 · Low · State the routing condition behind the quarter-share estimate.** [04.15 · Redis in System Design](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.15 - Design Pattern and System Design - Redis in System Design.md>) lines 22–29. The 2,000 reads/s estimate assumes a balanced quarter of keys on the lost node and stable placement for the remaining keys. The phrase “up to a quarter” can sound like an upper bound across routing strategies. In an illustrative modulo scheme, remapping keys 0–11 from four nodes to three changes nine assignments. With uniformly popular keys and no warm copies on the new owners, that exposes 6,000 of 8,000 reads/s to misses. Label the estimate as conditional and ask the reader what happens if the client remaps healthy keys. See [Memcached's client-routing model](https://docs.memcached.org/).

[04.07 · Caching and Freshness](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.07 - Design Pattern and System Design - Caching and Freshness.md>) lines 19–55 and 162–181 correctly separate page reuse, application freshness and acknowledgement. At 10,000 reads/s, 95% and 80% hit rates expose 500 and 2,000 reads/s. The proposed origin limit leaves 1,000 excess reads/s in the second case. The version-floor and journal examples address delayed fills and failed write-back.

### Phase 6 · Navigation and drill alignment

**R7 · Medium · Four practice links test adjacent skills.** [00.06 · System Design Revision Roadmap](<../Revision Library/Design Pattern and System Design/00.06 - Design Pattern and System Design - System Design Revision Roadmap.md>) lines 28, 59, 62 and 70. All of these links resolve. The gaps appear when following the 15-minute review from the lesson into the numbered drill.

| Row | What the linked drill covers | Smallest improvement |
| --- | --- | --- |
| 7 · GraphQL | MS-016 compares REST, gRPC and queued commands | Link the owner-batching exercise in 04.17 alongside it. |
| 23 · Write-around | REDIS-002 compares other strategies | Add the pre-existing v1 and bulk-import decision from 04.07. |
| 26 · Memcached | REDIS-003/007 cover outage and when to skip caching | Direct readers to the node-loss exercise and ask for a product choice. |
| 29 · Paxos | DIST-030 walks a Raft election | Link the paper drill in 02.04 so readers can test ballot selection. |

Preserve the existing question IDs. A small “try this first” link or one extra sentence per row is enough. PACELC and long polling already have matching drills in DIST-007 and NET-029.

### Phase 7 · Verification and limits

The original examples pass, including their four intentional failures. The separate counterexamples in **R3** show why that result alone is insufficient to close the whole plan.

| Review check | Observed result |
| --- | --- |
| Website tests and HLD check | 68 passed, none skipped. 50 diagrams and 43 worked estimates checked. |
| Source links | 33 files. 363 local Markdown links, 418 wiki links and 113 heading references resolved. No duplicate lesson numbers in Design or Distributed Systems. |
| Roadmap inventory | 10 areas, 55 source entries and 57 rows after splitting search/crawler and ride-hailing/payments. All 11 classic problems have a route. |
| Case inventory | Thirteen pairs in the current design course include a separately added scaling case. The eleven roadmap problems draw from multiple courses. |
| Existing site output | 960 article links including 293 anchors resolved. All 170 roadmap table links resolved. All twelve additions appeared in search. Linked question sections had closed answers. |
| Working tree | Git whitespace check passed. The temporary experiments used copies. No lessons, original test files or completion records changed during review. |

The rendered checks reused the local build. None of the 33 reviewed source files had a later modification time than its generated article. This review did not rebuild the site, repeat the earlier Chrome walkthrough, run native Obsidian or measure live service performance. The negative tests intentionally used an unchanged rendered build to test whether source drift would be detected.

**Recommended order.** Settle the rider constraint and add the crawler recovery trace first. Add regression cases for the four demonstrated false positives. Then clarify the chat policy, close the latency exercises, align the drill links and qualify the shard estimate. Repeat the source checks, rebuild from the same working tree and verify the rendered routes against the intended destinations.
