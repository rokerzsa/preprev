# Incident ownership

[All connected interviews](<00 - Connected Interview Index.md>) · [Start here](<../00.00 - Start Here.md>) · [Round index](<../00.03 - Interview Round Index.md>)

A release coincides with failed checkouts, growing retries and an uncertain set of payments. You are the application responder. A separate incident lead owns coordination.

## Turn 1 · What do you do in the first five minutes?

> [!example]- Evidence and worked response
>
> **Evidence** · Compare customer impact by version, location and dependency.
>
> **Decision** · I would flag the impact, preserve a timeline and recommend pausing expansion. Compare old and new instances before assuming the release caused every failure.
>
> **Go deeper** · [PROD-001](<../06 Cloud and Operations/24 Production Engineering and Troubleshooting/01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-001>)

## Turn 2 · Old instances also fail. What changes?

> [!example]- Evidence and worked response
>
> **Evidence** · Inspect downstream waits, retry volume and successful unique orders.
>
> **Decision** · I would look for amplification at a shared dependency, reduce nonessential traffic and bound retries while the incident lead coordinates the mitigation.
>
> **Go deeper** · [PROD-050](<../06 Cloud and Operations/24 Production Engineering and Troubleshooting/06 - Production Engineering and Troubleshooting Recovery and ownership.md#prod-050>)

## Turn 3 · What do you tell support before diagnosis is complete?

> [!example]- Evidence and worked response
>
> **Evidence** · Separate confirmed scope from suspected cause and give a checkpoint.
>
> **Decision** · State the affected workflow and time window, warn against resubmitting uncertain payments and give a next update time. Avoid a speculative recovery promise.
>
> **Go deeper** · [OWN-021](<../07 Experience and Ownership/26 Engineering Ownership and Behavioral Interviews/03 - Engineering Ownership and Behavioral Interviews Accountability and incidents.md#own-021>)

## Turn 4 · Traffic recovers. What about ambiguous payments?

> [!example]- Evidence and worked response
>
> **Evidence** · Join original operation IDs with provider outcomes.
>
> **Decision** · I would assign a reconciliation owner, verify amount and account, repair local state for confirmed captures and quarantine discrepancies. Track every unresolved case through closure.
>
> **Go deeper** · [PROJECT-033](<../07 Experience and Ownership/25 Project Deep Dive and Resume Defence/04 - Project Deep Dive and Resume Defence Correctness and recovery.md#project-033>)

## Turn 5 · What changes after the review?

> [!example]- Evidence and worked response
>
> **Evidence** · Name an owner, deadline and independent test.
>
> **Decision** · I would own a retry-storm drill that includes lost payment replies. A second responder must demonstrate bounded attempts and reconcile all intents before the item closes.
>
> **Go deeper** · [OWN-023](<../07 Experience and Ownership/26 Engineering Ownership and Behavioral Interviews/03 - Engineering Ownership and Behavioral Interviews Accountability and incidents.md#own-023>)

[Return to all interviews](<00 - Connected Interview Index.md>) · Next → [Payment timeout](<01 - Payment timeout.md>)
