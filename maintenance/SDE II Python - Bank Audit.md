# Python bank audit

[Python questions](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/02 Python/00 - Python Interview Index.md>) · [Prompt review](<SDE II Python - Ranked Questions.md>) · [Coverage decisions](<SDE II Python - Coverage Review.md>) · [Tracker](<SDE II Interview Revision - Progress.md>)

## Scope

The bank contains 50 ranked questions and 150 answered follow-ups. Its nine topic notes cover language behavior, collections, functions and decorators, iteration and resources, classes, concurrency, diagnostics, typing and tooling, and numerical and tabular data. The prompt review distinguishes candidate reports from syllabus-driven inclusions. FastAPI remains a separate bank.

## Reproduction

From the repository root, use the installed CPython 3.13 interpreter through uv for standard-library tasks and the Python environment with NumPy, pandas and pytest for data and testing tasks. The verifier launches temporary scripts in separate processes. No external service is required by the examples.

~~~text
node maintenance/check-sde.cjs --complete --complete-PY --examples-PY
cd website
npm test
npm run build
cd ..
node maintenance/check-sde.cjs --complete --complete-PY --rendered
~~~

The full run requires an unset `SDE_FROM_RANK`. To regenerate navigation after content edits, use `--write`. Check that both banks and the four dedicated route pages remain present. [Offline pins](<sde-py-review.json>) cover the reviewed wording. They are separate from live practice registration.

## Verification evidence

- All 48 Python code examples ran. Two of those files ran seven pytest cases in total. Standard examples used GIL-enabled CPython 3.13.5. The data and test examples used CPython 3.10.8, NumPy 1.26.4, pandas 2.3.3 and pytest 9.0.2. The examples do not claim a free-threaded runtime test, a static type-checker run or production latency measurements.
- PY-013 checks return values, keyword forwarding, inspection and failures. PY-014 distinguishes whole-operation timing from per-attempt timing. PY-015 checks an injected clock and separately pauses a running coroutine, verifies no premature event and cancels it before confirming the recorded interval.
- PY-019 exercises malformed input, a record exceeding its read cap, early termination and closure. The fixture uses a small byte stream. The memory bound follows from capped reads and capped output. It does not rely on allocating a 20 GB test file.
- PY-029 and PY-038 are worked calculations. The former estimates queue growth and the latter tests whether repeated database calls could explain the observed delay. Their figures are illustrative.
- PY-049 reproduces a merge that doubles the total from 100 to 200 and checks the corrected 100 including an unmatched order. PY-050 demonstrates a count-weighted mean of 40 versus an incorrect average of 52.5.
- A site build caught a NumPy advanced indexing expression parsed as a wiki link. The corrected note uses inline code. A preflight now flags unquoted double-bracket expressions before site compilation. See the tracker for the final build result.
