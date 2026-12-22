# Distributed systems audit

[Ranked questions](<SDE II Distributed systems - Ranked Questions.md>) · [Coverage](<SDE II Distributed systems - Coverage Review.md>) · [Progress](<SDE II Interview Revision - Progress.md>)

All 50 questions have a spoken answer, worked scenario, three answered follow-ups and a revision cue. The topic notes link to the [existing course](<../Revision Library/Distributed Systems/00.01 - Distributed Systems - Start Here.md>). The final booking question combines quorum authority, lease expiry, delayed payments and repair.

## Checks

Run `uv run --offline --no-project --python 3.13 python maintenance/check-sde-dist.py` from the repository root. Fourteen local tests passed. SQLite exercises destination-side fencing. Small fixtures cover quorum intersections and membership changes, clock ordering, snapshot anomalies, ring placement, commit conditions, fan-out, counter merging, in-flight messages, an uncertain write and tied feed positions. These examples test specific histories and arithmetic. They do not prove a general protocol correct or exercise a production cluster.

Offline verification matched 750 prompts in both orders and checked 7,187 links across 135 notes. All 25 website tests passed.

## Rendered verification

After the website build, run from the repository root.

~~~powershell
node maintenance/check-sde.cjs --complete --complete-PY --complete-JS --complete-TS --complete-REACT --complete-SPRING --complete-FASTAPI --complete-JPA --complete-SQL --complete-GENAI --complete-RAG --complete-AGENT --complete-MS --complete-KAFKA --complete-DIST --rendered
~~~

Rendered verification pending.
