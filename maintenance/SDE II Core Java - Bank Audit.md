# Core Java bank audit

[Study index](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/01 Core Java/00 - Core Java Interview Index.md>) · [Coverage decisions](<SDE II Core Java - Coverage Review.md>) · [Prompt-only ranking and evidence](<SDE II Core Java - Ranked Questions.md#ranking-notes>) · [Delivery tracker](<SDE II Interview Revision - Progress.md>)

## Scope and decision log

- All 50 IDs have one ranked prompt and one authoritative worked answer. Ten topic notes group the answers. The topic metadata remains authoritative when a question also belongs to a second subject. For example, JAVA-003 opens alongside the hashing examples and appears under object contracts in the topic index.
- The candidate reports in the ranking notes are qualitative evidence. The order reflects recurrence, prerequisites, transferable skills and the supplied sample. No company frequency percentages were inferred.
- JAVA-031 now makes the shared deadline explicit. JAVA-023 specifies a single publication and read order. JAVA-026 supplies monitor ownership. JAVA-044 names a fresh JVM and uses one class loader. JAVA-050 separates changing contents from reassignment.
- The related questions deliberately test different decisions. JAVA-014 traces table mechanics, JAVA-003 defines identity, JAVA-027 repairs a race, JAVA-012 selects a collection and JAVA-010 diagnoses bulk insert stalls. JAVA-031 tests a shared deadline, JAVA-034 tests dependency composition and JAVA-035 tests ownership of cancellation.
- Further checks cover composition and inheritance in JAVA-009, serialization in JAVA-008, thread lifecycle in JAVA-026 and annotation discovery in JAVA-044. The examples distinguish Java 21 behavior from implementation choices where relevant. Primary references are attached to the individual revision cues.

## Reproduce locally

Run from the repository root. Use a JDK 21 toolchain, Node and the installed website dependencies.

~~~text
node maintenance/check-sde.cjs --complete --examples
cd website
npm test
npm run build
cd ..
node maintenance/check-sde.cjs --complete --rendered
~~~

Use `--write` to refresh directories, return links and derived indexes after editing. A normal check detects drift. Omit `SDE_FROM_RANK` for a full run. The release checks use javac on Java 21 with release settings, so they demonstrate compilation compatibility. The payment alternative runs on Java 21. There was no separate Java 17 runtime test.

## Evidence and boundaries

- The full suite exercises 46 executable snippets and compares exact console lines. It rejects final method overriding, incompatible list bounds, competing defaults, lambda reassignment, erased overloads and reassignment of a final field. It also checks the migration sample against releases 8 and 17.
- JAVA-010, JAVA-041, JAVA-042 and JAVA-043 are reasoning exercises with controlled or simulated evidence. They make no claim of production profiling. The concurrent tests exercise selected interleavings. The accompanying answers explain the required invariants.
- [Reviewed prompt hashes](<sde-java-review.json>) are keyed by permanent ID. The temporary key mapping is local to the verifier. Rank changes preserve identity. The existing website extractor and renderer must agree with the prompt and reject missing boundaries, duplication, truncation or added answer text. Never regenerate review hashes to work around an unexplained mismatch.
- All answer panels use folded callouts. The HTML checks cover the static site and the source checks cover Markdown. A native Obsidian interaction check and a mobile device review remain on the project-wide checklist. Public deployment and live practice registration are outside this local run.
