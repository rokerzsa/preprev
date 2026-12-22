# SDE II interview library review · bafbd61

Reviewed commit `bafbd6121a9c3e9e7bc4c9afb83774afae83a19d` in domain order. **18 findings across the library** · 3 high, 7 medium and 8 low. These are review notes. The reviewed files remain unchanged.

## Fix first

1. **High · Restore the Core Java symptom routes.** [Topic and Symptom Index](<../../Revision Library/SDE II Interview Questions and Answers/00.04 - Topic and Symptom Index.md#by-symptom>), lines 11–6129. The opening section renders one character at a time. The built HTML between `#by-symptom` and `#by-topic` contains 2,653 sibling elements and zero links. Rejoining the characters recovers 11 labels and 26 question references. The first label is “A key goes missing while the map size stays the same”. The later topic list is intact.

   In [sde-navigation.cjs](<../sde-navigation.cjs>) lines 93–105 the spread operates on the string after join. Remove the spread before this array, retain the newline join and regenerate. Assert 11 list items and the exact ordered 26 question links in the rendered section. A general link check can only validate links that survive parsing. A scan for the same long run of isolated characters found no other affected library note.
2. **High · Correct the key/value guarantee in TS-009**, rank 7, line 62. A union key allows writing a number into the string ID. Narrow before assignment and include a negative compile test for the union call.
3. **High · Correct the spread return type in TS-006**, rank 20, line 160. The compiler accepts a method call on the result even though the method disappeared at runtime. Preserve the original instance in a wrapper or restrict the exercise to a concrete data shape. [Both TypeScript reproductions and source links](<04 TypeScript.md>).

## Next corrections

- **Concurrency and freshness** · Address the lock-test deadlock in DIST-045, the stale replica refill in REDIS-009 and the disappearing synchronization step in PY-030. Test each failure schedule separately.
- **Contracts and examples** · Cancel stalled HTTP error bodies in JS-036, align TS-014 with its required fields, qualify the Java functional-interface definition in JAVA-029 and supply the SQL-003 seed data to learners.
- **Low priority** · The remaining notes cover narrower edge cases, portability, wording and extra teaching examples. Each finding includes a source heading, line number at the reviewed commit, consequence and suggested change.

High means a broken study path or a central guarantee contradicted by executable behavior. Medium means a material gap under an identifiable condition or a worked result learners cannot independently reproduce from the lesson. Low means a localized clarification or robustness improvement. Counts below exclude the shared navigation finding.

## Review checkpoints in order

| Domain | High | Medium | Low |
| --- | ---: | ---: | ---: |
| [01 Core Java](<01 Core Java.md>) | 0 | 1 | 1 |
| [02 Python](<02 Python.md>) | 0 | 1 | 1 |
| [03 JavaScript](<03 JavaScript.md>) | 0 | 1 | 0 |
| [04 TypeScript](<04 TypeScript.md>) | 2 | 1 | 1 |
| [05 React](<05 React.md>) | 0 | 0 | 1 |
| [06 Spring Boot](<06 Spring Boot.md>) | 0 | 0 | 1 |
| [07 FastAPI](<07 FastAPI.md>) | 0 | 0 | 1 |
| [08 JPA and Hibernate](<08 JPA and Hibernate.md>) | 0 | 0 | 0 |
| [09 SQL](<09 SQL.md>) | 0 | 1 | 0 |
| [10 GenAI and LLM fundamentals](<10 GenAI and LLM fundamentals.md>) | 0 | 0 | 1 |
| [11 RAG and vector databases](<11 RAG and vector databases.md>) | 0 | 0 | 0 |
| [12 Agentic AI and MCP](<12 Agentic AI and MCP.md>) | 0 | 0 | 0 |
| [13 Microservices](<13 Microservices.md>) | 0 | 0 | 0 |
| [14 Kafka and event-driven architecture](<14 Kafka and event-driven architecture.md>) | 0 | 0 | 0 |
| [15 Distributed systems](<15 Distributed systems.md>) | 0 | 1 | 0 |
| [16 Networking and HTTP](<16 Networking and HTTP.md>) | 0 | 0 | 0 |
| [17 Redis and caching](<17 Redis and caching.md>) | 0 | 1 | 0 |
| [18 Design Patterns](<18 Design Patterns.md>) | 0 | 0 | 0 |
| [19 Low-Level Design](<19 Low-Level Design.md>) | 0 | 0 | 1 |
| [20 High-Level Design](<20 High-Level Design.md>) | 0 | 0 | 0 |
| [21 AWS and Cloud Fundamentals](<21 AWS and Cloud Fundamentals.md>) | 0 | 0 | 0 |
| [22 Docker and Kubernetes](<22 Docker and Kubernetes.md>) | 0 | 0 | 0 |
| [23 DevOps, CI-CD and Engineering Practices](<23 DevOps, CI-CD and Engineering Practices.md>) | 0 | 0 | 0 |
| [24 Production Engineering and Troubleshooting](<24 Production Engineering and Troubleshooting.md>) | 0 | 0 | 0 |
| [25 Project Deep Dive and Resume Defence](<25 Project Deep Dive and Resume Defence.md>) | 0 | 0 | 0 |
| [26 Engineering Ownership and Behavioral Interviews](<26 Engineering Ownership and Behavioral Interviews.md>) | 0 | 0 | 0 |

## Shared materials and checks

- **Scope and ranking** · Surveyed all 1,300 main prompts and answer material across the 26 banks. Examined selected complete answers, applications and follow-ups in depth. Each checkpoint explains the sample and local checks. The first ten and first 25 are useful rehearsal sequences. The [start page](<../../Revision Library/SDE II Interview Questions and Answers/00.00 - Start Here.md>) explicitly treats rank as editorial study priority. Company-specific question frequency remains unverified.
- **Navigation** · The complete rendered validator passed 256 notes, 13,238 local links and 15,408 rendered navigation targets. The separate route check passed all 26 sets of rank routes, 7 roles, 20 round prompts, 3 worksheets, 8 simulations and 21 connected interviews with 91 turns. The missing symptom links above escaped those checks.
- **Round material** · Sampled the manager’s duplicate-order release decision, the pending payment interview and the staged checkout 503 incident. These separate observed facts from a decision and follow-up evidence. HR and manager examples are framed as fictional. The project sheet, story bank and resume checklist direct the learner to private copies. The role and round paths support practice across domain boundaries.
- **Practice** · [Local rehearsal guide](<../SDE II - Local Interview Guide.md>) and [offline registry](<../sde-practice.cjs>) agree on scope. All 1,300 neutral previews passed isolation and corruption checks. A manual J17 run returned only the HashMap prompt. Live practice-interview selection still uses its existing verified sources. These banks are available for offline rehearsal only. No live interview session was created.
- **Website** · The site check passed and all 25 website tests passed. Inspected the existing rendered build. No fresh deployment, native Obsidian interaction or external infrastructure exercises. Structural checks do not certify every explanation or external reference. Zero findings means no actionable defect surfaced in the reviewed sample.

## Rechecking after revisions

Run the complete rendered validator with all bank flags from the [library completion report](<../SDE II Interview Revision - Final Report.md>), then run the following from the repository root. Repeat the domain-specific probes in the affected checkpoints and inspect the generated symptom section independently.

```text
node maintenance/check-sde-routes.cjs
node maintenance/sde-practice.cjs --check
node maintenance/check-sde-site.cjs
npm --prefix website test
```
