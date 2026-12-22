# SDE II Interview Questions and Answers

**Structure approved.** 26 banks × 50 ranked questions = 1,300 planned main questions. Use domain, rank, topic, role, interview round and symptom routes to reach the same answers. HR and managerial practice, cross-domain grilling and templates are supplementary.

[Ordered delivery plan](<SDE II Interview Revision - Delivery Plan.md>) · [Progress and next action](<SDE II Interview Revision - Progress.md>)

**Pilot for review** · [Core Java — all 50 ranked prompts](<SDE II Core Java - Ranked Questions.md>) · [By topic](<SDE II Core Java - Ranked Questions.md#by-topic>) · [By exercise](<SDE II Core Java - Ranked Questions.md#by-exercise>). Remaining banks are outlines and samples.

[Browse 26 banks](#domain-directory) · [Try the index](#try-the-index) · [Choose a route](#choose-a-route) · [Cross-domain grilling](<SDE II Interview Revision - Rounds and Templates.md#cross-domain-grilling>) · [Ranking and indexing rules](#ranking-and-indexing-rules)

## Choose a route

| If your interview is… | Start here | Then try |
| --- | --- | --- |
| Java backend | [Core Java](<SDE II Core Java - Ranked Questions.md>) → [Spring Boot](<SDE II Technical Interview Questions - Coverage Plan.md#spring-boot>) → [JPA](<SDE II Technical Interview Questions - Coverage Plan.md#jpa-and-hibernate>) → [SQL](<SDE II Technical Interview Questions - Coverage Plan.md#sql-and-relational-databases>) | [Checkout after a lost response](<SDE II Interview Revision - Rounds and Templates.md#checkout-after-a-lost-response>) |
| Full-stack | [JavaScript](<SDE II Technical Interview Questions - Coverage Plan.md#javascript>) → [TypeScript](<SDE II Technical Interview Questions - Coverage Plan.md#typescript>) → [React](<SDE II Technical Interview Questions - Coverage Plan.md#react>) → [HTTP](<SDE II Technical Interview Questions - Coverage Plan.md#networking-and-http>) | [Context and re-renders](<SDE II Technical Interview Questions - Coverage Plan.md#sample-react-conversation>) |
| Python and AI applications | [Python](<SDE II Technical Interview Questions - Coverage Plan.md#python>) → [FastAPI](<SDE II Technical Interview Questions - Coverage Plan.md#fastapi>) → [AI banks](#ai) | [Search returns the wrong policy](<SDE II Interview Revision - Rounds and Templates.md#search-returns-the-wrong-policy>) |
| Design and machine coding | [Patterns](<SDE II Technical Interview Questions - Coverage Plan.md#design-patterns>) → [LLD](<SDE II Technical Interview Questions - Coverage Plan.md#low-level-design>) → [HLD](<SDE II Technical Interview Questions - Coverage Plan.md#high-level-design>) | [Payment processing in Java 21](<SDE II Technical Interview Questions - Coverage Plan.md#worked-design-conversation>) |
| Platform or on-call | [Services and infrastructure](#services-and-infrastructure) → [Cloud and operations](#cloud-and-operations) | [Morning traffic surge](<SDE II Interview Revision - Rounds and Templates.md#morning-traffic-surge>) |
| Project deep dive | [Project fact sheet](<SDE II Interview Revision - Rounds and Templates.md#project-fact-sheet>) → [Resume defence checklist](<SDE II Interview Revision - Rounds and Templates.md#resume-defence-checklist>) | [Did you actually make exports faster?](<SDE II Technical Interview Questions - Coverage Plan.md#did-you-actually-make-exports-faster>) |
| Hiring manager | [Engineering story bank](<SDE II Interview Revision - Rounds and Templates.md#engineering-story-bank>) → [Ownership](<SDE II Technical Interview Questions - Coverage Plan.md#engineering-ownership-and-behavioral-interviews>) | [Managerial round](<SDE II Interview Revision - Rounds and Templates.md#managerial-round>) |
| HR | [HR round](<SDE II Interview Revision - Rounds and Templates.md#hr-round>) | Prepare your opening, reasons for moving and questions for the recruiter. |

Use the [existing interview hub](<../Revision Library/Interview Preparation/00.00 - Interview Preparation Index.md>) for algorithm practice, deeper courses and live mock interviews.

## Try the index

**Preview only.** These illustrative ranks and IDs show how two routes lead to the same worked answers. Existing examples open at their current headings. Final ranks require comparison against the full candidate pool in each bank.

### By priority within a bank

| Bank | Example rank | Question | Format |
| --- | ---: | --- | --- |
| Spring Boot | 1 | [SPRING-014 · Why did the order survive a failed checkout?](<SDE II Technical Interview Questions - Coverage Plan.md#sample-conversation-for-review>) | Trace |
| Kafka | 1 | [KAFKA-018 · Where does the consumer resume after a crash?](<SDE II Technical Interview Questions - Coverage Plan.md#worked-example-for-discussion>) | Failure scenario |
| Microservices | 2 | [MS-007 · What should checkout show after a payment timeout?](<SDE II Technical Interview Questions - Coverage Plan.md#sample-microservices-conversation>) | Decision |
| Production | 3 | [PROD-021 · Why did checkout start returning 503s?](<SDE II Technical Interview Questions - Coverage Plan.md#why-did-checkout-start-returning-503s>) | Incident |
| Project | 4 | [PROJECT-009 · Did the export actually get faster?](<SDE II Technical Interview Questions - Coverage Plan.md#did-you-actually-make-exports-faster>) | Evidence |

### By topic or symptom

- **Data changed despite failure.** [Spring rollback](<SDE II Technical Interview Questions - Coverage Plan.md#sample-conversation-for-review>) · [Kafka replay](<SDE II Technical Interview Questions - Coverage Plan.md#worked-example-for-discussion>)
- **Checkout did not complete.** [Unknown payment outcome](<SDE II Technical Interview Questions - Coverage Plan.md#sample-microservices-conversation>) · [503 after rollout](<SDE II Technical Interview Questions - Coverage Plan.md#why-did-checkout-start-returning-503s>)
- **A performance claim is challenged.** [Export timing](<SDE II Technical Interview Questions - Coverage Plan.md#did-you-actually-make-exports-faster>) · [Traffic versus capacity](<SDE II Technical Interview Questions - Coverage Plan.md#when-the-interviewer-asks-for-a-number-you-do-not-have>)

## Domain directory

### Languages and frontend

| ID prefix | Bank | Example focus |
| --- | --- | --- |
| JAVA | [Core Java](<SDE II Core Java - Ranked Questions.md>) | HashMap lookup and concurrency |
| PY | [Python](<SDE II Technical Interview Questions - Coverage Plan.md#python>) | Decorators, async and large files |
| JS | [JavaScript](<SDE II Technical Interview Questions - Coverage Plan.md#javascript>) | Closures and promise ordering |
| TS | [TypeScript](<SDE II Technical Interview Questions - Coverage Plan.md#typescript>) | Narrowing and runtime validation |
| REACT | [React](<SDE II Technical Interview Questions - Coverage Plan.md#react>) | State, Context and stale data |

### Backend and persistence

| ID prefix | Bank | Example focus |
| --- | --- | --- |
| SPRING | [Spring Boot](<SDE II Technical Interview Questions - Coverage Plan.md#spring-boot>) | Transaction proxies and rollback |
| FASTAPI | [FastAPI](<SDE II Technical Interview Questions - Coverage Plan.md#fastapi>) | Blocking calls and validation |
| JPA | [JPA and Hibernate](<SDE II Technical Interview Questions - Coverage Plan.md#jpa-and-hibernate>) | Flush, fetching and N+1 |
| SQL | [SQL](<SDE II Technical Interview Questions - Coverage Plan.md#sql-and-relational-databases>) | Joins, indexes and locking |

### AI

| ID prefix | Bank | Example focus |
| --- | --- | --- |
| GENAI | [GenAI and LLM fundamentals](<SDE II Technical Interview Questions - Coverage Plan.md#genai-and-llm-fundamentals>) | Embeddings and attention |
| RAG | [RAG and vector databases](<SDE II Technical Interview Questions - Coverage Plan.md#rag-and-vector-databases>) | Freshness, retrieval and evaluation |
| AGENT | [Agentic AI and MCP](<SDE II Technical Interview Questions - Coverage Plan.md#agentic-ai-and-mcp>) | Tool permissions and recovery |

### Services and infrastructure

| ID prefix | Bank | Example focus |
| --- | --- | --- |
| MS | [Microservices](<SDE II Technical Interview Questions - Coverage Plan.md#microservices>) | Unknown payment outcomes |
| KAFKA | [Kafka and event-driven architecture](<SDE II Technical Interview Questions - Coverage Plan.md#kafka-and-event-driven-architecture>) | Replay, commits and ordering |
| DIST | [Distributed systems](<SDE II Technical Interview Questions - Coverage Plan.md#distributed-systems>) | Consistency and fencing |
| NET | [Networking and HTTP](<SDE II Technical Interview Questions - Coverage Plan.md#networking-and-http>) | Timeouts and response codes |
| REDIS | [Redis and caching](<SDE II Technical Interview Questions - Coverage Plan.md#redis-and-caching>) | Stampedes and stale entries |

### Design

| ID prefix | Bank | Example focus |
| --- | --- | --- |
| PAT | [Design Patterns](<SDE II Technical Interview Questions - Coverage Plan.md#design-patterns>) | Strategy or a simple branch |
| LLD | [Low-Level Design](<SDE II Technical Interview Questions - Coverage Plan.md#low-level-design>) | Implement a seat hold |
| HLD | [High-Level Design](<SDE II Technical Interview Questions - Coverage Plan.md#high-level-design>) | Scale ticket sales safely |

### Cloud and operations

| ID prefix | Bank | Example focus |
| --- | --- | --- |
| AWS | [AWS and Cloud Fundamentals](<SDE II Technical Interview Questions - Coverage Plan.md#aws-and-cloud-fundamentals>) | Trace the request path |
| K8S | [Docker and Kubernetes](<SDE II Technical Interview Questions - Coverage Plan.md#docker-and-kubernetes>) | Readiness and scaling |
| DEVOPS | [DevOps, CI/CD and Engineering Practices](<SDE II Technical Interview Questions - Coverage Plan.md#devops-and-engineering-practices>) | Ship and recover a release |
| PROD | [Production Engineering and Troubleshooting](<SDE II Technical Interview Questions - Coverage Plan.md#production-engineering-and-troubleshooting>) | Diagnose a 503 after rollout |

### Experience and ownership

| ID prefix | Bank | Example focus |
| --- | --- | --- |
| PROJECT | [Project Deep Dive and Resume Defence](<SDE II Technical Interview Questions - Coverage Plan.md#project-deep-dive-and-resume-defence>) | Defend an impact claim |
| OWN | [Engineering Ownership and Behavioral Interviews](<SDE II Technical Interview Questions - Coverage Plan.md#engineering-ownership-and-behavioral-interviews>) | Explain a difficult decision |

## Ranking and indexing rules

1. **Question first.** Each domain opens with a ranked list of actual interviewer wording. Include topic and format. Let readers stop at 10, 25 or 50. Rank and difficulty are separate. Avoid quotas by topic or format.
2. **One home per question.** Allocate a permanent ID like KAFKA-018 once. Never derive it from rank. A changed rank updates the index. In the approved Markdown layout the answer heading is the ID alone, with the prompt directly below. Keep answer filenames and IDs stable. Use redirects or retained links for later moves.
3. **Choose priority with evidence.** Merge duplicate reports and rewordings. Prefer recurring questions across independent accounts and relevant roles. Consider transferable SDE II decisions and depth of follow-up. Break ties by prerequisite value. Record the rationale and sources in maintenance. A single candidate account and an official interview guide establish different things. Never label a rank as a measured probability.
4. **Keep one answer.** Use a small set of topic files per bank. Derive ranked, topic, role and scenario links from the same question records. A record needs ID, domain, rank, exact prompt, primary topic, search aliases, format, difficulty and destination. Follow-ups stay with the parent unless they assess a distinct skill.
5. **Offer two depths.** A cold attempt shows the prompt first. Reveal a concise spoken answer, then the explanation, example, progressive follow-ups with answers, common mistake and recall cue. Design questions add diagrams, invariants, code and tests. Incidents reveal evidence progressively. Experience questions use fictional responses and private blanks.
6. **Review before publication.** Check 50 distinct IDs and ranks 1–50 per complete domain, unique global IDs, working backlinks, reachable answer anchors and no duplicated answers. Test Java 21 examples and relevant language snippets. Review technical claims against primary references. Verify desktop, mobile, Obsidian and the production site build.

## Approved library placement

Create one **SDE II Interview Questions and Answers** course under **Interview prep**, linked from the current Interview Preparation hub. Use the same vault Markdown for Obsidian and Docusaurus. Keep the existing course notes and practice interview skill intact.

~~~text
SDE II Interview Questions and Answers/
  00.00 - Start Here.md
  00.01 - Master Question Index.md
  00.02 - Role Based Preparation.md
  00.03 - Interview Round Index.md
  00.04 - Topic and Symptom Index.md
  01 Languages and Frontend/
    01 Core Java/
      00 - Core Java Interview Index.md
      01 - Java Collections Questions.md
      02 - Java Concurrency Questions.md
      …
  02 Backend and Persistence/
  03 AI/
  04 Services and Infrastructure/
  05 Design/
  06 Cloud and Operations/
  07 Experience and Ownership/
  08 HR and Managerial Rounds/
  09 Cross-Domain Grilling/
  10 Preparation Templates/
~~~

Give each bank its own index with ranks 1–50, topic links and links back to the master index. Inside a topic file, use a short question directory and stable ID headings. Include a return link on each answer. The ordinary sidebar groups nested directories and sorts their files numerically. Register the new course once in the website course catalog when the first bank is ready. Keep draft plans and source tracking outside the public vault.

**Approved authoring sequence.** Review the Core Java 50 first. Then write the pilot answers in topic files, with individual files for substantial designs or incidents. Use collapsible, attempt-first sections for the spoken answer, explanation, examples, follow-ups and quick revision. Test a rank change without breaking a bookmark, topic lookup, answer reveal, return path and cross-domain link before scaling.

## Practice-interview compatibility

Keep the bank ID independent of both the rank and the skill's neutral exercise key. The draft pilot uses one ID heading, one numbered prompt paragraph and a separate metadata paragraph. For a practice export take only the prompt, removing the rank prefix. Never export tags, difficulty, links, answers, follow-ups or adjacent questions. Validate exact text, unique boundaries and reviewed prompt hashes before registration.

The live skill uses registered guides, source keys and verified public pages. During review, test extraction and rendering offline with temporary keys only. When publishing a supported round, assign unused keys in the registry, preserve existing mappings, pin the reviewed text, add the guide and source references and run the skill compatibility suite. No draft is a live exercise.
