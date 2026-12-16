# Review 11 · Sales Pipeline and Forecasting

[[Sales - Module Review Plan|Review plan and common checks]] · [[11.00 - Sales - Sales Pipeline and Forecasting|Subject overview]] · [[Sales - Writing Queue#11 · Sales Pipeline and Forecasting|Writing queue for this subject]]

Review each topic using the common checks. In its evidence cell, record the teaching location and the independent prompt or answer that demonstrates the skill. Use the module checks below to judge whether the explanation works for this particular sales decision.

| Module | Review status | Evidence for closure or open finding |
|---|---|---|
| [[#M31 · Building and Maintaining a Sales Pipeline\|M31]] | Ready | Dated register schema, buyer-evidence stage entry, snapshot-age card, duplicate/delay versions and M32 reveal boundary rechecked 2026-12-16. |
| [[#M32 · Forecasting Sales\|M32]] | Ready | Required small-cohort check, value/count units and saved forecast versions rechecked 2026-12-16. |
| [[#M33 · Reviewing Pipeline Health and Forecast Accuracy\|M33]] | Ready | Signed errors, CAL-20 composite and one-field subgroups, small-cell limits and CAL-HO20 holdout rechecked 2026-12-16. |

## M31 · Building and Maintaining a Sales Pipeline

[[11.00 - Sales - Sales Pipeline and Forecasting#M31 · Building and Maintaining a Sales Pipeline|Learner overview]] · [[00.04 - Sales - Syllabus#M31 · Building and Maintaining a Sales Pipeline|Syllabus]] · Exercise specification

This module develops G3 and G4. Its task supplies course evidence for G3.

| Topic in teaching order | What the learner should be able to do here | Teaching and practice evidence |
|---|---|---|
| [[11.01 - Sales - Pipeline records and stages\|11.01 · Pipeline records and stages]] | Record each opportunity once with traceable seller, segment, amount basis, stage-entry evidence, period and snapshot fields.<br>*Skill checks* · Create records · Use stage criteria | **Meets** — The source view preserves unknown values; a separate LAB card supplies controlled dates for stage-age practice without changing the case. |
| [[11.02 - Sales - Timing, duplicates and delays\|11.02 · Timing, duplicates and delays]] | Separate opportunity status from expected decision period, calculate age at a frozen snapshot and remove duplicate value.<br>*Skill checks* · Detect duplicates · Represent delay · Date records | **Meets** — The task keeps OP-102 frozen for M32, tests a distinct LAB-01 delay and verifies contact records remain under human review. |
| [[02.03 - Sales - Facts, evidence and assumptions\|02.03 · Facts, evidence and assumptions]] | *Revisit.* Distinguish a customer-confirmed date from a seller estimate when cleaning the pipeline. | **Meets** — Challenge the source in 11.02 compares the OP-103 field and OP-105 buyer agreement. Ask which event has a date. |

**Independent task in the syllabus** — Freeze a private copy at its supplied snapshot date, preserve the 19 source fields and add seller, segment, exact amount/basis and band, stage with dated buyer evidence, stage-entry date, close period/date source, snapshot and exclusion reason. Mark missing fields not supplied. Save V1 before reconciling practice import B as the same OP-102 proposal; review REC-441-A/B separately. Calculate stage age only for dated rows on the separate LAB card. Then apply the practice-only 17 June LAB-01 Q3 decision-review change and save V2. Do not change source OP-102 or reveal OP-109’s later outcome before M32. Defend one exclusion and calculate 9/180.

**Expected submission** — Frozen source register with additive analysis columns, provenance/correction log, dated stage-age calculation for the synthetic practice card, and a separate LAB-01 timing revision.

- [x] **Definitions and distinctions** — Define opportunity identity, buyer-evidenced stage entry, seller/segment, exact amount basis and derived band, expected period, exact buyer date, snapshot date and stage age. Teach the conversion denominator before a forecast uses it.
- [x] **Worked example** — Trace the two OP-102 entries to one verified opportunity and preserve both sources in the correction log. Keep OP-106’s loss history. Hold OP-109’s post-snapshot outcome for M32. Check the basic enquiry-to-order rate of 9/180 = 5%.
- [x] **Scenario and changed fact** — Give a pair of similar records with inconclusive identity, then change only the period on the separate LAB-01 practice row. Require two dated versions, a held contact merge, a justified stage and the correct date source.
- [x] **Diagram, table or text** — The source register preserves all 19 original fields and adds the labelled analysis columns. The LAB table separately demonstrates seller, segment, band, stage evidence, entry date, close period and snapshot.
- [x] **Short revision, common error and recall** — Ask from memory, “Can a later buyer date be used to calculate stage age at an earlier snapshot?”  
  *Expected reasoning* — No. Use the stage-entry and snapshot dates; if one is missing, age is unknown. Keep stage and period changes separate.

- [x] **Module completion** — Freeze and deduplicate the source view without fabricating fields. Calculate dated stage age only from information available at each snapshot, preserve the LAB delay as open, and keep future case outcomes sealed for M32–33. Defend exclusions and calculate the historical share with the correct denominator.

Compare the teaching and answer with these exhibits. Opportunity records · Duplicate-record exhibit · Asterline case and Greengrid order

### M31 common-check evidence

| Check | Evidence and recheck |
|---|---|
| Topic coverage and order | 11.01 then 11.02 then the 02.03 date challenge. Check all three assessment routes. |
| Definitions | Name the decision, distinguish stage from period and identify the source of an exact date. |
| Worked examples | Neha checks the import. Read the two source labels aloud and explain the ₹80,000 correction. |
| Independent transfer | Save the source base unchanged. Move only LAB-01 to a buyer-confirmed Q3 review in the separate practice variation; defend an exclusion without the answer. |
| Visual or text support | Rebuild the before and after table using only OP-102 and simulated B. |
| Case accuracy | Freeze all nine source rows and their 19 original fields. Trace OP-106 to its supplied loss; keep OP-109’s later outcome hidden until M32 opens that dated reveal. Do not backfill missing seller, segment, stage-entry or snapshot dates. Divide nine orders by 180 enquiries. |
| Customer and team consequences | Preserve the June restriction on Northwind. Cancel queued Asterline sends and limit any reply to the requested document. |
| Short revision | Use stable ID, stage/date source and snapshot fields to reconstruct the changed row. |
| Easy-to-miss point | Matching contacts prove neither two deals nor permission. A later event cannot be backfilled into a frozen snapshot. |
| Recall and retry | Close the callouts, calculate LAB ages and answer the separate delay question again. Suitable need persists while Q2 eligibility ends. |
| Navigation and reading | Follow the index, overview, case links and exact exercise. Zoho prompts a stage check and OpenStax a management check. |
| Assessment and privacy | 55 + 55 + 70 = 180 minutes including the revisit. G3 record audit uses fictional saved versions before feedback; future case outcomes remain separated for M32–33. |

## M32 · Forecasting Sales

[[11.00 - Sales - Sales Pipeline and Forecasting#M32 · Forecasting Sales|Learner overview]] · [[00.04 - Sales - Syllabus#M32 · Forecasting Sales|Syllabus]] · Exercise specification

This module develops G3 and G4. Its task supplies course evidence for G3 and G4.

| Topic in teaching order | What the learner should be able to do here | Teaching and practice evidence |
|---|---|---|
| [[11.03 - Sales - Forecast inputs and method\|11.03 · Forecast inputs and method]] | Estimate order value from confirmed orders and qualifying open opportunities; compare predictions and outcomes for one frozen cohort.<br>*Skill checks* · Calculate forecast · State assumptions | **Meets** — Eligibility precedes weighting. The required, practice-only cohort predicts 10 wins at 50%; its 6 wins, 4 slips and 10 losses stay separate from Asterline. |
| [[11.04 - Sales - Targets and uncertain forecasts\|11.04 · Targets and uncertain forecasts]] | Explain goal, forecast and likely outcome; keep expected value separate from expected deal count.<br>*Skill checks* · Compare values · Audit calculation | **Meets** — A manager wants a better number requires three dated versions. The table separates ₹40,000 expected value from 0.50 expected OP-102 wins and a 10-win group expectation. |
| [[02.03 - Sales - Facts, evidence and assumptions\|02.03 · Facts, evidence and assumptions]] | *Revisit.* Check who supplied each probability, what historical group it describes and what source supports the comparison. | **Meets** — The source audit identifies management weights, seller dates and the historical cohort cutoff, membership and outcomes. |

**Required short check in 11.03** — Before opening outcomes, predict wins for 20 comparable Q2 opportunities at 50%. Reveal 6 wins, 4 slips and 10 losses; require 10 expected versus 6 observed in-period wins (30%), a four-win or 20-percentage-point shortfall. Keep one period and a small group from changing OP-102’s supplied weight. The larger multi-period subgroup analysis remains optional and can be skipped without blocking the task.

**Independent task in the syllabus** — Build a dated Q2 annual subscription forecast excluding setup. Decide between OP-102 and OP-107 before weighting. Save the base before comparing with the ₹1,20,000 target. Record weighted value and expected count separately; complete the independent 20-deal check; then save a second version when OP-102 slips to Q3 and a third when OP-109 is accepted on 29 June. Audit the AI claim line by line. For a separate practice month assume 900 store visits, 3% conversion and a ₹4,200 basket. Explain which assumptions could fail.

**Expected submission** — three forecast versions, a separate expected-count column, the small historical check, management comparison and source audit

- [x] **Definitions and distinctions** — Check target, forecast, confirmed order, eligible open opportunity, weighting, amount basis, expected value, expected count, slips and losses. Identify who supplied each probability and whether a close date is confirmed.
- [x] **Worked example** — Rebuild Q2 from OP-101 ₹60,000 plus 50% of OP-102’s ₹80,000 = ₹1,00,000, leaving ₹20,000 to target. Show ₹40,000 as expected value and 0.50 as expected OP-102 wins; 20 comparable deals at 50% predict ten wins. Explain setup, duplicate, OP-107’s unverified authority and the AI correction.
- [x] **Scenario and changed fact** — Delay OP-102. Ask for a dated revision, then supply OP-109 as a separate later accepted order. Require the learner to identify which rows changed. For the retail transfer use footfall × conversion × average basket.
- [x] **Diagram, table or text** — Use a one-row-per-deal calculation with stage, source, period, amount, eligibility and weight. The reader should be able to recompute the total and the target gap directly.
- [x] **Short revision, common error and recall** — Ask from memory, “Why does a 25% estimate on OP-107 add nothing to the base forecast?”  
  *Expected reasoning* — Eligibility comes first. The draft request lacks a confirmed buying path.

- [x] **Module completion** — Reconcile the three Q2 versions on subscription value alone. Explain evidence, weights, uncertainty, double counting and each target gap. Report the separate cohort’s 10 expected, 6 in-period wins, 4 slips and 10 losses without rewriting the case weight. Separate observed store sales from a conditional estimate.

Compare the teaching and answer with these exhibits. Dated forecast snapshots · Opportunity records · Synthetic CAL-20 cohort · Retail forecast data · AI error evidence

### M32 common-check evidence

| Check | Evidence and recheck |
|---|---|
| Topic coverage and order | 11.03 baseline and required short cohort check, 11.04 value/count and target comparison, then 02.03 source audit. The larger history extension stays optional. |
| Definitions | Separate goal, forecast, conditional outcome, actual, expected rupees, expected count, slips and losses. Explain eligibility before weight. |
| Worked examples | Trace ₹60,000 confirmed and ₹40,000 open to ₹1,00,000 against ₹1,20,000; compare ten predicted group wins with six in-period wins. |
| Independent transfer | Save base, expected-count column and historical check before delay, then order. Rebuild a practice month with 900 visits and 27 purchases. |
| Visual or text support | Recreate the ID table with stage, evidence, basis, period and management source. |
| Case accuracy | Sum snapshot components by scenario. Base, delay and later order give ₹1,00,000, ₹60,000 and ₹1,10,000. CAL-20 gives 10 expected versus 6 observed Q2 wins, with 4 slips and 10 losses; all four store rows reconcile. |
| Customer and team consequences | Challenge pressure to inflate the weight. Human review extends to dates and queued actions. |
| Short revision | Use the eligibility and probability cues to explain why a draft adds zero. |
| Easy-to-miss point | Subtract the full proposal and setup once. Retain one weighted proposal. A slip is not a loss, and one cohort does not reset a live probability. |
| Recall and retry | Hide answers and derive the shortfalls of ₹20,000, ₹60,000 and ₹10,000. Recheck 27 × ₹4,200 and ten expected versus six observed wins. |
| Navigation and reading | Follow both index prompts, the shared evidence link, exercise and five exhibits. Use NIST for human review and Zoho for stage evidence. |
| Assessment and privacy | G3 and G4. 55 + 50 + 70 = 175 minutes including the revisit. Retain the case baseline and synthetic cohort as separately labeled private versions before feedback. |

## M33 · Reviewing Pipeline Health and Forecast Accuracy

[[11.00 - Sales - Sales Pipeline and Forecasting#M33 · Reviewing Pipeline Health and Forecast Accuracy|Learner overview]] · [[00.04 - Sales - Syllabus#M33 · Reviewing Pipeline Health and Forecast Accuracy|Syllabus]] · Exercise specification

This module develops G3 and G4. Its task supplies course evidence for G3.

| Topic in teaching order | What the learner should be able to do here | Teaching and practice evidence |
|---|---|---|
| [[11.05 - Sales - Forecast accuracy over time\|11.05 · Forecast accuracy over time]] | Measure the original forecast’s error against actual results for the same period.<br>*Skill checks* · Calculate error · Diagnose change | **Meets** — Calculate the standalone M33 result models original error. Preserve three views supplies an independent June case. CAL-20 requires four profile cells plus one-field summaries by seller, segment, size and stage age, with counts and slips; small overlapping groups are not causal evidence. Multi-period amount-error decomposition remains optional. |
| [[11.06 - Sales - Forecast revision from evidence\|11.06 · Forecast revision from evidence]] | Decide which review practice to change after identifying what was knowable.<br>*Skill checks* · Evaluate evidence · Recommend adjustment | **Meets** — CAL-HO20 tests a candidate 30% against 7/20 wins, while the hindsight challenge preserves the 3 June original before later facts. “M33 hindsight challenge · What was knowable by 3 June?” checks the earliest supporting evidence; the 30 June result remains folded until the revision is saved. |
| [[02.03 - Sales - Facts, evidence and assumptions\|02.03 · Facts, evidence and assumptions]] | *Revisit.* Separate information available at forecast time from what only became clear later. | **Meets** — Separate then from later and the 3 June challenge test the earliest support for the delay and a question that could overturn it. |

**Optional extension in 11.05** — Decompose amount error over several periods. This remains optional; the CAL-20 grouped check and CAL-HO20 holdout are required.

**Independent task in the syllabus** — Compare the standalone M33 original, reconstructed revision and actual on Q2 annual subscription value excluding setup. Calculate both errors and diagnose the change. Separately compare CAL-20’s total prediction and outcomes, compute all four five-deal profile cells, and regroup by seller, segment, ASV band and stage age with expected wins, outcomes and counts. Explain why these overlapping, small groups do not prove a seller or segment effect. Try the distinct June practice quarter: save the 3 June version, revise on the 18 June buyer update, and reveal the 30 June actual only after saving. Then compare candidate 30% and original 50% predictions on the unseen CAL-HO20 Q3 cohort and recommend whether the candidate is ready for use.

**Expected submission** — three dated value views and evidence timeline; four CAL-20 profile-cell and one-field summaries with expected wins, observed outcomes and denominators; an explanation of overlapping sample limits; and a CAL-HO20 test with both predictions, actual result, limitations and a decision about adopting the candidate rate

- [x] **Definitions and distinctions** — Define original forecast, dated revision, actual, signed or absolute amount error, predicted and observed win rate, eligible cohort, slips, losses, sample count and information available at the forecast date.
- [x] **Worked example** — Rebuild the standalone ₹1,00,000 base and ₹60,000 actual to −₹40,000 signed and ₹40,000 absolute error. For CAL-20, compare 10 expected wins with 6 observed, reproduce each small cell, and calculate one-field rates (for example, Rep A 4/10 and Clinics 5/10) with counts visible.
- [x] **Scenario and changed fact** — Preserve the dated June delay and compare candidate30% with original50% on unseen CAL-HO20. Require 6 versus 10 expected wins, 7 actual, 35% observed, and a limitation before any recommendation.
- [x] **Diagram, table or text** — Keep amount error in three dated value columns. Give the four profile cells and four marginal views their own expected/actual count table, label the marginal views as overlapping, and keep the holdout prediction beside its later result.
- [x] **Short revision, common error and recall** — Ask from memory, “Does 0 wins from five or one closer holdout make a reliable new weight?”
  *Expected reasoning* — No. Keep denominators, slips and the tested period visible; wait for more comparable evidence before changing policy.

- [x] **Module completion** — Compare like periods and calculate both original errors. Separate later facts from known risks and reconcile each movement. Describe CAL-20’s composite and one-field groupings without summing overlapping views or claiming a causal driver; evaluate CAL-HO20 without treating one closer result as proof; and recommend one evidence-based review change without importing this history into M60.

Compare the teaching and answer with these exhibits. Manager exhibit · Dated forecast snapshots · CAL-20 grouped results · CAL-HO20 holdout

### M33 common-check evidence

| Check | Evidence and recheck |
|---|---|
| Topic coverage and order | 11.05 original error, CAL-20 composite cells and one-field summaries; 11.06 evidence review, June practice quarter and CAL-HO20 holdout; then 02.03 hindsight check. Larger multi-period amount decomposition stays optional. |
| Definitions | Reproduce actual minus original and its magnitude; distinguish calibration rates from rupee error, slips from losses, and a reconstruction from a saved revision. One-field summaries are overlapping descriptions, not independent samples. |
| Worked examples | Read the M33 manager exhibit for −₹40,000. CAL-20 predicts 10, records 6/20; Rep A is 4/10 and Clinics are 5/10. CAL-16–20 is 0/5 and too small to set its probability to zero. |
| Independent transfer | Cover both 30 June and CAL-HO20 outcomes. Rebuild ₹80,000 on 3 June and ₹50,000 on 18 June; predict 6 versus 10 holdout wins before reveal. |
| Visual or text support | Trace the historical table by source. Use three dated value columns, four composite cells, one-field group counts and a separate later holdout. |
| Case accuracy | ₹55,000 less ₹80,000 gives −₹25,000. The timing change and win reconcile to −₹30,000 plus ₹5,000. CAL-20 Rep A is 4/10; Clinics are 5/10. CAL-HO20 is 7/20 = 35%; candidate30% predicts six. |
| Customer and team consequences | Have the manager check the timing source before blaming the seller or changing weights. |
| Short revision | Use the signed error cue, cohort denominator, slip/loss split and later-test limitation. |
| Easy-to-miss point | Keep OP-109 and M60 out. A single quarter, zero wins in five or one closer holdout does not establish typical accuracy. |
| Recall and retry | Fold feedback and retry with the revision as comparator. The difference becomes +₹5,000; the holdout is +1 win or +5 percentage points against 30%. Ask why the marginal seller rates do not establish cause. |
| Navigation and reading | Follow the index to signed error, CAL-20 profile cells, holdout and shared note. Use OpenStax to challenge performance comparisons. |
| Assessment and privacy | G3 evidence. 70 + 55 + 80 = 205 minutes including the revisit. Keep the standalone case, June practice quarter, CAL-20 and CAL-HO20 in separately labeled fictional records before feedback. |

## Findings and rechecks

Record one actionable gap per row. Cite the exact note and heading, quote the claim or identify the missing step, and give the result that would close the finding.

| Module, topic and check | What the reviewer found and where | Impact | Smallest correction and how to recheck it | State |
|---|---|---|---|---|
| M31 · 11.01 · Import | OP-102 had a comma outside quotes. | Blocking — shifted final field. | Quoted the note. Parse header and nine rows at width 19. | Closed — rechecked 2026-12-14 |
| M31 · 11.01 · Model | The sheet assumed two source entries for one ID. | Major — no traceable correction. | Added practice B. Check ₹1,60,000 becomes ₹80,000 with Neha as owner. | Closed — rechecked 2026-12-14 |
| M31 · 11.02 · Attempt | Date and merge decisions appeared before the task. | Major — learners could copy. | Moved independent log first and folded feedback. Retry with a Q3 move. | Closed — rechecked 2026-12-14 |
| M31 · 11.02 · Rate | Prompt pointed to opportunity rows for enquiry count. | Major — wrong denominator. | Use Asterline’s funnel. Recover 5% independently of the 50% estimate. | Closed — rechecked 2026-12-14 |
| M31 · Snapshot, stage age and reveal boundary | The task named a dated pipeline but did not require seller/segment/band, supported stage-entry date, as-of snapshot or elapsed stage age; it also exposed a later OP-109 outcome before M32. | Learning gap — stage age could be guessed, seller-entered dates could look confirmed and later information could leak into the frozen baseline. | Added an additive source-view schema with explicit unknowns, a synthetic LAB-01–03 card (13/3/1 elapsed days at 15 June), a distinct 17 June LAB-01 delay version, and an explicit M32 outcome reveal boundary. Confirm no future OP-102/OP-109 outcome appears in M31; update routes and 180-minute timing. | Closed — rechecked 2026-12-16 |
| M31 · 02.03 · Route | Generic files and answer did not test the two date sources. | Major — unverified dates could pass. | Aligned three local selections, exercise, guide, worked answer and index. Check 28 June and 15 August remain unconfirmed. | Closed — rechecked 2026-12-14 |
| M32 · 11.03 · Decision | Completed arithmetic preceded eligibility choice. | Major — target could anchor the estimate. | Added a prediction before weights. Ask why 25% adds zero. | Closed — rechecked 2026-12-14 |
| M32 · 11.04 · AI table | The correction changed the full row and removed the weighted entry without an explicit bridge. | Major — unclear which amount to reverse. | Retain ₹40,000 and subtract ₹80,000 and ₹25,000 from ₹2,05,000. | Closed — rechecked 2026-12-14 |
| M32 · 11.04 · Timing | The later order obscured the intermediate delay. | Major — missing version. | Recover the delay-only ₹60,000 before adding OP-109. | Closed — rechecked 2026-12-14 |
| M32 · 11.04 · Store | All retail examples used recorded results. | Major — forward assumptions untested. | Retry the practice month and obtain ₹1,13,400. | Closed — rechecked 2026-12-14 |
| M32 · 02.03 · Evidence | Generic route lacked a focused probability challenge. | Major — seller date could pass as buyer evidence. | Check all three local selections and answer against OP-107’s draft and unverified decision path. | Closed — rechecked 2026-12-14 |
| M32 · Calibration units and cohort boundary | Historical calibration was optional and value was easier to confuse with expected wins; slips could be treated as losses. | Major — learners could apply a group rate to one opportunity or overstate failure. | Added the separate 20-deal frozen group, prediction-before-reveal, ten expected versus six in-period wins, four slips and ten losses; separated currency and deal-count columns. Keep OP-102 at 50% and the larger subgroup/holdout analysis for M33. | Closed — rechecked 2026-12-16 |
| M33 · 11.05 · Preserve three views | Only the completed historical figures were supplied. | Major — independent timing judgment untested. | Save 3 and 18 June before opening 30 June. | Closed — rechecked 2026-12-14 |
| M33 · 11.06 · Recommend one review change | Visible example preceded any new outcome. | Major — answer could be copied. | Fold recommendation and separate the new win. Trace +₹5,000 from revision. | Closed — rechecked 2026-12-14 |
| M33 · 02.03 · Separate then from later | No dated challenge to hindsight. | Major — unknown dates could be invented. | Identify 18 June as first supported practice delay and keep historical dates unknown. | Closed — rechecked 2026-12-14 |
| M33 · Worked answers · M33 | Generic instruction omitted sign and historical boundary. | Major — wrong baseline could pass. | Recompute both signed errors and exclude OP-109 and capstone outcomes. | Closed — rechecked 2026-12-14 |
| M33 · Calibration subgroups and holdout | Only the aggregate 20-deal result was visible; subgroup counts and a prospective test were absent. | Learning gap — a zero-win cell or one closer period could be treated as proof to change weights. | Reveal the four CAL-20 cells and one-field summaries with counts, compare 10 expected/6 observed overall, and explain the overlapping profiles. Then test candidate30% against 7/20 in CAL-HO20. Keep slips, small denominators and one-period limits explicit. | Closed — rechecked 2026-12-16 |
| M32 · 00.00 · 02.03 | The index lacked a module-labelled question for 02.03. | Polish — the learner had to search for the revision prompt. | Added a question per position. Open the M32 questions from the index and match each Recall and transfer heading to the ordered topic list above. | Closed · 2026-12-15 |
| M33 · 00.00 · 02.03 | The index lacked a module-labelled question for 02.03. | Polish — the learner had to search for the revision prompt. | Added a question per position. Open the M33 questions from the index and match each Recall and transfer heading to the ordered topic list above. | Closed · 2026-12-15 |


[[Sales - Module Review 10|← Previous subject]] · [[Sales - Module Review Plan|All modules]] · [[Sales - Module Review 12|Next subject →]]
