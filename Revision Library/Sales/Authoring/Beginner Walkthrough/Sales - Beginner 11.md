# 11 · Sales Pipeline and Forecasting

[[Sales - Beginner Walkthrough|Beginner walkthrough]] · [[11.00 - Sales - Sales Pipeline and Forecasting|Subject overview]] · [[Sales - Engagement 11|Engagement review]]

**Simulated first pass** · The first answers below illustrate possible reasoning. P1 means a likely wrong decision or blocked task. P2 means a likely hesitation. P3 means attention may drift.

## M31 · Building and Maintaining a Sales Pipeline

[[00.04 - Sales - Syllabus#M31 · Building and Maintaining a Sales Pipeline|Module task]] · **Putting it together** — I can clean the table but accidentally use later information. Freeze the source view first; practise dates on the separate LAB card and reveal case outcomes only in M32.

### 11.01 · Pipeline records and stages

**P2 · Explanation** · [[11.01 - Sales - Pipeline records and stages#Opening pipeline headline · Can you defend ₹1,60,000?|Opening pipeline headline · Can you defend ₹1,60,000?]]

*First attempt* — “If both rows are real the forecast is ₹1,60,000.”

**Where I hesitate** — The opening uses full proposal value, while later work uses weighted value. A beginner may carry one total into both columns.

**Change to try** — Label the first total “value of distinct proposals”. Leave a separate forecast column blank until M32.

**Implemented** — Label the initial figure as distinct proposal value and defer weighted forecast until M32.

**Recheck** — Check that a learner does not treat two rows as two deals without evidence, and keeps proposal value separate from weighted forecast.

**P2 · Confusion** · [[11.01 - Sales - Pipeline records and stages#Practice-only stage-age card · Dates through 15 June|Stage-age card]]

*First attempt* — “The last email is dated 17 June, so I’ll use it to calculate age in the 15 June snapshot.”

**Where I hesitate** — The later message was not available at the first cutoff, and it may not be the date the current stage began.

**Change to try** — Save the 15 June version. Calculate only from a supported stage-entry date at or before that cutoff. If either date is unknown, write “not calculable.”

**Implemented** — A separate LAB card supplies stage-entry dates and a 15 June snapshot; the later buyer update is dated 17 June and remains a new version.

**Recheck** — Calculate 13/3/1 elapsed days for LAB-01–03 at the original snapshot. Do not backfill 17 June into the first view; OP-102’s stage-entry timestamp remains unknown.

### 11.02 · Timing, duplicates and delays

**P2 · Confusion** · [[11.02 - Sales - Timing, duplicates and delays#Opening pipeline triage · Merge, retain or delay?|Opening pipeline triage · Merge, retain or delay?]]

*First attempt* — “I merged Northwind because that worked for Asterline.”

**Where I hesitate** — The cards switch from repeated deals to same-name contacts. Evidence of identity for one type does not settle the other.

**Change to try** — Have me label the object first, then cite the confirming source or leave the pair separate with a reviewer.

**Implemented** — Add separate prompts for current opportunity status and Q2 inclusion, with the buyer’s Q3 review kept conditional.

**Recheck** — Check that OP-105 stays open, is excluded only from Q2, and the 15 August date is not presented as buyer-confirmed.

### 02.03 · Facts, evidence and assumptions · Revisit in M31

**P2 · Confusion** · [[11.02 - Sales - Timing, duplicates and delays#M31 reviewer challenge · Cite the Q2 exclusion|M31 reviewer challenge · Cite the Q2 exclusion]] · [[02.03 - Sales - Facts, evidence and assumptions|Shared lesson]]

*First attempt* — “I closed OP-105 to take it out of Q2.”

**Where I hesitate** — Exclusion sounds permanent. The evidence concerns the quarter of review, leaving the opportunity open.

**Change to try** — Ask for a two-field reply, open status and Q2 inclusion. Ask what a Q3 review actually commits the buyer to.

## M32 · Forecasting Sales

[[00.04 - Sales - Syllabus#M32 · Forecasting Sales|Module task]] · **Putting it together** — I can multiply a probability and get a number without checking its unit or the group behind it. Ask whether I mean rupees, expected deals or actual wins before I compare anything.

**Implemented** — Added a required frozen cohort after the Q2 baseline and a separate count/value table. The prompt asks for a prediction before revealing six wins, four slips and ten losses.

**Recheck** — Check that I can say “10 expected wins, 6 in-period wins, 4 slipped, 10 lost,” keep slips separate from losses and leave OP-102 at its supplied 50% estimate.

### 11.03 · Forecast inputs and method

**P1 · Confusion** · [[11.03 - Sales - Forecast inputs and method#Opening eligibility challenge · OP-102 or OP-107?|Opening eligibility challenge · OP-102 or OP-107?]]

*First attempt* — “I picked OP-107 because it has an actual day in June.”

**Where I hesitate** — Both deals have missing buyer evidence. The source also exposes eligibility and exclusion fields even when I cover the probability.

**Change to try** — Give a two-row extract with the case inclusion rule and buyer evidence only. Reveal the management decision separately from the weights.

**Implemented** — Add a two-row eligibility table for buyer evidence and a seller-date caveat before revealing management weights.

**Recheck** — Check that decision-period and authority evidence support inclusion and that the 25% seller-entered estimate does not decide eligibility.

**P2 · Confusion** · [[11.03 - Sales - Forecast inputs and method#Required small historical check · Did the group meet its forecast?|Required small historical check]]

*First attempt* — “The 20 deals were 50%, so exactly ten should win. The other ten are losses.”

**Where I hesitate** — A probability gives an expectation across a group. It does not promise the exact count, and four cases only slipped beyond the period.

**Change to try** — Have me fill expected wins first. Then reveal the three outcomes and make me label the period and denominator.

**Recheck** — Say ten expected, six of 20 in-period wins, four slips and ten losses. Do not relabel a slip as a loss or apply the 30% result to OP-102.

### 11.04 · Targets and uncertain forecasts

**P2 · Explanation** · [[11.04 - Sales - Targets and uncertain forecasts#Audit the AI double count|Audit the AI double count]]

*First attempt* — “I removed the smaller duplicate and kept the ₹80,000 row.”

**Where I hesitate** — The smaller row looks redundant until I understand why the forecast needs the weighted contribution.

**Change to try** — Ask me to rebuild the expected row from amount and weight before deleting anything. Reconcile the change from ₹2,05,000 in two steps.

**Implemented** — Fold the AI correction behind a blank reconciliation table and explain the duplicate and setup removals in two steps.

**Recheck** — Check that the learner calculates OP-102 at ₹40,000 once and reaches ₹1,00,000 without counting setup.

**P2 · Confusion** · [[11.04 - Sales - Targets and uncertain forecasts#Keep expected value and expected wins in separate columns|Expected value and expected wins]]

*First attempt* — “50% means ₹40,000 and half a deal, so the target is almost met.”

**Where I hesitate** — The same probability produces a rupee estimate on one deal and a count expectation across many comparable deals. A forecast total cannot be compared with an expected count.

**Change to try** — Put a unit label beside each calculation before adding rows.

**Recheck** — Keep ₹40,000 expected value, 0.50 expected OP-102 wins and the ₹1,00,000 total in separate fields.

### 02.03 · Facts, evidence and assumptions · Revisit in M32

**P2 · Confusion** · [[11.04 - Sales - Targets and uncertain forecasts#M32 reviewer challenge · What supports OP-107’s date?|M32 reviewer challenge · What supports OP-107’s date?]] · [[02.03 - Sales - Facts, evidence and assumptions|Shared lesson]]

*First attempt* — “I used 25% because management supplied it.”

**Where I hesitate** — Source credibility and eligibility feel like the same decision. An estimate can exist for a row outside this forecast.

**Change to try** — Have me label the author of the June date, the author of the weight and the missing buyer evidence separately.

## M33 · Reviewing Pipeline Health and Forecast Accuracy

[[00.04 - Sales - Syllabus#M33 · Reviewing Pipeline Health and Forecast Accuracy|Module task]] · **Putting it together** — The Asterline error is in rupees; CAL-20 counts wins, slips and losses and shows the same cohort grouped in several ways; the June and July exercises have their own dates. Keep their columns and decisions separate.

**Implemented** — Added CAL-20 profile cells and one-field summaries, then a candidate 30% test on CAL-HO20 after the original forecast error and the dated June practice.

**Recheck** — Check that I calculate the cohort gap without assigning 0% from 0/5, avoid treating the same 20 deals as new evidence when grouped in another way, compare six versus seven wins on the holdout, and keep a closer result labelled as one small test.

### 11.05 · Forecast accuracy over time

**P2 · Explanation** · [[11.05 - Sales - Forecast accuracy over time#Predict before opening the exhibit|Predict before opening the exhibit]]

*First attempt* — “I chose the closer forecast but got the sign backwards.”

**Where I hesitate** — The direction of error depends on subtraction order. The learner must also distinguish a reconstruction from a dated saved revision.

**Change to try** — Give a small example using actual minus original and a sentence for a negative result. Mark the reconstructed column explicitly.

**Implemented** — Add an unrelated signed-error example showing actual minus forecast and what a negative result means.

**Recheck** — Check that the learner reads −₹3,000 as a forecast ₹3,000 above actual, and reports absolute error without direction.

**P2 · Confusion** · [[11.05 - Sales - Forecast accuracy over time#Required CAL-20 review · Compare the small profile cells|Required CAL-20 review]]

*First attempt* — “Rep B’s retail group had no wins, so the rate must be zero.”

**Where I hesitate** — There are only five records in that cell; one moved to Q3. Several profile fields also differ between cells.

**Change to try** — Keep the denominator and all three outcomes beside the rate. Ask what additional matched periods would be needed before changing a weight.

**Recheck** — State 0 wins, 1 slip and 4 losses from 5 at 50%; do not infer a 0% probability or a seller cause from this cell.

**P2 · Confusion** · [[11.05 - Sales - Forecast accuracy over time#CAL-20 by one field · Four descriptive cuts|CAL-20 by one field]]

*First attempt* — “Rep A’s rate is 40% and Rep B’s is 20%, so Rep A must be better.”

**Where I hesitate** — The same deals appear again in the segment, amount and age cuts. Most groups have five records, and Rep A and Rep B have different profile mixes.

**Change to try** — Read each cut as a separate description of the same cohort. Name the denominator and outcomes, then ask what else would need to match before explaining a difference.

**Recheck** — Report 4/10 versus 2/10 as observed results only. Do not add the tables together or attribute the gap to seller performance.

### 11.06 · Forecast revision from evidence

**P3 · Interest** · [[11.06 - Sales - Forecast revision from evidence#Opening error diagnosis · Timing, value or outcome?|Opening error diagnosis · Timing, value or outcome?]]

*First attempt* — “I said “timing” because the question already says the deal moved.”

**Where I hesitate** — The opening names the cause before asking me to diagnose it.

**Change to try** — Show only the two totals first. Ask which evidence would distinguish a delay, price change or lost order, then reveal the buyer update.

**Implemented** — Replace the prefilled diagnosis with a blank evidence table for timing, value and outcome causes.

**Recheck** — Check that the learner asks what evidence distinguishes each cause before using the later buyer update.

**P2 · Confusion** · [[11.06 - Sales - Forecast revision from evidence#Holdout test · Keep 30% as a candidate|CAL-HO20 holdout test]]

*First attempt* — “30% was closer than 50%, so we should use it for all these deals now.”

**Where I hesitate** — The candidate predicts six and the holdout records seven, but the group is small and only five records sit in each profile cell.

**Change to try** — Compare both predictions against the same saved cohort, write the difference in wins and percentage points, then list what further evidence would be needed to adopt a new rule.

**Implemented** — Added the unseen 20-deal CAL-HO20, with the same profile mix and a folded 7/20 outcome after the 30% and 50% predictions.

**Recheck** — Keep 30% as a test; report 35% observed, +1 win/+5 percentage points against 30%, and three fewer than the 50% expectation. Do not adopt from one period.

### 02.03 · Facts, evidence and assumptions · Revisit in M33

**P2 · Confusion** · [[11.06 - Sales - Forecast revision from evidence#M33 hindsight challenge · What was knowable by 3 June?|M33 hindsight challenge · What was knowable by 3 June?]] · [[02.03 - Sales - Facts, evidence and assumptions|Shared lesson]]

*First attempt* — “I backdated the delay to 3 June because it sounds predictable now.”

**Where I hesitate** — A later fact and a risk visible earlier can produce the same explanation in hindsight.

**Change to try** — Give me two dated envelopes. Write what was knowable on 3 June before opening 18 June and quote the first evidence of delay.

**Implemented** — Frame the dated 3 June and 18 June evidence as separate knowledge snapshots.

**Recheck** — Check that no later delay is backdated into the original and the earliest supported date is identified.

