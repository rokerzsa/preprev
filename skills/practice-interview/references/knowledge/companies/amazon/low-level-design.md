---
type: Interview Playbook
x-interview-guide: low-level-design
x-interview-round: low-level-design
title: "Amazon · Low-level design / Machine coding"
---
# Low-level design / Machine coding

Probe an invariant before adding patterns. A machine coding attempt needs an implementation. Ask how a caller distinguishes invalid input from a retry. Require evidence before crediting concurrency guarantees.

- **SDE I** · Exercise a state transition and bad input in memory.
- **SDE II** · Test repeated calls, ownership of state and a requirement change.
- **SDE III** · Examine concurrent callers, compatibility and failure during persistence.

Use the [process guidance](../../../companies/amazon/process.md) for schedule and sources. These are rehearsal probes.
