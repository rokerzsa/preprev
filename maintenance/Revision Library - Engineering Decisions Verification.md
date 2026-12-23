# Engineering decisions · Implementation and verification

[Six-phase plan](<Revision Library - Engineering Decisions Gap Plan.md>) · [Six-phase review and original findings](<Revision Library - Engineering Decisions Six Phase Review.md>) · [Follow-up checks](#review-corrections) · [Final review](<Revision Library - Engineering Decisions Final Review.md>) · [Final corrections](#final-corrections)

## Dependency order

1. **Phase 1** establishes what a source supports, the answer format and the public route for local SQL material. Use the Discord edit below as the first check.
2. **Phases 2, 3, 4 and 5 can proceed together.** They own different lessons. Within Phase 2 hold the service promise constant before costing options. Within Phase 3 settle the workload once, write the attempt and then solve it. Phase 4 separates database and application decisions. Phase 5 shares one worksheet between SRE and fault testing. A follow-up source must establish the same failure mechanism before judging an incident fix.
3. **Phase 6** collects the finished headings and exercises. Integrate shared indexes once. Test the assembled routes, including the two SQL alternatives, after the content and navigation edits.

## Source record

Dates refer to publication unless noted. Quantities belong to the named account, not to the fictional worksheets. A dash means the lesson takes no numerical benchmark from that source.

| Case and period | Author and source | Evidence used | Limit or open question |
| --- | --- | --- | --- |
| Netflix · 2017 | Netflix Technology Blog, [26 Jul 2017](https://netflixtechblog.com/chap-chaos-automation-platform-53e6d528371f) | Small paired populations and automatic experiment termination · — | No production threshold transfers to the exercise |
| Google SRE · book chapters | Jones, Wilkes, Murphy with Smith, [objectives](https://sre.google/sre-book/service-level-objectives/) and Forero Cuervo, [balancing](https://sre.google/sre-book/load-balancing-datacenter/), 2016 book | User-facing indicators and uneven backend load · — | Actual safe capacity requires a test |
| Stripe · 2017–24 and living docs | Brandur Leach, [5 Aug 2017](https://stripe.com/blog/api-versioning), Glukhovsky and Abirached, [1 Oct 2024](https://stripe.com/blog/introducing-stripes-new-api-release-process), Stripe [version](https://docs.stripe.com/api/versioning), [retry](https://docs.stripe.com/api/idempotent_requests) and [event](https://docs.stripe.com/webhooks) references | Compatibility strategy, release families and separately selected snapshot format. API v1 key retention has a 24-hour minimum | Verify SDK and endpoint settings for a real integration |
| Cloudflare · July 2019 incident | John Graham-Cumming, [12 Jul 2019](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/), Miguel de Moura, [1 Jul 2020](https://blog.cloudflare.com/making-the-waf-40-faster/), Dane Knecht, [19 Dec 2025](https://blog.cloudflare.com/fail-small-resilience-plan/) | WAF engine change confirmed, shorter p95 and p99 outliers reported. Later plan concerns broader rollout safety | No controlled estimate of avoided outages |
| Discord · 2022 migration | Bo Ingram, [6 Mar 2023](https://discord.com/blog/how-discord-stores-trillions-of-messages) | Dual writes, checkpointed copy and sampled reads. Nine days was an estimate | The fictional revision comparison is our design |
| Figma · 2020–25 | Tim Liang, [4 Apr 2023](https://www.figma.com/blog/how-figma-scaled-to-multiple-databases/), Sammy Steele, [14 Mar 2024](https://www.figma.com/blog/how-figmas-databases-team-lived-to-tell-the-scale/), Kevin Lin, [25 Mar 2026](https://www.figma.com/blog/figmas-next-generation-data-caching-platform/) | A dozen vertically split databases by end 2022, later row distribution and distinct Redis work | No universal threshold for a split |
| Shopify · 2017–20 | Kirsten Westeinde, [21 Feb 2019](https://shopify.engineering/deconstructing-monolith-designing-software-maximizes-developer-productivity), Maple Ong, [23 Sep 2020](https://shopify.engineering/enforcing-modularity-rails-apps-packwerk) | Component boundaries and static dependency checks · — | No claim about current topology |
| WhatsApp · 2014 | Rick Reed, [7 Mar 2014 slide deck](https://www.erlang-factory.com/static/upload/media/1394350183453526efsf2014whatsappscaling.pdf), pages 2 and 28–30, [InfoQ presentation](https://www.infoq.com/presentations/whatsapp-scalability/) | Roughly ten on the Erlang team covering development and operations. Connected groups limited individual cluster size | The two operators and deferred features in the drill are fictional |
| Zerodha · 2015–21 | Kailash Nadh, [14 Jun 2020](https://zerodha.tech/blog/scaling-with-common-sense/) and [28 Jul 2021](https://zerodha.tech/blog/being-future-ready-with-common-sense/) | Familiar tools and the Kite backend rewrite · — | No order-search prices or benchmarks inferred |
| 37signals · 2022–24 | David Heinemeier Hansson, [19 Dec 2023](https://world.hey.com/dhh/the-big-cloud-exit-faq-20274010) and [17 Oct 2024](https://world.hey.com/dhh/our-cloud-exit-savings-will-now-top-ten-million-over-five-years-c7d9b5bd) | USD 3.2m to 1.3m annual cloud spend reported, five-year estimates separated | Net five-year realized savings unknown here |
| Latency · 2009 and 2013 | Jeff Dean, [LADIS 2009, slide 24](https://research.cs.cornell.edu/ladis2009/talks/dean-keynote-ladis2009.pdf), Dean and Barroso, [2013](https://research.google/pubs/the-tail-at-scale/) | 100 ns memory and 0.5 ms datacenter trip were historical examples. Tail delays matter under fan-out | No contemporary hardware benchmark implied |

**Pilot** · Discord reports a storage move while messages were arriving. Concurrent writes kept service available at the cost of reconciling two representations. For a small store an agreed pause could be easier to verify. A zero-pause requirement rules it out. The source does not establish how the fictional version fence below would be implemented.

## Completion record

All six phases were executed locally. The applied companions use 04.19–04.20 and the new chat pair uses 05.25–05.26. The earlier proposal overlapped with API, identity and product design notes already present during integration. The original Chat and Messaging exercise retains its focus on durable sends and device recovery.

| Topic | Final destination and section | Counterexample or decision check |
| --- | --- | --- |
| 1 · Netflix | [Cloud 12.03](<../Revision Library/Cloud Infrastructure and Platform Engineering/12 Production Reliability/12.03 - Cloud Infrastructure and Platform Engineering - Alerting and Incident Reconstruction.md>) · A controlled delay | Stop at the first matched check. A green fleet hides 30× burn in the exposed group. |
| 2 · Google | [Cloud 12.03](<../Revision Library/Cloud Infrastructure and Platform Engineering/12 Production Reliability/12.03 - Cloud Infrastructure and Platform Engineering - Alerting and Incident Reconstruction.md>) · Can the survivors absorb the traffic? | An even split overloads Y by 60 attempts/s. Even a perfect distribution is short by 30. |
| 3 · Stripe | [Microservices 02.03](<../Revision Library/Microservices Architecture/02 Contracts That Survive a Release/02.03 - Microservices Architecture - Compatible Contract Changes.md>) · Can one client upgrade alone? | Stop new Old snapshots at every destination before draining old deliveries and testing replay. Repeated delivery cannot duplicate a ledger entry. |
| 4 · Cloudflare | [Distributed Systems 00.05](<../Revision Library/Distributed Systems/00.05 - Distributed Systems - Incident Review.md>) · Did the repair hold? | The later WAF report supports the engine change. A broader resilience plan leaves other controls unproven. |
| 5 · Discord | [SQL 04.04](<../Revision Library/SQL and PostgreSQL Engineering/04 Company Case Studies/04.04 - SQL and PostgreSQL Engineering - Discord Message Storage.md>) · Can a late copy undo a live edit? | Matching row counts miss a stale revision. A new-only delete changes reversal safety. Public check in Live copy. |
| 6 · Figma | [SQL 04.05](<../Revision Library/SQL and PostgreSQL Engineering/04 Company Case Studies/04.05 - SQL and PostgreSQL Engineering - Scaling PostgreSQL at Figma.md>) · What ran out first? | At 75% concentration, one merchant exceeds a writer's limit by 400 writes/s. Public check in One hot owner. |
| 7 · Shopify | [Microservices 01.01](<../Revision Library/Microservices Architecture/01 Service Boundaries and Ownership/01.01 - Microservices Architecture - Reasons to Split.md>) · Who may depend on what? | Restrict an internal reference before adding a deployment. A repair deadline tests that choice. |
| 8 · WhatsApp | [Design 05.25](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.25 - Design Pattern and System Design - Scaling Chat with a Small Team.md>) and [05.26](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.26 - Design Pattern and System Design - Scaling Chat with a Small Team Worked Design.md>) · Interrupt the fourth stage | Hot-channel demand adds 600,000 queued sends in ten minutes. A balanced final stage still exceeds staffing by two hours/month. |
| 9 · Zerodha | [Design 04.19](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.19 - Design Pattern and System Design - Choosing Technology a Team Can Operate.md>) · Change one requirement | Exact history fits. A 72-of-100 relevance result fails the new target and an in-house build exceeds available hours. |
| 10 · 37signals | [Cloud 14.06](<../Revision Library/Cloud Infrastructure and Platform Engineering/14 Worked Designs/14.06 - Cloud Infrastructure and Platform Engineering - When Does Owning Infrastructure Pay.md>) · Second pass | Both alternatives first save cash at month 27. Restore time removes the lowest-cost choice. |
| 11 · Jeff Dean | [Design 04.20](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.20 - Design Pattern and System Design - Latency and Bottlenecks.md>) · Trace one request | Halving parallel profile time saves nothing. Independent p99 examples yield 2 and 102 ms despite identical component tails. |

## Reader walkthroughs

Start at the [interview hub](<../Revision Library/Interview Preparation/00.00 - Interview Preparation Index.md>) and open [Engineering Decision Practice](<../Revision Library/Interview Preparation/10.03 - Engineering Decision Practice.md>). The question column precedes the checks. Open only the matching second attempt after defending the first decision.

- **Infrastructure** · From row 10 compare recovery, cash and hours. Open the monthly worksheet answer after choosing. Hybrid qualifies at 408 thousand USD. A 10% cloud discount drops cloud to 388.8 thousand and reverses the recommendation.
- **Bottleneck** · From row 8 open the prompt before the worked design. With every page eligible, a 95% warm hit rate permits the 10,000 requests/s peak on the original database. Losing it adds 8,550 source reads/s. With only 80% eligible, demand reaches 2,160 source reads/s, exceeding the original limit by 160. The hot channel at the next stage instead overloads an ordered writer.
- **Incident action** · From row 4 reconstruct the immediate mitigation before opening the second question. Match the 2019 commitment to the 2020 account. A later outage in another mechanism is insufficient evidence against that repair.

## Original verification

- Run `node maintenance/check-engineering-decisions.cjs` from the repository root. The [check](check-engineering-decisions.cjs) covers 12 lesson files, 94 local references, both inline cases, unique chapter numbers in their folders and the independent numerical checks.
- In website, `npm test` passed 66 of 66 tests. `npm run build` succeeded with strict link and anchor checks and generated 282 interview pages. Five pre-existing DSA warnings concern absent Audit Index, Audit Summary and Repair Plan, and 07 Broader DSA Coverage references. The site renders those references as text.
- After building, run `node maintenance/check-engineering-decisions.cjs --site` from the root. All ten public lesson destinations passed, including return links to the guide and access from the hub. Both inline SQL exercises appeared without requiring the private SQL course.
- Headless Chrome loaded the hub and ten public lessons at 390 and 1,366 px widths. No page-level horizontal overflow before or after opening answers. All 20 initially collapsed panels per width opened with visible content. Tables and code diagrams remained within the page layout.
- Local Markdown references were checked for both SQL lessons. Native Obsidian interaction, real workload measurements and human recall were not tested. The historical sources support only the claims described above. No deployment, course registration change or live experiment was performed.

## Review corrections

The [six-phase review](<Revision Library - Engineering Decisions Six Phase Review.md>) records the original failure cases. The following checks refer to the corrected exercises.

| Findings | What now changes the decision | Verification |
| --- | --- | --- |
| F1, F5, F6 · Chat | The 95% conditional hit rate applies to eligible pages. At 80% eligibility, every warm-stage deployment fails its read budget. The four 1 KiB deliveries are hints. Their fetches already count toward history traffic. | Recalculate all five peaks, the three bypass rows and one lost group. A 20-second drain target with 2,000 retries/s leaves 34,000 new attempts/s. Compare 2- and 29-second-old work before promising a 30-second deadline. |
| F2 · Arithmetic | Checks compare selected lesson inputs and worked results. The first set of tests covered cash, cache, burn, latency and traffic examples. | The final review identified additional constraints that could change without triggering a failure. See R1 below. |
| F3 · Navigation | Eleven exact ID and topic pairs, their individual destinations, real heading IDs, hidden panels, return links and page freshness are checked. | Exercise duplicates, invalid source and rendered routes, missing HTML anchors, open answers and stale output. |
| F4 · Search | Both paths together require USD 1,300 and 12 hours per month. A replay month needs two more hours. Serial restore takes 40 minutes against a 30-minute limit. | Recompute the combined cost, hours and restore time from both rows. Hold launch until the additional constraints are covered. |
| F7 · Historical evidence | The 2014 WhatsApp presentation documents an Erlang team and a cluster-size decision. The omitted features belong to the exercise. | Compare the source record with Design 05.26. |
| F8, F9 · Independent attempts | Each follow-up starts closed. The delay and the routing question have separate checks. Observe the original groups without a fault before testing the fix separately. | One miss in 500 fails at 99.8%. Zero misses in 499 gives too little evidence. Require two consecutive healthy windows per group. |
| F10 · Version retirement | An empty queue can receive a fresh Old event while a destination still produces Old. | Verify every effective destination version, then check new events, retained payloads, replay and rollback. |
| F11 · Operational control | A 15-minute promotion gate can make hybrid worth a USD 19,200 premium. | Recheck at a USD 15,000 ceiling or with an independent 12-minute cloud promotion. |
| F12 · Critical path | The profile finishes at 24 ms and waits ten milliseconds for history. | Compare the diagram with the 38 ms request and recompute each intervention. |

**Reproduce** · From the root run `node maintenance/check-engineering-decisions.cjs`. Run `npm test` and `npm run build` in website, then `node maintenance/check-engineering-decisions.cjs --site` from the root. The site checks use the website's installed dependencies and compare source and HTML modification times. Rebuild after a checkout or any lesson change.

**Follow-up results · 23 December 2026** · All 12 findings addressed locally. The website suite passed 71 of 71 and the production build generated 282 interview pages. The five existing DSA warnings listed above remained. The updated verifier checked 12 lessons, 94 references, 11 practice routes and 11 generated articles including the hub. All 13 in-memory negative tests rejected their incorrect inputs. An independent repeat of the eight original review variations caught all eight.

After a concurrent build regenerated the shared output, the full site check passed again. A headless Chrome test opened all 33 initially closed panels at each of 390 and 1,366 pixels. No page-level horizontal overflow was measured before or after opening. Neither native Obsidian nor live services were exercised. No publication was performed.

## Final corrections

The [final review](<Revision Library - Engineering Decisions Final Review.md>) preserves the pre-correction examples. Use the reproduction commands above with the current [verifier](check-engineering-decisions.cjs). Run the site checks after a fresh build.

| Finding | Change and acceptance check |
| --- | --- |
| R1 · Decision constraints | Recompute restore, staffing and promotion eligibility, worker capacity and the recovery threshold. Compare hot-merchant demand with the writer limit in both SQL and the public exercise. The seven input changes in R1 must fail. Five groups handling 40,000 attempts/s have zero spare capacity. |
| R2 · Fallback evidence | Cloud 12.03 caps original lookups, preserves group labels and compares two healthy samples. Zero fallback attempts leave the mechanism untested. The second trial records 120 correct, timely fallback responses. Missing telemetry and safety violations still stop the test. |
| R3 · Starting assumptions | The Stripe replay has two clients and one live snapshot destination. The infrastructure question starts from the undiscounted second pass. Check a tie at month 24, a saving at 25 and a USD 9,000 advantage after month 30 replacement. |
| R4 · Rendered content | Compare the 11 question bodies and 11 scoring bodies with source by position and label. Check selected paragraphs within the cloud, reliability and chat sections. Remove the group-count question, change the premium or alter a score in memory and require a failure. |
| R5 · Cache stress | Design 05.25 and 05.26 ask what happens if each new revision needs a source fetch. Check the 88.9% ceiling and 2,000 reads/s shortfall separately from the original 95% warm trial. |
| R6 · Self-assessment | Interview Preparation 10.03 separates the scenario, first answer, second attempt and scoring check. Recalculate the routing, fan-out, search, cash and serial latency checks from lesson inputs. Each score starts closed. |

The verifier checks specific assumptions, examples and rendered sections. It does not grade every sentence, measure real traffic or assess human recall. Review any intentional change to a scenario and its arithmetic together.

**Verification · 23 December 2026** · The source check passed 12 lessons, 94 references, 11 routes and 22 negative tests. The site check covered 11 generated articles and raised the negative-test total to 29. Two independent reruns caught all eight original changes and all 12 final-review changes, including the nine that previously escaped detection. These sets overlap.

The first build carried an older version of question 10. Its rendered body differed from the corrected Markdown and the new check rejected it. A clean production rebuild generated 282 interview pages with the same five DSA warnings listed above. The rebuilt questions and scoring answers matched the source. Headless Chrome exercised the hub and ten public lessons at 390 and 1,366 px. All 45 initially closed panels opened at each width without page-level horizontal overflow. The SQL cases remain available inline. Native Obsidian and live services were outside this run.

**Earlier website run** · The suite passed 81/81 before a new course registration changed during the build. The next run passed 82/83 because the registered reading index was missing. The follow-up below supersedes that result and the five DSA warnings.

## Sidebar and DSA follow-up · 23 December 2026

- The [Perceptrons to LLMs reading index](<../Revision Library/Perceptrons to LLMs/00.00 - Perceptrons to LLMs - Reading Index.md>) and implementation roadmap were present on reinspection. The [sidebar test](<../website/tests/course-discovery.test.js>) now verifies that each category opens the document specified in the course registry. The generated index reached all ten modules and the roadmap. Each linked back to the index.
- The [overall roadmap](<../Revision Library/Data Structures and Algorithm/Overall Roadmap.md>), [topic inventory](<../Revision Library/Data Structures and Algorithm/Topic Coverage and Outcomes.md>) and [practice map](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/00.01 - Topic Practice Map.md>) now direct readers to current material. The [Markdown renderer](<../website/src/remark/obsidian-compatibility.js>) no longer makes exceptions for removed audit documents. Reintroducing the five previously exempt source and target pairs in memory produced five missing-note errors.
- **Build and suite** · All 88 website tests passed. After a concurrent build cleared the shared server bundle, a separate Docusaurus production build and interview page generation completed with zero warnings and 282 interview pages. The 15 course and DSA articles matched the shared site in text. Their 690 local links and fragments resolved in both builds.
- **Regression and browser checks** · All 29 built-in checks for deliberately incorrect examples passed. The two independent replays rejected 8/8 and 12/12 changes. Chrome checked 16 pages at 390 and 1,366 px with no page-level horizontal overflow. All 45 initially closed panels opened at both widths.
