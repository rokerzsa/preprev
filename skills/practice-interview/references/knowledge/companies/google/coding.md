---
type: Interview Playbook
x-interview-guide: coding
x-interview-round: coding
title: "Google · Coding"
description: "Clarification, implementation and transfer under a changed constraint."
tags: [google, coding]
x-interview-reviewed: "2026-12-18"
x-interview-role: software-engineering
sources:
  - resource: "https://services.google.com/fh/files/misc/preparing_for_google_technical_internship_interviews.pdf"
---
# Coding

## Evidence and limits

Google's technical internship preparation guide, pages 7–10, discusses underspecified problems, thinking aloud, writing code and self-testing. It concerns internships. Our levels, language flexibility, timing and progression are practice choices. No fixed senior hiring sequence can be inferred.

## Practice decisions

Use the sourced task to pick one consequential open detail. In a ranking exercise this might be whether rank counts ties separately. Give enough information for a useful first response. If the candidate asks, define the requirement neutrally. If they state a reasonable assumption, confirm it before assessing correctness. If a supplied example already settles the question, skip this probe.

- **Tier 1.** Once a coherent baseline emerges, ask for runnable code. Give space to trace it. If a duplicate changes the outcome, invite their own test before offering a counterexample.
- **Tier 2.** When they propose sorting, ask which resource the approach spends and whether that fits the stated input. If they immediately propose bounded storage, ask what makes a discarded result safe to forget. After a working trace, change the returned information or read the streaming companion before changing the input model.
- **Tier 3.** Ask for an explicit invariant and a worst case. If a new workload invalidates the invariant, invite a counterexample and the smallest necessary relaxation. Credit a justified impossibility argument. Avoid an unrelated puzzle.

An accurate explanation alone leaves implementation unobserved. Ask for the critical code, then let the candidate choose a revealing test. Avoid interrupting a viable approach for a preferred technique. A stalled candidate gets a neutral request for the last known-correct state. A strong early finish warrants one consequential change, then close when the revised reasoning is clear.

Use the shared hint and stop rules. Treat any role-specific timing or permitted tooling supplied by the candidate as practice preferences. Never present the public reference as a source of interview exercises.
