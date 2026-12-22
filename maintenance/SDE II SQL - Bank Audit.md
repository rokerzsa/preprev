# SQL bank audit

[Ranked questions](<SDE II SQL - Ranked Questions.md>) · [Coverage review](<SDE II SQL - Coverage Review.md>) · [Progress](<SDE II Interview Revision - Progress.md>)

## Reproduce the examples

In maintenance/sde-sql run `npm ci --ignore-scripts` followed by `npm test`. The runner reads the SQL blocks from all eight topic notes, creates a fresh in-memory PGlite 0.6.4 database and loads [the sample rows](<sde-sql/fixture.sql>). The tested engine reports PostgreSQL 19.0. All 50 examples passed under Node 24.13.0.

The runner supplies additional tables and test data for questions that specify their own inputs. It checks successful outputs, expected database errors and selected counterexamples. Examples with multiple steps use the session state established by the runner. Do not run the migration or deletion examples on production data.

## Evidence by question

| Ranks | Observations |
| --- | --- |
| 1, 4, 6, 7, 11, 14, 18, 24, 35, 39, 44–46 | Customers 3 and 4 both have zero paid orders for different reasons. A null in the exclusion list removes the expected NOT IN result. The raw payment join inflated 430 to 530. SUM DISTINCT undercounted it at 250. The calendar, lateral lookup and empty requirement set preserve the intended population. |
| 2, 5, 13, 19, 20, 25, 33, 34 | The tie tests distinguish row position, competition rank and value tier. Same-day orders produce a zero gap and a shared default window boundary. A new earlier row repeats an offset result but leaves the cursor page stable. A duplicated day and cyclic reporting edge both terminate with the expected rows. |
| 12, 16, 23, 28, 29, 30, 41, 43, 47, 48, 50 | Tests cover nullability, key conflicts, historical pricing, reference repair, rollback of table changes, distinct delete and truncate triggers, set operators and materialized view refresh. A savepoint recovers from SQLSTATE 23514. A cross-tenant foreign key fails with 23503. A JSON array fails the object constraint. Migration checks validate DDL and data outcomes rather than live lock duration. |
| 9, 10, 15, 21, 27, 32, 37, 40 | A missing recipient rolls back the debit. A stale version changes zero rows. The tuple location changes after an update. Replaying a unique business key cannot insert another order. An expired job can be reclaimed and a stale generation cannot finalize it. These are single-session controls. Interleavings, deadlocks, long snapshots and external side effects are worked scenarios. |

## Observed access paths

| Ranks | Embedded fixture results |
| --- | --- |
| 3, 8, 17, 26 | The seven-row query used a sequential scan with sorting. With 100,000 more orders it used an index-only scan below Limit. After rollback the runner vacuums and analyzes the disposable table before comparing small-table plans. The January range and EXTRACT returned the same eight rows with both boundary exclusions. |
| 22, 31, 36, 38, 42 | Three average formulations agree. For the visibility experiment, sequential and bitmap scans were discouraged locally to isolate an index-only plan. Heap fetches increased from zero after an update. February pruning omitted January. The customer join returned six rows through a nested loop in this run. The pending queue used a sequential scan and sort on the small table. |
| 49 | After 10,000 extra orders for customer 1, forced custom plans used a sequential scan for 10,003 matches and an index scan for two. The generic index plan estimated 3,335 for both. The test checks actual cardinalities. Specific plan choices and elapsed times vary with statistics, resources and environment. |

## Navigation

Offline checks matched 450 prompts in both orders and checked 4,347 local links. All 25 website tests passed. The website build and postbuild passed with unrelated missing DSA note warnings. Run `node maintenance/check-sde.cjs --complete --complete-PY --complete-JS --complete-TS --complete-REACT --complete-SPRING --complete-FASTAPI --complete-JPA --complete-SQL --rendered` after building. The local check passed for 5,068 rendered navigation targets, exact text, code block counts, four closed answer groups and return links across 450 questions. The existing 270 postbuild practice pages are counted separately. Nothing was published.
