# Engineering decisions · Revision library improvement plan

**Status** · Six phases implemented and verified locally. See the [source record, dependency order and results](<Revision Library - Engineering Decisions Verification.md>).

**Goal** · Given a workload, a team and a service promise, a reader can choose an architecture, quantify a cost, defend an omission and explain what evidence would change the decision.

**First deliverable** · Complete the technology choice and infrastructure cost exercises together. They address the two largest gaps and provide a worked example of the review format for the remaining cases.

## Scope and placement

Seven new notes include one prompt and answer pair and a cross-course guide. Five existing lessons were extended. The course indexes use the final numbers below. The SDE II question IDs and mock interview material are unchanged.

| Inspection topic | Primary home | Reader must be able to… |
| --- | --- | --- |
| 1 · Netflix | Extend Cloud 12.03, Alerting and Incident Reconstruction | Bound an experiment, abort it and prove recovery |
| 2 · Google SRE | Same extension, linked to Distributed Systems 06.03 | Calculate burn and choose whether to release or reroute |
| 3 · Stripe | Extend Microservices 02.03, Compatible Contract Changes | Upgrade one external client without changing the contract for another |
| 4 · Cloudflare | Extend Distributed Systems 00.05, Incident Review | Distinguish immediate recovery from evidence of lasting prevention |
| 5 · Discord | Extend SQL 04.04, Discord Message Storage | Protect a concurrent update and explain the limit of rollback |
| 6 · Figma | New SQL 04.05, Scaling PostgreSQL at Figma | Match a measured bottleneck to the smallest useful intervention |
| 7 · Shopify | Extend Microservices 01.01, Reasons to Split | Enforce a module boundary and justify when to extract it |
| 8 · WhatsApp | New Design 05.25 and 05.26, Scaling Chat with a Small Team and its Worked Design | Defend a deferred feature or component under a staffing limit |
| 9 · Zerodha | New Design 04.19, Choosing Technology a Team Can Operate | Compare a familiar stack with a specialist tool on the same workload |
| 10 · 37signals | New Cloud 14.06, When Does Owning Infrastructure Pay? | Calculate payback and identify a condition that reverses the choice |
| 11 · Jeff Dean | New Design 04.20, Latency and Bottlenecks, applied in 05.25–05.26 | Estimate a critical path and locate the first bottleneck as demand grows |
| Revision method | New Interview Preparation 10.03, Engineering Decision Practice | Find all 11 cases and defend a decision without seeing the answer |

Design refers to Design Pattern and System Design. Cloud refers to Cloud Infrastructure and Platform Engineering. SQL refers to SQL and PostgreSQL Engineering. Use the existing numbered chapter folders and filename conventions.

**Website dependency** · The current [course registry](<../website/src/courses.json>) omits SQL and PostgreSQL Engineering. The [publication rules](<../website/src/remark/public-notes.js>) therefore exclude the entire SQL course from the website. The local vault contains the lessons. Keep the SQL exercises usable in both places without silently publishing the whole course.

## Phase 1 · Set the evidence and exercise format

- [x] Create a working source table for each case with the author, publication date, system and period described, direct link, supported claim, reported metric and unresolved question. The links below are research leads. Verify the relevant passages before drafting.
- [x] Separate **reported facts**, **our interpretation** and **fictional practice data**. Give each fictional dataset units, a time window and a workload. If a source is unavailable or silent, narrow the claim or keep the exercise generic. Never infer a company's rejected options from silence.
- [x] Present one decision before the worked answer. Ask the reader for four lines covering the constraint, decision, accepted cost and their own alternative. Then reveal one changed fact and ask which measurement would make them reconsider.
- [x] Check the existing [incident review](<../Revision Library/Distributed Systems/00.05 - Distributed Systems - Incident Review.md>) and [decision record](<../Revision Library/Microservices Architecture/01 Service Boundaries and Ownership/01.01 - Microservices Architecture - Reasons to Split.md>) before adding a new format. Keep these richer exercises intact.
- [x] Recheck SQL registration. If it remains local, use plain course and lesson numbers for optional SQL reading from public pages. Include a compact, source-linked Discord and Figma exercise with a folded answer in Interview Preparation 10.03. Make the other public exercises self-contained. If SQL is registered later, replace those summaries with direct links after checking the rendered targets. Review course-wide publication separately.

**Exit check** · Apply the format to the existing Discord case. A reader can distinguish the published storage migration from a hypothetical PostgreSQL schema change and identify one fact the account leaves open.

## Phase 2 · Technology choices and infrastructure costs · Highest priority

### Design 04.19 · Choosing Technology a Team Can Operate

- [x] Start with [Zerodha's scaling account](https://zerodha.tech/blog/scaling-with-common-sense/) and [its discussion of technology choices](https://zerodha.tech/blog/being-future-ready-with-common-sense/). Extract one documented choice and its constraints. Link SQL 04.01 as a separate incident investigation.
- [x] Give a fictional two-operator team a growing order-history workload. Compare tuning PostgreSQL, adopting a managed search service and operating a search cluster. Hold query semantics, freshness, availability and recovery targets constant. Eliminate options that cannot meet them before pricing the survivors.
- [x] Show query evidence, monthly spend, upgrade work, on-call ownership, restore testing and exit cost. Include a build-versus-buy decision for one missing capability. Change the search requirement so the simpler option may lose.

**Exit check** · The reader can justify staying with the existing stack in one scenario and adding a component in another. Both answers identify the new operational obligation and the evidence that pays for it.

### Cloud 14.06 · When Does Owning Infrastructure Pay?

- [x] Compare the [37signals exit FAQ](https://world.hey.com/dhh/the-big-cloud-exit-faq-20274010) and [later savings estimate](https://world.hey.com/dhh/our-cloud-exit-savings-will-now-top-ten-million-over-five-years-c7d9b5bd). Separate actual bills, projected savings, retained cloud services and control over infrastructure. Preserve the source horizons.
- [x] Build a separate 36-month worksheet for cloud, owned hardware in colocation and a hybrid option. Use equal peak demand, redundancy, failover and recovery targets. Include hardware, replacements, rack space, power, transit, backups, support, migration overlap, staff and residual value. Track cash and engineering time separately. Avoid counting hardware purchases and depreciation twice.
- [x] Publish a simple calculation first, then the full monthly comparison. Link AWS-050 for the value of recovered staff time. Test lower utilization, a capacity step, a cloud discount and an additional operator. Include a case where ownership never pays back within the horizon.

**Arithmetic check using fictional cash costs** · At $12,000/month in cloud costs versus $120,000 upfront plus $7,000/month to own, break-even is month 24. At month 36 the totals are $432,000 and $372,000. With another $2,000/month of actual operating costs, ownership totals $444,000 and breaks even at month 40. Explain why a 36-month choice changes. Use cumulative monthly cash flow for uneven costs.

**Exit check** · A second calculation reproduces the totals. The reader can defend either choice, including one case where a cheaper option fails a recovery or staffing requirement.

## Phase 3 · Latency, growth and deliberate omissions · Highest priority

### Design 04.20 · Latency and Bottlenecks

- [x] Pair [Capacity Estimates](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.04 - Design Pattern and System Design - Capacity Estimates.md>) with Distributed Systems 03.04 and [The Tail at Scale](https://research.google/pubs/the-tail-at-scale/). Locate a dated original source before attributing a historical latency table to Jeff Dean.
- [x] Build a compact latency reference spanning CPU caches, memory, local storage, database calls and network trips. Label historical values, illustrative inputs and current measurements separately. Record hardware, operation size, locality, load and percentile where available.
- [x] Draw a request path with serial calls, parallel reads and queueing. Calculate one observed trace, then show why adding component p99s cannot establish end-to-end p99. Ask which measurement would confirm a bottleneck.

### Design 05.25–05.26 · Scaling Chat with a Small Team

- [x] Follow the [paired case format](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>). Put requirements and staged changes in 05.25. Put calculations, diagrams, alternatives and the historical comparison in 05.26. Use [Rick Reed's WhatsApp presentation](https://www.infoq.com/presentations/whatsapp-scalability/) for documented constraints. Label the design exercise as fictional.
- [x] Scale one workload through 100, 1,000, 10,000, 100,000 and 1,000,000 requests/s. Declare read/write mix, payload size, fan-out, skew, cache behavior, service limits and staffing. At each step show demand, available capacity, first failing target, smallest useful change and deferred work. Allow no change when the system has headroom.
- [x] At one stage hold traffic constant and introduce a hot channel. At another, remove a zone or cool the cache. Separate accepted sends, delivery attempts and history reads. Link SQL 12.13 and 12.18 for correctness and recovery rather than repeating the chat course.

**Arithmetic check using fictional traffic** · At 10,000 requests/s with 90% reads and a 95% read hit rate, the source sees 450 read misses/s and 1,000 writes/s before fan-out. A cold cache raises reads to 9,000/s. Ask why adding read replicas may leave the write limit unchanged.

**Exit check** · The reader can change an optimization at fixed traffic, explain one deliberate omission, and identify a new operational cost. No stage treats request rate alone as a prescription for sharding.

## Phase 4 · Connect published decisions to existing lessons

| Work item | Source and change | Exercise and acceptance check |
| --- | --- | --- |
| SQL 04.05 | Compare Figma's [database split](https://www.figma.com/blog/how-figma-scaled-to-multiple-databases/), [horizontal sharding](https://www.figma.com/blog/how-figmas-databases-team-lived-to-tell-the-scale/) and [caching account](https://www.figma.com/blog/figmas-next-generation-data-caching-platform/). Create a dated timeline. Link SQL 03.03, 03.04 and 08.04. | Give a read-heavy load, a saturated writer and a hot key. The reader selects among query repair, caching, replicas and sharding, names a failure each cannot solve and states a rollback condition. Keep hypothetical choices separate from the timeline. |
| SQL 04.04 | Add a short bridge from [Discord's migration](https://discord.com/blog/how-discord-stores-trillions-of-messages) to SQL 02.08 and 03.09. | Trace a live edit arriving during a backfill. Show how stale copying is detected, what permits cutover and which writes a reversal must preserve. |
| Microservices 01.01 | Compare Shopify's [modularization account](https://shopify.engineering/deconstructing-monolith-designing-software-maximizes-developer-productivity) and [boundary enforcement](https://shopify.engineering/enforcing-modularity-rails-apps-packwerk). Contrast code ownership with the data isolation in SQL 04.02. | Draw one forbidden dependency and replace it with an explicit interface. Give one reason to keep a shared deployment and one measurable reason to split. |
| Microservices 02.03 | Pair [Stripe's API versioning account](https://stripe.com/blog/api-versioning) with [its release process](https://stripe.com/blog/introducing-stripes-new-api-release-process). Link SQL 02.06 for idempotency and Design 04.03 for API semantics. | Trace two client versions, a retried request and a delayed webhook across an upgrade. Check version selection, duplicate effects, adoption evidence and safe retirement of the old contract. Verify version-specific behavior against the applicable documentation. |

**Exit check** · Each addition teaches a distinct decision. A reader can reach the prerequisite and return without reading the entire course.

## Phase 5 · Reliability and evidence after an incident

- [x] **Google SRE and Netflix** · Extend Cloud 12.03 with a single worksheet. Combine [service objectives](https://sre.google/sre-book/service-level-objectives/), [load balancing](https://sre.google/sre-book/load-balancing-datacenter/) and [Netflix ChAP](https://netflixtechblog.com/chap-chaos-automation-platform-53e6d528371f). Link DEVOPS-030, Microservices 07.03 and Distributed Systems 06.03. Use a paper simulation.
- [x] Define eligible operations, baseline, comparable control, one injected delay, maximum exposure, duration and immediate stop conditions. Calculate budget burn, compare remaining capacity before rerouting and verify recovery through queue age, latency and duplicate effects. Include a case where aggregate health hides harm to the experiment group.
- [x] **Cloudflare** · Extend Distributed Systems 00.05 with the [July 2019 incident](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/). Track one corrective action into a later dated source. Check whether it covers the same subsystem and failure mechanism. Use [Cloudflare's resilience plan](https://blog.cloudflare.com/fail-small-resilience-plan) as a comparison only where applicable.
- [x] Record the trigger, amplifier, mitigation, recovery signal, promised action, evidence of implementation and evidence of effectiveness. If follow-up is unavailable, mark the outcome unknown and propose a regression test. A different outage alone cannot prove recurrence.

**Exit check** · The learner can stop an unsafe experiment despite a healthy global dashboard and explain why service recovery, installing a control and proving its effectiveness are three separate claims.

## Phase 6 · Connect and verify the library

- [x] Build Interview Preparation 10.03 as a short route through all 11 topics. Give each row one cold question, a prerequisite, a worked destination and a changed constraint. Include the four-line review and reconsideration prompt once. Keep solutions behind the attempt or in the worked note.
- [x] Offer a short route through technology choice, cost and scaling, plus a full route through all 11. Add entry links from the Interview Preparation index and the affected subject indexes. Update module overviews, syllabi, file hierarchy, case counts and previous/next links wherever they enumerate the changed lessons.
- [x] Verify each quoted number against its source and date. Recalculate the 36-month model, cache misses, fan-out, budget burn, failover capacity and critical path independently. Check one counterexample per decision. Record corrections and remaining unknowns in maintenance.
- [x] Check local Markdown links, Obsidian targets, headings, duplicate identifiers and relative paths. Verify both SQL exercises from the generated site without access to the vault. Check the full chapters separately in the local library. Keep private planning material outside reader routes.
- [x] From the website directory run `npm test` and `npm run build` following the [site instructions](<../website/README.md>). Inspect the generated navigation, tables, diagrams and collapsed answers on narrow and wide screens. Record any existing failures separately. Check native Obsidian independently if available.
- [x] Rehearse three paths from the index without prior answers visible. Choose infrastructure under a budget, diagnose an unexpected bottleneck and assess whether an incident fix held. Each path must end in a defensible recommendation and a condition that would reverse it.

**Completion record** · For each of the 11 rows log the final note and heading, source status, exercise result, calculation check where applicable and unresolved limitations. Mark a gap closed only when the decision can be practiced and the evidence can be traced. The local site was built for verification. Publication remains separate.
