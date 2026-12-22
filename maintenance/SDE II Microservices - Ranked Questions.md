# Microservices — 50 ranked SDE II interview questions

[Coverage review](<SDE II Microservices - Coverage Review.md>) · [Ranking notes](#ranking-notes)

Use checkout as a running example. State which service owns each decision and what the caller can safely conclude after a timeout. IDs stay fixed across rank changes.

## Ranks 1 to 10

### MS-001

**1.** What makes a service a microservice? When would you keep a modular monolith instead?

*Boundaries and ownership · Choose · Easy*

### MS-017

**2.** Checkout sent a payment request and timed out. What does the customer see, and how do you prevent a second charge?

*Transactions and recovery · Diagnose · Hard*

### MS-002

**3.** How would you split an e-commerce application into services? Who owns the order, payment and inventory rules?

*Boundaries and ownership · Design · Easy*

### MS-018

**4.** What is a saga? Walk through an order where stock is reserved but payment is declined.

*Transactions and recovery · Trace · Medium*

### MS-009

**5.** When should one service call another synchronously and when should it publish an event?

*Contracts and communication · Choose · Easy*

### MS-019

**6.** How do you commit an order and publish its event reliably if the process can die between the two operations?

*Transactions and recovery · Diagnose · Medium*

### MS-028

**7.** Three layers each allow three total attempts. How many downstream calls can one checkout cause, and where should retries live?

*Resilience and capacity · Trace · Medium*

### MS-029

**8.** How does a circuit breaker differ from a timeout or a bulkhead? What happens as a dependency recovers?

*Resilience and capacity · Compare · Medium*

### MS-003

**9.** What does database per service mean? Can Orders and Payments use the same database server or update the same table?

*Boundaries and ownership · Explain · Easy*

### MS-010

**10.** Walk a mobile request through an API gateway to a healthy service instance during a rolling deployment.

*Contracts and communication · Trace · Easy*

## Ranks 11 to 20

### MS-020

**11.** How would you make create-order idempotent when two identical requests arrive concurrently?

*Transactions and recovery · Design · Hard*

### MS-037

**12.** Payment says settled but the order page says unpaid. How do you distinguish a stale cache, a delayed projection and an unresolved payment?

*Queries and consistency · Diagnose · Medium*

### MS-043

**13.** One checkout in a hundred fails only during deployments. How would you investigate and contain it?

*Delivery and diagnosis · Diagnose · Hard*

### MS-021

**14.** Would you orchestrate or choreograph a saga across Orders, Inventory and Payments?

*Transactions and recovery · Compare · Medium*

### MS-004

**15.** Which capability would you extract first from a monolith, and how would you move traffic without two competing writers?

*Boundaries and ownership · Design · Hard*

### MS-011

**16.** Why use Kafka for checkout audit records instead of REST, a background thread or an audit table?

*Contracts and communication · Choose · Medium*

### MS-030

**17.** Traffic jumps tenfold and adding service instances makes checkout slower. What could be saturated?

*Resilience and capacity · Diagnose · Medium*

### MS-022

**18.** When would you use a local transaction, two-phase commit or a saga for a cross-service operation?

*Transactions and recovery · Compare · Hard*

### MS-012

**19.** An API field must change meaning while old consumers remain live. How would you evolve the contract?

*Contracts and communication · Design · Medium*

### MS-038

**20.** How would you show one order history page when order, payment and shipment data have different owners?

*Queries and consistency · Design · Medium*

## Ranks 21 to 30

### MS-031

**21.** Checkout has 800 milliseconds to respond. How would you divide that budget across serial calls, parallel reads and a retry?

*Resilience and capacity · Trace · Medium*

### MS-044

**22.** How do logs, metrics and distributed traces work together when a request crosses services and a queue?

*Delivery and diagnosis · Explain · Easy*

### MS-005

**23.** Every release requires five teams to deploy together. Have we built a distributed monolith, and how would you fix it?

*Boundaries and ownership · Diagnose · Medium*

### MS-023

**24.** The outbox relay publishes an event and crashes before marking it sent. How do you stop duplicate fulfilment?

*Transactions and recovery · Trace · Medium*

### MS-013

**25.** How do service discovery, client-side load balancing and a gateway differ? What if an instance disappears?

*Contracts and communication · Compare · Easy*

### MS-032

**26.** A slow recommendations service consumes the checkout thread pool. How would you preserve ordering capacity?

*Resilience and capacity · Design · Medium*

### MS-039

**27.** What is eventual consistency from the customer’s perspective? How would you offer read-your-writes after checkout?

*Queries and consistency · Explain · Medium*

### MS-045

**28.** How do you test that a producer change will not break independently deployed consumers?

*Delivery and diagnosis · Design · Medium*

### MS-024

**29.** Payment succeeded but the order failed. When do you retry confirmation, void a hold or issue a refund?

*Transactions and recovery · Diagnose · Hard*

### MS-014

**30.** The gateway authenticates the user. Why should the downstream service still authorize the request?

*Contracts and communication · Design · Medium*

## Ranks 31 to 40

### MS-006

**31.** When should two microservices be merged? What evidence would change your decision?

*Boundaries and ownership · Choose · Medium*

### MS-033

**32.** A failing dependency recovers but the backlog keeps growing. How do you drain it without another outage?

*Resilience and capacity · Diagnose · Medium*

### MS-040

**33.** Does CQRS require event sourcing or separate databases? Apply it to an order dashboard.

*Queries and consistency · Compare · Easy*

### MS-046

**34.** How would you roll out a database schema change while two service versions are serving requests?

*Delivery and diagnosis · Trace · Medium*

### MS-025

**35.** A cancellation races with shipment dispatch. Which service decides what happened?

*Transactions and recovery · Design · Hard*

### MS-015

**36.** One checkout makes 80 downstream item calls. How would you remove the fan-out without creating a new bottleneck?

*Contracts and communication · Diagnose · Medium*

### MS-034

**37.** When is a stale fallback acceptable? Compare recommendations, stock promises and payment decisions.

*Resilience and capacity · Choose · Medium*

### MS-047

**38.** How would you deploy a risky checkout change to a small cohort and decide whether to roll it back?

*Delivery and diagnosis · Design · Medium*

### MS-041

**39.** An order projection receives version 12 before version 11. How do you handle duplicates and gaps?

*Queries and consistency · Trace · Hard*

### MS-007

**40.** Should teams share domain classes through a common Java library? Where would you draw the line?

*Boundaries and ownership · Design · Medium*

## Ranks 41 to 50

### MS-026

**41.** A compensation keeps failing after the original request has returned. Who owns the repair and what does support see?

*Transactions and recovery · Diagnose · Medium*

### MS-035

**42.** A service receives 1,200 requests per second and each holds a connection for 50 milliseconds. How would you size and validate the pool?

*Resilience and capacity · Trace · Medium*

### MS-016

**43.** When would you choose REST, gRPC or a queued command for an internal service boundary?

*Contracts and communication · Compare · Medium*

### MS-048

**44.** A service is running but cannot handle traffic. How should startup, readiness, liveness and draining behave?

*Delivery and diagnosis · Diagnose · Medium*

### MS-042

**45.** A finance report must agree with the payment ledger at a cutoff. Can it use an eventually consistent read model?

*Queries and consistency · Design · Hard*

### MS-008

**46.** How do you protect a new service from a legacy system whose customer model means something different?

*Boundaries and ownership · Trace · Medium*

### MS-036

**47.** One tenant is flooding a shared service. How would you limit damage without starving normal traffic?

*Resilience and capacity · Design · Medium*

### MS-049

**48.** How do you define a checkout reliability target when every individual service reports healthy metrics?

*Delivery and diagnosis · Design · Medium*

### MS-027

**49.** Two buyers select the last seat. How do you enforce one confirmed booking if payment arrives after a hold expires?

*Transactions and recovery · Trace · Hard*

### MS-050

**50.** Design a checkout that survives a payment outage and a deployment rollback. What would you prove before launch?

*Delivery and diagnosis · Design · Hard*

## Ranking notes

Prioritize service ownership, failure recovery and observable customer outcomes because these decisions recur across design and incident questions. The [PeopleStrong SDE II account](https://leetcode.com/discuss/post/7483809/) and the supplied Zensar examples inform the scope. Ranks reflect editorial judgment for general SDE II practice. Public accounts cannot establish company-wide question frequencies.
