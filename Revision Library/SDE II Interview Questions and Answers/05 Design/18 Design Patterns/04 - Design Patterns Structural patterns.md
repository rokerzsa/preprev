# Design Patterns · Structural patterns

[Design Patterns interview index](<00 - Design Patterns Interview Index.md>)

[Rank 6 · PAT-023](#pat-023) · [Rank 13 · PAT-024](#pat-024) · [Rank 19 · PAT-025](#pat-025) · [Rank 22 · PAT-026](#pat-026) · [Rank 26 · PAT-027](#pat-027) · [Rank 30 · PAT-028](#pat-028) · [Rank 34 · PAT-029](#pat-029) · [Rank 44 · PAT-030](#pat-030)

## PAT-023

Two payment vendors expose incompatible APIs. Where do Adapter, Decorator, Proxy and Facade fit?

*Rank 6 · Structural patterns · Compare · Medium*

> [!success]- Interview answer
>
> An Adapter translates each vendor’s interface into our charge contract. A Decorator keeps that interface and adds behavior such as timing. A Proxy controls access to the real object, for example by authorizing the caller. A Facade exposes a simpler checkout operation across payment, orders and receipts. I’d choose each by the caller’s problem even when two wrappers look alike.

> [!example]- Reasoning and worked example
>
> A mobile client calls a checkout facade. An authorization proxy checks the merchant. A timing decorator records the provider call. Vendor A’s adapter converts paise into a decimal amount, while B’s sends minor units unchanged. Both translate accepted-but-unconfirmed into pending.

> [!question]- Interviewer follow-ups
>
> **Could a single wrapper do two jobs?** Yes, if they change together. State both responsibilities clearly.
>
> **Where would you retry?** Around a retry-safe operation with a stable attempt key and bounded budget.
>
> **What should never leak through the adapter?** Provider-specific codes whose meaning would force every caller to know the SDK.

> [!hint]- Quick revision
>
> Translate an interface, add behavior, control access or simplify a subsystem.
>
> **Search terms** · Adapter Decorator Proxy Facade vendor integration
>
> [Reference](https://refactoring.guru/design-patterns/adapter) · [Adapter walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.06 - Design Pattern and System Design - Adapter.md>)
>
> [Related question PAT-008](<02 - Design Patterns Behavior selection.md#pat-008>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-024

How do you add metrics, retries and logging without changing a payment client? Does wrapper order matter?

*Rank 13 · Structural patterns · Trace · Medium*

> [!success]- Interview answer
>
> I’d wrap the client in decorators that expose the same operation. A timer outside retries observes a logical request including backoff. A timer inside retries observes each attempt. I’d label them separately, redact sensitive logging and retry only eligible failures with the same operation identity.

> [!example]- Reasoning and worked example
>
> ~~~java
> import java.util.function.BooleanSupplier;
> class Attempts {
>     static BooleanSupplier retry(BooleanSupplier call) {
>         return () -> call.getAsBoolean() || call.getAsBoolean();
>     }
>     static BooleanSupplier count(BooleanSupplier call, int[] seen) {
>         return () -> { seen[0]++; return call.getAsBoolean(); };
>     }
>     public static void main(String[] args) {
>         int[] calls = {0}, logical = {0}, attempts = {0};
>         BooleanSupplier provider = () -> ++calls[0] == 2;
>         var client = count(retry(count(provider, attempts)), logical);
>         assert client.getAsBoolean();
>         assert logical[0] == 1 && attempts[0] == 2;
>     }
> }
> ~~~
>
> The fake operation returns false once and then succeeds. The outer counter records one logical request, while the inner counter records both attempts. Here false means a known retryable outcome. A payment timeout with an uncertain outcome requires reconciliation before another submission.

> [!question]- Interviewer follow-ups
>
> **What if both the SDK and wrapper retry three times?** Three attempts per layer can multiply to nine. Assign one retry owner.
>
> **Why use a decorator instead of inheritance?** Wrappers can be assembled independently for each client.
>
> **How do you test exception paths?** Make a fake throw and ensure timing completes in a finally block.

> [!hint]- Quick revision
>
> Read the wrapper order from the outside in. Count requests separately from attempts.
>
> **Search terms** · Decorator wrapper retry metrics ordering
>
> [Reference](https://refactoring.guru/design-patterns/decorator) · [Decorator walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.09 - Design Pattern and System Design - Decorator.md>)
>
> [Related question PAT-023](<04 - Design Patterns Structural patterns.md#pat-023>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-025

A proxy checks permissions and caches reports. Where can it leak data or bypass checks?

*Rank 19 · Structural patterns · Evaluate · Hard*

> [!success]- Interview answer
>
> A protection proxy can check access before delegating, but every path must pass through that boundary. I’d authorize each request before returning a cached report and include all response-changing scopes in the key. Hide the raw client where practical and enforce permissions at the actual resource as well.

> [!example]- Reasoning and worked example
>
> An administrator loads payroll report 7. A cache outside the authorization proxy stores it under just the report ID. A second caller can hit that cache without entering the proxy. Move authorization ahead of lookup and partition cached results by tenant, visibility and report version. Test both cold and warm requests.

> [!question]- Interviewer follow-ups
>
> **What happens after permissions change?** Recheck current access and invalidate or version any permission-dependent projections.
>
> **Can an internal helper bypass the proxy?** Yes, if it holds a direct target reference. Test the wiring and constrain access.
>
> **Where would you record denied requests?** At the enforcement boundary without logging report contents.

> [!hint]- Quick revision
>
> Trace the warm path as carefully as the cold path. Check for alternate entry points.
>
> **Search terms** · Proxy authorization cache isolation bypass
>
> [Reference](https://refactoring.guru/design-patterns/proxy) · [Proxy walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.12 - Design Pattern and System Design - Proxy.md>)
>
> [Related question PAT-023](<04 - Design Patterns Structural patterns.md#pat-023>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-026

How would you model files and directories so a client can calculate total size uniformly?

*Rank 22 · Structural patterns · Design · Medium*

> [!success]- Interview answer
>
> Composite gives leaves and containers a common read operation. A file returns its own byte count. A directory delegates to its children and combines the results. I’d keep child management on directories so files never need to pretend they support adding children. Define how links and shared nodes affect counting before recursing.

> [!example]- Reasoning and worked example
>
> ~~~java
> import java.util.List;
> class TreeSize {
>     sealed interface Node permits File, Directory { long size(); }
>     record File(long size) implements Node {
>         File { if (size < 0) throw new IllegalArgumentException(); }
>     }
>     record Directory(List<Node> children) implements Node {
>         Directory { children = List.copyOf(children); }
>         public long size() {
>             return children.stream().mapToLong(Node::size).reduce(0L, Math::addExact);
>         }
>     }
>     public static void main(String[] args) {
>         Node tree = new Directory(List.of(new File(3),
>             new Directory(List.of(new File(5)))));
>         assert tree.size() == 8;
>         assert new Directory(List.of()).size() == 0;
>     }
> }
> ~~~
>
> The root contains a three-byte file and a directory with a five-byte file. The same size call works on every node. This model assumes an immutable tree and counts every entry. For a real filesystem I’d specify whether to follow symbolic links and whether to count shared storage twice.

> [!question]- Interviewer follow-ups
>
> **What if the tree is extremely deep?** Use an explicit stack to avoid exhausting the call stack.
>
> **How do you avoid cycles in a graph?** Track active identities along the traversal and define a policy for revisits.
>
> **Would you cache directory totals?** Only with immutable nodes or a dependable invalidation mechanism.

> [!hint]- Quick revision
>
> Share the read operation, keep mutation on containers and state the tree assumptions.
>
> **Search terms** · Composite file directory recursion tree
>
> [Reference](https://refactoring.guru/design-patterns/composite) · [Composite walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.08 - Design Pattern and System Design - Composite.md>)
>
> [Related question PAT-002](<01 - Design Patterns Design principles.md#pat-002>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-027

When does a Facade simplify an API and when does it become a god object?

*Rank 26 · Structural patterns · Compare · Medium*

> [!success]- Interview answer
>
> A Facade gives clients a small use-case-oriented API over several collaborators. It can own sequencing and translate subsystem outcomes into a meaningful result. It becomes a problem when pricing rules, persistence details and vendor protocols all accumulate there. I’d check whether those policies can evolve without editing the entry point.

> [!example]- Reasoning and worked example
>
> A travel facade offers reserveTrip. Flight succeeds and hotel times out. The facade returns a pending reservation with a reference and schedules reconciliation through the workflow. Fare calculation stays with the flight component and hotel status translation stays with the hotel adapter.

> [!question]- Interviewer follow-ups
>
> **Does a facade imply one transaction?** No. Separate providers can have independent outcomes.
>
> **Can advanced users reach subsystems?** Yes, if the API permits it and no invariant depends on exclusive entry through the facade.
>
> **Why not expose one method per subsystem operation?** That leaves clients coordinating the original complexity.

> [!hint]- Quick revision
>
> Simplify a use case while keeping specialized policies with their owners.
>
> **Search terms** · Facade orchestration subsystem workflow god object
>
> [Reference](https://refactoring.guru/design-patterns/facade) · [Facade walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.10 - Design Pattern and System Design - Facade.md>)
>
> [Related question PAT-003](<01 - Design Patterns Design principles.md#pat-003>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-028

How would you vary notification types and delivery channels independently? Is this Bridge or Adapter?

*Rank 30 · Structural patterns · Compare · Medium*

> [!success]- Interview answer
>
> Bridge separates a high-level abstraction from an implementation dimension so each can evolve independently. I’d let an alert type decide what to say and delegate delivery to a channel. An Adapter instead translates an existing incompatible provider API into that channel contract. The same design can use both for different reasons.

> [!example]- Reasoning and worked example
>
> Three alert types and four channels could produce twelve paired subclasses. With composition I can implement three alert policies and four channels, then wire supported combinations. A legacy SMS SDK gets one channel adapter. Adding a fifth channel leaves the alert policies unchanged if their contract still fits.

> [!question]- Interviewer follow-ups
>
> **Is this just Strategy?** The channel may act as a strategy. Bridge emphasizes two independently evolving hierarchies.
>
> **What if an SMS has a strict length limit?** Model channel capabilities and reject unsupported combinations or supply a suitable rendering.
>
> **When is this excessive?** A single notification format and a stable channel can use a direct call.

> [!hint]- Quick revision
>
> Bridge separates two planned dimensions. Adapter translates an existing boundary.
>
> **Search terms** · Bridge Adapter alert channel composition
>
> [Reference](https://refactoring.guru/design-patterns/bridge) · [Bridge walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.07 - Design Pattern and System Design - Bridge.md>)
>
> [Related question PAT-023](<04 - Design Patterns Structural patterns.md#pat-023>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-029

Millions of map markers share a few icons. How would you reduce memory and prove it helped?

*Rank 34 · Structural patterns · Evaluate · Medium*

> [!success]- Interview answer
>
> Flyweight shares immutable state that many logical objects have in common. I’d intern icon data by a complete style key while keeping coordinates, selection and per-user information on each marker. I’d measure retained heap and rendering cost before committing because a pool also consumes memory and can retain unused objects.

> [!example]- Reasoning and worked example
>
> One million markers each owning an independent 4 KiB icon would use about 4.096 GB in icon bytes. Sharing 100 icons takes 409,600 bytes for those icons plus per-marker references and pool overhead. If the graphics library already shares the underlying data, the expected savings may disappear.

> [!question]- Interviewer follow-ups
>
> **What if one marker changes color?** Select a different immutable style or supply the color as draw-time state.
>
> **How could the pool cause a leak?** Unbounded unique style keys can keep every icon reachable. Bound or evict entries.
>
> **What would you compare?** Retained byte profiles, allocation rate, frame time and visual output on the same workload.

> [!hint]- Quick revision
>
> Share immutable intrinsic data and measure the real retained bytes.
>
> **Search terms** · Flyweight intrinsic extrinsic state icon pool heap
>
> [Reference](https://refactoring.guru/design-patterns/flyweight) · [Flyweight walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.11 - Design Pattern and System Design - Flyweight.md>)
>
> [Related question PAT-020](<03 - Design Patterns Object creation.md#pat-020>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)

## PAT-030

Should a remote service look exactly like a local object to its callers?

*Rank 44 · Structural patterns · Choose · Medium*

> [!success]- Interview answer
>
> A remote proxy can hide serialization, endpoint lookup and connection management. I’d still expose that calls may be slow, time out or complete remotely after the caller stops waiting. Design coarse operations with deadlines, cancellation semantics and explicit outcome handling. A local-looking getter that silently calls a service can hide expensive work.

> [!example]- Reasoning and worked example
>
> A UI loops through 100 orders and calls a remote customer getter costing 20 ms per call. Sequentially that adds about two seconds. A batch lookup for distinct customer IDs can reduce round trips, but must report missing records and partial failures per ID.

> [!question]- Interviewer follow-ups
>
> **Why can a timeout be ambiguous?** The server may have committed before the response was lost.
>
> **Can the proxy cache automatically?** Only if the operation’s freshness, visibility and invalidation contract allow it.
>
> **How would you test a proxy?** Simulate slow replies, dropped responses and partial batch failures as well as success.

> [!hint]- Quick revision
>
> Hide transport mechanics while keeping network costs and failure outcomes visible.
>
> **Search terms** · remote Proxy RPC timeout batching N+1
>
> [Reference](https://refactoring.guru/design-patterns/proxy) · [Proxy walkthrough](<../../../Design Pattern and System Design/02 Design Patterns/02.12 - Design Pattern and System Design - Proxy.md>)
>
> [Related question PAT-025](<04 - Design Patterns Structural patterns.md#pat-025>) · [Return to ranked index](<00 - Design Patterns Interview Index.md>)
