# High-Level Design · Messaging and collaboration

[High-Level Design interview index](<00 - High-Level Design Interview Index.md>)

[Rank 5 · HLD-023](#hld-023) · [Rank 9 · HLD-024](#hld-024) · [Rank 14 · HLD-025](#hld-025) · [Rank 26 · HLD-026](#hld-026) · [Rank 38 · HLD-027](#hld-027) · [Rank 45 · HLD-028](#hld-028)

## HLD-023

Design a real-time chat service with offline delivery and ordered conversations.

*Rank 5 · Messaging and collaboration · Design · Medium*

> [!success]- Interview answer
>
> I’d keep live connections at gateways and route sends to a conversation owner. Store messages by conversation and sequence, deduplicate a sender’s client message ID and acknowledge after the promised durable commit. Dispatch from the committed log with a durable checkpoint so a crash after acknowledgement cannot strand the message. Recheck membership before live delivery and replay. Offline devices resume from their own cursor. I’d promise ordering inside a conversation and explicitly distinguish stored, delivered and read.

> [!example]- Reasoning and worked example
>
> ~~~text
> Sender → gateway → conversation log → committed sequence
>                          ↓
>                 fan-out → online devices
> Reconnect → history API → messages after cursor
> ~~~
>
> At 20,000 messages per second and an average of four recipient devices, live fan-out can reach 80,000 deliveries per second before retries. A device last saw sequence 71 and receives 74. Buffer 74 and keep the durable cursor at 71. Request 72 onward, merge by sequence and discard the duplicate 74. Advance only through the contiguous applied range. If 72 has aged out, signal a history gap and reset from an authorized snapshot with an explicit base cursor and visible history limit. A lost sender acknowledgement is retried with the same client ID.
>
> For a small support room that accepts five seconds of delay, start with cursor polls every three seconds if the read completes within the remaining two. At 60,000 idle devices that costs 20,000 polls/s. If those reads strain storage or users need subsecond delivery, add live push while keeping the same history API. Disconnect push and verify replay from 71 still works.

> [!question]- Interviewer follow-ups
>
> **Why not global order?** Independent rooms need no common sequence and would share an unnecessary bottleneck.
>
> **What if a room has a million members?** Separate durable append from hierarchical fan-out and avoid writing every offline inbox synchronously.
>
> **Does WebSocket guarantee replay?** It carries a live stream. Durable history and cursors restore gaps across connections.

> [!hint]- Quick revision
>
> Acknowledge storage, order per conversation and replay from device cursors.
>
> **Search terms** · chat WebSocket offline delivery ordering fanout
>
> [Reference](https://www.rfc-editor.org/rfc/rfc6455.html) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-001](<01 - High-Level Design Requirements and capacity.md#hld-001>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-024

Design a multi-channel notification platform for transactional alerts and bulk campaigns.

*Rank 9 · Messaging and collaboration · Design · Medium*

> [!success]- Interview answer
>
> I’d record a notification intent, expand recipients under policy and route deliveries into separate transactional and bulk queues. Workers check preferences, apply channel and provider budgets, submit a stable delivery identity and record acceptance separately from delivery. Protect urgent capacity even when a large campaign or failing provider keeps bulk work queued.

> [!example]- Reasoning and worked example
>
> ~~~text
> Intent → preferences → urgent queue → reserved workers
>                     ↘ bulk queue → paced workers
> Workers → provider → delivery events → status
> ~~~
>
> A million campaign messages at 500 submissions per second take at least 2,000 seconds, about 33 minutes. If the provider supports 600 per second, reserve 100 for urgent alerts. For a single-alert policy, bind SMS and email attempts to one recipient intent with distinct channel IDs. A definitive SMS refusal can authorize one email fallback after checking consent and remaining time. A timeout alone leaves SMS unresolved. Replay the refusal and require one email intent. A delayed one-time code past its useful deadline should expire instead of joining an indefinite retry loop.
>
> One FIFO queue works while even the last alert meets its deadline. Behind a million bulk jobs at 600/s, an alert could wait over 27 minutes. Split dispatch before that backlog builds. If urgent demand rises to 150/s, reserving 100 is insufficient. Reduce bulk to at most 450/s and verify worker capacity and alert age as well as the provider rate.

> [!question]- Interviewer follow-ups
>
> **What if the provider times out after accepting?** Reconcile by its reference or use supported idempotency before resubmission.
>
> **What if a user opts out mid-campaign?** Recheck current eligibility at dispatch for optional messages.
>
> **What would you monitor?** Oldest useful message age per priority, acceptance-to-delivery lag, suppressions and duplicate reports.

> [!hint]- Quick revision
>
> Protect urgent capacity and track intent, acceptance and delivery independently.
>
> **Search terms** · notifications queue isolation priority preference provider
>
> [Reference](https://aws.amazon.com/builders-library/avoiding-insurmountable-queue-backlogs/) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-023](<04 - High-Level Design Messaging and collaboration.md#hld-023>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-025

Design a file synchronization service across laptops and phones.

*Rank 14 · Messaging and collaboration · Design · Medium*

> [!success]- Interview answer
>
> I’d separate file bytes from metadata. Devices upload missing chunks into durable storage, then commit a manifest against an expected file revision. A change log per workspace lets other devices resume from a cursor. A stale base revision triggers an explicit conflict policy, such as retaining both versions when automatic merging would lose data.

> [!example]- Reasoning and worked example
>
> ~~~text
> Device → chunk upload → object storage
>        → commit(base revision, manifest) → metadata and change log
> Other devices → changes after cursor → missing chunks
> ~~~
>
> A 100 MiB file split into 4 MiB chunks has 25 chunks. A same-length edit entirely within one chunk can require 4 MiB of upload plus metadata. Two devices edit revision 7 offline. The first commits revision 8. The second must merge or save a conflict copy instead of silently replacing 8.
>
> Keep one immutable object per revision for small files. Adopt chunk manifests when repeated large uploads justify the extra requests and reference tracking. Inserting a byte at the front can shift every fixed boundary and erase most savings. Measure uploaded bytes on actual edits. Teach readers both formats first, then write new large revisions as manifests while old revisions remain readable.

> [!question]- Interviewer follow-ups
>
> **What if upload succeeds but commit fails?** Pin chunks during upload. After pins expire, mark a chunk retiring only if no live reference or pin remains. Serialize that decision with manifest commits, which must reject retiring chunks and create references with the change record. Delete only the marked object version. Race both paths and check that every committed manifest remains readable.
>
> **What if a laptop deletes a file while a phone edits it offline?** Publish a versioned tombstone. Reject the stale edit and offer a separate conflict copy with current permission. Never recreate the deleted file silently.
>
> **What if the change cursor is too old?** Supply a consistent metadata snapshot and resume from its corresponding log position.
>
> **Why not deduplicate across every user?** Cross-tenant sharing complicates authorization and isolation. Scope reuse to an appropriate trust boundary.

> [!hint]- Quick revision
>
> Upload bytes first, commit a version atomically and resume metadata changes by cursor.
>
> **Search terms** · file sync manifest chunk upload conflict revision
>
> [Reference](https://www.postgresql.org/docs/current/tutorial-transactions.html) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-003](<01 - High-Level Design Requirements and capacity.md#hld-003>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-026

Design a collaborative document editor with offline edits and undo.

*Rank 26 · Messaging and collaboration · Design · Hard*

> [!success]- Interview answer
>
> I’d clarify whether offline users must merge automatically. For occasional conflicts, version checks and explicit resolution may suffice. For real-time editing with long offline periods, use an established collaborative data type with stable operation identities and causal metadata. Persist accepted changes, distribute updates through document sessions and checkpoint snapshots. Presence and cursor movements can expire independently.

> [!example]- Reasoning and worked example
>
> ~~~text
> Editors → local edits → document session → change log → peers
> Offline resume → snapshot + missing operations → merge
> ~~~
>
> A room with 100 people making two edits per second produces 200 incoming operations and up to 19,800 peer deliveries per second before batching. Start with AB. Alice inserts X after the element A while offline Bob deletes the original element B by ID. Persist each accepted operation once before acknowledging. Deliver both orders and repeat the insert ID. Both replicas must show AX. Undo Alice’s insertion by targeting X. Both now show A, preserving Bob’s deletion.

> [!question]- Interviewer follow-ups
>
> **Why not broadcast full documents?** Large documents amplify every keystroke and obscure concurrent intent.
>
> **Can snapshots discard all history?** Preserve metadata needed by supported offline clients or require a safe resync once the history horizon expires.
>
> **What if access was revoked offline?** Check current authorization before accepting queued edits. Offer local recovery without publishing unauthorized changes.

> [!hint]- Quick revision
>
> Separate durable changes from presence and define merge and undo semantics.
>
> **Search terms** · collaborative editing CRDT offline merge operation log
>
> [Reference](https://automerge.org/docs/reference/concepts/) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-025](<04 - High-Level Design Messaging and collaboration.md#hld-025>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-027

How do you deliver live updates to a million connected clients during a reconnect storm?

*Rank 38 · Messaging and collaboration · Trace · Medium*

> [!success]- Interview answer
>
> I’d assign live connections to gateways, maintain a subscription directory and route only relevant events to each gateway. Retain ordered history for resumption. Clients reconnect with jitter and a last-seen cursor. Cap replay per client, use snapshots for old gaps and give each connection a bounded outgoing buffer so slow clients cannot consume the fleet.

> [!example]- Reasoning and worked example
>
> ~~~text
> Event log → subscription router → gateways → connected clients
> Reconnect(cursor) → limited replay or snapshot → live stream
> ~~~
>
> At one million connections and 32 KiB of application state each, budget roughly 30.5 GiB before socket buffers and runtime overhead. Reconnecting everyone in ten seconds demands 100,000 handshakes per second. Spreading them uniformly over 100 seconds reduces the mean to 10,000 per second. Enforce admission because jitter alone cannot guarantee that rate.
>
> If each returning device needs 40 events, 10,000 reconnects/s demand 400,000 replay events/s. With 100,000/s spare, pace those recoveries below 2,500/s for headroom. A latest-score screen can use one authorized snapshot and resume after its watermark. For an audit stream requiring every event, keep replay and extend the recovery window. Recheck access on reconnect.

> [!question]- Interviewer follow-ups
>
> **How do you avoid a replay-to-live gap?** Anchor replay at a watermark and buffer or resume the live stream after that position.
>
> **What if an individual client falls behind?** Coalesce replaceable updates or disconnect with a resume instruction for required history.
>
> **What if a reconnect lands on another node?** Keep the cursor and retained history independent of the failed gateway.

> [!hint]- Quick revision
>
> Bound handshake rate, replay and per-client buffers independently.
>
> **Search terms** · WebSocket connection state reconnect storm resume replay
>
> [Reference](https://www.rfc-editor.org/rfc/rfc6455.html) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-023](<04 - High-Level Design Messaging and collaboration.md#hld-023>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-028

How would you implement deletion across primary records, replicas, caches, indexes and backups?

*Rank 45 · Messaging and collaboration · Design · Hard*

> [!success]- Interview answer
>
> I’d inventory authoritative and derived copies, define the retention policy and prevent new reads from the point of accepted deletion. Commit a serving restriction with the durable versioned deletion intent before acknowledging acceptance. Require a current authoritative check ordered after any prior deletion on every read path, including cache hits and downloads. Withhold data if that check is unavailable. Propagate the removal to caches, replicas, search and object storage. Require progress evidence per destination. For retained backups, document expiry and enforce deletion replay before restored data can serve users.

> [!example]- Reasoning and worked example
>
> ~~~text
> Delete request → authority and deletion record → downstream removals
> Restore snapshot → replay applicable deletions → verify → enable reads
> ~~~
>
> Profile 8 is removed at version 12. A stalled indexer later receives an update at version 11. A deletion watermark blocks re-creation. Pause downstream processing and force a version 11 cache hit after acceptance. The caller must receive no profile, snippet or download grant. A backup taken before version 12 still contains the profile. Restore it in isolation and apply the independent deletion history before exposing the repaired service.
>
> Ask whether an old direct download URL still works. For an immediate cutoff, route downloads through a current access check and restrict direct origin access. Retire or revoke existing bypass grants before offering that promise. If an old grant cannot be revoked, block new grants and distinguish request receipt from effective cutoff until it expires. Retest the old URL after acceptance.

> [!question]- Interviewer follow-ups
>
> **Can you promise every copy disappears immediately?** State separate deadlines for serving access, active copies and retained backups. Verify applicable retention obligations.
>
> **How long must a deletion marker survive?** Until no supported older replay or restore can reintroduce data without consulting deletion history.
>
> **How do you verify completion?** Reconcile destination acknowledgements with storage checks and run a restore exercise.

> [!hint]- Quick revision
>
> Stop serving first, propagate versioned removal and prevent resurrection during replay or restore.
>
> **Search terms** · data deletion tombstone backup restore cache search
>
> [Reference](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/business-continuity-plan-bcp.html) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-021](<03 - High-Level Design Storage and distribution.md#hld-021>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)
