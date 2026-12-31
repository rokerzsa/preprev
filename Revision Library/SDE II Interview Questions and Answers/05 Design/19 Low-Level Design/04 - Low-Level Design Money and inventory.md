# Low-Level Design · Money and inventory

[Low-Level Design interview index](<00 - Low-Level Design Interview Index.md>)

[Rank 5 · LLD-025](#lld-025) · [Rank 7 · LLD-026](#lld-026) · [Rank 16 · LLD-027](#lld-027) · [Rank 22 · LLD-028](#lld-028) · [Rank 29 · LLD-029](#lld-029) · [Rank 35 · LLD-030](#lld-030) · [Rank 43 · LLD-031](#lld-031)

## LLD-025

Design expense sharing for unequal splits. How do you handle rounding and duplicate submissions?

*Rank 5 · Money and inventory · Design · Hard*

> [!success]- Interview answer
>
> I’d store the payer, a stable expense ID, currency, positive minor-unit amount and a deterministic participant order with positive weights. Compute each proportional floor, then distribute leftover units by largest fractional remainder with a stable tie-break. Record the request and its shares together. A replay returns the existing result and conflicting reuse of the ID fails.

> [!example]- Reasoning and worked example
>
> Save as `Expenses.java` and run `java -ea Expenses.java` on Java 21. A passing run is silent. Without `-ea`, Java skips the assertions.
>
> ~~~java
> import java.util.*;
> class Expenses {
>     record Request(int payer, long amount, List<Integer> weights) {
>         Request {
>             weights = List.copyOf(weights);
>             if (amount <= 0 || payer < 0 || payer >= weights.size()
>                 || weights.stream().anyMatch(w -> w <= 0))
>                 throw new IllegalArgumentException();
>         }
>     }
>     record Posted(Request request, List<Long> shares) {}
>     private final Map<String,Posted> log = new HashMap<>();
>     synchronized List<Long> post(String id, Request r) {
>         if (id == null || id.isBlank()) throw new IllegalArgumentException("id");
>         var old = log.get(id);
>         if (old != null) {
>             if (!old.request().equals(r)) throw new IllegalArgumentException("conflict");
>             return old.shares();
>         }
>         long sum = r.weights().stream().mapToLong(Integer::longValue).sum();
>         var shares = new ArrayList<Long>();
>         var order = new ArrayList<Integer>();
>         long[] fractions = new long[r.weights().size()];
>         long left = r.amount();
>         for (int i = 0; i < fractions.length; i++) {
>             long product = Math.multiplyExact(r.amount(), r.weights().get(i).longValue());
>             shares.add(product / sum);
>             left -= product / sum;
>             fractions[i] = product % sum;
>             order.add(i);
>         }
>         order.sort(Comparator.<Integer>comparingLong(i -> fractions[i]).reversed());
>         for (int i = 0; i < left; i++) {
>             int j = order.get(i);
>             shares.set(j, shares.get(j) + 1);
>         }
>         var result = new Posted(r, List.copyOf(shares));
>         log.put(id, result);
>         return result.shares();
>     }
>     public static void main(String[] args) {
>         var book = new Expenses();
>         var req = new Request(0, 101, List.of(2,1,1));
>         assert book.post("E", req).equals(List.of(51L,25L,25L));
>         assert book.post("E", req).equals(List.of(51L,25L,25L));
>         assert book.log.size() == 1;
>         assert book.post("T", new Request(0, 2, List.of(1,1,1))).equals(List.of(1L,1L,0L));
>         try {
>             book.post("X", new Request(0, Long.MAX_VALUE, List.of(2,1)));
>             throw new AssertionError();
>         } catch (ArithmeticException expected) {
>             assert !book.log.containsKey("X");
>         }
>         try {
>             book.post("E", new Request(1,101,List.of(2,1,1)));
>             throw new AssertionError();
>         } catch (IllegalArgumentException expected) {
>             assert expected.getMessage().equals("conflict");
>         }
>     }
> }
> ~~~
>
> For 101 paise with weights 2, 1 and 1, the exact shares are 50.5, 25.25 and 25.25. Floors total 100. The first participant has the largest remainder and receives the last paise. If that participant paid all 101, the other two each owe 25. The code models one currency and uses list positions as stable participant IDs.
>
> For occasional expenses, fixed order makes ties reproducible. Across three identical two-paise bills it yields totals of 3, 3 and 0. If the group wants equal treatment over time, rotate the first tied participant for each new bill. The totals become 2, 2 and 2. Commit the group cursor with the shares and never advance it on replay.

> [!question]- Interviewer follow-ups
>
> **What if two remainders tie?** Use canonical participant order so retries cannot move money by changing iteration order.
>
> **What about arithmetic overflow?** Checked operations fail before publication. Use larger intermediate types for wider inputs.
>
> **Why include payer in request equality?** Changing who paid changes the ledger even when the split is identical.

> [!hint]- Quick revision
>
> Allocate whole minor units, rank remainders and store the original identity and result together.
>
> **Search terms** · expense sharing weighted split money rounding idempotency
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Math.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-001](<01 - Low-Level Design Contracts and modelling.md#lld-001>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-026

Design a vending machine. What happens if payment succeeds but dispensing fails?

*Rank 7 · Money and inventory · Design · Medium*

> [!success]- Interview answer
>
> I’d reserve stock before accepting payment and let one sale own the transition from paid to dispensing. Confirmed delivery consumes the reservation. Confirmed non-delivery restores the item only if it is known to be usable and records a refund obligation. If the hardware outcome is unknown, quarantine that unit and reconcile before moving stock or firing the motor again.

> [!example]- Reasoning and worked example
>
> Save as `Vend.java` and run `java -ea Vend.java` on Java 21. A passing run is silent. Without `-ea`, Java skips the assertions.
>
> ~~~java
> class Vend {
>     enum State { PAID, DISPENSING, DONE, REFUND_DUE, REVIEW }
>     enum Evidence { DELIVERED, RETAINED, DAMAGED, UNKNOWN }
>     private State state = State.PAID;
>     private int available;
>     synchronized boolean begin() {
>         if (state != State.PAID) return false;
>         state = State.DISPENSING;
>         return true;
>     }
>     synchronized void reconcile(Evidence verified) {
>         if (state != State.REVIEW || verified == Evidence.UNKNOWN) return;
>         settle(verified);
>     }
>     synchronized void report(Evidence e) {
>         if (state != State.DISPENSING) return;
>         settle(e);
>     }
>     private void settle(Evidence e) {
>         state = switch (e) {
>             case DELIVERED -> State.DONE;
>             case RETAINED -> { available++; yield State.REFUND_DUE; }
>             case DAMAGED -> State.REFUND_DUE;
>             case UNKNOWN -> State.REVIEW;
>         };
>     }
>     public static void main(String[] args) {
>         var v = new Vend();
>         boolean started = v.begin();
>         boolean duplicate = v.begin();
>         assert started && !duplicate;
>         v.report(Evidence.RETAINED);
>         v.report(Evidence.RETAINED);
>         assert v.state == State.REFUND_DUE && v.available == 1;
>         var jam = new Vend();
>         jam.begin();
>         jam.report(Evidence.DAMAGED);
>         jam.report(Evidence.RETAINED);
>         assert jam.state == State.REFUND_DUE && jam.available == 0;
>         var u = new Vend();
>         boolean paid = u.begin();
>         assert paid;
>         u.report(Evidence.UNKNOWN);
>         boolean retry = u.begin();
>         assert u.state == State.REVIEW && u.available == 0 && !retry;
>         u.reconcile(Evidence.DELIVERED);
>         u.report(Evidence.RETAINED);
>         assert u.state == State.DONE && u.available == 0;
>     }
> }
> ~~~
>
> The code models one paid sale with one reserved item. For confirmed non-delivery, RETAINED means the unit is safe to sell again. DAMAGED still requires a refund but keeps the unit out of available stock. A missing sensor result instead enters review. Duplicate reports after a terminal transition cannot increment stock again. A real device needs durable state and separate reconciliation for review cases.

> [!question]- Interviewer follow-ups
>
> **Why not immediately retry a motor timeout?** It may already have delivered an item.
>
> **What if refund submission fails?** Keep the refund due. Reconcile uncertain acceptance and retry under one durable identity only within provider guarantees.
>
> **How do you protect the last item?** Reserve it in one conditional inventory operation before starting payment.

> [!hint]- Quick revision
>
> Distinguish delivered, definitely retained and uncertain. Keep money and stock obligations visible.
>
> **Search terms** · vending machine state refund stock reconciliation
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Enum.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-025](<04 - Low-Level Design Money and inventory.md#lld-025>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-027

Two friends settle a balance while another expense is added. How do you keep the ledger correct?

*Rank 16 · Money and inventory · Trace · Medium*

> [!success]- Interview answer
>
> I’d represent expenses and settlements as immutable balanced postings with unique operation IDs. Clarify whether settlement means a fixed amount or the outstanding balance seen at a particular version. A fixed payment can be appended independently under the agreed overpayment rules. A request to settle exactly what was displayed should validate that version before committing.

> [!example]- Reasoning and worked example
>
> B owes A ₹70. B sends ₹70 while a new expense adds ₹20. Recording both postings leaves B owing ₹20 in either order if fixed payments are allowed. A stale implementation that writes balance zero after reading ₹70 can erase the ₹20. A settle-current-balance command should instead detect the version change.

> [!question]- Interviewer follow-ups
>
> **Why append a reversal?** It preserves the original event and the correction for audit.
>
> **What if the same payment callback arrives twice?** Enforce one posting per settlement identity.
>
> **How do you verify the ledger?** Sum signed postings per currency and check that each entry balances.

> [!hint]- Quick revision
>
> Record a transfer, never overwrite a balance from an old screen.
>
> **Search terms** · ledger settlement posting optimistic version concurrency
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Math.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-025](<04 - Low-Level Design Money and inventory.md#lld-025>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-028

How would you return exact change from a limited set of coins?

*Rank 22 · Money and inventory · Design · Medium*

> [!success]- Interview answer
>
> I’d compute the change due in minor units and search only combinations available in the coin inventory. A greedy algorithm is unsafe with arbitrary denominations and counts. For a small bounded amount, dynamic programming can track reachable sums and predecessor choices per denomination. Reserve the chosen coins and the product together before committing the sale.

> [!example]- Reasoning and worked example
>
> Change due is six units. Stock contains one four and two threes. Greedy takes four and cannot make two. Considering zero fours lets the machine return two threes. For each denomination try every usable count against sums reachable before that denomination. Reconstruct a solution and verify the counts have not changed.

> [!question]- Interviewer follow-ups
>
> **What if exact change is impossible?** Reject the sale before irreversible collection or return the inserted funds.
>
> **How would you minimize coins?** Store the lowest coin count for each reachable sum along with its predecessor.
>
> **How expensive is this approach?** A direct bounded implementation costs up to denominations times target times maximum usable count. Cap the supported amount.

> [!hint]- Quick revision
>
> Check bounded feasibility before spending money or moving hardware.
>
> **Search terms** · vending machine bounded coin change dynamic programming inventory
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Arrays.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-026](<04 - Low-Level Design Money and inventory.md#lld-026>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-029

How would you simplify expense settlements without changing anyone’s net balance?

*Rank 29 · Money and inventory · Design · Medium*

> [!success]- Interview answer
>
> I’d compute each participant’s net position in one currency from the immutable ledger. If the group permits reassignment of debts, match a debtor with a creditor and transfer the smaller absolute outstanding amount. Each step clears at least one participant. This preserves net balances and provides a simple bound on transfers without promising the absolute minimum.

> [!example]- Reasoning and worked example
>
> A owes B ₹60 and B owes C ₹40. The net positions are A minus 60, B plus 20 and C plus 40. A can pay B ₹20 and C ₹40. Every position becomes zero after payment. This changes the route but still uses two transfers. Now let both original debts be ₹40. B nets to zero, so one permitted A-to-C payment of ₹40 replaces both transfers. If direct payment is forbidden, keep A-to-B and B-to-C at ₹40 each. Keep the original entries for audit and store proposed settlements separately from completed payments.

> [!question]- Interviewer follow-ups
>
> **How many transfers can this produce?** With unrestricted matching and n ≥ 2 nonzero balances summing to zero, at most n minus one transfers suffice because the last clears two. An already settled group needs zero. The bound can fail with restricted payees, as the two payments through B show.
>
> **What if A cannot pay C directly?** Preserve permitted edges and use a constrained settlement model.
>
> **Why check the sum first?** A nonzero total indicates missing postings, mixed currencies or a rounding error.

> [!hint]- Quick revision
>
> Net within a currency, respect allowed payees and verify conservation.
>
> **Search terms** · Splitwise debt simplification net balances greedy transfers
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/PriorityQueue.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-027](<04 - Low-Level Design Money and inventory.md#lld-027>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-030

A vending machine restarts between commanding its motor and recording delivery. How can it recover?

*Rank 35 · Money and inventory · Trace · Hard*

> [!success]- Interview answer
>
> I’d persist a dispense attempt ID and the reserved slot before commanding the motor. On restart I’d query the device’s last completed command or trustworthy sensor evidence. Retry the same command for the same slot only if the device durably deduplicates that command across restart and its guarantee covers both the original and every delayed copy. If its record has aged out, a missing record cannot prove the motor never turned. Without reliable evidence, keep the sale in review and quarantine the unit instead of guessing.

> [!example]- Reasoning and worked example
>
> Attempt V7 is recorded, the motor turns and the controller crashes before recording success. A durable device log showing V7 delivered allows the controller to finish the sale without another turn. If all the controller knows is that V7 was requested, another turn could dispense twice and an automatic restock could overstate inventory.

> [!question]- Interviewer follow-ups
>
> **Does a database transaction around the call make it atomic?** The motor does not roll back when the database transaction fails.
>
> **What if delivery is definitely impossible?** Restore usable stock and record a refund due using the sale identity.
>
> **How would you test recovery?** Interrupt a fake device before execution, after execution and after recording the acknowledgement, then restart from persisted state.

> [!hint]- Quick revision
>
> Intent proves a request. Independent evidence must prove the physical effect.
>
> **Search terms** · vending recovery motor command crash sensor reconciliation
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/channels/FileChannel.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-026](<04 - Low-Level Design Money and inventory.md#lld-026>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-031

Expense sharing now supports multiple currencies. What changes in the model and tests?

*Rank 43 · Money and inventory · Design · Medium*

> [!success]- Interview answer
>
> I’d make currency part of Money and key balances by participant and currency. Addition across currencies should require an explicit conversion policy. Preserve the original amount, the rate and its direction, effective time, rounding rule and converted amount. Every ledger entry must balance in its accounting currency and historical reports must remain reproducible.

> [!example]- Reasoning and worked example
>
> A user owes USD 10 and is owed INR 500. Those cannot be netted as raw minor units. Under an agreed rate of INR 83 per USD the debit converts to INR 830, leaving INR 330 owed. Preserve both original entries and the conversion evidence so a future rate change cannot rewrite the settlement.
>
> If members settle each currency separately, stop at USD 10 due and INR 500 receivable. Convert only by agreement. When upgrading an old ledger, tag past entries from the documented currency and unit of that ledger, reconcile totals before switching reads and isolate ambiguous rows. A member’s current country cannot establish a past currency.

> [!question]- Interviewer follow-ups
>
> **Do all currencies use two decimal places?** No. Determine the supported minor-unit convention for each currency and payment channel.
>
> **Why avoid binary floating point?** Decimal amounts and explicit rounding make the conversion rule reproducible.
>
> **When should you split the converted amount?** Define whether to convert the total first or individual shares. Allocate any rounding remainder deterministically.
>
> **How do you settle a converted total of 101 minor units across two equal shares?** Allocate 50 each and assign the remaining unit by a stable member order. Reverse the input order and require the same recipient of 51 and an unchanged total.

> [!hint]- Quick revision
>
> Carry currency with the amount, record the rate and conserve each ledger total.
>
> **Search terms** · multi currency Money BigDecimal exchange rate rounding
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Currency.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-025](<04 - Low-Level Design Money and inventory.md#lld-025>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)
