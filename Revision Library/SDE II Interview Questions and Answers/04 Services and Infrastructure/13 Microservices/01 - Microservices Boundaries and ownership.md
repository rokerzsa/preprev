# Microservices · Boundaries and ownership

[Microservices interview index](<00 - Microservices Interview Index.md>)

[Rank 1 · MS-001](#ms-001) · [Rank 3 · MS-002](#ms-002) · [Rank 9 · MS-003](#ms-003) · [Rank 15 · MS-004](#ms-004) · [Rank 23 · MS-005](#ms-005) · [Rank 31 · MS-006](#ms-006) · [Rank 40 · MS-007](#ms-007) · [Rank 46 · MS-008](#ms-008)

## MS-001

What makes a service a microservice? When would you keep a modular monolith instead?

*Rank 1 · Boundaries and ownership · Choose · Easy*

> [!success]- Interview answer
>
> I’d call a component a microservice when it owns a cohesive business capability, exposes a clear contract and can be deployed independently. The useful question is whether that independence pays for network failures, deployment overhead and cross-service coordination. For a small team still discovering the domain, I’d keep a modular monolith with explicit module interfaces and clear data ownership. I’d extract a capability once there’s evidence it needs independent releases, scaling or isolation.

> [!example]- Reasoning and worked example
>
> A team of four changes checkout and pricing together every week. Splitting them now adds a remote call to every purchase and still requires coordinated releases. Keep pricing behind a module interface. If invoice PDF generation spikes at month-end and delays checkout, a separately deployed worker consuming durable invoice requests becomes a stronger first extraction.

> [!question]- Interviewer follow-ups
>
> **Is there a maximum code size?** No. A small endpoint that must always ship with its neighbors has little deployment autonomy.
>
> **How do you keep the monolith modular?** Enforce package boundaries and test that other modules use the public interface instead of internal repositories.
>
> **What evidence would change your decision?** Measure release coordination, differing resource needs and incidents that isolation would have contained.

> [!hint]- Quick revision
>
> Start with a business capability. Pay for distribution when independent change or isolation has measurable value.
>
> **Search terms** · modular monolith, microservice, deployment autonomy
>
> [Reference](https://martinfowler.com/articles/microservices.html)
>
> [Related question MS-002](<01 - Microservices Boundaries and ownership.md#ms-002>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-002

How would you split an e-commerce application into services? Who owns the order, payment and inventory rules?

*Rank 3 · Boundaries and ownership · Design · Easy*

> [!success]- Interview answer
>
> I’d start with the decisions the business must make and the rules that must hold atomically. Orders owns the purchase lifecycle and accepted item prices. Inventory owns whether stock can be reserved without overselling. Payments owns attempts, captures and refunds. Give each capability a clear write interface. Keep rules that require a single atomic decision together and use explicit intermediate states when work crosses owners.

> [!example]- Reasoning and worked example
>
> Two shoppers request the last unit. Orders can accept both requests as pending, but Inventory conditionally reserves the unit for only one. The winning order stores the reservation ID and asks Payments to authorize the amount. Orders confirms only after verifying the required outcomes. The other customer receives an unavailable result without a payment request.

> [!question]- Interviewer follow-ups
>
> **Who changes the available quantity?** Inventory validates and performs the update. Orders requests a reservation by ID.
>
> **Why keep the accepted price on the order?** A future catalog update must not rewrite the historical purchase agreement.
>
> **Does each boundary need its own process immediately?** Start with modules when deployment independence adds little and preserve the same ownership rules.

> [!hint]- Quick revision
>
> Find the invariant, name its owner and define the contract for everyone else.
>
> **Search terms** · bounded context, business invariant, order lifecycle, stock reservation
>
> **After your attempt** · [Walk through the guarded update for the last unit](<../../../SQL and PostgreSQL Engineering/01 Building Correct Databases/01.09 - SQL and PostgreSQL Engineering - Reserving the Last Unit.md>)
>
> **After your attempt** · [Walk through the guarded update for the last unit](<../../../SQL and PostgreSQL Engineering/01 Building Correct Databases/01.09 - SQL and PostgreSQL Engineering - Reserving the Last Unit.md>)
>
> [Reference](https://martinfowler.com/articles/microservices.html)
>
> [Related question MS-001](<01 - Microservices Boundaries and ownership.md#ms-001>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-003

What does database per service mean? Can Orders and Payments use the same database server or update the same table?

*Rank 9 · Boundaries and ownership · Explain · Easy*

> [!success]- Interview answer
>
> Database per service means a service controls the persistent data behind its contract. Orders owns its tables and migrations. Payments owns its ledger and payment transitions. They can share a physical database server with separate schemas, credentials and grants if the operational trade-offs are acceptable. Allowing both to update one table couples their releases and makes it hard to enforce business rules consistently.

> [!example]- Reasoning and worked example
>
> Payments records a capture in its ledger and publishes a versioned event. Orders consumes it and updates its own payment summary. If an order page needs the freshest payment state, it can query Payments directly. Giving Orders permission to modify capture rows would bypass the ledger’s validation and reconciliation rules.

> [!question]- Interviewer follow-ups
>
> **What risk remains on a shared server?** An outage, expensive query or connection spike can affect both services. Monitor and isolate resource usage.
>
> **Can reporting join the tables?** Prefer a reporting projection or governed export. Direct production joins couple consumers to private schemas.
>
> **What if the same invariant always requires a joint write?** Revisit the boundary and consider keeping that decision under one owner.

> [!hint]- Quick revision
>
> Own writes, schema and migrations. Evaluate physical isolation separately.
>
> **Search terms** · database per service, schema ownership, shared infrastructure
>
> [Reference](https://microservices.io/patterns/data/database-per-service.html)
>
> [Related question MS-002](<01 - Microservices Boundaries and ownership.md#ms-002>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-004

Which capability would you extract first from a monolith, and how would you move traffic without two competing writers?

*Rank 15 · Boundaries and ownership · Design · Hard*

> [!success]- Interview answer
>
> I’d choose a capability with clear ownership, measurable deployment or scaling pressure and few shared writes. Put an interface around the old behavior and capture baseline outcomes. Backfill the new store while the monolith remains authoritative, replay changes and compare shadow reads. At cutover, fence the old writer, apply remaining changes through a known position and route commands to the new owner. Move gradually only where ownership partitions cleanly.

> [!example]- Reasoning and worked example
>
> Invoice generation slows checkout at month-end. Start with one merchant whose invoice numbers are independently scoped. Drain its legacy jobs, block old issuance for that merchant and verify the new service has the last issued number and existing invoice IDs. Route new work to it with stable order references. Replaying a delayed legacy job must not issue a second invoice.

> [!question]- Interviewer follow-ups
>
> **Why not dual-write both databases?** One write can fail and leave two inconsistent authorities.
>
> **Can a routing rollback alone restore the monolith?** Only if its state is current and the new writer is fenced. Otherwise reconcile new invoices first.
>
> **What if invoice numbering is global?** Move the numbering authority as a unit or retain a single allocator during migration.

> [!hint]- Quick revision
>
> Extract a cohesive capability, compare reads, fence writes and plan stateful rollback.
>
> **Search terms** · strangler fig, service extraction, single writer, migration
>
> [Reference](https://martinfowler.com/bliki/StranglerFigApplication.html)
>
> [Related question MS-001](<01 - Microservices Boundaries and ownership.md#ms-001>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-005

Every release requires five teams to deploy together. Have we built a distributed monolith, and how would you fix it?

*Rank 23 · Boundaries and ownership · Diagnose · Medium*

> [!success]- Interview answer
>
> A distributed monolith is a system with separate deployments that still behave like one tightly coupled release unit. I’d inspect recent changes, release dependencies and runtime traces before blaming the service count. Common causes include shared writable tables, breaking contract changes and a business rule split across too many synchronous calls. I’d remove one concrete coupling at a time and prove the affected services can deploy independently.

> [!example]- Reasoning and worked example
>
> Changing a shipping address requires five services to install a new shared Java record on the same day. Introduce a compatible transport field, keep old decoding behavior and move address validation behind one owner. Roll out one consumer while the others remain unchanged. If shipment and address rules always change atomically, consider moving them closer together.

> [!question]- Interviewer follow-ups
>
> **Is a shared release calendar enough evidence?** No. Teams may release together for administrative reasons. Test whether mixed versions work.
>
> **What would you measure?** Count mandatory coordinated deployments, cross-team changes and failures caused by version mismatch.
>
> **Would switching to events solve it?** Consumers can still depend on a breaking event schema or a rigid sequence of changes.

> [!hint]- Quick revision
>
> Identify the change that forces coordination. Remove the coupling and demonstrate a mixed-version release.
>
> **Search terms** · distributed monolith, change coupling, deployment autonomy
>
> [Reference](https://martinfowler.com/articles/microservices.html)
>
> [Related question MS-004](<01 - Microservices Boundaries and ownership.md#ms-004>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-006

When should two microservices be merged? What evidence would change your decision?

*Rank 31 · Boundaries and ownership · Choose · Medium*

> [!success]- Interview answer
>
> I’d consider merging services when the same team changes them together, every operation crosses the boundary and a core business rule keeps breaking because it is split. I’d look at change history, call graphs, deployment dependencies and recovery incidents. If a smaller contract or a batch operation fixes the pain, keep the boundary. If one owner must make an atomic decision, a single deployable with separate internal modules may be simpler.

> [!example]- Reasoning and worked example
>
> A coupon service and a redemption-counter service always deploy together. Checking the final eligible redemption and recording it require one atomic decision. Move both under the coupon owner with a single guarded update. Keep campaign analytics independent because it can consume redemption events later.

> [!question]- Interviewer follow-ups
>
> **Does high traffic alone justify merging?** A chatty interface may just need a coarser operation.
>
> **What argues against a merge?** Different security boundaries, availability targets or scaling patterns can justify independent deployment.
>
> **How would you verify the change?** Compare latency, coordinated releases and oversubscription incidents while checking the remaining consumers.

> [!hint]- Quick revision
>
> Merge around inseparable decisions after ruling out a poor interface.
>
> **Search terms** · service consolidation, cohesion, coupling, atomic invariant
>
> [Reference](https://martinfowler.com/articles/microservices.html)
>
> [Related question MS-005](<01 - Microservices Boundaries and ownership.md#ms-005>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-007

Should teams share domain classes through a common Java library? Where would you draw the line?

*Rank 40 · Boundaries and ownership · Design · Medium*

> [!success]- Interview answer
>
> I’d share stable infrastructure utilities where reuse reduces operational errors, such as tracing adapters. I’d keep each service’s domain model local because the same business noun can mean different things to different owners. For public contracts, publish a versioned schema or optional generated client, test compatibility and let consumers upgrade independently. A shared library becomes a liability if every business change forces a coordinated release.

> [!example]- Reasoning and worked example
>
> Orders needs the accepted price and order lifecycle. Shipping needs the delivery destination and parcel dimensions. Sharing one Java Order entity exposes persistence annotations and unrelated fields to both teams. Instead publish a ShipmentRequested contract and map it into Shipping’s local model. A catalog price change then has no reason to redeploy Shipping.

> [!question]- Interviewer follow-ups
>
> **Are Java records safe to share?** Their immutability helps local modeling, but changing components or wire meaning can still break consumers.
>
> **Where should validation live?** Shared syntax checks can help. The owner must enforce the current business invariant.
>
> **How would you detect excessive coupling?** Track how often a library change forces multiple services to rebuild and release together.

> [!hint]- Quick revision
>
> Share stable mechanics and explicit contracts. Keep business meaning with its owner.
>
> **Search terms** · Java records, shared library, domain coupling, DTO
>
> [Reference](https://martinfowler.com/articles/microservices.html)
>
> [Related question MS-005](<01 - Microservices Boundaries and ownership.md#ms-005>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-008

How do you protect a new service from a legacy system whose customer model means something different?

*Rank 46 · Boundaries and ownership · Trace · Medium*

> [!success]- Interview answer
>
> I’d introduce an adapter that translates the legacy system’s identifiers, statuses and error meanings into the new service’s vocabulary. This is often called an anti-corruption layer. Keep the translation explicit and tested at the boundary. Preserve source references for reconciliation and flag ambiguous mappings instead of manufacturing a value that violates the new model.

> [!example]- Reasoning and worked example
>
> The legacy system calls a household account a customer. The new service needs an individual buyer. Household H7 contains two authorized buyers. Resolve an explicit member identifier before assigning an individual order. If the old record only says H7, retain the household reference and route it for clarification instead of choosing the first member.

> [!question]- Interviewer follow-ups
>
> **Where should this logic live?** Put the translation near the consuming boundary so legacy meanings do not spread across core business code.
>
> **How do you detect drift?** Monitor unknown source values and test mappings with representative historical and current fixtures.
>
> **What if both systems update the same field?** Assign an authoritative owner and a conflict policy before enabling synchronization.

> [!hint]- Quick revision
>
> Translate meaning at the boundary, retain lineage and surface ambiguity.
>
> **Search terms** · anti-corruption layer, legacy integration, domain mapping
>
> [Reference](https://learn.microsoft.com/en-us/azure/architecture/patterns/anti-corruption-layer)
>
> [Related question MS-002](<01 - Microservices Boundaries and ownership.md#ms-002>) · [Return to ranked index](<00 - Microservices Interview Index.md>)
