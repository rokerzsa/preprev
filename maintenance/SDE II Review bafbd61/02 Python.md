# 02 Python · review of bafbd61

Decorators at ranks 1, 13 and 22 test separate skills. These cover transparent forwarding, retry order and measuring awaited work. The ranking fits backend preparation and retains NumPy and pandas applications toward the end. TaskGroup cancellation, shared identity and the difference between account count and chunk size receive useful follow-ups.

## Findings

### Medium · An assertion controls the timing of the demonstration

[PY-030 · rank 16 · line 206](<../../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/02 Python/06 - Python Concurrency and async work.md#py-030>)

With Python optimization enabled the entire assertion disappears, including the wait. The main thread can reserve A before the worker and then wait for a release that it must issue itself. A minimal `python -O` probe with an event mutation inside assert left the event unset. Use an explicit conditional wait with a timeout error, and signal release in finally.

### Low · A valid account code can become missing

[PY-050 · rank 50 · line 280](<../../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/02 Python/09 - Python NumPy and pandas.md#py-050>)

The fixture does not define reserved text values for account IDs. A local read of account NA with cents 10 and the supplied dtypes produced a missing account. If NA is valid, set keep_default_na=False with explicit column-specific missing markers for empty accounts and amounts. Otherwise state the input restriction and add a test.

## Verification and limits

Read the 50 prompts and spoken responses and examined selected full examples and follow-ups covering timing, async cancellation, streaming, thread reservations, dataframes, properties and protocols. The Python example run passed with `node maintenance/check-sde.cjs --complete --complete-PY --examples-PY`. Separately reproduced both edge cases below. Static typing was assessed from the protocol example without running a type checker.
