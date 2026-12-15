# Marketing — Note Generation Plan

For the teaching review, open the [[Marketing - Module Review Plan|module review plan and tracker]] and [[Marketing - Module Review Cards|26 module cards]]. Record findings separately from writing progress.

[[00.04 - Marketing - Syllabus|Review the syllabus]] · [[00.00 - Marketing - Reading Index|Reading Index]] · [[00.03 - Marketing - Overall Roadmap|Overall Roadmap]] · [[Marketing - Writing Queue|Ordered writing queue]]

**Status — course draft and desk audit complete (14 December 2026).** All 13 subjects, 26 modules, 53 topics and 54 objectives are covered in order. The audit result is recorded under Goal 5.

**Writing goal** — Turn the reviewed Marketing curriculum into a Revision Library course. A beginner should be able to learn a concept from one note, apply it to an unfamiliar decision, revise the essential points quickly and find the next useful note after a mistake.

## Goal 1 · Review the complete syllabus

Start with the [[00.04 - Marketing - Syllabus|full syllabus]]. Use the [[00.03 - Marketing - Overall Roadmap|roadmap]] to test whether one business decision can develop into a defensible strategy. Inspect the [[Marketing - Writing Queue|topic briefs]] when you want to see the exact evidence expected from a learner.

| Review question | Proposed decision |
|---|---|
| Which scope should carry forward? | Keep all 13 subjects, 26 modules, 53 topics and 54 required objectives. Build common foundations, then require both consumer and business applications. Challenge the strategy with AI before finalising it. |
| How much material belongs in one note? | Start with one main note per topic. Give the learner a compact revision section inside it. Split out a worked case or detailed calculation only when it has enough independent value to revisit. |
| What holds the course together? | Develop one strategy in stages, using Asian Paints in India by default. Use a separate fictional paint scenario for calculations and six cases for transfer. Keep the business replaceable. |
| What deserves the most practice? | Revisit opportunity sizing, evidence interpretation, target selection, pricing, route economics and budget allocation under changed assumptions. Introduce vocabulary and the marketing mix briefly, then use them again. |

The [reviewed curriculum](../planning%20docs/curriculum.json) controls the order and criteria. Follow each selected subject, its selected modules, the subject’s selected topics in each module and the module’s selected topic objectives. Use only `prerequisiteTopicIds` as essential dependencies. In particular, opportunity diagnosis comes fifth, both interview objectives belong in 02.03 and the final four topics are AI-assisted work, AI evaluation, market entry and the integrated plan.

The [discussion record](../discussion%20docs/curriculum-model-discussion.md) explains the hierarchy. The [teaching approach](../planning%20docs/approach.md), [review notes](../planning%20docs/seed-review.md) and [evidence guide](../planning%20docs/learning-objectives-and-assessment.md) provide context. Earlier lesson files and their numbering are examples to evaluate. Leave the source documents and provisional types intact. Check for changes to the reviewed curriculum if the plan is revised.

## Goal 2 · Prepare the course and the next subject

The course entry pages are ready: `00.01 - Marketing - Start Here.md` guides the learner through a first study session, and `00.02 - Marketing - Course Intent.md` sets out audience, goals and scope. The first subject overview is `01 Marketing Foundations/01.00 - Marketing - Foundations.md`. Keep author instructions under `docs/revision plan` and personal practice records outside the shared notes.

For each subject, prepare its numbered folder and **one overview** when work reaches it. The overview contains two named module sections. Each section states the module goal, prerequisites, ordered topics and one decision that connects them. This preserves **curriculum → subject → module → topic** with short paths. A topic may use several teaching steps or supporting examples.

~~~text
Marketing/
├── 00.00 - Marketing - Reading Index.md
├── 00.01 - Marketing - Start Here.md
├── 00.02 - Marketing - Course Intent.md
├── 00.03 - Marketing - Overall Roadmap.md
├── 00.04 - Marketing - Syllabus.md
├── 01 Marketing Foundations/
│   ├── 01.00 - Marketing - Foundations.md
│   ├── 01.01 - Marketing - Customer Value.md
│   ├── 01.02 - Marketing - The Marketing Mix.md
│   ├── 01.03 - Marketing - Business and Revenue Models.md
│   ├── 01.04 - Marketing - Industry and Competitor Analysis.md
│   └── 01.05 - Marketing - Market Opportunity Diagnosis.md
└── docs/
    ├── discussion docs/
    ├── planning docs/
    ├── types/
    └── revision plan/
~~~

The tree illustrates the proposed first subject. Use `SS.00 - Marketing - <short subject name>.md` for each overview and `SS.TT - Marketing - <short topic name>.md` for each main note. Shorten repeated words in filenames and keep full syllabus titles in headings. Keep topic numbers continuous within the subject. The M numbers identify module sections. Link a page only once it exists. Until then use the corresponding syllabus section or plain text.

### Order of work

Each folder name below links to the topic briefs. Finish one topic and its checks before starting the next. Close the first module before entering the second, then check the subject’s project output.

| Proposed subject folder | Modules and note order | What must connect by the end |
|---|---|---|
| [[Marketing - Writing Queue#01 · Marketing Management and Business Strategy\|01 Marketing Foundations]] | M01 · 01.01–01.02 → M02 · 01.03–01.05 | Opportunity brief and the research question that could change it |
| [[Marketing - Writing Queue#02 · Marketing Research and Intelligence\|02 Marketing Research]] | M03 · 02.01–02.02 → M04 · 02.03–02.04 | Research brief, both interview checks and a revised estimate |
| [[Marketing - Writing Queue#03 · Customer and Organisational Buying Behaviour\|03 Buying Behaviour]] | M05 · 03.01–03.02 → M06 · 03.03–03.04 | Two purchase maps and a response to each barrier |
| [[Marketing - Writing Queue#04 · Segmentation, Targeting and Positioning\|04 Segmentation Targeting and Positioning]] | M07 · 04.01–04.02 → M08 · 04.03–04.04 | Segment ranking, rejected option and customer promise |
| [[Marketing - Writing Queue#05 · Product and Service Strategy\|05 Product and Service Strategy]] | M09 · 05.01–05.02 → M10 · 05.03–05.04 | Offer, adoption test, capacity limit and portfolio effect |
| [[Marketing - Writing Queue#06 · Brand Management and Marketing Communications\|06 Brand and Communications]] | M11 · 06.01–06.02 → M12 · 06.03–06.04 | Evidence for the message and a media budget with overlap removed |
| [[Marketing - Writing Queue#07 · Pricing and Revenue Models\|07 Pricing and Revenue]] | M13 · 07.01–07.02 → M14 · 07.03–07.04 | Retained revenue, price alternatives and discount hurdle |
| [[Marketing - Writing Queue#08 · Distribution, Channels and Retail\|08 Distribution and Retail]] | M15 · 08.01–08.02 → M16 · 08.03–08.04 | Partner economics and a second look at targeting and price |
| [[Marketing - Writing Queue#09 · Digital Marketing, Growth and Customer Retention\|09 Digital Growth and Retention]] | M17 · 09.01–09.02 → M18 · 09.03–09.04 | Journey, funnel, retention window and experiment design |
| [[Marketing - Writing Queue#10 · Marketing Analytics and Customer Economics\|10 Analytics and Customer Economics]] | M19 · 10.01–10.02 → M20 · 10.03–10.04 | Incremental impact, payback and a budget decision under uncertainty |
| [[Marketing - Writing Queue#11 · Consumer Marketing — B2C Applications\|11 Consumer Marketing]] | M21 · 11.01–11.02 → M22 · 11.03–11.04 | Retail economics, trial, successful use and repeat purchase |
| [[Marketing - Writing Queue#12 · Business Marketing — B2B Applications\|12 Business Marketing]] | M23 · 12.01–12.02 → M24 · 12.03–12.04 | Account readiness, accepted and returned handoffs, adoption and comparison |
| [[Marketing - Writing Queue#13 · Go-to-Market Strategy and Marketing in the AI Era\|13 AI and Go-to-Market]] | M25 · 13.01–13.02 → M26 · 13.03–13.04 | AI challenge and source audit, then entry decision and integrated plan |

## Goal 3 · Write and verify one topic

Open the first unchecked row in the [[Marketing - Writing Queue|writing queue]]. Read its module goal, the syllabus row, every linked objective and the practice exhibits. Decide which example teaches the idea and which different example tests it. Use the exact topic title as the note heading.

### What to keep from the library

| Library example | How to use the pattern in Marketing |
|---|---|
| [DSA study routes](../../../Data%20Structures%20and%20Algorithm/How%20to%20Use%20This%20Library.md) | Give the beginner a route through concepts and examples. Give the returning reader a route from a mistake to a targeted retry. Keep personal attempts separate. |
| [Core Java roadmap](../../../Core%20Java%20-%20Syntax%20and%20Basic%20Coding/00.03%20-%20Core%20Java%20-%20Overall%20Roadmap.md) | Ask for a prediction before the trace. Give extra space to decisions that require repeated practice. Show when a rule stops working. |
| [Graph Theory overview](../../../Graph%20Theory/01%20Basics/01.00%20-%20Graph%20Theory%20-%20Basics.md) | State assumptions, mark study depth and connect the lesson to a transfer question. A dealer ordering stock and a household choosing paint need different models. |
| [Design pattern example](../../../Design%20Pattern%20and%20System%20Design/02%20Design%20Patterns/02.20%20-%20Design%20Pattern%20and%20System%20Design%20-%20State.md) and [case index](../../../Design%20Pattern%20and%20System%20Design/05%20Case%20Studies/05.00%20-%20Design%20Pattern%20and%20System%20Design%20-%20Case%20Study%20Index.md) | Compare close alternatives, show the trade-off and keep the independent prompt ahead of the worked response. |
| [Matrix worked example](../../../Matrix%20and%20Determinants/01.07%20-%20Inverse%20Matrices%20and%20Singularity.md) and [mixed revision](../../../Matrix%20and%20Determinants/02.00%20-%20Matrix%20and%20Determinants%20-%20Cross-Topic%20Revision.md) | Show the calculation and its assumptions, isolate common errors and fold answer reasoning. Later mix questions without announcing the method. |

### Shape of a finished note

Adapt the length to the decision. Make **Short revision** and **Do not miss** easy to reach from the top of a long note. A learner should be able to use both without rereading the example.

1. **Find your place.** Give a reading index link, the subject and module, a previous note when available and the next useful destination. Distinguish a prerequisite from a related idea. Label the reason to follow a link.
2. **The decision and the idea.** Begin with a concrete choice and a one-sentence core idea. Explain unfamiliar terms in plain language. Show what the idea helps someone decide and what assumptions it needs.
3. **Work through one example.** Ask the reader to predict a result. Then show the reasoning, strongest alternative and trade-off. For calculations show the unit, period, denominator, formula, substitution and interpretation. Use a labelled diagram or table where it clarifies a flow, comparison or change.
4. **Change one condition.** Test a failure, an exception or a contrasting market. Name the evidence that would reverse the decision. Use the other buying context when it changes the reasoning.
5. **Try it independently.** Give a fresh, self-contained prompt with enough information to attempt it. Ask for a choice and justification. Put feedback in an Obsidian `> [!success]- Check your reasoning` fold after the prompt. Explain a plausible wrong turn and when another answer is defensible. Cover every required criterion.
6. **Short revision.** In three to five short lines, capture the decision rule, when to apply it and the comparison or calculation to remember. Under **Do not miss**, name the specific mistake most likely to change the answer. For example, a percentage without its eligible denominator is hard to interpret. Include the check that catches the mistake.
7. **Recall and transfer.** Ask a concept question, a near-miss comparison and a changed-situation question. Fold the answers separately. Direct a missed answer to the relevant section, prerequisite or retry.
8. **Project and reading.** Ask for one decision-record update. Give a reading question and a checked, accessible source with its scope. Use an introductory reading for the first explanation and a deeper case or lecture for decisions that warrant it. Distinguish company claims, constructed exhibits, observations, assumptions and AI output.

**First subject complete** — [[../../01 Marketing Foundations/01.01 - Marketing - Customer Value|01.01 · Marketing and Customer Value]] identifies a purchase's participants and weighs one participant's benefit against a sacrifice. [[../../01 Marketing Foundations/01.02 - Marketing - The Marketing Mix|01.02 · The Marketing Mix]] checks whether the four marketing choices support one promise. [[../../01 Marketing Foundations/01.03 - Marketing - Business and Revenue Models|01.03 · Business and Revenue Models]] traces payments through a paint route, calculates contribution and leaves missing costs open. [[../../01 Marketing Foundations/01.04 - Marketing - Industry and Competitor Analysis|01.04 · Industry and Competitor Analysis]] compares a direct rival, a substitute and waiting, then revises the recommendation when a finish date is withdrawn. [[../../01 Marketing Foundations/01.05 - Marketing - Market Opportunity Diagnosis|01.05 · Market Opportunity Diagnosis]] defines and estimates eligible and reachable households, tests the input that changes the ranking, and passes the key research question forward. The Foundations overview closes both modules with mixed decisions and records where to revise before starting the next subject.

### Before ticking one row

- Can a novice explain the decision without opening the source draft? Can a returning reader recover the rule, exception and next action from the short section?
- Can the learner answer without seeing the solution? Change a number, role or constraint and solve the fresh prompt independently. Compare the feedback with each criterion and make the consequence of a wrong assumption explicit.
- Recompute any arithmetic and reconcile the unit, period and included costs. Check external links and claims at writing time. Use the [reading guide](../planning%20docs/reading-and-case-guide.md) as a starting list. Label restricted material and keep the required route accessible.
- Add the note to its subject overview and relevant index or revision route. Connect previous and next notes in both directions where available. Check headings, links, folded answers and any diagram in reading view.
- Tick only that topic in the queue after it passes. Make its title a link to the finished file. If interrupted, leave the item open with a short line describing what remains. Resume at the first open item, using existing work.

## Goal 4 · Close each module and subject

**After a module**, add one short mixed decision to its overview that forces a choice between the concepts, without naming the method in the prompt. Provide folded reasoning and a link back for each likely mistake. Check the two interview objectives separately even though they share a note.

**After a subject**, add a compact question → essential distinction → review link table in the overview. Use the subject’s [[00.04 - Marketing - Syllabus|project checkpoint]] and the [[00.03 - Marketing - Overall Roadmap#Six case decisions|six case decisions]] to check transfer. Keep the prompt separate from the worked case. Save the cross-subject connection in the reading index, then open the next subject.

**At a revision point**, revisit earlier choices explicitly. In 08.02 recalculate 04.02 and 07.03 using the revised route costs. In 10.02 compare credited purchases with the change against a comparison group. In 13.01–13.02 challenge the provisional strategy, then use 13.03–13.04 for the entry choice and final plan.

## Goal 5 · Verify the complete course

1. Check the ordered selections against all 13 overviews, 26 module sections, 53 main notes and 54 objective criteria. Check every prerequisite, case route and subject handoff. Keep extra examples subordinate to their topic.
2. Walk the first-time route from 01.01 to 13.04, the mistake-led revision routes and an independent case attempt with answers closed. Fix dangling links, exposed solutions and examples that merely repeat the prompt.
3. Trace one strategy from an opportunity range through the budget. Apply the [[00.03 - Marketing - Overall Roadmap#How to assess the final strategy|four rubric dimensions and deliverable checks]]. Confirm that both market applications, the AI evidence log, the decision after the challenge and financial reconciliation are present.
4. Remove review-stage wording when appropriate. Keep generated-note status and learner achievement separate. The 120 hours remain an estimate. This plan covers the local library only.

**Audit result — 14 December 2026.** The syllabus and queue match across all 53 topics; all 53 queue rows are checked. The 54 objective paragraphs are present, including both Customer Interviews objectives. Each of the 26 modules has a mixed check and each subject overview has a review section. All 53 topic notes contain the required learning, independent practice, folded feedback, revision, do-not-miss, recall, project handoff and reading sections. A scan of 150 Markdown files found no unresolved local links or heading anchors. Key B2C, B2B, AI and capstone calculations were reconciled against the local briefs and workbook. This desk audit does not establish learner mastery or actual study time.

## Goal prompt for the writing phase

> Follow the reviewed Marketing syllabus and this note generation plan. Prepare the course entry pages and the next subject overview as needed. Work through the Marketing writing queue in order, one topic at a time. For each topic, write the learning explanation, decision example, independent exercise, folded feedback, short revision, do-not-miss points, recall prompts, project handoff and verified references. Check the note and its navigation, update that queue item, then advance. Close each module and subject with the prescribed revision and project checks. Finish with the complete course review. Preserve the original discussion and planning material.
