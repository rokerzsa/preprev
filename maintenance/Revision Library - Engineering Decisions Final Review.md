# Engineering decisions · Final review after corrections

**Follow-up** · R1–R6 have since been addressed. See the [changes and verification results](<Revision Library - Engineering Decisions Verification.md#final-corrections>). The examples and line numbers below describe the version reviewed before those changes.

**Verdict** · The six phases are usable for revision. The original failure examples now pass their checks, and I found no incorrect baseline calculation or broken practice route. The main remaining risk is in verification. A change can reverse a recommendation while the checker still reports success. Two exercises also leave room for different interpretations of a correct answer.

Reviewed the working tree at `326e338` including local changes against the [six-phase plan](<../maintenance/Revision Library - Engineering Decisions Gap Plan.md>), [initial review](<../maintenance/Revision Library - Engineering Decisions Six Phase Review.md>) and [correction record](<../maintenance/Revision Library - Engineering Decisions Verification.md>) (lines 65–85). This report leaves the lessons and checks unchanged.

## Findings in priority order

### R1 · High priority for verification · A changed constraint can leave an obsolete answer green

The [numerical checks](<../maintenance/check-engineering-decisions.cjs>) (lines 99–163, 181–209) recalculate several results from lesson inputs. They also embed some assumptions in the checker and omit some constraints entirely. The correction record says that changing just the question or answer must fail. These seven independent edits to Markdown all passed with the existing answers intact.

| Change tested in memory | Why the original answer would need to change |
| --- | --- |
| [Hybrid restore](<../Revision Library/Cloud Infrastructure and Platform Engineering/14 Worked Designs/14.06 - Cloud Infrastructure and Platform Engineering - When Does Owning Infrastructure Pay.md>) (lines 22–39) from 52 to 72 minutes | Hybrid misses the one-hour limit. Only cloud qualifies in the baseline. |
| Hybrid promotion from 11 to 21 minutes, same lesson, lines 65–70 | Both hybrid and cloud miss 15 minutes. Owned already fails the other gates. Paying the premium no longer buys an eligible option. |
| [Chat staffing](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.25 - Design Pattern and System Design - Scaling Chat with a Small Team.md>) (lines 9) from 24 to 30 hours/month | The 26-hour design now fits the staffing allowance. Other launch checks still apply. |
| [Final deployment](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.26 - Design Pattern and System Design - Scaling Chat with a Small Team Worked Design.md>) (lines 31–37) from 60 to 40 worker groups | At 8,000 attempts/s each, capacity is 320,000 against 400,000. The stated 80,000 surplus becomes an 80,000 deficit. |
| [Recovery threshold](<../Revision Library/Cloud Infrastructure and Platform Engineering/12 Production Reliability/12.03 - Cloud Infrastructure and Platform Engineering - Alerting and Incident Reconstruction.md>) (lines 59–61) from 99.9% to 99.0% | One miss in 500 gives 99.8%, which now passes the stated success-rate test. |
| Merchant share from 75% to 25% in [the SQL case](<../Revision Library/SQL and PostgreSQL Engineering/04 Company Case Studies/04.05 - SQL and PostgreSQL Engineering - Scaling PostgreSQL at Figma.md>) (lines 19–32) and separately in [the public case](<../Revision Library/Interview Preparation/10.03 - Engineering Decision Practice.md>) (lines 43–48) | That merchant contributes 800 of 3,200 writes/s. Its traffic alone no longer proves overload against a 2,000/s limit. The remaining distribution matters. |

**Close when** each edit fails for the relevant reason. Read the limits, deployment counts and workload shares from the exercises or check both sides against one shared set of inputs. Compute which options qualify before comparing the recommendation. Include a case at the exact limit to distinguish meeting demand from having spare capacity. Update the verification record to describe the coverage actually tested.

### R2 · Medium · The reliability experiment can pass without exercising the fallback

[Cloud 12.03](<../Revision Library/Cloud Infrastructure and Platform Engineering/12 Production Reliability/12.03 - Cloud Infrastructure and Platform Engineering - Alerting and Incident Reconstruction.md>) (lines 44–61) asks whether a 150 ms delay activates a fallback and keeps outcomes within tolerance. The abort and recovery math is sound. The worksheet measures outcomes but gives no observation that confirms the fallback ran. A fast primary could still finish inside 200 ms without ever switching paths.

**Close when** the corrected rerun reports eligible lookups, actual delay injections, fallback attempts and correct, timely fallback completions for the same group. Ask the learner to classify a run with healthy results and zero fallback attempts as inconclusive for the mechanism. Keep the safety stop independent. State explicitly whether the 1,000 cap counts users or original operations when a user sends several requests.

### R3 · Medium · Two second attempts need a precise starting state

- **Cloud cash flow.** [The guide](<../Revision Library/Interview Preparation/10.03 - Engineering Decision Practice.md>) (lines 54, 83–84) says to carry over all other assumptions. [Cloud 14.06](<../Revision Library/Cloud Infrastructure and Platform Engineering/14 Worked Designs/14.06 - Cloud Infrastructure and Platform Engineering - When Does Owning Infrastructure Pay.md>) (lines 20–70) offers both an undiscounted worksheet and a final control drill with a 10% cloud discount. Moving replacement to month 30 under the worksheet yields a tie in month 24 and the first saving in month 25. In month 30 hybrid costs USD 351,000 versus USD 360,000, so the advantage survives. With the discount there is no tie within 36 months. Cloud costs USD 388,800 versus USD 408,000 for hybrid, and the control drill separately constrains eligibility. Specify the undiscounted second pass for the cash question.
- **Stripe replay.** [The original exercise](<../Revision Library/Microservices Architecture/02 Contracts That Survive a Release/02.03 - Microservices Architecture - Compatible Contract Changes.md>) (lines 91–109) gives two API clients and one snapshot destination. [Question 3](<../Revision Library/Interview Preparation/10.03 - Engineering Decision Practice.md>) (lines 62–63) refers to “both live destinations”. Use “the live destination now emits New” or introduce a second destination explicitly. The distinction matters because a client upgrade does not establish a webhook's payload version.

**Close when** someone can derive one cash timeline and identify each producer, client and archived payload without inventing setup details.

### R4 · Medium · Rendered checks can miss a lost question or a changed answer

The [site checks](<../maintenance/check-engineering-decisions.cjs>) (lines 244–302) verify routes, anchors, panel labels, initial state and selected answer fragments. Two HTML-only edits passed. Removing the sentence asking how many worker groups are required left the rest of question 8 intact. Changing the displayed control premium from USD 19,200 to USD 91,200 also passed. Both current pages contain the correct text.

**Close when** the build check compares the normalized question bodies with their corresponding source prompts and checks a few decision-critical results in their own sections. Keep timestamp and route checks. A recent file with valid anchors can still have incomplete content.

### R5 · Extension · Stress-test the warm cache against revision changes

The [chat prompt](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.25 - Design Pattern and System Design - Scaling Chat with a Small Team.md>) (lines 15–27) stipulates a 95% warm hit rate and the [worked design](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.26 - Design Pattern and System Design - Scaling Chat with a Small Team Worked Design.md>) (lines 17–37, 43–51) correctly applies it. A useful follow-up is to ask how that rate survives a new history revision on each send.

At 100,000 requests/s there are 10,000 sends and 90,000 page requests per second. Suppose each revision is read before the next write in that channel and requires one initial source fetch. Even if all other requests hit, at least 10,000 reads/s reach the source. Hits top out at 88.9% and the single expanded database exceeds its 8,000/s limit. This is a different workload assumption. Skipped revisions or populating the cache on write could change the result.

**Suggested exercise** · Measure distinct revisions requested, source fetches per revision and the cost of preloading. Ask which assumption must hold to sustain the original deployment while preserving visibility and permissions.

### R6 · Lower priority · Make independent practice easier to score

[The route instructions](<../Revision Library/Interview Preparation/10.03 - Engineering Decision Practice.md>) (lines 5–32) ask for four lines before consulting the worked check. For several rows that link is also where the learner finds the inputs, including the survivors' current loads. Tell readers to open the scenario first and leave the answer closed. Keep the separate chat prompt first. Add short, hidden scoring checks after the second attempts.

| Second attempt | Minimum numerical check |
| --- | --- |
| 2 · Routing | Round down per survivor. X admits 163 and Y admits 81 before retries. Defer 56 of 300. |
| 8 · Fan-out | Seven devices need 70,000 attempts/s. Ten groups leave nine working with 72,000/s capacity after one failure. Recheck the network and staffing assumptions. |
| 9 · Search | USD 200 + USD 550 = USD 750/month. The combined 14 hours exceed the 12-hour allowance by two. |
| 10 · Infrastructure | Use the explicit baseline in R3. Distinguish the tie from the first strict saving. |
| 11 · Serial reads | The path falls from 46 to 42 ms. Saving 4 ms now shortens the entire request. |

## Six-phase disposition

| Phase | What held after the fixes | Remaining work |
| --- | --- | --- |
| 1 · Evidence and format | F7 separates the historical cluster limit from fictional staffing and feature choices. F8 gives each topic a separate second attempt. | R3 and R6 clarify the setup and scoring. |
| 2 · Technology and cost | F4 in [Design 04.19](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.19 - Design Pattern and System Design - Choosing Technology a Team Can Operate.md>) totals USD 1,300 and 12 hours, with 14 hours during replay and 40 minutes for serial restore. F11 gives a USD 19,200 premium under a USD 24,000 ceiling. Baseline 36-month totals are USD 432,000, 384,000 and 408,000 for cloud, owned and hybrid. | R1 and R3. |
| 3 · Growth and latency | F1, F5 and F6 distinguish eligibility, acknowledgement age and content-free hints. At 80% eligibility the three warm stages require 2,160, 21,600 and 216,000 source reads/s. F12 in [Design 04.20](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.20 - Design Pattern and System Design - Latency and Bottlenecks.md>) agrees with the 38 ms critical path. | R1 and optional R5. |
| 4 · Company cases | F10 checks producers, queued events and archives. [Discord](<../Revision Library/SQL and PostgreSQL Engineering/04 Company Case Studies/04.04 - SQL and PostgreSQL Engineering - Discord Message Storage.md>) covers concurrent edits and deletes. Figma distinguishes balanced and skewed writes. [Shopify](<../Revision Library/Microservices Architecture/01 Service Boundaries and Ownership/01.01 - Microservices Architecture - Reasons to Split.md>) separates package boundaries from deployment. | R1 and R3. |
| 5 · Reliability | F9 preserves the labeled groups after stopping the fault. Overall burn is 0.5×, delayed burn 30× and control burn 2×. The 2.8 percentage-point difference requires an abort. [Cloudflare](<../Revision Library/Distributed Systems/00.05 - Distributed Systems - Incident Review.md>) distinguishes restoration from evidence for each repair. | R1 and R2. |
| 6 · Integration | F2 rejects the original bad numerical examples. F3 rejects duplicate topics and broken anchors. F8 keeps the 11 follow-ups closed initially. Both SQL exercises work inline while the full SQL course remains local. | F2 still has the coverage gap in R1. R4 extends the rendered checks beyond F3's original navigation scope. R6 improves practice. |

## Verification and boundaries

- **Source sampling** · Rechecked selected claims across the 11 topics against the [source record](<../maintenance/Revision Library - Engineering Decisions Verification.md>). Examples include [Reed's slides](https://www.erlang-factory.com/static/upload/media/1394350183453526efsf2014whatsappscaling.pdf), [Stripe's versioning guidance](https://docs.stripe.com/api/versioning), [snapshot destinations](https://docs.stripe.com/webhooks), [Discord's migration](https://discord.com/blog/how-discord-stores-trillions-of-messages), [Cloudflare's follow-up](https://blog.cloudflare.com/making-the-waf-40-faster/) and [37signals' later bill](https://world.hey.com/dhh/our-cloud-exit-savings-will-now-top-ten-million-over-five-years-c7d9b5bd). The calculations above use the fictional exercise data.
- **Automated checks** · `npm test` in `website` passed 74/74. From the root, `node maintenance/check-engineering-decisions.cjs --site` passed 12 lessons, 94 local references, 11 routes, 11 rendered pages and 13 built-in negative checks. Replaying the eight original failure examples separately rejected all eight.
- **Additional probes** · For each of 12 trials, substitute one string in memory while reading the indicated Markdown or built HTML file and run the checker with `--site`. R1 and R4 list the nine undetected edits. The checker caught the other three changes to the admission cap (34,000 → 38,000), the latency result (29 → 35 ms) and the rendered `live-copy` ID. These targeted trials overlap earlier tests and do not estimate a general failure rate.
- **Browser** · Headless Chrome loaded the hub and ten public lessons at 390 and 1,366 px. All 33 initially collapsed panels opened at each width. No page-level horizontal overflow appeared before or after expansion.
- **Limits** · This pass used the existing local build. It did not rerun the production build, open native Obsidian, measure a real workload or test human recall. Earlier build results remain in the correction record.

**Suggested order** · Strengthen decision checks and correct the verification claim first. Clarify the fallback and follow-up exercises in parallel. Check the rendered bodies against the settled wording, then rebuild and rerun the suite. The cache stress test and scoring aids can follow independently.
