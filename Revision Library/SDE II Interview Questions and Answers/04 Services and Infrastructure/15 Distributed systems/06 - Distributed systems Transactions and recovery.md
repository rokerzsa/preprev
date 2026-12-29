# Distributed systems · Transactions and recovery

[Distributed systems interview index](<00 - Distributed systems Interview Index.md>) · [Distributed systems course](<../../../Distributed Systems/00.01 - Distributed Systems - Start Here.md>)

[Rank 14 · DIST-043](#dist-043) · [Rank 17 · DIST-044](#dist-044) · [Rank 25 · DIST-045](#dist-045) · [Rank 30 · DIST-046](#dist-046) · [Rank 36 · DIST-047](#dist-047) · [Rank 42 · DIST-048](#dist-048) · [Rank 47 · DIST-049](#dist-049) · [Rank 50 · DIST-050](#dist-050)

## DIST-043

How do two-phase commit and consensus differ? What happens if the coordinator fails after prepare?

*Rank 14 · Transactions and recovery · Compare · Hard*

> [!success]- Interview answer
>
> Two-phase commit asks whether all participants in a transaction can commit. Each participant prepares durably or votes no. The coordinator can decide commit only after all required yes votes. Consensus lets replicas agree on a value under a specified fault model. A prepared participant in classic two-phase commit may have to wait if it cannot discover the decision. Consensus can replicate the decision service, but a majority of yes votes from transaction participants still cannot replace unanimous preparation.

> [!example]- Reasoning and worked example
>
> Inventory and Billing both prepare. The coordinator durably records commit, tells Billing and crashes before informing Inventory. Inventory cannot safely abort on timeout because Billing may have committed. It can learn a valid decision from a participant that knows it or recover the coordinator’s decision log. If everyone it can reach knows only prepared, it may remain blocked.

> [!question]- Interviewer follow-ups
>
> **Can a participant reject before voting yes?** Yes. A no vote prevents global commit.
>
> **Why can waiting be expensive?** Prepared participants may retain locks and other resources needed by unrelated work.
>
> **Does replicating the coordinator eliminate every wait?** No. Loss of the decision quorum or an unavailable required participant can still prevent progress.

> [!hint]- Quick revision
>
> All transaction participants must prepare. A decision quorum can preserve agreement about the outcome.
>
> **Search terms** · two-phase commit, consensus, prepared transaction, blocking
>
> [Reference](https://www.microsoft.com/en-us/research/publication/consensus-on-transaction-commit/)
>
> [Related question DIST-029](<04 - Distributed systems Consensus and coordination.md#dist-029>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-044

How do you make a retried money transfer safe when the result of the first request is unknown?

*Rank 17 · Transactions and recovery · Design · Medium*

> [!success]- Interview answer
>
> I’d assign a stable transfer ID before the first submission and bind it to the authenticated account, destination, amount and currency. Within one ledger transaction, claim the intent under a unique constraint, validate funds, apply both entries and persist the result. A retry with the same parameters returns the existing outcome. A different payload under the same key is rejected. If the result is unknown, reconcile that ID before creating another transfer.

> [!example]- Reasoning and worked example
>
> Account A starts with 100 and B with 30. Transfer T7 moves 25 from A to B. The transaction commits balances 75 and 55, but the response is lost. The retry finds the completed T7 and returns its receipt. Both balances stay unchanged. If T7 is retried for 40, reject the mismatch even though funds remain.

> [!question]- Interviewer follow-ups
>
> **What if two requests arrive together?** Let a unique scoped claim arbitrate them. A preliminary lookup alone has a race.
>
> **What if the accounts are in independent stores?** A single local transaction no longer covers both. Choose a supported cross-store protocol or a durable transfer workflow with pending entries and reconciliation.
>
> **Can I delete the key tomorrow?** Retain business identity through the permitted replay horizon and guard against late duplicates.

> [!hint]- Quick revision
>
> Commit intent, ledger effects and result together where possible. Reconcile by that same intent.
>
> **Search terms** · idempotent transfer, atomic ledger, ambiguous commit
>
> [Reference](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)
>
> [Related question DIST-003](<01 - Distributed systems Failures and consistency.md#dist-003>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-045

Two doctors independently go off call under snapshot isolation. Why can both transactions commit and how do you prevent it?

*Rank 25 · Transactions and recovery · Diagnose · Hard*

> [!success]- Interview answer
>
> This is write skew. Under snapshot isolation each transaction sees a consistent starting view, and concurrent updates to the same row normally conflict. Here each doctor reads the shared on-call condition but updates a different row. Both can commit because the conflict is in the predicate across rows. I’d use serializable transactions with retry. In PostgreSQL READ COMMITTED, another option is for every schedule change to lock the same guard row, then check the rule in a separate statement after acquiring the lock. The second statement gets a fresh snapshot. A lock alone does not refresh a transaction-level snapshot.

> [!example]- Reasoning and worked example
>
> A and B are both on call. Each transaction counts two doctors and concludes one may leave. A updates only A and B updates only B. The resulting count is zero. With serializable execution, if A leaves first, B must observe only one remaining or be aborted and retried. The retry must rerun the eligibility check.

> [!question]- Interviewer follow-ups
>
> **Is this a lost update?** No. Both writes survive. Together they violate a cross-row invariant.
>
> **Would locking each doctor’s own row help?** They would lock different rows. Coordinate on the same schedule or relevant set before evaluating the decision.
>
> **How do you test it?** Reproduce the bug with a barrier after both reads, then release both writes and observe zero doctors. For the shared schedule lock, synchronize before acquisition. Let A acquire first, verify B waits, then let A commit. B must recheck a fresh snapshot or retry and leave one doctor on call. An after-read barrier would block A while B waits for its lock. Bound all waits and release locks on failure.

> [!hint]- Quick revision
>
> Look for overlapping reads and disjoint writes that break a shared predicate.
>
> **Search terms** · write skew, snapshot isolation, serializable retry
>
> **After your attempt** · [Walk through PostgreSQL isolation and write skew](<../../../SQL and PostgreSQL Engineering/02 Operating a Growing Database/02.04 - SQL and PostgreSQL Engineering - Isolation and Write Skew.md>)
>
> [Reference](https://jepsen.io/consistency/models/snapshot-isolation)
>
> [Related question DIST-004](<01 - Distributed systems Failures and consistency.md#dist-004>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-046

Can a distributed system guarantee exactly-once execution when replies can be lost? What guarantee would you offer instead?

*Rank 30 · Transactions and recovery · Design · Medium*

> [!success]- Interview answer
>
> After a lost reply the client cannot tell whether an operation never started or completed successfully. Giving up can lose work, while retrying can run the handler again. I’d specify the observable guarantee instead. For one durable operation identity, commit the state change and recorded result atomically, then return the recorded result on retry. State how long that identity is retained and which external effects participate.

> [!example]- Reasoning and worked example
>
> A request for invoice I7 runs twice because the first response was lost. The database’s unique invoice key and transaction leave exactly one invoice. Sending the email directly in both attempts could still deliver two messages. Record a delivery intent with the invoice and use a provider that recognizes the same delivery key or reconcile uncertain sends.

> [!question]- Interviewer follow-ups
>
> **Does a queue acknowledgement establish exactly one effect?** It records delivery progress. Inspect where the business change commits relative to that acknowledgement.
>
> **Can I mark the operation complete before executing it?** A failure between the marker and the effect can silently lose the operation.
>
> **What if the deduplication entry expires?** A delayed retry can be mistaken for new work. Bound the retry horizon or retain durable business uniqueness.

> [!hint]- Quick revision
>
> Separate repeated execution from one observable committed effect and define its scope.
>
> **Search terms** · exactly once, lost reply, duplicate suppression
>
> [Reference](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)
>
> [Related question DIST-044](<06 - Distributed systems Transactions and recovery.md#dist-044>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-047

How would you reserve the last unit across two regions without overselling? Can both keep selling during a partition?

*Rank 36 · Transactions and recovery · Trace · Medium*

> [!success]- Interview answer
>
> For one remaining unit, I’d put the reservation behind one conditional decision. A region without access to that authority cannot promise the unit. For larger inventories, escrow lets regions reserve locally against previously assigned rights. The sum of outstanding rights must never exceed the remaining inventory. A partition prevents a region from borrowing unconfirmed rights from another region.

> [!example]- Reasoning and worked example
>
> Allocate six units to East and four to West. During isolation, East can accept six sales and West four. If East gets a seventh request while West still has two unused rights, East must decline or wait unless it can complete a safe rights transfer. With a single remaining right, only its owner can sell it.

> [!question]- Interviewer follow-ups
>
> **Can we copy the final right to both regions for availability?** That creates two independently spendable claims on one unit.
>
> **How do you transfer rights safely?** Make the source stop spending transferred rights before the destination can activate them, with durable transfer IDs and recovery.
>
> **Can returns restore rights?** Yes, after validating the return and ensuring a duplicate notification cannot restore the same right twice.

> [!hint]- Quick revision
>
> Allocate spendable rights once. A region can act locally only within its remaining budget.
>
> **Search terms** · escrow, invariant preservation, regional inventory
>
> [Reference](https://crdt.tech/)
>
> [Related question DIST-001](<01 - Distributed systems Failures and consistency.md#dist-001>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-048

When can a CRDT converge without coordination? Can a convergent counter enforce a stock limit?

*Rank 42 · Transactions and recovery · Explain · Medium*

> [!success]- Interview answer
>
> A conflict-free replicated data type defines update and merge rules so replicas receiving the same changes converge. For a state-based grow-only counter, each replica increments its own component and replicas merge by componentwise maximum. Reordering or repeating a state merge is harmless. Convergence alone does not ensure a business invariant held during disconnected updates.

> [!example]- Reasoning and worked example
>
> A records two sales and B records three, producing [2,0] and [0,3]. Merging gives [2,3], a total of five. Merging the same state again leaves five. If only four units were available and both regions independently accepted those sales, every replica now agrees on an oversell. Divide rights before accepting sales or coordinate the decision.

> [!question]- Interviewer follow-ups
>
> **Why not add both totals on each merge?** Repeated delivery would double-count earlier updates.
>
> **Can this counter decrement?** A grow-only counter cannot. A positive-negative counter can track increments and decrements separately, but that alone does not enforce a lower bound.
>
> **What assumption is needed for convergence?** Replicas must eventually receive the relevant updates or merged states under the data type’s delivery assumptions.

> [!hint]- Quick revision
>
> Prove the merge converges, then separately check the business invariant.
>
> **Search terms** · CRDT, grow-only counter, convergence, bounded inventory
>
> [Reference](https://crdt.tech/)
>
> [Related question DIST-047](<06 - Distributed systems Transactions and recovery.md#dist-047>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-049

How would you recover a consistent snapshot when services keep processing messages during backup?

*Rank 47 · Transactions and recovery · Design · Hard*

> [!success]- Interview answer
>
> I’d capture a consistent cut, meaning the snapshot cannot contain a receive whose send is absent. A send included without its receive represents an in-flight message that recovery must account for. In the classic Chandy-Lamport algorithm with reliable FIFO channels, a process records local state on its first marker, forwards markers before later application messages and records traffic on other incoming channels until their markers arrive.

> [!example]- Reasoning and worked example
>
> A starts with 100 and B with 50. A sends 20 and snapshots its remaining 80. B snapshots 50 before receiving that transfer. The local balances sum to 130. Recording the transfer of 20 in the channel preserves the original 150. After restore, apply that transfer once. A snapshot showing A at 100 and B at 70 would include a receive without its send.

> [!question]- Interviewer follow-ups
>
> **Why does FIFO matter?** A marker must separate traffic sent before and after the local snapshot on that channel.
>
> **Can separate database backups guarantee a consistent cut?** Independent capture times can cross a transfer. Coordinate boundaries or preserve logs and replay positions.
>
> **How would you validate a restore?** Check balances including in-flight amounts, operation IDs and missing or duplicate deliveries.

> [!hint]- Quick revision
>
> Account for local state plus messages crossing the cut. Never restore an orphan receive.
>
> **Search terms** · distributed snapshot, consistent cut, in-flight message
>
> [Reference](https://lamport.azurewebsites.net/pubs/chandy.pdf)
>
> [Related question DIST-043](<06 - Distributed systems Transactions and recovery.md#dist-043>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-050

Design a multi-region booking service. Which guarantees survive a network split, leader failure and delayed payment confirmation?

*Rank 50 · Transactions and recovery · Design · Hard*

> [!success]- Interview answer
>
> I’d define one invariant first. A seat for a particular performance can have at most one confirmed owner. Route that seat to an authoritative replicated shard and use a conditional, versioned hold. Only a side with valid quorum authority can commit a new allocation. Give payment a separate stable intent and confirm only against the active hold. During a split, permit indicative browsing elsewhere while withholding unverified commitments.

> [!example]- Reasoning and worked example
>
> East holds seat 7 for Alice under H1. Its leader fails after the hold commits. A valid successor preserves H1 and checks expiry using the agreed authority. After expiry Bob obtains H2. Alice’s late payment succeeds, but confirmation for H1 fails the ownership check. Preserve H2, record Alice’s unmatched payment and reconcile one refund. A delayed former leader cannot overwrite the new state.

> [!question]- Interviewer follow-ups
>
> **What if the quorum disappears?** Stop new authoritative allocations for that shard and retain pending operation IDs for reconciliation.
>
> **Could both regions continue selling?** They can sell disjoint preassigned inventory under exclusive rights. They cannot independently promise the same final seat.
>
> **What would you test before launch?** Exercise leader loss, split traffic, delayed payment, duplicate callbacks and failback. Verify unique seat ownership and reconcile every capture.

> [!hint]- Quick revision
>
> One allocation authority, durable hold identity, quorum-safe takeover and separate payment recovery.
>
> **Search terms** · multi-region booking, partition, late payment, failover
>
> [Reference](https://raft.github.io/raft.pdf)
>
> [Related question DIST-047](<06 - Distributed systems Transactions and recovery.md#dist-047>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)
