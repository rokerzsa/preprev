# New database sessions fail

[All incident simulations](<00 - Incident Simulation Index.md>)

## Opening alert

07:45 UTC. A subset of customers sees authentication-related checkout failures just after a scheduled credential rotation.

State the blast radius you can confirm, the harm you would contain immediately and your first check. How would you separate user sign-in failures from database access failures?

> [!info]- First evidence
>
> User sessions validate normally. New database connections fail authentication, while established connections still serve requests. Network connection establishment succeeds.
>
> **Next decision.** Which comparison avoids exposing secret contents while locating the stale layer? Predict two outcomes before continuing.

> [!info]- Second evidence
>
> The current secret version authenticates from an approved canary. Older workers still report the previous version in their credential cache. The error appears only when those workers open a new session.
>
> **Your call.** Name the safest mitigation, a condition that would stop it, a customer recovery test and one prevention action. Give a short stakeholder update with the next checkpoint.

> [!success]- Worked resolution
>
> Refresh the affected credential caches and replace old pooled sessions gradually. Pause the refresh if the current version fails on a new connection or if connection waits rise. Reconcile database and secret stages before retrying an unsuccessful rotation. Verify a fresh connection and a controlled checkout from every affected cohort.
>
> **Example update.** Some checkout workers cannot open new database sessions. We have verified the current credential and are refreshing workers gradually. Next update at 08:00 UTC.
>
> **Prevention test.** Include a fresh-session test after rotation, version adoption telemetry and bounded reconnect tests in the runbook.
>
> [Practice the related interview question PROD-027](<../24 Production Engineering and Troubleshooting/03 - Production Engineering and Troubleshooting Traffic and releases.md#prod-027>)

[Next incident](<08 - Payments remain uncertain after recovery.md>)
