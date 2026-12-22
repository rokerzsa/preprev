# Project Deep Dive and Resume Defence · Measurement and impact

[Project Deep Dive and Resume Defence interview index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

[Rank 4 · PROJECT-009](#project-009) · [Rank 8 · PROJECT-010](#project-010) · [Rank 12 · PROJECT-011](#project-011) · [Rank 18 · PROJECT-012](#project-012) · [Rank 23 · PROJECT-013](#project-013) · [Rank 28 · PROJECT-014](#project-014) · [Rank 33 · PROJECT-015](#project-015) · [Rank 40 · PROJECT-016](#project-016) · [Rank 46 · PROJECT-017](#project-017)

## PROJECT-009

Did the export actually get faster?

*Rank 4 · Measurement and impact · Evaluate · Medium*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I can defend faster acknowledgement for the slow cases. In a staging replay, 36 of 200 original requests hit the 30-second gateway deadline. After my API change all 200 received a job ID within two seconds. We changed what the response means. I have no comparable production or file completion measurement.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Define the clock before comparing numbers. Give the environment, denominator, observed result and missing endpoint.
>
> **Worked example** · 36 ÷ 200 gives 18% timeouts in the original run. Zero observed acceptance timeouts in the replay says nothing about a file waiting 45 seconds in the queue. Compare submission to usable file for matching sizes, counting failures separately.

> [!question]- Interviewer follow-ups
>
> **Can you claim a 15-fold speedup?** No. A deadline and an observed acknowledgement bound describe different events.
>
> **What if users never download?** Track file readiness separately from user return time.
>
> **Did production improve?** I lack that comparison. I would check duplicate submissions and completion by file size.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “cut exports from 30 seconds to two” with “all 200 staging requests received IDs within two seconds.”
>
> **Private recall** · Old clock ___, new clock ___, denominator ___, evidence gap ___.
>
> **Search terms** · resume metric, latency, export, staging
>
> [Reference](https://sre.google/sre-book/monitoring-distributed-systems/) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-001](<01 - Project Deep Dive and Resume Defence Story and scope.md#project-001>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-010

How much traffic did your system actually handle?

*Rank 8 · Measurement and impact · Explain · Medium*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I used gateway counts for a ten-minute window. We saw 12,000 submission attempts including retries and 9,000 distinct accepted jobs in the job table for the same cohort. That gives 20 attempts per second on average. The busiest one-second bucket held 85 attempts.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Give unit, endpoint, window and source. Separate a measured peak from a capacity limit.
>
> **Worked example** · 12,000 ÷ 600 = 20 attempts per second. The 3,000 difference may include invalid requests. Group by request key and outcome before labeling excess traffic as retries.

> [!question]- Interviewer follow-ups
>
> **Did that include polling?** No. Status reads had their own route counter.
>
> **Why align clocks?** A late commit may move a job into the next window. I join by submission ID.
>
> **Could it sustain 85?** A single second cannot establish sustained throughput.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “85 transactions per second” with the measured peak submission attempts.
>
> **Private recall** · Counter ___, time bucket ___, exclusions ___, peak ___.
>
> **Search terms** · traffic, RPS, throughput
>
> [Reference](https://sre.google/sre-book/monitoring-distributed-systems/) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-009](<02 - Project Deep Dive and Resume Defence Measurement and impact.md#project-009>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-011

If traffic doubled tomorrow, what would break first?

*Rank 12 · Measurement and impact · Diagnose · Hard*

> [!success]- Interview answer · first response
>
> **Fictional answer** · My first hypothesis is worker saturation. Eight slots average four seconds per job in a representative replay. That suggests about two jobs per second under steady load. Doubling arrivals from 1.5 to three would grow the backlog if service times held.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Translate available concurrency into a rough rate and name a measurement that could disprove the estimate.
>
> **Worked example** · At three arrivals and two completions per second, roughly 600 jobs accumulate in ten minutes. Replay the actual size mix and track busy slots, database waits and oldest pending age together.

> [!question]- Interviewer follow-ups
>
> **What if slots stay idle?** Inspect claim contention and upstream admission before adding workers.
>
> **Would sixteen slots fix it?** Only if storage and database capacity scale with them.
>
> **What immediate protection?** Cap admission per tenant and provide a retry window.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “we support twice the traffic” with a capacity hypothesis and test.
>
> **Private recall** · Concurrency ___, time per unit ___, rival bottleneck ___.
>
> **Search terms** · capacity, queue growth, saturation
>
> [Reference](https://sre.google/sre-book/handling-overload/) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-010](<02 - Project Deep Dive and Resume Defence Measurement and impact.md#project-010>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-012

Where did the percentage improvement on your resume come from?

*Rank 18 · Measurement and impact · Evaluate · Medium*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I reported a 40% reduction in median parsing time in a controlled benchmark. On the same input corpus and machine the median fell from 500 to 300 milliseconds. I preserved the raw runs and described it as a parser result because network and storage were excluded.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Reconstruct the baseline and denominator, then defend the comparison conditions.
>
> **Worked example** · The saving is 200 ms. Divide by the old 500 ms to get 0.40. Alternate versions after warmup, compare repeated runs and check parsed output equality before accepting the timing.

> [!question]- Interviewer follow-ups
>
> **Did throughput rise 40%?** I did not measure throughput under contention.
>
> **How about the tail?** I would show p95 and max alongside the median.
>
> **Could smaller files explain it?** Both versions used the same fixed corpus.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “application 40% faster” with the exact component, statistic and workload.
>
> **Private recall** · Before ___, after ___, denominator ___, exclusions ___.
>
> **Search terms** · benchmark, relative reduction, baseline
>
> [Reference](https://sre.google/sre-book/monitoring-distributed-systems/) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-009](<02 - Project Deep Dive and Resume Defence Measurement and impact.md#project-009>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-013

How did you know the feature was being used successfully?

*Rank 23 · Measurement and impact · Evaluate · Medium*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I defined adoption as eligible accounts starting an export and success as those accounts retrieving a valid file within a day. I joined server events by account and job, excluded test accounts and waited for the cohort to mature.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Define eligibility, deduplication, the clock and a terminal user action.
>
> **Worked example** · Of 100 eligible accounts, 40 started and 30 downloaded in time. That is 40% adoption, 75% retrieval among starters and 30% reach to successful retrieval overall. Repeated downloads count once per account.

> [!question]- Interviewer follow-ups
>
> **Did they use the data?** Retrieval is a proxy. We also asked analysts whether the file supported reconciliation.
>
> **Why a day?** It matched their daily work cycle.
>
> **What about yesterday’s late starters?** Exclude them until their full window elapses.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “75% of customers adopted it” with the correct conditional rate.
>
> **Private recall** · Eligible ___, starters ___, successful ___, maturity rule ___.
>
> **Search terms** · adoption, funnel, cohort
>
> [Reference](https://sre.google/sre-book/monitoring-distributed-systems/) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-005](<01 - Project Deep Dive and Resume Defence Story and scope.md#project-005>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-014

How did you estimate the cost per successful operation?

*Rank 28 · Measurement and impact · Compare · Medium*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I divided monthly attributable compute, storage and transfer spend by distinct completed reports. I included failed attempts in spend. Shared infrastructure needed an allocation rule, so I showed a range and explained which part came from billing.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Define numerator and denominator in the same period and test how allocation changes the decision.
>
> **Worked example** · Direct spend of $900 plus $100–$300 shared cost over 10,000 completed reports gives $0.10–$0.12 each. Dividing by 12,000 attempts would make retries look economically helpful.

> [!question]- Interviewer follow-ups
>
> **Which allocation did you use?** I estimated shared compute by measured worker time and disclosed the uncertainty.
>
> **What about engineering time?** I excluded it from infrastructure cost and modeled it separately for ownership decisions.
>
> **How compare months?** Split by report size so a mix shift is visible.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “each report costs exactly ten cents” with the range and exclusions.
>
> **Private recall** · Direct spend ___, shared rule ___, completed units ___, uncertainty ___.
>
> **Search terms** · unit economics, allocation, cost
>
> [Reference](https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-013](<02 - Project Deep Dive and Resume Defence Measurement and impact.md#project-013>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-015

Why could a better dashboard percentile hide a worse user experience?

*Rank 33 · Measurement and impact · Diagnose · Medium*

> [!success]- Interview answer · first response
>
> **Fictional answer** · Our dashboard timed only successful requests. After tightening the timeout the slowest users disappeared from the sample. I compared attempted requests, failures and completed workflows before defending the new percentile.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Inspect who enters the histogram and who disappears. Reconstruct the user experience from the full population.
>
> **Worked example** · Imagine 90 one-second successes and ten eight-second successes. With a two-second cutoff the slow ten now fail. Successful p95 drops from eight seconds to one while success falls from 100% to 90%.

> [!question]- Interviewer follow-ups
>
> **Can we record timeouts as two-second completions?** Record elapsed time and timeout outcome separately. Completion time remains unknown.
>
> **Which chart would you add?** Share of all eligible attempts completing within the target.
>
> **What if users retry?** Group attempts by original intent to see total waiting.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “p95 improved for everyone” with the measured success-only distribution.
>
> **Private recall** · Histogram inclusion ___, missing outcomes ___, workflow measure ___.
>
> **Search terms** · p95, survivor bias, timeout
>
> [Reference](https://sre.google/sre-book/monitoring-distributed-systems/) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-012](<02 - Project Deep Dive and Resume Defence Measurement and impact.md#project-012>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-016

Which other change might explain your reported improvement?

*Rank 40 · Measurement and impact · Evaluate · Medium*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I introduced batching during the same release that increased worker capacity. The before-and-after result belongs to that release. I isolated batching in a replay using the same inputs and worker count before assigning it any credit.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Name a plausible confounder, hold it fixed and explain where the resulting evidence applies.
>
> **Worked example** · At four workers the old version took 100 seconds and batching took 85. At eight workers they took 64 and 60. The saving depends on concurrency. Claiming the full 100-to-60 change for batching would be misleading.

> [!question]- Interviewer follow-ups
>
> **Why test both sizes?** They show whether the changes interact.
>
> **Could cache warmth matter?** Alternate run order and control cache state across repeated trials.
>
> **Can you infer a production gain?** Only the combined change was observed there. The isolated comparison came from replay.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “my patch saved 40%” with the measured gain at the stated worker count.
>
> **Private recall** · Concurrent change ___, control ___, isolated result ___, remaining uncertainty ___.
>
> **Search terms** · attribution, confounder, benchmark
>
> [Reference](https://sre.google/sre-book/monitoring-distributed-systems/) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-012](<02 - Project Deep Dive and Resume Defence Measurement and impact.md#project-012>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-017

How would you test whether a faster workflow caused fewer support requests?

*Rank 46 · Measurement and impact · Design · Hard*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I would randomize eligible accounts to the existing or faster workflow, keep support routing unchanged and compare relevant tickets per assigned account over a fixed window. I would also check that completion improved and users could still reach support.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Connect the intervention to the outcome. Choose an assignment unit that limits spillover and keep non-users in the assigned denominator.
>
> **Worked example** · Suppose 200 accounts per arm file 30 versus 20 relevant tickets in four weeks. That is 0.15 versus 0.10 tickets per account. I would inspect account-level variation and uncertainty before calling the difference causal.

> [!question]- Interviewer follow-ups
>
> **Why avoid randomizing individual users?** Colleagues in one account can share work and support tickets.
>
> **What if tickets are rare?** Plan sample size and duration in advance and report inconclusive results honestly.
>
> **What if randomization is unavailable?** Compare similar rollout cohorts over time and acknowledge residual differences.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “faster caused fewer tickets” with the estimate, design and limits.
>
> **Private recall** · Assignment unit ___, outcome window ___, guardrail ___, uncertainty ___.
>
> **Search terms** · experiment, causality, support rate
>
> [Reference](https://sre.google/sre-book/monitoring-distributed-systems/) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-016](<02 - Project Deep Dive and Resume Defence Measurement and impact.md#project-016>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)
