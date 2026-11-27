# Core Java — Course Intent

[[Core Java - Start Here|← Start Here]] · [[Core Java - Overall Roadmap|Overall Roadmap]]

## Purpose

Build a concise, connected revision course for understanding Java's language, standard libraries, concurrency, and runtime well enough to use Java confidently in software engineering interviews. The library is broadly useful; Google interview preparation is the current focus, not a claim about exact questions or a particular interview runtime.

The learner already reads Java variables, methods, classes, and objects. Start from that baseline and spend time on behavior, contracts, edge cases, and the reasons behind Java's design rather than repeating introductory syntax.

## Outcomes

By working through the course and practising independently, the learner should be able to:

- Read and write interview code that respects Java's value, reference, type, and API contracts.
- Trace short snippets involving numeric conversion, boxing, strings, initialization, overload resolution, dispatch, exceptions, and stream pipelines.
- Select and use common APIs deliberately, including collections, comparators, time and numeric types, and resource handling.
- Explain the practical guarantees and limitations of shared-state concurrency, executors, futures, and virtual threads.
- Describe the path from source code to JVM execution, and reason about reachability, garbage collection, JIT compilation, and common runtime diagnostics at an interview-appropriate depth.
- Distinguish stable language/API behavior from implementation details and release-specific behavior.

These outcomes support interview coding and technical explanations. They do not replace DSA study, independent problem solving, system design, behavioral preparation, or experience-specific discussion.

## Scope and boundaries

This course owns Java language semantics, object and type behavior, common Java API contracts, exceptions and resource management, functional features and streams, concurrency, and JVM/runtime fundamentals.

The [Data Structures and Algorithm course](<../Data Structures and Algorithm/Start Here.md>) owns algorithm reasoning, data structure selection, complexity analysis, and problem-solving paths. Keep its existing Java examples for `ArrayList`, maps and sets, queues, trees, graphs, and algorithm implementations there. Link to them when a Java contract matters; do not create a parallel copy of the DSA lessons here.

The roadmap covers the Core Java areas requested, with depth guided by interview usefulness. It is not an encyclopedia of every Java SE API, a framework course, or a JVM performance-tuning manual. Streams, concurrency, virtual threads, and JVM understanding are included as a deeper Java fluency track; do not imply that every Google interview requires detailed knowledge of each.

## Learning and note style

- Begin with a clear overview and a small memory graph where relationships aid recall.
- Use concise explanations, compact Java examples, and predicted output or behavior.
- Label intentional compile errors, runtime failures, version assumptions, and cases with multiple valid concurrent outcomes.
- Ask short recall questions that require tracing, fixing, choosing, or explaining—not just naming a feature.
- Add focused notes only when a concept has useful nuance, pitfalls, contracts, or connections beyond the overview.
- Keep knowledge separate from learner attempts, timing, hints, and mastery evidence. A completed note is not evidence that the learner has mastered it.

For each substantial topic, the useful loop is: overview → predict → trace or implement → explain → revisit a recall prompt.

## Java version policy

- Use Java 21 as the default source and public API baseline. It includes stable virtual threads.
- JDK 25 is a suitable current LTS toolchain for examples. `javac --release 21` checks Java 21 source and public API compatibility; it does not verify Java 21 runtime behavior.
- When behavior depends on the executing runtime, record the actual JDK version. In particular, mark the JDK 24 change to virtual-thread monitor pinning.
- Tag later stable features and preview features with the release that introduced them. Treat preview features as optional awareness, not assumed interview tools.
- Do not assume a Google interview or online judge uses the course's baseline. Check the actual environment when one is known.

## Reference anchors

Use official specifications and API documentation to settle precise language or API questions, while keeping the course notes readable without requiring a specification-first study approach.

- [Java Language Specification, Java SE 21](https://docs.oracle.com/javase/specs/jls/se21/html/index.html)
- [Java SE 21 API documentation](https://docs.oracle.com/en/java/javase/21/docs/api/index.html)
- [Java SE 25 Stream API package guide](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/util/stream/package-summary.html)
- [Java SE 25 virtual threads guide](https://docs.oracle.com/en/java/javase/25/core/virtual-threads.html)
- [Java SE 25 JVM Guide](https://docs.oracle.com/en/java/javase/25/vm/index.html)
- [Java SE specifications index](https://docs.oracle.com/javase/specs/)
