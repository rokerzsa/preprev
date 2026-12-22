# Microservices audit

[Ranked questions](<SDE II Microservices - Ranked Questions.md>) · [Coverage](<SDE II Microservices - Coverage Review.md>) · [Progress](<SDE II Interview Revision - Progress.md>)

The 50 ranked questions each include a spoken answer, worked example, three answered follow-ups and a recall cue. The final design scenario combines delayed payment confirmation with an expired reservation and a service rollback.

## Checks

Run `uv run --offline --no-project --python 3.13 python maintenance/check-sde-ms.py` from the repository root. Ten tests passed. Two SQLite connections exercise concurrent creation with one intent. Other fixtures check callback and timeout permutations, rollback, duplicate delivery, dispatch versus cancellation, hold expiry, late capture, retry counts, capacity, recovery and release arithmetic. These local checks model state transitions. They do not exercise a live provider, broker or distributed deployment.

Offline checks matched 650 prompts in both rank orders and verified 6,237 links in 121 notes. All 25 website tests passed.

## Rendered verification

After building the site, run from the repository root.

~~~powershell
node maintenance/check-sde.cjs --complete --complete-PY --complete-JS --complete-TS --complete-REACT --complete-SPRING --complete-FASTAPI --complete-JPA --complete-SQL --complete-GENAI --complete-RAG --complete-AGENT --complete-MS --rendered
~~~

Production build and postbuild passed. The separate practice generator emitted 270 pages. The rendered verifier checked 7,254 navigation targets across thirteen banks, including exact prompt text, closed answer groups, anchors and return links. Existing missing references in unrelated DSA notes appeared as plain text.
