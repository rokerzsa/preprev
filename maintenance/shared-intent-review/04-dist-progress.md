# 04 · Distributed systems

[Original inventory](04-dist.md) · [Goal plan](goal-review-plan.md) · [Manual checklist](manual-checks.md)

The rows follow the inventory order. Manual observations remain pending.

| Order | Topic | Finding and disposition | Manual exercise |
|---:|---|---|---|
| 001 | Start Here | Made the gap between issuing and installing a grant explicit. | Deliver a delayed write from 42 before and after installation of 43. Only the latter must fail the generation check. |
| 002 | Reading Index | Distinguished the Paxos and Raft extension from the five applied examples. | Find three core lessons per module and all six extensions. |
| 003 | Course Intent | Separates historical evidence, model assumptions and proposed diagnostics. Retained. | Remove one election rule and explain the lost guarantee. |
| 004 | Overall Roadmap | Retry amplification and recovery use consistent units. Retained. | Derive six million queued attempts and compare 150 seconds with 60 seconds. |
| 005 | Syllabus | Six module exits require distinct evidence. Retained. | Compare module 2 voting with module 4 durability. |
| 006 | Incident Review | Distinguishes reported events, proposed observations and later evidence. Retained. | Contrast 0.5% fleet errors with 50% in the changed cohort. Explain why restoring connectivity leaves divergent writes. |
| 007 | Interview Practice | Four independent attempts cover ordering, permits, stale cache fills and inference. Retained. | Predict the buffer limit, idle permits, origin deficit and backlog clearance. Expect at most 2 seconds, 20 permits, 400 reads/s and 90 seconds from start. |
| 008 | 01.00 Two managers | Separates authority from job identity. Retained. | Replay job K under 43 and reconcile its earlier launch. |
| 009 | 01.01 Partial failure | Occupied slots survive fencing. Retained. | With five running at A and two at B, allow at most three more. |
| 010 | 01.02 Logical time | Event vectors, snapshot messages and renewal evidence are distinct. Retained. | Trace J in flight and refuse to infer renewal from send order. |
| 011 | 01.03 Mutual exclusion | Peer counts, delayed token and same-generation duplicates agree with the model. Retained. | For three members derive six versus four messages. Replay versions 9, 8, 9. |
| 012 | 01.04 Measurement | The recall question supplied its answer. Added a new two-server distribution and a folded calculation. | Compare fleet p99 with the average of the two server percentiles. |
| 013 | 02.00 No completions | Separated service, voter and transaction labels. Stated the required lock waits. | Contrast the 2/2/1 voter split with a confirmed three-transaction cycle. |
| 014 | 02.01 Deadlock types | AND and OR cases correctly depend on alternatives. Retained. | Let C reply and redraw the remaining edges in both cases. |
| 015 | 02.02 Distributed detection | Fixed waits, stale attempts and overlapping intervals are distinct. Retained. | Find the shared interval [5,6) and reject an abort for an older attempt. |
| 016 | 02.03 Elections | Corrected the last-slot example to distinguish a false conflict now from a second allocation after capacity changes. | Recover the original receipt and compare with a fresh ID before and after another slot opens. |
| 017 | 02.04 Paxos and Raft | Clarified that ballot order selects the value, regardless of the values themselves. | Compare 2,Y with 4,X. Carry X into ballot 7 when both appear in promises. |
| 018 | 03.00 Upload outcomes | Independent subscribers, timing and retries are distinguished. Retained. | Trace one upload with two emails and one charge. Compare two paths to 65 ms. |
| 019 | 03.01 RPC | Batch identity and execution waves are explicit. Retained. | Compare client and server caps at 65 and 17 ms. Replay the unfinished twenty increments. |
| 020 | 03.02 Safe retries | Separated status and payment cases and folded the status decision. | With 120 ms left, refuse both a 130 ms lookup and a 150 ms retry. Preserve K. |
| 021 | 03.03 Group communication | Retention, deletion versions and next-offset semantics agree. Retained. | Finish 42 before 41 and persist 41. Ensure redelivery cannot revive v8 after deletion v9. |
| 022 | 03.04 Tail latency | The table gave away the independent case. Added two independent groups with correlated members. | Derive 98.01% all on time and compare with ten independent calls. |
| 023 | 04.00 CORBA | Physical printing, accounting rollback and current reads have separate boundaries. Retained. | Lose the print reply and reconcile job 84 before any repeat. |
| 024 | 04.01 Concurrent writes | Scoped the lock schedule to locking readers and corrected the claim that version checks eliminate waiting. | Compare an S lock request with a snapshot read. Let two conditional writers race from version 7. |
| 025 | 04.02 Crash recovery | The earlier backup-chain addition distinguishes missing logs from missing base dependencies. Retained. | With the middle log absent recover to 04:10. With the 02:00 incremental absent recover only midnight. |
| 026 | 04.03 Shared memory | Coherence, real-time order and visibility after invalidation use distinct examples. Retained. | Explain why X reading v8 before Y starts rules out Y returning v7 with no other writes. |
| 027 | 05.00 File identity | Open handles, new lookups and cached bytes are distinguished. Retained. | Rename H1 and resolve the reused name to H2. |
| 028 | 05.01 Metadata | Publication and abandonment share one transition. Retained. | Let cleanup lose the race and preserve upload 84. |
| 029 | 05.02 Disconnected work | Stale replicas and delayed refills require separate guards. Retained. | Reject the v7 refill after v8 and estimate 800, 80 and one origin call. |
| 030 | 05.03 Naming | Referral, final address and authoritative absence yield distinct decisions. Retained. | Explain why clearing the printer address cannot repair the old lab referral. |
| 031 | 05.04 Shard placement | Bounded lag at zero, separated immediate and delayed intervention and specified a common ordering and snapshot. | Increase replay at second 30 and catch up at second 70. Break a same-device tie by reading ID. |
| 032 | 06.00 Zone loss | Retry and probe costs explain the drain delay. Retained. | Derive 48,000 queued jobs and 40 minutes to drain at 20/s spare. |
| 033 | 06.01 Placement | Removed a repeated visible solution after the closed overlap exercise. | Compare 70 MB with and without overlap. Expect 950 and 1,050 ms. |
| 034 | 06.02 Bottleneck | Supplied the missing memory budget independently of the network rate and folded the calculation. | Compare 96 outstanding requests with space for 60. |
| 035 | 06.03 Scaling | Supplied the six overlapping old workers assumed by the answer. | With 216 connections available, cap each worker at nine for 24 workers and seven for 30. |
| 036 | 06.04 Fleet growth | Separates the reported incident from hypothetical thread budgets. Retained. | Compare 217 and 218 machines. Add retries and reduce simultaneous restarts from two to one. |
| 037 | 06.05 Overload | Distinguishes original demand, retry trees and probe capacity. Retained. | Derive 27 attempts per operation and limit retries to one layer. |
| 038 | Original syllabus | Six module descriptions correspond to the public study route. Preserved the private source. | In the vault compare the six headings with 00.04. Check that the site exposes only the course version. |

**Source review complete for 38 entries.** Manual verification remains pending.
