# Production incident simulations

[Production interview index](<../24 Production Engineering and Troubleshooting/00 - Production Engineering and Troubleshooting Interview Index.md>) · [Master question index](<../../00.01 - Master Question Index.md>)

These fictional drills are unranked. Practice as the on-call engineer. A partner can reveal each observation after you explain what you expect to learn. For solo practice, leave each panel closed until you have spoken your next decision.

1. [Checkout returns 503](<01 - Checkout returns 503.md>)
2. [One tenant slows down](<02 - One tenant slows down.md>)
3. [Upload workers disappear](<03 - Upload workers disappear.md>)
4. [Writes fail after log rotation](<04 - Writes fail after log rotation.md>)
5. [More replicas make checkout slower](<05 - More replicas make checkout slower.md>)
6. [Orders stop reaching fulfillment](<06 - Orders stop reaching fulfillment.md>)
7. [New database sessions fail](<07 - New database sessions fail.md>)
8. [Payments remain uncertain after recovery](<08 - Payments remain uncertain after recovery.md>)

## Self-check

Give yourself one point for each action you demonstrated before reading the resolution.

- Scoped the customer impact and protected the affected operation.
- Predicted two distinguishable outcomes before asking for evidence.
- Used the evidence to rule out a plausible competing explanation.
- Chose a reversible mitigation and stated when to stop or escalate.
- Verified a customer journey and accounted for earlier failed work.
- Gave a factual update with the next checkpoint and named a prevention test.

Repeat the lowest-scoring case with one changed constraint, such as an unavailable rollback or a second affected zone.
