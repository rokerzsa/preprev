# Lesson content review

This review covers the draft lessons linked from the [curriculum outline](./curriculum-outline.md). It records a desk review of the current files and does not imply learner testing or formal accreditation.

## Coverage and structure

- The curriculum contains 13 subjects, 26 modules, 53 topics and 54 objectives. There is one draft lesson per topic. Customer Interviews addresses two objectives.
- The [content index](./lesson-content-index.json) maps lesson files to topic and objective IDs. It is a provisional index, not a final Lesson schema or an executable assessment system. The abstract TypeScript Lesson remains unchanged.
- Every lesson is linked from the outline and assessment guide. Each contains practice with feedback, a project application and a suggested, adjustable 60-minute lesson duration. Examples and figures are identified as constructed or fictional.
- Lessons cover consumer and organisational situations. The capstone may use Asian Paints or a different suitable business. Some lessons use a worked example more deeply in one context and a shorter comparison in the other.

## Consistency checks

The linked financial examples use the workbook's stated manufacturer, dealer, campaign and purchase assumptions when identified as the shared scenario. Calculations checked include the channel contributions, promotional comparison, midpoint elasticity, portfolio displacement, pilot result, integrated contribution and budget sensitivity. The lessons distinguish modelled total contribution from estimated incremental contribution.

The [index builder](./build-lesson-index.py) checks that each objective is represented once and resolves to a topic. The [content checker](./check-lesson-content.py) checks coverage, links from the outline and objective guide, basic lesson features and local links and heading anchors inside lesson files. These checks do not judge the quality or sufficiency of explanations or implement automated assessment.

## Teaching use and remaining work

The lessons are concise working drafts. They introduce concepts and exercises and link to the existing case packs, workbook, practice companion and [subject reading guide](./reading-and-case-guide.md) for further depth. The connected readings, cases and capstone are part of the intended learning experience. The lessons alone should not be represented as an accredited IIM programme or as a guarantee of a particular academic outcome.

The 53 suggested lesson hours overlap with exercises and project notes. The earlier 120-hour allocation predates the lessons and is a flexible scope estimate. The [effort discussion](./assessment-and-effort-pilot.md#desk-check-of-the-120-hour-target) gives a possible allocation and identifies its unmeasured allowance. No learner validation is required to use or continue improving the draft.

The curriculum's detailed content types, automated assessment and lesson-page generation remain separate work. Criteria are written in natural language and require interpretation. Current AI-discovery observations must be collected and dated when the associated exercise is performed. Constructed discovery outputs in the lesson are teaching examples, not observations of a live system.
