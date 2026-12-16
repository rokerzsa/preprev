# 14 · Sales Operations and Enablement

[[Sales - Beginner Walkthrough|Beginner walkthrough]] · [[14.00 - Sales - Sales Operations and Enablement|Subject overview]] · [[Sales - Engagement 14|Engagement review]]

**Simulated first pass** · The first answers below illustrate possible reasoning. P1 means a likely wrong decision or blocked task. P2 means a likely hesitation. P3 means attention may drift.

## M40 · Designing and Improving Sales Processes

[[00.04 - Sales - Syllabus#M40 · Designing and Improving Sales Processes|Module task]] · **Putting it together** — I can map the timestamps and still pass the wrong lead to the next team. Keep the handoff decision, repair status, buyer-response clock and stop state separate.

### 14.01 · Sales process and handoff design

**P2 · Confusion** · [[14.01 - Sales - Sales process and handoff design#Try it · Walk the handoff and freeze the clock|Try it · Walk the handoff and freeze the clock]]

*First attempt* — “P-02 is accepted because it is a referral; P-03 is a poor lead because it came from a directory. I made new IDs and swapped 24 and 26 so E-2 made sense.”

**Where I hesitate** — Permission, qualification and routing status look like the same decision. P-02’s one permitted introduction does not prove a qualified opportunity; P-03’s old source does not prove poor fit. E-2’s 24 h/26 h history also looks like a typo I am expected to repair.

**Change to try** — Keep P-02’s and P-03’s source IDs and permissions separate. Let me mark E-2’s broken sequence without changing either timestamp, then name the reason code, repair owner and evidence needed.

**Implemented** — Add the saved M09 route decisions: P-02 permits only one introduction, P-03 stays no-contact, and neither enters the H-batch denominator. The shared-record table and return codes preserve IDs; E-2’s source timestamps remain unchanged.

**Recheck** — Check that P-02 is not called a qualified opportunity, P-03 is not contacted or counted as an eligible reply, and no new IDs are created. E-2’s timestamps stay as supplied; report only independently supported elapsed times.

### 14.02 · Routing rules and service response

**P1 · Explanation** · [[14.02 - Sales - Routing rules and service response#Define the two service measures|Define the two service measures]]

*First attempt* — “I used the half-hour assignment to mark the two-hour target met, then put all six records in the response denominator.”

**Where I hesitate** — Assignment, accept-or-return decision and customer reply use different endpoints. A stop and a pending route also do not belong in the same denominator.

**Change to try** — Draw intake → assignment → decision and a separate intake → permitted reply arrow. At cutoff, sort accepted, coded returns, pending and suppressed before calculating either rate.

**Implemented** — Show the three endpoints separately and add a six-record cutoff ledger with a folded calculation and stop-state explanation.

**Recheck** — Check that E-1 assignment delay is 0.5 hours and its decision time is unknown; the 4-hour reply meets only the response clock. In the distinct practice batch, recover 4/5 on-time decisions and 1/5 eligible replies; keep the stopped record separate.

## M41 · Using CRM, Data and Automation

[[00.04 - Sales - Syllabus#M41 · Using CRM, Data and Automation|Module task]] · **Putting it together** — The Northwind correction and Asterline automation are different jobs. Give each a separate miniature record; keep the buyer instruction’s source date apart from your correction time, then show what could still run and what the queue report cannot prove.

### 14.03 · CRM records and data quality

**P2 · Confusion** · [[14.03 - Sales - CRM records and data quality#Try it · Make a dated correction log and queue report|Try it · Make a dated correction log and queue report]]

*First attempt* — “I waited for a merge decision before stopping either message.”

**Where I hesitate** — Uncertain identity can look like a reason to delay every correction, even when both risky tasks need to be held now. I can also mistake the date on a buyer source for the time I changed the record, or read “cancelled” as proof nothing was delivered.

**Change to try** — Split the log into immediate stops and facts awaiting review. Give source date and simulated correction time separate fields, require one task status for each copy, and state that delivery remains unknown.

**Implemented** — Preserve the existing correction log’s immediate task stops and facts awaiting identity/owner review.

**Recheck** — Check that both promotions are suppressed immediately while merge and ownership remain under human review; the report shows 2 open tasks → 0 and two cancellations, with delivery unknown.

### 14.04 · Automation and AI safeguards in sales workflows

**P2 · Explanation** · [[14.04 - Sales - Automation and AI safeguards in sales workflows#Try it · Freeze the workflow before it runs|Try it · Freeze the workflow before it runs]]

*First attempt* — “I fixed the AI summary. I assumed the scheduled task disappeared.”

**Where I hesitate** — The workflow has already produced a separate action. Reading the chain does not show which copies persist after a correction.

**Change to try** — Give me a before-and-after queue preview and ask which action survives editing the stage alone.

**Implemented** — Add a four-field queue preview for purpose, permission, channel and buyer-confirmed date before revealing the check.

**Recheck** — Check that the promotional task is removed and unknown channel or AI relative date does not create permission.

### 03.06 · Customer contact preferences · Revisit in M41

**P2 · Confusion** · [[14.04 - Sales - Automation and AI safeguards in sales workflows#03.06 revisit · Read one queued action from the buyer’s side|03.06 revisit · Read one queued action from the buyer’s side]] · [[03.06 - Sales - Customer contact preferences|Shared lesson]]

*First attempt* — “I treated “next Tuesday” as the agreed send date.”

**Where I hesitate** — The AI supplies a relative date. The source describes a contact limit and leaves the channel for that proposed update unclear.

**Change to try** — Underline the buyer’s words on purpose, date and channel. Mark each missing field unknown and decide whether anything may run.

## M42 · Enabling Sales Teams

[[00.04 - Sales - Syllabus#M42 · Enabling Sales Teams|Module task]] · **Putting it together** — A guide can look clear to its author because the author knows the answers. Separate the reader’s first response from the observer’s expected answer, then use a failed escalation to choose a focused coaching retry.

**Implemented** — Add source-first blanks for purpose, channel and date before opening the queued-action review.

**Recheck** — Check that the buyer’s stop applies to promotion, channel/date remain unknown, and no queued task runs.

### 14.05 · Sales training and practical guidance

**P2 · Explanation** · [[14.05 - Sales - Sales training and practical guidance#Try it · Mark the reader’s first stop|Try it · Mark the reader’s first stop]]

*First attempt* — “I explained the guide when my reader hesitated.”

**Where I hesitate** — The exercise asks for a first stop. A beginner acting as trainer may treat helping immediately as success.

**Change to try** — Give the observer two blanks, the last line read unaided and the question asked. For solo practice, flag assumed hesitation as simulated.

**Implemented** — Add an observer record for last unaided line, first question, any hint, and the reader response.

**Recheck** — Check that a solo learner labels simulated hesitation and does not report it as an observed reader result.

### 14.06 · Testing enablement and escalation

**P1 · Interest** · [[14.06 - Sales - Testing enablement and escalation#Turn a failed escalation into one coaching action|Turn a failed escalation into one coaching action]]

*First attempt* — “I’d already seen the surprise question and the expected answer.”

**Where I hesitate** — The opening table reveals the edition and single sign-on question before the later surprise exercise. This compromises solo practice.

**Change to try** — Move the expected-use table behind a fold. Show the second enquiry only after saving the first reply and keep the answer key separate.

**Implemented** — Move the expected-use table into a collapsed answer key and ask the learner to save both responses first.

**Recheck** — Check that an unfamiliar edition question is escalated to an authorized product or security owner without an unsupported yes/no. Use a failed route for one focused coaching behavior and retry it with a fresh question.
