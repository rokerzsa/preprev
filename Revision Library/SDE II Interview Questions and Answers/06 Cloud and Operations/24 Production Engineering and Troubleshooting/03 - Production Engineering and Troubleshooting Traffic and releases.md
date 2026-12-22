# Production Engineering and Troubleshooting · Traffic and releases

[Production Engineering and Troubleshooting interview index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

[Rank 3 · PROD-021](#prod-021) · [Rank 8 · PROD-022](#prod-022) · [Rank 13 · PROD-023](#prod-023) · [Rank 18 · PROD-024](#prod-024) · [Rank 22 · PROD-025](#prod-025) · [Rank 26 · PROD-026](#prod-026) · [Rank 27 · PROD-027](#prod-027) · [Rank 38 · PROD-028](#prod-028) · [Rank 45 · PROD-029](#prod-029)

## PROD-021

Why did checkout start returning 503s?

*Rank 3 · Traffic and releases · Diagnose · Hard*

> [!success]- Interview answer · first response
>
> I’d quantify the checkout failures, pause the rollout and identify which layer returned 503. For an AWS Application Load Balancer, compare load balancer and target error metrics and inspect the access log for a failing request. A target-generated 503 points me toward the target’s dependencies and admission limits. No recorded target response calls for route and registration evidence.

> [!example]- Evidence and worked resolution · predict the result first
>
> ~~~text
> ALB  elb_status_code=503  target_status_code=-  action=forward
> checkout target group   registered=0
> Service selector        app=checkout-v2
> Pod labels              app=checkout   Ready=True
> Ready endpoints         0
> ~~~
>
> The matching target group is empty. The checkout Service selects app=checkout-v2 but every Pod has app=checkout. Correct the selector in the managed release configuration. Watch ready endpoints and target registration recover before testing a controlled checkout through the public route. A binary rollback alone might leave the selector broken. Add a selector-to-template check and a post-release route test.

> [!question]- Interviewer follow-ups
>
> **Does a dash prove the app crashed?** No. The ALB recorded no target response. Check the matched action, target group and reason codes.
>
> **What if the target returned 503?** Inspect its request logs, worker queue and pool waits. Low CPU can accompany blocked requests.
>
> **Is an empty group equivalent to all targets being unhealthy?** No. An ALB may fail open to unhealthy registered targets. Inspect registration separately from health.

> [!hint]- Quick revision
>
> Find the 503 producer. Trace the matched route to registered targets and a completed checkout.
>
> **Search terms** · ALB HTTP 503 Service selector EndpointSlice unhealthy target
>
> [Reference](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-access-logs.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-001](<01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-001>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-022

How would you distinguish a 500, 502, 503 and 504 in a multi-hop request path?

*Rank 8 · Traffic and releases · Compare · Easy*

> [!success]- Interview answer · first response
>
> I’d trace the request across intermediaries and identify which component actually emitted the status. A 500 indicates an unexpected server failure. A 502 indicates a gateway received an invalid upstream response. A 503 indicates temporary inability to serve, and a 504 indicates a gateway did not receive a timely upstream response. The number guides the investigation but does not identify the underlying fault.

> [!example]- Evidence and worked resolution · predict the result first
>
> An ALB returns 504 with no target status after roughly 60 seconds. The application trace started and waited on a downstream report query until after the gateway deadline. Compare that with a fast 502 paired with an upstream connection reset or a 503 actually returned by a saturated application. Mitigate the slow query or move long reports off the synchronous path.

> [!question]- Interviewer follow-ups
>
> **What if the application itself is a gateway?** It can generate gateway statuses for its own downstreams. Follow the trace to the first failed hop.
>
> **Should I retry a timed-out payment?** Resolve the operation identity first because the effect may have committed.
>
> **What proves a timeout change helped?** Completed customer operations improve without unbounded queue growth or resource exhaustion.

> [!hint]- Quick revision
>
> Name the status producer and the failed phase before changing timeouts.
>
> **Search terms** · HTTP 500 502 503 504 gateway target timeout ALB
>
> [Reference](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-021](<03 - Production Engineering and Troubleshooting Traffic and releases.md#prod-021>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-023

A Pod repeatedly restarts after a release. How would you distinguish an application exit from a probe failure?

*Rank 13 · Traffic and releases · Diagnose · Medium*

> [!success]- Interview answer · first response
>
> I’d inspect the previous container’s logs, termination state and kubelet events for the same Pod and container. A fast application exit may leave a clear startup exception. Repeated startup or liveness probe failures can instead cause kubelet termination. Readiness failure alone should remove ordinary traffic eligibility without restarting the container.

> [!example]- Evidence and worked resolution · predict the result first
>
> ~~~text
> 10:00:00  container started
> 10:00:10  liveness failed
> 10:00:20  liveness failed
> 10:00:30  liveness failed, kubelet terminating container
> previous log  warming application context
> ~~~
>
> The JVM needs 85 seconds to initialize. A new liveness check starts early and reaches its failure threshold at about 30 seconds. No startup probe protects initialization. The previous logs end during warm-up and events explicitly record a liveness kill. Restore a compatible release or add a measured startup allowance, then verify stable restarts and a successful user request.

> [!question]- Interviewer follow-ups
>
> **Could the process be dying from bad configuration?** A parse exception followed by exit before the first probe would support that. Compare timestamps.
>
> **Why not disable all probes?** That removes useful routing and recovery signals. Separate startup, readiness and local health responsibilities.
>
> **What prevents recurrence?** Run cold-start checks with representative resource limits and monitor startup time by revision.

> [!hint]- Quick revision
>
> Use the order of exit and probe events to identify who initiated the restart.
>
> **Search terms** · CrashLoopBackOff probes previous logs kubelet startup Java
>
> [Reference](https://kubernetes.io/docs/tasks/debug/debug-application/debug-running-pod/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-021](<03 - Production Engineering and Troubleshooting Traffic and releases.md#prod-021>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-024

A dependency times out and retries multiply traffic. How do you contain the cascade?

*Rank 18 · Traffic and releases · Diagnose · Hard*

> [!success]- Interview answer · first response
>
> I’d compare original requests with actual downstream attempts and identify every retry owner. Stop repeated work at the most effective layer, bound concurrency and keep the total deadline visible. Prioritize critical operations and suppress optional calls. For effects such as payments, a timeout leaves uncertainty and cannot justify starting a fresh charge.

> [!example]- Evidence and worked resolution · predict the result first
>
> Three layers each allow three total attempts. In the worst case one original operation can produce 27 downstream calls. At 500 original requests per second that is up to 13,500 attempts per second under sustained failure. Use a single bounded retry owner, respect remaining time and introduce jitter. Restore traffic gradually while checking useful completions and pending outcomes.

> [!question]- Interviewer follow-ups
>
> **How do I distinguish user demand from retries?** Group attempts by stable operation identity and compare original arrival rate with outbound spans.
>
> **When does a circuit breaker help?** When fast rejection protects resources while a dependency is unhealthy. Limit recovery probes to avoid a synchronized surge.
>
> **Why not increase timeouts globally?** Longer waits can occupy more workers and cause a second queue to saturate.

> [!hint]- Quick revision
>
> Count attempts across layers and reserve time for recovery. Check uncertain effects separately.
>
> **Search terms** · retry amplification timeout deadline circuit breaker overload
>
> [Reference](https://sre.google/sre-book/addressing-cascading-failures/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-022](<03 - Production Engineering and Troubleshooting Traffic and releases.md#prod-022>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-025

The process is alive but clients see connection refused or timeouts. How do you narrow it down?

*Rank 22 · Traffic and releases · Trace · Easy*

> [!success]- Interview answer · first response
>
> I’d reproduce from the affected network and identify whether DNS resolution, TCP connect, TLS or HTTP is failing. A refusal often indicates an active rejection or no listener. A timeout can mean missed routing, filtering, backlog or slow processing depending on the phase. Inspect the listener in the process’s own network namespace and compare it with the advertised endpoint.

> [!example]- Evidence and worked resolution · predict the result first
>
> ~~~text
> $ ss -lntp   # service namespace
> LISTEN 0 128 127.0.0.1:8080 0.0.0.0:* users:(("java",pid=4200,fd=71))
> peer result  connect to 10.0.2.17:8080 refused
> ~~~
>
> The service is alive and local checks succeed, but ss shows it listens only on 127.0.0.1:8080. A peer calling the Pod IP cannot use that loopback listener. Configure the intended interface with appropriate network controls, then test the Pod address from an authorized peer and the normal Service path. If the correct listener already exists, inspect network policy and routing.

> [!question]- Interviewer follow-ups
>
> **Why inspect both endpoints?** The client may resolve an outdated destination while the server listens correctly elsewhere.
>
> **What if TCP succeeds immediately?** Investigate TLS handshake, application queueing or a slow dependency rather than connect reachability.
>
> **What is the value of ss here?** It shows listener addresses and socket state. It cannot by itself prove remote reachability.

> [!hint]- Quick revision
>
> Identify the failed phase and match namespace, address and port before blaming the network.
>
> **Search terms** · Linux ss listener binding connection refused timeout TCP
>
> [Reference](https://man7.org/linux/man-pages/man8/ss.8.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-021](<03 - Production Engineering and Troubleshooting Traffic and releases.md#prod-021>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-026

A deployment succeeds but only some instances use the new configuration. How would you prove drift?

*Rank 26 · Traffic and releases · Diagnose · Medium*

> [!success]- Interview answer · first response
>
> I’d group requests by serving instance, image digest, configuration revision and startup time. Compare the effective non-sensitive setting or an approved configuration identifier inside the process with the desired source. Check whether the value is injected at startup, read from a projected file or refreshed through a client. Identical images do not establish identical runtime inputs.

> [!example]- Evidence and worked resolution · predict the result first
>
> All twelve Pods report the same image. Eight new Pods use a 2,000 ms client deadline and four older ones use 200 ms. Failures follow the old cohort. The setting was an environment variable, so updating the ConfigMap did not refresh existing processes. Roll the stale instances gradually and verify all twelve report the expected revision and normal request latency.

> [!question]- Interviewer follow-ups
>
> **What if the mounted file already changed?** The application may have cached the parsed value or kept an old descriptor. Verify reload behavior.
>
> **Why not dump every environment variable?** That risks exposing credentials and customer-specific configuration. Compare approved metadata and selected safe fields.
>
> **How do you prevent recurrence?** Version configuration references and gate rollout completion on effective runtime adoption.

> [!hint]- Quick revision
>
> Compare intended, delivered and actually loaded configuration per serving instance.
>
> **Search terms** · stale configuration ConfigMap rollout drift environment reload
>
> [Reference](https://kubernetes.io/docs/concepts/configuration/secret/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-023](<03 - Production Engineering and Troubleshooting Traffic and releases.md#prod-023>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-027

Database authentication failures start after secret rotation. How do you recover without a restart storm?

*Rank 27 · Traffic and releases · Diagnose · Medium*

> [!success]- Interview answer · first response
>
> I’d correlate authentication failures with the rotation timeline, separating existing pooled sessions from attempts to open new connections. Check which credential version the application is using, whether secret retrieval works and which version the database accepts. Avoid printing secret material. Validate a fresh connection from one affected instance before broad changes.

> [!example]- Evidence and worked resolution · predict the result first
>
> At 10:00 a credential rotates. Existing sessions keep serving, but new sessions using a cached version fail. One canary instance refreshes the current secret and opens a new connection successfully. Roll out bounded refreshes and replace stale connections in waves. Monitor authentication errors, successful opens, acquisition waits and service outcomes during the recovery.

> [!question]- Interviewer follow-ups
>
> **Could this be a network problem?** Distinguish explicit database authentication errors from DNS or TCP timeouts and failures to access the secret service.
>
> **What if the new credential does not authenticate?** Pause the rotation and reconcile active database credentials and secret stages through the approved recovery process.
>
> **Why avoid a fleet restart?** It discards usable sessions and creates a synchronized connection and secret-fetch surge.

> [!hint]- Quick revision
>
> Test a new session with the intended credential version and refresh the fleet gradually.
>
> **Search terms** · credential rotation Secrets Manager JDBC authentication connection pool
>
> [Reference](https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotating-secrets.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-026](<03 - Production Engineering and Troubleshooting Traffic and releases.md#prod-026>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-028

A release breaks old clients but server status codes look normal. How would you isolate and mitigate it?

*Rank 38 · Traffic and releases · Diagnose · Medium*

> [!success]- Interview answer · first response
>
> I’d segment success by client version and business action, then compare response bodies and contract expectations across releases. A server may return HTTP 200 while an older client cannot parse or act on the result. Confirm the failing path with an affected client and sanitized payload. Restore compatible behavior or gate the new representation without destroying valid new state.

> [!example]- Evidence and worked resolution · predict the result first
>
> New checkout responses include PENDING. Older clients accept only PAID and DECLINED and display an error after decoding. Keep the server-side payment unresolved until confirmed. Restore an agreed legacy pending representation or pause incompatible submissions for that cohort. Test the old and current clients against actual historical and new records before expanding traffic.

> [!question]- Interviewer follow-ups
>
> **Why not map pending to declined?** The provider may already have charged the customer. A false decline invites a duplicate attempt.
>
> **What if only a cached client bundle fails?** Check served asset versions and cache behavior before assuming every old client needs a store update.
>
> **What monitoring was missing?** Track successful client completion and decoding errors by supported version alongside server response codes.

> [!hint]- Quick revision
>
> Verify meaning at the consuming client. A successful HTTP response can still fail the business action.
>
> **Search terms** · client compatibility schema enum rollout frontend version regression
>
> [Reference](https://sre.google/workbook/canarying-releases/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-026](<03 - Production Engineering and Troubleshooting Traffic and releases.md#prod-026>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-029

One region sees intermittent TLS failures after a certificate renewal. How do you narrow the fault?

*Rank 45 · Traffic and releases · Diagnose · Medium*

> [!success]- Interview answer · first response
>
> I’d compare failing and healthy clients for the same hostname, region, resolved address, edge, certificate identity, full chain and clock. Separate handshake errors from application HTTP failures. A mixed rollout can leave different certificates on different listeners. Keep verification enabled and isolate the first endpoint or client group that differs.

> [!example]- Evidence and worked resolution · predict the result first
>
> Half the sampled connections in one region reach an endpoint presenting the renewed leaf without its intermediate certificate. Another listener serves the complete chain. A browser with cached intermediates may succeed while a fresh Java runtime fails. Restore the correct certificate chain through managed configuration and verify clean clients across every affected route.

> [!question]- Interviewer follow-ups
>
> **What if both listeners serve the same complete chain?** Compare hostname selection, trust store, clock and whether a proxy changes the observed issuer.
>
> **Why can reuse hide the failure?** Existing connections may avoid performing a new handshake. Include new connections in verification.
>
> **What prevention would you add?** Probe certificate identity, expiry and chain validation from representative regions and client runtimes after rotation.

> [!hint]- Quick revision
>
> Compare actual handshakes by endpoint and client. Verify on fresh connections.
>
> **Search terms** · TLS certificate renewal region handshake intermediate chain SNI
>
> [Reference](https://www.rfc-editor.org/rfc/rfc9525.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-025](<03 - Production Engineering and Troubleshooting Traffic and releases.md#prod-025>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)
