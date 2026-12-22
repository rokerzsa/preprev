# DevOps, CI-CD and Engineering Practices · Testing and quality

[DevOps, CI-CD and Engineering Practices interview index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

[Rank 7 · DEVOPS-023](#devops-023) · [Rank 11 · DEVOPS-024](#devops-024) · [Rank 18 · DEVOPS-025](#devops-025) · [Rank 22 · DEVOPS-026](#devops-026) · [Rank 29 · DEVOPS-027](#devops-027) · [Rank 35 · DEVOPS-028](#devops-028) · [Rank 42 · DEVOPS-029](#devops-029) · [Rank 48 · DEVOPS-030](#devops-030)

## DEVOPS-023

Which tests belong in a pull request pipeline and which would you run later?

*Rank 7 · Testing and quality · Design · Medium*

> [!success]- Interview answer
>
> I’d put fast deterministic checks on every pull request and require critical integration checks where the changed behavior depends on real infrastructure semantics. Run broader journeys on the integrated revision, then verify the promoted artifact in a production-like environment. Schedule expensive load and resilience suites according to risk. A late test should still have an owner and a release consequence.

> [!example]- Reasoning and worked example
>
> A pricing change gets unit tests for rounding and caps. A new database uniqueness constraint gets a real database test with concurrent inserts before merge. A checkout contract change gets consumer checks. Before broad rollout, exercise one controlled purchase and verify one ledger entry. A long soak can run separately unless memory behavior is precisely what changed.

> [!question]- Interviewer follow-ups
>
> **Why not run every test on each commit?** Slow and noisy feedback encourages large changes and repeated bypasses. Prioritize the failure modes the change can introduce.
>
> **Should an unreliable critical check simply be skipped?** Restore confidence with a replacement check or hold the risky change while fixing the test.
>
> **How do you verify the integrated result?** Run required checks against the merged candidate or merge queue revision and tie evidence to that revision.

> [!hint]- Quick revision
>
> Use fast feedback for local rules, real dependencies for critical semantics and release evidence for the assembled system.
>
> **Search terms** · test pyramid PR gate integration contract smoke test
>
> [Reference](https://martinfowler.com/articles/practical-test-pyramid.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-001](<01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-001>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-024

A test fails intermittently and passes on rerun. How do you decide whether to block release?

*Rank 11 · Testing and quality · Diagnose · Medium*

> [!success]- Interview answer
>
> A rerun gives me another observation. It does not explain the first failure. I’d retain the seed, test order, logs, worker identity, resource pressure and exact revision. Then I’d separate an infrastructure interruption from a test isolation problem or a real product race. If the test protects a critical invariant, I’d hold the affected release until there is credible replacement evidence.

> [!example]- Reasoning and worked example
>
> A refund test occasionally records two credits. Reproduce it with two requests aligned at the same transaction boundary instead of arbitrary sleeps. If both credits persist, the product needs a uniqueness guard. If the rows came from a previous test, isolate the fixture and rerun under parallel load. A green retry alone cannot distinguish these cases.

> [!question]- Interviewer follow-ups
>
> **When is quarantine reasonable?** For a demonstrated test defect with bounded product risk, assign an owner, expiry and substitute coverage while tracking failures separately.
>
> **What would you measure?** First-attempt failure rate and time lost to retries, grouped by cause and suite.
>
> **Why not just increase the timeout?** Only adjust it when measured operation timing supports the new bound. Waiting longer can conceal a deadlock or race.

> [!hint]- Quick revision
>
> Preserve the first failure. Identify what could be wrong before permitting retries.
>
> **Search terms** · flaky tests quarantine deterministic race CI evidence
>
> [Reference](https://martinfowler.com/articles/nonDeterminism.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-023](<04 - DevOps, CI-CD and Engineering Practices Testing and quality.md#devops-023>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-025

SonarQube flags a complex payment method despite high coverage. How would you fix it?

*Rank 18 · Testing and quality · Evaluate · Medium*

> [!success]- Interview answer
>
> I’d inspect which decisions make the method hard to reason about and capture current business behavior before changing structure. Separate pure eligibility and fee calculations from provider calls and persistence. Replace nested control flow with explicit outcomes where that makes valid transitions clearer. Recheck the quality gate and the important behavior after each small change.

> [!example]- Reasoning and worked example
>
> A method validates the amount, chooses a processor, retries timeouts, writes payment state and sends a receipt. Extract a pure amount policy and a provider result mapper. Keep the transaction boundary obvious. Test success, rejection, duplicate callback and an unknown result that must not send a paid receipt. Verify no extra charge appears after refactoring.

> [!question]- Interviewer follow-ups
>
> **Why can high coverage miss the defect?** A test may execute a branch without asserting the resulting state or number of external effects.
>
> **Would moving every conditional to a helper solve it?** Only when the resulting responsibilities and contracts become clearer. A lower score alone is weak evidence.
>
> **When would you document an exception?** If the remaining complexity represents a reviewed domain decision table and further splitting obscures it, record the rationale and tests.

> [!hint]- Quick revision
>
> Preserve outcomes first. Reduce independent decisions and verify the effect count.
>
> **Search terms** · SonarQube cognitive complexity refactor coverage quality gate
>
> [Reference](https://docs.sonarsource.com/sonarqube-server/quality-standards-administration/managing-quality-gates/introduction-to-quality-gates) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-012](<02 - DevOps, CI-CD and Engineering Practices Git and collaboration.md#devops-012>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-026

When should a test use a mock, a fake or a real database in a container?

*Rank 22 · Testing and quality · Compare · Medium*

> [!success]- Interview answer
>
> I’d choose the smallest substitute that preserves the behavior I need to prove. A mock verifies an interaction or supplies a precise failure. A fake implements useful behavior in memory. A real database in a disposable environment is appropriate for query syntax, constraints, locking, migrations and transaction isolation. I’d combine these rather than forcing every test through the full stack.

> [!example]- Reasoning and worked example
>
> For duplicate checkout, a mock verifies that a confirmed attempt does not call the provider again. A fake repository exercises several state transitions quickly. Two real database connections competing for the same idempotency key prove whether the unique constraint and error handling protect the stored result. Check the number of durable rows and visible outcomes.

> [!question]- Interviewer follow-ups
>
> **Why not use a different in-memory SQL engine?** Its syntax, isolation and constraint behavior may differ from the production engine.
>
> **How do you keep a fake honest?** Run a shared contract suite against the fake and real adapter and document unsupported semantics.
>
> **Does a container reproduce production performance?** It can verify engine behavior, but production volume, network and hardware require separate performance evidence.

> [!hint]- Quick revision
>
> Pick the boundary that can actually exhibit the failure you are testing.
>
> **Search terms** · mock fake integration database Testcontainers isolation
>
> [Reference](https://martinfowler.com/articles/practical-test-pyramid.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-023](<04 - DevOps, CI-CD and Engineering Practices Testing and quality.md#devops-023>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-027

How do contract tests differ from integration and end-to-end tests for an API change?

*Rank 29 · Testing and quality · Compare · Medium*

> [!success]- Interview answer
>
> A consumer contract test describes an interaction the consumer relies on and verifies it against the provider. An integration test exercises actual boundaries such as serialization, database behavior or transport. An end-to-end test follows a complete user journey through deployed components. I’d combine them because each can miss failures the others expose.

> [!example]- Reasoning and worked example
>
> The orders API adds a pending status. An older client has an exhaustive enum decoder. Provider verification should include compatibility with deployed consumers and the new response shape. A client test using its real decoder catches the unexpected enum. A deployed checkout test can then show whether the UI handles pending and eventually displays confirmation.

> [!question]- Interviewer follow-ups
>
> **Can an additive field break clients?** Yes. Strict decoding or business assumptions may reject it. Test the supported client versions.
>
> **Can a passing consumer contract prove the provider never returns an unexpected variant?** No. It proves the modeled interactions. Add schema checks and negative cases for unmodeled outcomes.
>
> **Why keep a few end-to-end tests?** They expose wiring, identity and routing failures that isolated contracts do not exercise.

> [!hint]- Quick revision
>
> Verify consumer assumptions, concrete integration boundaries and the assembled journey separately.
>
> **Search terms** · consumer driven contract Pact integration E2E compatibility
>
> [Reference](https://docs.pact.io/getting_started/what_is_pact_good_for) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-023](<04 - DevOps, CI-CD and Engineering Practices Testing and quality.md#devops-023>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-028

How would you choose meaningful quality gates instead of relying on a coverage percentage?

*Rank 35 · Testing and quality · Evaluate · Medium*

> [!success]- Interview answer
>
> I’d choose gates from the failures we need to prevent. Require compilation, targeted behavior tests and appropriate compatibility or infrastructure checks. Use changed-code coverage and static analysis as signals alongside assertions about important outcomes. Define how a failed gate blocks promotion and who can authorize a narrow, expiring exception with compensating evidence.

> [!example]- Reasoning and worked example
>
> A service has 96% coverage but no assertion for duplicate capture after an ambiguous provider reply. Add a test that repeats the request and checks provider effect count, ledger balance and final response. A change that breaks the invariant must fail even if total coverage rises. Review new critical findings before promotion.

> [!question]- Interviewer follow-ups
>
> **Should legacy findings block every unrelated change?** Separate new risk from a tracked remediation backlog unless an existing issue makes the release unsafe.
>
> **How do you prevent a noisy gate from becoming ritual?** Measure false positives, repair flaky checks and remove gates that add no reliable evidence.
>
> **What would an exception record include?** Affected scope, rationale, residual risk, approver, mitigation and expiry with a responsible owner.

> [!hint]- Quick revision
>
> Gate observable failures and critical invariants. Treat coverage as supporting evidence.
>
> **Search terms** · quality gate SonarQube coverage assertions risk exception
>
> [Reference](https://docs.sonarsource.com/sonarqube-server/quality-standards-administration/managing-quality-gates/introduction-to-quality-gates) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-025](<04 - DevOps, CI-CD and Engineering Practices Testing and quality.md#devops-025>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-029

Why might a browser test suite pass locally but fail only in parallel CI?

*Rank 42 · Testing and quality · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d reproduce the CI worker count, browser version, timezone, test order and resource limits. Capture traces, logs and network timing for the failing attempt. Look for workers sharing accounts, database records, files or ports. Then distinguish a real product race from tests that rely on timing or depend on another test’s cleanup.

> [!example]- Reasoning and worked example
>
> Two workers use the same demo account. One removes cart contents during cleanup while the other waits for a checkout total. Give each test independent server-side fixtures and browser context. Wait for the cart’s observable ready state and the expected total. Repeat with the original parallelism and record the first-attempt pass rate.

> [!question]- Interviewer follow-ups
>
> **Why isn’t browser-context isolation enough?** Separate cookies cannot prevent two workers mutating the same server-side account.
>
> **What if the suite passes serially?** That narrows the hypothesis to contention, order or shared state. It does not prove the product is correct.
>
> **When might fewer workers be right?** If CPU or memory is saturated, size workers using measured throughput and tail failures.

> [!hint]- Quick revision
>
> Replay with the same concurrency and isolate both browser and backend state.
>
> **Search terms** · browser test parallelism Playwright fixture isolation flaky tests
>
> [Reference](https://playwright.dev/docs/best-practices) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-024](<04 - DevOps, CI-CD and Engineering Practices Testing and quality.md#devops-024>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-030

How would you test whether the next release can survive dependency latency and partial failures?

*Rank 48 · Testing and quality · Design · Hard*

> [!success]- Interview answer
>
> I’d define the steady-state outcome, choose one fault and bound the experiment by traffic, time and abort thresholds. Start with controlled test accounts and simulated dependencies in an isolated environment. Measure deadlines, retries, pool usage and durable effects. Remove the fault and confirm recovery without manually resetting the system. Any live experiment requires its own operational authorization and safeguards.

> [!example]- Reasoning and worked example
>
> A payment dependency normally takes 100 ms. Inject two seconds of delay against a 600 ms checkout budget. Expect a bounded pending or timeout response, no duplicate charge and preserved capacity for unrelated requests. Then simulate a successful capture with a lost response. Restore the provider and confirm that reconciliation produces one order and one ledger effect.

> [!question]- Interviewer follow-ups
>
> **Which signal should abort the experiment?** Unexpected impact outside the test cohort, runaway retries or an invariant breach should stop the run.
>
> **Why test recovery separately?** Queues, stale connections and open circuits can keep the system unhealthy after the dependency recovers.
>
> **How would you compare the candidate fairly?** Run equivalent traffic and faults against a known baseline and compare business outcomes as well as latency.

> [!hint]- Quick revision
>
> Specify steady state, one bounded fault, stop conditions and observable recovery.
>
> **Search terms** · resilience test fault injection degradation timeout retries recovery
>
> [Reference](https://sre.google/sre-book/addressing-cascading-failures/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-044](<07 - DevOps, CI-CD and Engineering Practices Verification and recovery.md#devops-044>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)
