# Engineering decisions · Six-phase review

**Follow-up** · F1–F12 were addressed after this review. See the [corrections and verification results](<Revision Library - Engineering Decisions Verification.md#review-corrections>). The findings and line numbers below describe the original reviewed files.

**Verdict** · The 11 topics are reachable. Three issues deserve correction before relying on the worked answers and automated checks. The chat exercise silently changes the denominator of its hit rate, and the verification script accepts incorrect figures and some broken routes. The other findings concern how readers justify decisions, distinguish evidence from assumptions and practise on a new constraint.

**Scope** · Reviewed the [plan](<Revision Library - Engineering Decisions Gap Plan.md>), [implementation record](<Revision Library - Engineering Decisions Verification.md>), seven new notes, five extended lessons, affected navigation and [verification script](check-engineering-decisions.cjs) in the working tree at base commit `326e338`. The checkout also contains unrelated work. The review uses the named deliverables and their integrations rather than attributing the entire working tree to this project. The lesson text and implementation record remain unchanged.

## Findings by priority

### High · A different answer or a false pass

**F1 · The chat capacity answer assumes every page can use the cache.** Phase 3. [Prompt](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.25 - Design Pattern and System Design - Scaling Chat with a Small Team.md>) (lines 15–25) and [worked design](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.26 - Design Pattern and System Design - Scaling Chat with a Small Team Worked Design.md>) (lines 21–35).

The prompt gives a 95% hit rate among eligible pages. The solution applies it to all pages. Let e be the eligible fraction. Source reads/s are pages/s × (1 − 0.95 × e), assuming one source read per miss or bypass. The distinction changes which deployment can serve the peak.

| Peak requests/s | Pages/s | Source reads/s if all eligible | If 80% eligible | Chosen read capacity/s |
| --- | --- | --- | --- | --- |
| 10,000 | 9,000 | 450 | 2,160 | 2,000 |
| 100,000 | 90,000 | 4,500 | 21,600 | 8,000 |
| 1,000,000 | 900,000 | 45,000 | 216,000 | 64,000 |

At the final peak even the eight-partition design needs at least 97.78% eligibility at the stated conditional hit rate, before headroom. Current permissions and frequent history revisions also require a way to find the correct cache key cheaply.

**Close when** the prompt either declares a measured overall hit rate including bypasses or specifies eligibility and conditional hits. Show the 80% counterexample, the admission or capacity decision and how authorization and revision lookups were counted. Keep confirmation of five-second freshness separate from average hit rate.

**F2 · Most numerical tests can pass when the lesson is wrong.** Phase 6. [Arithmetic checks](<../maintenance/check-engineering-decisions.cjs>) (lines 62–90).

The script calculates a reference result and compares it with another constant in the script. Only the five traffic rows are directly compared with the worked table. In memory, changing the hybrid month-36 total from 408 to 804, the prompt's hit rate from 95% to 65%, the delayed cohort burn from 30× to 300×, or the trace from 38 ms to 83 ms each left the checker green. A deliberate change to the 450 reads/s table cell failed as expected.

**Close when** the check reads the lesson inputs and expected answers or verifies them against a shared fixture. Preserve independent arithmetic. Require each incorrect example above to fail with its file and field, including a change to the prompt alone. Keep the current passing cases.

**F3 · Route checks accept duplicate topics and missing rendered anchors.** Phase 6. [Source and site checks](<../maintenance/check-engineering-decisions.cjs>) (lines 43–59, 91–112).

Eleven rows can repeat an ID. The site check strips fragments and searches for strings that can survive inside a link even when its destination is gone. Renumbering Google SRE from 2 to 1 passed. Renaming only the rendered live-copy heading ID also passed. A nonexistent Stripe fragment in the Markdown source was caught. These are gaps in the regression checks. The current generated destinations resolved in a separate scan.

**Close when** the check enforces the expected 11 unique topic IDs and names, resolves each article link and fragment against the correct generated document, and verifies that both SQL answers are initially collapsed and reachable. Exercise a wrong heading ID, a wrong destination and a duplicate row. Prevent a stale build from being mistaken for a fresh test of an edited note.

### Medium · The reader can reach the decision without testing a material constraint

**F4 · The search recommendation spends the full staffing budget without showing it.** Phase 2. [Technology selection](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.19 - Design Pattern and System Design - Choosing Technology a Team Can Operate.md>) (lines 19–41).

The second answer retains indexed history and buys managed search. If the rows are additive, the combination costs USD 1,300 and 12 operator hours/month, exactly the allowance. The 36-hour integration estimate is one-time work. The earlier restore drill may also change once the projection depends on authoritative data and replay.

**Close when** the scenario states which costs overlap, totals both paths, and tests a month requiring two extra operator hours. Say whether the team defers the feature, funds coverage or proves a reduction in steady-state work. Show which failures count against the search availability target.

**F5 · Drain time does not establish the delivery deadline.** Phase 3. [Chat promises](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.25 - Design Pattern and System Design - Scaling Chat with a Small Team.md>) (lines 9–17) and [queue example](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.26 - Design Pattern and System Design - Scaling Chat with a Small Team Worked Design.md>) (lines 43–51).

Draining 80,000 attempts at 8,000 spare attempts/s takes ten seconds under the given assumptions. That does not give the oldest pending delivery's age. The same depth can contain a retry already 29 seconds old. Losing one of six groups leaves 40,000 attempts/s of capacity against 40,000/s of new work. The queue no longer drains without intervention.

**Close when** two same-depth queues with different ages lead to different actions. Define when the 30-second clock starts and ends, the allowed retry load, and how much work to shed or additional capacity to supply after one group fails. Require a separate p95 and freshness check before treating the stage as serviceable.

**F6 · Chat delivery semantics change between companion cases.** Phase 3. [Existing chat design](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.18 - Design Pattern and System Design - Chat and Messaging Worked Design.md>) (lines 13, 29–37) and [growth exercise](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.25 - Design Pattern and System Design - Scaling Chat with a Small Team.md>) (lines 5, 15).

The first case pushes content-free hints and fetches authorized history. The follow-up sizes four 1 KiB deliveries per send and 20 KiB history pages. It does not say whether deliveries are hints or bodies, or whether hint-triggered fetches are in the 90% read mix. Adding fetches twice or omitting them changes the network and source estimates.

**Close when** the prompt identifies the payload and the accounting boundary. Trace one four-device send, including a member removed before a delivery retry. State which reads already appear in offered traffic. Keep the 17.55 GiB/s result conditional on that definition.

**F7 · The WhatsApp evidence is too thin for the original question.** Phases 1 and 3. [Historical comparison](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.26 - Design Pattern and System Design - Scaling Chat with a Small Team Worked Design.md>) (lines 53) and [source record](<../maintenance/Revision Library - Engineering Decisions Verification.md>) (lines 24).

The lesson correctly labels its staffing and omissions as fictional. It currently uses WhatsApp mainly as a platform reference. [Rick Reed's original March 2014 slides](https://www.erlang-factory.com/static/upload/media/1394350183453526efsf2014whatsappscaling.pdf) provide more evidence. Slide 2 describes roughly ten people working on Erlang across development and operations. Slides 28–30 show how the team limited individual cluster size using connected groups and routing. That is a documented decision about what to keep bounded, with a routing cost to discuss. It is not a count of the whole company.

**Close when** a dated paragraph identifies the actual constraint and design, separates the reader's interpretation of cost from reported facts, and compares it with one fictional omission. Do not attribute deferred features to WhatsApp without a source.

**F8 · A few proposed second attempts repeat facts the learner already saw.** Phases 1 and 6. [Decision guide](<../Revision Library/Interview Preparation/10.03 - Engineering Decision Practice.md>) (lines 5–32), [Stripe exercise](<../Revision Library/Microservices Architecture/02 Contracts That Survive a Release/02.03 - Microservices Architecture - Compatible Contract Changes.md>) (lines 91–107) and [Figma exercise](<../Revision Library/SQL and PostgreSQL Engineering/04 Company Case Studies/04.05 - SQL and PostgreSQL Engineering - Scaling PostgreSQL at Figma.md>) (lines 19–36).

The change column is visible from the start. Stripe's duplicate snapshot and Figma's hot owner are already part of the opening exercises. The Google and Netflix rows land on one worked answer that resolves both questions. This weakens a second attempt and makes a five-point self-score hard to interpret.

**Close when** each change is hidden until the first answer, each follow-up changes the reasoning, and the shared reliability answer can be opened in two parts. For Stripe, introduce a green request migration while an Old destination still produces fresh snapshots. For Figma, introduce a deleted object still visible at a matched replay position.

**F9 · The reliability exercise leaves the recovery population implicit.** Phase 5. [Controlled delay](<../Revision Library/Cloud Infrastructure and Platform Engineering/12 Production Reliability/12.03 - Cloud Infrastructure and Platform Engineering - Alerting and Incident Reconstruction.md>) (lines 44–61).

The delay stops at the first matched check. The recovery rule then asks for two five-minute windows of matched outcomes. The note does not specify how the previously exposed cohort remains observable or what to do if it produces too few eligible requests. A stopped experiment and a recovered fallback are different observations.

**Close when** the worksheet preserves group labels after turning the fault off, gives a minimum eligible count per recovery window, holds for inadequate coverage and distinguishes a recovery observation from a corrected rerun. Include an example with 500 observations, where one miss yields 99.8% and fails a 99.9% gate.

### Lower priority · Clarify boundaries and reduce ambiguity

**F10 · Retiring a webhook decoder needs a producer-side gate.** Phase 4. [Stripe upgrade](<../Revision Library/Microservices Architecture/02 Contracts That Survive a Release/02.03 - Microservices Architecture - Compatible Contract Changes.md>) (lines 91–107).

A and B pin their request versions independently. Their snapshot destination remains explicitly Old. Empty queues and zero Old API requests can coexist with new Old-format events. [Stripe's versioning reference](https://docs.stripe.com/api/versioning) documents separate endpoint configuration. Require evidence that each old producer or destination has migrated or stopped, then drain retained deliveries and rehearse rollback. A new Old snapshot after an empty queue should fail the retirement check.

**F11 · The guide does not fully demonstrate a control-driven infrastructure decision.** Phase 2. [Infrastructure ownership](<../Revision Library/Cloud Infrastructure and Platform Engineering/14 Worked Designs/14.06 - Cloud Infrastructure and Platform Engineering - When Does Owning Infrastructure Pay.md>) (lines 52–63).

The cash and staffing comparison is strong. Control appears as a final question without a worked counterexample. Add a scenario with a specific recovery operation, a measured time under each option and a maximum acceptable premium. Ask the reader to reject a cheaper option if it fails the required control. Keep the historical [37signals projections](https://world.hey.com/dhh/our-cloud-exit-savings-will-now-top-ten-million-over-five-years-c7d9b5bd) separate from the fictional budget.

**F12 · The latency diagram hides the idle interval.** Phase 3. [Critical-path trace](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.20 - Design Pattern and System Design - Latency and Bottlenecks.md>) (lines 26–38).

The arithmetic puts the profile finish at 24 ms and the join at 34 ms. The drawing gives both branches the same visual span. Mark the profile finish and ten milliseconds of slack explicitly. A reader should be able to explain the zero benefit of halving that branch from the diagram alone.

## What the review confirmed

| Phase | Evidence worth keeping |
| --- | --- |
| 1 · Evidence | The company accounts and fictional trials are generally distinguished. The Discord migration estimate is labeled as a forecast. |
| 2 · Economics | The full month-36 totals of 432, 384 and 408 thousand USD, first positive savings in month 27, 576 displaced hours and USD 41.67/hour threshold reconcile. The simple example's month-24 tie uses different assumptions. |
| 3 · Performance | The 38, 32, 29 and 41 ms paths, nearest-rank percentile examples, hot-room backlog and fan-out calculations hold under the stated model. |
| 4 · Architecture | [Discord](<../Revision Library/SQL and PostgreSQL Engineering/04 Company Case Studies/04.04 - SQL and PostgreSQL Engineering - Discord Message Storage.md>) (lines 32–43) protects newer revisions and includes rollback after new-only writes. [Shopify](<../Revision Library/Microservices Architecture/01 Service Boundaries and Ownership/01.01 - Microservices Architecture - Reasons to Split.md>) (lines 80–95) separates package dependencies from deployment boundaries. The local Figma timeline distinguishes table placement, row distribution and Redis. |
| 5 · Reliability | 0.5× global burn, 30× exposed burn, 2.8 percentage points of difference and 30 attempts/s of shortfall reconcile. [Cloudflare](<../Revision Library/Distributed Systems/00.05 - Distributed Systems - Incident Review.md>) (lines 71–89) follows the same WAF engine change from the [2019 report](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/) to the [2020 account](https://blog.cloudflare.com/making-the-waf-40-faster/) without claiming that all recurrence was prevented. |
| 6 · Integration | The case index has 13 prompt/answer pairs. The two SQL fallback exercises render in the guide. The current generated article links and anchors in the inspected pages resolved. |

## Verification boundaries and repair order

- The current website test suite passed 68 of 68. The earlier completion record describes a run with 66 tests. The existing engineering checker also passed on the unmodified checkout. The deliberate variations were applied to reads in memory only. Six incorrect variations escaped and two controls were detected.
- Checked existing generated HTML and link destinations separately. No fresh site build, browser layout pass, native Obsidian session or live operational trial was performed for this review. The SQL course remains local. External evidence was reviewed against the recorded source material with targeted fresh checks.
- Fix F1, F5 and F6 together so the chat prompt, solution and capacity checks share one workload. Address F2 and F3 with negative tests, then carry the same test pattern into F4 and F9. Complete the evidence and practice improvements and rerun the site build and route checks before closing the findings.
