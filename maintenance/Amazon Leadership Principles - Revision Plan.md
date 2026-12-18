# Amazon Leadership Principles — revision plan

**After review.** See the [resolution report](<Amazon Leadership Principles - Resolution Report.md>) for the current lessons, story comparisons and verification. The design below records the initial edition.

**Generation status · 18 December 2026.** The complete 25 note course has been generated in the library and registered for course navigation. It includes 16 principle lessons, six original prompts per lesson, 32 mixed prompts, eight recurring fictional stories and learner revision routes. This file records the course design and generation approach.

**Purpose.** Help a software engineer hear an unfamiliar behavioral question, choose a relevant experience, explain a decision in their own words and defend it under follow-up questions. The learner should also be able to revise the meaning of any principle in under a minute.

**Audience.** Cover SDE 1, 2 and 3 in one course. Use SDE 2 for the main worked examples. The interview agent and skill can reuse the material through descriptive headings, self-contained prompts and separate review sections. The learner sets the order and depth of the course.

**Teaching approach.** Revisit a small set of complete fictional stories across the 16 principles. Let the learner hear how a different question changes the opening, the decision worth explaining and the evidence to finish with. The facts stay fixed. Also teach when to switch stories.

## How a candidate will use the notes

| When | Where to start | What the learner should produce |
| --- | --- | --- |
| Learning for the first time | Start Here, then the three preparation lessons | A private list of real decisions, setbacks and changes of mind |
| Studying a principle | Read its definition, then attempt the opening question before the example | A story choice and the specific decision that makes it relevant |
| Practising the same experience twice | Use the story index to find two questions about one event | Two spoken answers with different emphasis and consistent facts |
| Rehearsing aloud | Pick an unlabelled question, answer it, then open the separate review | A first answer, a response to a difficult follow-up and one concrete revision |
| Revising before the interview | Scan the one-page review, then revisit weak areas | A memory cue for each principle, an example to draw from and any gaps still worth rehearsing |

## Proposed notes

Keep the Markdown in `Revision Library/Amazon Leadership Principles/`. Use the library's numbered titles and meaningful links. The proposed 25 notes serve four purposes.

| Numbers | Contents |
| --- | --- |
| 00.00–00.01 | **Reading Index** with all 16 names and a story index linking every telling, plus **Start Here** with first-study, rehearsal and last-minute routes |
| 01.01–01.03 | **Find your stories**, **Tell a decision using STAR**, **Handle follow-ups, mistakes and uncertain results** |
| 02.01–02.16 | One lesson for each principle in the order below |
| 03.01–03.04 | **One story, different questions**, **Mixed questions**, **Review your attempt**, **Last-minute revision** |

In 01.01, build on the [Behavioral Story Bank](<../Revision Library/Interview Preparation/01.01 - Interview Preparation - Behavioral Story Bank.md>) and [Project Walkthrough](<../Revision Library/Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>). Include a blank private worksheet with a story nickname, decision, alternative, personal action, outcome, limits, lesson, suitable questions and a backup example. A project can contain several different decisions. Ask the learner to identify which one answers the question.

In 01.02, demonstrate Situation, Task, Action and Result by turning rough project notes into two natural spoken answers to different questions. Keep the setup short. Make time for the rejected option, the people involved and the reason for the choice. Show what to save for a follow-up.

In 01.03, rehearse a missed goal, a disagreement the learner lost and an outcome with no reliable metric. Explain how to distinguish measured results, observed changes and inferences. Give an example of admitting uncertainty and naming the evidence that would settle it.

## Shared stories for the first draft

Start with eight stories. This is a proposed teaching set. Candidates should build their own selection from real experiences, with alternatives for questions that ask for a different decision.

| Fictional story | First telling | Another telling of the same events |
| --- | --- | --- |
| **Missing exports after a handoff** | **Ownership** · Pick up an unclaimed recovery task and equip the receiving team to handle it next time. | **Deliver Results** · Defer planned work, restore three missing exports and verify that customers can download them. |
| **The refresh button customers asked for** | **Customer Obsession** · Observe customers retrying a submission because they cannot tell if it was accepted. | **Invent and Simplify** · Reuse the existing receipt to show submission status and remove a manual check. |
| **The renewal dashboard that stayed green** | **Dive Deep** · Reconcile support cases with logs and discover that successful retries hide failed first attempts. | **Are Right, A Lot** · Invite a colleague to challenge the initial network diagnosis and change course when the evidence contradicts it. |
| **A rollout I wanted to postpone** | **Have Backbone; Disagree and Commit** · Argue for a delay, hear the case for a limited release and help carry out the agreed plan. | **Bias for Action** · Decide which exposure is reversible, choose a small first group and define when to roll back. |
| **The teammate who never got to lead** | **Hire and Develop the Best** · Replace ineffective shadowing with coached practice until a teammate leads a release independently. | **Strive to be Earth’s Best Employer** · Notice how meeting times exclude some colleagues and change how the team assigns opportunities. |
| **The migration deadline I missed** | **Earn Trust** · Admit a late warning, explain the impact and rebuild confidence with verifiable progress updates. | **Insist on the Highest Standards** · Stop an incomplete migration and add a reconciliation check that catches the same defect on a later run. **Ownership** can also use this story for a broken commitment. |
| **A build farm at its spending limit** | **Learn and Be Curious** · Learn to profile build jobs after the first optimization fails, then test the new explanation. | **Frugality** · Remove duplicate work and compare cost, build time and reliability before asking for more capacity. |
| **Reminders that followed a reassigned number** | **Success and Scale Bring Broad Responsibility** · Account for people receiving unwanted reminders meant for a previous phone owner. | **Think Big** · Turn a local fix into a shared approach to contact preferences and persuade a second team to try it. |

Each story has one home in its first lesson. Record the timeline, people, constraints, alternatives, personal actions, others' contributions, outcome and unknowns there. Write a complete spoken answer in each linked lesson so someone revising just one principle can follow it. Link both ways. A second telling may omit incidental details. It must preserve who did what, what was known at the time, the outcome and any caveat that changes the conclusion.

In 03.01, compare the openings, decisions and results side by side. Add a third question where the story falls short and link to a better choice. Reverse the exercise too. Give two different questions about one principle and ask the learner to choose between stories. For Ownership, compare the handoff with the missed migration commitment.

## What each principle lesson must teach

1. **Meaning at a glance.** Give the official name, link to Amazon's definition, explain it accurately in plain language and add a one-line memory cue. Explain a common misreading with a concrete counterexample.
2. **Recognize the decision.** Pair a convincing action with a warning sign and a question that resolves the ambiguity. Explain when reasonable engineers might choose differently and which detail separates this principle from a nearby one.
3. **Choose an experience.** Group questions by the decision they ask about. For each group, give an original question, a short example of a fitting story and one reason an impressive story might miss the question. Let the learner choose before showing the guidance.
4. **Work through an answer.** Use the shared SDE 2 story that fits the question. Show a weak attempt, then a complete spoken answer. Link to another telling and explain which detail moved to the foreground, what could be left for follow-up and why. For a different question pattern, identify the decision that would justify switching stories.
5. **Defend the answer.** Give follow-ups tied to actual claims in the example. Explain what a credible response would establish, where to admit a gap and what a different outcome would change. Include a failure or an uncomfortable trade-off.
6. **Adjust for experience.** Give SDE 1 and SDE 3 variations that change the scope of the decision. Identify which details a learner would need to supply from real experience.
7. **Recall without reading.** Close with a new question, a brief self-check and a link to a related principle. Keep prompts separate from explanations so the learner can practise before reading ahead.

## Coverage and teaching emphasis

Follow [Amazon's public Leadership Principles](https://atoz.amazon/en-us/discover/leadership-principles) for names and meaning. These are proposed teaching questions. Each row names one important distinction to preserve when expanding the lesson.

| Lesson | Principle | What the learner should be able to explain |
| --- | --- | --- |
| 02.01 | Customer Obsession | When did understanding the customer's problem change what you built or declined to build? |
| 02.02 | Ownership | How did you keep an outcome from falling between teams, and when could you safely step away? |
| 02.03 | Invent and Simplify | Whose work became simpler, and where did the complexity go? |
| 02.04 | Are Right, A Lot | What did you do to find evidence against your preferred option? How did it affect your judgment? |
| 02.05 | Learn and Be Curious | Where did you apply something you had to learn, and how did it change your approach? |
| 02.06 | Hire and Develop the Best | What could another engineer do independently after your coaching? What did you adjust when it failed? |
| 02.07 | Insist on the Highest Standards | How did a defect change the checks used for later releases? |
| 02.08 | Think Big | How did you persuade others to pursue a larger opportunity and test the first step? |
| 02.09 | Bias for Action | What was the cost of waiting, what could you undo and what would have made you stop? |
| 02.10 | Frugality | Where did you remove waste, and what quality or maintenance cost did you check afterward? |
| 02.11 | Earn Trust | How did you communicate an uncomfortable fact and follow through on what you promised? |
| 02.12 | Dive Deep | Which observation contradicted the headline metric, and how did you test competing explanations? |
| 02.13 | Have Backbone; Disagree and Commit | What argument did you make before the decision, and how did you support the chosen direction afterward? |
| 02.14 | Deliver Results | Facing a setback, what did you change while protecting the customer's essential outcome and quality? |
| 02.15 | Strive to be Earth’s Best Employer | What did you change so a colleague could participate, grow or work more safely? |
| 02.16 | Success and Scale Bring Broad Responsibility | Who else bore a cost as usage grew, and how did you respond once you understood it? |

## Pilot · Missing exports after a handoff

### First telling · Ownership

**Working definition.** Take responsibility for the long-term outcome, including work that crosses team boundaries. Make it possible for the next owner to succeed.

**Memory cue.** When my task ended, what still needed an owner?

**Try first.** Describe a time a handoff looked complete on paper, but someone still needed your help. How did you decide whether to get involved again?

**Fictional SDE 2 example.** A first attempt might be “After the handoff, customers reported missing files. I stepped in and we fixed it.” The listener still has to guess who made the decision, what it cost and whether the handoff ever worked.

> A week after we transferred exports to the Reporting team, Support sent me three tickets. Each export said “complete,” but the customer had no file. Reporting had an engineer investigating the bug. Neither team had picked up the job of restoring the missing files.
>
> I still knew the recovery procedure, so I offered to restore those exports while their engineer worked on the bug. My lead and I agreed to move a dashboard change back one day. I checked the three export IDs against storage, reran the missing jobs and asked Support to confirm that the customers could download their files.
>
> Support confirmed all three downloads. I realized the recovery steps were still in my personal notes. I put them in the team runbook and watched the next on-call engineer recover a test export without my help. I'd include that drill before handing over another service.

### Second telling · Deliver Results

**Try first.** Tell me about a time an unexpected customer problem competed with planned work. What did you deliver?

**Same fictional SDE 2 experience.** Try answering from memory before reading this version.

> I was due to work on a dashboard change when Support flagged three exports that customers couldn't download. Reporting had just taken over exports and was investigating why the jobs showed “complete.” My immediate goal was to get the files to the customers.
>
> I knew how to recover the files, so I offered to do that while Reporting investigated. My lead and I agreed to push the dashboard change back a day. I checked each export ID against storage and reran the missing jobs.
>
> The jobs had already reported success once, so I asked Support to check whether the customers could actually download their files. They confirmed all three downloads. That was the result I could stand behind.

### Compare the two answers

| Listen for | Ownership | Deliver Results |
| --- | --- | --- |
| Opening | The handoff left a responsibility unclaimed. | Two pieces of work competed for time. |
| Key decision | Take on recovery while the receiving team investigates, then make recovery transferable. | Agree on a one-day delay to planned work so recovery can proceed in parallel. |
| Closing evidence | The next on-call engineer recovered a test export independently. | Support confirmed that the customers could download all three files. |
| Keep for follow-up | Why was the dashboard change safe to defer? | How would the next engineer recover a file without you? |

**Where the story runs out.** For a question about disproving your own diagnosis, try the renewal dashboard story. Reporting owned the export investigation. For a question about missing a promise, try the migration story. Agreeing to reschedule work does not establish a broken commitment, and the example leaves the dashboard's eventual delivery date unknown.

**Grill the claim.** Ask one question at a time. A credible answer can acknowledge a limit.

| Follow-up | What the learner should notice |
| --- | --- |
| Why was your intervention worth a day's delay? | Compare the customer impact with the deferred work. The example gives the cost but leaves the urgency of each option open. |
| What did the receiving team own? | The investigation belonged to Reporting. The speaker handled recovery and made the procedure transferable. |
| How do you know it never happened again? | The downloads establish recovery. The drill establishes that a colleague could repeat the procedure. Neither establishes prevention. |
| Would this be your strongest example of Dive Deep? | The speaker checked which files were missing. The story gives no evidence that they investigated the cause of the false status. Choose another decision or another story if that work belonged to someone else. |

Teach other Ownership patterns separately. A missed commitment calls for the moment the risk became clear and how the candidate communicated it. A long-term investment calls for the short-term benefit they gave up and what later justified the choice. Helping a peer calls for a clear account of what the peer retained responsibility for.

### How the same lesson changes with experience

| Practice level | Plausible decision to explore | Follow-up to rehearse |
| --- | --- | --- |
| SDE 1 | An intern notices that a teammate cannot reproduce a successful test and improves the setup instructions. | How did you check that the other person could now run the test without you? |
| SDE 2 | The engineer in the example balances recovery work with another commitment and completes a handoff. | Which trade-off did you recommend, and who agreed to it? |
| SDE 3 | After repeated gaps across services, a senior engineer works with service owners to agree on recovery responsibilities and test them. | Where did another team object, what changed in your proposal and how did you check adoption after you stepped away? |

These are practice examples. Use the candidate's actual scope and the job description. Amazon's [SDE II preparation guide](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/software-development-engineer-ii) discusses software ownership, trade-offs and mentoring. Its [senior SDE guide](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/software-development-engineer-iii) discusses technical leadership and system-wide design. Neither establishes a required story size or a scoring formula.

## Generation and review sequence

1. **Map the question patterns privately.** Review the 127 numbered items in the supplied reference. Separate the 21 explicitly marked for managers. For each of the other 106, identify the decision and evidence a learner would need. Group related questions into distinct patterns and represent them with original practice questions. Preserve useful peer coaching, influence and mentoring examples for individual contributors.
2. **Build shared stories and paired principle lessons.** Establish each fictional story's facts once, then draft its linked tellings together. If an answer needs a new metric, responsibility or team decision to fit the question, change the pairing. The course uses eight recurring experiences.
3. **Write the foundations and principle lessons.** Use public definitions, original explanations and an answer example that remains consistent with its paired telling. Include pattern questions, follow-ups, evidence limits and scope variations for each level.
4. **Build independent practice and revision.** Write fresh prompts without principle labels or hints. Include questions with more than one defensible reading, then explain the evidence needed for each. Finish the index, study routes and rapid revision sheet.
5. **Check the learner experience.** Follow the links from Start Here and each principle. Check all 16 definitions against the public source. Read each story's versions side by side for contradictions or changes in credit, chronology and evidence. Confirm every fictional example is labelled and each SDE 1 or 3 variation is clearly a separate example.

**Final rehearsal.** Close the notes. Choose a fresh prompt, tell the story aloud and answer a skeptical follow-up. Then change the question slightly. If the same story still fits, point to the exact decision that makes it work. If it no longer fits, switch stories. Use the review to identify the first detail that was missing and try again.

Keep the confidential reference and completed personal stories outside publicly shared material. The registered course publishes the original notes. Publish only original questions and examples, blank worksheets and clearly attributed public guidance. The existing practice-interview skill has not been modified to offer Amazon interview rounds.
