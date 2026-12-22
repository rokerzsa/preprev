# RAG and vector databases audit

[Ranked prompts](<SDE II RAG and vector databases - Ranked Questions.md>) · [Coverage](<SDE II RAG and vector databases - Coverage Review.md>) · [Progress](<SDE II Interview Revision - Progress.md>)

## Content and tests

The bank contains 50 ranked interview questions, each with a spoken answer, worked example, three answered follow-ups and a revision cue. The closing design question combines regional applicability, ingestion, citations and release checks.

Run `uv run --offline --no-project --python 3.13 python maintenance/check-sde-rag.py` from the repository root. All 14 tests passed. The exact search tests execute the Python snippet extracted from rank 3. Other controls use synthetic inputs for overlap, distance, ranking metrics, fusion, deletion, parallel latency, retry ordering, regional filtering, storage, context packing, shard pruning and backfill. These controls do not establish live service performance or certify tenant isolation.

Offline verification matched 550 prompts in both rank orders and checked 5,293 local links in 107 notes. All 25 website tests passed.

## Rendered verification

After building the website, run the following from the repository root.

~~~powershell
node maintenance/check-sde.cjs --complete --complete-PY --complete-JS --complete-TS --complete-REACT --complete-SPRING --complete-FASTAPI --complete-JPA --complete-SQL --complete-GENAI --complete-RAG --rendered
~~~

The production build and postbuild passed. The separate practice generator produced 270 pages. Existing missing DSA references appeared as plain text. The rendered verifier passed across eleven interview banks, checking question text, closed answer groups, anchors, return links and 6,164 navigation targets.
