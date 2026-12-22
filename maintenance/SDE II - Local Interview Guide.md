# Local interview rehearsal

This is an offline preview for a facilitator. The [practice source policy](<../skills/practice-interview/references/core/source-policy.md>) requires verified sources for live selection. Keep the existing company profiles, public source keys, checkpoint schema and revision checks intact. Do not import a preview as a live session.

1. Select a permanent ID privately from the [master index](<../Revision Library/SDE II Interview Questions and Answers/00.01 - Master Question Index.md>). Use the matching bank review JSON to find its preview key. The [local registry](<sde-practice.cjs>) resolves the source note, heading and reviewed hash. It will reject a changed question.
2. Run `node maintenance/sde-practice.cjs J17` for the Core Java lookup example. Give the candidate only the resulting question. Keep the reviewer note hidden. Never present the rank, file name, answer, hints or reference links in the opening.
3. In a 30-minute technical discussion, spend five minutes on the cold response, five on the mechanism, ten on an application and five on a changed constraint. Ask one follow-up at a time using the source note. For experience answers probe personal authority, evidence and later behavior. Use only fictional or freely volunteered examples.
4. Reserve five minutes for feedback. For correctness, reasoning, application and communication, record independent, prompted or retry and one observation. Distinguish an incorrect invariant from an incomplete explanation. End with one focused repeat question.

Run `node maintenance/sde-practice.cjs --check` to test every neutral preview and invalid boundary. These pages are rendered in memory only. The live practice-interview selection remains unchanged.
