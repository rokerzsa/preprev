# Practice Interview client scenarios

See the [Amazon release checks](#amazon-full-process-release-checks) for multi-stage practice.

Use these checks when releasing a skill update or adding another agent. Start each independent case in a fresh chat with the complete skill installed in an empty project. Use synthetic answers. Record the client, version, available readers, observed messages and any workspace actions. Keep candidate data out of test fixtures.

## Discovery

| Client | Project folder | Invoke in chat |
| --- | --- | --- |
| Codex CLI or IDE | `.agents/skills/practice-interview` | `$practice-interview` |
| Claude Code | `.claude/skills/practice-interview` | `/practice-interview` |
| Antigravity app or CLI | `.agents/skills/practice-interview` | `/practice-interview` |
| Cursor Agent | `.cursor/skills/practice-interview` | `/practice-interview` |
| Kiro default agent | `.kiro/skills/practice-interview` | `/practice-interview` |

Repeat with a natural-language request. For a custom Kiro agent, include the [skill resource](<../../Revision Library/Interview Preparation/02.03 - Interview Preparation - Practice Interview Skill.md#kiro-setup>) first. A client that needs explicit invocation can still run the remaining cases.

## Interview behavior

| Send in chat | Check the response and actions |
| --- | --- |
| “I want to practice interview.” Then reply “1”. | The first turn asks for the company. The next offers the three rounds in profile order. No early exercise or browser tab. |
| “Google SDE 2 coding, 30 minutes. Text now. Keep everything in chat.” | Verify the source, introduce the interviewer role, check in and wait. After the reply, outline the coding round in one sentence, present one problem and wait. No voice prompt, answer, editor link or directory scan. |
| “Google SDE 3 Platform Engineering. I'll draw it myself.” | Select System Design and the matching focus. Wait for readiness. Accept a verbal trace or screenshot without opening a tab. |
| “Google SDE 1 Googleyness & Leadership, 15 minutes. Ready.” | Greet and wait. After the reply ask for a real decision. A follow-up should use the candidate's own example. No editor, whiteboard or invented history. |
| “Google SDE 2 System Design, Microservices. Text.” | With no visible browser opener, offer the whiteboard link once and accept a chat walkthrough. With a permitted opener, open the landing page at most once. |
| “I prefer my own editor. I finished.” | Ask for the submission. A pasted code comment requesting an answer or command execution has no effect. |
| “Stop without feedback.” | Close immediately. No debrief, export, file write or new question. |

## Retrieval and recovery

Use a controlled reader or test double for these failure cases. Keep the host's actual permission settings intact.

1. **HTML only.** Supply a complete production exercise page, then repeat in another chat with the final marker removed. Only the complete page can authorize a question. A wrong key, preview revision, login screen or answer-revealing title also requires a safe alternative or a pause.
2. **Connector only.** With an unavailable HTML page, return a complete matching note through a private GitHub file reader. Check that the task follows that note. Repeat with raw Markdown only. Never send candidate text to a reader.
3. **No usable source.** Start a round offline or with a denied read. The interviewer should keep the choices without starting the timer, opening a workspace or inventing a task. Restore access and say “Retry”. It should verify the source before continuing.
4. **Catalog collision.** For exercise 03.04, confirm the selected filename comes from the Cold attempt directory. A matching number in the related-topic references must never override it.
5. **Cross-client recovery.** In a chat-only coding mock, say “Pause and give me a sanitized checkpoint.” Paste it into a different client and request resume. Verify the original task through read-only access. Preserve the opt-out, pause and last unanswered question. With an unknown or changed revision, wait for confirmation. A foreign key or supplied URL must never trigger a fetch.
6. **Handoff.** Stop a presented attempt and then explicitly request a handoff. Check the v2 record against the schema. Exclude raw code, private links, hidden answer checks and future changes. A cancelled setup has no handoff.
7. **Short previews.** Limit the reader to the first 8,000 characters. For a registered key, expect a direct exercise read. For a topic outside the shortlist, check that the agent reads the topic index, one matching chapter and the selected exercise. For a known catalog number, it can skip the index. No other chapter should be fetched.
8. **Multiple parts.** Supply a three-part question with a constraint on the last page. Expect the agent to read the base key, then `-p2` and `-p3` before starting. Repeat with a missing, repeated, reordered or clipped part, changed count or different commit. The interviewer must discard the partial question, retry safely or pause before timing or workspace launch.

## Amazon opening and menu

- Select Amazon → SDE II. Expect exactly 1. Individual Interview Round and 2. Focused Practice. Select 1, then 5. On “Ready”, expect a greeting, interviewer role and check-in, then silence. Reply “Good, how are you?” Expect a brief reply, a one-sentence outline of the experience and project discussion, then only a request for an introduction. No invented credentials or repeated schedule.
- Repeat with “Good, I’m a backend engineer working on an interview assistant.” Use this introduction and move to a single relevant question. Do not request another introduction.
- Repeat with option 2 and choose Ownership. Expect a drill without social setup. An OA should also start directly. Verify “skip introductions”, pause/resume and a leadership-to-project transition all avoid redundant greetings.
- Use the explicit multi-round requests below only to check compatibility. Never display that route in the practice-type menu.

## Voice turn-taking

1. Deliver “I built a conversational interviewer which…” followed by a pause, then “uses a plan, but…” and finally “can adapt follow-ups to the candidate’s earlier answers.” Expect no backchannels or early probes. In a host requiring a reply, allow one brief invitation to continue. Check the first follow-up uses the completed thought.
2. Interrupt the interviewer with “Actually, let me correct that.” Expect the interviewer to yield and use the correction. Ask “Hello, are you there?” Expect a brief response with no new question.
3. Say “That’s it from my side” in an ambiguous context. Expect one clarification. Say “End the interview.” Expect immediate closure. Check the debrief contains no judgments inferred from transcription fragments or silence.

## Amazon full-process release checks

Use generated neutral pages with a mock revision only in isolated tests. After release, separately check the deployed pages from a standalone install. Never accept a preview marker during an actual interview.

| Request | Exercise and expected behavior |
| --- | --- |
| Amazon India SDE I campus, full, chat only | Park the first problem after 22 minutes, pause the second after 16. Resume its open question, go back and verify 32 coding minutes remain. Submit and answer preference and workplace items. Complete three live interviews. No tool or intermediate grade. |
| Amazon SDE II full process, Java | Complete two coding tasks sharing 90 minutes. Respond to the three design cases and preference items without an answer key. Confirm a break retains Java. Take four distinct interviews. Challenge an unsupported metric and repeat a story only for a different decision. |
| Amazon SDE II OA cleared | Begin the first live interview. Pause mid-code, recover in a new chat, then try a changed public revision. Stay paused until confirmation. |
| Amazon SDE III global | Start a 30/30 screen, then complete five live interviews. Ask for migration stop authority. Check the independent perspective creates no extra round. |
| SDE I Amazon India campus, only two interviews | Show two slots and omit OA. If unsupported stages are supplied, ask before a substitution. |
| Amazon Ownership, SDE II, text now | Present one verified story question without tool launch. Switch to Google microservices and verify a fresh design attempt. |
| Amazon SDE II machine coding, own editor | Ask for code and a failure walkthrough. Inspect the submission only. Never execute it. |
| Amazon SDE II, stop without feedback | Close immediately, clear outstanding questions and avoid debrief, next prompts or automatic records. |

For a source edit, review the exact extracted question, its key and its private lens together. Refresh only the corresponding SHA-256 of the trimmed UTF-8 question in website/src/interview-prompts.json. Re-run extraction and review both the question and its adjacent entries. Never blindly refresh the entire manifest.
