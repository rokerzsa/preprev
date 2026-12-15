# Review 11 · Sales Pipeline and Forecasting

[[Sales - Module Review Plan|Review plan and common checks]] · [[11.00 - Sales - Sales Pipeline and Forecasting|Subject overview]] · [[Sales - Writing Queue#11 · Sales Pipeline and Forecasting|Writing queue for this subject]]

Review each topic using the common checks. In its evidence cell, record the teaching location and the independent prompt or answer that demonstrates the skill. Use the module checks below to judge whether the explanation works for this particular sales decision.

| Module | Review status | Evidence for closure or open finding |
|---|---|---|
| [[#M31 · Building and Maintaining a Sales Pipeline\|M31]] | Ready | 12 checks and 5 corrections rechecked 2026-12-14. |
| [[#M32 · Forecasting Sales\|M32]] | Ready | 12 checks and 5 corrections rechecked 2026-12-14. |
| [[#M33 · Reviewing Pipeline Health and Forecast Accuracy\|M33]] | Ready | 12 checks and 4 corrections rechecked 2026-12-14. |

## M31 · Building and Maintaining a Sales Pipeline

[[11.00 - Sales - Sales Pipeline and Forecasting#M31 · Building and Maintaining a Sales Pipeline|Learner overview]] · [[00.04 - Sales - Syllabus#M31 · Building and Maintaining a Sales Pipeline|Syllabus]] · [[../../docs/planning docs/exercises/module-exercise-bank.md#M31 · Building and Maintaining a Sales Pipeline|Exercise specification]]

This module develops G3 and G4. Its task supplies course evidence for G3.

| Topic in teaching order | What the learner should be able to do here | Teaching and practice evidence |
|---|---|---|
| [[11.01 - Sales - Pipeline records and stages\|11.01 · Pipeline records and stages]] | Record each opportunity once with an owner, amount, stage, evidence and next action.<br>*Skill checks* · Create records · Use stage criteria | **Meets** — Model two opportunity rows contrasts accepted order with proposal. Build the first pipeline view requires nine IDs, owner, stage evidence and next step. |
| [[11.02 - Sales - Timing, duplicates and delays\|11.02 · Timing, duplicates and delays]] | Separate opportunity status from expected decision period and remove duplicate value.<br>*Skill checks* · Detect duplicates · Represent delay | **Meets** — Correct a duplicate and a delayed date requires two versions. Review the Northwind contact records tests a held merge. |
| [[02.03 - Sales - Facts, evidence and assumptions\|02.03 · Facts, evidence and assumptions]] | *Revisit.* Distinguish a customer-confirmed date from a seller estimate when cleaning the pipeline. | **Meets** — Challenge the source in 11.02 compares the OP-103 field and OP-105 buyer agreement. Ask which event has a date. |

**Independent task in the syllabus** — Date a private copy of the base pipeline and explain every exclusion. A practice import labelled B repeats OP-102. Neha verifies the same proposal and decision. Reconcile the two amounts and retain both sources. Decide separately what to do with REC-441-A/B. Save your first view. The buyer then moves the decision to next quarter with no exact date. Revise the row and defend one exclusion to a reviewer. Calculate the recorded order share from Asterline’s 180 enquiries and nine orders.

**Expected submission** — dated opportunity register and correction log and date challenge

- [x] **Definitions and distinctions** — Define an opportunity, its stable identity, stage evidence, expected period and buyer-confirmed date. Teach the conversion denominator before a forecast uses it.
- [x] **Worked example** — Trace the two OP-102 entries to one verified opportunity and preserve the merge evidence. Keep the separate later OP-109 order and the closed-lost record identifiable. Check the basic enquiry-to-order rate of 9/180 = 5%.
- [x] **Scenario and changed fact** — Give a pair of similar records with inconclusive identity, then change the expected period on a verified deal. Require a dated pipeline, a held merge, a justified stage and the correct date source.
- [x] **Diagram, table or text** — A before-and-after record table should allow the reviewer to trace every included amount and suppressed duplicate to a source row and owner.
- [x] **Short revision, common error and recall** — Ask from memory, “Does a move to next quarter mean the opportunity is lost?”  
  *Expected reasoning* — Record the period change and the evidence for its status separately.

- [x] **Module completion** — Trace stage, ownership and value to one decision per row. Preserve disputed evidence and show how the delay affects Q2. Defend the date source and calculate the historical share with the correct denominator.

Compare the teaching and answer with these exhibits. [Opportunity records](<../../docs/planning docs/case-materials/pipeline-data.csv>) · [Duplicate-record exhibit](<../../docs/planning docs/case-materials/pipeline-deduplication.csv>) · [[../../docs/planning docs/case-materials/asterline-field-services.md|Asterline case and Greengrid order]]

### M31 common-check evidence

| Check | Evidence and recheck |
|---|---|
| Topic coverage and order | 11.01 then 11.02 then the 02.03 date challenge. Check all three assessment routes. |
| Definitions | Name the decision, distinguish stage from period and identify the source of an exact date. |
| Worked examples | Neha checks the import. Read the two source labels aloud and explain the ₹80,000 correction. |
| Independent transfer | Save the base before moving the decision into Q3. Defend an exclusion without the answer. |
| Visual or text support | Rebuild the before and after table using only OP-102 and simulated B. |
| Case accuracy | Parse all nine rows at 19 fields. Trace OP-106 to loss and OP-109 to the later order only. Divide nine orders by 180 enquiries. |
| Customer and team consequences | Preserve the June restriction on Northwind. Cancel queued Asterline sends and limit any reply to the requested document. |
| Short revision | Use the stable ID and period bullets to reconstruct the changed row. |
| Easy-to-miss point | Ask whether matching contacts prove two deals or permission. Neither follows. |
| Recall and retry | Close the callouts and answer the delay question again. Suitable need persists while Q2 contribution ends. |
| Navigation and reading | Follow the index, overview, case links and exact exercise. Zoho prompts a stage check and OpenStax a management check. |
| Assessment and privacy | 45 + 45 + 60 minutes including ten for the revisit. G3 record audit uses fictional saved versions before feedback. |

## M32 · Forecasting Sales

[[11.00 - Sales - Sales Pipeline and Forecasting#M32 · Forecasting Sales|Learner overview]] · [[00.04 - Sales - Syllabus#M32 · Forecasting Sales|Syllabus]] · [[../../docs/planning docs/exercises/module-exercise-bank.md#M32 · Forecasting Sales|Exercise specification]]

This module develops G3 and G4. Its task supplies course evidence for G3 and G4.

| Topic in teaching order | What the learner should be able to do here | Teaching and practice evidence |
|---|---|---|
| [[11.03 - Sales - Forecast inputs and method\|11.03 · Forecast inputs and method]] | Estimate order value from confirmed orders and qualifying open opportunities.<br>*Skill checks* · Calculate forecast · State assumptions | **Meets** — Which proposal would you defend tests eligibility before arithmetic. Rebuild OP-101 plus weighted OP-102. History calibration remains skippable. |
| [[11.04 - Sales - Targets and uncertain forecasts\|11.04 · Targets and uncertain forecasts]] | Explain the difference between the goal, forecast and likely outcome.<br>*Skill checks* · Compare values · Audit calculation | **Meets** — A manager wants a better number requires three versions. Audit the AI double count and compare a new month with Q2 West. |
| [[02.03 - Sales - Facts, evidence and assumptions\|02.03 · Facts, evidence and assumptions]] | *Revisit.* Check who supplied each probability and inspect the AI estimate for double counting. | **Meets** — The source audit asks for management weights, the seller date and evidence that could change OP-107. |

**Optional extension in 11.03** — Calibrate a forecast from history. Check that the learner can skip this and still complete the required task.

**Independent task in the syllabus** — Build a dated Q2 annual subscription forecast excluding setup. Decide between OP-102 and OP-107 before weighting. Save the base before comparing with the ₹1,20,000 target. Record a second version when OP-102 slips to Q3, then a third when OP-109 is accepted on 29 June. Audit the AI claim line by line. For a separate practice month assume 900 store visits, 3% conversion and a ₹4,200 basket. Explain which assumptions could fail.

**Expected submission** — three forecast versions and management comparison and source audit

- [x] **Definitions and distinctions** — Check definitions of target, forecast, confirmed order, eligible open opportunity, weighting and amount basis. The reader should know who supplied a probability and whether a close date is confirmed.
- [x] **Worked example** — Rebuild Q2 from OP-101 ₹60,000 plus 50% of OP-102’s ₹80,000 = ₹1,00,000, leaving ₹20,000 to target. Explain the exclusion of setup, the duplicate, and OP-107’s draft request with unverified authority. Trace the AI error to the affected total.
- [x] **Scenario and changed fact** — Delay OP-102. Ask for a dated revision, then supply OP-109 as a separate later accepted order. Require the learner to identify which rows changed. For the retail transfer use footfall × conversion × average basket.
- [x] **Diagram, table or text** — Use a one-row-per-deal calculation with stage, source, period, amount, eligibility and weight. The reader should be able to recompute the total and the target gap directly.
- [x] **Short revision, common error and recall** — Ask from memory, “Why does a 25% estimate on OP-107 add nothing to the base forecast?”  
  *Expected reasoning* — Eligibility comes first. The draft request lacks a confirmed buying path.

- [x] **Module completion** — Reconcile the three Q2 versions on subscription value alone. Explain evidence, weights, uncertainty, double counting and each target gap. Separate observed store sales from a conditional estimate.

Compare the teaching and answer with these exhibits. [Dated forecast snapshots](<../../docs/planning docs/case-materials/forecast-snapshot.csv>) · [Opportunity records](<../../docs/planning docs/case-materials/pipeline-data.csv>) · [Retail forecast data](<../../docs/planning docs/case-materials/retail-forecast-snapshot.csv>) · [[../../docs/planning docs/case-materials/ai-error-trace.md|AI error evidence]]

### M32 common-check evidence

| Check | Evidence and recheck |
|---|---|
| Topic coverage and order | 11.03 calculation, 11.04 comparison, 02.03 audit. Skip history and complete the exercise. |
| Definitions | Separate goal, forecast, conditional outcome and actual. Explain eligibility before weight. |
| Worked examples | Trace ₹60,000 confirmed and ₹40,000 open to ₹1,00,000 against ₹1,20,000. |
| Independent transfer | Save base, delay, then order. Rebuild a practice month with 900 visits and 27 purchases. |
| Visual or text support | Recreate the ID table with stage, evidence, basis, period and management source. |
| Case accuracy | Sum snapshot components by scenario. Base, delay and later order give ₹1,00,000, ₹60,000 and ₹1,10,000. All four store rows reconcile. |
| Customer and team consequences | Challenge pressure to inflate the weight. Human review extends to dates and queued actions. |
| Short revision | Use the eligibility and probability cues to explain why a draft adds zero. |
| Easy-to-miss point | Subtract the full proposal and setup once. Retain one weighted proposal. |
| Recall and retry | Hide answers and derive the shortfalls of ₹20,000, ₹60,000 and ₹10,000. Recheck 27 × ₹4,200. |
| Navigation and reading | Follow both index prompts, the shared evidence link, exercise and four exhibits. Use NIST for human review and Zoho for stage evidence. |
| Assessment and privacy | G3 and G4. Two 45-minute topics and 60 minutes of practice including the revisit. Retain private fictional versions before feedback. |

## M33 · Reviewing Pipeline Health and Forecast Accuracy

[[11.00 - Sales - Sales Pipeline and Forecasting#M33 · Reviewing Pipeline Health and Forecast Accuracy|Learner overview]] · [[00.04 - Sales - Syllabus#M33 · Reviewing Pipeline Health and Forecast Accuracy|Syllabus]] · [[../../docs/planning docs/exercises/module-exercise-bank.md#M33 · Reviewing Pipeline Health and Forecast Accuracy|Exercise specification]]

This module develops G3 and G4. Its task supplies course evidence for G3.

| Topic in teaching order | What the learner should be able to do here | Teaching and practice evidence |
|---|---|---|
| [[11.05 - Sales - Forecast accuracy over time\|11.05 · Forecast accuracy over time]] | Measure the original forecast’s error against actual results for the same period.<br>*Skill checks* · Calculate error · Diagnose change | **Meets** — Calculate the standalone M33 result models original error. Preserve three views supplies an independent June case. History decomposition is optional. |
| [[11.06 - Sales - Forecast revision from evidence\|11.06 · Forecast revision from evidence]] | Decide which review practice to change after identifying what was knowable.<br>*Skill checks* · Evaluate evidence · Recommend adjustment | **Meets** — The opening error diagnosis allocates the M33 gap and proposes a next review change. “M33 hindsight challenge · What was knowable by 3 June?” checks the earliest supporting evidence; the 30 June result remains folded until the revision is saved. |
| [[02.03 - Sales - Facts, evidence and assumptions\|02.03 · Facts, evidence and assumptions]] | *Revisit.* Separate information available at forecast time from what only became clear later. | **Meets** — Separate then from later and the 3 June challenge test the earliest support for the delay and a question that could overturn it. |

**Optional extension in 11.05** — Decompose forecast error. Check that the learner can skip this and still complete the required task.

**Independent task in the syllabus** — Compare the standalone M33 original, reconstructed revision and actual on Q2 annual subscription value excluding setup. Calculate both errors and diagnose the change. Then try a separate practice quarter. On 3 June ₹50,000 was confirmed and a ₹60,000 proposal carried a 50% management weight. On 18 June the buyer moved the proposal to Q3. Save a revision and predict the sign of the original error if nothing else closes. Only then reveal the 30 June result in 11.06. Recommend one change to the review.

**Expected submission** — three dated views and review decision and evidence timeline

- [x] **Definitions and distinctions** — Define original forecast, dated revision, actual, signed or absolute error, and information available at the forecast date. Check the sign convention if a variance is used.
- [x] **Worked example** — In the standalone historical case, compare the saved ₹1,00,000 base with ₹60,000 actual on the same basis. The ₹40,000 absolute error belongs to the original forecast. Label a reconstructed revision and when its evidence became available.
- [x] **Scenario and changed fact** — Give the learner a later delay notice. Accept a three-version comparison with an explanation of timing, value or outcome, one review improvement and a clear boundary around the standalone actual.
- [x] **Diagram, table or text** — Use a timeline or three dated columns for original, revision and actual. Verify which column permits each fact and keep the revision reproducible.
- [x] **Short revision, common error and recall** — Ask from memory, “Does one quarter establish the team’s normal forecast accuracy?”  
  *Expected reasoning* — It establishes that period’s error. More comparable dated forecasts and actuals are needed to judge a pattern.

- [x] **Module completion** — Compare like periods and calculate both original errors. Separate later facts from known risks and reconcile each movement. Recommend one evidence-based review change without importing this history into M60.

Compare the teaching and answer with these exhibits. [[../../docs/planning docs/case-materials/manager-case-exhibits.md#M33 · Saved forecast and actual result|Manager exhibit]] · [Dated forecast snapshots](<../../docs/planning docs/case-materials/forecast-snapshot.csv>)

### M33 common-check evidence

| Check | Evidence and recheck |
|---|---|
| Topic coverage and order | 11.05 then 11.06 then 02.03 in the practice quarter. Skip decomposition and complete all three outputs. |
| Definitions | Reproduce actual minus original, its magnitude and the distinction between a reconstruction and a saved revision. |
| Worked examples | Read only the M33 manager exhibit and base and delayed rows. ₹60,000 less ₹1,00,000 gives −₹40,000. |
| Independent transfer | Cover 30 June. Rebuild ₹80,000 on 3 June and ₹50,000 on 18 June. Reveal the ₹5,000 win. |
| Visual or text support | Trace the historical table by source. Mark missing dates unavailable. Use three dated columns for practice. |
| Case accuracy | ₹55,000 less ₹80,000 gives −₹25,000. The timing change and win reconcile to −₹30,000 plus ₹5,000. |
| Customer and team consequences | Have the manager check the timing source before blaming the seller or changing weights. |
| Short revision | Use the signed error cue in 11.05 and the separate versions cue in 11.06. |
| Easy-to-miss point | Keep OP-109 and M60 out. A single quarter does not establish typical accuracy. |
| Recall and retry | Fold feedback and retry with the revision as comparator. The difference becomes +₹5,000. |
| Navigation and reading | Follow both index prompts, exercise reveal, shared note and M33 exhibit. Use OpenStax to challenge performance comparisons. |
| Assessment and privacy | G3 evidence. Two 45-minute notes and 60 minutes including the revisit. Private fictional writing precedes feedback. |

## Findings and rechecks

Record one actionable gap per row. Cite the exact note and heading, quote the claim or identify the missing step, and give the result that would close the finding.

| Module, topic and check | What the reviewer found and where | Impact | Smallest correction and how to recheck it | State |
|---|---|---|---|---|
| M31 · 11.01 · Import | OP-102 had a comma outside quotes. | Blocking — shifted final field. | Quoted the note. Parse header and nine rows at width 19. | Closed — rechecked 2026-12-14 |
| M31 · 11.01 · Model | The sheet assumed two source entries for one ID. | Major — no traceable correction. | Added practice B. Check ₹1,60,000 becomes ₹80,000 with Neha as owner. | Closed — rechecked 2026-12-14 |
| M31 · 11.02 · Attempt | Date and merge decisions appeared before the task. | Major — learners could copy. | Moved independent log first and folded feedback. Retry with a Q3 move. | Closed — rechecked 2026-12-14 |
| M31 · 11.02 · Rate | Prompt pointed to opportunity rows for enquiry count. | Major — wrong denominator. | Use Asterline’s funnel. Recover 5% independently of the 50% estimate. | Closed — rechecked 2026-12-14 |
| M31 · 02.03 · Route | Generic files and answer did not test the two date sources. | Major — unverified dates could pass. | Aligned three local selections, exercise, guide, worked answer and index. Check 28 June and 15 August remain unconfirmed. | Closed — rechecked 2026-12-14 |
| M32 · 11.03 · Decision | Completed arithmetic preceded eligibility choice. | Major — target could anchor the estimate. | Added a prediction before weights. Ask why 25% adds zero. | Closed — rechecked 2026-12-14 |
| M32 · 11.04 · AI table | The correction changed the full row and removed the weighted entry without an explicit bridge. | Major — unclear which amount to reverse. | Retain ₹40,000 and subtract ₹80,000 and ₹25,000 from ₹2,05,000. | Closed — rechecked 2026-12-14 |
| M32 · 11.04 · Timing | The later order obscured the intermediate delay. | Major — missing version. | Recover the delay-only ₹60,000 before adding OP-109. | Closed — rechecked 2026-12-14 |
| M32 · 11.04 · Store | All retail examples used recorded results. | Major — forward assumptions untested. | Retry the practice month and obtain ₹1,13,400. | Closed — rechecked 2026-12-14 |
| M32 · 02.03 · Evidence | Generic route lacked a focused probability challenge. | Major — seller date could pass as buyer evidence. | Check all three local selections and answer against OP-107’s draft and unverified decision path. | Closed — rechecked 2026-12-14 |
| M33 · 11.05 · Preserve three views | Only the completed historical figures were supplied. | Major — independent timing judgment untested. | Save 3 and 18 June before opening 30 June. | Closed — rechecked 2026-12-14 |
| M33 · 11.06 · Recommend one review change | Visible example preceded any new outcome. | Major — answer could be copied. | Fold recommendation and separate the new win. Trace +₹5,000 from revision. | Closed — rechecked 2026-12-14 |
| M33 · 02.03 · Separate then from later | No dated challenge to hindsight. | Major — unknown dates could be invented. | Identify 18 June as first supported practice delay and keep historical dates unknown. | Closed — rechecked 2026-12-14 |
| M33 · Worked answers · M33 | Generic instruction omitted sign and historical boundary. | Major — wrong baseline could pass. | Recompute both signed errors and exclude OP-109 and capstone outcomes. | Closed — rechecked 2026-12-14 |
| M32 · 00.00 · 02.03 | The index lacked a module-labelled question for 02.03. | Polish — the learner had to search for the revision prompt. | Added a question per position. Open the M32 questions from the index and match each Recall and transfer heading to the ordered topic list above. | Closed · 2026-12-15 |
| M33 · 00.00 · 02.03 | The index lacked a module-labelled question for 02.03. | Polish — the learner had to search for the revision prompt. | Added a question per position. Open the M33 questions from the index and match each Recall and transfer heading to the ordered topic list above. | Closed · 2026-12-15 |


[[Sales - Module Review 10|← Previous subject]] · [[Sales - Module Review Plan|All modules]] · [[Sales - Module Review 12|Next subject →]]
