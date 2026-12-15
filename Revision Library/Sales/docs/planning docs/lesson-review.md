# Sales Management lesson review

**Stage:** 7 · complete  
**Date:** 13 December 2026  
**Source:** [topic map](./topic-map.json), [objectives](./objectives.json), [case and resource map](./module-resource-map.json), [assessment map](./assessment-map.json), and [lesson index](./lesson-content-index.json).

## Coverage

- 122 unique topic lessons are written, one per Topic.
- All 122 required objectives have a lesson before their independent assessment. The 18 optional extensions are included as optional lesson sections and do not block completion.
- Lessons cover 131 module-topic selections. The two reused topics are taught at first use (M04 and M09); later module references use the same stable lesson and add a context-specific task.
- Required objective study estimates total 4,550 minutes (75 hours 50 minutes) across unique topics, plus 2,410 minutes (40 hours 10 minutes) of module-specific applications: 6,960 minutes (116 hours) in all. The 18 optional extensions add 450 minutes (7.5 hours) if completed. Reused applications are counted as context practice, not new lessons. These are study-effort estimates, not a class calendar.
- Each lesson contains a purpose, prerequisite links, concept and observable skill explanations, a worked case answer, guided practice, an independent task, criterion-based feedback, a knowledge check, answer guidance and source/case links.

## Inspection findings and fixes

1. **Reusable-topic order:** The first content check found five forward prerequisite links because two shared topics had been stored at the end of the topic array. Moved *Facts, evidence and assumptions* to its first teaching point in M04 and *Customer contact preferences* to its first teaching point in M09. Rebuilt the lesson index in that order. Prerequisites now precede dependent lessons.
2. **Objective evidence wording:** Individual objectives had inherited module-level artifact names and result sentences. Rewrote the 122 required artifacts, all 140 acceptable-result descriptions and their criterion observables to refer to each objective's own skills and topic scope. Optional extension criteria remain optional.
3. **Worked-example extraction:** The lesson builder uses module-specific decision checks and, where available, the worked case calculations or transcript analysis. Fixed the section boundary so the M57 lesson does not absorb the later full decision-check table.
4. **Goal coverage:** The initial curriculum map left one subject goal, 12 module goals and 24 required topic objectives without a direct curriculum-goal link. Added explicit development-module references for each of the five goals and propagated them to subject goals, module goals, topic objectives and lesson records. Kept each goal's assessed-evidence modules separate, so practice and final evidence remain distinguishable.

## Consistency review

The content review parsed the source JSON files and checked:

- every topic has one lesson file and every required objective is taught;
- every required objective also has an assessment route;
- all 122 prerequisite links resolve and appear earlier in the teaching order;
- all 60 module assessments resolve their cases, resources and objective IDs;
- all five curriculum goals resolve their development and assessment references, including the accepted-sale/no-sale alternative for Goal 1;
- every subject, module, topic selection, required objective and lesson has a curriculum-goal mapping;
- all lesson files contain the required teaching, practice, assessment, answer and source sections;
- lesson case/resource references and local Markdown links resolve.

**Result:** passed. Counts: 20 subjects, 60 modules, 122 topics, 122 lessons, 122 required objectives, 18 optional objectives, 149 module-specific objective routes covering all 140 objective IDs, five goal routes, and 4,550 unique-topic study minutes plus 2,410 context-application minutes.

## Sample review

Read lessons in the opening sequence (M01–M04), then sampled a consumer comparison (M53), a forecast calculation (M32), and transcript scoring (M57). The samples were checked against their case files and worked answers. The forecast example reconciles to ₹1,00,000 against a ₹1,20,000 target, and the consumer service example uses the supplied attendance scenarios and prices. The M57 lesson preserves the valid no-sale outcome and does not reward conversion over fit or permission.

## Use notes

- Each lesson is self-study ready and can be facilitated. The linked external readings are not copied into these files; availability, licensing and course-run dates remain in the source register.
- Topic estimates range by objective and a module can contain two or three topic lessons. The files define learning effort but do not schedule classes; related topics can be combined into a class session as needed.
- AI practice may use a human or written role-play. Use fictional case data only; an AI role-player does not score the learner.
- Each lesson is linked to the curriculum goals developed through its module contexts. The canonical topic lesson remains unique even when the selected topic supports several goals or appears in multiple modules.
