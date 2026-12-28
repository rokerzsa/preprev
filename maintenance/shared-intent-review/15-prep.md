# 15 · Interview preparation

**Before the edits** · Evidence, line numbers and recommendations describe the original files. The links open today’s notes. See [changes and manual checks](manual-checks.md).

[Overview](README.md#file-review) · [Findings](findings.md) · [Previous course](14-bank.md) · [Next course](16-sql.md)

39 files reviewed · 38 site articles · 1 vault only · 4 used directly in the two directories

**Decision.** Keep the distinction between a cold interview, an assisted drill and a debrief. Thirty-eight pages are public. The coding facilitator guide is deliberately excluded from the site and its partner-only list entry is removed during rendering. Preserve that behavior.

**Fix two endpoints.** The behavioral story bank and project walkthrough have no outgoing note links. Connect them to each other, the leadership story bank and the interview hub. In 12.01, preserve the retrieval and action failure questions and add a complete AI design or release rehearsal. The hub already knows the enterprise case.

Use the same prompt at three experience levels and change the evaluation criteria instead of requiring a fresh architecture for each level. The detailed [scenario review](scenarios.md) maps the 20 interview steps and five AI scenarios.

## Ordered file review

The first column gives review order. File numbers in the links remain unchanged. Each row shows a source line or question to inspect and the result of the applicable checks. A partial route can need another reference even when this file works well. See the [review method](verification.md) for scope.

### Course pages

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 001 | [00.00 - Interview Preparation Index](<../../Revision Library/Interview Preparation/00.00 - Interview Preparation Index.md>)<br>Index or route | L39 · Choose a preparation route | 51 linked notes | Keep the partner-only item out of the web page. The source link is intentional. |
| 002 | [01.01 - Behavioral Story Bank](<../../Revision Library/Interview Preparation/01.01 - Interview Preparation - Behavioral Story Bank.md>)<br>Worksheet | L5 · Choose a story | No link out | Add a route back to the interview index and across to the project walkthrough. |
| 003 | [01.02 - Project Walkthrough](<../../Revision Library/Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)<br>Worksheet | L45 · Changed-constraint follow-up | No link out | Add a return to the index and a route to the leadership story bank. |
| 004 | [02.01 - Java Coding Mock](<../../Revision Library/Interview Preparation/02.01 - Interview Preparation - Java Coding Mock.md>)<br>Rehearsal | L60 · After the attempt | 2 tables | Retain |
| 005 | [02.03 - Practice Interview Skill](<../../Revision Library/Interview Preparation/02.03 - Interview Preparation - Practice Interview Skill.md>)<br>Interview guide | L71 · Choose a round | 3 tables · powershell/sh | Retain |
| 006 | [02.04 - Engineering Practice Scenarios](<../../Revision Library/Interview Preparation/02.04 - Interview Preparation - Engineering Practice Scenarios.md>)<br>Interview guide | L95 · You are considering a move to a team building tools for developers. What makes that change relevant to your experience? | 1 linked notes | Retain |
| 007 | [03.01 - Java Backend Live Screen](<../../Revision Library/Interview Preparation/03.01 - Java Backend Live Screen.md>)<br>Rehearsal | L9 · You own part of the checkout service. A support agent sees two attempts against the same order and asks whether the customer was… | 5 folded | Retain |
| 008 | [03.02 - Java Screen Interviewer Guide](<../../Revision Library/Interview Preparation/03.02 - Java Screen Interviewer Guide.md>)<br>Interview guide | L30 · 26–30 minutes · Close on evidence | 1 table | Retain |
| 009 | [03.03 - Short Technical Screen](<../../Revision Library/Interview Preparation/03.03 - Short Technical Screen.md>)<br>Rehearsal | L16 · Stop at minute 13 and check | 5 folded · 1 table | Retain |
| 010 | [03.04 - Order History Screen](<../../Revision Library/Interview Preparation/03.04 - Order History Screen.md>)<br>Rehearsal | L5 · Minutes 0–3. A customer opens order history and sees fewer orders than expected. What would you establish first? | 5 folded | Retain |
| 011 | [04.01 - Review an Interview Attempt](<../../Revision Library/Interview Preparation/04.01 - Review an Interview Attempt.md>)<br>Interview guide | L7 · Record one attempt in two minutes | 3 tables | Retain |
| 012 | [04.02 - Five Revision Sessions](<../../Revision Library/Interview Preparation/04.02 - Five Revision Sessions.md>)<br>Rehearsal | L57 · Two devices last saw item 70. One receives items 71 and 72 and crashes before storing them. What should the returning reader see? | 20 folded | Retain |
| 013 | [05.01 - Recruiter and Resume Screens](<../../Revision Library/Interview Preparation/05.01 - Recruiter and Resume Screens.md>)<br>Rehearsal | L30 · Give the metric's start and end events, sample, environment and missing evidence. What was the original failure share? | 3 folded · 1 table | Retain |
| 014 | [05.02 - Project and Leadership Conversations](<../../Revision Library/Interview Preparation/05.02 - Project and Leadership Conversations.md>)<br>Rehearsal | L7 · One project at three lengths | 5 folded · 1 table | Retain |
| 015 | [06.01 - Live Coding Choices](<../../Revision Library/Interview Preparation/06.01 - Live Coding Choices.md>)<br>Rehearsal | L42 · After the attempt | 13 folded | Retain |
| 016 | [06.02 - Coding Decisions and Checks](<../../Revision Library/Interview Preparation/06.02 - Coding Decisions and Checks.md>)<br>Rehearsal | L119 · Choose the next decision | 1 table · java | Retain |
| 017 | [06.03 - Coding Decision Map](<../../Revision Library/Interview Preparation/06.03 - Coding Decision Map.md>)<br>Index or route | L51 · Choosing another API | 66 linked notes | Retain the entry path. |
| 018 | [06.04 - Coding Changes Under Pressure](<../../Revision Library/Interview Preparation/06.04 - Coding Changes Under Pressure.md>)<br>Rehearsal | L25 · One feed has 4 ready. The other has just emitted 1, pauses and can still produce 2. Can you emit 4? | 7 folded · python | Retain |
| 019 | [07.01 - Follow a Java Request](<../../Revision Library/Interview Preparation/07.01 - Follow a Java Request.md>)<br>Rehearsal | L95 · Which measurements would you compare across releases? | 11 folded | Retain |
| 020 | [07.02 - Concurrent Operations](<../../Revision Library/Interview Preparation/07.02 - Concurrent Operations.md>)<br>Rehearsal | L11 · Five hundred virtual threads share 12 outbound slots. How do you protect the provider if acquisition times out or work fails? | 4 folded · 1 table · java | Retain |
| 021 | [07.03 - Concurrent Failure Lab](<../../Revision Library/Interview Preparation/07.03 - Concurrent Failure Lab.md>)<br>Rehearsal | L7 · Cache. Start a load at tick 5 with lifetime 4 from load start. Pause it. Invalidate the key, then let the loader return at 6… | 3 folded · java | Retain |
| 022 | [08.01 - Why More Workers Can Be Slower](<../../Revision Library/Interview Preparation/08.01 - Why More Workers Can Be Slower.md>)<br>Rehearsal | L5 · Can a service run out of CPU even though most of its requests are waiting? | 3 folded | Retain |
| 023 | [08.02 - Browser to Service](<../../Revision Library/Interview Preparation/08.02 - Browser to Service.md>)<br>Rehearsal | L57 · A proxy drops idle requests after 30 seconds. The browser has applied event 41. A long poll ends with no changes after 25… | 5 folded · 1 table | Retain |
| 024 | [08.03 - Database Decisions](<../../Revision Library/Interview Preparation/08.03 - Database Decisions.md>)<br>Rehearsal | L5 · Why does an index that finds recent paid orders efficiently sometimes do more work when status becomes optional? | 4 folded · sql | Retain for [SD02.10](system-design.md#group-2) |
| 025 | [08.04 - Storage and Recovery](<../../Revision Library/Interview Preparation/08.04 - Storage and Recovery.md>)<br>Rehearsal | L25 · A service acknowledges an order and then the primary crashes before its latest table page reaches disk. A replica does not yet… | 5 folded · 1 table | Retain for [SD10.16](system-design.md#group-10) |
| 026 | [09.01 - Live Object Design and Repair](<../../Revision Library/Interview Preparation/09.01 - Live Object Design and Repair.md>)<br>Rehearsal | L70 · How do you retry a failed job? | 26 folded · 1 table · diff/java | Retain |
| 027 | [09.02 - Seat and Repair Checks](<../../Revision Library/Interview Preparation/09.02 - Seat and Repair Checks.md>)<br>Rehearsal | L97 · Defend the boundaries | java | Retain |
| 028 | [09.03 - Three Review Diffs](<../../Revision Library/Interview Preparation/09.03 - Three Review Diffs.md>)<br>Rehearsal | L5 · A · Order save | 3 folded · diff | Retain |
| 029 | [09.04 - Lending and Regression Lab](<../../Revision Library/Interview Preparation/09.04 - Lending and Regression Lab.md>)<br>Rehearsal | L5 · Before writing code | 7 folded · java | Retain |
| 030 | [10.01 - Design One Feed Two Ways](<../../Revision Library/Interview Preparation/10.01 - Design One Feed Two Ways.md>)<br>Rehearsal | L58 · The 20-second interval is a cost baseline for the independent infrastructure case. A reader polls at second 0. A permitted post… | 3 folded · 1 table | Retain |
| 031 | [10.02 - Design Interruptions](<../../Revision Library/Interview Preparation/10.02 - Design Interruptions.md>)<br>Rehearsal | L29 · Collaborative document | 4 folded · 1 table | Retain |
| 032 | [10.03 - Engineering Decision Practice](<../../Revision Library/Interview Preparation/10.03 - Engineering Decision Practice.md>)<br>Rehearsal | L11 · Constraint · Which promise, resource or team limit matters? | 24 folded · 1 table | Offer HLD-027 and the migration case beside the local SQL pointer. |
| 033 | [11.01 - Distributed Decisions Under Failure](<../../Revision Library/Interview Preparation/11.01 - Distributed Decisions Under Failure.md>)<br>Rehearsal | L9 · A, B and C replicate a log. All have committed index 7. In term 4, A appends a command at index 8 locally, then loses contact… | 4 folded | Retain for [SD04.12](system-design.md#group-4), [SD10.04](system-design.md#group-10), [SD10.05](system-design.md#group-10), [SD10.14](system-design.md#group-10) |
| 034 | [11.02 - Booking Across Boundaries](<../../Revision Library/Interview Preparation/11.02 - Booking Across Boundaries.md>)<br>Rehearsal | L9 · Normal and failed paths | 7 folded · 3 tables | Strengthen · [SD08.01](system-design.md#group-8) |
| 035 | [12.01 - Select a Role and Level](<../../Revision Library/Interview Preparation/12.01 - Select a Role and Level.md>)<br>Index or route | L7 · Keep the prompt fixed and vary the depth | 20 linked notes | After the two AI failures, offer AI 08.04 for design and 09.00 for the incident round. |
| 036 | [12.02 - Company Preparation Routes](<../../Revision Library/Interview Preparation/12.02 - Company Preparation Routes.md>)<br>Index or route | L7 · Existing mock profiles | 11 linked notes | Retain the entry path. |
| 037 | [12.03 - Plan by Time Available](<../../Revision Library/Interview Preparation/12.03 - Plan by Time Available.md>)<br>Index or route | L47 · When you rearrange a block | 18 linked notes | Retain the entry path. |
| 038 | [13.01 - Live Interview Rehearsals](<../../Revision Library/Interview Preparation/13.01 - Live Interview Rehearsals.md>)<br>Rehearsal | L53 · “A family shares a grocery list. Two shoppers see one carton of milk left to buy. They both tap ‘picked up’ before either sees… | 10 folded · 1 table · java/sql | Retain |

### Vault only · Course pages

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 039 | [02.02 - Coding Mock Facilitator Guide](<../../Revision Library/Interview Preparation/02.02 - Interview Preparation - Coding Mock Facilitator Guide.md>)<br>Facilitator | Private instructions. Contents intentionally omitted. | Vault only | Keep separate from candidate prompts. |
