# 19 Low-Level Design · review of bafbd61

Seat allocation, parking, cache and rate limiting put invariants and concurrent transitions early. The later variations probe changes in scope. The single-process default is clear.

## Findings

### Low · Parking depends on assertion side effects

[LLD-010 · rank 2 · line 130](<../../Revision Library/SDE II Interview Questions and Answers/05 Design/19 Low-Level Design/02 - Low-Level Design Reservations and parking.md#lld-010>)

The index asks for assertions, and java -ea passes. The ordinary Java launcher skips exit, leaving the charger occupied. The next booking threw NoSuchElementException at Parking.main line 24. Execute enter and exit unconditionally, then assert their results. Apply the same convention to Vend.

## Verification and limits

Reviewed the ranked cases and nine Java implementations. check-sde-lld.cjs passed all nine. Replayed Parking separately with and without assertions. No multi-process guarantees were tested.
