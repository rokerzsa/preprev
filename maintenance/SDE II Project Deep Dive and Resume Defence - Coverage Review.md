# Project Deep Dive and Resume Defence coverage and prompt review

[Ranked questions](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md>) · [Progress](<SDE II Interview Revision - Progress.md>)

## Selection decisions

Each main question tests a distinct decision or piece of evidence. Independent fictional cases illustrate alternative responses. Never combine their numbers into a project history.

## Verification strategy

Check the export case against the coverage plan. Inspect units, attribution and unknowns, then verify three answered challenges and a private recall cue per response.

| ID | Rank | Topic | Required demonstration |
| --- | ---: | --- | --- |
| [PROJECT-001](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-001>) | 1 | Story and scope | Connect a user problem to a decision and a bounded result. |
| [PROJECT-002](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-002>) | 2 | Story and scope | Separate authorship, approval, operation and handoff. |
| [PROJECT-003](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-003>) | 3 | Story and scope | Distinguish durable acceptance from publication. |
| [PROJECT-009](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-009>) | 4 | Measurement and impact | Defend the staging result and define the missing metric. |
| [PROJECT-018](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-018>) | 5 | Architecture and tradeoffs | Identify the constraint that rules out a smaller change. |
| [PROJECT-043](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-043>) | 6 | Resume evidence | Trace each verb and number to evidence. |
| [PROJECT-026](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-026>) | 7 | Correctness and recovery | Explain an invariant under concurrent retries. |
| [PROJECT-010](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-010>) | 8 | Measurement and impact | Separate unique operations, retries, rates and peaks. |
| [PROJECT-019](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-019>) | 9 | Architecture and tradeoffs | Identify replay and ownership requirements. |
| [PROJECT-034](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-034>) | 10 | Delivery and operations | Describe a failure injection and an observable oracle. |
| [PROJECT-004](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-004>) | 11 | Story and scope | Compare urgency, reach and alternatives. |
| [PROJECT-011](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-011>) | 12 | Measurement and impact | Estimate capacity and propose a falsification test. |
| [PROJECT-035](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-035>) | 13 | Delivery and operations | Connect a guardrail to a named decision. |
| [PROJECT-027](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-027>) | 14 | Correctness and recovery | Test a valid identity against the wrong object. |
| [PROJECT-044](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-044>) | 15 | Resume evidence | Bound leadership to specific authority. |
| [PROJECT-020](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-020>) | 16 | Architecture and tradeoffs | Link workload to key order and write cost. |
| [PROJECT-036](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-036>) | 17 | Delivery and operations | Provide a timeline, mitigation and evidence of recovery. |
| [PROJECT-012](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-012>) | 18 | Measurement and impact | Recompute a relative change and check comparability. |
| [PROJECT-028](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-028>) | 19 | Correctness and recovery | Handle abandoned objects and stale workers. |
| [PROJECT-005](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-005>) | 20 | Story and scope | Explain user value without internal mechanics. |
| [PROJECT-021](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-021>) | 21 | Architecture and tradeoffs | Distinguish a platform default from an authored decision. |
| [PROJECT-037](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-037>) | 22 | Delivery and operations | Show compatibility and a point of no return. |
| [PROJECT-013](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-013>) | 23 | Measurement and impact | Define a cohort and an outcome funnel. |
| [PROJECT-045](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-045>) | 24 | Resume evidence | Demonstrate interface accountability and limits. |
| [PROJECT-029](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-029>) | 25 | Correctness and recovery | Choose snapshot or live semantics with an example. |
| [PROJECT-022](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-022>) | 26 | Architecture and tradeoffs | Tie a scope cut to a revisit condition. |
| [PROJECT-038](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-038>) | 27 | Delivery and operations | Connect an actionable alarm to a runbook. |
| [PROJECT-014](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-014>) | 28 | Measurement and impact | Include failed attempts and shared costs. |
| [PROJECT-006](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-006>) | 29 | Story and scope | Show an interface disagreement resolved by a test. |
| [PROJECT-030](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-030>) | 30 | Correctness and recovery | Bound occupancy and show a recovery test. |
| [PROJECT-046](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-046>) | 31 | Resume evidence | Recreate a minimal decision and its failing test. |
| [PROJECT-023](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-023>) | 32 | Architecture and tradeoffs | Identify changed constraints and a migration step. |
| [PROJECT-015](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-015>) | 33 | Measurement and impact | Check exclusions and the slow tail. |
| [PROJECT-039](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-039>) | 34 | Delivery and operations | Test handoff without the original author. |
| [PROJECT-031](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-031>) | 35 | Correctness and recovery | Define the winner and observable side effects. |
| [PROJECT-007](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-007>) | 36 | Story and scope | Show evidence changing requirements. |
| [PROJECT-047](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-047>) | 37 | Resume evidence | Demonstrate use and distinguish adjacent exposure. |
| [PROJECT-024](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-024>) | 38 | Architecture and tradeoffs | Compare integration, ownership and exit costs. |
| [PROJECT-040](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-040>) | 39 | Delivery and operations | Verify a business invariant independently. |
| [PROJECT-016](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-016>) | 40 | Measurement and impact | Control for confounders and limit attribution. |
| [PROJECT-032](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-032>) | 41 | Correctness and recovery | Cover delayed work, downloads and retention. |
| [PROJECT-048](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-048>) | 42 | Resume evidence | Offer safe evidence while protecting private data. |
| [PROJECT-008](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-008>) | 43 | Story and scope | Match evidence to role and anticipate a weak area. |
| [PROJECT-025](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-025>) | 44 | Architecture and tradeoffs | Demonstrate backward compatibility and retirement evidence. |
| [PROJECT-041](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-041>) | 45 | Delivery and operations | Name a trigger, owner and repayment test. |
| [PROJECT-017](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-017>) | 46 | Measurement and impact | Choose assignment, denominator and guardrails. |
| [PROJECT-033](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-033>) | 47 | Correctness and recovery | Choose an authority and a safe repair. |
| [PROJECT-049](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-049>) | 48 | Resume evidence | Replace an unsupported claim with verifiable scope. |
| [PROJECT-042](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-042>) | 49 | Delivery and operations | Protect mandatory service limits and quantify a gap. |
| [PROJECT-050](<SDE II Project Deep Dive and Resume Defence - Ranked Questions.md#project-050>) | 50 | Resume evidence | Own uncertainty and outline the missing experiment. |
