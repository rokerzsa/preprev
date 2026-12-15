# Stage 6 assessment review: objective result descriptions

**Date:** 13 December 2026  
**Scope:** Individual objective pass conditions used by Stage 6 assessments and Stage 7 lesson feedback.

## Finding

The `acceptableResult` field for each learning objective had inherited a sentence assembled from the whole module's artifact and module check. This made topic-level pass conditions grammatically awkward and sometimes asked one topic to prove a different topic's skill.

## Correction

Rewrote all 140 objective result descriptions from their own observable performance criteria. Each now states what the evidence for that objective must demonstrate. Required skill criteria now point to the scope of their own topic and require a case/source reference plus a label for material unknowns. Replaced each required objective's inherited module artifact label with a topic-level evidence description based on its criterion skills; the task supplies the requested response format. Optional objectives are explicitly identified as optional and cannot affect course completion. Module-level exercises and checks remain in the module assessment record; they no longer define an individual objective's acceptable result.

`assessment-map.json` was regenerated from the corrected objective records. Each of the 60 required module assessments includes its topic objective routes, conditions, evidence artifact, scoring criteria and curriculum-goal references. AI remains an optional role-player, and the Goal 1 accepted-sale and justified-no-sale branches remain intact.

## Review checks

- 122 required objectives' observable criteria grounded in their own topic scope; optional extension criteria retained.
- 140 objective result descriptions rebuilt from objective-specific observable criteria.
- 122 required evidence artifact descriptions now match their objective's criterion skills.
- 122 required objectives link to a topic lesson; 18 optional objectives remain non-blocking.
- 60 module assessments and five curriculum goal routes are present.
- Three capstone assessments are distinguished as two checkpoints and one summative presentation.
- No learner receives credit merely for achieving a sale; critical fit, accuracy, permission and record-integrity criteria remain required.
