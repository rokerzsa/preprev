# Amazon SDE practice-interview verification

[Upgrade plan](<Practice Interview - Amazon SDE Upgrade Plan.md>) · [Skill entry](../skills/practice-interview/SKILL.md) · [Scenario checklist](../website/tests/interview-scenarios.md)

## Scope

Implemented India-first company selection and three schedules, isolated public exercise exports, level-specific interviewing, grouped session recovery, evidence-based feedback and release checks. The skill is instruction-driven. The tests check its package, data and public-reader contracts. The conversation results below are simulated walkthroughs with synthetic candidates. We did not wait through real interview durations, execute submissions, or install five live client applications.

## End-to-end rehearsal results

| Route | Fixture interactions | Outcome |
| --- | --- | --- |
| SDE I India campus | Parked shortest-path task after 22 minutes. Paused rank task after 16, restored its question and revisited the first task with 32 minutes remaining. Completed preference pairs and four workplace cases, then three interviews. | Handled identical endpoints and duplicate ranks. Later probes included repeated characters, avoiding cell reuse and attribution of project work. Final debrief left user impact unverified. |
| SDE II India assessment | Exercised interval scheduling and prerequisite ordering under a shared 90-minute budget. The synthetic approach released a resource at an equal endpoint and distinguished an empty task set from a cycle. Design cases covered retry identity, price freshness and a capped downstream provider. Four preference pairs carried no ideal response. | Checked the assessment route separately from the OA-cleared entry. Combined route tests verify the handoff to four slots. No pass decision is needed to continue. |
| SDE II India, OA cleared | Four live interviews with Java and chat only. Tested a repeated prefix, expired seat hold, cached redirect revocation and dependency negotiation. Paused in the coding question and resumed the same task. | Preserved the open question, kept feedback deferred and distinguished an observed trace from unknown concurrency behavior. Retry targeted cache revocation during a partition. |
| SDE III global | Screen combined two experience decisions, merging ordered feeds and a design case. Five live slots exercised cache capacity, stale retry completion, feed visibility, index migration and cross-team influence. | Identified stale completion handling as a strength, rollout authority as a gap and regional failure as untested. No extra Bar Raiser slot. |
| Overrides and drills | India campus with two interviews only. Direct Ownership drill. Switch between Google and Amazon. | Omitted unrequested preliminary stages, selected a relevant prompt, discarded incompatible Google-only settings and retained applicable preferences. |
| Google | Lower bound with duplicates and empty input, general design with competing holders, microservices with expired authorization, platform capacity and a disagreement story. | Existing 15 combinations remained available. Google stayed first. Independent rounds retained brief feedback. |

Three independent walkthroughs used mock public responses generated with a synthetic 40-hex revision. The automated schedules also cover the full SDE II assessment path. A mock source is a test fixture only. The actual skill still requires an authorized public reader.

## Repairs from testing

- Corrected the company menu line break and made direct principle requests and two-slot overrides explicit.
- Preserved language for breaks before technical work. A grouped recovery record carries the candidate’s workspace preference, active segment and earlier attempts.
- Clarified one attempt per noncoding question set with separate presented IDs. The OA coding problems remain separate resumable attempts with shared time.
- Updated source allowlists and preserved Google’s explicit route coverage when adding Amazon.
- Kept LP coverage separate from assessed behavior. Trait preferences have no implied score.

## Checks and deployment boundary

Run the skill validator and run `npm test` and `npm run build` in the website directory. The local fixtures compare prompt fingerprints and reject reordered questions, extra content and stale or malformed page markers. Five temporary client layouts exercise the portable skill with 15 Google and 24 Amazon selections each.

The pre-commit review clarified assessment hints, section submission, direct loop entry and breaks at the end of the process. Regression tests reject paused attempts inside a closed process, carried-over time at a break, unsupported rounds and missing question-set records. All 32 leadership prompts now have a cross-check against the learner review and its retry pairs.

Local results are 24 tests passed, skill validator passed, production build and postbuild passed. All 270 generated interview files matched the expected local preview output. All 53 added prompts were present. The 37 prior source mappings, three original formats, Google profile, playbooks and original round guides were unchanged. Five existing DSA reference warnings did not prevent the build.

The new release has not been published. After an authorized push and deployment, check neutral responses for each new family against the deployed master revision from a standalone install. Confirm that a stale reader pauses and that no private source or answer key appears. Do not claim live readiness until that check passes.
