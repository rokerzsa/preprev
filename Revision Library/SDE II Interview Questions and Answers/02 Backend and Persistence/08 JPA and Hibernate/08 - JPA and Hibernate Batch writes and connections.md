# JPA and Hibernate · Batch writes and connections

[JPA and Hibernate interview index](<00 - JPA and Hibernate Interview Index.md>)

[Rank 21 · JPA-047](#jpa-047) · [Rank 31 · JPA-048](#jpa-048) · [Rank 39 · JPA-049](#jpa-049) · [Rank 49 · JPA-050](#jpa-050)

## JPA-047

An import calls saveAll for 10,000 rows but still sends thousands of SQL executions. How do you verify JDBC batching and identifier strategy?

*Rank 21 · Batch writes and connections · Diagnose · Hard*

> [!success]- Interview answer
>
> saveAll processes a collection of entities. It does not promise a single SQL statement. I’d check that Hibernate batching is enabled, the insert SQL shapes match and IDs can be allocated before insertion. Then I’d count JDBC addBatch and executeBatch calls at the data source and verify the committed row count separately.

> [!example]- Reasoning and worked example
>
> ~~~java
> // hibernate.jdbc.batch_size = 50
> var tickets = IntStream.range(0, 10_000)
>     .mapToObj(i -> new Ticket()).toList();
> new SimpleJpaRepository<>(Ticket.class, em).saveAll(tickets);
> em.flush();
> ~~~
>
> In the H2 fixture, Ticket uses a sequence with allocationSize 50. A JDBC wrapper counts insert calls only. Before flush there are no queued JDBC inserts. After flush there are 10,000 addBatch calls, 200 executeBatch calls and zero individual insert executions. A new transaction reads 10,000 rows. Sequence allocation statements are outside this count. Driver rewriting, packet sizes and network round trips require separate measurements.

> [!question]- Interviewer follow-ups
>
> **Why can SQL logs mislead?** Logging each logical row or each prepared SQL template does not reveal the number of batch submissions.
>
> **What if the ID uses IDENTITY?** Hibernate normally needs the insert result for each ID, which prevents normal insert batching for those rows.
>
> **Why might batches be smaller than 50?** Different statement shapes, intermediate flushes or the final partial batch split the work. Measure ordering changes before enabling them.

> [!hint]- Quick revision
>
> Count logical rows, JDBC batches and committed rows independently.
>
> **Search terms** · saveAll, JDBC batching, executeBatch, batch size
>
> [Reference](https://docs.hibernate.org/orm/7.2/userguide/html_single/Hibernate_User_Guide.html)
>
> [Related question JPA-011](<02 - JPA and Hibernate Relationships and mappings.md#jpa-011>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)

## JPA-048

A long import exhausts heap even with JDBC batching enabled. Where do you flush, clear and commit, and how do you restart?

*Rank 31 · Batch writes and connections · Design · Hard*

> [!success]- Interview answer
>
> JDBC batching groups statements, while the persistence context can still retain every managed object and its snapshots. I’d read bounded chunks, flush before clearing and commit each restartable unit with its checkpoint. Choose the batch size for JDBC efficiency, the clear interval for memory and the commit interval for recovery.

> [!example]- Reasoning and worked example
>
> ~~~java
> // One transaction per chunk of at most 100 input records.
> int count = 0;
> for (var input : chunk) {
>     em.persist(toPurchase(input));
>     if (++count % 25 == 0) {
>         em.flush();
>         em.clear();
>     }
> }
> if (!chunk.isEmpty()) {
>     em.flush();
>     recordCheckpoint(em, lastSourceId);
> }
> ~~~
>
> With IDs 1–3 already present, the fixture commits 4–103 and 104–203. It flushes 204, clears the context and throws before commit. A fresh transaction sees checkpoint 203 and no row 204. Replaying 204 succeeds. Advance the checkpoint only for a fully processed nonempty chunk and use stable source IDs so another attempt cannot duplicate business effects.

> [!question]- Interviewer follow-ups
>
> **Why can memory still grow after clear?** A caller retaining the entire input or all returned entities keeps those objects reachable. Stream input and discard completed chunks.
>
> **What if the whole file must appear atomically?** Stage chunks under an import ID, validate them, then publish the completed version atomically.
>
> **Can I keep a managed parent across clear?** It becomes detached. Obtain a reference in the current context before linking later rows.

> [!hint]- Quick revision
>
> Batch statements, bound managed state and commit progress with the data.
>
> **Search terms** · bulk import, flush clear, checkpoint, heap
>
> [Reference](https://docs.hibernate.org/orm/7.2/userguide/html_single/Hibernate_User_Guide.html)
>
> [Related question JPA-047](<08 - JPA and Hibernate Batch writes and connections.md#jpa-047>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)

## JPA-049

Database connections run out while services wait on remote calls. When does a persistence context actually hold a connection and how do you shorten the hold?

*Rank 39 · Batch writes and connections · Diagnose · Medium*

> [!success]- Interview answer
>
> An EntityManager can exist before a physical connection is obtained. Acquisition and release depend on transaction coordination and Hibernate’s connection handling mode. In a common resource-local configuration the transaction can acquire a connection at begin or first use and retain it until completion. I’d measure checkout and release instead of inferring them from object lifetime.

> [!example]- Reasoning and worked example
>
> A transaction reads a quote in 10 ms, waits 490 ms for a partner and writes for 10 ms before commit. If it holds a connection throughout, 100 requests per second demand about 51 busy connections on average. Two short database phases totaling 20 ms would demand about two, excluding other work. Read a snapshot, close that transaction, call the partner with a deadline and recheck the version and business invariants in a short write transaction.

> [!question]- Interviewer follow-ups
>
> **What if the partner already charged the customer before the recheck failed?** Use an idempotent workflow with reconciliation or compensation. A local rollback cannot reverse the charge.
>
> **Why might checkout occur before the first SQL statement?** Transaction initialization can require inspecting or changing JDBC connection state.
>
> **Can I solve this by adding connections?** Only after checking database headroom and aggregate replica demand. First remove avoidable idle hold time.

> [!hint]- Quick revision
>
> Measure the physical lease. Keep remote waiting outside it when the business rules allow.
>
> **Search terms** · connection handling, pool exhaustion, lease time, transaction scope
>
> [Reference](https://docs.hibernate.org/orm/7.2/userguide/html_single/Hibernate_User_Guide.html)
>
> [Related question JPA-044](<07 - JPA and Hibernate Caching and production diagnostics.md#jpa-044>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)

## JPA-050

A batch fails midway with a constraint violation. Can you continue using the same EntityManager and how would you isolate bad records?

*Rank 49 · Batch writes and connections · Debug · Hard*

> [!success]- Interview answer
>
> After a failed Hibernate flush I’d roll back the transaction, close the persistence context and retry eligible work in a fresh one. A driver can report that some statements executed before the failure. That does not prove they committed, and the in-memory entities may no longer agree with storage.

> [!example]- Reasoning and worked example
>
> Take rows 101–200 in one transaction. Suppose row 137 repeats a unique enrollment key. On failure roll back the chunk and check the last committed checkpoint through another context. For independent records, split the input and retry smaller groups in fresh transactions until the bad input is isolated. Record its source ID and constraint, quarantine it if policy permits and reconcile every input. For an all-or-nothing file, diagnose in staging without publishing successful subsets.

> [!question]- Interviewer follow-ups
>
> **Why not clear the same session and continue?** Clear detaches entities. It cannot repair an aborted transaction or guarantee a usable session after an exception.
>
> **Should every failure trigger bisection?** No. Retry transient deadlocks at the transaction boundary. Investigate deterministic data errors separately.
>
> **What if two valid records conflict only together?** Preserve the original business key and compare against earlier successful subsets. Do not assume a single intrinsically invalid row.

> [!hint]- Quick revision
>
> Rollback and discard the failed context. Separate transient failures from deterministic data conflicts.
>
> **Search terms** · batch failure, constraint violation, rollback, quarantine
>
> [Reference](https://docs.hibernate.org/orm/7.2/userguide/html_single/Hibernate_User_Guide.html)
>
> [Related question JPA-048](<08 - JPA and Hibernate Batch writes and connections.md#jpa-048>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)
