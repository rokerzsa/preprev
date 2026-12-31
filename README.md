# preprev

Browse the [Revision Library online](https://rokerzsa.github.io/preprev/) or open [Revision Library](Revision%20Library/) as an Obsidian vault. The [Interview Preparation index](<Revision Library/Interview Preparation/00.00 - Interview Preparation Index.md>) connects the study notes, practice exercises and mock interviews.

Follow the [SQL and PostgreSQL Engineering syllabus](<Revision Library/SQL and PostgreSQL Engineering/00.00 - SQL and PostgreSQL Engineering - Reading Index.md>) from the first checkout schema through transactions, query plans and production recovery. The Backend Engineering goal links to selected lessons and SQL interview practice.

## Stable references

Use a permanent ID to refer to a file or a topic across edits. For example, run
`node maintenance/library-ids.cjs find SD-CS-014-W` for the Payments worked design or
`node maintenance/library-ids.cjs find HLD-023` for an interview question. Find IDs by name
with `node maintenance/library-ids.cjs search "Ride Matching"`. Use Node 24 after running
`npm ci` in `website`.

See the [central registry](maintenance/library-ids.jsonl) and [reference rules for course authors](maintenance/library-ids.md).
The website build checks coverage automatically.

## Take a mock interview

Choose **General practice** for a recruiter screen, technical discussion, code review, live debugging, product architecture or hiring manager interview. Try “General practice, SDE II, 15-minute code review in chat.” The online interviewer requires the published prompts. For offline practice, use [live interview rehearsals](<Revision Library/Interview Preparation/13.01 - Live Interview Rehearsals.md>).

The [`practice-interview` skill](skills/practice-interview/) asks one question at a time, follows up on your answers and gives feedback at the end. The Google Software Engineer profile offers **Coding**, **System Design** and **Googleyness & Leadership** at SDE 1, SDE 2 and SDE 3.

**Amazon SDE I, II and III** offer individual interviews and focused practice. Try “Amazon SDE II, interview 4, project deep dive and leadership. Keep everything in chat.” Live interviews begin with a brief greeting. India is the default and you can supply a different region or recruiter schedule.

**Try it without installing.** Open the repository root in your agent and send this prompt in chat.

> Read `skills/practice-interview/SKILL.md` and follow it as my interviewer. Resolve its references from the skill folder. Run a 20-minute Google SDE 2 coding interview in Python. Use text and keep everything in chat.

The agent needs read-only online access to the [public preprev material](https://github.com/rokerzsa/preprev/tree/master/Revision%20Library) through a GitHub connector or web reader. The library publishes each question under a neutral ID. Readers with short previews, including Kiro, can fetch one catalog chapter at a time and follow numbered parts for longer questions. If the agent cannot verify the complete exercise, it pauses and keeps your choices.

## Add the skill to your agent

Copy the entire [`skills/practice-interview`](skills/practice-interview/) folder into **one** location below. Use the project path inside your workspace or the personal path to practise across projects. `~` means your home directory. Once installed, the same skill runs outside this checkout. It needs no local server or package installation.

| Agent | Project | Personal | Start in a new chat |
| --- | --- | --- | --- |
| [Codex](https://developers.openai.com/codex/skills/) | `.agents/skills/` | `~/.agents/skills/` | `$practice-interview` |
| [Claude Code](https://code.claude.com/docs/en/skills) | `.claude/skills/` | `~/.claude/skills/` | `/practice-interview` |
| [Google Antigravity](https://antigravity.google/docs/skills/) | `.agents/skills/` | `~/.gemini/config/skills/` | `/practice-interview` in the app or CLI |
| [Cursor](https://cursor.com/docs/context/skills) | `.cursor/skills/` or `.agents/skills/` | `~/.cursor/skills/` | Select `/practice-interview` in Agent chat |
| [Kiro IDE and CLI](https://kiro.dev/docs/skills/) | `.kiro/skills/` | `~/.kiro/skills/` | `/practice-interview` |

Kiro CLI 3.7.1 and later can reuse the Codex locations. In Kiro IDE, you can also import the [skill folder on master](https://github.com/rokerzsa/preprev/tree/master/skills/practice-interview) through **Agent Steering & Skills**. The [Kiro setup guide](<Revision Library/Interview Preparation/02.03 - Interview Preparation - Practice Interview Skill.md#kiro-setup>) covers custom agents.

You can also ask by name. Try **“Use the practice-interview skill to run a mock interview. Let me choose the round.”**

See the [Practice Interview guide](<Revision Library/Interview Preparation/02.03 - Interview Preparation - Practice Interview Skill.md>) for PowerShell and Bash setup, example prompts for each round, and how to pause or resume.

## Contributing

Edit the shared interview instructions in [SKILL.md](skills/practice-interview/SKILL.md). Keep agent-specific setup in the documentation. To run the compatibility tests or preview the site, see the [website README](website/README.md#practice-interviews).
