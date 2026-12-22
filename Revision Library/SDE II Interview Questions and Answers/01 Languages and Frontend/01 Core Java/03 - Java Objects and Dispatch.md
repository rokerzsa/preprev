# Java Objects and Dispatch

[Core Java interview index](<00 - Core Java Interview Index.md>)

[Deeper lesson · Interfaces and Method Dispatch](<../../../Core Java - Syntax and Basic Coding/02 Objects Types and Contracts/02.01 - Core Java - Interfaces and Method Dispatch.md>)

[Rank 7 · JAVA-008](#java-008) · [Rank 9 · JAVA-009](#java-009) · [Rank 13 · JAVA-004](#java-004) · [Rank 18 · JAVA-005](#java-005) · [Rank 24 · JAVA-006](#java-006) · [Rank 41 · JAVA-007](#java-007)

## JAVA-008

Design an immutable `Employee` whose constructor accepts a mutable list of mutable addresses. Would a `final` field or an unmodifiable list alone protect it?

*Rank 7 · Object contracts and dispatch · Design · Medium*

> [!success]- Interview answer
>
> I’d take a snapshot at the boundary. A final field prevents replacing the list reference, and an unmodifiable wrapper can still reflect changes to the original list. Even copying the list leaves mutable addresses shared. I’d convert each address into an immutable value, store an unmodifiable list of those values and expose only that snapshot. I’d also cover any alternative construction path, including a record’s public canonical constructor.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Look for three ways to change the employee after creation. The caller might edit the input list, mutate an address, or change something obtained through the accessor.
>
> ~~~java
> import java.util.*;
>
> class Snapshot {
>     static class Address {
>         String city;
>         Address(String city) { this.city = city; }
>     }
>     record Place(String city) {
>         Place { Objects.requireNonNull(city); }
>     }
>     record Employee(List<Place> addresses) {
>         Employee { addresses = List.copyOf(addresses); }
>         Employee(Collection<Address> raw) {
>             this(raw.stream().map(a -> new Place(a.city)).toList());
>         }
>     }
>     public static void main(String[] args) {
>         var home = new Address("Pune");
>         var raw = new ArrayList<>(List.of(home));
>         var e = new Employee(raw);
>         home.city = "Delhi";
>         raw.clear();
>         System.out.println(e.addresses().getFirst().city());
>         try { e.addresses().clear(); }
>         catch (UnsupportedOperationException expected) { System.out.println("protected"); }
>     }
> }
> ~~~
>
> **Expected:** `Pune` then `protected`. The Collection constructor converts each mutable address once. The compact constructor also accepts a mutable list of immutable Place values safely. Using Collection for the mutable input avoids two List constructors that would erase to the same signature. Snapshotting takes O(n) time and space. The caller must keep inputs stable while the copy runs.

> [!question]- Interviewer follow-ups
>
> **Is a record automatically immutable?** Its component references are final. A record containing a mutable array still needs a copy on input and output, or a different representation.
>
> **What if the fields must survive Java serialization?** A serializable record is reconstructed through its canonical constructor. Keep validation there and use serializable components. For an ordinary Serializable class, default deserialization can bypass that class’s constructor. Revalidate and defensively copy restored state or use a serialization proxy. Avoid deserializing untrusted streams.
>
> **Would transient protect an invariant?** It excludes a field from default serialization. An ordinary transient derived cache starts at its default value after restoration unless rebuilt. Derive it again from validated state.

> [!hint]- Quick revision
>
> Freeze the container and every reachable mutable value. Check every route in and out.
>
> **Search terms** · defensive copying, records, shallow immutability, serialization, transient
>
> [List.copyOf](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html) · [Record serialization](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Record.html)
>
> [Related question JAVA-003](<01 - Java Collections and Hashing.md#java-003>) · [Return to ranked index](<00 - Core Java Interview Index.md>)

## JAVA-009

When would you use an interface, an abstract class or composition? Design a notification API where email and SMS share validation but send differently.

*Rank 9 · Object contracts and dispatch · Choose · Medium*

> [!success]- Interview answer
>
> I’d give callers one notification service that validates the shared message and delegates delivery through a channel interface. Email and SMS implement that contract and own their provider details. I’d compose the service with the channel so I can replace delivery without changing validation. An abstract base class is useful if every implementation truly shares an algorithm and protected hooks. Sharing one check alone doesn’t justify tying all senders to a superclass.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Give each rule one owner. A nonblank message is universal here. A phone number or email address format belongs to the relevant channel.
>
> ~~~java
> class Notifications {
>     interface Channel { void send(String text); }
>
>     static final class Service {
>         private final Channel channel;
>         Service(Channel channel) { this.channel = channel; }
>
>         void notifyUser(String text) {
>             if (text == null || text.isBlank())
>                 throw new IllegalArgumentException("blank");
>             channel.send(text.strip());
>         }
>     }
>     public static void main(String[] args) {
>         Channel email = body -> System.out.println("email " + body);
>         Channel sms = body -> System.out.println("sms " + body);
>         new Service(email).notifyUser(" hello ");
>         new Service(sms).notifyUser("hello");
>         try { new Service(sms).notifyUser(" "); }
>         catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }
>     }
> }
> ~~~
>
> **Expected:** `email hello`, `sms hello`, `blank`. These test doubles print instead of contacting providers. The channel abstracts delivery. The private collaborator and the validation boundary encapsulate the workflow. Calling send reaches different implementations through polymorphism. Service has a Channel through composition. A push sender can be another implementation without modifying Service.

> [!question]- Interviewer follow-ups
>
> **Show the inheritance alternative.** A base Sender could expose a final send method that validates and invokes a protected abstract deliver. EmailSender and SmsSender inherit the sequence and override deliver. Choose that when the invariant must belong to every subtype and the shared lifecycle is stable.
>
> **Can a caller bypass this wrapper?** Yes, if given direct access to a Channel. Keep providers internal and expose only the validated service at the module boundary.
>
> **What changes if SMS is queued?** Specify whether success means accepted or delivered. Return a receipt and track delivery separately if these outcomes differ. A shared interface is useful only when callers can rely on its semantics.

> [!hint]- Quick revision
>
> Name the common rule, the varying behavior and the guarantee a caller can depend on.
>
> **Search terms** · abstraction, encapsulation, polymorphism, inheritance, composition, strategy
>
> [JLS interfaces](https://docs.oracle.com/javase/specs/jls/se21/html/jls-9.html)
>
> [Related question JAVA-006](<03 - Java Objects and Dispatch.md#java-006>) · [Return to ranked index](<00 - Core Java Interview Index.md>)

## JAVA-004

Why is `String` immutable? Explain what happens when two variables refer to the same string and one is reassigned after concatenation.

*Rank 13 · Object contracts and dispatch · Explain · Easy*

> [!success]- Interview answer
>
> A String’s characters cannot change after construction. That makes sharing literals safe and keeps equality and hashes stable when a string is used as a map key. Two variables can refer to one string. Appending text with plus-equals computes a concatenated value and reassigns just the target variable. The other reference still sees the original. I’d use equals to compare text because identity depends on how the strings were obtained.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Trace references separately from content. In particular, distinguish a constant expression from concatenation involving a non-final local.
>
> ~~~java
> class Names {
>     public static void main(String[] args) {
>         String a = "pay";
>         String b = a;
>         a += "ment";
>         String c = new String("pay");
>         System.out.println(b);
>         System.out.println(a.equals("payment"));
>         System.out.println(a == "payment");
>         System.out.println(c == b);
>         System.out.println(c.intern() == b);
>         System.out.println(("pay" + "ment") == "payment");
>     }
> }
> ~~~
>
> **Expected:** `pay`, `true`, `false`, `false`, `true`, `true`. The runtime concatenation gives a different object from the literal. Construction explicitly creates a distinct object too. Intern returns the canonical reference for equal content. The last concatenation is a compile-time string constant and is interned. These results describe observable identity. They do not require the compiler to implement plus using any particular helper class.

> [!question]- Interviewer follow-ups
>
> **Would a final reference make a StringBuilder immutable?** No. Final prevents assigning another builder to that variable. Aliases can still append to the same builder.
>
> **Should I intern every user-supplied ID?** Measure cardinality and reuse first. A large stream of unique inputs pays lookup costs for little sharing. Use content equality regardless.
>
> **When would I choose StringBuilder?** For a loop that repeatedly appends to an expanding prefix. Rebuilding every immutable prefix can copy a quadratic total number of characters. A builder amortizes growth.

> [!hint]- Quick revision
>
> Reassignment moves one reference. Equality compares text. Identity tests require a reason the references must be shared.
>
> **Search terms** · String pool, intern, reference identity, concatenation, immutability
>
> [String contract](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html) · [String concatenation](https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.18.1)
>
> [Related question JAVA-008](<03 - Java Objects and Dispatch.md#java-008>) · [Return to ranked index](<00 - Core Java Interview Index.md>)

## JAVA-005

Java passes arguments by value. If a method calls `xs.add(1)` and then assigns `xs = new ArrayList<>()`, what will the caller see in its initially empty mutable list, and why?

*Rank 18 · Object contracts and dispatch · Trace · Easy*

> [!success]- Interview answer
>
> The caller sees a list containing 1. Java copies the argument value. For a list that value is a reference, so initially the caller and parameter point to the same list. Add changes that shared object. Assigning a new list to the parameter changes only the local copy of the reference. The caller’s variable still refers to the first list. If I want the caller to adopt a replacement, I’d return it explicitly.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Draw two variables and one object on entry. Redraw only the parameter arrow on reassignment.
>
> ~~~java
> import java.util.*;
>
> class Argument {
>     static void change(List<Integer> xs, int n) {
>         xs.add(1);
>         xs = new ArrayList<>();
>         xs.add(2);
>         n++;
>         System.out.println(xs);
>     }
>     public static void main(String[] args) {
>         var original = new ArrayList<Integer>();
>         int n = 7;
>         change(original, n);
>         System.out.println(original);
>         System.out.println(n);
>     }
> }
> ~~~
>
> **Expected:** `[2]`, `[1]`, `7`. The second add targets a different object. The primitive parameter contains its own copy of 7. Neither local assignment changes a caller variable.

> [!question]- Interviewer follow-ups
>
> **Would final on xs protect the caller?** It would prevent reassigning the parameter. The first add would still compile and mutate a mutable list.
>
> **What changes with List.of()?** The first add throws UnsupportedOperationException before the local reassignment runs.
>
> **How would you avoid modifying the input?** Copy the list before the first mutation and return the new list. If elements are mutable and will be edited, decide whether to copy those too.

> [!hint]- Quick revision
>
> Copy the value on entry. Follow the reference for mutation. Move only the local arrow for assignment.
>
> **Search terms** · pass by value, alias, mutation, reassignment
>
> [JLS method invocation](https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.12.4.5)
>
> [Related question JAVA-040](<05 - Java JVM and Diagnostics.md#java-040>) · [Return to ranked index](<00 - Core Java Interview Index.md>)

## JAVA-006

Class `A` declares `f(Object)`. Class `B extends A` overrides it and overloads `f(String)`. For `A x = new B(); x.f("hi");`, which method runs and why?

*Rank 24 · Object contracts and dispatch · Trace · Medium*

> [!success]- Interview answer
>
> B’s override of `f(Object)` runs. In the example it returns `B object`. The bare call discards that value. The surrounding `println` in the demo prints it. The compiler sees an A reference, so the only applicable signature it can choose is f(Object). The String argument fits by widening. At runtime the receiver is a B, so virtual dispatch finds B’s implementation of that signature. It never reopens the overload decision. If I change only the declared receiver type to B, f(String) becomes a candidate and wins for this literal.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Can you predict a call after changing one type at a time? Write down the signature before guessing which body executes.
>
> ~~~java
> class Dispatch {
>     static class A {
>         String f(Object o) { return "A object"; }
>         static String tag() { return "A"; }
>     }
>     static class B extends A {
>         @Override String f(Object o) { return "B object"; }
>         String f(String s) { return "B string"; }
>         static String tag() { return "B"; }
>     }
>     public static void main(String[] args) {
>         A x = new B();
>         Object value = "hi";
>         System.out.println(x.f("hi"));
>         System.out.println(((B) x).f("hi"));
>         System.out.println(((B) x).f(value));
>         System.out.println(x.tag());
>     }
> }
> ~~~
>
> **Expected:** `B object`, `B string`, `B object`, `A`. The cast changes the visible methods. The Object variable then makes the String overload inapplicable. The static call demonstrates hiding. Write `A.tag()` in real code to make that decision explicit.

> [!question]- Interviewer follow-ups
>
> **What if A.f(Object) becomes final?** Declaring the same override in B fails compilation. Remove the override and the original call runs A’s body. A distinct f(String) overload remains legal.
>
> **What catches an accidental overload?** Add `@Override` to B.f(String) in the original example. Compilation fails because A has no such signature. This catches a common error when implementing equals with a narrower parameter.
>
> **What happens with null through B?** Both candidates apply. String is more specific. Add an unrelated f(Integer) and an untyped null becomes ambiguous.

> [!hint]- Quick revision
>
> Choose the signature using declared types. Dispatch that signature using the runtime receiver. Static calls use the declared type.
>
> **Search terms** · dispatch, overriding, overloading, static hiding
>
> [JLS 21 method invocation](https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.12)
>
> [Related question JAVA-003](<01 - Java Collections and Hashing.md#java-003>) · [Return to ranked index](<00 - Core Java Interview Index.md>)

## JAVA-007

Two unrelated interfaces define the same default method. A concrete class implements both and declares no override. Does it compile, and how could the class explicitly select one implementation?

*Rank 41 · Object contracts and dispatch · Trace · Medium*

> [!success]- Interview answer
>
> It fails to compile because the two unrelated interfaces contribute equally specific implementations of the same method. The class must resolve that conflict. I’d override the method publicly and delegate to the chosen direct interface with InterfaceName.super.method(). I could also supply a new implementation if neither inherited behavior satisfies the contract. I’d check both callers’ expectations because an interface cast won’t switch the chosen implementation.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Both views below refer to one object. The explicit choice lives in the class.
>
> ~~~java
> class Defaults {
>     interface Email { default String label() { return "email"; } }
>     interface Sms { default String label() { return "sms"; } }
>     static class Sender implements Email, Sms {
>         @Override public String label() { return Email.super.label(); }
>     }
>     public static void main(String[] args) {
>         var s = new Sender();
>         System.out.println(s.label());
>         System.out.println(((Sms) s).label());
>     }
> }
> ~~~
>
> **Expected:** `email` then `email`. Delete the override to reproduce the compiler error. Calling through Sms still dispatches to Sender. A type cast changes the caller’s view, whereas the qualified super call deliberately selects a default body inside the override.

> [!question]- Interviewer follow-ups
>
> **What if a concrete superclass already provides a compatible public label?** The inherited class method takes precedence over the interface defaults. An abstract superclass declaration can instead require the concrete subclass to implement the method.
>
> **What if Sms extends Email and overrides the default?** The more specific Sms implementation wins when no class method intervenes.
>
> **Should I combine both default methods?** Only if doing both is part of the contract. For a payment or notification side effect, two calls could duplicate work.

> [!hint]- Quick revision
>
> Class methods take precedence. A more specific interface can win. Resolve unrelated defaults in the class.
>
> **Search terms** · default method, diamond, Interface.super, inheritance
>
> [JLS inherited methods](https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.4.8.4)
>
> [Related question JAVA-006](<03 - Java Objects and Dispatch.md#java-006>) · [Return to ranked index](<00 - Core Java Interview Index.md>)
