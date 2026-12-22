# Low-level design / Machine coding

Agree on one state transition and a failure. Ask for object boundaries and a public operation. In machine coding move promptly to working code in the candidate’s language. Inspect a normal and an invalid trace. For design-only accept precise interfaces and transitions, marking implementation untested. Change one assumption after the core works.

## Verified choices

- L01 · Seat expiry and stale holds
- L02 · Checkout order and duplicate returns
- L03 · Retry limit and delayed completion
- L04 · Allocation and repeated pickup

Use [source verification](../../core/source-policy.md) for each new prompt. Select a different verified item after a familiar one. Keep keys private. Use the stages and evidence types from the [format registry](../index.json).
