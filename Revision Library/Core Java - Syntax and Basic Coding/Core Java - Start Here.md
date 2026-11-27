# Core Java — Start Here

This course builds practical Java understanding for software engineering interviews, with Google preparation as an initial focus. It sits beside the [Data Structures and Algorithm course](<../Data Structures and Algorithm/Start Here.md>), which remains the home for algorithms, data structure choices, and problem-solving practice.

Read [[Core Java - Course Intent]] for the purpose and boundaries, then use [[Core Java - Overall Roadmap]] to follow the sequence.

## What you will be able to do

- Write and revise interview code using Java's contracts and APIs correctly.
- Predict the result of short Java snippets, including cases involving references, overloads, exceptions, and streams.
- Explain important Java trade-offs in collections, functional code, concurrency, virtual threads, and the JVM.
- Choose when a Java feature is useful, when a simpler loop or API is clearer, and what version assumptions matter.

Java fluency supports interview performance; it does not replace algorithm practice, clear problem solving, or communication.

## How to use the course

1. Follow the roadmap in order. Each topic should begin with a compact overview and a small, focused example.
2. Before reading an explanation, predict a snippet's output or behavior. Then trace it and correct your reasoning.
3. Practise the concept in an interview-style problem where it matters. Use the DSA course for the problem-solving path and its existing Java collection examples.
4. Return to the recall prompts later. Record attempts and mistakes as practice evidence, separate from the knowledge notes.
5. Open optional deep dives when a question or mistake shows they will help.

The notes assume you can already read variables, methods, classes, and objects. They focus on what Java means and does, rather than reteaching basic syntax.

## Course map

~~~mermaid
flowchart LR
    S["Execution and language semantics"] --> T["Objects, types, and contracts"]
    T --> L["Exceptions and core libraries"]
    L --> F["Functional Java and streams"]
    F --> C["Threads and shared state"]
    C --> V["Virtual threads"]
    S --> J["JVM and diagnostics"]
    L --> I["Interview synthesis"]
    F --> I
    C --> I
    V --> I
    J --> I
~~~

## Start with

- [[Core Java - Course Intent]] — what belongs in this course and how it fits with DSA.
- [[Core Java - Overall Roadmap]] — the sequence, scope, and learning checks.
- [Data Structures and Algorithm — Start Here](<../Data Structures and Algorithm/Start Here.md>) — algorithms, structures, and problem solving in Java.

For practice, check the Java version supported by the platform you are using. A compile compatibility check does not establish which runtime version a platform uses.
