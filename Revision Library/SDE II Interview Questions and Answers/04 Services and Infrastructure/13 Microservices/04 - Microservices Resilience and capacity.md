# Microservices · Resilience and capacity

[Microservices interview index](<00 - Microservices Interview Index.md>)

[Rank 7 · MS-028](#ms-028) · [Rank 8 · MS-029](#ms-029) · [Rank 17 · MS-030](#ms-030) · [Rank 21 · MS-031](#ms-031) · [Rank 26 · MS-032](#ms-032) · [Rank 32 · MS-033](#ms-033) · [Rank 37 · MS-034](#ms-034) · [Rank 42 · MS-035](#ms-035) · [Rank 47 · MS-036](#ms-036)

## MS-028

Three layers each allow three total attempts. How many downstream calls can one checkout cause, and where should retries live?

*Rank 7 · Resilience and capacity · Trace · Medium*

> [!success]- Interview answer
>
> Three nested layers with three total attempts each can produce three times three times three, or 27 downstream calls for one checkout. That assumes every outer retry restarts all inner attempts and deadlines allow it. I’d choose one retry owner that understands the business operation, disable redundant retries and set an overall deadline. Retry only transient failures when repeating the operation is safe, with capped backoff, jitter and a retry budget.

> [!example]- Reasoning and worked example
>
> A gateway makes three attempts at Orders. Each Orders attempt invokes Payments three times, and each Payments invocation calls its provider up to three times. One hundred checkouts can therefore generate 2,700 provider requests. If only Payments retries up to three total attempts and all other layers call once, that upper bound falls to 300.

> [!question]- Interviewer follow-ups
>
> **What if each layer allows three retries after the original call?** That is four attempts per layer, so the bound becomes 64.
>
> **Why jitter the delay?** Randomized delays spread retry traffic when many clients fail together.
>
> **Should a declined card be retried automatically?** A definitive business rejection needs a changed condition. Treat an unknown charge outcome separately.
>
> **A model retry needs 600 reserved tokens with 400 left. A refund tool also timed out. What can run again?** The proposed model call exceeds the budget. Reduce its reservation only if the smaller call is useful and allowed. Resolve the refund by its original operation key before any repeat. A token allowance cannot establish whether the refund happened.

> [!hint]- Quick revision
>
> Multiply nested attempts, assign one owner and protect the deadline and the business effect.
>
> **Search terms** · retry amplification, exponential backoff, jitter, retry budget
>
> [Reference](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/)
>
> **After your attempt** · [Assign one retry budget across layers](<../../../Design Pattern and System Design/04 System Design Basics/04.10 - Design Pattern and System Design - Partial Failure and Resilience.md#give-one-layer-the-retry-budget>) · [AI 1.13](<../../../AI Engineering/00.01 - AI Engineering - Topic directory.md#backend>) · [Design 03.09](<../../../Design Pattern and System Design/00.07 - Design Pattern and System Design - SDE System Design Revision Index.md#03-distributed-systems>)
>
> [Related question MS-017](<03 - Microservices Transactions and recovery.md#ms-017>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-029

How does a circuit breaker differ from a timeout or a bulkhead? What happens as a dependency recovers?

*Rank 8 · Resilience and capacity · Compare · Medium*

> [!success]- Interview answer
>
> A timeout limits how long a caller waits for one attempt. A circuit breaker uses recent failures or slow calls to decide whether to admit new attempts. A bulkhead isolates capacity so one failing dependency cannot occupy every worker or connection. I’d combine them because the first wave of slow requests can exhaust a shared pool before a breaker has enough evidence to open.

> [!example]- Reasoning and worked example
>
> Recommendations normally run with the breaker closed. Limit them to ten concurrent calls and give each a short timeout. After enough failures, the breaker opens and checkout omits recommendations. After a cooldown, half-open mode permits a few probes. Healthy probes close the circuit, while renewed failures reopen it. Payment decisions still need authoritative evidence.

> [!question]- Interviewer follow-ups
>
> **Does the timeout stop remote work?** The server may continue processing. Propagate deadlines and reconcile consequential operations.
>
> **Which errors should count?** Choose dependency failures and slow responses deliberately. A correct business rejection usually says little about service health.
>
> **Why limit half-open probes?** Sending the entire waiting workload at once could overwhelm a recovering dependency.

> [!hint]- Quick revision
>
> Timeout bounds waiting, breaker controls admission and bulkhead isolates capacity.
>
> **Search terms** · closed open half-open, circuit breaker, bulkhead, timeout
>
> [Reference](https://resilience4j.readme.io/docs/circuitbreaker)
>
> [Related question MS-028](<04 - Microservices Resilience and capacity.md#ms-028>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-030

Traffic jumps tenfold and adding service instances makes checkout slower. What could be saturated?

*Rank 17 · Resilience and capacity · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d split latency into queueing and execution time, then inspect database connections, lock waits, CPU, downstream quotas and retries. More instances can create more connections and contention against a fixed dependency. I’d estimate concurrent demand from throughput and time spent holding the scarce resource. Protect the bottleneck with admission limits and bounded queues while investigating slow queries or hot records.

> [!example]- Reasoning and worked example
>
> At 100 requests per second with 50 ms of database connection use each, average active demand is five connections. At 1,000 it is 50 if service time stays constant. If contention raises hold time to 200 ms, sustaining that rate would need 200 active connections. Twenty instances with pools of 20 can offer 400 connections to a database budgeted for 100.

> [!question]- Interviewer follow-ups
>
> **Why not simply raise the connection limit?** Extra concurrent queries may worsen lock and CPU contention. Measure useful throughput first.
>
> **What if CPU is low?** Check lock waits, connection acquisition and a single hot key that serializes updates.
>
> **When do you remove admission limits?** Increase admitted traffic gradually while watching queue age, successful throughput and tail latency.

> [!hint]- Quick revision
>
> Locate the queue, estimate concurrency and cap aggregate demand before adding workers.
>
> **Search terms** · saturation, connection pool, admission control, Little’s law
>
> [Reference](https://sre.google/sre-book/handling-overload/)
>
> [Related question MS-028](<04 - Microservices Resilience and capacity.md#ms-028>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-031

Checkout has 800 milliseconds to respond. How would you divide that budget across serial calls, parallel reads and a retry?

*Rank 21 · Resilience and capacity · Trace · Medium*

> [!success]- Interview answer
>
> I’d start with an absolute deadline at checkout, reserve time for local work and returning the response, then give each dependency the smaller of its configured cap and the remaining usable time. Serial calls consume the budget in sequence. Independent reads can overlap. A retry needs enough time for backoff, a useful attempt and everything still required after it. I’d measure actual elapsed time before starting each step.

> [!example]- Reasoning and worked example
>
> Reserve 100 ms of 800 for local handling and response. Parallel reads capped at 120 and 180 ms cost up to 180 on the critical path. A serial reservation gets 200 ms, leaving 320. If the first attempt fails transiently and repeating the reservation is safe, allow 40 ms backoff and a 200 ms retry. That leaves 80 ms slack after the reserved 100.

> [!question]- Interviewer follow-ups
>
> **What if 150 ms disappeared in a queue?** The original deadline still applies. Skip a retry that no longer fits.
>
> **Why not assign the full 800 ms to every call?** Independent timeouts can add up beyond the caller’s deadline and leave work running after it gives up.
>
> **What if the reservation result is unknown?** Use its stable intent key and status contract before issuing another reservation.

> [!hint]- Quick revision
>
> Reserve response time, add serial work, take the longest parallel branch and recheck remaining time.
>
> **Search terms** · deadline propagation, critical path, retry budget
>
> [Reference](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/)
>
> **After your attempt** · [Pass the remaining time to the next service](<../../../Design Pattern and System Design/04 System Design Basics/04.02 - Design Pattern and System Design - Request Lifecycle and HTTP.md#carry-the-remaining-deadline>) · [AI 1.14](<../../../AI Engineering/00.01 - AI Engineering - Topic directory.md#backend>)
>
> [Related question MS-028](<04 - Microservices Resilience and capacity.md#ms-028>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-032

A slow recommendations service consumes the checkout thread pool. How would you preserve ordering capacity?

*Rank 26 · Resilience and capacity · Design · Medium*

> [!success]- Interview answer
>
> I’d take optional recommendations off the critical path wherever possible. If checkout still requests them, isolate their in-flight work with a concurrency limit, separate connection capacity and a short deadline. Reject excess optional work immediately and render checkout without it. Reserve resources for order creation and payments. A circuit breaker can stop further calls during sustained failure, but the concurrency limit protects us from the first wave.

> [!example]- Reasoning and worked example
>
> A pool of 80 request workers can stall when 80 recommendation calls hang. Cap that branch at eight concurrent calls with no waiting queue and release permits when the underlying work ends. The ninth caller skips recommendations. Verify that the fallback avoids the same exhausted database or network pool.

> [!question]- Interviewer follow-ups
>
> **Would virtual threads solve this?** They reduce the cost of blocked threads but cannot create more connections or downstream capacity.
>
> **What if cancelling the local wait leaves remote calls active?** Track actual in-flight requests and propagate deadlines to the dependency.
>
> **How do you test isolation?** Delay only recommendations under load and measure successful orders, checkout latency and pool waits.

> [!hint]- Quick revision
>
> Limit optional work at the scarce resource and verify checkout under injected delay.
>
> **Search terms** · bulkhead, bounded concurrency, graceful degradation
>
> [Reference](https://sre.google/sre-book/handling-overload/)
>
> [Related question MS-029](<04 - Microservices Resilience and capacity.md#ms-029>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-033

A failing dependency recovers but the backlog keeps growing. How do you drain it without another outage?

*Rank 32 · Resilience and capacity · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d measure the rate of new work and the rate of successful completions, including retries. The backlog shrinks only if completions exceed arrivals. Reserve capacity for live requests and feed old work through a bounded replay rate. Watch queue age, errors and downstream saturation. Deduplicate repeated commands and revalidate time-sensitive operations before applying them.

> [!example]- Reasoning and worked example
>
> A backlog contains 36,000 jobs. The dependency safely completes 120 per second and new requests consume 100. At 20 spare completions per second, draining takes 1,800 seconds, or 30 minutes. If we limit replay to ten per second for headroom, expect one hour. If live arrivals rise above 120, adding replay workers alone cannot help.

> [!question]- Interviewer follow-ups
>
> **Why track oldest age as well as depth?** A small group of stuck jobs can remain invisible while newer work drains.
>
> **What about a permanently invalid job?** Isolate it with failure context and an owned repair path instead of retrying endlessly.
>
> **When would you reduce replay?** Back off when live latency, errors or downstream queues rise above the safe operating range.

> [!hint]- Quick revision
>
> Drain time equals backlog divided by sustainable spare throughput. Protect current traffic.
>
> **Search terms** · backlog recovery, replay throttling, throughput
>
> [Reference](https://sre.google/sre-book/handling-overload/)
>
> [Related question MS-030](<04 - Microservices Resilience and capacity.md#ms-030>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-034

When is a stale fallback acceptable? Compare recommendations, stock promises and payment decisions.

*Rank 37 · Resilience and capacity · Choose · Medium*

> [!success]- Interview answer
>
> I’d classify the consequence of being wrong. Stale recommendations may be acceptable if they respect visibility rules and an age limit. A stock display can sometimes be an estimate, but reserving inventory requires an authoritative decision. For payment, preserve verified historical facts and report an unresolved attempt as pending. Never infer approval from an old successful payment.

> [!example]- Reasoning and worked example
>
> The catalog shows one item from a 30-second-old snapshot. Another buyer has since reserved it. Checkout asks Inventory for a hold and gets unavailable. Drop the stale recommendation and explain the stock change. If the payment service also times out, inspect the actual attempt record before telling the customer whether money moved.

> [!question]- Interviewer follow-ups
>
> **How do you choose maximum staleness?** Consider the rate of change, cost of error and user expectation for that field.
>
> **Can stale content cross tenants?** No. Access validity is a prerequisite even for optional cached data.
>
> **What if the fallback itself fails?** Keep the optional path bounded and omit it rather than starting a second cascade.

> [!hint]- Quick revision
>
> Stale hints can aid browsing. Commitments require authoritative evidence.
>
> **Search terms** · fallback, stale data, fail closed, graceful degradation
>
> [Reference](https://sre.google/sre-book/handling-overload/)
>
> [Related question MS-037](<05 - Microservices Queries and consistency.md#ms-037>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-035

A service receives 1,200 requests per second and each holds a connection for 50 milliseconds. How would you size and validate the pool?

*Rank 42 · Resilience and capacity · Trace · Medium*

> [!success]- Interview answer
>
> Using Little’s law under steady load, 1,200 requests per second times 0.05 seconds of connection occupancy gives 60 active connections on average across the fleet. That assumes one checkout of a connection per request and measures actual hold time. I’d treat 60 as a demand estimate, then size within the database’s sustainable capacity and validate burst and tail behavior under load.

> [!example]- Reasoning and worked example
>
> With six evenly loaded instances, the average is ten active connections each. If the database allows this service 90 connections, six pools capped at 15 use the whole allocation. A rolling release with two extra instances could offer 120. Reduce the per-instance cap or use a shared admission limit and retest acquisition waits.

> [!question]- Interviewer follow-ups
>
> **What if requests hold connections for 100 ms?** At the same throughput the average demand doubles to 120.
>
> **Can I multiply throughput by p99 hold time to get exact p99 concurrency?** No. Arrival patterns and overlapping durations matter. Measure concurrency directly.
>
> **What would you optimize first?** Avoid holding connections during remote calls and inspect long transactions, slow queries and lock waits.

> [!hint]- Quick revision
>
> Multiply throughput by mean hold time, then budget across replicas and deployment overlap.
>
> **Search terms** · Little’s law, pool sizing, connection occupancy
>
> [Reference](https://sre.google/sre-book/handling-overload/)
>
> [Related question MS-030](<04 - Microservices Resilience and capacity.md#ms-030>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-036

One tenant is flooding a shared service. How would you limit damage without starving normal traffic?

*Rank 47 · Resilience and capacity · Design · Medium*

> [!success]- Interview answer
>
> I’d identify the tenant from trusted request context, then enforce a per-tenant rate and concurrency budget alongside a global capacity ceiling. Separate expensive operations from cheap reads and use fair scheduling for queued work. Bound queues and reject excess requests early with useful retry guidance. Measure each tenant’s successful throughput and wait time so a healthy global average cannot hide starvation.

> [!example]- Reasoning and worked example
>
> A service sustains 500 jobs per second. One tenant sends 900 while the others together need 250. Under contention, limit the noisy tenant to 200 jobs per second and serve the other 250, leaving 50 for variation. Permit borrowing idle capacity only if it can be reclaimed when other tenants return.

> [!question]- Interviewer follow-ups
>
> **Why limit concurrency as well as rate?** Slow work can accumulate even at a permitted arrival rate.
>
> **How do you avoid multiplying quotas across replicas?** Coordinate a shared budget or allocate bounded portions to replicas and account for scaling.
>
> **What if jobs have very different costs?** Charge weighted units based on measured resource use and isolate particularly heavy workloads.

> [!hint]- Quick revision
>
> Protect each tenant’s share and the fleet’s total capacity. Bound both arrivals and work in flight.
>
> **Search terms** · tenant fairness, rate limit, noisy neighbor
>
> [Reference](https://sre.google/sre-book/handling-overload/)
>
> [Related question MS-032](<04 - Microservices Resilience and capacity.md#ms-032>) · [Return to ranked index](<00 - Microservices Interview Index.md>)
