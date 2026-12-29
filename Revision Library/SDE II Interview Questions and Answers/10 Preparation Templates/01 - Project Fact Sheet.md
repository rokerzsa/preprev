# Project fact sheet

[Start here](<../00.00 - Start Here.md>) · [Round index](<../00.03 - Interview Round Index.md>)

Use one copy per project. Give a thirty-second opening, then trace the same system in two minutes. Copy only the blank block into a private note outside the shared library. Use safe descriptions of evidence. Keep customer identifiers, credentials and internal links out.

~~~text
Project alias, dates and team  ___
Affected user and problem  ___
Short opening in my own words  ___
What existed before I joined  ___
What I proposed, implemented, reviewed and operated  ___
What a teammate owned and who approved the decision  ___
Request path and authoritative record  ___
Components and versions that mattered  ___
Simplest alternative, cost and revisit condition  ___
RPS, completed TPS, peak window and source  ___
Concurrency, data size and tested capacity  ___
Invariant and failure timeline  ___
Service objective, mitigation and recovery evidence  ___
Access checks, tenant scope and sensitive data  ___
Test, rollout stages, monitoring and rollback trigger  ___
Baseline, result, unit, denominator, environment and period  ___
Date I last checked the evidence  ___
What I cannot claim and how I would measure it  ___
Diagram to draw and first change I would make today  ___
~~~

## Try the worksheet

> [!example]- Fictional export rehearsal
>
> Analysts lost track of large exports. I built the submission and status APIs. A teammate owned the worker. Draw client → authorized API → committed job → worker → private file → authorized retrieval. A lost reply must resolve to the original job on retry. In staging, 36 of 200 old requests hit a 30-second deadline. All 200 new submissions received IDs within two seconds. Completion time and production peak TPS remain unknown. A longer timeout would still leave disconnected users without a recovery path.

Defend the diagram with [PROJECT-003](<../07 Experience and Ownership/25 Project Deep Dive and Resume Defence/01 - Project Deep Dive and Resume Defence Story and scope.md#project-003>) and the numbers with [PROJECT-009](<../07 Experience and Ownership/25 Project Deep Dive and Resume Defence/02 - Project Deep Dive and Resume Defence Measurement and impact.md#project-009>). [Prepare the story](<02 - Engineering Story Bank.md>).
