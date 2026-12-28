# AWS and Cloud Fundamentals · Messaging and events

[AWS and Cloud Fundamentals interview index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

[Rank 8 · AWS-032](#aws-032) · [Rank 16 · AWS-033](#aws-033) · [Rank 24 · AWS-034](#aws-034) · [Rank 32 · AWS-035](#aws-035) · [Rank 38 · AWS-036](#aws-036) · [Rank 43 · AWS-037](#aws-037)

## AWS-032

How would you choose between SQS, SNS, EventBridge and Kafka for order events?

*Rank 8 · Messaging and events · Choose · Medium*

> [!success]- Interview answer
>
> I’d use SQS to buffer work for competing consumers, SNS to fan a publication out to subscribers and EventBridge to route matching events to targets using rules. A Kafka-compatible log such as Amazon MSK makes sense when independent consumers need retained ordered partitions and offset-based replay. I’d ask what must be replayed, by whom and for how long.

> [!example]- Reasoning and worked example
>
> ~~~text
> OrderPaid → SNS → billing queue → billing workers
>                 └→ email queue → email workers
> ~~~
>
> Billing and email must both observe OrderPaid. Give each its own queue subscribed to an SNS topic so email delays do not consume billing’s delivery. A third analytics consumer that routinely rebuilds months of history needs an explicitly retained source. Compare a durable event archive with a replayable log before taking on Kafka operations.

> [!question]- Interviewer follow-ups
>
> **Why not put both workers on one SQS queue?** They would compete for deliveries. Each business consumer needs an independent copy.
>
> **Can EventBridge replay?** Configured archives support replay. Evaluate whether archive replay or consumer-controlled offsets suit the use case.
>
> **Does any choice eliminate duplicate handling?** Persist a business identity at the effect boundary because processing and acknowledgement can fail separately.

> [!hint]- Quick revision
>
> Choose by competition, independent copies, routing and replay contracts.
>
> **Search terms** · SQS SNS EventBridge MSK Kafka fanout replay
>
> [Reference](https://docs.aws.amazon.com/decision-guides/latest/decision-guides/sns-or-sqs-or-eventbridge.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-038](<06 - AWS and Cloud Fundamentals Resilience and recovery.md#aws-038>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-033

A worker processes an SQS message twice. What caused it and how would you protect the business effect?

*Rank 16 · Messaging and events · Trace · Medium*

> [!success]- Interview answer
>
> Receiving an SQS message hides it for a visibility period. The worker deletes it after completing the durable work. If it runs too long, crashes or loses the delete response, another attempt may occur. Standard queues can deliver duplicates even within the expected window. I’d design idempotency around the business operation rather than the receipt handle.

> [!example]- Reasoning and worked example
>
> A worker needs 75 seconds to generate an invoice but visibility is 30 seconds. A second worker may receive it around second 30. Extend visibility while useful work is progressing and enforce one invoice per order in the store. If processing already completed, return the existing outcome and delete the delivery with its current receipt handle.

> [!question]- Interviewer follow-ups
>
> **Why not set visibility extremely high?** A failed worker then delays recovery. Size it from observed duration and renew when necessary.
>
> **Can a database flag prevent two external charges?** Not by itself. Use provider idempotency or reconciliation for the uncertain external outcome.
>
> **What if the payload always fails validation?** Isolate it after bounded attempts and inspect the dead-letter queue.

> [!hint]- Quick revision
>
> Visibility delays redelivery. Durable operation identity protects the effect.
>
> **Search terms** · SQS visibility timeout receipt handle duplicate idempotency
>
> [Reference](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-032](<05 - AWS and Cloud Fundamentals Messaging and events.md#aws-032>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-034

When would you use an SQS FIFO queue instead of a standard queue?

*Rank 24 · Messaging and events · Compare · Medium*

> [!success]- Interview answer
>
> I’d choose standard SQS for independent work where duplicate and out-of-order delivery are acceptable to the consumer. FIFO is useful when operations must follow queue order within a message group. Pick a group key like order ID so unrelated orders can progress independently. FIFO send deduplication is bounded and does not make downstream effects exactly once.

> [!example]- Reasoning and worked example
>
> Order A has create, pay and ship messages. Give them one group and publish them in the required order. Order B uses a different group and can progress when A stalls. If a worker receives multiple A messages in one batch, process that group in sequence and avoid applying later steps after an unresolved failure.

> [!question]- Interviewer follow-ups
>
> **What if a producer sends ship before pay?** FIFO preserves the order accepted by the queue. The domain still validates transitions.
>
> **Why avoid one group for the whole business?** It serializes unrelated work and expands the impact of a slow message.
>
> **Can I remove all idempotency checks?** No. A worker can commit an external effect and fail before deleting its message.

> [!hint]- Quick revision
>
> Order only the operations that must move together. Keep business deduplication.
>
> **Search terms** · SQS FIFO message group standard ordering deduplication
>
> [Reference](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues-understanding-logic.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-033](<05 - AWS and Cloud Fundamentals Messaging and events.md#aws-033>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-035

How would you handle poison messages, retry storms and safe redrive from a dead-letter queue?

*Rank 32 · Messaging and events · Design · Medium*

> [!success]- Interview answer
>
> I’d distinguish transient dependency failures from permanently invalid payloads. Apply bounded attempts and backoff, configure a redrive policy to isolate repeated failures and alarm on dead-letter arrivals. Keep the original business ID and enough diagnostic information to reproduce the problem. Fix the cause, verify a sample and redrive gradually within spare destination capacity.

> [!example]- Reasoning and worked example
>
> The consumer can safely finish 120 jobs per second and live traffic consumes 100. With 36,000 dead letters, using all 20 spare slots per second would take at least 1,800 seconds. Start at ten per second for about an hour, watching fresh queue age and repeat failures. Pause if live traffic or errors rise.

> [!question]- Interviewer follow-ups
>
> **Why not replay the entire queue immediately?** It can starve live work and trigger the same failures again.
>
> **What if the original attempt partly succeeded?** Reconcile its business identity before repeating an external effect.
>
> **Can a DLQ affect FIFO ordering?** Removing a failed item may allow later work to proceed. Choose a quarantine policy that preserves required sequence constraints.

> [!hint]- Quick revision
>
> Classify the failure, fix it and redrive against spare capacity with duplicate protection.
>
> **Search terms** · SQS DLQ poison message redrive retry backlog
>
> [Reference](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> **After your attempt** · [Decide what can pass a failed message](<../../../Design Pattern and System Design/04 System Design Basics/04.09 - Design Pattern and System Design - Queues and Reliable Delivery.md#quarantine-failures-and-preserve-required-order>) · [AI 1.09](<../../../AI Engineering/00.01 - AI Engineering - Topic directory.md#backend>)
>
> [Related question AWS-033](<05 - AWS and Cloud Fundamentals Messaging and events.md#aws-033>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-036

An S3 upload triggers a processing function twice and events arrive out of order. What should happen?

*Rank 38 · Messaging and events · Trace · Hard*

> [!success]- Interview answer
>
> I’d assume S3 event notifications can repeat or arrive out of order. Decide whether the business wants every version processed or only the newest result. For every-version processing, read the indicated object version and deduplicate by its identity and operation. For a latest-only view, protect publication with a per-key ordering check so a slow old job cannot replace fresh output.

> [!example]- Reasoning and worked example
>
> An upload for image A has sequencer FF and its replacement has 100. Left-pad the shorter hexadecimal string before comparing, so 0FF precedes 100. The newer thumbnail finishes first. The older worker can finish its version-specific output but must fail the conditional update to the current thumbnail pointer.

> [!question]- Interviewer follow-ups
>
> **Can I compare sequencers for different keys?** No. Use them only within the same object key where supplied.
>
> **What if versioning is disabled?** A later overwrite can make the prior bytes unavailable. Enable versioning or use immutable keys when exact input matters.
>
> **How do you avoid a processing loop?** Write outputs to a separate bucket or a prefix excluded from the trigger.

> [!hint]- Quick revision
>
> Deduplicate the input and conditionally publish the output. Order only within a key.
>
> **Search terms** · S3 event notification Lambda sequencer version idempotency
>
> [Reference](https://docs.aws.amazon.com/AmazonS3/latest/userguide/notification-content-structure.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-028](<04 - AWS and Cloud Fundamentals Storage and databases.md#aws-028>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-037

Would you orchestrate an order workflow with Step Functions or let services react to events?

*Rank 43 · Messaging and events · Design · Medium*

> [!success]- Interview answer
>
> I’d use Step Functions when the business wants a visible sequence with choices, timeouts, retries, waits and compensation. I’d prefer independent reactions to a committed event when consumers can proceed without a central sequence. A common design orchestrates the purchase and publishes a completed event for independent downstream work. Keep authoritative financial outcomes in durable business records.

> [!example]- Reasoning and worked example
>
> ~~~text
> Order → reserve → authorize → confirm → OrderConfirmed
>                     ├→ declined → release
>                     └→ unknown → reconcile
> ~~~
>
> Reserve stock, authorize payment and confirm the order. A definite authorization decline releases stock. A timeout leads to a status check under the original attempt ID before any new payment. After confirmation, email and analytics consume independent events. If the workflow only handled one simple task, a queue and worker could be enough.

> [!question]- Interviewer follow-ups
>
> **Does retrying a state make the external effect safe?** Only when the operation is idempotent or its prior result is reconciled.
>
> **Why avoid a long event chain for every step?** It can obscure who owns timeouts, compensation and the overall outcome.
>
> **What would you price?** State transitions or execution usage for the selected workflow type, plus downstream calls, history needs and operating effort.

> [!hint]- Quick revision
>
> Orchestrate dependencies and compensation. Fan out independent consequences.
>
> **Search terms** · Step Functions orchestration choreography EventBridge saga
>
> [Reference](https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-032](<05 - AWS and Cloud Fundamentals Messaging and events.md#aws-032>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)
