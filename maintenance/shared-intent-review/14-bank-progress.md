# 14 · SDE II interview questions and answers

[Inventory](14-bank.md) · [Goal](goal-review-plan.md) · [Manual checks](manual-checks.md)

Source findings follow the inventory order. All reader and diagram checks await manual verification.

| Order | Topic | Finding and disposition | Manual check |
|---:|---|---|---|
| 001 | 00.00 - Start Here | The entry distinguishes study order and stable IDs. | Choose a rank and attempt before opening. |
| 002 | 00.01 - Master Question Index | The master index preserves direct fragments. | Follow rank 1 to JAVA-014. |
| 003 | 00.02 - Role Based Preparation | The former role fragments remain explicit. | Open applied-ai-1 and infrastructure-3 directly. |
| 004 | 00.03 - Interview Round Index | The round guide separates project and ownership work. | Follow the project fact sheet. |
| 005 | 00.04 - Topic and Symptom Index | The symptom route starts from observed behaviour. | Follow the missing-key symptom. |
| 006 | 00 - Core Java Interview Index | The bank index separates ranking from topic order. | Locate JAVA-014 by rank. |
| 007 | 01 - Java Collections and Hashing | Collision and resize are implementation-specific. | Explain key equality before tracing resize. |
| 008 | 02 - Java Concurrency and Shared State | Individual map operations leave a compound update exposed. | Interleave two reads before either write. |
| 009 | 03 - Java Objects and Dispatch | Copying and dispatch depend on different boundaries. | Trace the caller list and selected overload. |
| 010 | 04 - Java Generics and Type Safety | Erasure prevents the proposed overload. | Compare source declarations after erasure. |
| 011 | 05 - Java JVM and Diagnostics | Diagnostics ask for comparable load. | Check quota before attributing CPU. |
| 012 | 06 - Java Streams and Functions | Parallel reduction requires independent work. | Explain code points versus UTF-16 units. |
| 013 | 07 - Java Executors and Futures | Corrected thenApply, thenCompose and thenCombine casing. The downstream calls share one deadline. | Distinguish the per-instance limit from fleet capacity. |
| 014 | 08 - Java Language Fundamentals | Reference comparison differs from value equality. | Compare two distinct boxes with equal values. |
| 015 | 09 - Java Exceptions and Resources | Resource closure is ordered. | Trace the exception with two failing closes. |
| 016 | 10 - Java Version Choices | Virtual threads preserve the database bottleneck. | Keep 30 connections and increase waiting tasks. |
| 017 | 00 - Python Interview Index | Master and route links remain separate. | Return from Python to both. |
| 018 | 01 - Python Names and object semantics | The default list survives calls. | Predict both aliases after two calls. |
| 019 | 02 - Python Collections and transformations | Deduplication crosses a restart boundary. | Explain when the business effect commits. |
| 020 | 03 - Python Functions and decorators | Decoration and invocation occur separately. | Trace the binding before calling. |
| 021 | 04 - Python Iteration and resource ownership | Named the Python context methods and made binding conditional. | Trace a with statement without an as clause. |
| 022 | 05 - Python Classes and protocols | Construction uses the receiving class. | Call through a subclass. |
| 023 | 06 - Python Concurrency and async work | Corrected time.sleep casing and showed an awaited delay. | Explain why another task cannot run during a blocking sleep. |
| 024 | 07 - Python Runtime and diagnostics | Diagnostics include a failure window. | Compare unique and repeated keys. |
| 025 | 08 - Python Typing, packaging and tests | Retries use a total attempt count. | Distinguish delays from calls. |
| 026 | 09 - Python NumPy and pandas | The join includes duplicate and missing keys. | Reconcile four rows with two distinct orders. |
| 027 | 00 - JavaScript Interview Index | The JavaScript index returns to the master. | Follow both route links. |
| 028 | 01 - JavaScript Bindings and closures | Callbacks share the var binding. | Contrast per-iteration let. |
| 029 | 02 - JavaScript Functions and receivers | The wrapper preserves the thrown error. | Explain what a throwing logger would change. |
| 030 | 03 - JavaScript Values and equality | Equality depends on coercion. | Compare numeric and string zero. |
| 031 | 04 - JavaScript Objects and prototypes | Spread retains nested references. | Mutate the inner profile on paper. |
| 032 | 05 - JavaScript Arrays and iteration | Async map produces promises. | Choose how to handle one rejection. |
| 033 | 06 - JavaScript Promises and scheduling | The aggregate follows the success requirement. | Contrast allSettled with any. |
| 034 | 07 - JavaScript Timers and cancellation | Input invalidation precedes debounce. | Resolve an older request during the delay. |
| 035 | 08 - JavaScript DOM and event handling | Script timing affects available markup. | Contrast async and defer. |
| 036 | 09 - JavaScript Browser networking and storage | Clarified which promise resolves on an HTTP error. | Separate status, network and parsing failures. |
| 037 | 10 - JavaScript Modules and memory | Pending import work is shared. | Trace two callers and one failed load. |
| 038 | 00 - TypeScript Interview Index | TypeScript routes preserve the master link. | Return via the index. |
| 039 | 01 TypeScript Safety and assignability | Unknown requires narrowing. | Contrast with any and never. |
| 040 | 02 TypeScript Unions and narrowing | The failure variant needs a message. | Add a new status on paper. |
| 041 | 03 TypeScript Generics and relationships | Return type follows the key. | Compare string and numeric properties. |
| 042 | 04 TypeScript Inference and API design | Type choice is per call. | Trace an inferred identity argument. |
| 043 | 05 TypeScript Type construction and transformations | Formatted the generic so the angle brackets survive rendering. | Read `Readonly<T>` and trace nested mutation. |
| 044 | 06 TypeScript Runtime boundaries and validation | An assertion adds no runtime check. | Explain malformed JSON handling. |
| 045 | 07 TypeScript Async and function contracts | Aliasing can invalidate assumptions. | Change a value across an await. |
| 046 | 08 TypeScript Compiler configuration and debugging | Corrected compiler option casing and implicit inference wording. | Locate noImplicitAny and strict. |
| 047 | 00 - React Interview Index | React entry routes remain distinct. | Return via the master. |
| 048 | 01 - React Rendering and identity | Purchase and analytics failures are separate. | Keep order 42 on reporting failure. |
| 049 | 02 - React Hooks and effects | Request cleanup belongs outside render. | Explain a repeated render. |
| 050 | 03 - React State ownership and distribution | The reducer restores the prior quantity. | Reject a save and remove the discount. |
| 051 | 04 - React Requests and server state | Active flags complement abort. | Resolve the stale response last. |
| 052 | 05 - React Performance and layout | Input feedback and results have distinct latency. | Compare fixed keystrokes. |
| 053 | 06 - React Forms and input | A lost response needs a stable invitation key. | Retry the same intent. |
| 054 | 07 - React Routing and rendering strategies | The boundary protects a recoverable panel. | Keep navigation available. |
| 055 | 08 - React Accessibility and testing | Pending state is observable. | Describe the expected loading transition. |
| 056 | 00 - Spring Boot Interview Index | Spring routes preserve the master link. | Open the transaction group. |
| 057 | 01 - Spring Boot Container and dependency injection | Checkout removes mutual references. | Trace both collaborators. |
| 058 | 02 - Spring Boot Boot configuration and startup | Startup validation precedes client use. | Identify an invalid setting. |
| 059 | 03 - Spring Boot Proxies and transactions | Self-invocation bypasses default proxy advice. | Trace the separate repository. |
| 060 | 04 - Spring Boot MVC and API contracts | Request checks occur at distinct stages. | Compare invalid payloads under differing access. |
| 061 | 05 - Spring Boot Spring Security | Filter-chain order determines selection. | Explain the first match. |
| 062 | 06 - Spring Boot Async, caching and HTTP clients | Submission and execution have different timestamps. | Separate queue delay from work. |
| 063 | 07 - Spring Boot Testing and diagnostics | Scope follows the failure under study. | Contrast plain collaborators and MVC. |
| 064 | 08 - Spring Boot Scheduling and lifecycle | The committed checkpoint governs restart. | Fail at 237 and resume from 201 under stated assumptions. |
| 065 | 00 - FastAPI Interview Index | The index returns to the master. | Follow the route back. |
| 066 | 01 - FastAPI ASGI and execution | Blocking work occupies the loop. | Explain why ready tasks wait. |
| 067 | 02 - FastAPI Routing and contracts | Route order precedes integer validation. | Compare me against a dynamic segment. |
| 068 | 03 - FastAPI Pydantic and responses | Item quantity has an explicit input policy. | Consider a numeric string. |
| 069 | 04 - FastAPI Dependencies and lifecycle | Network phases differ from total budget. | Name the outer deadline. |
| 070 | 05 - FastAPI Security and middleware | A browser may restrict reading after a request. | Distinguish server receipt and client visibility. |
| 071 | 06 - FastAPI Persistence and testing | The write commits before returning. | Explain a failed commit. |
| 072 | 07 - FastAPI Background work and streaming | Clarified that the ASGI response precedes receipt work. | Place a crash between them and trace the outbox. |
| 073 | 08 - FastAPI Operations and deployment | The latency trace separates wait locations. | Identify pool checkout delay. |
| 074 | 00 - JPA and Hibernate Interview Index | The JPA index preserves route links. | Find the batch topic. |
| 075 | 01 - JPA and Hibernate Persistence context and entity states | The API and mapping layers have different responsibilities. | Trace an entity to a row. |
| 076 | 02 - JPA and Hibernate Relationships and mappings | The link enforces pair uniqueness. | Change link ID without changing the pair. |
| 077 | 03 - JPA and Hibernate Fetching and query performance | The example uses fresh contexts. | Compare three orders with different line counts. |
| 078 | 04 - JPA and Hibernate Spring Data and query design | Collection joins can inflate parent counts. | Compare with EXISTS. |
| 079 | 05 - JPA and Hibernate Pagination and read models | Parent IDs precede detail loading. | Preserve order across both reads. |
| 080 | 06 - JPA and Hibernate Transactions and concurrency | Concurrent updates compare a version. | Follow two editors starting together. |
| 081 | 07 - JPA and Hibernate Caching and production diagnostics | Execution time excludes other waits. | Include connection and response time. |
| 082 | 08 - JPA and Hibernate Batch writes and connections | Flush does not commit the final chunk. | Identify 203 as the last committed ID. |
| 083 | 00 - SQL Interview Index | The SQL bank is publicly reachable. | Follow SQL-018 without a private chapter. |
| 084 | 01 - SQL Joins and missing data | NOT EXISTS handles missing matches. | Add a null on the right. |
| 085 | 02 - SQL Grouping and query semantics | HAVING acts on eligible groups. | Exclude pending order 12. |
| 086 | 03 - SQL Windows and analytical queries | A stable ID resolves equal dates. | Tie two dates and select one row. |
| 087 | 04 - SQL Indexes and execution plans | The after-attempt route leads to Design. | Expand Quick revision and follow the plan link. |
| 088 | 05 - SQL Transactions and locking | Lost acknowledgement needs reconciliation. | Find the durable transfer ID first. |
| 089 | 06 - SQL Schema and constraints | A null may pass CHECK. | Add the non-null requirement. |
| 090 | 07 - SQL Subqueries and set operations | Positive and negated membership differ with nulls. | Trace an unmatched ID. |
| 091 | 08 - SQL Scaling and database design | A changed order updates the affected summary. | Revisit January 2 after changing order 12. |
| 092 | 00 - GenAI and LLM fundamentals Interview Index | The model index links to AI topics. | Follow the directory link back. |
| 093 | 01 - GenAI and LLM fundamentals Models and tokens | Tokenisation precedes model input. | Identify the unit being counted. |
| 094 | 02 - GenAI and LLM fundamentals Embeddings and attention | Embedding relevance depends on the task. | Compare query and document roles. |
| 095 | 03 - GenAI and LLM fundamentals Training and adaptation | Prompt demonstrations require restored context. | Start a fresh conversation on paper. |
| 096 | 04 - GenAI and LLM fundamentals Generation and sampling | Generation retries can duplicate items. | Reconcile by item ID. |
| 097 | 05 - GenAI and LLM fundamentals Prompting and application design | Schema and evidence are separate. | Remove the source total. |
| 098 | 06 - GenAI and LLM fundamentals ML foundations | The routing example includes a rule baseline. | Compare an explicit form and ambiguous text. |
| 099 | 07 - GenAI and LLM fundamentals Evaluation and reliability | A faithful answer may cite stale material. | Inspect the version provided. |
| 100 | 08 - GenAI and LLM fundamentals Inference and cost | Latency spans model and application. | Separate queue and first-token times. |
| 101 | 00 - RAG and vector databases Interview Index | The retrieval group has a return route. | Reopen AI from the index. |
| 102 | 01 - RAG and vector databases Pipeline and evidence | The mug case depends on the exception. | Find the relevant revision and page. |
| 103 | 02 - RAG and vector databases Parsing and chunking | Natural sections still need token limits. | Split an oversized section. |
| 104 | 03 - RAG and vector databases Vector search and indexes | Filtered expansion has a cost ceiling. | Return fewer eligible hits when exhausted. |
| 105 | 04 - RAG and vector databases Querying and ranking | Candidate and reranking depths differ. | Place the exception at rank 18 of 50 and rerank ten. |
| 106 | 05 - RAG and vector databases Lifecycle and access | Deletion wins against late indexing. | Replay revision 7 after deletion 8 and check cached citations. |
| 107 | 06 - RAG and vector databases Evaluation and operations | Agent questions link back to AI topics. | Follow the group return. |
| 108 | 00 - Agentic AI and MCP Interview Index | A fixed lookup has a simpler path. | Compare order status with a duplicate charge. |
| 109 | 01 - Agentic AI and MCP Agent decisions and workflows | Added a transactional balance reservation and a concurrent refund example. | Request 700 twice from 1,000 and retain the first hold on timeout. |
| 110 | 02 - Agentic AI and MCP Tool contracts and execution | A fixed integration can call directly. | Explain when reuse changes the choice. |
| 111 | 03 - Agentic AI and MCP MCP architecture and protocol | An approved intent is claimed once. | Double-click and recover the same status. |
| 112 | 04 - Agentic AI and MCP Permissions and human approval | Timeout preserves uncertainty. | Reconcile using the original intent and parameters. |
| 113 | 05 - Agentic AI and MCP Memory and recovery | Evaluation checks resulting state. | Compare a correct reply with an incorrect side effect. |
| 114 | 06 - Agentic AI and MCP Evaluation and production | Microservice entry preserves index routes. | Open recovery questions. |
| 115 | 00 - Microservices Interview Index | Ownership follows the business capability. | Identify the contract owner. |
| 116 | 01 - Microservices Boundaries and ownership | Stock promises require a reservation. | Trace a slow Inventory response. |
| 117 | 02 - Microservices Contracts and communication | An unresolved payment stays pending. | Match the order and provider evidence. |
| 118 | 03 - Microservices Transactions and recovery | Nested attempts amplify load. | Compute 27 and choose one retry owner. |
| 119 | 04 - Microservices Resilience and capacity | A projection can lag the provider. | Compare the same payment across views. |
| 120 | 05 - Microservices Queries and consistency | Termination can affect request routing. | Check connection reuse and drain timing. |
| 121 | 06 - Microservices Delivery and diagnosis | The index includes a worked revenue extension. | Follow the Streams example. |
| 122 | 00 - Kafka and event-driven architecture Interview Index | Communication follows the decision deadline. | Contrast immediate stock approval with background work. |
| 123 | 01 - Kafka and event-driven architecture Events and architecture | Partition sizing depends on representative load. | Change key distribution. |
| 124 | 02 - Kafka and event-driven architecture Partitions and ordering | Lost acknowledgement leaves append uncertain. | Distinguish producer retry from business replay. |
| 125 | 03 - Kafka and event-driven architecture Producer and replication | The same credit may recur at another offset. | Identify C7 at offset 80. |
| 126 | 04 - Kafka and event-driven architecture Consumer groups and offsets | The delivery guarantee depends on the effect. | Move the crash across the progress write. |
| 127 | 05 - Kafka and event-driven architecture Delivery and recovery | Listener configuration affects recovery. | Identify the offset owner. |
| 129 | 00 - Distributed systems Interview Index | The routing index preserves the distributed bank. | Open the consistency group. |
| 130 | 01 - Distributed systems Failures and consistency | The operation is bounded by invocation and response. | Place an overlapping read. |
| 131 | 02 - Distributed systems Replication and quorums | Replication separates logical data from copies. | Remove one replica. |
| 132 | 03 - Distributed systems Sharding and placement | Shard timeout requires explicit handling. | Identify partial results. |
| 133 | 04 - Distributed systems Consensus and coordination | Consensus has a stated failure model. | Explain the progress assumption. |
| 134 | 05 - Distributed systems Time and ordering | Causality leaves clock drift relevant. | Compare a deadline and a causal edge. |
| 135 | 06 - Distributed systems Transactions and recovery | A durable decision survives coordinator failure. | Recover a prepared participant. |
| 136 | 00 - Networking and HTTP Interview Index | The HTTP index returns to the master. | Follow DNS. |
| 137 | 01 - Networking and HTTP Request path and DNS | A missing alias target can explain the result. | Trace the alias chain. |
| 138 | 02 - Networking and HTTP Transport and TLS | FIN consumes sequence space. | Explain acknowledgement 501. |
| 139 | 03 - Networking and HTTP HTTP semantics | Safety concerns requested effects. | Account for incidental logging. |
| 140 | 04 - Networking and HTTP Connections and proxies | Proxy roles depend on whom they represent. | Follow an outbound request. |
| 141 | 05 - Networking and HTTP Browsers and caching | Reading a response differs from sending. | Explain browser and server observations. |
| 142 | 06 - Networking and HTTP Deadlines and diagnosis | Diagnosis starts with the last completed stage. | Compare refusal with timeout. |
| 143 | 00 - Redis and caching Interview Index | The cache group has a master return. | Open freshness. |
| 144 | 01 - Redis and caching Cache strategies | The application owns cache-aside reads. | Follow a miss. |
| 145 | 02 - Redis and caching Freshness and concurrency | Guarded fills address stale publication. | Race invalidation with an older load. |
| 146 | 03 - Redis and caching Data structures | Retrying a delta can double count. | Apply the same score event twice. |
| 147 | 04 - Redis and caching Capacity and latency | Command time excludes other latency. | Compare client and slow-log timings. |
| 148 | 05 - Redis and caching Atomic operations | Admissions link to the four policies. | Trace the shared burst. |
| 149 | 06 - Redis and caching Replication and recovery | Recovery meets only the loss target. | Compare 09:57 and 10:23 with 10:00. |
| 150 | 07 - Redis and caching Clustering and operations | Capacity and automatic recovery are distinct. | Explain why one primary may still need failover. |
| 151 | 00 - Low-Level Design Machine Coding Variations | Generation identifies the current assignment. | Race two cars for floor five. |
| 152 | 00 - Design Patterns Interview Index | The patterns group has an index route. | Locate object creation. |
| 153 | 01 - Design Patterns Design principles | Separate reasons can drive independent changes. | Change provider without changing eligibility. |
| 154 | 02 - Design Patterns Behavior selection | Duplicate registration has an explicit failure. | Register the same choice twice. |
| 155 | 03 - Design Patterns Object creation | The construction decision has an owner. | Contrast a function with Factory Method. |
| 156 | 04 - Design Patterns Structural patterns | Decorator order changes observations. | Time attempts and end-to-end work separately. |
| 157 | 05 - Design Patterns Events and workflows | Subscriber contracts isolate callback behaviour. | Consider one failing subscriber. |
| 158 | 06 - Design Patterns State and traversal | A buffer permits repeated inspection. | Ask hasNext twice. |
| 159 | 07 - Design Patterns Refactoring decisions | Refactoring preserves processor contracts. | Trace an alternative implementation. |
| 160 | 00 - Low-Level Design Interview Index | The LLD route groups the contracts. | Find reservations. |
| 161 | 01 - Low-Level Design Contracts and modelling | Operations and state precede class selection. | Identify two externally visible transitions. |
| 162 | 02 - Low-Level Design Reservations and parking | Seat state belongs to one show. | Compete for the same seat. |
| 163 | 03 - Low-Level Design Caches and limits | Access updates recency. | Insert A and B, read A, then evict B. |
| 164 | 04 - Low-Level Design Money and inventory | Reservation precedes payment acceptance. | Consider the last item. |
| 165 | 05 - Low-Level Design Notifications and scheduling | Intent is separate from channel configuration. | Change the preference. |
| 166 | 06 - Low-Level Design Editing and history | History rollback must restore visible state. | Fail midway through an edit. |
| 167 | 07 - Low-Level Design Concurrency and testing | A guarded claim precedes payment work. | Race two attempts. |
| 168 | 00 - High-Level Design Interview Index | The HLD index includes a catalog extension. | Follow the search route. |
| 169 | 01 - High-Level Design Requirements and capacity | Success and failure boundaries precede sizing. | Define the user action. |
| 170 | 02 - High-Level Design Commerce and booking | A seat map can lag the authoritative booking. | Race two reservations. |
| 171 | 03 - High-Level Design Storage and distribution | Mapping identity is separate from mutable target. | Change the target version. |
| 172 | 04 - High-Level Design Messaging and collaboration | A gateway routes to a conversation owner. | Trace a reconnect. |
| 173 | 05 - High-Level Design Media and discovery | The byte-hit assumption scales origin demand. | Recover 400 Gb/s total and 20 Gb/s origin. |
| 174 | 06 - High-Level Design Platforms and processing | HLD-043 retains receiver and AI links. | Follow both links after attempting the sender. |
| 175 | 07 - High-Level Design Reliability and evolution | Deadlines pass down the chain. | Reduce the remaining time before retry. |
| 176 | 00 - AWS and Cloud Fundamentals Interview Index | The cloud bank returns to the master. | Open networking. |
| 177 | 01 - AWS and Cloud Fundamentals Networking and delivery | Peak-only failures alter the investigation. | Inspect connection pressure. |
| 178 | 02 - AWS and Cloud Fundamentals Compute and scaling | Each hop adds cost. | Remove an unnecessary hop. |
| 179 | 03 - AWS and Cloud Fundamentals Identity and security | Cached credentials can outlast rotation. | Contrast existing and new connections. |
| 180 | 04 - AWS and Cloud Fundamentals Storage and databases | Storage follows access requirements. | Compare object and block operations. |
| 181 | 05 - AWS and Cloud Fundamentals Messaging and events | Business identity survives redelivery. | Follow a duplicate. |
| 182 | 06 - AWS and Cloud Fundamentals Resilience and recovery | Failover and read scaling differ. | Compare lost host and heavy report. |
| 183 | 07 - AWS and Cloud Fundamentals Operations and cost | Cost checks include service quality. | Hold request mix constant. |
| 184 | 00 - Docker and Kubernetes Interview Index | Container routes preserve the master link. | Follow runtime storage. |
| 185 | 01 - Docker and Kubernetes Images and builds | Image content is shared. | Contrast separate writes. |
| 186 | 02 - Docker and Kubernetes Runtime and storage | Temporary data follows the Pod lifetime. | Compare process restart and Pod replacement. |
| 187 | 03 - Docker and Kubernetes Control plane and workloads | Readiness affects rollout overlap. | Delay new Pods. |
| 188 | 04 - Docker and Kubernetes Traffic and discovery | A 503 can have multiple sources. | Identify the emitting layer. |
| 189 | 05 - Docker and Kubernetes Health and diagnosis | Startup gates later probes. | Trace a slow start. |
| 190 | 06 - Docker and Kubernetes Resources and scaling | Placement affects minimum capacity. | Lose one zone on paper. |
| 191 | 07 - Docker and Kubernetes Configuration and releases | A missed deadline needs intervention. | Identify who initiates rollback. |
| 192 | 00 - DevOps, CI-CD and Engineering Practices Interview Index | Delivery routes retain the master. | Locate recovery. |
| 193 | 01 - DevOps, CI-CD and Engineering Practices Delivery pipelines | Promotion preserves artifact identity. | Track D7 across environments. |
| 194 | 02 - DevOps, CI-CD and Engineering Practices Git and collaboration | Review begins with an invariant. | Reconsider a duplicate payment. |
| 195 | 03 - DevOps, CI-CD and Engineering Practices Builds and dependencies | Toolchain drift can explain different results. | Compare wrapper and JDK versions. |
| 196 | 04 - DevOps, CI-CD and Engineering Practices Testing and quality | The evidence depends on the risk. | Contrast rounding and uniqueness. |
| 197 | 05 - DevOps, CI-CD and Engineering Practices Release strategies | Rolling replacement requires spare capacity. | Model overlapping versions. |
| 198 | 06 - DevOps, CI-CD and Engineering Practices Infrastructure as code | Snapshot changes require interpretation. | Identify the changed resource. |
| 199 | 07 - DevOps, CI-CD and Engineering Practices Verification and recovery | Success responses can hide lost orders. | Check completion counts. |
| 200 | 00 - Production Engineering and Troubleshooting Interview Index | Production topics include an incident route. | Find the simulation index. |
| 201 | 01 - Production Engineering and Troubleshooting Triage and telemetry | Triage begins with customer impact. | Limit exposure. |
| 202 | 02 - Production Engineering and Troubleshooting JVM and Linux | Cleanup includes exceptional paths. | Trace a timed-out lease. |
| 203 | 03 - Production Engineering and Troubleshooting Traffic and releases | Attribution precedes rollout recovery. | Locate the source of failures. |
| 204 | 04 - Production Engineering and Troubleshooting Data and queues | Averages can hide the worst partition. | Compare lag with oldest age. |
| 205 | 05 - Production Engineering and Troubleshooting Reliability and capacity | Recovery includes duplicate checks. | Verify the queue drains on paper. |
| 206 | 06 - Production Engineering and Troubleshooting Recovery and ownership | Restored intake leaves old work outstanding. | Identify unfinished customer outcomes. |
| 207 | 00 - Incident Simulation Index | The simulations return to production topics. | Choose an incident before its evidence. |
| 208 | 01 - Checkout returns 503 | The load balancer record lacks target status. | Locate the 503 source. |
| 209 | 02 - One tenant slows down | The trace distinguishes repeated queries from one slow query. | Compare span counts. |
| 210 | 03 - Upload workers disappear | The container was killed without node pressure. | Compare working set and limit. |
| 211 | 04 - Writes fail after log rotation | A process may retain deleted log space. | Explain why directory size differs. |
| 212 | 05 - More replicas make checkout slower | Pool ceilings exceed budget. | Compare 400 with 240 connections. |
| 213 | 06 - Orders stop reaching fulfillment | Old payloads matter after a change. | Identify a compatibility decision. |
| 214 | 07 - New database sessions fail | Existing and new sessions differ. | Trace credential refresh. |
| 215 | 08 - Payments remain uncertain after recovery | Recovery preserves uncertain effects. | Decide what is safe to replay. |
| 216 | 00 - Project Deep Dive and Resume Defence Interview Index | The project bank returns to the master. | Locate measurement. |
| 217 | 01 - Project Deep Dive and Resume Defence Story and scope | The export story marks fiction. | Separate team and personal scope. |
| 218 | 02 - Project Deep Dive and Resume Defence Measurement and impact | Acknowledgement and completion differ. | State the supported claim. |
| 219 | 03 - Project Deep Dive and Resume Defence Architecture and tradeoffs | The timeout alternative has a consequence. | Explain a disconnected analyst. |
| 220 | 04 - Project Deep Dive and Resume Defence Correctness and recovery | Cleanup considers active references. | Check who owns the orphan. |
| 221 | 05 - Project Deep Dive and Resume Defence Delivery and operations | The commit can survive lost response. | Reconcile the submission. |
| 222 | 06 - Project Deep Dive and Resume Defence Resume evidence | The resume bullet limits ownership. | Ask which retry work was personal. |
| 223 | 00 - Engineering Ownership and Behavioral Interviews Interview Index | Ownership questions retain route links. | Open incident responsibility. |
| 224 | 01 - Engineering Ownership and Behavioral Interviews Initiative and judgment | Missing evidence constrains rollout. | Explain a limited decision. |
| 225 | 02 - Engineering Ownership and Behavioral Interviews Disagreement and influence | A delayed sandbox affects commitments. | Identify the agreed substitute. |
| 226 | 03 - Engineering Ownership and Behavioral Interviews Accountability and incidents | The responder has a defined role. | Separate escalation from execution. |
| 227 | 04 - Engineering Ownership and Behavioral Interviews Delivery and quality | The estimate omits work. | Revisit Friday after Tuesday’s finding. |
| 228 | 05 - Engineering Ownership and Behavioral Interviews Feedback and growth | Feedback is applied in a later review. | Ask what changed. |
| 229 | 06 - Engineering Ownership and Behavioral Interviews Customer trust and ethics | A live dashboard poses disclosure risk. | Choose a shareable example. |
| 230 | 01 - HR and Recruiter | The introduction uses a project outcome. | Replace it with private evidence. |
| 231 | 02 - Hiring Manager | The manager prompt tests prioritisation. | Assess existing orders before expanding. |
| 232 | 00 - Connected Interview Index | Connected rounds return to the hub. | Select a scenario without revealing evidence. |
| 233 | 01 - Payment timeout | Payment identity is preserved. | Match O7 and P7. |
| 234 | 02 - Duplicate charge | Confirmed duplicates require reversal status. | Separate initiated and completed. |
| 235 | 03 - Seat booking | The booking store owns the transition. | Race two stale views. |
| 236 | 04 - Employee search | The response needs runtime validation. | Remove one expected field. |
| 237 | 05 - Event volume | Payload sizing states the source rate. | Derive 1,800 events per second. |
| 238 | 06 - Morning surge | A minute average hides bursts. | Compare 300/s with a synchronised peak. |
| 239 | 07 - Kafka recovery | The recovery links to Kafka. | Open KAFKA-026. |
| 240 | 08 - Cache failure | Fallback exceeds sustainable capacity. | Explain the eightfold overload. |
| 241 | 09 - Memory leak | Container termination differs from an application exception. | Identify the evidence source. |
| 242 | 10 - Kubernetes release | Rollout overlap is expected. | Decide when to pause. |
| 243 | 11 - Database migration | The migration maintains compatibility. | Follow one old writer. |
| 244 | 12 - CSV processing | The aggregate keeps sums and counts. | Compare two account sizes. |
| 245 | 13 - Frontend lag | Responsiveness and freshness both matter. | Resolve stale results last. |
| 246 | 14 - Authentication | Browser and server evidence differ. | Identify whether a request arrived. |
| 247 | 15 - Notifications | Clarified the limits of a provider reference and when to hold an uncertain send. | Remove provider lookup and deduplication guarantees and leave the send pending. |
| 248 | 16 - Hallucination | Prompt contents locate stale evidence. | Compare obsolete and missing rules. |
| 249 | 17 - Retrieval failure | Missing provenance blocks a supported answer. | Remove a citation. |
| 250 | 18 - Agent failure | Uncertain agent effects need reconciliation. | Stop automatic repetition. |
| 251 | 19 - Architecture defence | Longer waits leave disconnects unresolved. | Explain status recovery. |
| 252 | 20 - Resume verification | The answer distinguishes teammate ownership. | Identify personal API work. |
| 253 | 21 - Incident ownership | Impact and timeline support escalation. | State who pauses expansion. |
| 254 | 01 - Project Fact Sheet | The fact sheet separates contributors. | Identify the status owner. |
| 255 | 02 - Engineering Story Bank | The story gives an alternative. | Explain the timeout objection. |
| 256 | 03 - Resume Defence Checklist | The speedup claim compares unlike measures. | Reject the 15-fold claim. |
