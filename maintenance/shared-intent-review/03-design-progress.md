# 03 · Design patterns and system design — current source review

This log records current findings in the order of [the original inventory](03-design.md). The inventory describes the pre-edit state. Manual verification is pending.

| Order | Note | Finding and disposition | Manual verification |
|---:|---|---|---|
| 001 | Start Here | Scope, course boundaries, attempt-first case practice and Java setup are explicit; retained. | Open the course route and an independent case prompt. |
| 002 | Reading Index | The course route connects patterns, LLD, system design and independent practice; retained. | Follow the numbered route and case index. |
| 003 | Course Intent | Learning outcomes, course ownership and practice evidence align with the shared intent; retained. | Check how the track divides material with Java, DSA and graph theory. |
| 004 | Overall Roadmap | Prerequisites and checkpoints cover foundations through independent cases; retained. | Follow a phase and explain its readiness prompt. |
| 005 | Syllabus | The pattern inventory, basics, companions and case routes are explicit; retained. | Open one pattern and one system design companion. |
| 006 | File Hierarchy | Lists course units, applied extensions and separate prompt/worked-design pairs; retained. | Compare the hierarchy with the rendered case and basics indexes. |
| 007 | System Design Revision Roadmap | Quick revision and longer case rehearsal connect questions, lessons and worked designs; retained. | Choose a row and try its question before opening the drill. |
| 008 | SDE System Design Revision Index | Reviewed the ten 20-topic tables and their follow-ups. Clarified three questions whose quick answers needed unstated assumptions: CDN byte hit rate, the completed Kafka offset prefix, and batch size/timing for the fanout budget. | Attempt 01.13, 04.05 and 06.05 before opening their phase quick answers; follow their linked readings and drills. |
| 009 | Design Foundations | The seat example identifies state ownership and distinguishes its sequential model from concurrent enforcement; retained. | Sketch both customers' attempts and identify the authoritative guard. |
| 010 | Requirements and Quality Goals | Freshness, hard outage cutoff, correctness and uncertain replies are explicitly separated; retained. | Trace the two cache ages and answer the changed freshness requirement. |
| 011 | Domain Models, State, and Invariants | Hold identity, expiry and guarded transitions include delayed requests and cleanup; retained. | Trace H1 and H2 and reason about the post-lock expiry check. |
| 012 | Interfaces, Composition, and Contracts | Mutable inputs and provider outcomes show the ownership and unknown-result boundaries; retained. | Compare the two request snapshots and explain an unknown provider outcome. |
| 013 | SOLID and Design Trade-offs | Each principle has a concrete booking or provider change and an alternative; retained. | Explain the mail-provider timeout and the dependency boundary before revealing recall. |
| 014 | Design Diagrams and Communication | Diagrams distinguish transactional commit, lost reply and asynchronous email; retained. | Trace retry and expired-hold paths on the sequence and state diagrams. |
| 015 | Pattern Reading Index | All families, comparison routes and mixed scenarios have a separate answer key; retained. | Attempt an unnamed scenario before opening the key. |
| 016 | Abstract Factory | The family selection example and new-product trade-off are clear; retained. | Explain the change for a new theme versus a required toolbar. |
| 017 | Builder | The director, representation-specific builders and validation are distinguished; retained. | Trace the changed expiry and added output format. |
| 018 | Factory Method | The practice question repeated SMS already shown in the example; changed it to push notifications. | Design the new sender and creator before opening the answer. |
| 019 | Prototype | Copy behavior, immutable settings and separate mutable progress are explicit; retained. | Explain the new preset and which state must not be shared. |
| 020 | Singleton | Class-loader/process scope and counter atomicity are explicit; retained. | Explain the two-process and separate-class-loader cases. |
| 021 | Adapter | The practice question repeated the example; changed it to a timeout and an unknown outcome. | Decide the adapter and worker behavior before opening the answer. |
| 022 | Bridge | Independent alert and transport axes are illustrated; retained. | Explain which code changes for chat delivery and for a new alert. |
| 023 | Composite | The original practice repeated the worked tree; replaced it with a larger tree and shared-file contract. | Sum the tree and decide occurrence versus unique storage before revealing the answer. |
| 024 | Decorator | The original practice repeated wrapper reversal from the example; changed it to logging around retries. | Trace per-attempt versus overall logging and retry safety. |
| 025 | Facade | Replaced the repeated sold-out example with an uncertain payment outcome and transaction boundary. | Explain what a facade cannot guarantee after a timeout. |
| 026 | Flyweight | Replaced the repeated glyph example with unbounded styles and shared-thread ownership. | Choose registry coordination and lifetime before revealing the answer. |
| 027 | Proxy | Replaced the repeated denial example with authorization revocation after caching. | Decide whether cached data may be returned after access changes. |
| 028 | Chain of Responsibility | Changed order and fallback practice tests handler selection; retained. | Trace billing and export after reordering the handlers. |
| 029 | Command | Replaced repeated lamp buttons with restart and uncertain payment recovery. | Identify durable command data and safe retry conditions. |
| 030 | Interpreter | Replaced repeated weekday evaluation with a changed expression and parser boundary. | Construct the new tree and explain validation. |
| 031 | Iterator | Replaced repeated independent positions with remote pagination and cancellation. | Specify cursor ownership, resource lifetime and listing consistency. |
| 032 | Mediator | Practice extends the coordination with a third widget and keeps the list decoupled; retained. | Locate the third reaction and name the mediator's coupling cost. |
| 033 | Memento | Replaced repeated local restore with an external effect that a snapshot cannot undo. | Separate restored state from the already-sent document. |
| 034 | Observer | Snapshot membership and durable delivery boundaries are clear; retained. | Trace subscription during dispatch and the process-failure case. |
| 035 | State | Replaced the repeated two-call trace with concurrent service instances and an authoritative guard. | Explain why local state objects cannot ensure one durable confirmation. |
| 036 | Strategy | Replaced repeated prices with an incompatible units and preconditions contract. | Decide whether the new policy is substitutable. |
| 037 | Template Method | Semicolon input changes the format while preserving shared validation; retained. | Trace the blank first field through the fixed sequence. |
| 038 | Visitor | Replaced the already-demonstrated node count with maximum depth and a new multiplication type. | Describe the new visitor and the effect of the new node type. |
| 039 | LLD Reading Index | The prompt route covers ownership, concurrent callers, lost replies and separate worked cases; retained. | Attempt the four short scenarios before opening their checks. |
| 040 | Feature Design from Requirements to Objects | Release authorization, expiry and lost-reply extension are explicit; retained. | Trace the release, then design replay under the same operation key. |
| 041 | APIs, State Transitions, and Error Behavior | Authentication, intent fingerprint, expiration and unknown commit outcomes are distinguished; retained. | Trace K1 and K2 and explain what a conflict can establish. |
| 042 | Concurrency, Persistence Boundaries, and Tests | Local race and shared-authority boundaries are explicit; document edits distinguish version guards from saved outcomes. | Trace both races and the saved-result replay on paper. |
| 043 | Seat Reservation in Java | The JDBC example classified a timeout thrown by `commit()` as an ordinary timeout unless it also looked like a connection failure. It now conservatively treats either timeout or connection failure after commit starts as an unknown outcome, preserving same-key recovery. | Read the commit catch and trace a timeout at commit: the connection is retired and recovery uses the same authorized key; no rollback or success is assumed. |
| 044 | System Design Basics Index | Ordered basics, companions, worked extensions and decision checklist are connected; retained. | Choose a scenario and attempt it before opening its answer. |
| 045 | Requirements and Quality Goals | SLO populations, freshness, conflicts and client-side loss are separated; retained. | Recalculate the incident service and client results. |
| 046 | Request Lifecycle and HTTP | DNS, connection reuse, admission, deadlines and retry ownership include stated assumptions; retained. | Trace the retry budget and zone-loss admission. |
| 047 | APIs and Access Control | Pagination, current authorization, conditional edits and durable admission have distinct contracts; retained. | Trace changed permissions between pages and a same-key job replay. |
| 048 | Capacity Estimates | Read admission and queue-drain calculations state rates, units and failure assumptions; retained. | Work the zone-loss and backlog drills before opening their checks. |
| 049 | Data Models and Access Patterns | PostgreSQL and DynamoDB paths, query execution and recovery drills distinguish authority from projections; retained. | Trace the cross-tenant join and empty filtered page. |
| 050 | Transactions and Concurrent Writes | Guarded writes, write skew, rollback and uncertain commit outcomes are distinct; retained. | Work both transfer orders and the failed credit case. |
| 051 | Caching and Freshness | Version fences, source deadlines, coalescing and admission bound stale data and origin load separately; retained. | Work the hot-key versus distinct-key admission counts. |
| 052 | Replication, Partitioning, and Consistency | Acknowledgement, read authority, shard transfer and partial-page behavior are scoped; retained. | Trace lagging replica read and incomplete shard page. |
| 053 | Queues and Reliable Delivery | Outbox handoff, per-consumer deduplication and quarantine have separate durable boundaries; retained. | Trace redelivery to two independent consumers and event ordering. |
| 054 | Partial Failure and Resilience | The earlier four-policy burst comparison and retry/resource ownership are present; retained. | Compare all four policies and the timeout-held connection case. |
| 055 | Security and Production Operations | Cache containment, compatible migrations and recovery evidence preserve the booking invariant; retained. | Trace revoked-field containment and the recovery fence. |
| 056 | Architecture Boundaries | The paid extension separates authorization, seat authority and an uncertain void; retained. | Trace a timed-out confirmation and identify the evidence required for a void. |
| 057 | Idempotency and Safe Retries | The short-transaction description omitted the hold authorization before key reservation specified by its detailed implementation. Added that ordering to prevent exposing or reserving keys for unauthorized holds. | Trace a foreign hold with a guessed key and a matching authorized replay. |
| 058 | Database Locking and Distributed Leases | Destination publication fence and immediate grant floor are distinct, including equal-token and recovery cases; retained. | Trace A41 and B42 with and without the destination floor. |
| 059 | Redis in System Design | Cache, quota, transaction errors, connection ownership and failover limits are separated; local Redis/Jedis reproduction is explicitly pending. | Compare the four EXEC outcomes and trace joint quota failure. |
| 060 | Kafka and Messaging Choices | Delivered-prefix checkpoints, ownership loss, ordering and destination effects are distinguished; retained. | Trace offsets 42, 43 and 45 including ownership loss. |
| 061 | Choosing REST, GraphQL and gRPC | Caller shape, batching, authorization and lost-response replay are contrasted; retained. | Count the authorized batches and trace access removal before replay. |
| 062 | Sign-in, Delegation and Sessions | Authentication, delegated access, token audience and current authorization are separated; retained. | Trace logout and the copied token against the stricter requirement. |
| 063 | Choosing Technology a Team Can Operate | Fictional workload compares latency, staffing, freshness and restore dependencies; retained. | Choose under the original and changed relevance requirements. |
| 064 | Latency and Bottlenecks | The critical path and percentile counterexample distinguish trace savings from aggregate latency; retained. | Calculate all three interventions and the two p99 cases. |
| 065 | Revenue with Kafka Streams and Schema Registry | Event identity, late windows, recovery and schema availability have explicit paper traces; retained. | Replay the refund across the crash and distinguish registry outage from malformed bytes. |
| 066 | Elasticsearch Catalog Search | Query semantics, source authorization and barrier-based reindexing are separated; retained. | Compare both queries at 100, 102 and 103 before revealing the drill. |
| 067 | Booking Data and Recovery | Erasure, restore access and temporary grant evidence are separate, with jurisdictional assumptions labeled; retained. | Trace the stale export and the inherited-access exception. |
| 068 | Protecting a Public Shortener | Abuse, upstream saturation and application overload use distinct evidence and recovery gates; retained. | Work both incident cards and the appeal/revocation race. |
| 069 | Leader Reads and Membership | Successor safety, lease timing and gossip suspicion have separate traces; retained. | Calculate the lease cutoff and work the gossip rounds. |
| 070 | Bloom Filters in a Catalog | False positives, stale coverage and unsafe bit clearing are distinguished; retained. | Compute the read savings and trace the new product through a stalled updater. |
| 071 | Edge and Regional Decisions | Media capacity, policy expiry and streaming failover have explicit assumptions; retained. | Work the standby capacity, policy clock and partial-stream cases. |
| 072 | Case Study Index | Thirteen prompt/worked-design routes and a debrief checklist are available; retained. | Open a prompt first and defer its worked design. |
| 073 | Seat Reservation prompt | Independent attempt includes concurrency, stale holds and ambiguous commit changes; retained. | Sketch the claim and expiry scenarios before opening the worked design. |
| 074 | URL Redirection prompt | Attempt covers alias conflict, revoke race and stricter handoff requirement; retained. | Trace the delayed fill and cache outage independently. |
| 075 | Notification Delivery prompt | Attempt exposes provider ambiguity and concurrent opt-out decisions without a solution; retained. | Trace both workers and the preference change. |
| 076 | File Synchronization prompt | Attempt covers offline conflict, deletion, authorization and expired cursor; retained. | Sketch the reconnect and rescan paths before opening the worked design. |
| 077 | Seat Reservation worked design | Post-lock expiry, saved confirmation, group rollback and lost reply are traced; retained. | Compare the group-claim retry with the attempt-first prompt. |
| 078 | URL Redirection worked design | Unique alias ownership, bounded stale evidence and strict handoff alternatives are scoped; retained. | Trace the delayed fill and distinguish the two revocation guarantees. |
| 079 | Notification Delivery worked design | Intake, send authorization, uncertain provider outcome and resource ownership are separated; retained. | Trace the opt-out and lost-provider-reply scenario. |
| 080 | File Synchronization worked design | Sealed versions, conflict pinning, cleanup and rescan cuts are distinguished; retained. | Trace the rename and cleanup races and the expired cursor. |
| 081 | Undoable Document Editing prompt | The compound edit and redo branch can be attempted without the worked solution; retained. | Trace visible text and both histories before opening the design. |
| 082 | Undoable Document Editing worked design | Compound publication, Unicode offsets and undo/redo replay are specified; retained. | Trace the failed and successful compound edit and compare the history. |
| 083 | Search and Reindexing prompt | The candidate privacy and rebuild questions are independent of the answer; retained. | Outline visibility and rebuild safeguards before opening the design. |
| 084 | Search and Reindexing worked design | Per-document versions, contiguous checkpoints, refresh and route epochs are distinct; retained. | Trace Q's tombstone and the blocked position 101. |
| 085 | Real-Time Feed prompt | Attempt covers disconnected devices, cursor progress and changing access; retained. | Sketch the replay and unfollow scenarios before opening the design. |
| 086 | Real-Time Feed worked design | Audience revisions, durable device cursors and visibility changes have separate guards; retained. | Trace the follower generation and stale page after a visibility change. |
| 087 | Active-Active Multi-Region prompt | Seat claims and nonbinding interest invite different partition and loss decisions; retained. | Decide outcomes on both sides before reading the solution. |
| 088 | Active-Active Multi-Region worked design | Majority-backed claims and local interest set recovery have separate acknowledgement and loss guarantees; retained. | Trace the isolated leader, retry and permanently lost interest action. |
| 089 | Chat and Messaging prompt | The lost acknowledgement, multiple devices and changed membership can be attempted independently. Retained. | Sketch a retry after a lost reply and a reconnect after rejoining before opening the design. |
| 090 | Chat and Messaging worked design | Same-key receipts, membership generations and contiguous device progress address different failure modes. Retained. | Deliver 74 after 72. Keep the cursor at 72 until 73 arrives, then try a stale cursor after rejoining. |
| 091 | Video Streaming prompt | Gives byte hit rates and a live variant without revealing the calculation. Retained. | Estimate traffic at 95% and 80% before opening the solution. |
| 092 | Video Streaming worked design | Verified inventory, access checks on hits and first-frame misses are distinct. Retained. | Keep version 6 when a segment is missing. Expect 20 and 80 Gb/s at origin, and 1,895 timely starts out of 2,000. |
| 093 | Ride Matching prompt | Different request keys exercise the rider constraint independently of driver contention. Retained. | Try two devices for one rider, then two riders competing for D. |
| 094 | Ride Matching worked design | Added the fresh report needed to enter the race and explained citywide queue delays from stadium searches. | Withhold the update and exclude D. Restore it and reject late acceptance of O1 after O2 replaces it. |
| 095 | Web Crawler prompt | Provides global and single-host demand separately. Retained. | Estimate the earliest last start for 100,000 pages. |
| 096 | Web Crawler worked design | Host pacing, visit leases and parser ordering survive different failures. Retained. | Expect 199,998 seconds between first and last starts. Replay visit 1 after visit 2 and retain index version 2. |
| 097 | Scaling Chat prompt | Defined the visibility clock and asked for an independent comparison with hint acknowledgement. | Describe one failure in each direction before opening the worked design. |
| 098 | Scaling Chat worked design | Added both timing counterexamples and clarified cache isolation. Confirmed the earlier 16-hour answer is present. | Check 2/31 and 7/2 seconds for readability/acknowledgement. Recalculate 15,000, 9,259 and 2,222 requests/s. |
| 099 | Mind Maps | Pattern choices, reservation recovery and all thirteen case routes support redraw practice. Retained. | Trace a lost HTTP reply and a lost database commit reply separately. |
| 100 | References Index | Questions lead to sources and companion lessons. Retained. External availability unverified. | Follow the JDBC and idempotency entries back to the seat example. |

**Source review complete for all 100 entries.** Reader checks remain pending.
