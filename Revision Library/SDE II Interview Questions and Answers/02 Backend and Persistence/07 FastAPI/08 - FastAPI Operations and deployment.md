# FastAPI · Operations and deployment

[FastAPI interview index](<00 - FastAPI Interview Index.md>)

[Rank 21 · FASTAPI-045](#fastapi-045) · [Rank 32 · FASTAPI-046](#fastapi-046) · [Rank 37 · FASTAPI-047](#fastapi-047) · [Rank 44 · FASTAPI-048](#fastapi-048) · [Rank 48 · FASTAPI-049](#fastapi-049) · [Rank 50 · FASTAPI-050](#fastapi-050)

## FASTAPI-045

Throughput falls after increasing Uvicorn workers. How do you choose a worker count and budget database connections and memory?

*Rank 21 · Operations and deployment · Diagnose · Hard*

> [!success]- Interview answer
>
> Uvicorn workers are separate processes. Each normally creates its own application state, database pool and in-memory model. I’d choose a worker count using throughput and tail latency tests under the actual CPU, memory and database limits. A higher process count can increase contention even when the application code is unchanged.

> [!example]- Reasoning and worked example
>
> ~~~python
> def budget(replicas, workers, pool_size, overflow, private_mib):
>     processes = replicas * workers
>     return processes * (pool_size + overflow), processes * private_mib
> ~~~
>
> Assume three replicas, two workers each, one bounded pool per worker with size 8 and overflow 2, and 400 MiB of private memory per process. That allows up to 60 connections and estimates 2,400 MiB across the fleet. Four workers per replica raise those to 120 and 4,800 MiB. If the service has a 90-connection allocation, restore the lower count and benchmark smaller per-worker pools before scaling again.

> [!question]- Interviewer follow-ups
>
> **Does a pool allocate every connection immediately?** Usually connections are acquired on demand. The calculation is a possible peak.
>
> **What about a rolling deployment?** Include simultaneously live old and new workers, migrations and other database consumers in the budget.
>
> **Which measurements decide the experiment?** Compare successful throughput, p99, errors, pool acquisition waits, CPU throttling and private memory at the same offered load.

> [!hint]- Quick revision
>
> Multiply per-worker costs by workers and live replicas before tuning.
>
> **Search terms** · Uvicorn workers, pool size, overflow, memory budget
>
> [Reference](https://fastapi.tiangolo.com/deployment/concepts/)
>
> [Related question FASTAPI-035](<06 - FastAPI Persistence and testing.md#fastapi-035>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)

## FASTAPI-046

Which signals distinguish event-loop blocking, exhausted thread capacity, database pool waits and a slow upstream?

*Rank 32 · Operations and deployment · Design · Hard*

> [!success]- Interview answer
>
> I’d split the latency trace into time waiting for the event loop, worker admission, database checkout and remote calls. Correlate it with independent probes and saturation metrics. Low CPU alone cannot distinguish a blocked loop from many requests waiting asynchronously.

> [!example]- Reasoning and worked example
>
> ~~~python
> def excess_ms(total, worker_wait, db_wait, remote):
>     return total - worker_wait - db_wait - remote
> ~~~
>
> For a sequential 900 ms trace, 15 ms waiting for a worker, 720 ms acquiring a connection and 100 ms waiting for the partner leave 65 ms unattributed. Investigate long-held connections first. If even a trivial async probe stalls and loop lag spikes, inspect blocking callbacks. If that probe stays responsive while sync routes wait to start, inspect AnyIO limiter usage. If only remote spans grow, compare connection acquisition with upstream response time.

> [!question]- Interviewer follow-ups
>
> **Can I subtract parallel spans like this?** No. Use the critical path and account for overlap.
>
> **How would you test a suspected slow provider?** Substitute a controlled local response under the same offered load and compare tail latency.
>
> **Would increasing the thread limit always help?** It can move contention into the database or partner pool. Bound admission and verify downstream headroom.

> [!hint]- Quick revision
>
> Measure where the request waited and choose a probe that avoids that resource.
>
> **Search terms** · event loop lag, AnyIO, pool wait, upstream latency
>
> [Reference](https://anyio.readthedocs.io/en/stable/threads.html)
>
> [Related question FASTAPI-045](<08 - FastAPI Operations and deployment.md#fastapi-045>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)

## FASTAPI-047

How would you configure environment-specific settings and secrets while keeping application factories and tests predictable?

*Rank 37 · Operations and deployment · Design · Medium*

> [!success]- Interview answer
>
> I’d centralize configuration in a typed settings object, validate it when building the application and pass it explicitly to the factory in tests. Supply secrets through the deployment’s secret mechanism. Masking helps prevent accidental display, but the application still needs access controls and a rotation strategy.

> [!example]- Reasoning and worked example
>
> ~~~python
> from fastapi import FastAPI
> from pydantic import Field, SecretStr
> from pydantic_settings import BaseSettings, SettingsConfigDict
>
> class Settings(BaseSettings):
>     model_config = SettingsConfigDict(env_prefix="SHOP_")
>     timeout_ms: int = Field(gt=0)
>     api_key: SecretStr
>
> def create_app(settings: Settings | None = None):
>     instance = FastAPI()
>     instance.state.settings = settings if settings is not None else Settings()
>     return instance
> ~~~
>
> Set SHOP_TIMEOUT_MS to 250 and supply a synthetic SHOP_API_KEY. The factory parses 250 as an integer. A zero timeout fails construction. Create a second app with explicit settings of 500 ms and verify the first still uses 250. No import-time singleton needs resetting. Do not expose the settings object through a diagnostic endpoint.

> [!question]- Interviewer follow-ups
>
> **Why can a changed environment appear ignored?** A previously built instance or cached settings provider retains old values. Rebuild or clear that cache in an isolated fixture.
>
> **Is SecretStr encrypted storage?** No. It masks common representations, while the underlying secret remains accessible to application code.
>
> **How would you rotate credentials?** Use a controlled reload or replacement of workers and clients, and verify new credentials before retiring old ones.

> [!hint]- Quick revision
>
> Validate at construction, inject test values and keep secrets out of responses.
>
> **Search terms** · BaseSettings, SecretStr, app factory, environment
>
> [Reference](https://fastapi.tiangolo.com/advanced/settings/)
>
> [Related question FASTAPI-023](<04 - FastAPI Dependencies and lifecycle.md#fastapi-023>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)

## FASTAPI-048

After a proxy mounts the API under /api, docs load but schema requests and redirects target the wrong URL. How do you fix it?

*Rank 44 · Operations and deployment · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d trace the public URL, the path forwarded upstream and the ASGI scope separately. When a proxy strips /api, configure that external mount as root_path and keep application routes relative. If the proxy passes the prefix through, design routing to match that contract. Also verify the public host and scheme used in absolute redirects.

> [!example]- Reasoning and worked example
>
> ~~~python
> app = FastAPI(root_path="/api")
>
> @app.get("/items/")
> def items():
>     return []
> ~~~
>
> Suppose https://shop.example/api/docs reaches the app as /docs. The docs HTML should point at /api/openapi.json. The proxy strips /api again for the schema request. The schema lists /items/ relative to the server base. Test /api/items without the trailing slash through the public gateway and check that Location preserves https, shop.example and the mount prefix exactly once.

> [!question]- Interviewer follow-ups
>
> **Why avoid also adding /api to every router?** With prefix stripping this can produce duplicate public prefixes or unmatched routes.
>
> **Should all forwarded headers be trusted?** Restrict trust to known forwarding infrastructure and configure it to supply the intended public scheme and host.
>
> **Can an in-process test prove the proxy is correct?** It can check generated paths. Verify actual rewriting and redirects through the deployed gateway too.

> [!hint]- Quick revision
>
> Trace external URL, forwarded path, root_path and generated Location separately.
>
> **Search terms** · root_path, reverse proxy, OpenAPI URL, forwarded headers
>
> [Reference](https://fastapi.tiangolo.com/advanced/behind-a-proxy/)
>
> [Related question FASTAPI-011](<02 - FastAPI Routing and contracts.md#fastapi-011>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)

## FASTAPI-049

How should readiness, liveness and graceful shutdown behave during a rolling deployment with active requests?

*Rank 48 · Operations and deployment · Design · Medium*

> [!success]- Interview answer
>
> Readiness determines whether a worker should receive new traffic. Liveness indicates whether restarting it can help. During a rollout I’d bring replacement capacity online, withdraw the old instance from routing, drain active work and release shared resources during lifespan shutdown. Leave time before the platform’s forced termination.

> [!example]- Reasoning and worked example
>
> ~~~python
> def drain_budget(grace, withdrawal, cleanup, margin):
>     remaining = grace - withdrawal - cleanup - margin
>     if remaining <= 0:
>         raise ValueError("No drain time")
>     return remaining
> ~~~
>
> With a 45-second platform grace period, 5 seconds for routing changes, 7 for cleanup and 3 for margin leave 30 for draining requests and tasks. Account for pre-stop work inside that budget. Set the server’s graceful shutdown timeout accordingly. Test one slow request during termination, check that new traffic moves away and verify the client pool closes only after active users finish or cancel.

> [!question]- Interviewer follow-ups
>
> **Does lifespan teardown alone remove traffic early enough?** No. Coordinate admission with the platform before final resource cleanup.
>
> **Should a shared database outage fail liveness?** Usually no. Restarting healthy processes can amplify the outage. Define readiness according to usable functionality.
>
> **What about a long-lived WebSocket?** Signal clients to reconnect, support resumption and bound the drain period.

> [!hint]- Quick revision
>
> Withdraw, drain and release within one deadline. Check what survives forced exit.
>
> **Search terms** · readiness, graceful shutdown, Uvicorn, lifespan
>
> [Reference](https://uvicorn.dev/server-behavior/)
>
> [Related question FASTAPI-023](<04 - FastAPI Dependencies and lifecycle.md#fastapi-023>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)

## FASTAPI-050

The API returns fast locally but p99 jumps under load. How would you build a repeatable load test and decide whether a change helped?

*Rank 50 · Operations and deployment · Diagnose · Hard*

> [!success]- Interview answer
>
> I’d define a workload and acceptance criteria before tuning. Keep the endpoint mix, data distribution, worker limits and upstream behavior comparable. Drive a fixed arrival rate, warm up, measure a steady interval and repeat. Compare successful throughput, p99, error and timeout rates alongside queue waits and resource saturation.

> [!example]- Reasoning and worked example
>
> ~~~python
> from math import ceil
>
> def p99_ms(samples):
>     if not samples:
>         raise ValueError("No observations")
>     return sorted(samples)[ceil(0.99 * len(samples)) - 1]
> ~~~
>
> Suppose 10,000 attempts produce 9,800 successes and 200 timeouts. A faster p99 among successes can hide the 2 percent failure rate. Keep timeout counts and dropped arrivals visible. A closed client loop can reduce offered traffic as responses slow. Compare the same offered rate and confirm the generator kept up. Segment by route, trace the slowest group and change one suspected cause before repeating.

> [!question]- Interviewer follow-ups
>
> **Can I average worker p99 values?** No. Combine compatible histograms or raw observations before calculating a fleet percentile.
>
> **What does the helper compute?** The nearest-rank percentile. Check the monitoring system’s interpolation method before comparing values.
>
> **When would you roll back a faster change?** If failures, resource cost or another agreed service objective regress beyond the allowed budget.

> [!hint]- Quick revision
>
> Hold offered load steady and read tail latency together with errors and delivered throughput.
>
> **Search terms** · p99, load test, open model, throughput, timeouts
>
> [Reference](https://grafana.com/docs/k6/latest/using-k6/scenarios/concepts/open-vs-closed/)
>
> [Related question FASTAPI-046](<08 - FastAPI Operations and deployment.md#fastapi-046>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)
