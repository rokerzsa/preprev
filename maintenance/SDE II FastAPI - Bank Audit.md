# FastAPI bank audit

[Ranked questions](<SDE II FastAPI - Ranked Questions.md>) · [Coverage review](<SDE II FastAPI - Coverage Review.md>) · [Progress](<SDE II Interview Revision - Progress.md>)

## Example verification

Run `uv run maintenance/check-sde-fastapi.py` from the workspace root. The script uses Python 3.13 and pins the fixture dependencies in its header. It extracts the Python block belonging to each rank from the eight topic notes and executes it with the imports, application and collaborators provided by the fixture. All 50 ranks passed. Each row below identifies the observable behavior and the limits of that exercise.

| Ranks | What the tests checked |
| --- | --- |
| 1, 2, 6, 15, 24, 41 | A second request can proceed during an awaited operation. A blocking variant reverses the completion order. Tests also check validation, thread identity, TaskGroup sibling cancellation, a process pool computation and one queued worker under an isolated limiter. No production throughput measurement was taken. |
| 3, 5, 14, 23, 36, 37 | A shared dependency runs once per request. HTTP failure closes the session. Function and request scope differ in stream ordering. Startup opens a reusable client and shutdown closes it. A failure before yield still unwinds entered cleanup blocks. Settings reject a zero timeout. |
| 4, 7, 8, 12, 16, 17, 22, 28, 34, 38, 42, 43 | Requests exercise strict nested quantities, field locations, public response fields, path priority, explicit null and default updates, aware datetime comparisons and response failures. Tests compare schema descriptions to response bodies, distinguish JSON objects from double encoding and inspect query, header, cookie and discriminator metadata. |
| 9, 10, 18, 20, 26, 27, 30, 39, 46, 49 | Test principals isolate ownership and permission checks from credential verification. Fixtures exercise override restoration after an assertion failure, CORS response headers, router guards, middleware unwind, scope declarations and enforcement, and isolated tenant counters. A barrier forces concurrent request IDs to overlap. The test captures only the application records it creates. |
| 11, 25, 31, 33, 40, 47 | The final ASGI body precedes email work. A failing first task skips the second. CSV pages contain 100, 100 and 5 rows. Cancellation interrupts an active read and releases the fixture session. Multipart tests check the byte boundary. WebSocket tests verify local admission, echo and removal. A cursor helper chooses replay or snapshot. |
| 13, 19, 29, 35, 45 | SQLite exercises committed rows, rollback, two independent async sessions, two SQL statements for eager loading and rollback of a test-owned transaction after a savepoint release. The key-state helper tests replay decisions only. It does not implement distributed claims. |
| 21, 32, 44, 48, 50 | Arithmetic checks cover worker capacity, sequential wait attribution, drain budgets and nearest-rank p99. The ASGI fixture checks the generated docs and server prefix. No live proxy, browser, cluster rollout, broker, external identity provider or load generator was used. |

## Navigation verification

Offline checks matched 350 unique prompts in forward and reverse order and checked 3,399 local links. The Q-prefixed FastAPI preview IDs are hash-checked offline. The website source allowlist is unchanged. All 25 website tests passed. The website build and postbuild passed with existing warnings about missing DSA notes. Run `node maintenance/check-sde.cjs --complete --complete-PY --complete-JS --complete-TS --complete-REACT --complete-SPRING --complete-FASTAPI --rendered` after the build. The rendered check covered 3,966 navigation targets and matched exact text, code block counts, four closed answer groups and a return link for each of the 350 questions. The separate postbuild count of 270 interview pages describes the existing practice site. No publication occurred.
