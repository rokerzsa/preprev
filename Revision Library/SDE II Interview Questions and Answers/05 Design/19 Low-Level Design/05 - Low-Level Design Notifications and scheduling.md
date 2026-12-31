# Low-Level Design · Notifications and scheduling

[Low-Level Design interview index](<00 - Low-Level Design Interview Index.md>)

[Rank 8 · LLD-032](#lld-032) · [Rank 9 · LLD-033](#lld-033) · [Rank 21 · LLD-034](#lld-034) · [Rank 27 · LLD-035](#lld-035) · [Rank 34 · LLD-036](#lld-036) · [Rank 39 · LLD-037](#lld-037) · [Rank 45 · LLD-038](#lld-038)

## LLD-032

Design notifications with channel preferences and retries. How would you avoid duplicate sends?

*Rank 8 · Notifications and scheduling · Design · Medium*

> [!success]- Interview answer
>
> I’d separate the message intent, channel preference and provider adapter. Create a stable delivery identity per message, recipient and channel. Claim it before calling the provider, then record accepted, definitely rejected or unknown. Only retry a known retryable rejection directly. For an ambiguous outcome, reconcile or rely on a documented provider idempotency contract.

> [!example]- Reasoning and worked example
>
> Save as `Delivery.java` and run `java -ea Delivery.java` on Java 21. A passing run is silent. Without `-ea`, Java skips the assertions.
>
> ~~~java
> import java.util.concurrent.ConcurrentHashMap;
> class Delivery {
>     enum Status { BLOCKED, SENDING, RETRYABLE, REJECTED, ACCEPTED, UNKNOWN }
>     enum Submission { RETRYABLE, REJECTED, ACCEPTED, UNKNOWN }
>     interface Sender { Submission submit(String id); }
>     private final ConcurrentHashMap<String,Status> log = new ConcurrentHashMap<>();
>     Status send(String id, boolean allowed, Sender sender) {
>         if (!allowed) return Status.BLOCKED;
>         var old = log.putIfAbsent(id, Status.SENDING);
>         if (old != null && !log.replace(id, Status.RETRYABLE, Status.SENDING))
>             return log.get(id);
>         Status result;
>         try {
>             result = switch (sender.submit(id)) {
>                 case RETRYABLE -> Status.RETRYABLE;
>                 case REJECTED -> Status.REJECTED;
>                 case ACCEPTED -> Status.ACCEPTED;
>                 case UNKNOWN -> Status.UNKNOWN;
>             };
>         }
>         catch (RuntimeException uncertain) { result = Status.UNKNOWN; }
>         log.put(id, result);
>         return result;
>     }
>     public static void main(String[] args) {
>         int[] calls = {0};
>         Sender fake = id -> ++calls[0] == 1 ? Submission.RETRYABLE : Submission.ACCEPTED;
>         var worker = new Delivery();
>         assert worker.send("D", false, fake) == Status.BLOCKED && calls[0] == 0;
>         assert worker.send("D", true, fake) == Status.RETRYABLE;
>         assert worker.send("D", false, fake) == Status.BLOCKED && calls[0] == 1;
>         assert worker.send("D", true, fake) == Status.ACCEPTED;
>         assert worker.send("D", true, fake) == Status.ACCEPTED && calls[0] == 2;
>         assert worker.send("F", true, id -> Submission.REJECTED) == Status.REJECTED;
>         assert worker.send("F", true, fake) == Status.REJECTED && calls[0] == 2;
>         Sender timeout = id -> { throw new IllegalStateException(); };
>         assert worker.send("E", true, timeout) == Status.UNKNOWN;
>         assert worker.send("E", true, fake) == Status.UNKNOWN && calls[0] == 2;
>     }
> }
> ~~~
>
> The local worker handles immutable delivery IDs. The adapter reports submission outcomes, while the worker owns the blocked and sending states. An opted-out request makes no call. For the allowed request the first result guarantees no submission, the second is accepted and the third invocation observes the existing result. An invalid or missing adapter result leaves the outcome unknown. The map protects one JVM. For restart safety, persist claims and reconcile interrupted sends.
>
> If the promise is one accepted channel per reminder, start with the preferred channel only. To add SMS fallback, serialize channel selection on a durable reminder and recipient record. Recheck consent before each attempt. Switch only after definitive email non-acceptance and closure of email retries. An email timeout leaves SMS blocked because the two channel IDs cannot deduplicate each other.

> [!question]- Interviewer follow-ups
>
> **Does accepted mean delivered?** No. A callback or status query may later confirm delivery or a bounce.
>
> **What if the adapter throws after submission?** Store unknown. Query using the stable identity before resubmitting.
>
> **How would you prevent a retry storm?** Use bounded attempts, increasing delays with jitter and a terminal review path.

> [!hint]- Quick revision
>
> Check preference, claim once and distinguish provider acceptance from delivery.
>
> **Search terms** · notification preferences adapter deduplication retry
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ConcurrentHashMap.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-026](<04 - Low-Level Design Money and inventory.md#lld-026>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-033

Build a job scheduler. How would cancellation interact with a running attempt and a queued retry?

*Rank 9 · Notifications and scheduling · Design · Hard*

> [!success]- Interview answer
>
> I’d give every job an ID, generation and lifecycle. A deadline queue holds attempt tickets, and a bounded worker pool executes only tickets that still match the authoritative generation. Cancellation invalidates queued work and signals the running worker to stop cooperatively. I’d distinguish cancellation requested from confirmed termination and preserve any effects already committed.

> [!example]- Reasoning and worked example
>
> Save as `Schedule.java` and run `java -ea Schedule.java` on Java 21. A passing run is silent. Without `-ea`, Java skips the assertions.
>
> ~~~java
> class Schedule {
>     record Ticket(long generation, int attempt) {}
>     private long generation;
>     private int next = 1;
>     private Ticket running;
>     private boolean cancelled;
>     synchronized Ticket ticket() { return new Ticket(generation, next); }
>     private Ticket queuedRetry;
>     private long due;
>     synchronized void queueRetry(long tick) {
>         if (cancelled || queuedRetry != null || running == null)
>             throw new IllegalStateException();
>         queuedRetry = ticket();
>         due = tick;
>     }
>     synchronized boolean dispatch(long now) {
>         if (queuedRetry == null || now < due || running != null) return false;
>         Ticket candidate = queuedRetry;
>         queuedRetry = null;
>         return start(candidate);
>     }
>     private synchronized boolean start(Ticket t) {
>         if (queuedRetry != null) return false;
>         if (cancelled || running != null || !ticket().equals(t)) return false;
>         running = t;
>         next++;
>         return true;
>     }
>     synchronized void cancel() { cancelled = true; generation++; }
>     synchronized boolean stopRequested() { return cancelled; }
>     synchronized void exited(Ticket t) {
>         if (t.equals(running)) running = null;
>     }
>     public static void main(String[] args) {
>         var s = new Schedule();
>         var first = s.ticket();
>         assert s.start(first);
>         var queued = s.ticket();
>         s.queueRetry(5);
>         assert !s.dispatch(5);
>         s.cancel();
>         assert s.stopRequested() && s.running != null;
>         s.exited(first);
>         assert s.running == null && !s.dispatch(6) && !s.start(queued);
>         var other = new Schedule();
>         var prior = other.ticket();
>         assert other.start(prior);
>         other.queueRetry(8);
>         other.exited(prior);
>         assert !other.start(other.ticket());
>         assert !other.dispatch(7) && other.dispatch(8);
>         other.exited(prior);
>         assert other.running != null && other.running.attempt() == 2;
>     }
> }
> ~~~
>
> This example models one job with one queued retry and a worker calling dispatch on monotonic ticks. The scheduler uses start internally for the initial attempt and through dispatch for retries. A retry ticket can wait while the previous attempt exits. Cancellation invalidates that ticket. Only a matching exit callback clears the running marker. It cannot undo cancellation. A production worker checks the stop signal between safe steps and reports its final outcome separately.

> [!question]- Interviewer follow-ups
>
> **Why leave a cancelled ticket in the queue?** Lazy rejection is simple when eventual cleanup is bounded. Otherwise remove it eagerly as well.
>
> **Can interrupt undo an external write?** No. Record the outcome or reconcile it before deciding on compensation.
>
> **What if an old attempt finishes after a new one starts?** Require the exact running attempt identity when applying completion.

> [!hint]- Quick revision
>
> Invalidate queued tickets, request a stop and verify the running attempt actually exits.
>
> **Search terms** · scheduler generation retry cancellation cooperative stop
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/Future.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-032](<05 - Low-Level Design Notifications and scheduling.md#lld-032>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-034

How would a scheduler select the next due job when an earlier job arrives during a wait?

*Rank 21 · Notifications and scheduling · Trace · Medium*

> [!success]- Interview answer
>
> I’d order jobs in a min-heap by due time and then sequence number. A dispatcher waits on a condition until the earliest deadline or a queue change. Insertion of a new earliest job signals the waiter. On every wake, recheck the head and the clock under the same lock. Submit due work outside that lock.

> [!example]- Reasoning and worked example
>
> At tick 10 the dispatcher plans to sleep until 100. At tick 20 a job due at 30 arrives. The producer signals, the dispatcher recomputes a ten-tick wait, dispatches the new job at 30 and then considers the original one. A fixed sleep would have delayed the new job until 100.

> [!question]- Interviewer follow-ups
>
> **What if a wakeup is spurious?** The loop checks whether anything is actually due.
>
> **What if a worker rejects submission?** Retain the job identity and apply a bounded retry or visible rejection policy.
>
> **Could Java handle the waiting for me?** Start with DelayQueue for immutable deadlines with consistent ordering and delay. It is unbounded. If admission must atomically replace the latest job when a fixed queue fills, use a guarded ordered set with access to both ends. Signal when replacement changes the earliest deadline and report the displaced job.

> [!hint]- Quick revision
>
> Signal when the minimum changes and always recompute remaining time.
>
> **Search terms** · scheduler priority queue condition DelayQueue deadline
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/DelayQueue.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-033](<05 - Low-Level Design Notifications and scheduling.md#lld-033>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-035

When a user opts out after a message is queued, should the worker still send it?

*Rank 27 · Notifications and scheduling · Evaluate · Medium*

> [!success]- Interview answer
>
> I’d clarify the notification category and the promised cutoff. For optional messages I’d check current preference at the final dispatch decision, including retries. Record which preference version authorized the attempt and suppress queued work that no longer qualifies. A provider may already have accepted a message when an opt-out arrives, so the product needs a precise guarantee.

> [!example]- Reasoning and worked example
>
> A marketing email queues at preference version 4. The user opts out at version 5 before a worker claims the send. The worker checks version 5 and marks the delivery suppressed. If version 5 arrives after provider acceptance, attempt cancellation only if the provider supports it and avoid claiming the message was recalled.
>
> Pause a version 4 send after local approval, commit version 5, then let the provider accept it. The local cutoff permits this. If the promise forbids later acceptance, require the provider to serialize acceptance with revocation, or delay opt-out confirmation until outstanding submissions are conclusively settled and new sends are blocked. Without either capability, offer only the local cutoff.

> [!question]- Interviewer follow-ups
>
> **Why keep the enqueue preference?** It helps audit why work was created. Current eligibility still decides dispatch.
>
> **How do you narrow the last race?** Serialize consent changes and local send authorization at one boundary and define that boundary as the cutoff.
>
> **What if preferences are unavailable?** Defer optional sends until eligibility can be verified.

> [!hint]- Quick revision
>
> Name the cutoff, recheck every attempt and distinguish local authorization from external acceptance.
>
> **Search terms** · notification opt out consent preference version dispatch
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/atomic/AtomicReference.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-032](<05 - Low-Level Design Notifications and scheduling.md#lld-032>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-036

How would you schedule a daily reminder across daylight saving time changes?

*Rank 34 · Notifications and scheduling · Design · Medium*

> [!success]- Interview answer
>
> I’d store the intended local time, a region-based zone ID and explicit rules for skipped or repeated times. Compute the next occurrence by local calendar date and resolve it through the zone rules. Persist a stable occurrence identity and the selected instant. Adding 24 elapsed hours can shift the local time after an offset change.

> [!example]- Reasoning and worked example
>
> A user wants 02:30 each day. On a date when clocks jump from 02:00 to 03:00, that time does not exist. Under a first-valid-time policy, schedule 03:00. If a local time occurs twice on another date, choose the earlier occurrence for a once-per-day contract and key the send by schedule ID and local date.

> [!question]- Interviewer follow-ups
>
> **How do you detect the cases in Java?** ZoneRules.getValidOffsets returns zero, one or typically two offsets. Inspect the transition for a gap.
>
> **What if users want both occurrences?** Include the chosen offset or instant in each occurrence identity.
>
> **What if the user changes zone?** Recompute future dates under a new schedule version and retire obsolete tickets.

> [!hint]- Quick revision
>
> Persist wall-clock intent, choose gap and overlap rules and deduplicate occurrences.
>
> **Search terms** · scheduler DST ZoneId ZoneRules local time overlap gap
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/time/zone/ZoneRules.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-033](<05 - Low-Level Design Notifications and scheduling.md#lld-033>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-037

A notification provider sends duplicated and out-of-order callbacks. How do you update delivery status?

*Rank 39 · Notifications and scheduling · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d validate the provider message and map its external ID to one delivery attempt. Record the provider event ID once and apply a conditional transition in the same transaction. State changes should follow provider semantics, because arrival time alone cannot distinguish a stale callback from a legitimate later correction.

> [!example]- Reasoning and worked example
>
> A delivered callback arrives before the accepted callback. Record delivered. The later acceptance is historical evidence and must not regress the visible state. A duplicate delivered callback cannot send another confirmation. If a delayed bounce can legitimately follow delivery, model that fact separately according to the channel contract.

> [!question]- Interviewer follow-ups
>
> **What if an event ID is unique only per provider?** Scope deduplication by provider and account.
>
> **What if the callback beats the submission response?** Persist the operation identity before submission and retain unmatched events for correlation.
>
> **How do you handle conflicting terminal reports?** Preserve both, query the provider and route unresolved conflicts to review.

> [!hint]- Quick revision
>
> Deduplicate callback identity and validate each state transition separately.
>
> **Search terms** · notification callback duplicate out of order state machine
>
> [Reference](https://www.postgresql.org/docs/current/ddl-constraints.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-032](<05 - Low-Level Design Notifications and scheduling.md#lld-032>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-038

How do fixed-rate and fixed-delay jobs behave when execution takes longer than the interval?

*Rank 45 · Notifications and scheduling · Compare · Medium*

> [!success]- Interview answer
>
> Fixed rate schedules intended starts from the previous planned start. Fixed delay waits a specified period after completion before the next run. With Java’s ScheduledExecutorService, successive executions of the same periodic task do not overlap. A late fixed-rate job can run again immediately. Choose whether missed work should catch up, be skipped or be merged.

> [!example]- Reasoning and worked example
>
> A job starts at second zero, runs for eight seconds and has a five-second interval. With fixed rate the next intended starts are five and ten, but actual starts can be eight and sixteen under continuous overrun. With fixed delay, starts are zero, thirteen and twenty-six. Use fixed delay for a current-state poll when old snapshots have no value and the dependency needs breathing room. If each five-second billing interval must be processed, persist the last completed interval and resume from it. Lag grows by three seconds per run here. Reduce the work or partition independent intervals before promising catch-up.

> [!question]- Interviewer follow-ups
>
> **What if one run throws?** An uncaught exception suppresses subsequent executions of that periodic task. Handle expected failures deliberately.
>
> **Can another independently scheduled copy overlap?** Yes. Enforce business job identity if overlap is forbidden.
>
> **Is fixed rate suitable for local midnight?** Calendar schedules need time-zone rules and next-occurrence calculation.

> [!hint]- Quick revision
>
> Compute from planned start or actual finish. Define overrun and exception behavior.
>
> **Search terms** · ScheduledExecutorService fixed rate fixed delay overrun
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ScheduledExecutorService.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-034](<05 - Low-Level Design Notifications and scheduling.md#lld-034>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)
