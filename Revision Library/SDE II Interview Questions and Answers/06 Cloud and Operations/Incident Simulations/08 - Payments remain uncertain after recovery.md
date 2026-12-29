# Payments remain uncertain after recovery

[All incident simulations](<00 - Incident Simulation Index.md>)

## Opening alert

18:00 UTC. Provider timeouts triple and support reports customers unsure whether they paid.

State the blast radius you can confirm, the harm you would contain immediately and your first check. Which traffic counts distinguish a genuine demand spike from retry amplification?

> [!info]- First evidence
>
> Business attempts remain at 300 per second, but outbound calls reach 900 per second. The provider can safely complete about 450 per second.
>
> **Next decision.** How would you identify what is safe to replay after containing the retry loop? Predict two outcomes before continuing.

> [!info]- Second evidence
>
> The gateway stabilizes. There are 90,000 unresolved payment checks. Provider status queries consume the same capacity budget. Some provider captures already have a matching ledger entry.
>
> **Your call.** Name the safest mitigation, a condition that would stop it, a customer recovery test and one prevention action. Give a short stakeholder update with the next checkpoint.

> [!success]- Worked resolution
>
> Stop duplicate submissions and preserve original provider identities. With 300 fresh operations and 100 checks per second, the provider has capacity for 50 more calls per second. At that check rate, one pass takes 900 seconds if each attempt needs one lookup. Attempts still unresolved after that pass remain pending. Slow the replay if fresh checkout latency or provider errors rise. Confirm pending age falls and check for duplicate charges or shipments.
>
> **Example update.** New checkouts are recovering. We are reconciling earlier attempts. Customers should check existing order status before resubmitting. Next update at 18:15 UTC.
>
> **Prevention test.** Inject a lost provider response in a controlled test and verify one capture, one order and a bounded retry budget through recovery.
>
> [Practice the related interview question PROD-050](<../24 Production Engineering and Troubleshooting/06 - Production Engineering and Troubleshooting Recovery and ownership.md#prod-050>)

[Score the attempt](<00 - Incident Simulation Index.md#self-check>)
