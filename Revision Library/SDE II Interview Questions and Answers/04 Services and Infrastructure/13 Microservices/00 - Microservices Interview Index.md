# Microservices interview index

[Master question index](<../../00.01 - Master Question Index.md>) · [All interview routes](<../../00.00 - Start Here.md>)

Use checkout as a running example. State which service owns each decision and what the caller can safely conclude after a timeout. Try the question before opening the answer. Ranks reflect study priority.

## Ranks 1 to 10

**1.** [MS-001](<01 - Microservices Boundaries and ownership.md#ms-001>) · What makes a service a microservice? When would you keep a modular monolith instead?

**2.** [MS-017](<03 - Microservices Transactions and recovery.md#ms-017>) · Checkout sent a payment request and timed out. What does the customer see, and how do you prevent a second charge?

**3.** [MS-002](<01 - Microservices Boundaries and ownership.md#ms-002>) · How would you split an e-commerce application into services? Who owns the order, payment and inventory rules?

**4.** [MS-018](<03 - Microservices Transactions and recovery.md#ms-018>) · What is a saga? Walk through an order where stock is reserved but payment is declined.

**5.** [MS-009](<02 - Microservices Contracts and communication.md#ms-009>) · When should one service call another synchronously and when should it publish an event?

**6.** [MS-019](<03 - Microservices Transactions and recovery.md#ms-019>) · How do you commit an order and publish its event reliably if the process can die between the two operations?

**7.** [MS-028](<04 - Microservices Resilience and capacity.md#ms-028>) · Three layers each allow three total attempts. How many downstream calls can one checkout cause, and where should retries live?

**8.** [MS-029](<04 - Microservices Resilience and capacity.md#ms-029>) · How does a circuit breaker differ from a timeout or a bulkhead? What happens as a dependency recovers?

**9.** [MS-003](<01 - Microservices Boundaries and ownership.md#ms-003>) · What does database per service mean? Can Orders and Payments use the same database server or update the same table?

**10.** [MS-010](<02 - Microservices Contracts and communication.md#ms-010>) · Walk a mobile request through an API gateway to a healthy service instance during a rolling deployment.

## Ranks 11 to 25

**11.** [MS-020](<03 - Microservices Transactions and recovery.md#ms-020>) · How would you make create-order idempotent when two identical requests arrive concurrently?

**12.** [MS-037](<05 - Microservices Queries and consistency.md#ms-037>) · Payment says settled but the order page says unpaid. How do you distinguish a stale cache, a delayed projection and an unresolved payment?

**13.** [MS-043](<06 - Microservices Delivery and diagnosis.md#ms-043>) · One checkout in a hundred fails only during deployments. How would you investigate and contain it?

**14.** [MS-021](<03 - Microservices Transactions and recovery.md#ms-021>) · Would you orchestrate or choreograph a saga across Orders, Inventory and Payments?

**15.** [MS-004](<01 - Microservices Boundaries and ownership.md#ms-004>) · Which capability would you extract first from a monolith, and how would you move traffic without two competing writers?

**16.** [MS-011](<02 - Microservices Contracts and communication.md#ms-011>) · Why use Kafka for checkout audit records instead of REST, a background thread or an audit table?

**17.** [MS-030](<04 - Microservices Resilience and capacity.md#ms-030>) · Traffic jumps tenfold and adding service instances makes checkout slower. What could be saturated?

**18.** [MS-022](<03 - Microservices Transactions and recovery.md#ms-022>) · When would you use a local transaction, two-phase commit or a saga for a cross-service operation?

**19.** [MS-012](<02 - Microservices Contracts and communication.md#ms-012>) · An API field must change meaning while old consumers remain live. How would you evolve the contract?

**20.** [MS-038](<05 - Microservices Queries and consistency.md#ms-038>) · How would you show one order history page when order, payment and shipment data have different owners?

**21.** [MS-031](<04 - Microservices Resilience and capacity.md#ms-031>) · Checkout has 800 milliseconds to respond. How would you divide that budget across serial calls, parallel reads and a retry?

**22.** [MS-044](<06 - Microservices Delivery and diagnosis.md#ms-044>) · How do logs, metrics and distributed traces work together when a request crosses services and a queue?

**23.** [MS-005](<01 - Microservices Boundaries and ownership.md#ms-005>) · Every release requires five teams to deploy together. Have we built a distributed monolith, and how would you fix it?

**24.** [MS-023](<03 - Microservices Transactions and recovery.md#ms-023>) · The outbox relay publishes an event and crashes before marking it sent. How do you stop duplicate fulfilment?

**25.** [MS-013](<02 - Microservices Contracts and communication.md#ms-013>) · How do service discovery, client-side load balancing and a gateway differ? What if an instance disappears?

## Ranks 26 to 50

**26.** [MS-032](<04 - Microservices Resilience and capacity.md#ms-032>) · A slow recommendations service consumes the checkout thread pool. How would you preserve ordering capacity?

**27.** [MS-039](<05 - Microservices Queries and consistency.md#ms-039>) · What is eventual consistency from the customer’s perspective? How would you offer read-your-writes after checkout?

**28.** [MS-045](<06 - Microservices Delivery and diagnosis.md#ms-045>) · How do you test that a producer change will not break independently deployed consumers?

**29.** [MS-024](<03 - Microservices Transactions and recovery.md#ms-024>) · Payment succeeded but the order failed. When do you retry confirmation, void a hold or issue a refund?

**30.** [MS-014](<02 - Microservices Contracts and communication.md#ms-014>) · The gateway authenticates the user. Why should the downstream service still authorize the request?

**31.** [MS-006](<01 - Microservices Boundaries and ownership.md#ms-006>) · When should two microservices be merged? What evidence would change your decision?

**32.** [MS-033](<04 - Microservices Resilience and capacity.md#ms-033>) · A failing dependency recovers but the backlog keeps growing. How do you drain it without another outage?

**33.** [MS-040](<05 - Microservices Queries and consistency.md#ms-040>) · Does CQRS require event sourcing or separate databases? Apply it to an order dashboard.

**34.** [MS-046](<06 - Microservices Delivery and diagnosis.md#ms-046>) · How would you roll out a database schema change while two service versions are serving requests?

**35.** [MS-025](<03 - Microservices Transactions and recovery.md#ms-025>) · A cancellation races with shipment dispatch. Which service decides what happened?

**36.** [MS-015](<02 - Microservices Contracts and communication.md#ms-015>) · One checkout makes 80 downstream item calls. How would you remove the fan-out without creating a new bottleneck?

**37.** [MS-034](<04 - Microservices Resilience and capacity.md#ms-034>) · When is a stale fallback acceptable? Compare recommendations, stock promises and payment decisions.

**38.** [MS-047](<06 - Microservices Delivery and diagnosis.md#ms-047>) · How would you deploy a risky checkout change to a small cohort and decide whether to roll it back?

**39.** [MS-041](<05 - Microservices Queries and consistency.md#ms-041>) · An order projection receives version 12 before version 11. How do you handle duplicates and gaps?

**40.** [MS-007](<01 - Microservices Boundaries and ownership.md#ms-007>) · Should teams share domain classes through a common Java library? Where would you draw the line?

**41.** [MS-026](<03 - Microservices Transactions and recovery.md#ms-026>) · A compensation keeps failing after the original request has returned. Who owns the repair and what does support see?

**42.** [MS-035](<04 - Microservices Resilience and capacity.md#ms-035>) · A service receives 1,200 requests per second and each holds a connection for 50 milliseconds. How would you size and validate the pool?

**43.** [MS-016](<02 - Microservices Contracts and communication.md#ms-016>) · When would you choose REST, gRPC or a queued command for an internal service boundary?

**44.** [MS-048](<06 - Microservices Delivery and diagnosis.md#ms-048>) · A service is running but cannot handle traffic. How should startup, readiness, liveness and draining behave?

**45.** [MS-042](<05 - Microservices Queries and consistency.md#ms-042>) · A finance report must agree with the payment ledger at a cutoff. Can it use an eventually consistent read model?

**46.** [MS-008](<01 - Microservices Boundaries and ownership.md#ms-008>) · How do you protect a new service from a legacy system whose customer model means something different?

**47.** [MS-036](<04 - Microservices Resilience and capacity.md#ms-036>) · One tenant is flooding a shared service. How would you limit damage without starving normal traffic?

**48.** [MS-049](<06 - Microservices Delivery and diagnosis.md#ms-049>) · How do you define a checkout reliability target when every individual service reports healthy metrics?

**49.** [MS-027](<03 - Microservices Transactions and recovery.md#ms-027>) · Two buyers select the last seat. How do you enforce one confirmed booking if payment arrives after a hold expires?

**50.** [MS-050](<06 - Microservices Delivery and diagnosis.md#ms-050>) · Design a checkout that survives a payment outage and a deployment rollback. What would you prove before launch?

## By topic

**Boundaries and ownership** · [MS-001](<01 - Microservices Boundaries and ownership.md#ms-001>) · [MS-002](<01 - Microservices Boundaries and ownership.md#ms-002>) · [MS-003](<01 - Microservices Boundaries and ownership.md#ms-003>) · [MS-004](<01 - Microservices Boundaries and ownership.md#ms-004>) · [MS-005](<01 - Microservices Boundaries and ownership.md#ms-005>) · [MS-006](<01 - Microservices Boundaries and ownership.md#ms-006>) · [MS-007](<01 - Microservices Boundaries and ownership.md#ms-007>) · [MS-008](<01 - Microservices Boundaries and ownership.md#ms-008>)

**Transactions and recovery** · [MS-017](<03 - Microservices Transactions and recovery.md#ms-017>) · [MS-018](<03 - Microservices Transactions and recovery.md#ms-018>) · [MS-019](<03 - Microservices Transactions and recovery.md#ms-019>) · [MS-020](<03 - Microservices Transactions and recovery.md#ms-020>) · [MS-021](<03 - Microservices Transactions and recovery.md#ms-021>) · [MS-022](<03 - Microservices Transactions and recovery.md#ms-022>) · [MS-023](<03 - Microservices Transactions and recovery.md#ms-023>) · [MS-024](<03 - Microservices Transactions and recovery.md#ms-024>) · [MS-025](<03 - Microservices Transactions and recovery.md#ms-025>) · [MS-026](<03 - Microservices Transactions and recovery.md#ms-026>) · [MS-027](<03 - Microservices Transactions and recovery.md#ms-027>)

**Contracts and communication** · [MS-009](<02 - Microservices Contracts and communication.md#ms-009>) · [MS-010](<02 - Microservices Contracts and communication.md#ms-010>) · [MS-011](<02 - Microservices Contracts and communication.md#ms-011>) · [MS-012](<02 - Microservices Contracts and communication.md#ms-012>) · [MS-013](<02 - Microservices Contracts and communication.md#ms-013>) · [MS-014](<02 - Microservices Contracts and communication.md#ms-014>) · [MS-015](<02 - Microservices Contracts and communication.md#ms-015>) · [MS-016](<02 - Microservices Contracts and communication.md#ms-016>)

**Resilience and capacity** · [MS-028](<04 - Microservices Resilience and capacity.md#ms-028>) · [MS-029](<04 - Microservices Resilience and capacity.md#ms-029>) · [MS-030](<04 - Microservices Resilience and capacity.md#ms-030>) · [MS-031](<04 - Microservices Resilience and capacity.md#ms-031>) · [MS-032](<04 - Microservices Resilience and capacity.md#ms-032>) · [MS-033](<04 - Microservices Resilience and capacity.md#ms-033>) · [MS-034](<04 - Microservices Resilience and capacity.md#ms-034>) · [MS-035](<04 - Microservices Resilience and capacity.md#ms-035>) · [MS-036](<04 - Microservices Resilience and capacity.md#ms-036>)

**Queries and consistency** · [MS-037](<05 - Microservices Queries and consistency.md#ms-037>) · [MS-038](<05 - Microservices Queries and consistency.md#ms-038>) · [MS-039](<05 - Microservices Queries and consistency.md#ms-039>) · [MS-040](<05 - Microservices Queries and consistency.md#ms-040>) · [MS-041](<05 - Microservices Queries and consistency.md#ms-041>) · [MS-042](<05 - Microservices Queries and consistency.md#ms-042>)

**Delivery and diagnosis** · [MS-043](<06 - Microservices Delivery and diagnosis.md#ms-043>) · [MS-044](<06 - Microservices Delivery and diagnosis.md#ms-044>) · [MS-045](<06 - Microservices Delivery and diagnosis.md#ms-045>) · [MS-046](<06 - Microservices Delivery and diagnosis.md#ms-046>) · [MS-047](<06 - Microservices Delivery and diagnosis.md#ms-047>) · [MS-048](<06 - Microservices Delivery and diagnosis.md#ms-048>) · [MS-049](<06 - Microservices Delivery and diagnosis.md#ms-049>) · [MS-050](<06 - Microservices Delivery and diagnosis.md#ms-050>)

## By exercise

**Choose** · [MS-001](<01 - Microservices Boundaries and ownership.md#ms-001>) · [MS-009](<02 - Microservices Contracts and communication.md#ms-009>) · [MS-011](<02 - Microservices Contracts and communication.md#ms-011>) · [MS-006](<01 - Microservices Boundaries and ownership.md#ms-006>) · [MS-034](<04 - Microservices Resilience and capacity.md#ms-034>)

**Diagnose** · [MS-017](<03 - Microservices Transactions and recovery.md#ms-017>) · [MS-019](<03 - Microservices Transactions and recovery.md#ms-019>) · [MS-037](<05 - Microservices Queries and consistency.md#ms-037>) · [MS-043](<06 - Microservices Delivery and diagnosis.md#ms-043>) · [MS-030](<04 - Microservices Resilience and capacity.md#ms-030>) · [MS-005](<01 - Microservices Boundaries and ownership.md#ms-005>) · [MS-024](<03 - Microservices Transactions and recovery.md#ms-024>) · [MS-033](<04 - Microservices Resilience and capacity.md#ms-033>) · [MS-015](<02 - Microservices Contracts and communication.md#ms-015>) · [MS-026](<03 - Microservices Transactions and recovery.md#ms-026>) · [MS-048](<06 - Microservices Delivery and diagnosis.md#ms-048>)

**Design** · [MS-002](<01 - Microservices Boundaries and ownership.md#ms-002>) · [MS-020](<03 - Microservices Transactions and recovery.md#ms-020>) · [MS-004](<01 - Microservices Boundaries and ownership.md#ms-004>) · [MS-012](<02 - Microservices Contracts and communication.md#ms-012>) · [MS-038](<05 - Microservices Queries and consistency.md#ms-038>) · [MS-032](<04 - Microservices Resilience and capacity.md#ms-032>) · [MS-045](<06 - Microservices Delivery and diagnosis.md#ms-045>) · [MS-014](<02 - Microservices Contracts and communication.md#ms-014>) · [MS-025](<03 - Microservices Transactions and recovery.md#ms-025>) · [MS-047](<06 - Microservices Delivery and diagnosis.md#ms-047>) · [MS-007](<01 - Microservices Boundaries and ownership.md#ms-007>) · [MS-042](<05 - Microservices Queries and consistency.md#ms-042>) · [MS-036](<04 - Microservices Resilience and capacity.md#ms-036>) · [MS-049](<06 - Microservices Delivery and diagnosis.md#ms-049>) · [MS-050](<06 - Microservices Delivery and diagnosis.md#ms-050>)

**Trace** · [MS-018](<03 - Microservices Transactions and recovery.md#ms-018>) · [MS-028](<04 - Microservices Resilience and capacity.md#ms-028>) · [MS-010](<02 - Microservices Contracts and communication.md#ms-010>) · [MS-031](<04 - Microservices Resilience and capacity.md#ms-031>) · [MS-023](<03 - Microservices Transactions and recovery.md#ms-023>) · [MS-046](<06 - Microservices Delivery and diagnosis.md#ms-046>) · [MS-041](<05 - Microservices Queries and consistency.md#ms-041>) · [MS-035](<04 - Microservices Resilience and capacity.md#ms-035>) · [MS-008](<01 - Microservices Boundaries and ownership.md#ms-008>) · [MS-027](<03 - Microservices Transactions and recovery.md#ms-027>)

**Compare** · [MS-029](<04 - Microservices Resilience and capacity.md#ms-029>) · [MS-021](<03 - Microservices Transactions and recovery.md#ms-021>) · [MS-022](<03 - Microservices Transactions and recovery.md#ms-022>) · [MS-013](<02 - Microservices Contracts and communication.md#ms-013>) · [MS-040](<05 - Microservices Queries and consistency.md#ms-040>) · [MS-016](<02 - Microservices Contracts and communication.md#ms-016>)

**Explain** · [MS-003](<01 - Microservices Boundaries and ownership.md#ms-003>) · [MS-044](<06 - Microservices Delivery and diagnosis.md#ms-044>) · [MS-039](<05 - Microservices Queries and consistency.md#ms-039>)
