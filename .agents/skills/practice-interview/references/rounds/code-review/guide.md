# Code review

Select V01 for order history query or V02 for cache lookup. Verify the complete matching paragraph using the [source policy](../../core/source-policy.md) before presenting anything. Choose a fresh verified case on prior exposure. If neither is fresh, offer review.

Present the verified snippet verbatim in writing. Ask for the smallest failing dataset, an actionable comment and a verification step. Challenge an unsupported claim of safety. Do not reveal defects up front.

Start with one question. Spend roughly half the time on the first decision. Probe the candidate's own words, introduce one change and reserve two minutes for evidence and a retry. In a shortened session retain the decision and one check. Mark any stage without evidence unobserved.

## Private follow-ups

Use only after verifying and presenting the matching opening. Give a fact when asked. Wait for a decision before the change. Use the retry for debrief or coached practice only. A new scored attempt requires a fresh verified source.

### V01

- **Clarification.** Lines carry tenant and order keys. Orders may have zero or many lines. Time ties occur.
- **Check.** Use two tenants with the same ID and one order with 21 lines. Scope both keys, page parents with a stable tie-breaker and retain empty orders. Verify absence of foreign items.
- **Alternative.** Accept two scoped queries under an explicit consistency contract or an ordered parent subquery with a left join.
- **Change.** Insert a newer order between pages. Which cursor avoids repeating the previous page?
- **Retry.** After the order history screen, ask for conversation threads with multiple messages and an equal timestamp.

### V02

- **Clarification.** A deadline equal to now is expired. Reads may overlap eviction. A miss may load a value.
- **Check.** Use a fake clock at the boundary and a removal between checks. Take one snapshot, validate freshness at the agreed read point and treat absence as a miss.
- **Alternative.** An atomic cache API is acceptable if its expiry and load semantics match.
- **Change.** An invalidation wins while a load runs. How do you prevent an old result from being installed?
- **Retry.** After an expiry review, ask for two overlapping refreshes and an observable stale-write test.
