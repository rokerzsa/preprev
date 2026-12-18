---
type: Interview Playbook
x-interview-guide: system-design
x-interview-round: system-design
title: "Google · System Design"
description: "A shared request trace, a quantified guarantee and a failure decision."
tags: [google, system-design]
x-interview-reviewed: "2026-12-18"
x-interview-role: software-engineering
sources:
  - resource: "https://services.google.com/fh/files/misc/technical_virtual_interviews_candidate_resource.pdf"
---
# System Design

## Evidence and limits

Google's virtual technical interview guide describes diagramming for some design questions. It does not prescribe a system design rubric. The request trace, load targets and incident progression below are simulation choices. A spoken sketch is sufficient.

## Practice decisions

Agree on a representation before adding load. Use the candidate's names for the actors, arrows and state. Ask them to show the moment a user-visible promise becomes true. A verbal trace or text sketch works. If a diagram already establishes this, skip redrawing and probe the unproven edge.

- **Tier 1.** Follow one action, one owner and one competing request. Ask which result each caller sees.
- **Tier 2.** Choose the first uncertain boundary on their trace. Ask for the observation that would distinguish delayed work from lost work. If they introduce a queue, interrupt only after they commit to what acknowledgement means.
- **Tier 3.** Find the load or outage that breaks their stated guarantee. Ask them to bound its impact in units, then to decide which promise changes. Examine how they would verify recovery before reintroducing traffic.

For General, trace a stale view to its authority. For Microservices, follow a repeated effect across owners. For Platform, require a predicted measurement before giving the next observation. Select only a probe relevant to the verified case. If stalled, narrow to one caller and one operation. If strong, test the rollback condition of their proposal. Stop after a defensible trade-off and recovery trace.

Use the shared hint and stop rules. Treat any role-specific timing or permitted tooling supplied by the candidate as practice preferences. Never present the public reference as a source of interview exercises.
