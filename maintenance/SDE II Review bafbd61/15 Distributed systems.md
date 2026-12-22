# 15 Distributed systems · review of bafbd61

The ranking prioritizes guarantees and counterexamples. The quorum case shows a partially propagated write making two reads go backward. Fencing distinguishes acquiring a token from installing it. Other examples explicitly bound the claims for serializability, multi-shard cursors, quorum reads and incomplete histories.

## Findings

### Medium · The proposed barrier can block the corrected locking implementation

[DIST-045 · rank 25 · line 91](<../../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/15 Distributed systems/06 - Distributed systems Transactions and recovery.md#dist-045>)

The follow-up waits for both eligibility reads before releasing the writes. If A locks the shared schedule before reading, B waits on that lock and cannot reach the barrier. A waits for B indefinitely. Retain the after-read barrier for reproducing write skew. For the shared-lock fix synchronize before acquisition, let A finish while B waits and verify B rechecks or retries against current state. Bound all waits.

## Verification and limits

Surveyed the 50 prompts and response excerpts. Reviewed ten worked cases covering quorum reads, fencing, Raft, serializability, write skew, global pagination, strong reads, membership, snapshots and history checking. All 14 tests passed with python maintenance/check-sde-dist.py. The observation below is a schedule analysis.
