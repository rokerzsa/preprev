# Production Engineering and Troubleshooting · Reliability and capacity

[Production Engineering and Troubleshooting interview index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

[Rank 19 · PROD-039](#prod-039) · [Rank 24 · PROD-040](#prod-040) · [Rank 31 · PROD-041](#prod-041) · [Rank 37 · PROD-042](#prod-042) · [Rank 43 · PROD-043](#prod-043) · [Rank 48 · PROD-044](#prod-044)

## PROD-039

How would you load-test an API before a tenfold morning surge?

*Rank 19 · Reliability and capacity · Design · Medium*

> [!success]- Interview answer · first response
>
> I’d model the expected arrival curve, endpoint mix, payload sizes, hot keys and dependency budgets. Agree on safe test scope, abort limits and success criteria for customer outcomes and tail latency. Use controlled data and a rate-driven workload so slow responses do not silently reduce offered demand. Run a baseline, a sharp ramp, a sustained peak and a recovery phase.

> [!example]- Evidence and worked resolution · predict the result first
>
> Normal traffic is 200 requests per second. Reproduce a jump to 2,000 within one minute while cold instances take 90 seconds to become useful. Measure offered, started, completed and rejected requests separately. If intake reaches 2,000 while useful capacity is 1,400 for 30 seconds, up to 18,000 requests can accumulate without shedding. Test pre-scaling and bounded admission.

> [!question]- Interviewer follow-ups
>
> **Why include realistic data sizes?** A tiny dataset can fit entirely in cache and hide production I/O and lock costs.
>
> **What should stop the test?** Exceeded error limits, uncontrolled queue growth or unexpected effects beyond the authorized environment.
>
> **What do you verify afterward?** Queues drain, capacity returns to normal, no duplicate effects appear and the load generator itself was not saturated.

> [!hint]- Quick revision
>
> Test arrival shape, useful completions and recovery. Keep the generator independent of response speed.
>
> **Search terms** · load testing spike cold start throughput open workload
>
> [Reference](https://sre.google/sre-book/handling-overload/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-032](<04 - Production Engineering and Troubleshooting Data and queues.md#prod-032>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-040

How do you turn a 99.9% SLO into an error budget and a release decision?

*Rank 24 · Reliability and capacity · Evaluate · Easy*

> [!success]- Interview answer · first response
>
> I’d define the unit of measurement, eligible requests and the window. For a 99.9% success objective the error allowance is 0.1% of eligible events. Compare consumed and remaining budget with recent burn and upcoming release risk. A depleted budget should trigger the team’s reliability policy while leaving room for changes that reduce active risk.

> [!example]- Evidence and worked resolution · predict the result first
>
> For one million eligible requests in the measured window, 1,000 bad requests consume the whole budget. With 700 already bad, 300 remain at that denominator. A recent 1% failure rate is ten times the allowed error fraction. Investigate the active burn before widening a risky rollout. In a rolling window the denominator and expiring events will change.

> [!question]- Interviewer follow-ups
>
> **Can I convert that directly to minutes of downtime?** Only for a time-based objective or a justified traffic assumption. A request-based budget weights busy periods differently.
>
> **What if a duplicate charge occurs inside the budget?** Financial correctness needs independent guardrails. A general availability allowance cannot authorize harmful effects.
>
> **How do you avoid reacting to one noisy minute?** Pair short and longer burn windows and inspect request volume.

> [!hint]- Quick revision
>
> Specify the eligible denominator, compute the remaining allowance and compare current burn with risk.
>
> **Search terms** · SLI SLO error budget burn rate release decision
>
> [Reference](https://sre.google/workbook/alerting-on-slos/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-004](<01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-004>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-041

How would you estimate safe capacity from throughput, latency and concurrency?

*Rank 31 · Reliability and capacity · Evaluate · Medium*

> [!success]- Interview answer · first response
>
> I’d measure admitted and completed operations over a stable interval, along with mean residence time and tail latency. Average concurrency is throughput times mean time in the system for the same population. Increase offered traffic gradually and identify where useful completions stop rising or the latency objective fails. Safe capacity must preserve headroom for bursts and failures.

> [!example]- Evidence and worked resolution · predict the result first
>
> At 800 completed requests per second and 250 ms mean residence time, expect about 200 in-flight requests in steady state. At a higher offered rate, completed throughput stays near 800 and the queue grows. That new interval is not stable enough to size from the same formula. Find whether CPU, database, worker slots or another dependency is limiting useful work.

> [!question]- Interviewer follow-ups
>
> **Why not multiply by p99?** The average relationship uses the mean. Measure tail behavior separately with realistic arrival patterns.
>
> **What if rejections keep latency low?** Track successful useful throughput, offered traffic and rejection rate together.
>
> **How much headroom is enough?** Test the actual burst, maintenance and failure scenarios the service promises to survive.

> [!hint]- Quick revision
>
> Match units and populations, find the saturation point and validate the surviving margin.
>
> **Search terms** · Little law capacity throughput concurrency latency load test
>
> [Reference](https://sre.google/sre-book/handling-overload/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-039](<05 - Production Engineering and Troubleshooting Reliability and capacity.md#prod-039>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-042

Cloud spend spikes overnight without more successful requests. How do you triage it?

*Rank 37 · Reliability and capacity · Diagnose · Medium*

> [!success]- Interview answer · first response
>
> I’d verify the billing window, account and service and compare usage quantities with price or discount changes. Normalize by successful operations and split the increase by usage type, Region and environment. Correlate the first abnormal interval with changes to logging, transfer paths, retries and capacity. Mitigate the largest confirmed driver while protecting critical evidence and resilience.

> [!example]- Evidence and worked resolution · predict the result first
>
> Orders stay at 500,000 per day while a debug change increases average logging from 4 KB to 64 KB per order. That adds 30 GB per day in decimal units before indexing and replication. Compare actual ingestion bytes with this estimate, restore normal diagnostic sampling where appropriate and verify the next usage report. Keep required audit records intact.

> [!question]- Interviewer follow-ups
>
> **What if bill data is delayed?** Use near-real-time usage metrics as a leading signal and reconcile them with billed units later.
>
> **Could failed operations explain flat successful volume?** Yes. Compare all attempts and retries with successful orders and downstream calls.
>
> **What control would you add?** Usage anomaly alerts tied to the owning team and a cost-per-success trend with a release annotation.

> [!hint]- Quick revision
>
> Separate usage from price, find the changed dimension and validate savings without losing coverage.
>
> **Search terms** · cloud spend anomaly Cost Explorer logging NAT unit cost
>
> [Reference](https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-041](<05 - Production Engineering and Troubleshooting Reliability and capacity.md#prod-041>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-043

How do you distinguish a brief burst from sustained capacity exhaustion?

*Rank 43 · Reliability and capacity · Compare · Medium*

> [!success]- Interview answer · first response
>
> I’d graph offered arrivals, admissions, useful completions, rejections and oldest queued work on the same time scale. A burst can leave a temporary queue that clears with spare capacity. Sustained overload keeps age or rejection rates rising after expected scaling delay. Compare against the user deadline because even a short burst can exhaust an interactive latency budget.

> [!example]- Evidence and worked resolution · predict the result first
>
> At 1,200 requests per second against 1,000 useful completions for 30 seconds, up to 6,000 requests accumulate. Returning to 800 arrivals gives 200 spare completions per second, clearing the queue in another 30 seconds if nothing expires. If demand stays at 1,100, backlog continues growing. Bound intake and avoid accumulating requests that cannot finish in time.

> [!question]- Interviewer follow-ups
>
> **Why could queue depth be flat during overload?** A full queue may reject new work. Check rejections and timeouts alongside depth.
>
> **What if CPU remains low?** Investigate connection limits, external services and lock waits before adding compute.
>
> **How would you prove the chosen action worked?** Verify falling age, correct completion rates and no hidden loss or duplicate processing.

> [!hint]- Quick revision
>
> Track the slope of unfinished work, admission losses and the time customers can actually wait.
>
> **Search terms** · burst sustained overload queue age backpressure capacity
>
> [Reference](https://sre.google/sre-book/handling-overload/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-036](<04 - Production Engineering and Troubleshooting Data and queues.md#prod-036>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-044

A load test passed, but production saturated at half the tested throughput. Why?

*Rank 48 · Reliability and capacity · Evaluate · Medium*

> [!success]- Interview answer · first response
>
> I’d verify that the test generated the claimed offered rate and measured the same unit of success as production. Compare payloads, tenant skew, data size, cache warmth, authentication, dependencies, resource limits and background work. Closed-loop clients may issue fewer requests as latency grows, hiding overload. Identify the first phase where the production path differs.

> [!example]- Evidence and worked resolution · predict the result first
>
> The test used 500 synchronous clients and 100 ms average responses with no think time, sustaining around 5,000 requests per second. Production doubles mean response time to 200 ms because it exercises a realistic downstream call. The same concurrency would sustain around 2,500 per second. Repeat with representative latency and an arrival-rate model that records unmet and rejected work.

> [!question]- Interviewer follow-ups
>
> **How do you detect a generator bottleneck?** Measure scheduled versus started requests, generator CPU, sockets and dropped iterations.
>
> **Why can a small test dataset overstate capacity?** It may fit completely in cache and reduce query and storage work.
>
> **What evidence supports an updated capacity claim?** Repeatable runs at the target mix with accepted latency, business success and stable backlog through recovery.

> [!hint]- Quick revision
>
> Compare offered load, concurrency and business work. Check whether the test slowed down with the system.
>
> **Search terms** · load test coordinated omission throughput latency concurrency
>
> [Reference](https://sre.google/sre-book/handling-overload/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-039](<05 - Production Engineering and Troubleshooting Reliability and capacity.md#prod-039>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)
