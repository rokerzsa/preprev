# Distributed systems · Time and ordering

[Distributed systems interview index](<00 - Distributed systems Interview Index.md>) · [Distributed systems course](<../../../Distributed Systems/00.01 - Distributed Systems - Start Here.md>)

[Rank 13 · DIST-037](#dist-037) · [Rank 20 · DIST-038](#dist-038) · [Rank 24 · DIST-039](#dist-039) · [Rank 34 · DIST-040](#dist-040) · [Rank 40 · DIST-041](#dist-041) · [Rank 46 · DIST-042](#dist-042)

## DIST-037

Why can two servers disagree about which update happened first? Compare wall clocks, monotonic clocks and logical clocks.

*Rank 13 · Time and ordering · Explain · Easy*

> [!success]- Interview answer
>
> A wall clock estimates calendar time. Machines have different offsets and clock corrections can move readings. A monotonic clock is useful for elapsed time within one clock domain, such as timing a request in one process. Its absolute value generally has no shared meaning across machines. Logical clocks advance with events and messages so we can preserve causal ordering without relying on synchronized physical time.

> [!example]- Reasoning and worked example
>
> Server A timestamps a send at 12:00:05 and B records receipt at 12:00:03. The receive depends on the send despite appearing two seconds earlier. If A’s monotonic clock reads 200 ms when it sends and 270 ms when the reply returns, A measures a 70 ms round trip. Those readings do not reveal either one-way delay.

> [!question]- Interviewer follow-ups
>
> **Does clock synchronization eliminate ordering uncertainty?** It reduces skew but close timestamps can still overlap within the uncertainty range.
>
> **Can a logical clock give elapsed milliseconds?** A logical increment counts ordering steps and has no fixed duration.
>
> **How would you time a Java operation?** Subtract two System.nanoTime readings from the same JVM for elapsed time.

> [!hint]- Quick revision
>
> Use wall time for dates, monotonic differences for durations and message relationships for causality.
>
> **Search terms** · clock skew, monotonic time, happens-before
>
> [Reference](https://lamport.azurewebsites.net/pubs/time-clocks.pdf)
>
> [Related question DIST-002](<01 - Distributed systems Failures and consistency.md#dist-002>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-038

Given two processes exchanging messages, how do Lamport clocks advance? Can a smaller timestamp prove causation?

*Rank 20 · Time and ordering · Trace · Medium*

> [!success]- Interview answer
>
> Each process keeps a logical counter. Increment it before a local event or send, and attach the current value to outgoing messages. On receipt, take the maximum of the local and received values, then add one. If one event happened before another, its timestamp is smaller. The reverse implication fails because unrelated processes can advance independently.

> [!example]- Reasoning and worked example
>
> Both clocks start at zero. A performs a local event at 1 and sends a message at 2. Before receiving it, B performs an independent local event at 1. B receives at max(1, 2) plus one, or 3, and sends a reply at 4. A receives at 5. B’s initial 1 is smaller than A’s send at 2, but no causal path connects those events.

> [!question]- Interviewer follow-ups
>
> **What if the receiver is already at 9 and receives 2?** Its receive event gets 10.
>
> **Can equal timestamps describe causally ordered distinct events?** No. The update rule strictly increases along a causal path.
>
> **How can I sort concurrent events deterministically?** Break logical timestamp ties with a unique process ID. This imposes an order without proving causality.

> [!hint]- Quick revision
>
> Increment locally, merge by maximum plus one and remember that smaller does not imply cause.
>
> **Search terms** · Lamport clock, partial order, causality
>
> [Reference](https://lamport.azurewebsites.net/pubs/time-clocks.pdf)
>
> [Related question DIST-037](<05 - Distributed systems Time and ordering.md#dist-037>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-039

How do vector clocks distinguish an older update from a concurrent one? Show a merge.

*Rank 24 · Time and ordering · Trace · Medium*

> [!success]- Interview answer
>
> A vector clock stores a counter for each participant. Compare two vectors component by component. If one is no larger anywhere and smaller somewhere, it represents an earlier causal history. If each is larger in at least one component, the histories are concurrent. Merge the metadata by taking componentwise maxima. A new local event then increments its own component. The application still needs a rule for merging the actual values.

> [!example]- Reasoning and worked example
>
> With components ordered A, B, C, compare [2,1,0] with [1,3,0]. The first has more A history and the second has more B history, so neither dominates. Their merged context is [2,3,0]. If C records a reconciliation event, its resulting vector is [2,3,1]. Both inputs precede that event.

> [!question]- Interviewer follow-ups
>
> **What about [1,1,0] and [2,1,0]?** The first is earlier because only A increased and no component decreased.
>
> **Does merging clocks resolve conflicting addresses?** No. Choose a domain rule or show the conflict to a user.
>
> **What happens as membership grows?** Metadata grows with tracked participants. Pruning history may sacrifice precise causal comparisons.

> [!hint]- Quick revision
>
> Compare every component, merge by maximum and distinguish causal metadata from data resolution.
>
> **Search terms** · vector clocks, concurrent versions, causal dominance
>
> [Reference](https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf)
>
> [Related question DIST-038](<05 - Distributed systems Time and ordering.md#dist-038>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-040

Last-write-wins loses a customer edit after a clock jump. What alternatives would you consider?

*Rank 34 · Time and ordering · Diagnose · Medium*

> [!success]- Interview answer
>
> Last-write-wins selects a winner by an ordering rule, often a physical timestamp. A fast clock can make an older edit look newer. I’d choose a conflict policy based on the data. Use an expected revision for edits that must detect conflicts, merge independent fields when safe, or retain concurrent versions for review. A deterministic winner can produce convergence while losing an important update.

> [!example]- Reasoning and worked example
>
> A laptop running ten minutes fast saves an address at apparent time 10:10. At real time 10:05 another device corrects the postcode. Timestamp ordering keeps the older address. With revision checks, the second edit can explicitly replace the version it read or receive a conflict if the first edit was unseen. Resolve conflicting address fields together before shipping.

> [!question]- Interviewer follow-ups
>
> **Would sorting equal timestamps by node ID fix it?** It gives deterministic ties but cannot correct the wrong physical ordering.
>
> **Can every field be merged independently?** No. A street and postcode may need validation as one address.
>
> **How would you expose a conflict?** Return the current revision and competing values to an authorized editor and require a reviewed update.

> [!hint]- Quick revision
>
> Separate convergence from user intent. Detect conflicts or define a safe domain merge.
>
> **Search terms** · last-write-wins, clock skew, conditional update
>
> [Reference](https://lamport.azurewebsites.net/pubs/time-clocks.pdf)
>
> [Related question DIST-039](<05 - Distributed systems Time and ordering.md#dist-039>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-041

How would you generate globally unique IDs across regions? Does sorting them prove causal order?

*Rank 40 · Time and ordering · Design · Medium*

> [!success]- Interview answer
>
> I’d separate uniqueness, sortability and causal ordering. Random UUIDs let regions generate IDs independently with very low collision probability. Preallocated disjoint ranges provide deterministic uniqueness if allocation and recovery never reuse a range. Time-based IDs can improve index locality but need a policy for clock rollback and sequence exhaustion. Sorting identifiers alone cannot establish whether one operation caused another.

> [!example]- Reasoning and worked example
>
> Region A owns IDs 1 through 1,000 and B owns 1,001 through 2,000. B allocates 1,001 before A allocates 7, so sorting by ID reverses creation order. A generator using time, worker ID and sequence must also avoid reusing the same tuple when a worker restarts during a backward clock adjustment.

> [!question]- Interviewer follow-ups
>
> **What if a region runs out of allocated IDs during a partition?** Stop allocation or use an already reserved independent namespace. Never reuse an exhausted range.
>
> **How would you handle clock rollback?** Persist the last issued state and wait or advance a bounded logical component while preserving uniqueness.
>
> **What if a strict global sequence is required?** Serialize allocation through an agreed authority and account for the resulting latency and availability trade-off.

> [!hint]- Quick revision
>
> Choose the required property first. Identity, chronological order and causality differ.
>
> **Search terms** · UUID, range allocation, clock rollback, sortable ID
>
> [Reference](https://www.rfc-editor.org/rfc/rfc9562.html)
>
> [Related question DIST-037](<05 - Distributed systems Time and ordering.md#dist-037>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-042

Can a hybrid logical clock replace a consensus protocol? What does it preserve when physical time moves backward?

*Rank 46 · Time and ordering · Diagnose · Medium*

> [!success]- Interview answer
>
> A hybrid logical clock pairs a physical-time component with a logical counter. On a local event it keeps the larger of physical time and the prior clock component. If physical time cannot advance that component, the counter advances. Receiving a message also incorporates its timestamp so the receive event sorts after its cause. This preserves useful ordering through a backward clock step. It cannot establish which proposal a quorum accepted.

> [!example]- Reasoning and worked example
>
> A node’s last timestamp is (1000,2). Its physical clock falls to 990. The next local event gets (1000,3). A message then arrives with timestamp (1000,7) while physical time remains behind. The receive timestamp becomes (1000,8). Two isolated regions can still issue conflicting reservations even if every event has a sortable timestamp.

> [!question]- Interviewer follow-ups
>
> **Can a smaller timestamp prove causation?** No. Independent events can still sort in that order.
>
> **What if physical time jumps forward beyond both timestamps?** The new physical component can advance and the logical counter can reset to zero.
>
> **Why monitor clock drift anyway?** Causal ordering does not make an inaccurate wall clock suitable for real-time deadlines or audit times.

> [!hint]- Quick revision
>
> Keep time monotone with a logical component. Agreement requires a separate protocol.
>
> **Search terms** · hybrid logical clock, clock skew, causality
>
> [Reference](https://cse.buffalo.edu/tech-reports/2014-04.pdf)
>
> [Related question DIST-038](<05 - Distributed systems Time and ordering.md#dist-038>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)
