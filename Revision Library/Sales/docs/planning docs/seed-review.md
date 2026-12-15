# Sales Management | Syllabus seed review

13 December 2026 · [Outline](curriculum-outline.md) · [Curriculum](curriculum.json) · [Objectives](objectives.json) · [Assessment map](assessment-map.json)

**Initial audit verdict (superseded):** the issues below were fixed in the seed. The original cross-curriculum report (`seed-consistency-review.md`) is absent from this copy. The [Sales consistency review](./final-consistency-review.md) covers the 60 Sales modules. This file preserves the findings and recommended order for traceability.

**Resolution status:** 20 subjects, 60 modules, 122 topics and 131 module-topic selections remain; 122 required and 18 optional objectives are explicit; per-module order, criterion wording, goal routes, forecast data, capstone baseline, consent scope and assessor-only reveals are reconciled. The syllabus builder is decoupled from the prior topic-lesson index, so a Topic is not treated as one Lesson.

## Priority 1 — resolve conflicting instructions

| Finding | Evidence and recommended resolution |
|---|---|
| Topic order is ambiguous | M09, M41 and M54 each have positions 1, 2, 2 in curriculum.json. The [builder](scripts/build-curriculum-package.ps1) copies the topic’s original sequence. Assign position from the module selection array. M09 must teach permission before follow-up. M41 and M54 apply it third. Preserve one shared topic ID. |
| Scoring and completion disagree | Of 274 performance criteria, 256 have different observable and default achievement descriptions for the same ID. All required skill descriptions are affected. For example, M01 Trace responsibility has an owner and verification check in one field and a broader sequence instruction in the other. The [repair script](scripts/repair-objective-results.ps1) rewrites observable text without synchronising the rule. Review each criterion for specificity, reference one definition by ID and rebuild derived records. A wording difference need not change the standard, but two sources leave the writer guessing. |
| Goal links omit assessed work | In the [goal map](goal-development-map.md), Goal 2 assesses M15–18 and M26 and Goal 4 assesses M09 and M36 without those links in development. For each, add the relevant development link or classify the module as supplemental evidence. Distinguish required evidence in the nested rules from extra practice. |
| Forecast alternatives conflict | [Snapshot](case-materials/forecast-snapshot.csv) says OP-109 adds ₹50,000 to the ₹1,00,000 base yet prints ₹1,10,000. With OP-102 still weighted at ₹40,000, the result is ₹1,50,000. Recommend retaining ₹1,10,000 by explicitly delaying OP-102 first, leaving ₹60,000 + ₹50,000. Align [worked answers](case-materials/worked-answers.md) and represent each scenario with all included rows. Preserve the separate M33 actual of ₹60,000. |
| Integrated plan has incompatible inputs | [Manager exhibits](case-materials/manager-case-exhibits.md) use ₹4,00,000 monthly in M30. M33 uses ₹1,20,000 quarterly. M25 uses two people, while the pipeline has four owners. Define one capstone roster, quota split, capacity and period. Mark other scenarios as standalone. Use Q2 annual subscription value excluding setup for the forecast. Show setup in first-year economics only. |
| Outcome chronology can reverse a decision | Start M58–59 with OP-102 open. Reveal the unaccepted request in M60 before the final outcome. A sale requires the buyer to return to the original approved scope or explicitly accept newly authorised terms. A refusal ends outreach. Use OP-101 separately for handoff. Keep the [M33 delay](case-materials/manager-case-exhibits.md) and [M57 mandatory SSO variant](case-materials/simulation-transcripts.md) separate from the limited approved sale. Never apply the reveal retroactively to a signed order. |
| Permission and private facts | OP-102 in [pipeline data](case-materials/pipeline-data.csv) says Yes. [Source notes](case-materials/ai-error-trace.md) permit a reply only on request. Date the change and store channel, purpose and stop conditions. Separate the [assessor briefs](simulation-briefs.md) and [rubric answer](capstone-rubric.md) from learner inputs. The current M60 task previews the intended surprise. |

## Priority 2 — close exercise gaps and sharpen scope in order

| Subject and modules | Review and recommended change |
|---|---|
| 1 · M01–03 | Strong buyer versus seller distinction. Introduce revenue, variable cost and contribution with units before asking learners to compare outcomes. Define the four situations by buyer, route and advice needed. |
| 2 · M04–06 | Keep trigger, proof and authority separate. The required M06 role map leaves unsupported authority unknown and asks separate questions about choice, funding, purchase approval and data-use review. Keep conflicting roles as an optional extension; reserve competing interests and an approval sequence for M49. |
| 3 · M07–09 | Teach the minimum lead, account, contact, deal and task record before first use. Add an outreach sequence with a permitted channel, reply measure and stop rule. |
| 4 · M10–12 | Require discovery to quantify impact, cost of waiting, current alternative and decision process. Convert unknowns into qualification questions. |
| 5 · M13–15 | Add a buyer-side business case with implementation effort, an alternative and a break-even benefit. Vendor contribution cannot prove buyer value. |
| 6 · M16–18 | Preserve diagnosis, response and resolution as different decisions. Supply buyer turns that separate a question, a postponement and a hard refusal. |
| 7 · M19–21 | Distinguish the seller’s fallback, buyer alternative and authorised terms. Connect each concession to service cost, approval and written acceptance. |
| 8 · M22–24 | M23 asks for identical use against planned 15-user and failed 50-user deployments. Its linked [case](case-materials/asterline-field-services.md) gives six active users out of ten. Supply both rollout records, a missed commitment and review date. Give M24 a renewal price or explicit pricing assumption for quantity changes. |
| 9 · M25–27 | Identify whether the ₹30,000 acquisition initiative and ₹35,000 allocation choices overlap. Record a single spending ledger with owners and stop conditions. |
| 10 · M28–30 | Carry account commitments, available hours and revised ownership into quota feasibility. Establish which territory dataset belongs to the capstone. |
| 11 · M31–33 | Supply a duplicate with matching evidence, a retail traffic, conversion and basket dataset, and the AI forecast to audit. Explain why OP-102 qualifies despite uncertain timing while OP-107 is excluded. Preserve original and revised forecasts. |
| 12 · M34–36 | Distinguish hiring, onboarding and coaching. Add a manager review cadence and an observable readiness decision following the retry. |
| 13 · M37–39 | Compare like cohorts and payout costs. M38 already requires two designs below, at and above quota, duplicating the optional extension. Make the extension a genuinely new sensitivity analysis. |
| 14 · M40–42 | Keep process ownership, duplicate control and enablement separate. Reuse M09’s permission fields and require a human escalation when records conflict. |
| 15 · M43–45 | Preserve referral versus resale economics. Separate internal credit, contractual responsibility, distributor inventory and end-customer sales. |
| 16 · M46–48 | M46 already requires within-source and total conversion, also described as optional. Reserve optional depth for a fixed-mix comparison. Teach basic conversion before M32 and reserve source-mix diagnosis for M46. |
| 17 · M49–51 | Connect sponsor change, pilot results, procurement and capacity through a decision log. Include a competing offer or formal bid decision with a reason to decline. |
| 18 · M52–54 | M53 assesses individual visits but the [gym exhibit](case-materials/gym-service-case.md) prices only monthly and annual plans. Add a per-visit fee and terms. Add a consumer manager decision on staffing or service capacity alongside shopper advice. |
| 19 · M55–57 | M56 links only to an AI-error case. Reserve an unseen buyer brief with a discoverable constraint. M57 supplies paired transcripts but lacks the promised separate critique of those transcripts. Supply it after independent scoring. Define equivalent evidence if a human or written simulation replaces the AI role-player. |
| 20 · M58–60 | Supply a single baseline table with opportunity ID, period, scope, owner, budget, capacity and contribution. Require an update showing changed and unchanged values. Demonstrate both outcome paths against the same five goals. |

## Release check for a future session

Use the ordered subject and module references. Stable IDs can reflect earlier positions. Teach the two shared concepts first in M04 and M09 and specify the nine later applications separately. Read required status per objective, since required selections also include optional work. Keep the 116-hour estimate split into 4,550 minutes of concept study and 2,410 minutes of applications. Optional depth adds 450 minutes.

Before bulk generation, require unambiguous ordering, one standard per criterion ID, explicit goal links, fully specified case inputs and two consistent capstone timelines. Fix the source and its builder together. The previous [completion review](completion-review.md) checked file structure and sampled content. Those checks did not establish semantic agreement. This review covers the curriculum through topics and associated evidence. It excludes lesson prose, external-source refresh and learner testing.
