# 01 Core Java · review of bafbd61

The first ten questions emphasize collections, concurrency and object contracts. The cases ask different questions about identity, storage, atomicity and ordering. The lower-ranked material carries important coverage for Java 21. JAVA-027 explains bin coordination, JAVA-008 covers serialization through a follow-up, JAVA-026 includes the thread lifecycle, and JAVA-044 connects initialization with runtime annotations. For a role using virtual threads I would add JAVA-049 to the short route.

## Findings

### Medium · The functional-interface definition omits sealed interfaces

[JAVA-029 · rank 43 · line 236](<../../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/01 Core Java/06 - Java Streams and Functions.md#java-029>)

A sealed interface with one abstract method satisfies the stated method-count rule but cannot be a lambda target. [JLS 21 §9.8](https://docs.oracle.com/javase/specs/jls/se21/html/jls-9.html#jls-9.8) explicitly excludes sealed declarations. Add this qualification to the spoken definition and contrast a sealed single-method interface with an ordinary one.

### Low · The answer conflates dispatch with printing

[JAVA-006 · rank 24 · line 246](<../../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/01 Core Java/03 - Java Objects and Dispatch.md#java-006>)

The example’s override returns a string. The bare call in the question discards it and produces no output. The fixture prints only because it wraps the invocation in println. Lead with “B.f(Object) runs and returns B object in this example.” Then explain the wrapper’s output.

## Verification and limits

Read all 50 prompts and first responses, examined follow-up topics and checked selected full examples including the transfer, deadline, bounded queue and virtual-thread cases. The source and executable checks passed with `node maintenance/check-sde.cjs --complete --examples` on Corretto 21.0.5. These examples exercise specific schedules and do not prove progress under all interleavings.
