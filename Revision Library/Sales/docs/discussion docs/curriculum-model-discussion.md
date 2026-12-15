# Curriculum and learning model discussion

Status: working discussion, not a final schema.  
Last updated: 2026-12-12.

## Purpose

Design a modular learning model that people and computers can understand. The same structured information should be usable to create a curriculum overview, a syllabus, pages and, eventually, complete teaching lessons and classes. The discussion is proceeding one entity and relationship at a time.

Discussion preference: ask questions one at a time and provide a recommendation for each decision.

Before creating the actual Marketing curriculum, the user wants a short requirements interview and discussion of an approach. The approach should aim for IIM-level learning and be agreed before drafting the curriculum content. Previously stated context includes deep learning, a hybrid format, B2B and B2C coverage, a 24-week programme and approximately five study hours per week. Detailed scheduling remains outside the current modelling scope.

The user selected two primary outcomes for the Marketing programme: understand how marketing professionals and businesses make decisions, and analyse a business to develop a sound marketing strategy. The remaining requirements and the overall approach are still being discussed.

The curriculum should assume no formal marketing background: teach the fundamentals from the ground up and build toward deep understanding and case analysis.

The Marketing curriculum should begin with basic and shared foundations, then include a B2C-focused part and a B2B-focused part. Both perspectives belong within the Marketing curriculum; Marketing and Sales remain separate curricula. The time allocation and exact order of the focused parts have not yet been settled.

The user chose broad industry coverage, including consumer goods, retail, services and B2B technology. They agreed to a more nuanced approach: a common foundation organised around understanding markets and customers, developing marketing strategy, and delivering and measuring value; followed by deeper B2C and B2B study. B2C and B2B examples can also be used in the common foundation, and a final strategy project can integrate the learning. These are planning groupings, not additional levels in the agreed Curriculum → Subject → Module → Topic hierarchy.

The user wants credible material that is available and accessible, including free MIT OpenCourseWare, IIM course information, other high-quality sources and case studies, and current ideas relevant to marketing in the AI era. Clearly identify access restrictions instead of assuming all cited cases are freely available.

The user wants the eventual final document inside a folder in the project. Because the precise destination was not named, `curricula/marketing-management/` has been used as a working nested location. It contains `approach.md`, `curriculum-outline.md` and `curriculum.json`. The approach and curriculum outline are drafts for review, not an approved final programme. The machine-readable outline uses provisional shapes for entities whose TypeScript types have not been confirmed; it contains one Lesson plan and no full lessons or detailed schedule.

The user initially requested TypeScript files after the types were defined and confirmed. On 2026-12-11 the user asked to update the documents and the type while continuing the discussion, so a `types` folder now contains the confirmed conceptual Subject, Module and Topic definitions and a working Lesson draft. This document remains the working record as the model is defined.

## Current TypeScript files

The files in `types/` are a working model, not a final schema. `subject.ts`, `module.ts` and `topic.ts` reflect the confirmed conceptual definitions. At the user's request, `lesson.ts` is intentionally minimal, holding only an identifier, Topic reference and title; further details will be made concrete later. `references.ts` contains identifier aliases and draft selection relationships. `achievement-rule.ts` provides the agreed AND/OR composition pattern, and `index.ts` re-exports the types.

Goals, learning objectives, activities and assessments currently use string identifier aliases. Their entity definitions have not been decided. A Curriculum type and the full models for goals, objectives, activities, assessments, lessons and their content are still to be defined. The TypeScript model must not be treated as a complete implementation of all Curriculum decisions in this document.

The initial relationship shapes place selected topics and selected subject objectives on a Subject-to-Module reference, and selected topic objectives on a Module-to-Topic reference. Selection fields are optional for now; the meaning of an omitted selection has not been decided. These shapes are implementation proposals based on the discussion, not confirmed rules.

The discussion established that Lessons can select Topic objectives, define their own objectives, activities and assessments, and use ordered sections. Those teaching details are intentionally not represented in the minimal TypeScript Lesson yet. Section types, content, validation and Lesson duration remain open.

`Topic.lessonIds` and `Lesson.topicId` represent both directions of the agreed relationship. The types do not enforce that those references stay consistent. Persistence, validation and which direction is authoritative remain open.

The first application is a self-study programme in Marketing Management, followed by a separate Sales Management curriculum. Both should address B2B and B2C contexts, use business cases and support academic depth alongside practical application. The original learning preference was a hybrid approach with five hours of study per week. A one-hour class is an example of the intended teaching output; its exact model remains to be discussed.

The original high-level Marketing proposal covered six blocks: foundations and strategy; market strategy and customer management; product, brand and pricing; communications and demand generation; distribution, channels and growth; and analytics and strategic application. This is background for modelling, not a finalised detailed syllabus. [Original shared conversation](https://chatgpt.com/share/6b1ba564-a79c-83ee-a2c2-2deaf741554a)

## Agreed decisions

### Curriculum

- A curriculum is a complete learning programme with its own goals, content and learning plan. Marketing Management and Sales Management are separate curricula.
- A curriculum can exist without a schedule and can have multiple schedules later. Its goals and content can stay the same across different paces.
- A curriculum suggests an order for learning and defines essential prerequisites within its content. A schedule may rearrange remaining units around those prerequisites and the learner's pace.
- A curriculum can declare an overall effort target, such as 120 study hours. Estimates for individual objectives and activities remain flexible. The target can be flexible or strict according to learner needs and deadlines. The detailed scheduling model and behaviour are out of scope for the current discussion.
- A curriculum keeps earlier versions. A new version is created when a set of changes is explicitly saved as a new version.

### Goals and objectives

- Each curriculum defines its own overarching goals. A goal can link to relevant objectives from multiple shared units.
- Each overarching goal defines its own achievement criteria. Criteria may use linked objectives, a separate demonstration or a combination.
- A curriculum can define objectives directly and can select objectives from reusable units. When selecting a shared unit, it can choose the objectives relevant to that curriculum.
- Each curriculum can mark its overarching goals and selected objectives as required or optional. Optional items can provide additional depth.
- Each objective defines its own achievement criteria. Criteria may refer to activity completion, assessment of a skill or other evidence.
- A learning objective can be defined once and referenced by multiple Topics when it represents the same learning outcome with compatible achievement criteria. Different contexts can provide their own examples and activities. A materially different outcome should be a separate objective.
- Criteria support flexible AND and OR combinations, and the design should allow new criterion and activity types to be added. A possible future activity is an AI sales call in which the AI acts as the customer and the learner's performance is assessed.
- Individual achievement criteria are value objects within an objective's or goal's achievement rule, rather than separately identified reusable entities. They can reference reusable activities, assessments or other evidence. A reused objective carries its own criteria; distinct objectives can each contain a criterion referring to the same assessment.
- A criterion can state what a learner must demonstrate before a specific activity or assessment has been chosen. An evaluation method can be designed or linked later.
- An objective can provide default priority, estimated study time and progress weight. Each curriculum can override these values independently. Priority, time allocation and progress weight are separate concepts.

### Reuse and curriculum-specific context

- Learning units can be reused across curricula. Each curriculum can add its own examples and activities where needed.
- When using a shared unit, a curriculum can choose when to adopt a revision or choose to follow the latest revision. The detailed behaviour of historical snapshots remains open.
- A possible future capability is for a curriculum to accept prior evidence from another curriculum when it satisfies the objective's criteria. This capability is currently out of scope, but the model should remain extensible enough to add it later.

### Curriculum content and modules

- The agreed learning-content hierarchy is **Curriculum → Subject → Module → Topic**.
- A curriculum contains subjects, a subject contains modules, and a module contains topics. Subjects and modules may be reused across curricula.
- A single module may contain multiple topics.
- A subject defines its own overarching goals, while its modules can define more focused goals.
- Each curriculum can select which goals from a reusable subject apply to it, based on its learning outcomes.
- A subject can define activities and assessments that span multiple modules.
- A curriculum can select which modules it uses from a reusable subject without changing the shared subject.
- The same reusable module can be referenced by multiple subjects, avoiding duplicate module definitions.
- Each subject can select the topics it needs from a shared module without changing the reusable module.
- The same reusable topic can be referenced by multiple modules without duplication.
- A topic defines its own learning objectives, and each module can select the objectives relevant to it.
- A topic has one main goal and can have multiple learning objectives, giving its lessons and activities a clear purpose.
- A topic can be taught through multiple lessons when needed.
- Each Lesson belongs to one Topic; a Topic can have multiple Lessons.
- A Lesson selects the Topic objectives it teaches and can also define Lesson-specific objectives when needed.
- A Lesson can exist as a plan with a title and objectives before its full teaching content is generated.
- A Lesson can define its own activities and assessments, such as practice exercises and quizzes.
- A Lesson uses ordered sections so explanations, examples, activities and assessments are structured for generating a lesson page.
- A topic can define its own activities and assessments that span its lessons.
- Curriculum-specific modules are also supported. A module can define its own goals, learning objectives, activities and assessments, and can use objectives from its subject.
- Earlier ideas that placed subjects inside modules or allowed nested modules are superseded by the chosen learning-content hierarchy.
- The earlier idea that a curriculum selects subjects from a shared module is superseded by the chosen hierarchy: a module is now within a subject. Selection details at each level remain to be defined.

### Subject definition — confirmed

A Subject is a reusable area of study. The user confirmed this conceptual definition:

- Identifier, name and description.
- Overarching goals and specific learning objectives.
- References to modules, including the topics selected from each shared module.
- Subject-level activities and assessments that may span modules.

A curriculum using a shared Subject can select its relevant subject goals, objectives and modules. Exact TypeScript types and storage details will be defined after the entities are discussed and confirmed.

### Module definition — confirmed

A Module is a reusable learning unit within a Subject. It can be referenced by multiple subjects, and curriculum-specific modules are also supported. The user confirmed this conceptual definition:

- Identifier, name and description.
- Module goals and learning objectives; a module can also use objectives from its subject.
- References to topics, including topics shared with other modules.
- Module-level activities and assessments that may involve its topics.

A subject can select the topics it needs from a shared module. The relationship and exact TypeScript types remain to be defined.

### Topic definition — confirmed

- A Topic represents a specific concept or skill within the learning-content hierarchy.
- The same Topic can be referenced by multiple Modules without duplicating its definition.
- A Topic defines its own learning objectives. Each Module can select the objectives relevant to it.
- A Topic has one main goal and multiple learning objectives underneath it.
- A Topic can be taught through multiple Lessons when needed.
- Each Lesson belongs to one Topic.
- A Lesson selects relevant Topic objectives and may also define its own Lesson-specific objectives.
- A Topic can define its own activities and assessments that span its Lessons.
- The user confirmed the conceptual Topic definition.

Confirmed conceptual fields and relationships are an identifier, name and description; one main goal; learning objectives; lessons; and topic-level activities and assessments. The exact TypeScript types and reference shapes remain open.

### Lesson definition — in progress

- The user requested a minimal, abstract Lesson type for now, with concrete teaching details to be defined later. The initial TypeScript shape contains an identifier, Topic reference and title.
- Each Lesson belongs to one Topic; a Topic can have multiple Lessons.
- A Lesson selects relevant Topic objectives and may define its own Lesson-specific objectives.
- A Lesson can start as a plan containing its title and objectives. Full teaching content can be generated later.
- A Lesson can define its own activities and assessments.
- Lesson content uses ordered sections, such as explanations, examples, activities and assessments, to support generating a lesson page. Exact section types and reference shapes remain open.

### Activities, assessments and completion

- A curriculum can define activities and assessments directly, such as a final capstone, and can use activities from reusable units.
- A curriculum can require an activity or assessment as a standalone completion condition. Activities can also be required through a goal's or objective's achievement criteria.
- A case study is a candidate reusable piece of learning material, and analysing it is a candidate activity. Their exact types and relationship are still to be defined.

### Entry prerequisites

- A curriculum can define zero or more entry prerequisites, including prior knowledge, skills or another curriculum. Beginner curricula may have none.
- Entry prerequisites can be marked required or recommended.
- Entry prerequisite rules support AND and OR, including equivalent knowledge or experience as alternatives to completing another curriculum.

## Working type map

These types help frame the next decisions. Names, fields, ownership and cardinality remain proposals unless explicitly stated above.

| Type | Working role | Example |
| --- | --- | --- |
| Curriculum | Entity representing a complete learning programme | Marketing Management |
| Curriculum goal | Curriculum-level outcome, linked to objectives and achievement criteria | Develop an end-to-end marketing strategy |
| Learning objective | A skill or outcome defined directly by a curriculum or selected from a shared unit | Conduct customer interviews |
| Subject | Reusable area of study within a curriculum, containing modules and defining overarching goals, activities and assessments | Marketing Research |
| Module | Reusable or curriculum-specific learning unit that subjects can reference, containing topics and able to define goals, objectives, activities and assessments | Customer Research Methods |
| Topic | Reusable concept or skill referenced by modules, with one main goal, multiple learning objectives, lessons, activities and assessments | Customer Interviews |
| Activity | Learning work that may be directly included by a curriculum, provided by a module or reused from a unit | Case analysis or simulated sales call |
| Assessment | An evaluation that may be included directly by a curriculum or module | Final capstone |
| Case study | Candidate reusable business situation or learning material | A customer research decision |
| Lesson | Teaching unit belonging to one Topic, with selected Topic objectives, optional Lesson objectives, activities and assessments | A lesson explaining customer interviews |
| Duration | Candidate value object representing an amount of learning time | 60 minutes |
| Achievement or prerequisite rule | Candidate structured value expressing criteria and combinations | Criterion A OR criterion B |

One possible relationship record is a curriculum's selection of a shared objective, holding curriculum-specific required/optional status and any overrides to priority, estimated time and progress weight. A curriculum also selects the modules it uses from a shared subject, and a subject selects the topics it uses from a shared module. Exact record names and implementations are not decided.

```text
Curriculum
├── curriculum goals ── link to ── objectives
├── direct objectives and selections from reusable units
├── subjects
│   └── modules
│       └── topics
├── direct or reused activities and assessments
└── entry prerequisites and an effort target
```

The content hierarchy is agreed. The diagram does not settle all relationships for subjects, topics, lessons, activities and cases.

## Agreed learning-content hierarchy

The user chose `Curriculum → Subject → Module → Topic`. For example, a Marketing Management curriculum can include the Marketing Research subject; that subject can contain a Customer Research Methods module; the module can contain a Customer Interviews topic. Subjects and modules can be reused across curricula.

Lessons would eventually teach topics, and cases, activities and assessments can support learning. Their exact types and relationships remain open. The earlier six-block Marketing outline is background, and will need to be reorganised by subject to fit the chosen hierarchy.

## Entity reference

The entity names below describe the learning model. They are not a final database schema or TypeScript implementation. A reference means that one definition can be used elsewhere without copying it.

### Curriculum

**Meaning.** A complete learning programme with its own purpose, goals and selected content. Marketing Management and Sales Management are separate Curricula.

**Agreed capabilities.** A Curriculum can define its own goals and objectives, reference Subjects, and select relevant subject goals, objectives and Modules. It can define activities and assessments directly, including a standalone capstone completion condition. It can define entry prerequisites, an overall effort target and a suggested learning order with essential prerequisites.

**Relationships.** A Curriculum can use shared learning content without changing the reusable definition. When using an Objective, the Curriculum can override priority, estimated study time and progress weight independently, and mark the Objective required or optional. Curriculum goals can also be required or optional and can link to objectives from multiple shared units.

**Example.** Marketing Management could have the overarching goal “develop an evidence-based marketing strategy,” select Marketing Research as a Subject, and require a final strategy capstone. These are illustrative contents, not a completed syllabus.

### Subject — conceptual definition confirmed

**Meaning.** A reusable area of study within a Curriculum. A Subject groups Modules and may be referenced by multiple Curricula.

**Confirmed parts.** An identifier, name, description, overarching goals, learning objectives, references to Modules, and subject-level activities and assessments. Subject-level activities and assessments may span multiple Modules.

**Selection.** A Subject can select the Topics it needs from a shared Module. Each Curriculum using that Subject can select the Subject goals and Modules relevant to the Curriculum, as well as relevant shared objectives.

**Example.** Marketing Research could include a Customer Research Methods Module and have an assessment to prepare a research plan. Its broader goal might be to plan and conduct market research.

### Module — conceptual definition confirmed

**Meaning.** A learning unit within a Subject. A Module groups Topics, and the same reusable Module can be referenced by multiple Subjects. Curriculum-specific Modules are also supported.

**Confirmed parts.** An identifier, name, description, Module goals, learning objectives, Topic references, and Module-level activities and assessments. A Module can use objectives from its Subject and select relevant objectives from a Topic.

**Example.** Customer Research Methods could include Customer Interviews and Survey Design. Its goal might be to choose and apply suitable customer research methods.

### Topic — conceptual definition confirmed

**Meaning.** A specific concept or skill within a Module. A Topic can be reused across Modules and defines one main goal and multiple learning objectives.

**Lessons.** One Topic can be taught through multiple Lessons, and each Lesson belongs to one Topic. The complete Lesson type remains open.

**Activities and assessments.** A Topic can define activities and assessments that span its Lessons. For example, after multiple lessons on Customer Interviews, a learner could conduct an interview and submit an analysis.

**Example.** Customer Interviews could have the goal “learn to conduct useful customer interviews,” include the objective “prepare unbiased interview questions,” and have separate lessons on preparation, conducting interviews and analysing findings.

**Status.** The conceptual Topic definition is confirmed. Exact TypeScript types and reference shapes remain open.

### Goal, learning objective and achievement criteria

A **goal** expresses a broader outcome. A **learning objective** describes something more specific that a learner should be able to do. Both may have achievement criteria; the exact shared type and fields remain to be designed.

For example, a Curriculum goal might be “develop a marketing strategy,” while a Topic objective might be “prepare unbiased interview questions.” A Curriculum goal can link to objectives from multiple shared units.

An objective such as “write unbiased, open-ended questions” can be defined once and referenced by both Customer Interviews and Sales Discovery when the intended outcome and achievement criteria are compatible. Marketing and Sales can provide different examples and activities. An objective such as “identify a buyer's budget and decision process” describes a different outcome and should be separate. Recognition of prior learner achievement across curricula remains a later discussion.

Criteria can combine conditions using AND and OR. For example, an objective might accept either an AI customer simulation or a real interview, together with a written summary. The design should accommodate additional criterion and activity types later. This example illustrates the rule; it does not prescribe an assessment for the Marketing curriculum.

### Learning Objective composition — working proposal

The working direction is for each Learning Objective to describe one clear learning outcome. A broader skill can be represented by several related Objectives linked to an overarching Goal. The user asked for a proper type and composition pattern; the precise Learning Objective fields and TypeScript type are still being discussed.

For example, the goal “conduct useful customer interviews” can connect Objectives for writing unbiased questions, conducting an interview and analysing the findings. Each Objective can have multiple achievement criteria. An achievement rule can combine criteria with AND and OR; a Goal can likewise use linked Objectives, a separate demonstration or a combination.

The agreed composition separates the outcome from the rule used to judge it. A rule can be one criterion or a group of rules combined with AND or OR. Each criterion is a value object inside the rule. Criteria can reference activities, assessments or other forms of evidence, with additional criterion kinds added later. The exact criterion types and reference shapes remain open.

A criterion may also be defined before its assessment method. For example, “explain the difference between segmentation and targeting using an example” can be stated before choosing whether to assess it through writing, conversation or another activity. How criterion descriptions, structured kinds and later evaluation methods are represented remains open.

The working `AchievementRule<Criterion>` TypeScript type models this composition with `criterion`, `all` (AND) and `any` (OR). It is generic so it does not fix the criterion kinds before those are defined. Validation and the meaning of empty groups remain open.

### Activities, assessments, cases and lessons

- An **activity** is learning work, such as analysing a case, practising a skill or completing an exercise. The Activity type is not yet defined.
- An **assessment** evaluates learning. Curricula, Subjects, Modules, Topics and Lessons can define assessments; their full Assessment relationships and fields are still open.
- A **case study** is a candidate reusable business situation or learning material. Analysing it is a candidate activity. Their exact types and relationship are open.
- A **lesson** is a teaching unit belonging to one Topic. It selects relevant Topic objectives and may define its own. It can exist as a plan before full teaching content is generated, define its own activities and assessments, and use ordered content sections. The complete Lesson type and its relationship to a class are open.

## Agreed relationships at a glance

The statements below describe supported relationships. They do not set minimum collection sizes, storage rules or validation rules.

| From | Relationship | To | Curriculum-specific selection |
| --- | --- | --- | --- |
| Curriculum | References reusable learning content | Subjects | Each Curriculum can select relevant Subject goals, objectives and Modules. |
| Subject | References reusable learning content | Modules | Each Subject can select relevant Topics from a shared Module. |
| Module | References reusable learning content | Topics | Each Module can select relevant objectives from a Topic. |
| Topic | Defines | Learning objectives | A Curriculum can select objectives relevant to it and apply its own required/optional status and supported overrides. |
| Topic | Can be taught through | Lessons | A Topic can have multiple Lessons, and each Lesson belongs to one Topic. |
| Lesson | Selects and may define | Learning objectives | A Lesson selects relevant objectives from its Topic and can define additional Lesson-specific objectives. |
| Curriculum | Defines | Curriculum goals | Goals can link to objectives from multiple shared units and have their own achievement criteria. |
| Curriculum | May define | Direct activities and assessments | A standalone activity or assessment can be a completion condition. |

The learning-content direction stays **Curriculum → Subject → Module → Topic**. Sharing means multiple parents can reference the same reusable definition at the next level; it does not introduce extra content levels.

## Worked example: shared customer research

The following example is illustrative. It shows the agreed relationships rather than prescribing a final syllabus.

```text
Curriculum: Marketing Management
└── Subject: Marketing Research
    └── Module: Customer Research Methods
        ├── Topic: Customer Interviews
        └── Topic: Survey Design

Curriculum: Sales Management
└── Subject: Sales Discovery
    └── Module: Customer Research Methods  [same reusable Module]
        └── Topic: Customer Interviews     [selected for this Subject]
```

1. **One Module definition.** Customer Research Methods is defined once and referenced by both Subjects.
2. **Subject-specific topic selection.** Marketing Research uses Customer Interviews and Survey Design. Sales Discovery selects Customer Interviews from the shared Module. These selections do not change the shared Module.
3. **One Topic definition.** Customer Interviews could also be referenced by other Modules without duplication.
4. **Topic objectives.** Customer Interviews defines its objectives. Customer Research Methods can select those relevant to that Module, and a Curriculum can select the shared objectives relevant to its learning outcomes.
5. **Curriculum context.** Marketing and Sales can use different examples and activities, and each Curriculum controls its own required/optional selections and supported objective overrides.
6. **Multiple lessons.** Customer Interviews could have lessons on question preparation, the interview conversation and analysis of responses. A later design will determine how lessons, activities and classes connect.

One possible Marketing objective is “write five unbiased interview questions.” A possible Sales application is to adapt those skills to a discovery conversation. These examples do not assert that the two Curricula use identical achievement criteria or content selections.

## Candidate entities, values and relationships

The user wants the model to distinguish entities from value objects. The following classifications are working proposals and need confirmation while each type is defined.

| Candidate kind | Examples | Reason to consider it |
| --- | --- | --- |
| Entity | Curriculum, Subject, Module, Topic | Each represents a named definition that may need its own identity and can be referenced. |
| Entity under discussion | Goal, Learning Objective, Activity, Assessment, Case Study, Lesson | These may need independent identity and reuse. Their exact definitions remain open. |
| Value object | Duration, priority, progress weight | These describe a value used within an entity or relationship. Their exact formats are open. |
| Value object | Achievement criterion | A condition within a goal's or objective's rule. Individual criteria do not have separate reusable identities. |
| Rule or value object | Achievement rule, prerequisite expression | These describe conditions and AND/OR combinations. Prerequisite representation remains open. |
| Relationship record | Curriculum selection of a shared objective; Subject selection of a Module and its Topics | The connection may carry contextual selections and overrides. Its identity and TypeScript shape are open. |

For an Objective, priority, estimated study time and progress weight are three independent values. The shared Objective can provide defaults, and each Curriculum can override them independently. Whether additional contextual overrides exist at other levels remains open.

## Open discussion

- Define Learning Objective, including its fields and relationship to achievement criteria and the units that reference it.
- Define Lesson in more detail later. Each Lesson belongs to one Topic; its current TypeScript shape is intentionally minimal.
- Define Activity, Case Study, Resource and Assessment, including their reusable content and relationships.
- Define how full teaching content and a one-hour class are represented and generated. Detailed scheduling is deferred.
- Decide which structures need independent identity as entities and which can be value objects or relationship records.
- Decide how earlier curriculum versions interact with shared content configured to follow the latest revision. This is deferred while learning-content types are defined.
- Define progress tracking and cross-curriculum recognition of prior evidence in a later discussion.

## Marketing Management and Business Strategy subject review

Proposed outcome for discussion. Given a purchase occasion and preliminary evidence, explain who gains value, how the business earns money, what alternatives the customer has and which growth opportunity deserves investigation.

| Existing topic | Evidence of learning to look for |
| --- | --- |
| Marketing and Customer Value | Identify the buyer, user and influencer in one purchase. Explain a benefit and a cost from one participant's perspective. |
| The Marketing Mix | Show how product, price, place and promotion support a single customer promise. Identify one choice that could undermine it. |
| Business and Revenue Models | Trace a payment through one route to market. Distinguish the household's spend, the firm's revenue and its contribution after variable costs. Label assumptions. |
| Industry and Competitor Analysis | Compare a direct rival with a different way of meeting the need, including postponement. Explain when each becomes attractive. |
| Market Opportunity Diagnosis | Give a first estimate with units, geography, time period and assumptions. Name the unknown that most affects the result and carry it into Marketing Research and Intelligence. |

Recommended capstone contribution. Write a one-page opportunity brief for the learner's chosen business. For Asian Paints, one possible opening question is whether to investigate households postponing a repaint or households already comparing brands. Describe the buying occasion, compare the two opportunities, estimate the reachable opportunity for one and identify evidence that would change the provisional choice. Later research and targeting work should revisit the estimate and recommendation.

## Marketing Research and Intelligence subject review

Proposed for discussion. Keep both existing modules and strengthen the progression from a decision and research question through evidence interpretation and a revised recommendation. Secondary research, interpretation and limitations need explicit coverage alongside interviews and surveys.

| Existing topic | Proposed evidence of learning |
| --- | --- |
| Research Questions and Methods | Convert a marketing decision and its uncertain assumption into a research question. Compare secondary sources, interviews and a survey by suitability and limits, and choose a feasible approach. |
| Sampling, Bias and Research Ethics | Define the population and recruitment approach, identify selection and response biases, and explain consent, privacy and the implications for the conclusion. |
| Customer Interviews | Prepare open-ended questions and analyse supplied or collected interview excerpts. Compare an AI-generated insight against evidence and conflicting responses. |
| Surveys and Interpretation | Design a short survey, interpret a supplied results table with its sample and limitations, and explain what the findings can support. |

Include practice finding and assessing secondary evidence, comparing company claims with other accessible sources, and separating observation, inference and uncertainty. The opportunity brief becomes a research brief and evidence summary. For the Asian Paints project, investigate why households in a chosen city postpone repainting or how households already planning a repaint choose between brands. Compare candidate sources and interview participants, describe a feasible sample, and use a labelled constructed dataset or evidence actually obtained. State how each possible finding would affect the provisional choice and what remains uncertain. A few interviews can surface hypotheses and should not be treated as representative market estimates.
