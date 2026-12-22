---
type: Interview Playbook
x-interview-guide: system-design
x-interview-round: system-design
title: "Amazon · System design"
---
# System design

Ask what a customer sees during one operation. Make the candidate choose a consistency or availability trade-off. For a short screen, take one boundary from a verified case. Relate it to the preceding code only when compatible. For migration ask how to switch traffic, compare results and stop safely.

- **SDE I** · Bound the scope to a component, data model and one failure.
- **SDE II** · Trace a request at estimated load, including retry ownership and monitoring.
- **SDE III** · Test a cross-service failure, migration and rollback under a constrained budget.

Use the [process guidance](../../../companies/amazon/process.md) for schedule and sources. These are rehearsal probes.
