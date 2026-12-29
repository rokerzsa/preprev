# AWS and Cloud Fundamentals · Compute and scaling

[AWS and Cloud Fundamentals interview index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

[Rank 2 · AWS-009](#aws-009) · [Rank 10 · AWS-010](#aws-010) · [Rank 13 · AWS-011](#aws-011) · [Rank 18 · AWS-012](#aws-012) · [Rank 26 · AWS-013](#aws-013) · [Rank 33 · AWS-014](#aws-014) · [Rank 41 · AWS-015](#aws-015) · [Rank 48 · AWS-016](#aws-016)

## AWS-009

Where would you run a Java 21 API, a nightly import and a bursty webhook on AWS?

*Rank 2 · Compute and scaling · Choose · Medium*

> [!success]- Interview answer
>
> For a continuously busy Java 21 HTTP API I’d start with an ECS service on Fargate when I want containers without managing hosts. ECS and EKS orchestrate workloads. EC2 supplies instances and Fargate supplies managed container compute for supported workloads. Choose EKS when Kubernetes tooling is a real requirement. Lambda fits short event-driven handlers that can tolerate the startup and execution model.

> [!example]- Reasoning and worked example
>
> Run two or more API tasks across zones, a scheduled ECS task for a 40-minute import and a Lambda handler that validates a webhook and durably enqueues work before replying. A long import exceeds a single Lambda invocation’s fifteen-minute maximum. If the import gains many dependent jobs, evaluate AWS Batch.

> [!question]- Interviewer follow-ups
>
> **When choose EC2 capacity?** Host requirements, specialized hardware or predictable high utilization can justify operating the instances.
>
> **What would you measure for Java startup?** Tail latency after an idle interval and time from scale-out request to useful capacity.
>
> **Could one service do all three?** At low traffic a small existing worker can be simpler if batch load cannot starve interactive calls.

> [!hint]- Quick revision
>
> Separate scheduler, compute and workload shape. Test startup, duration and operating cost.
>
> **Search terms** · EC2 ECS EKS Fargate Lambda Java batch
>
> [Reference](https://docs.aws.amazon.com/decision-guides/latest/decision-guides/choosing-aws-compute-service.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-001](<01 - AWS and Cloud Fundamentals Networking and delivery.md#aws-001>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-010

When would you choose an Application Load Balancer, Network Load Balancer or API Gateway?

*Rank 10 · Compute and scaling · Compare · Medium*

> [!success]- Interview answer
>
> For HTTP services needing host or path routing to healthy targets, I’d usually choose an Application Load Balancer. For transport-level workloads such as TCP or UDP or a requirement for fixed per-zone addresses, I’d evaluate a Network Load Balancer. API Gateway adds managed API features such as authorization integration and throttling. I’d choose a specific API type after checking its feature set and limits.

> [!example]- Reasoning and worked example
>
> A Java service serving /catalog and /orders can use an ALB routing to two target groups. A custom TCP protocol needs a transport listener instead. A public partner API needing per-client usage plans may justify API Gateway REST APIs. Compare per-request pricing, target connectivity and latency before adding another hop.

> [!question]- Interviewer follow-ups
>
> **Can an NLB terminate TLS?** Yes, a TLS listener can terminate it. A TCP listener can pass encrypted traffic through.
>
> **Do API keys prove a caller’s identity?** Use an appropriate authentication and authorization mechanism. Usage keys alone are insufficient.
>
> **Why avoid stacking all three?** Each hop adds cost, configuration and another source of timeout behavior. Name the unique job of every layer.

> [!hint]- Quick revision
>
> Start with protocol and routing, then justify API management and extra hops.
>
> **Search terms** · ALB NLB API Gateway L4 L7 routing
>
> [Reference](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-001](<01 - AWS and Cloud Fundamentals Networking and delivery.md#aws-001>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-011

How would you scale a stateless API for a sudden traffic spike without overwhelming its database?

*Rank 13 · Compute and scaling · Design · Hard*

> [!success]- Interview answer
>
> I’d put stateless targets behind a load balancer and scale on a metric that rises with work per target, such as requests per target for similar requests. Keep warm capacity for startup and use scheduled scaling for known bursts. Bound per-task pools and total database work. If the database is full, admission control matters more than adding application replicas.

> [!example]- Reasoning and worked example
>
> At a tested 150 requests per second per ready task, a 3,000 request-per-second peak needs 20 tasks before headroom. At 25 connections per task that can mean 500 database connections. With a 300-connection budget, the pool ceiling is 15 per task if only 20 can run. If a rollout can run 25 tasks at once, the ceiling drops to 12 before any other database users are budgeted. Check query throughput separately.

> [!question]- Interviewer follow-ups
>
> **Why not CPU alone?** A task waiting on the database can be slow with low CPU.
>
> **What if a new Java task takes two minutes to warm up?** Pre-scale predictable peaks and measure time to healthy service, not just launch time.
>
> **What if the load doubles faster than capacity appears?** Bound queues, degrade optional work and signal overload before callers time out.

> [!hint]- Quick revision
>
> Size ready compute and maximum downstream demand together.
>
> **Search terms** · Auto Scaling target tracking warmup ALB connection pool
>
> [Reference](https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-010](<02 - AWS and Cloud Fundamentals Compute and scaling.md#aws-010>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-012

When is Lambda a poor fit even if the workload is intermittent?

*Rank 18 · Compute and scaling · Evaluate · Medium*

> [!success]- Interview answer
>
> Lambda fits bounded event-driven work where managed scaling reduces operations. I’d reject a single invocation for work longer than fifteen minutes, a long-lived server process or a task that needs durable local state. I’d also compare cold-start latency, concurrency quotas, downstream load and sustained cost with a warm container worker.

> [!example]- Reasoning and worked example
>
> An import taking 45 minutes cannot fit one invocation. If it splits into nine independent five-minute chunks, orchestrate checkpointed work and track partial completion. If it needs one process with a large working set and no safe split, schedule a container task instead. For a Java webhook, measure initialization and p99 response time before choosing provisioned concurrency.

> [!question]- Interviewer follow-ups
>
> **Does provisioned concurrency increase the maximum runtime?** No. It prepares execution environments to reduce initialization delay.
>
> **What if a burst threatens the database?** Cap function concurrency and buffer asynchronous work behind an appropriate queue.
>
> **Can warm memory serve as durable storage?** Environments may be reused or discarded. Persist correctness-critical state outside the function.

> [!hint]- Quick revision
>
> Check execution bounds, warm latency, recoverable state and downstream limits.
>
> **Search terms** · Lambda timeout Java cold start reserved provisioned concurrency
>
> [Reference](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-009](<02 - AWS and Cloud Fundamentals Compute and scaling.md#aws-009>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-013

An ECS task runs locally but cannot pull its image or start in a private subnet. How do you investigate?

*Rank 26 · Compute and scaling · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d start with the ECS service events and stopped-task reason to separate a placement failure from image pull, secret retrieval or process startup. For Fargate check the task execution role and connectivity from the task subnet to the dependencies needed before application code runs. Only after successful launch would I investigate the application task role, logs and listener.

> [!example]- Reasoning and worked example
>
> A private task can reach an ECR interface endpoint but still cannot fetch image layers. For an endpoint-only design verify the relevant ECR API and registry endpoints, S3 gateway routing for layers, private DNS and inbound HTTPS on the interface endpoint security group. Also check logs and secret service paths if the task definition uses them.

> [!question]- Interviewer follow-ups
>
> **Why does a local docker run prove little here?** It uses a different credential chain, image cache and network path.
>
> **What if the image downloads and exits immediately?** Inspect the exit code, command, architecture, required configuration and startup logs.
>
> **Would you give the task role wider ECR access?** First identify which launch principal made the failed call. Changing the wrong role cannot fix it.

> [!hint]- Quick revision
>
> Identify the failing launch phase, its identity and every network dependency.
>
> **Search terms** · ECS Fargate task execution role ECR private subnet startup
>
> [Reference](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_execution_IAM_role.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-018](<03 - AWS and Cloud Fundamentals Identity and security.md#aws-018>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-014

How would you choose On-Demand, Spot and commitment-based compute pricing?

*Rank 33 · Compute and scaling · Compare · Medium*

> [!success]- Interview answer
>
> I’d separate financial commitment, interruption tolerance and actual capacity reservation. On-Demand suits uncertain or changing usage. Spot can reduce costs for work that can be interrupted and resumed. Savings Plans exchange a usage commitment for eligible discounts. If a launch must have capacity in a particular zone, evaluate the relevant capacity reservation separately.

> [!example]- Reasoning and worked example
>
> A service normally needs 20 instances and occasionally peaks at 60. After measuring stable usage, consider commitment coverage for a conservative baseline. Keep variable interactive capacity flexible. Put checkpointed offline processing on diversified Spot capacity with fallback if the completion deadline is threatened.

> [!question]- Interviewer follow-ups
>
> **Does a Savings Plan guarantee instances will launch in a zone?** No. It is a pricing commitment.
>
> **Would you use Spot for a web API?** It can supplement a resilient fleet when interruption and replacement are explicitly handled. Protect minimum capacity.
>
> **What metric reveals overcommitment?** Compare commitment utilization with actual eligible spend and projected workload changes.

> [!hint]- Quick revision
>
> Price stable use, plan for interruption and secure required capacity separately.
>
> **Search terms** · EC2 On-Demand Spot Savings Plans Capacity Reservations
>
> [Reference](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-purchasing-options.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-045](<07 - AWS and Cloud Fundamentals Operations and cost.md#aws-045>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-015

ECS has added tasks, but latency is unchanged. Which scaling signal would you change?

*Rank 41 · Compute and scaling · Evaluate · Medium*

> [!success]- Interview answer
>
> I’d trace desired tasks, running tasks, healthy registered targets and useful throughput. A scaling decision can succeed while startup, placement or traffic distribution delays usable capacity. If targets are healthy, inspect queue wait, database connection acquisition and downstream latency. Choose a scaling signal that responds predictably when another ready task joins.

> [!example]- Reasoning and worked example
>
> A service grows from 10 to 20 tasks. Each task permits 20 database connections, so the fleet ceiling rises from 200 to 400 against a database budget of 240. CPU falls but connection waits rise. Limit the aggregate pool and measure query throughput before switching to requests per target or backlog per worker.

> [!question]- Interviewer follow-ups
>
> **Why not use raw queue length for target tracking?** The same backlog means different work per worker as fleet size changes. Normalize by usable capacity.
>
> **What if tasks remain pending?** Check placement events, resource quotas, subnet address availability and compute capacity.
>
> **How do you avoid scale oscillation?** Measure startup and drain times, choose appropriate cooldowns and validate under repeated traffic bursts.

> [!hint]- Quick revision
>
> Compare desired, running, healthy and useful capacity before changing a scaling metric.
>
> **Search terms** · ECS service autoscaling backlog target health database ceiling
>
> [Reference](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-auto-scaling.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-011](<02 - AWS and Cloud Fundamentals Compute and scaling.md#aws-011>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-016

A nightly batch must finish before business hours. How would you design compute, checkpoints and recovery?

*Rank 48 · Compute and scaling · Choose · Medium*

> [!success]- Interview answer
>
> I’d work backward from the deadline and split the input into independently retryable partitions. A single scheduled ECS task is enough for a predictable small job. AWS Batch earns consideration when many jobs need queueing, placement and managed compute scaling. Checkpoint completed partitions durably and publish the final result only after validating the expected set.

> [!example]- Reasoning and worked example
>
> A run has 1,200 partitions taking 30 seconds each. That is 36,000 worker-seconds. For a two-hour window, five continuously busy workers are the theoretical minimum. Reserve 30 minutes for startup, retries and finalization and the useful window becomes 5,400 seconds, requiring at least seven workers under perfect balance. Measure skew and source throughput before sizing production.

> [!question]- Interviewer follow-ups
>
> **Where would Spot help?** Interruptible partitions can resume from checkpoints. Add dependable fallback capacity if remaining time gets tight.
>
> **What if a worker dies after writing output?** Use a stable run and partition key, verify the existing output and publish a single manifest entry.
>
> **Which alarm matters before the deadline?** Compare remaining work with observed completion rate and remaining safe time.

> [!hint]- Quick revision
>
> Calculate worker-seconds and reserve recovery time. Publish a verified set of partition results.
>
> **Search terms** · AWS Batch scheduled ECS partition checkpoint deadline Spot
>
> [Reference](https://docs.aws.amazon.com/batch/latest/userguide/what-is-batch.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-014](<02 - AWS and Cloud Fundamentals Compute and scaling.md#aws-014>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)
