# 09 SQL · review of bafbd61

Top ranks cover outer joins, latest records, indexing, null semantics, ranking, transaction boundaries and overselling. Verified the split-payment arithmetic against the seed data and inspected keyset assumptions, recursion, streaks, duplicate cleanup, replay, leasing, required-column migration and tenant joins.

## Findings

### Medium · The worked totals depend on seed data unavailable in the course

[SQL-003 · rank 7 · line 112](<../../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/09 SQL/01 - SQL Joins and missing data.md#sql-003>)

Order 10 explains the extra 100, but the complete seven-order and five-payment dataset behind 430, 360 and 250 lives in maintenance/sde-sql/fixture.sql. Neither the learner index nor this answer supplies the full inputs to verify those totals. The same dependency affects latest-order IDs at rank 2. Add a collapsible, copyable PostgreSQL setup note linked from the bank and dependent questions, generated from the tested seed file.

## Verification and limits

Read the 50 prompts and inspected selected answers, SQL and follow-ups. All 50 ranks passed npm --prefix maintenance/sde-sql test. The embedded engine checks a single session. Contended locks and distributed retries remain reasoned scenarios.
