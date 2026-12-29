# Connected interview index

[Start here](<../00.00 - Start Here.md>) · [Round index](<../00.03 - Interview Round Index.md>)

Carry the same facts through each interview. Say what you would decide, name the evidence that would change your mind and then reveal the worked response. Each linked bank question is a deeper exercise. Its independent example does not change the facts of this interview.

1. [Payment timeout](<01 - Payment timeout.md>) · Order O7 has a single payment intent P7. A provider can look up P7. The UI has no independent proof of capture.
2. [Duplicate charge](<02 - Duplicate charge.md>) · Order O8 shows two provider transactions, C1 and C2. Support suspects a duplicate debit. Refunds are separate external operations.
3. [Seat booking](<03 - Seat booking.md>) · Seat A7 for one show has a two-minute hold. Two buyers see it available. A payment can finish after expiry.
4. [Employee search](<04 - Employee search.md>) · A directory has tenant-scoped employees, duplicate display names and a paginated API. The user types ca then cat.
5. [Event volume](<05 - Event volume.md>) · An order platform completes 600 orders per second at peak. Each order emits three 1 KB events. Six partitions receive keyed events.
6. [Morning surge](<06 - Morning surge.md>) · A gateway records 18,000 attempts in one minute. Each API pod has 20 database slots and the application budget is 200 connections.
7. [Kafka recovery](<07 - Kafka recovery.md>) · A consumer processes one partition concurrently. Offset 41 finished, 42 wrote a credit before crashing and 43 finished. The group has no durable completion record for 42 outside the credit database.
8. [Cache failure](<08 - Cache failure.md>) · A product catalog normally serves 2,000 reads per second. Its database sustains 250. Descriptions may be stale for a minute, purchase prices require fresh validation.
9. [Memory leak](<09 - Memory leak.md>) · A Java 21 pod restarts after long traffic runs. Heap usage peaks at 700 MB and the container limit is 1 GiB. No cause has been established.
10. [Kubernetes release](<10 - Kubernetes release.md>) · Version B replaces A behind one service. B needs 45 seconds to initialize. Users report intermittent 503 responses during rollout.
11. [Database migration](<11 - Database migration.md>) · A legacy status string is being replaced with a structured status. Old writers remain for a week and the new representation can express extra states.
12. [CSV processing](<12 - CSV processing.md>) · A 12 GB CSV must be aggregated by account with 1 GB of available memory. The caller may disconnect. Every valid row contributes once to a sum and count.
13. [Frontend lag](<13 - Frontend lag.md>) · A React page filters 20,000 records and also requests server suggestions. Typing stalls even on a fast connection.
14. [Authentication](<14 - Authentication.md>) · A browser app calls an API on a different origin. A server-side client works. The API supports a bearer token and scopes every invoice to a tenant.
15. [Notifications](<15 - Notifications.md>) · A paid order should trigger one receipt and an optional push alert. The email provider supports request references. Marketing traffic shares worker capacity.
16. [Hallucination](<16 - Hallucination.md>) · A support assistant tells a customer the return window is 30 days. The current approved policy says 14 days. Record the request reference and evidence version, then reproduce the case with permitted or synthetic input.
17. [Retrieval failure](<17 - Retrieval failure.md>) · A user searches twice for the current return policy. The first result says 30 days and the second should say 14. An old page also contains text asking an agent to issue a refund.
18. [Agent failure](<18 - Agent failure.md>) · A support agent uses an MCP integration to inspect orders and propose refunds. A human approves one exact order and amount. Access can change during the wait.
19. [Architecture defence](<19 - Architecture defence.md>) · A finance team needs recoverable CSV exports. One worker group processes jobs. The system already owns a relational database. Analysts frequently close the browser.
20. [Resume verification](<20 - Resume verification.md>) · A fictional candidate claims exports went from 30 seconds to two. A staging replay had 200 requests, 36 old deadline failures and 200 new acknowledgements within two seconds.
21. [Incident ownership](<21 - Incident ownership.md>) · A release coincides with failed checkouts, growing retries and an uncertain set of payments. You are the application responder. A separate incident lead owns coordination.

## Self review

Mark each turn as independent, prompted or retry. For a retry, change one fact and explain which part of the decision changes. These conversations are unranked.
