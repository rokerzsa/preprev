// Run at the repository root, then repeat with --rendered after the site build.
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const { vaultRoot, isPublicNote } = require('../website/src/remark/public-notes');
const read = file => fs.readFileSync(file, 'utf8').replace(/\r/g, '');
const { createSlugger } = require('../website/node_modules/@docusaurus/utils');
const design = 'Design Pattern and System Design';
const courses = {S: design, I: 'Interview Preparation', C: 'Cloud Infrastructure and Platform Engineering',
  D: 'Distributed Systems', M: 'Microservices Architecture', A: 'AI Engineering'};
const bank = 'SDE II Interview Questions and Answers';
const all = fs.readdirSync(vaultRoot, {recursive: true}).map(f => f.replaceAll('\\', '/')).filter(isPublicNote);
const files = new Set(all);
const source = name => read(path.join(vaultRoot, name));
const courseNotes = new Map();
for (const [key, name] of Object.entries(courses)) {
  for (const file of all.filter(f => f.startsWith(name + '/'))) {
    const match = path.posix.basename(file).match(/^(\d\d\.\d\d) - /);
    if (!match) continue;
    assert(!courseNotes.has(key + match[1]), 'Ambiguous lesson ' + file);
    courseNotes.set(key + match[1], file);
  }
}
const questions = new Map([...source(bank + '/00.01 - Master Question Index.md')
  .matchAll(/^\*\*\d+\.\*\* \[([A-Z0-9]+-\d{3})\]\(<([^>]+\.md#[^>]+)>\)/gm)]
  .map(([, id, href]) => [id, bank + '/' + href]));
const guide = courseNotes.get('S00.07');
const slug = s => s.toLowerCase().replaceAll(' ', '-');
const guideSource = source(guide);
// A stable contract independent of the Markdown rows. A two-digit practice key
// names a section in an applied Design lesson, not a question in the bank.
const contract = `// 01 Foundations
01.01 S04.01 HLD-001 Requirements
01.02 S04.01#classify-the-booking-rules HLD-006 Functional vs Non-Functional
01.03 S04.20 NET-045 Latency
01.04 D06.02#measure-the-flow PROD-041 Throughput
01.05 D01.04#compare-one-tenant-with-the-fleet PROD-002 p95/p99 Percentiles
01.06 D06.02#turn-each-resource-into-a-rate HLD-047 Bottlenecks
01.07 D06.04 K8S-039 Vertical vs Horizontal Scaling
01.08 C03.03#move-a-session-between-replicas K8S-008 Stateless Services
01.09 C03.02 NET-002 DNS
01.10 C03.02#read-a-timing-trace NET-048 TCP/TLS
01.11 S04.02#follow-one-request NET-015 HTTP
01.12 C03.03 AWS-010 Load Balancers
01.13 S04.07#follow-a-read-through-five-locations HLD-034 CDN
01.14 S04.07#cache-a-repeated-read REDIS-002 Caching Basics
01.15 S04.07#choose-a-lifetime REDIS-023 TTL
01.16 S04.07#invalidate-a-seat-map REDIS-009 Cache Invalidation
01.17 S04.04#estimate-to-reveal-pressure HLD-002 Back-of-Envelope Estimation
01.18 S04.04#count-reads-and-writes HLD-002 QPS Estimation
01.19 S04.04#budget-retained-records KAFKA-047 Storage Estimation
01.20 S04.04#size-each-direction HLD-034 Bandwidth Estimation
// 02 Database Design and Internals
02.01 S04.05#start-with-owned-facts-and-queries SQL-035 Data Modeling
02.02 S04.05#constrain-an-order-line SQL-035 Schema Design
02.03 S04.05#rebuild-the-invoice SQL-036 Normalization
02.04 S04.05#choose-the-history-index SQL-018 Access Patterns
02.05 S04.05#from-query-text-to-a-page SQL-026 SQL Internals
02.06 D04.02#why-keep-a-write-ahead-log 05#replay-before-checkpoint WAL
02.07 D04.01#what-does-mvcc-let-a-reader-see SQL-032 MVCC
02.08 S04.05#predict-the-join-cost SQL-024 Query Execution
02.09 S04.05#walk-the-leaf-pages SQL-018 B-Tree Indexes
02.10 I08.03 SQL-020 Composite Indexes
02.11 S04.05#when-a-covering-index-still-reads-the-table SQL-023 Covering Indexes
02.12 S04.06#protect-the-invariant-at-the-write SQL-027 ACID Transactions
02.13 S04.06#write-skew-from-separate-writes SQL-029 Isolation Levels
02.14 S04.06#deadlock-from-opposite-lock-order SQL-030 Deadlocks
02.15 S04.05#sql-vs-nosql-for-one-marketplace AWS-025 SQL vs NoSQL
02.16 S04.08#follow-an-acknowledged-write-through-failover DIST-010 Replication
02.17 S04.05#prune-a-local-month SQL-047 Partitioning
02.18 D05.04#choose-the-key-by-following-a-query DIST-020 Sharding
02.19 D05.04#protect-a-hot-account DIST-022 Hot Partitions
02.20 S04.05#budget-database-checkouts MS-035 Connection Pools
// 03 Distributed Systems
03.01 D01.01#notice-a-partial-failure DIST-008 Partial Failure
03.02 D03.02 DIST-003 Timeouts
03.03 S04.08#pacelc-drill DIST-001 CAP Theorem
03.04 D04.03#what-order-is-visible DIST-002 Consistency Models
03.05 S04.08#read-with-a-session-receipt DIST-012 Read-Your-Writes
03.06 D02.03#paper-drill--intersecting-sets-different-values DIST-011 Quorums
03.07 D02.03#trace-a-small-raft-election DIST-030 Leader Election
03.08 S04.08#recognize-split-brain DIST-031 Split-Brain
03.09 S04.10#give-one-layer-the-retry-budget MS-028 Retries & Backoff
03.10 M06.02#recover-without-a-retry-storm MS-029 Circuit Breakers
03.11 M06.02#reserve-the-critical-path MS-032 Bulkheads
03.12 D04.02#short-extension--two-shards-must-commit-together MS-022 Distributed Transactions
03.13 M04.02 MS-018 Saga Pattern
03.14 S04.14 DIST-032 Distributed Locking
03.15 D01.03#a-time-limit-cannot-stop-a-paused-worker DIST-028 Fencing Tokens
03.16 S04.13 MS-020 Idempotency
03.17 D06.05 HLD-044 Overload Handling
03.18 S04.10#four-policies-for-the-same-burst LLD-019 Rate Limiting
03.19 M06.02#apply-backpressure-before-the-queue-fills HLD-046 Backpressure
03.20 D02.03#agree-on-one-history DIST-029 Consensus Basics
// 04 Messaging and Kafka
04.01 S04.09#choose-a-delivery-model KAFKA-002 Messaging Fundamentals
04.02 KAFKA-001 KAFKA-048 Kafka Architecture
04.03 S04.16#partition-by-the-ordering-you-need KAFKA-011 Partitions
04.04 S04.16#assign-one-group KAFKA-024 Consumer Groups
04.05 S04.16#commit-the-next-durable-restart-position KAFKA-026 Offsets
04.06 S04.09#apply-e1-once-to-the-local-report KAFKA-033 Delivery Guarantees
04.07 KAFKA-033 KAFKA-036 Exactly-Once
04.08 S04.16#partition-by-the-ordering-you-need KAFKA-010 Ordering
04.09 M04.03 KAFKA-034 Outbox Pattern
04.10 S04.09#follow-an-invoice-delivery AWS-033 Queue Processing
04.11 KAFKA-035 KAFKA-041 Dead Letter Queues
04.12 I11.01#4--a-dashboard-disagrees-with-the-ledger HLD-038 Stream Processing
04.13 S04.21 21#kafka-streams Kafka Streams
04.14 S05.14#keep-slow-readers-and-large-authors-bounded HLD-029 Fanout
04.15 S04.09#choose-a-delivery-model KAFKA-001 Pub/Sub
04.16 M05.03 KAFKA-006 Event Sourcing
04.17 KAFKA-038 21#schema-registry Schema Registry
04.18 S04.16#run-kafka-workers-behind-one-poll-owner KAFKA-030 Backpressure
04.19 S04.16#diagnose-a-growing-backlog KAFKA-042 Lag Monitoring
04.20 KAFKA-003 KAFKA-050 Event-Driven Design
// 05 Core Components
05.01 S04.03#api-contract HLD-004 API Design
05.02 S04.17#retry-a-rest-request NET-017 REST
05.03 S04.17#give-inventory-a-deadline MS-016 gRPC
05.04 M03.01 MS-010 API Gateway
05.05 S04.07#manage-misses-and-protect-the-origin HLD-017 Caching Systems
05.06 S04.15#admit-one-request-in-a-rolling-minute REDIS-034 Redis
05.07 C08.02#recover-a-multipart-upload AWS-026 Object Storage
05.08 CSV PY-050 File Processing
05.09 S05.12#cut-over-at-a-common-barrier HLD-032 Search Systems
05.10 S04.22 22#elasticsearch Elasticsearch
05.11 S05.07#assumptions-and-promise HLD-024 Notification Systems
05.12 S05.18#agree-on-the-contract HLD-027 WebSockets
05.13 S04.18#trace-the-browser-and-its-backend NET-036 Authentication
05.14 S04.18#separate-the-decisions SPRING-033 OAuth & JWT
05.15 C12.01#measure-one-promise MS-049 Observability
05.16 C12.01#read-a-shrinking-queue PROD-009 Metrics
05.17 HLD-036 PROD-010 Logging
05.18 C12.01#read-the-gaps-between-spans MS-044 Distributed Tracing
05.19 M09.03 HLD-016 Rate Limiter
05.20 S05.06#assumptions-and-workload HLD-015 URL Shortener
// 06 Scalable Patterns
06.01 M01.01 MS-002 Service Decomposition
06.02 M01.02#keep-workflow-states-in-the-right-context MS-008 Domain-Driven Design
06.03 M01.03#recognize-a-distributed-monolith MS-050 Microservices Patterns
06.04 M03.01#keep-the-edges-responsibility-narrow 17#mobile-deadline Backend for Frontend
06.05 M03.01#budget-fan-out-against-the-caller-deadline MS-015 Fanout & Aggregation
06.06 M06.03#a-hot-tenant-can-obey-its-rate-limit-and-still-starve-others MS-036 Workload Shaping
06.07 M09.02 HLD-037 Scheduling
06.08 M04.02#treat-compensation-as-a-new-business-action MS-026 Workflow Orchestration
06.09 M05.02#reconcile-a-stream-with-a-batch KAFKA-050 Data Pipelines
06.10 M05.01#give-fields-their-own-freshness-meaning SQL-046 Materialized Views
06.11 M05.01#when-is-this-cqrs MS-040 CQRS
06.12 C14.05#separate-tenants-before-moving-traffic MS-036 Multi-Tenant Architecture
06.13 M07.01 MS-004 Strangler Pattern
06.14 M01.02#translate-at-the-context-boundary MS-008 Anti-Corruption Layer
06.15 C05.01#should-the-proxy-move-with-the-reader K8S-018 Sidecar Pattern
06.16 C06.02#trace-an-internal-service-call 02#one-retry-owner Service Mesh
06.17 M04.02#choose-coordination-that-stays-understandable MS-021 Choreography vs Orchestration
06.18 M05.01#compare-the-read-paths MS-038 API Composition
06.19 M01.03#logical-ownership-comes-before-physical-databases MS-003 Database per Service
06.20 M04.03#preserve-order-where-the-business-needs-it MS-041 Event-Driven Patterns
// 07 Reliability and Availability
07.01 M08.02#define-the-user-facing-measure-first MS-049 Reliability Engineering
07.02 D01.04 HLD-006 SLO & SLI
07.03 C12.03#compare-windows PROD-040 Error Budgets
07.04 C11.01 HLD-049 High Availability
07.05 S04.04#choose-spare-capacity AWS-041 Redundancy
07.06 C15.05 PROD-046 Failover
07.07 S04.11#run-a-recovery-drill HLD-048 Disaster Recovery
07.08 S04.11#run-a-recovery-drill PROD-047 RPO & RTO
07.09 D04.02#restore-to-a-known-point PROD-048 Backups
07.10 S04.04#zone-loss-drill KAFKA-022 Multi-AZ Design
07.11 C12.03#a-controlled-delay--google-sre-and-netflix-chap DEVOPS-030 Chaos Testing
07.12 M06.01#follow-each-cache-miss PROD-041 Capacity Planning
07.13 M10.03#predict-what-the-caller-can-prove DEVOPS-030 Resilience Testing
07.14 D06.05 MS-032 Graceful Degradation
07.15 C05.02#three-questions-for-one-jvm MS-048 Health Checks
07.16 C14.02 K8S-038 Auto-Scaling
07.17 M08.03 PROD-001 Incident Response
07.18 C15.01 PROD-049 Postmortems
07.19 PROD-039 PROD-044 Load Testing
07.20 M06.03 NET-047 Throttling
// 08 Security and Privacy
08.01 I11.02#secure-design-discussion MS-014 Security Fundamentals
08.02 S04.18#put-a-clock-on-revocation SPRING-030 Authentication
08.03 M03.03#authorize-at-the-data-owner SPRING-032 Authorization
08.04 S04.18#trace-the-browser-and-its-backend 18#oauth-handoff OAuth 2.0
08.05 S04.18#validate-the-access-token SPRING-033 JWT
08.06 S04.03#authentication-versus-authorization 03#practice-scenario API Security
08.07 NET-008 AWS-001 Encryption in Transit
08.08 S04.23#encryption-at-rest AWS-021 Encryption at Rest
08.09 S04.23#from-release-to-first-connection PROD-027 Secrets Management
08.10 S04.23#choose-what-to-retain HLD-028 Data Privacy
08.11 HLD-028 23#gdpr GDPR
08.12 A01.02#follow-the-fictional-customers-details PROD-010 PII Handling
08.13 M03.03#keep-tenant-boundaries-in-identifiers-and-queries SQL-049 Tenant Isolation
08.14 C10.02#admit-a-second-tenant-without-giving-away-the-cluster K8S-048 RBAC
08.15 S04.23#read-an-audit-event AWS-046 Audit Logs
08.16 S04.24#owasp-top-10 24#test-the-release OWASP Top 10
08.17 S05.06#concurrent-alias-and-revocation-walkthrough 24#abuse-prevention Abuse Prevention
08.18 S04.24#ddos-protection 24#compare-the-two-incidents DDoS Protection
08.19 S05.06#api-and-data-model SPRING-024 Input Validation
08.20 S04.23#compliance 23#retest-the-grant Compliance
// 09 Infrastructure and Production
09.01 C01.02 K8S-036 Compute & Infrastructure
09.02 C02.02 K8S-009 Containers
09.03 C04.02 K8S-016 Kubernetes
09.04 C10.03 DEVOPS-031 Deployment Strategies
09.05 C10.03#what-remains-after-reversal DEVOPS-045 Blue-Green Deployment
09.06 C10.03#decide-with-a-denominator DEVOPS-034 Canary Releases
09.07 C10.02#promote-the-same-bytes DEVOPS-002 CI/CD
09.08 DEVOPS-003 DEVOPS-037 Release Engineering
09.09 C12.01#trace-one-logical-read PROD-005 Observability
09.10 M08.03#incident-handover PROD-008 Incident Management
09.11 C12.02#a-low-cpu-timeout PROD-034 Performance Engineering
09.12 JAVA-043 PROD-011 Profiling
09.13 C08.01 AWS-001 Cloud Architecture
09.14 C14.06#second-pass--same-service-on-three-bills PROD-042 Cost Optimization
09.15 PROD-050 PROD-045 Production Operations
09.16 M08.03#escalate-a-missed-page PROD-004 On-Call
09.17 M08.03#prove-a-job-needs-replay PROJECT-039 Runbooks
09.18 C10.01 DEVOPS-040 Infrastructure as Code
09.19 M03.02 K8S-023 Service Discovery
09.20 M09.04 DEVOPS-046 Config Management
// 10 Advanced Distributed
10.01 D02.04 25#preserving-a-decision Raft & Paxos
10.02 M10.04#draw-the-failure-boundary DIST-035 Distributed Coordination
10.03 S05.16#match-the-write-path-to-the-promise HLD-045 Multi-Region Systems
10.04 I11.01#2--two-replicas-edit-offline DIST-040 Conflict Resolution
10.05 I11.01#reserve-stock-rights DIST-048 CRDTs
10.06 D04.03#what-order-is-visible DIST-004 Specialized Consistency
10.07 D05.04#move-a-range-while-clients-are-live DIST-024 Advanced Partitioning
10.08 DIST-049 DIST-016 Distributed Snapshots and Replica Repair
10.09 C11.02 DIST-013 Geo-Replication
10.10 D01.02#three-ways-to-talk-about-time DIST-037 Clock Synchronization
10.11 D01.02#number-the-events-by-hand DIST-039 Vector Clocks
10.12 D01.03#interview-follow-up--two-valid-writes-carry-the-same-fence DIST-032 Advanced Distributed Locks
10.13 DIST-034 25#leader-leases Leader Leases
10.14 S04.25#gossip-protocols 25#gossip-rounds Gossip Protocols
10.15 S04.08#pick-shard-placement DIST-021 Consistent Hashing
10.16 S04.26#bloom-filters 26#filter-budget Bloom Filters
10.17 DIST-041 HLD-020 Distributed ID Generation
10.18 HLD-033 27#specialized-architectures Specialized Architectures
10.19 S05.20 27#edge-computing Edge Computing
10.20 A03.03 27#emerging-topics Emerging Topics`.split('\n');
const phases = contract.filter(s => s.startsWith('// ')).map(s => s.slice(3));
const expected = contract.filter(s => !s.startsWith('// ')).map(line => {
  const [id, reading, exercise, ...words] = line.split(' ');
  return {id, reading, exercise, title: id + ' ' + words.join(' ')};
});
function target(key) {
  if (/^[A-Z]\d\d\.\d\d#/.test(key)) {
    const [lesson, heading] = key.split('#');
    return target(lesson) + '#' + heading;
  }
  if (key === 'CSV') return bank + '/09 Cross-Domain Grilling/12 - CSV processing.md';
  if (key.includes('#')) return courseNotes.get('S04.' + key.slice(0, 2)) + key.slice(2);
  const dest = courseNotes.get(key) || questions.get(key);
  assert(dest, 'Unknown target ' + key);
  return dest;
}
const relative = (from, url) => path.posix.normalize(path.posix.join(path.posix.dirname(from), url));
function checkSection(body, hash, key) {
  const sections = body.split(/^## /m).slice(1).filter(s => slug(s.split('\n')[0]) === hash);
  assert.equal(sections.length, 1, 'Missing or ambiguous section ' + key);
  const answer = sections[0].match(/^> \[!success\]- ([^\n]+)\n((?:>[^\n]*\n?)+)/m);
  assert(answer && answer[2].replace(/[>\s]/g, '').length > 45, 'Missing closed answer ' + key);
  if (questions.has(key)) assert(answer[1].startsWith('Interview answer'), key);
}
function checkTarget(url, key, available = files) {
  const [file, hash] = url.split('#');
  assert(available.has(file), 'Unavailable or private destination ' + file);
  assert.equal(url, target(key), 'Misdirected ' + key);
  const body = source(file);
  if (hash && courseNotes.has(key.split('#')[0])) {
    const headings = [...body.matchAll(/^## (.+)$/gm)].map(m => createSlugger().slug(m[1]));
    assert.equal(headings.filter(h => h === hash).length,1,'Missing reading section ' + key);
  } else if (hash) checkSection(body, hash, key);
  else assert(body.length > 500, 'Empty reading ' + file);
}
const captions = {
  '02.06':'Local recovery', '04.13':'Refund replay', '04.17':'Schema change',
  '05.10':'Search cutover', '06.04':'Mobile deadline', '06.16':'Proxy retries',
  '08.04':'Trace the grant', '08.06':'Permissions change',
  '08.11':'Erasure replay', '08.16':'Web risk checks', '08.17':'Appeal a hold',
  '08.18':'Incident cards', '08.20':'Grant expiry', '10.01':'Successor rules',
  '10.13':'Lease timeline', '10.14':'Gossip rounds', '10.16':'Filter budget',
  '10.18':'Classroom failover', '10.19':'Edge expiry', '10.20':'Stream recovery'
};
function parse(text) {
  const selector = text.split(/^## /m)[1];
  const links = [...selector.matchAll(/\[([^\]]+)\]\(#([^)]+)\)/g)].map(m => m.slice(1));
  assert.deepEqual(links, phases.map(p => [p, slug(p)]), 'Phase selector');
  const groups = text.split(/^## /m).slice(2);
  assert.deepEqual(groups.map(g => g.split('\n')[0]), phases, 'Phase order');
  return groups.flatMap((block, i) => {
    assert(block.includes('> [!success]- Compare your decision'), phases[i]);
    assert(block.includes('[Choose another phase](#choose-a-phase)'), 'Missing return ' + phases[i]);
    const rows = block.split('\n').filter(l => /^\| \d/.test(l));
    assert.equal(rows.length, 20, 'Topic count in ' + phases[i]);
    return rows.map(row => {
      const cells = row.split('|').slice(1,-1).map(s => s.trim());
      assert.equal(cells.length, 4, row);
      const caption = cells[3].slice(1, cells[3].indexOf(']'));
      return {title: cells[0], prompt: cells[1], caption, urls: cells.slice(2).map(cell => {
        const link = cell.match(/^\[([^\]]+)\]\(<([^>]+)>\)$/);
        assert(link, 'Missing link in ' + row);
        return relative(guide, link[2]);
      })};
    });
  });
}
function checkRow(row, i) {
  const e = expected[i];
  assert.equal(row.title, e.title, 'Topic mismatch at ' + e.id);
  assert(row.prompt.length > 20 && row.prompt.endsWith('?'), 'Missing prompt ' + e.id);
  assert.equal(row.caption, captions[e.id] || e.exercise, 'Practice label ' + e.id);
  if (e.id === '02.06') {
    assert(/commit/i.test(row.prompt) && /checkpoint/i.test(row.prompt) && /replay|recover/i.test(row.prompt),
      'WAL prompt must cover commit, checkpoint and recovery');
  }
  checkTarget(row.urls[0], e.reading);
  checkTarget(row.urls[1], e.exercise);
}
const rows = parse(guideSource);
assert.equal(expected.filter(e => /^[A-Z]\d\d\.\d\d#/.test(e.reading)).length, 143);
assert.equal(new Set(rows.map(row => row.urls[1])).size, 184, 'Distinct exercise destinations');
assert.equal(rows.length, 200);
assert.equal(new Set(expected.map(e => e.id)).size, 200);
rows.forEach(checkRow);
// The second appearance of each concept must ask a different decision.
const prompts = new Map(rows.map(r => [r.title.slice(0,5),r.prompt]));
for (const [a,b] of [['05.13','08.02'],['05.15','09.09'],['03.19','04.18']])
  assert.notEqual(prompts.get(a),prompts.get(b));
const localLinks = (from, text) => [...text.matchAll(/\]\(<([^>]+\.md(?:#[^>]+)?)>\)/g)]
  .map(m => relative(from, m[1]));
const inbound = [];
function requireLink(from, to) {
  assert(localLinks(from, source(from)).includes(to), from + ' missing ' + to);
  inbound.push([from,to]);
}
for (const code of ['S00.00','S00.01','S00.03','S00.04','S00.06','S04.00','I00.00'])
  requireLink(target(code),guide);
requireLink(target('S04.05'),guide + '#02-database-design-and-internals');
const parents = [['S04.16','I11.01','S05.14'],['S05.11','S05.12'],['S04.11','S04.18','I11.02','S05.05'],
  ['S04.11','S05.06'],['S05.16'],['S05.12','I08.04'],['S05.20']];
for (const [i, keys] of parents.entries()) {
  const lesson = target('S04.' + (21+i));
  for (const k of ['S04.00', ...keys]) requireLink(target(k),lesson);
  const phase = [4,5,8,8,10,10,10][i];
  requireLink(lesson, guide + '#' + slug(phases[phase-1]));
  if (i<2) {
    const folder = path.posix.dirname(target(i===0 ? 'KAFKA-001' : 'HLD-032'));
    requireLink(all.find(f => f.startsWith(folder+'/00 - ')),lesson);
  }
  const lessonText = source(lesson);
  assert(lessonText.includes('26 December 2026') && lessonText.includes('https://'), lesson);
  for (const url of localLinks(lesson,lessonText)) assert(files.has(url.split('#')[0]),url);
}
// Retain the original bank question inside each new variation.
for (const [id,bankKey] of [['02.06','DIST-010'],['06.04','MS-038'],['06.16','MS-028'],['10.01','DIST-030']]) {
  const [file,hash] = target(expected.find(e => e.id === id).exercise).split('#');
  const section = source(file).split(/^## /m).find(part => slug(part.split('\n')[0]) === hash);
  assert(localLinks(file,section).includes(target(bankKey)), 'Missing follow-up ' + id);
  assert(section.includes('**Common mistake.**'), 'Missing mistake ' + id);
  requireLink(file, target(bankKey));
}
// Mutate copies. A valid destination alone does not establish topic relevance.
assert.throws(() => parse(guideSource.replace('](#01-foundations)', '](#03-distributed-systems)')), /Phase selector/);
assert.throws(() => parse(guideSource.replace('[Choose another phase](#choose-a-phase)', '')), /Missing return/);
assert.throws(() => checkRow({...rows[25],prompt:'How many cache nodes should serve next month?'},25), /WAL prompt/);
assert.throws(() => checkRow({...rows[195],caption:'Case 99'},195), /Practice label/);
assert.throws(() => parse(guideSource.replace(/^\| 01\.05 .+$/m,'')), /Topic count/);
assert.throws(() => checkRow(rows[0],1), /Topic mismatch/);
assert.throws(() => checkTarget(target('HLD-002'),'HLD-001'), /Misdirected/);
assert.throws(() => checkTarget('SQL and PostgreSQL Engineering/private.md','SQL-023'), /private/);
assert.throws(() => checkSection(source(target('S04.21')),'wrong-anchor','pilot'), /Missing or ambiguous/);
assert.throws(() => checkSection(source(target('S04.21')).replace('> [!success]-','> [!note]-'),
  'kafka-streams','pilot'), /Missing closed answer/);
for (const k of ['A01.02','21#kafka-streams']) {
  const pilot = new Set(files);
  pilot.delete(target(k).split('#')[0]);
  assert.throws(() => checkTarget(target(k),k,pilot), /Unavailable/);
}
console.log('200 topics in 10 phases, 400 reading and practice links, ' + inbound.length +
  ' navigation links and 12 negative controls passed.');


// Replay the lesson's actual ledger fixture, including an aborted transaction.
// State at restart is the committed prefix. The aborted record is replayed.
function checkRevenue(text) {
  const events = [...text.matchAll(/^\| (4\d) \| (\w) \| 10:(\d\d) \| ([+−]\d+) \|/gm)]
    .map(([, offset,id,minute,amount]) => ({offset:+offset,id,minute:+minute,amount:+amount.replace('−','-')}));
  assert.deepEqual(events.map(e => e.offset),[41,42,43,44,45,46]);
  assert.deepEqual([...text.matchAll(/^\| (\d+) \| .*?Commit through offset (\d+)\./gm)]
    .map(([,row,offset]) => [+row,+offset]),[[42,42],[43,43]],'Kafka checkpoints');
  for (const abortAt of [43,44]) {
    let state = {next:41, seen:[], sums:[0,0,0], time:0, late:[], duplicates:[]};
    function apply(s,e) {
      assert.equal(e.offset,s.next,'Kafka input order');
      s.next = e.offset + 1;
      s.time = Math.max(e.minute,s.time);
      const bucket = Math.floor(e.minute/5);
      if (s.time >= bucket*5+10) s.late.push(e.id);
      else if (s.seen.includes(e.id)) s.duplicates.push(e.id);
      else {
        s.seen.push(e.id);
        s.sums[bucket] += e.amount;
      }
    }
    // Model a commit through 42, with the next two attempts in separate transactions.
    for (const event of events.filter(e => e.offset < abortAt)) apply(state,event);
    const checkpoint = structuredClone(state);
    apply(state,events.find(e => e.offset === abortAt));
    assert.equal(state.next,abortAt+1);
    state = structuredClone(checkpoint);
    const resume = Number(abortAt === 44 ? text.match(/committed next position is (\d+)/i)?.[1]
      : text.match(/commit through 42, resume at (\d+)/i)?.[1]);
    assert.equal(state.next,resume,'Kafka committed restart position');
    assert.deepEqual(state.seen,abortAt === 43 ? ['P','Q'] : ['P','Q','R'],'Kafka restored IDs');
    assert.deepEqual(state.sums,[abortAt === 43 ? 100 : 80,7,0],'Kafka restored totals');
    assert.deepEqual([state.time,state.late,state.duplicates],[7,[],[]],'Kafka restored transaction');
    const remaining = events.filter(e => e.offset >= state.next);
    assert.equal(remaining[0]?.offset,abortAt,'Kafka first resumed record');
    for (const event of remaining) apply(state,event);
    assert.equal(state.next,47);
    assert.deepEqual(state.sums,[80,7,3]);
    assert.deepEqual(state.late,['T']);
    assert.deepEqual(state.duplicates,['R']);
    assert(text.includes(state.sums.join(', ').replace(', 3',' and 3')));
  }
}
function checkCatalog(text) {
  const [mapping,exact,words,alias] = [...text.matchAll(/~~~json\n([\s\S]+?)\n~~~/g)].map(m => JSON.parse(m[1]));
  assert.equal(mapping.mappings.properties.sku.type,'keyword');
  assert.equal(mapping.mappings.properties.name.analyzer,'standard');
  const targets = new Set(['catalog-v1']);
  assert.deepEqual(alias.actions.map(a => Object.keys(a)[0]),['remove','add']);
  const [{remove},{add}] = alias.actions;
  assert.deepEqual(remove,{index:'catalog-v1',alias:'catalog-read',must_exist:true},'Required alias removal');
  assert(targets.delete(remove.index));
  assert.equal(add.alias,remove.alias,'Read alias identity');
  targets.add(add.index);
  assert.deepEqual([...targets],['catalog-v2'],'Catalog alias cutover target');
  const items = [...text.matchAll(/^\| ([AB]:\w) \| (\w) \| ([\w-]+) \| ([\w ]+) \| (\d+) \|/gm)]
    .map(([,id,tenant,sku,name,rev]) => ({id,tenant,sku,name,revision:+rev,visible:true}));
  assert.equal(items.length,4);
  // Deliberately model only the two illustrated queries on the ASCII fixture.
  function matches({query:{bool}}) {
    return items.filter(x => bool.filter.every(({term}) =>
      Object.entries(term).every(([k,v]) => x[k] === v))).filter(x => (bool.must || []).every(({match}) => {
        assert.equal(match.name.operator,'and');
        return match.name.query.toLowerCase().split(' ').every(w => x.name.toLowerCase().split(' ').includes(w));
      })).map(x => x.id);
  }
  function atCut(visible) {
    assert.deepEqual(matches(exact),['A:P']);
    assert.deepEqual(matches(words),visible);
  }
  atCut(['A:P','A:Q']);
  const update = (id,rev,change) => {
    const item = items.find(x => x.id === id);
    if (item.revision < rev) Object.assign(item, change, {revision:rev});
  };
  update('A:Q',10,{visible:false});
  update('A:Q',9,{visible:true});
  update('A:P',5,{name:'Green Mug'});
  atCut([]);
  update('A:R',3,{name:'Blue Mug'});
  atCut(['A:R']);
}
function checkRisks(text) {
  const risks = [...text.matchAll(/^\| (A\d\d) · .+$/gm)];
  assert.deepEqual(risks.map(m => m[1]),Array.from({length:10},(_,i) => 'A'+String(i+1).padStart(2,'0')));
  for (const [line] of risks) assert.equal(line.split('|').filter(x => x.trim()).length,4);
  const evidence = risks[0][0].split('|')[4];
  assert.match(evidence,/\bnon-owner\b[^.]*\bchanges (?:zero|0) rows\b/i,'A01 denied non-owner');
  assert.match(evidence,/\bthe owner can revoke exactly once\b/i,'A01 successful owner');
}

function checkIntake(text) {
  const phase = text.split('## 01 Foundations')[1].split('## 02 Database')[0];
  const assumptions = phase.match(/([\d,]+) reads\/s, a (\d+)% cache hit rate and three zones with (\d+) reads\/s each/);
  assert(assumptions,'Missing initial intake assumptions');
  const [,requests,hitRate,capacity] = assumptions;
  assert.match(phase,/double demand and lose one zone/);
  const origin = Number(requests.replaceAll(',','')) * 2 * (100-Number(hitRate)) / 100;
  const answer = phase.match(/^> .*origin receives ([\d,]+)\/s\..*?leave ([\d,]+)\/s to shed/m);
  assert(answer,'Missing intake answer');
  assert.equal(Number(answer[1].replaceAll(',','')),origin,'Peak origin demand');
  assert.equal(Number(answer[2].replaceAll(',','')),Math.max(0,origin - 2*capacity),'Origin shortfall');
}

function checkLease(text) {
  const lease = text.split('## Leader Leases\n')[1].split('\n## ')[0];
  const [prompt,answer] = lease.split('> [!success]-');
  const uncertainty = Number(prompt.match(/at most (\d+) ms/)?.[1]);
  const expiry = Number(prompt.match(/renewal to E = (\d+)/)?.[1]);
  assert(uncertainty > 0 && expiry > uncertainty,'Lease timing assumptions');
  const stop = expiry - uncertainty;
  const release = expiry + uncertainty;
  const times = [...answer.matchAll(/^>\s*(\d+)\s+(?:Last integer|A must stop|B can release)/gm)];
  assert.deepEqual(times.map(m => Number(m[1])),[stop-1,stop,release],'Lease answer boundaries');
  assert.doesNotMatch(prompt,new RegExp('\\b(' + [stop-1,stop,release].join('|') + ')\\b'),'Visible lease answer');
  for (const m of answer.matchAll(/At (\d+) equality closes/g))
    assert.equal(Number(m[1]),stop,'Lease stop time');
}

// Mutate only the given decision in memory. The unaltered lesson must pass first.
function checkProbe(check, text, before, after, reason) {
  check(text);
  const changed = text.replace(before,after);
  assert.notEqual(changed,text,'Missing fixture for ' + reason);
  assert.throws(() => check(changed),reason);
}
checkProbe(checkIntake,guideSource,'200/s to shed','900/s to shed',/Origin shortfall/);
checkProbe(checkRevenue,source(target('S04.21')),'next position is 44','next position is 45',/Kafka committed restart position/);
checkProbe(checkCatalog,source(target('S04.22')),/("add"\s*:\s*\{\s*"index"\s*:\s*")catalog-v2/,'$1catalog-v1',/Catalog alias cutover target/);
checkProbe(checkRisks,source(target('S04.24')),'changes zero rows','changes all rows',/A01 denied non-owner/);
checkProbe(checkLease,source(target('S04.25')),/155(?=\s+A must stop)/,'159',/Lease answer boundaries/);
console.log('Intake, Kafka replay, Elasticsearch cutover, ten web risk cases and lease boundaries passed with five negative controls.');

if (process.argv.includes('--rendered')) {
  const {load} = require('../website/node_modules/cheerio');
  const build = path.resolve(__dirname, '../website/build/docs');
  const route = file => file.replace(/\.md$/, '').replace(/\/\d+ - ([^/]+)$/, '/$1');
  const href = dest => {
    const [name,hash] = dest.split('#');
    return '/preprev/docs/' + route(name) + (hash ? '#' + hash : '');
  };
  const articles = new Map();
  function article(file) {
    if (!articles.has(file)) {
      const html = read(path.join(build,route(file)+'.html'));
      const body = load(html)('article');
      assert.equal(body.length,1,file);
      articles.set(file,body);
    }
    return articles.get(file);
  }
  function requirePanel(section, id) {
    const answers = section.nextUntil('h2').filter('details');
    const first = answers.first();
    assert(first.length && !first.is('[open]') && first.children('summary').text().trim(),id);
    const copy = first.clone();
    copy.children('summary').remove();
    assert(copy.text().trim().length > 40,'Empty rendered answer ' + id);
    return first;
  }
  const page = article(guide);
  const site = path.dirname(build);
  const searchFiles = fs.readdirSync(site).filter(name => /^search-index-.*\.json$/.test(name));
  assert.equal(searchFiles.length,1,'Expected a clean local search index');
  const [{documents,index}] = JSON.parse(read(path.join(site,searchFiles[0])));
  const search = require('../website/node_modules/lunr').Index.load(index);
  for (const [key,query] of [['S00.07','+sde +design +revision'], ['S04.21','+kafka +streams'],
    ['S04.22','+elasticsearch'], ['S04.23','+booking +recovery'], ['S04.24','+shortener'],
    ['S04.25','+leader +membership'], ['S04.26','+bloom'], ['S04.27','+edge +regional']]) {
    const hits = new Set(search.search(query).map(result => result.ref));
    assert(documents.some(d => hits.has(String(d.i)) && decodeURIComponent(d.u) === href(target(key))),
      'Missing search hit ' + key);
  }
  const links = body => body.find('a[href]').toArray().map(a => decodeURI(a.attribs.href));
  const actual = page.find('tbody tr');
  const chooser = page.find('h2#choose-a-phase');
  assert.equal(chooser.length, 1);
  assert.deepEqual(links(chooser.nextUntil('h2')).filter(h => h.startsWith('#')),
    phases.map(p => '#' + slug(p)), 'Rendered phase selector');
  assert.equal(actual.length,200);
  for (const phase of phases) {
    const section = page.find('h2#'+slug(phase));
    assert.equal(section.length,1,phase);
    assert.equal(section.nextUntil('h2').find('tbody tr').length,20,phase);
    assert(links(section.nextUntil('h2')).includes('#choose-a-phase'), 'Missing rendered return ' + phase);
    requirePanel(section,phase);
  }
  rows.forEach(({title,prompt,urls}, i) => {
    const r = actual.eq(i);
    const cells = r.children('td');
    assert.equal(cells.eq(0).text(),title);
    assert.equal(cells.eq(1).text(),prompt);
    assert.equal(cells.eq(3).text(),rows[i].caption);
    assert.deepEqual(links(r),urls.map(href),title);
    for (const url of urls) {
      const [file,hash] = url.split('#');
      const body = article(file);
      if (!hash) continue;
      const heading = body.find('h2#'+hash);
      assert.equal(heading.length,1,url);
      if (url === urls[0] && !file.startsWith(bank+'/')) continue;
      const panel = requirePanel(heading,title);
      if (file.startsWith(bank+'/')) assert(panel.children('summary').text().startsWith('Interview answer'),url);
    }
  });
  for (const [from,to] of inbound) assert(links(article(from)).includes(href(to)),from+' → '+to);
  const copy = article(target('S04.21')).clone();
  const section = copy.find('h2#kafka-streams');
  requirePanel(section,'replay').remove();
  assert.throws(() => requirePanel(section,'removed panel'),/removed panel/);
  console.log('Rendered 200 rows and 10 phase answers. Verified ' + articles.size +
    ' articles, ' + inbound.length + ' return and entry links, 8 search results and deletion of a rendered solution.');
}
