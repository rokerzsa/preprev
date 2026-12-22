# Production Engineering and Troubleshooting · Recovery and ownership

[Production Engineering and Troubleshooting interview index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

[Rank 20 · PROD-045](#prod-045) · [Rank 32 · PROD-046](#prod-046) · [Rank 33 · PROD-047](#prod-047) · [Rank 44 · PROD-048](#prod-048) · [Rank 49 · PROD-049](#prod-049) · [Rank 50 · PROD-050](#prod-050)

## PROD-045

The graphs are green again but orders remain pending. Can you close the incident?

*Rank 20 · Recovery and ownership · Trace · Medium*

> [!success]- Interview answer · first response
>
> I’d distinguish restored intake from completed customer recovery. New requests succeeding can coexist with older payments stuck in an unknown state. Define the affected interval and operation set, reconcile pending outcomes against the authority and give remaining exceptions a named owner. Communicate current service status and outstanding impact separately.

> [!example]- Evidence and worked resolution · predict the result first
>
> At 11:00 new checkout success returns to baseline. Of 240 affected attempts, 210 now have matching order and payment records, 20 require confirmed reversals and ten remain unknown. Keep tracking the latter 30 until resolved or explicitly handed into a monitored recovery process. Confirm a replay cannot create another shipment and report the next reconciliation update.

> [!question]- Interviewer follow-ups
>
> **What if the queue is empty?** A message could be dead-lettered, dropped or acknowledged before its business effect. Verify durable outcomes.
>
> **When can the emergency response stand down?** When active harm is contained and residual recovery has explicit ownership, evidence, deadlines and escalation criteria under the incident process.
>
> **What should follow?** A timeline, contributing conditions and a tested action such as alerting on oldest unresolved payment age.

> [!hint]- Quick revision
>
> Separate current availability from the fate of earlier customer operations.
>
> **Search terms** · incident closure recovery pending orders reconciliation communication
>
> [Reference](https://sre.google/workbook/incident-response/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-001](<01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-001>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-046

How would you handle an Availability Zone outage when surviving capacity is insufficient?

*Rank 32 · Recovery and ownership · Design · Hard*

> [!success]- Interview answer · first response
>
> I’d verify the affected zone and whether the failure is compute, database, network or a shared dependency. Stop sending traffic to known bad paths where safe, preserve critical writes and shed optional demand before overloading the survivors. Check database leadership, outbound paths and effective healthy capacity in each remaining zone. Bring traffic back gradually with independent probes.

> [!example]- Evidence and worked resolution · predict the result first
>
> Three zones each sustain 400 requests per second. At a peak of 1,000, losing one leaves only 800, so at least 200 requests per second must be deferred or removed before additional safety margin. Disable costly optional work, limit admission and prioritize order confirmation over recommendations. Check a real transaction and outstanding work in each surviving zone.

> [!question]- Interviewer follow-ups
>
> **Why not immediately shift all traffic?** The survivors may saturate and turn a zonal outage into a regional one.
>
> **What if failover routes through the impaired zone?** Validate actual NAT, proxy and database paths from surviving clients before declaring independence.
>
> **What prevents recurrence?** Size against tested surviving capacity and rehearse zonal withdrawal with critical and optional traffic separated.

> [!hint]- Quick revision
>
> Subtract the lost zone, reserve headroom and verify the surviving path end to end.
>
> **Search terms** · Availability Zone failover capacity shedding static stability
>
> [Reference](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_withstand_component_failures_static_stability.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-041](<05 - Production Engineering and Troubleshooting Reliability and capacity.md#prod-041>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-047

How would you meet a five-minute RPO and thirty-minute RTO after losing a Region?

*Rank 33 · Recovery and ownership · Design · Hard*

> [!success]- Interview answer · first response
>
> I’d translate RPO into the latest recoverable committed state and RTO into elapsed time until a usable customer workflow returns. Choose replication and standby capacity from measured drills. Include identities, secrets, routing, dependencies and retained backups. Establish one safe writer and fence the old one before enabling conflicting writes. Measure actual recovery under representative demand.

> [!example]- Evidence and worked resolution · predict the result first
>
> Failure starts at 10:00. A continuous marker is recoverable through 09:57, so the observed gap is three minutes. Promotion ends at 10:14 and customer checkouts pass at 10:27. That meets the five-minute RPO and thirty-minute RTO in this drill. If routing validation takes another six minutes before anyone can use the service, the real RTO would miss.

> [!question]- Interviewer follow-ups
>
> **Does a 09:57 timestamp prove a complete recovery point?** Only if markers and integrity checks establish continuous coverage across relevant stores. Verify no internal gaps.
>
> **What if the primary still accepts writes?** Pause conflicting operations until ownership is fenced. Traffic routing alone may leave old clients connected.
>
> **What about failback?** Resynchronize from the new authority and validate state before a separate controlled transfer.

> [!hint]- Quick revision
>
> Time from disruption to useful service and verify complete recoverable history separately.
>
> **Search terms** · RPO RTO regional outage recovery restore fencing failback
>
> [Reference](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-046](<06 - Production Engineering and Troubleshooting Recovery and ownership.md#prod-046>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-048

How would you restore accidentally deleted records without overwriting valid later orders?

*Rank 44 · Recovery and ownership · Trace · Hard*

> [!success]- Interview answer · first response
>
> I’d contain the destructive process, preserve the change history and identify the precise affected rows and relationships. Restore an independent copy to a verified point just before the deletion. Compare that copy with current data and later legitimate changes. Repair only verified gaps under controlled conditions with a repeatable, reviewed procedure. Keep an audit trail and a recovery option for the repair itself.

> [!example]- Evidence and worked resolution · predict the result first
>
> A restore from 09:59 contains 500 order IDs missing after a 10:00 deletion. Twenty were legitimately removed later under a separate verified process. That leaves up to 480 candidates for further validation, not an automatic insert list. Reconcile line items, payments and shipment records, then verify totals and customer history without dispatching duplicate fulfillment events.

> [!question]- Interviewer follow-ups
>
> **Why not switch all traffic to the restored copy?** That may discard every valid order placed after the restore point.
>
> **What if a candidate key already represents a newer record?** Stop that repair and resolve the identity conflict instead of overwriting it.
>
> **How do you prevent recurrence?** Restrict destructive privileges, review scope before changes and rehearse selective recovery with dependent records.

> [!hint]- Quick revision
>
> Restore separately, compare through the present and prove downstream effects remain correct.
>
> **Search terms** · PITR restore selective recovery deleted orders reconciliation
>
> [Reference](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-047](<06 - Production Engineering and Troubleshooting Recovery and ownership.md#prod-047>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-049

What should a useful post-incident review contain, and how do you prove prevention work helped?

*Rank 49 · Recovery and ownership · Design · Medium*

> [!success]- Interview answer · first response
>
> I’d reconstruct a timeline from observations and decisions, quantify customer impact and distinguish the trigger from conditions that amplified it. Explain why the action made sense with the information available. Include detection and recovery gaps, what worked and a short set of prioritized actions with owners, deadlines and verifiable outcomes. Review those outcomes after implementation.

> [!example]- Evidence and worked resolution · predict the result first
>
> A selector mismatch removed all checkout targets. The trigger was the label change. Contributing conditions included a manifest check that ignored the Service and an alarm based only on Pod CPU. Add a selector contract test and a controlled checkout probe. Replay the faulty fixture to prove CI rejects it and run a safe drill to measure detection time.

> [!question]- Interviewer follow-ups
>
> **Why avoid ending at human error?** It does not explain how one change bypassed safeguards or how to prevent recurrence.
>
> **What if the root cause is still uncertain?** Document supported facts, open hypotheses and an evidence-gathering owner. Avoid manufacturing certainty.
>
> **How do you prioritize actions?** Address high-impact recurrence and detection gaps first and verify that the change reduces risk.

> [!hint]- Quick revision
>
> Connect each incident condition to an owned safeguard and a repeatable proof.
>
> **Search terms** · post incident review timeline blameless prevention action owner
>
> [Reference](https://sre.google/sre-book/postmortem-culture/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-021](<03 - Production Engineering and Troubleshooting Traffic and releases.md#prod-021>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-050

An outage combines rising latency, retries, failed payments and a growing backlog. Walk through recovery in order.

*Rank 50 · Recovery and ownership · Design · Hard*

> [!success]- Interview answer · first response
>
> I’d declare the incident, assign ownership and separate new demand from retry amplification. Bound admission and isolate optional work so essential operations can finish. Pause blind payment retries, preserve operation identities and reduce pressure at the constrained dependency. Restore one controlled path, reconcile uncertain effects and only then increase replay and normal traffic within measured headroom.

> [!example]- Evidence and worked resolution · predict the result first
>
> ~~~text
> 10:00  p99 300 ms → 4 s
> 10:02  business attempts 300/s   outbound calls 900/s
> 10:05  provider tested capacity 450/s   backlog 90000
> 10:08  payment status pending for affected customers
> ~~~
>
> New payment attempts are 300 per second, but retries raise outbound calls to 900 against 450 safe completions. Reduce attempts to a safe level, test one successful and one ambiguous outcome, then pace recovery. If 90,000 queued operations remain and 100 extra completions per second are reserved for them, ideal drain time is 900 seconds. Check actual age, duplicates and provider health before widening admission.

> [!question]- Interviewer follow-ups
>
> **What would you tell stakeholders first?** State the affected checkout interval, whether charges are uncertain, the containment action and the next update. Avoid advising customers to submit again blindly.
>
> **When would you slow recovery again?** Rising provider timeouts, increased queue age for fresh work or unexpected duplicate effects warrant a pause.
>
> **What closes the incident?** Confirm customer journeys, account for each affected payment, verify backlog recovery and assign a tested retry-budget and reconciliation safeguard.

> [!hint]- Quick revision
>
> Contain retries, restore useful work, reconcile money and drain within spare capacity.
>
> **Search terms** · incident simulation payment outage recovery retry backlog reconciliation
>
> [Reference](https://sre.google/workbook/incident-response/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-035](<04 - Production Engineering and Troubleshooting Data and queues.md#prod-035>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)
