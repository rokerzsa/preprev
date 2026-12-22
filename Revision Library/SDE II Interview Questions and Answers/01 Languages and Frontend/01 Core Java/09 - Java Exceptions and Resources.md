# Java Exceptions and Resources

[Core Java interview index](<00 - Core Java Interview Index.md>)

[Deeper lesson · Resource Ownership and Try with Resources](<../../../Core Java - Syntax and Basic Coding/03 Exceptions Resources and Core API Contracts/03.01 - Core Java - Resource Ownership and Try with Resources.md>)

[Rank 12 · JAVA-036](#java-036) · [Rank 32 · JAVA-037](#java-037) · [Rank 38 · JAVA-039](#java-039) · [Rank 49 · JAVA-038](#java-038)

## JAVA-036

How do checked and unchecked exceptions differ? Design the exception contract for a file import that can encounter invalid rows or an unreadable file.

*Rank 12 · Exceptions and resource safety · Choose · Medium*

> [!success]- Interview answer
>
> A checked exception must be caught or declared when it can escape. RuntimeException and Error families are unchecked. I’d model expected bad rows as a result with row numbers and reasons so the user can correct them together. An unreadable file prevents a complete report, so I’d propagate IOException to the job boundary. I’d make partial success explicit and avoid presenting a truncated file as a successful import.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Choose a contract that tells the caller which failures are local and which invalidate the whole operation. This example stages positive quantities in memory. It commits nothing during parsing.
>
> ~~~java
> import java.io.*;
> import java.nio.file.*;
> import java.util.*;
>
> class ImportRows {
>     record Report(List<Integer> values, List<String> errors) {}
>     static Report parse(Path file) throws IOException {
>         var values = new ArrayList<Integer>();
>         var errors = new ArrayList<String>();
>         try (var in = Files.newBufferedReader(file)) {
>             int row = 0;
>             for (String line; (line = in.readLine()) != null;) {
>                 row++;
>                 try {
>                     int n = Integer.parseInt(line.strip());
>                     if (n > 0) values.add(n);
>                     else errors.add(row + " nonpositive");
>                 } catch (NumberFormatException bad) {
>                     errors.add(row + " invalid integer");
>                 }
>             }
>         }
>         return new Report(List.copyOf(values), List.copyOf(errors));
>     }
>     public static void main(String[] args) throws IOException {
>         Path file = Files.createTempFile("rows", ".txt");
>         try {
>             Files.writeString(file, "5\nbad\n0\n");
>             System.out.println(parse(file));
>         } finally { Files.deleteIfExists(file); }
>         try { parse(file); }
>         catch (NoSuchFileException missing) { System.out.println("missing"); }
>     }
> }
> ~~~
>
> **Expected:** `Report[values=[5], errors=[2 invalid integer, 3 nonpositive]]` then `missing` on the local file system. NumberFormatException is unchecked yet recoverable here. A read failure mid-file escapes the method. A caller requiring all valid rows can reject any nonempty error list before committing.

> [!question]- Interviewer follow-ups
>
> **Why avoid catch(Exception) inside the loop?** A programming failure could be mislabeled as malformed input. Catch only the parsing failure you can explain to the user.
>
> **What if the public API cannot expose IOException?** Translate it once into a meaningful import failure, keep the original cause and include a safe job identifier. Classify retryability separately. A missing path may need correction.
>
> **What changes for millions of rows?** Stage bounded batches under an import ID, cap the detailed error sample and retain a total count. Make the staged rows visible only after the file is complete.

> [!hint]- Quick revision
>
> Expected row problems belong in the report. Abort on an incomplete read. Preserve causes and define when data becomes visible.
>
> **Search terms** · checked exceptions, unchecked exceptions, IOException, validation, row errors
>
> [Exception hierarchy](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Exception.html)
>
> [Related question JAVA-008](<03 - Java Objects and Dispatch.md#java-008>) · [Return to ranked index](<00 - Core Java Interview Index.md>)

## JAVA-037

A try-with-resources block opens A, then B. The body and both `close()` calls throw different exceptions. In what order do the resources close, and which failures reach the caller?

*Rank 32 · Exceptions and resource safety · Trace · Medium*

> [!success]- Interview answer
>
> Resources initialize left to right and close in reverse order. If the body throws, that failure remains primary. B closes first, then A, and their failures are suppressed on the body exception in that order. The caller can inspect getSuppressed. That preserves the original operation failure while retaining cleanup evidence. If the body succeeds, the first failing close becomes primary.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Predict all three paths. Each failure below uses a new exception with suppression enabled.
>
> ~~~java
> class Closing implements AutoCloseable {
>     final String name;
>     Closing(String name, boolean fail) throws Exception {
>         this.name = name;
>         if (fail) throw new Exception("open " + name);
>     }
>     public void close() throws Exception { throw new Exception("close " + name); }
>     static void run(boolean bodyFails, boolean bFails) {
>         try (var a = new Closing("A", false); var b = new Closing("B", bFails)) {
>             if (bodyFails) throw new Exception("body");
>         } catch (Exception primary) {
>             String result = primary.getMessage();
>             for (var e : primary.getSuppressed()) result += " / " + e.getMessage();
>             System.out.println(result);
>         }
>     }
>     public static void main(String[] args) {
>         run(true, false);
>         run(false, false);
>         run(false, true);
>     }
> }
> ~~~
>
> **Expected:** `body / close B / close A`, `close B / close A`, `open B / close A`. In the third run, the body never starts. Only A completed initialization, so the block has no B resource to close. A constructor acquiring several internal resources must handle its own partial failure.

> [!question]- Interviewer follow-ups
>
> **Why avoid a naive finally that closes B and then A?** If B.close throws, A may never close and the cleanup failure may obscure the body exception. Structured resource management handles both cases.
>
> **Is a suppressed exception the cause?** A cause explains why another exception was thrown. A suppressed exception records an additional failure while another was already primary. Both can be present.
>
> **What if opening A fails?** B is never attempted and the block closes neither resource.

> [!hint]- Quick revision
>
> Open A then B. Close B then A. Preserve the earliest active failure and inspect suppression.
>
> **Search terms** · try-with-resources, AutoCloseable, suppressed, close order
>
> [JLS try-with-resources](https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.20.3)
>
> [Related question JAVA-036](<09 - Java Exceptions and Resources.md#java-036>) · [Return to ranked index](<00 - Core Java Interview Index.md>)

## JAVA-039

A user, their address or their city may be absent. Write a null-safe lookup that returns an uppercase city or a default. When would you choose `Optional` here, and how do `orElse` and `orElseGet` differ?

*Rank 38 · Functional Java and streams · Code · Medium*

> [!success]- Interview answer
>
> I’d start with Optional.ofNullable(user), map through the address and city, then uppercase using Locale.ROOT for a locale-independent label. A null returned by either mapper becomes an empty Optional. I’d use orElse for a cheap constant and orElseGet for an expensive fallback because normal method arguments are evaluated even when the optional contains a value. I’d clarify whether a blank city also counts as missing.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Here blank means missing. A printed message reveals when the supplier actually runs.
>
> ~~~java
> import java.util.*;
>
> class City {
>     record Address(String city) {}
>     record User(Address address) {}
>     static String fallback() {
>         System.out.println("lookup");
>         return "UNKNOWN";
>     }
>     static String label(User u) {
>         return Optional.ofNullable(u)
>             .map(User::address).map(Address::city)
>             .map(String::strip).filter(s -> !s.isEmpty())
>             .map(s -> s.toUpperCase(Locale.ROOT))
>             .orElseGet(City::fallback);
>     }
>     public static void main(String[] args) {
>         System.out.println(label(new User(new Address(" Pune "))));
>         System.out.println(label(new User(null)));
>         System.out.println(label(null));
>         System.out.println(label(new User(new Address(null))));
>     }
> }
> ~~~
>
> **Expected:** `PUNE`, `lookup`, `UNKNOWN`, `lookup`, `UNKNOWN`, `lookup`, `UNKNOWN`. Changing the last line of the pipeline to `orElse(fallback())` prints an additional lookup before PUNE. A costly or side-effecting fallback makes that difference observable.

> [!question]- Interviewer follow-ups
>
> **What if address already returns Optional?** Use flatMap with that accessor to avoid Optional of Optional. The accessor should return an empty Optional on absence.
>
> **When would you prefer conditionals?** When a missing user, incomplete address and blank city require different actions or diagnostics. This pipeline deliberately collapses them into one outcome.
>
> **Why not call get after every map?** An empty Optional throws on get. At an API boundary use a defined default or orElseThrow with a meaningful exception if absence violates the contract.

> [!hint]- Quick revision
>
> Clarify absence. Map nullable values, flatten optional results and defer costly defaults.
>
> **Search terms** · Optional, map, flatMap, orElse, orElseGet, Locale.ROOT
>
> [Java 21 Optional](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Optional.html)
>
> [Related question JAVA-036](<09 - Java Exceptions and Resources.md#java-036>) · [Return to ranked index](<00 - Core Java Interview Index.md>)

## JAVA-038

A service catches an `IOException` and throws `new RuntimeException(e.getMessage())`. What diagnostic information is lost, and how would you translate the failure at the service boundary?

*Rank 49 · Exceptions and resource safety · Design · Medium*

> [!success]- Interview answer
>
> Passing only the message creates a new stack trace at the wrapper and loses the link to the original exception type, failing frames, causes and suppressed cleanup errors. I’d wrap the IOException as a meaningful service exception with a safe operation identifier and pass the original as the cause. I’d let one boundary responsible for the outcome record the failure, and return a stable error code without exposing file paths or input contents.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Show what a handler can recover even when the low-level message contains no useful context.
>
> ~~~java
> import java.io.IOException;
>
> class Translate {
>     static class ImportFailure extends RuntimeException {
>         ImportFailure(String job, Throwable cause) {
>             super("Import failed for " + job, cause);
>         }
>     }
>     static void read() throws IOException {
>         var failure = new IOException("read");
>         failure.addSuppressed(new IOException("close"));
>         throw failure;
>     }
>     static void run(String job) {
>         try { read(); }
>         catch (IOException e) { throw new ImportFailure(job, e); }
>     }
>     public static void main(String[] args) {
>         try { run("job-7"); }
>         catch (ImportFailure e) {
>             System.out.println(e.getMessage());
>             System.out.println(e.getCause().getClass().getSimpleName());
>             System.out.println(e.getCause().getSuppressed()[0].getMessage());
>         }
>     }
> }
> ~~~
>
> **Expected:** `Import failed for job-7`, `IOException`, `close`. The suppressed failure remains on its original owner. A real job handler can record the safe job ID and operation once, retaining diagnostic detail only in an appropriate restricted sink. Audit even nested messages for sensitive data.

> [!question]- Interviewer follow-ups
>
> **Should every layer wrap and log?** Wrap where the abstraction changes or useful context becomes available. Repeatedly logging the same failure inflates incident counts and can expose data at multiple layers.
>
> **Does wrapping imply the operation is retryable?** No. Classify the cause, consider partial writes and ensure a retry cannot duplicate effects. A missing configuration file may require intervention.
>
> **When is rethrowing better?** If the caller already understands IOException and the layer has no useful context to add, propagate it unchanged.

> [!hint]- Quick revision
>
> Preserve the Throwable, add meaningful safe context, classify the outcome and log once at the owning boundary.
>
> **Search terms** · exception wrapping, cause chain, logging, IOException
>
> [Java 21 Throwable](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Throwable.html)
>
> [Related question JAVA-037](<09 - Java Exceptions and Resources.md#java-037>) · [Return to ranked index](<00 - Core Java Interview Index.md>)
