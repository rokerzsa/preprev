# Live debugging

Select U01 for tenant delivery or U02 for reservation boundary. Verify the complete matching paragraph using the [source policy](../../core/source-policy.md) before presenting anything. Choose a fresh verified case on prior exposure. If neither is fresh, offer review.

Show the verified method and contract in writing. Ask for a failing input before editing. Let the candidate make the change. Ask for a regression trace, then add concurrent callers or a new hold. Never run submissions.

Start with one question. Spend roughly half the time on the first decision. Probe the candidate's own words, introduce one change and reserve two minutes for evidence and a retry. In a shortened session retain the decision and one check. Mark any stage without evidence unobserved.

## Private follow-ups

Use only after verifying and presenting the matching opening. Give a fact when asked. Wait for a decision before the change. Use the retry for debrief or coached practice only. A new scored attempt requires a fresh verified source.

### U01

- **Clarification.** Tenant and delivery IDs are opaque, non-null strings. Start with one process and sequential calls.
- **Check.** For (a,x), (b,x), (a,x) expect true, true, false. Require a structured pair and an actual regression trace.
- **Alternative.** A set per tenant is fine. Unescaped concatenation needs a collision counterexample.
- **Change.** Two callers race on the same pair. Require one atomic insertion and one winner.
- **Retry.** After the delivery exercise use a file identity scoped to workspace and version. Ask what changes across restarts.

### U02

- **Clarification.** Times share one unit. Validity ends exactly at the deadline. Use a controllable clock.
- **Check.** At end 5 test 4, 5 and 6. Expect true, false, false. Check the candidate changes the comparison and reruns the boundary.
- **Alternative.** A time API with a strict before operation earns credit. Subtracting one from the deadline risks overflow.
- **Change.** A hold is reissued before a delayed confirmation. Which identity must also match?
- **Retry.** After the seat exercise, use an expiring invitation with an independently revoked token and repeat the equality check.
