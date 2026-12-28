# Preprev improvement plan

Learners should be able to pick a goal, find the first lesson, follow a recommended pace, practise and return to material for revision. Each goal reuses complete subjects. Subject browsing remains available independently, and the existing URLs keep working. Progress tracking is deferred. Use source review, production builds where relevant, and manual browser verification.

## 1. Organization and navigation

- Align the suggested starting subject with the guide, sidebar and subject boundaries. For both company routes start with DSA and describe Core Java as a refresher.
- Give the DSA entry three clear routes for learning, exploring the syllabus and revising. Use that as the example for other subject entries during their editorial review.
- Use goal, roadmap, subject and lesson labels consistently in navigation. Add direct month links from the guide and a return path from linked notes. A shared note can be relevant to several months, so show the specific month when the learner arrives through its roadmap link.
- Keep the existing grouping for the first pass. It already supports independent subject filters and bookmarks. Evaluate changes to group labels with the broader catalogue review.
- Verify the start action, previous and next links, references, direct month links, independent subject browsing and the mobile drawer. The full DSA tree should include all 36 problem chapters on both company routes.

## 2. Professional UI

- Refine goal cards so readers can compare outcomes and subject coverage. Keep the existing visual identity and use consistent course names.
- Make the six-month roadmap prominent on each guide. Use a compact header and clear links to the plan, subjects and rehearsal.
- Refine note typography, reading width, sidebar wrapping, active states, callouts, code, diagrams and tables. Reuse styles across subjects.
- Verify the homepage, one long guide and representative notes at desktop and mobile widths in both themes. Include keyboard focus, long labels and horizontal overflow.

## 3. Six detailed six-month guides

Review Amazon, Google, AI Engineering, Backend Engineering, System Design and Sales and Marketing in that order.

- For each, state audience, prerequisites, outcomes and an estimated weekly commitment. Break each month into four weeks of reading and application, with chapter links, a demonstrable outcome and guidance for retrying the month-end check.
- **Amazon** begins ownership stories alongside coding, then builds toward separate coding, design and behavioural rehearsals.
- **Google** pairs graph theory with relevant DSA chapters and rehearses unfamiliar problems and changing constraints. Confirm role-specific expectations with recruiter guidance.
- **AI** makes the path from baseline to evaluated assistant explicit and identifies advanced model chapters as optional.
- **Backend** grows a checkout service from Java through HTTP, persistence, deployment and recovery. Map SQL resources to the current public catalogue until publication is approved.
- **System Design** progresses from object design to requirements, estimates, architecture and failure recovery using worked cases.
- **Sales and Marketing** builds a portfolio from market research through launch, discovery, forecasting and a joint business review.
- Verify all 24 weeks per goal. The company plans should explain workload for first attempts and retries while retaining access to all 167 standalone DSA problems.

## 4. Editorial review of all 16 domains

Review in this order. Keep an entry for each topic or chapter with the material inspected, issue and evidence, change made or remaining gap, and manual check.

1. Data Structures and Algorithms
2. Core Java
3. Graph Theory
4. Design Patterns and System Design
5. Distributed Systems
6. Microservices Architecture
7. Cloud Infrastructure and Platform Engineering
8. SQL and PostgreSQL Engineering
9. Mathematics for ML
10. Perceptrons to LLMs
11. AI Engineering
12. Amazon Leadership Principles
13. Interview Preparation
14. SDE II Interview Questions and Answers
15. Marketing
16. Sales

Check prerequisites and order, conceptual accuracy, worked examples, diagrams, exercises, edge cases, recall, duplicate explanations, references and navigation. Fix verified editorial defects as they are found. Record genuinely missing instruction for Phase 5. Check the SQL domain in the vault and record publication readiness separately.

## 5. Confirmed content gaps

- Use the editorial findings to prioritize the SQL learning sequence and publication readiness, Backend application foundations, AI implementation prerequisites, and missing worked examples or assignments.
- Link and improve existing lessons wherever they already teach the concept. Add new material when a learner cannot complete a required task using the current sequence.
- For SQL, review public access, links, course entry and prerequisite order before wiring eligible material into Backend. Check the complete path from schema and queries to transactions and diagnosis.
- Verify each gap by working through the learning task from its goal or subject entry and comparing the result with the stated outcome.

### SQL and PostgreSQL publication readiness

- The current site registry lists no standalone SQL course. Backend Week 11 opens SQL-003 in the published interview bank. The vault's [SQL reading index](<../Revision Library/SQL and PostgreSQL Engineering/00.00 - SQL and PostgreSQL Engineering - Reading Index.md>) gives a complete first pass from schema and checkout to query shape and diagnosis.
- The proposed learner catalogue has 219 Markdown pages. The publication rules exclude 14 named planning and editorial records even if the course is later registered. Source inspection found all 14 paths and no remaining references to them from the 219 candidate pages.
- Walked the initial route in source. The checkout transaction rolls back its partial header and later preserves order 106 and the pending ₹1,450 request. The V9 query groups the orders into 106 / 1 / 1, 104 / 2 / 3 and 102 / 2 / 3. The checkout alert moves from a 1,720 ms lock wait on the early affected request to pooled waits on unrelated requests.
- After approval to publish, register the complete learner catalogue, build the site and manually follow those four lessons and the companion links. Confirm the authoring records stay outside the build. Then connect eligible lessons to Backend and verify the month breadcrumb. The current public SQL question-bank route covers the interim practice.

### Runnable Backend checkout

- The [checkout exercise](<../Revision Library/Interview Preparation/07.04 - Run a Local Checkout Service.md>) links Backend Weeks 10, 17, 19 and 24 to one Spring Boot project under `tools/backend-checkout`. Its local H2 store persists a one-unit order, stock reservation, queue state and simulated receipt. Existing SQL and microservices notes supply the relational and distributed extensions.
- Packaged with tests skipped and started from the packaged JAR and its runtime dependencies. Manually checked readiness, repeated requests, changed-intent and exhausted-stock conflicts, and recovery after stopping the process with a durable receipt and unfinished order. The same order and receipt survived. A six-request burst showed four occupied slots and two queued orders with the worker limit at four.
- The Docker recipe uses the packaged files and a named local data volume. The current environment denied access to the Docker daemon, so the container build and volume check remain manual verification steps.

### Local AI policy assistant

- The [local policy assistant exercise](<../Revision Library/AI Engineering/09.01 - AI Engineering - Local policy assistant.md>) supplies a downloadable Python script and a fixed scoring worksheet. Weeks 17, 18, 22 and 23 link to the runnable readiness, retrieval, evidence and load exercises.
- Manually issued requests to the baseline and revoked profiles. The baseline R1 cited both A-v7 passages. Revocation removed the exception from the candidates, and the answer withheld eligibility while keeping the allowed rule. Also checked that a prior purchase used A-v6 and that tenant B received only its policy.
- With a one-second simulated service delay and two queue slots, two workers admitted four of twelve requests in the burst. One worker admitted three. The remaining requests returned 503. These are observed results for two local bursts. Repeat the workload because client scheduling affects counts.
- The exercise uses deterministic rules and synthetic facts. It provides a runnable baseline before optional model serving. Use the separate release and queue cases for approval and action recovery.

## 6. Practice and revision

- Add focused entry points to existing coding problems, design cases, engineering scenarios, AI experiments, business assignments and interview rehearsals.
- Show task type and how to start. Preserve uncued coding attempts and keep answers away from prompts when feasible.
- Evaluate goal-aware discovery so relevant practice is easy to find while the full catalogue remains browsable.
- Verify a learner can find, attempt and debrief one exercise of each type. Confirm all indexes link to their canonical notes.

### Practice entry points

Each guide has three exercises with a task type, an opening instruction and a folded link for after the attempt. The links use the canonical published notes, preserve the selected goal, and offer a **Practice** breadcrumb to return to the exercise list. The complete subject catalogue remains accessible from the same guide.

The generated site catalogue resolved all 18 practice and review pairs and the existing six-month guide links. Thirty section fragments matched their source headings. A source walkthrough covered the second-largest distinct value contract, the URL redirection revocation trace, the overloaded checkout pool, the policy assistant scoring case, the accepted-order handoff and the mixed leadership prompt sequence. The browser walkthrough below checks whether a learner can reach those notes and return without losing the selected goal.

1. On Amazon and Google, open **Practice** and follow **Open the cold attempt directory**. Choose an unseen title, check that hints and the solution are folded, and attempt the contract. Return through the goal, expand **After your attempt** and open the debrief.
2. On System Design, follow **Open the case prompt** for URL redirection. Draw the lookup/revocation timeline before returning through **Practice** and opening the worked design.
3. On Backend, open the checkout incident and read each evidence panel only after predicting an observation. Use the private debrief to record the suspected bottleneck and the recovery signal.
4. On AI Engineering, open the local policy assistant, record the baseline's decision and citations, then score them using the rubric behind **After your attempt**.
5. On Sales and Marketing, use the launch practice record or the handoff exercise. Write the decision and its evidence before opening the rubric or handoff comparison.
6. On Amazon, open a numbered leadership prompt first. Give the answer and a follow-up out loud before opening its matching review. Recheck practice navigation by keyboard and on a mobile-width guide.

## 7. Final review

- Run the production build and manually walk all six guides, subject entries and representative paths to lessons, practice, references and reviews.
- Check goal continuity through Previous and Next, subject boundaries, hashes, reloads, bookmarks, search and navigation across goals and subject mode.
- Review desktop and mobile, keyboard navigation, and light and dark themes. Record issues and fixes, remaining limitations, and a manual verification checklist.

## Phase 1 manual verification

1. From the homepage, open both company guides. Confirm DSA is the first subject and Core Java is described as a refresher. Use **Start with DSA** and check that **Previous** returns to the goal guide and **Next** opens Memory and References in the same goal.
2. On DSA Start Here, follow each of its three entry routes. Check that the first lesson, theory sequence, topic practice map and uncued problem directory are reachable. Expand chapter 36 and verify its content stays inside the selected goal.
3. In Google’s guide, open Month 4 and follow **Graph Theory**. Check the breadcrumb shows **Month 4**. Click it and confirm the guide scrolls to the expanded month. Repeat from Month 2 for the same note, and refresh the linked note before returning.
4. Open the same graph note from the sidebar. The breadcrumb should offer **Roadmap**. Select the subject breadcrumb on a nested lesson and confirm it opens that subject’s entry under the same goal.
5. From Backend Month 3, open **SQL-003 · Orders with split or missing payments**. Check that the sidebar displays it as a reference and that **Month 3** returns to the right place. Use **Browse subjects** and verify subject filters and independent subject navigation.
6. Repeat representative checks on a narrow screen. Expand the mobile drawer, confirm it highlights the active lesson, and verify that control labels and the roadmap return remain visible.

## Phase 2 manual verification

1. Open the homepage at desktop and mobile widths. Compare the six card titles and focus areas, then open each card. Confirm its title and subject count match the guide.
2. Check that the roadmap follows the guide header and section links. Open Month 4 with the keyboard, follow a lesson link, and return through the month breadcrumb. Check that visual focus is visible and the section links land below the site header.
3. Open a note with code, one with a wide table and one with a Mermaid sequence diagram. Check line length, heading hierarchy and horizontal scrolling at a narrow width. Scroll each wide element and check that the rest of the page fits the viewport.
4. Repeat the guide and lesson checks in dark mode. Inspect the mobile lesson drawer, button wrapping on the System Design guide and link readability.

## Phase 3 manual verification

- Open the Amazon guide. Check the prerequisites and study-time estimate. Open all six months and confirm Weeks 1–24 appear in order, each with a reading, a practice task, an output and resource links.
- From Week 1 open the story bank. From Week 14 open Low-Level Design. From Week 24 open the interview debrief. In each note, use the month breadcrumb to return to the expanded month. Confirm the DSA sidebar still exposes all 36 problem chapters.
- Check that each month ends with a concrete assessment and a retry. Review the standalone coding, design and leadership rehearsals before the mixed rehearsal in Week 24.
- Open the Google guide. Follow Graph Theory from Week 6 and Week 13 and check that each link returns to its own expanded month. In Week 21, open **Cold attempt directory** and check it jumps to the uncued prompt list. Review Week 22's changed-constraint mock and the final rehearsal. Compare the different weekly exercises on the Amazon and Google routes while confirming both still expose the complete DSA subject.
- Open the AI guide. Follow the implementation roadmap from Week 11 and return to Month 3. Confirm Week 13 identifies multimodal, diffusion and advanced experiments as optional. From Week 15, open Evaluation and return to Month 4. Check that Weeks 17–24 carry the same toy policy assistant from serving measurements to a release decision based on evidence.
- Open Backend Engineering. Follow SQL-003 from Week 11 and the checkout capacity exercise from Week 17. Confirm the question bank appears as a reference and each link returns to its originating month. Read the final checkout recovery exercise.
- Open System Design. Follow Week 3 to the state-transition lesson and Week 6 to System Design Basics. Return through the breadcrumbs and compare the object-level and service-level exercises. Open the cold incident round from Week 22 and return to Month 6.
- Open Sales and Marketing. Follow Week 9 to Marketing Analytics, Week 13 to Sales Discovery and Week 23 to Team plan and reconciliation. Check the same repaint offer connects the final launch, discovery, forecast and handoff activities.

## Phase 7 browser review

- The production preview rendered six guides with six months of four weeks, three practice entries per goal and complete subject counts of 6, 5, 4, 6, 4 and 2. All six subject starts kept the goal in their lesson links and returned to their own guide through **Previous**.
- Followed a practice exercise and its return breadcrumb from each goal. The Amazon coding route opened a standalone problem with its worked trace folded. The Amazon leadership debrief opened through the keyboard-expandable **After your attempt** panel.
- Backend Week 11 opened the SQL-003 heading and showed the question bank under **Reference**. Reload kept the selected goal and fragment. Returning via **Month 3** reopened that month. Search found the standalone DSA note, then the independent **Business** filter showed Marketing and Sales.
- At 390 CSS pixels, the System Design practice cards stacked without horizontal overflow. The lesson drawer highlighted URL Redirection. The practice and debrief links also rendered in dark mode.
- The first static render succeeded, then the prompt export identified a teaching link inside a cold prompt. Moved the Unicode example into the folded clarification for 19.04. The corrected production build succeeded in an isolated copy after Windows blocked cleanup of the existing workspace build directory. Postbuild generated and verified 282 interview pages and generated the redirects.
- In the rebuilt preview, the legacy Matrix and Vector route redirected to the Mathematics for ML Vectors lesson and kept the AI Engineering goal. The palindrome prompt kept its clarification folded. The production output includes the downloadable Python assistant.

The build is separate from the manual checks. No automated test suites were run. For the two runnable exercises, use the [checkout runbook](<../Revision Library/Interview Preparation/07.04 - Run a Local Checkout Service.md>) and [local assistant exercise](<../Revision Library/AI Engineering/09.01 - AI Engineering - Local policy assistant.md>). Docker execution still requires a reachable daemon. Standalone SQL remains a publication decision.
