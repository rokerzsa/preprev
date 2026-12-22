# GenAI and LLM fundamentals audit

[Ranked prompts](<SDE II GenAI and LLM fundamentals - Ranked Questions.md>) · [Coverage](<SDE II GenAI and LLM fundamentals - Coverage Review.md>) · [Tracker](<SDE II Interview Revision - Progress.md>)

## Interview content

All 50 ranked questions have a spoken answer, worked application, three answered follow-ups and a recall cue. Stable GENAI identifiers follow topic order. For example, rank 13 tests masked attention by hand and rank 16 changes one candidate to demonstrate a dot-product ranking reversal. Rank 50 asks the candidate to state the limits of causal attribution when an old model version cannot be replayed.

## Reproduction

- Run `uv run --offline --no-project --python 3.13 python maintenance/check-sde-genai.py` from the workspace. Twelve tests passed. They cover vector geometry, causal masking, numerical stability, sampling probabilities, context limits, classification and calibration, training loss and gradients, cache and adapter sizes, serving costs, attention work, sequence scores, arithmetic and batch counts.
- These are independent hand-example controls. They do not execute a live model or establish production performance. Prices, traffic and evaluation outcomes in scenarios are illustrative.
- Offline verification matched 500 neutral prompts in both orders across ten banks and checked 4,821 links in 100 notes. The website test suite passed all 25 tests.
- Website build and postbuild exited successfully. The separate practice generator produced 270 pages. Existing missing DSA references were rendered as plain text. The interview verifier checked exact prompts, closed answer groups, return links and 5,619 rendered navigation targets across the ten banks.

Run from the repository root after building the website.

~~~powershell
node maintenance/check-sde.cjs --complete --complete-PY --complete-JS --complete-TS --complete-REACT --complete-SPRING --complete-FASTAPI --complete-JPA --complete-SQL --complete-GENAI --rendered
~~~
