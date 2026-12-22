# Kafka and event-driven architecture audit

[Ranked questions](<SDE II Kafka and event-driven architecture - Ranked Questions.md>) · [Coverage](<SDE II Kafka and event-driven architecture - Coverage Review.md>) · [Progress](<SDE II Interview Revision - Progress.md>)

The bank covers 50 ranked questions with spoken answers, worked applications, three answered follow-ups each and revision cues. The baseline is Kafka 4.1 with ordinary consumer groups.

## Recovery and numerical checks

- Run `mvn -q test` from maintenance/sde-kafka using Java 21. [ReplayTest](sde-kafka/src/test/java/ReplayTest.java) passed against one embedded KRaft broker. Billing saved 42, processed E42 and closed with auto-commit disabled. A replacement read E42 again, observed its ID in the test set and committed 43. Analytics independently started at zero and could seek to E42.
- The controlled close models a gap before committing progress. The shared Java set is an in-process stand-in. This does not test abrupt process death, multi-broker failover or a production payment service.
- Run `uv run --offline --no-project --python 3.13 python maintenance/check-sde-kafka.py` from the repository root. Eight tests passed. The SQLite example verifies one balance change and conflicting credit rejection. Other fixtures exercise commit boundaries, reset choices, assignment arithmetic, partition routing, sizing, backlog and storage.
- Offline checks matched 700 prompts in both orders and checked 6,709 local links across 128 notes. All 25 website tests passed.

## Rendered verification

After building the website, run from the repository root.

~~~powershell
node maintenance/check-sde.cjs --complete --complete-PY --complete-JS --complete-TS --complete-REACT --complete-SPRING --complete-FASTAPI --complete-JPA --complete-SQL --complete-GENAI --complete-RAG --complete-AGENT --complete-MS --complete-KAFKA --rendered
~~~

The production build and postbuild passed. The separate practice generator emitted 270 pages. The interview verifier checked 7,799 rendered navigation targets across fourteen banks, including exact prompts, closed answer groups, anchors and return links. Existing missing DSA references appeared as plain text outside the interview library.
