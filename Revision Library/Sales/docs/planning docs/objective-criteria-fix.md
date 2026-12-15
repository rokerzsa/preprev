# Initial objective criteria wording correction

**Date:** 13 December 2026 · **Stage:** Stage 4 correction before assessments

This is the initial Stage 4 correction. Stage 6 later refined required criteria and result wording against each topic's own scope; see [assessment objective review](./assessment-objective-fix.md) for the final records.

## Finding

The generated performance-criterion text inserted the evidence-artifact name into a generic sentence. For example, it read as though an artifact “shows trace responsibility.” The task, evidence artifact and module success check were usable, but the criterion sentence was awkward and did not clearly tell a reviewer what to locate.

## Correction

- Reworded all **274** skill-level criteria in `objectives.json` using an observable evidence instruction appropriate to the skill (for example, show a formula and units, compare options using the same criteria, cite the source for a claim, or name an owner at a handoff).
- Updated each matching default achievement-rule description to the same wording.
- Added an all-of rule to each of the **18 optional extensions** so they can receive criterion-level feedback; kept their `required: false` flags and zero progress weights.
- Kept all objective IDs, module selections, AND/OR rules, requirement flags, estimates and weights unchanged.
- Kept the module-specific case task and success check as the concrete application and completion standard. Stage 6 subsequently added the 0–3 rubric, assessment routes, simulation briefs and retry guidance.

## Review check

Parsed the updated JSON, inspected objective examples, confirmed no old malformed phrase remains, and confirmed that criterion descriptions match their corresponding observable fields. This is a curriculum-content consistency check; no software test suite was run.
