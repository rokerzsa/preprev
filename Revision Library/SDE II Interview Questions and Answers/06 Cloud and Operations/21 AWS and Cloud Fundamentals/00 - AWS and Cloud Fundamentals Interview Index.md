# AWS and Cloud Fundamentals interview index

[Master question index](<../../00.01 - Master Question Index.md>) · [All interview routes](<../../00.00 - Start Here.md>)

AWS is the primary provider. Figures are illustrative. State the required outcome and the signal that would change your choice. Try the question before opening the answer. Ranks reflect study priority.

## Ranks 1 to 10

**1.** [AWS-001](<01 - AWS and Cloud Fundamentals Networking and delivery.md#aws-001>) · Walk me through a browser request to a Java API running in private AWS subnets. Where does TLS terminate?

**2.** [AWS-009](<02 - AWS and Cloud Fundamentals Compute and scaling.md#aws-009>) · Where would you run a Java 21 API, a nightly import and a bursty webhook on AWS?

**3.** [AWS-002](<01 - AWS and Cloud Fundamentals Networking and delivery.md#aws-002>) · A private service reaches S3 but times out calling a payment provider. How do you trace the network path?

**4.** [AWS-017](<03 - AWS and Cloud Fundamentals Identity and security.md#aws-017>) · How should an application read objects from one S3 bucket without embedded access keys?

**5.** [AWS-024](<04 - AWS and Cloud Fundamentals Storage and databases.md#aws-024>) · When would you use S3, EBS, EFS or a database? What survives replacing a container?

**6.** [AWS-038](<06 - AWS and Cloud Fundamentals Resilience and recovery.md#aws-038>) · How do RDS Multi-AZ, read replicas and backups solve different problems?

**7.** [AWS-003](<01 - AWS and Cloud Fundamentals Networking and delivery.md#aws-003>) · What makes a subnet public or private, and why might a public subnet instance still be unreachable?

**8.** [AWS-032](<05 - AWS and Cloud Fundamentals Messaging and events.md#aws-032>) · How would you choose between SQS, SNS, EventBridge and Kafka for order events?

**9.** [AWS-018](<03 - AWS and Cloud Fundamentals Identity and security.md#aws-018>) · A deployment starts getting AccessDenied on S3. What evidence would you collect first?

**10.** [AWS-010](<02 - AWS and Cloud Fundamentals Compute and scaling.md#aws-010>) · When would you choose an Application Load Balancer, Network Load Balancer or API Gateway?

## Ranks 11 to 25

**11.** [AWS-004](<01 - AWS and Cloud Fundamentals Networking and delivery.md#aws-004>) · How are security groups different from network ACLs? Trace a database connection.

**12.** [AWS-025](<04 - AWS and Cloud Fundamentals Storage and databases.md#aws-025>) · Would you store orders in RDS or DynamoDB? What access patterns change the answer?

**13.** [AWS-011](<02 - AWS and Cloud Fundamentals Compute and scaling.md#aws-011>) · How would you scale a stateless API for a sudden traffic spike without overwhelming its database?

**14.** [AWS-039](<06 - AWS and Cloud Fundamentals Resilience and recovery.md#aws-039>) · What is the difference between a Region, an Availability Zone and an edge location?

**15.** [AWS-045](<07 - AWS and Cloud Fundamentals Operations and cost.md#aws-045>) · Cloud spend doubled while successful orders stayed flat. Where would you start?

**16.** [AWS-033](<05 - AWS and Cloud Fundamentals Messaging and events.md#aws-033>) · A worker processes an SQS message twice. What caused it and how would you protect the business effect?

**17.** [AWS-019](<03 - AWS and Cloud Fundamentals Identity and security.md#aws-019>) · How do IAM users, roles, policies and temporary sessions fit together?

**18.** [AWS-012](<02 - AWS and Cloud Fundamentals Compute and scaling.md#aws-012>) · When is Lambda a poor fit even if the workload is intermittent?

**19.** [AWS-026](<04 - AWS and Cloud Fundamentals Storage and databases.md#aws-026>) · Design direct browser uploads to S3 that survive an application restart.

**20.** [AWS-046](<07 - AWS and Cloud Fundamentals Operations and cost.md#aws-046>) · When would you use CloudWatch, CloudTrail and distributed tracing to investigate an outage?

**21.** [AWS-005](<01 - AWS and Cloud Fundamentals Networking and delivery.md#aws-005>) · How would you use Route 53 and CloudFront to serve a web application and keep personalized responses private?

**22.** [AWS-027](<04 - AWS and Cloud Fundamentals Storage and databases.md#aws-027>) · A DynamoDB table is throttling despite spare aggregate capacity. What do you check?

**23.** [AWS-020](<03 - AWS and Cloud Fundamentals Identity and security.md#aws-020>) · How would you rotate a database credential without taking down the application?

**24.** [AWS-034](<05 - AWS and Cloud Fundamentals Messaging and events.md#aws-034>) · When would you use an SQS FIFO queue instead of a standard queue?

**25.** [AWS-040](<06 - AWS and Cloud Fundamentals Resilience and recovery.md#aws-040>) · An operator deleted production rows. How would you restore the missing data safely?

## Ranks 26 to 50

**26.** [AWS-013](<02 - AWS and Cloud Fundamentals Compute and scaling.md#aws-013>) · An ECS task runs locally but cannot pull its image or start in a private subnet. How do you investigate?

**27.** [AWS-006](<01 - AWS and Cloud Fundamentals Networking and delivery.md#aws-006>) · How do gateway endpoints and interface endpoints differ? When can they reduce NAT usage?

**28.** [AWS-028](<04 - AWS and Cloud Fundamentals Storage and databases.md#aws-028>) · What consistency can you expect after writing an S3 object? Why might users still see the old version?

**29.** [AWS-021](<03 - AWS and Cloud Fundamentals Identity and security.md#aws-021>) · A role can read an unencrypted object but fails on one encrypted with a customer managed KMS key. Why?

**30.** [AWS-041](<06 - AWS and Cloud Fundamentals Resilience and recovery.md#aws-041>) · Your API spans two zones but fails when one disappears. What was missing?

**31.** [AWS-047](<07 - AWS and Cloud Fundamentals Operations and cost.md#aws-047>) · What alarms would you create for a customer-facing checkout service on AWS?

**32.** [AWS-035](<05 - AWS and Cloud Fundamentals Messaging and events.md#aws-035>) · How would you handle poison messages, retry storms and safe redrive from a dead-letter queue?

**33.** [AWS-014](<02 - AWS and Cloud Fundamentals Compute and scaling.md#aws-014>) · How would you choose On-Demand, Spot and commitment-based compute pricing?

**34.** [AWS-029](<04 - AWS and Cloud Fundamentals Storage and databases.md#aws-029>) · How do you keep database connections under control when Lambda concurrency spikes?

**35.** [AWS-007](<01 - AWS and Cloud Fundamentals Networking and delivery.md#aws-007>) · When would you use VPC peering, Transit Gateway or PrivateLink to connect services?

**36.** [AWS-022](<03 - AWS and Cloud Fundamentals Identity and security.md#aws-022>) · How should a workload in one AWS account access a bucket in another account?

**37.** [AWS-030](<04 - AWS and Cloud Fundamentals Storage and databases.md#aws-030>) · How would you choose S3 storage classes and lifecycle rules for rarely accessed files?

**38.** [AWS-036](<05 - AWS and Cloud Fundamentals Messaging and events.md#aws-036>) · An S3 upload triggers a processing function twice and events arrive out of order. What should happen?

**39.** [AWS-048](<07 - AWS and Cloud Fundamentals Operations and cost.md#aws-048>) · NAT gateway costs increased after moving workloads into private subnets. How would you reduce them?

**40.** [AWS-042](<06 - AWS and Cloud Fundamentals Resilience and recovery.md#aws-042>) · How do RTO and RPO change your choice of backup, pilot light, warm standby or active-active?

**41.** [AWS-015](<02 - AWS and Cloud Fundamentals Compute and scaling.md#aws-015>) · ECS has added tasks, but latency is unchanged. Which scaling signal would you change?

**42.** [AWS-023](<03 - AWS and Cloud Fundamentals Identity and security.md#aws-023>) · What does the shared responsibility model mean for EC2, RDS and Lambda owners?

**43.** [AWS-037](<05 - AWS and Cloud Fundamentals Messaging and events.md#aws-037>) · Would you orchestrate an order workflow with Step Functions or let services react to events?

**44.** [AWS-008](<01 - AWS and Cloud Fundamentals Networking and delivery.md#aws-008>) · DNS resolves and targets are healthy, yet clients see intermittent 502 and 504 responses. What would you inspect?

**45.** [AWS-031](<04 - AWS and Cloud Fundamentals Storage and databases.md#aws-031>) · When would you use ElastiCache instead of another database replica or CloudFront?

**46.** [AWS-049](<07 - AWS and Cloud Fundamentals Operations and cost.md#aws-049>) · How would you separate development and production accounts while keeping deployments repeatable?

**47.** [AWS-043](<06 - AWS and Cloud Fundamentals Resilience and recovery.md#aws-043>) · What happens to a running application during an RDS failover, and how should it reconnect?

**48.** [AWS-016](<02 - AWS and Cloud Fundamentals Compute and scaling.md#aws-016>) · A nightly batch must finish before business hours. How would you design compute, checkpoints and recovery?

**49.** [AWS-050](<07 - AWS and Cloud Fundamentals Operations and cost.md#aws-050>) · How would you prove a managed service is worth its extra cost for a small team?

**50.** [AWS-044](<06 - AWS and Cloud Fundamentals Resilience and recovery.md#aws-044>) · Design an AWS order service that remains safe through a zone outage and a delayed payment callback.

## By topic

**Networking and delivery** · [AWS-001](<01 - AWS and Cloud Fundamentals Networking and delivery.md#aws-001>) · [AWS-002](<01 - AWS and Cloud Fundamentals Networking and delivery.md#aws-002>) · [AWS-003](<01 - AWS and Cloud Fundamentals Networking and delivery.md#aws-003>) · [AWS-004](<01 - AWS and Cloud Fundamentals Networking and delivery.md#aws-004>) · [AWS-005](<01 - AWS and Cloud Fundamentals Networking and delivery.md#aws-005>) · [AWS-006](<01 - AWS and Cloud Fundamentals Networking and delivery.md#aws-006>) · [AWS-007](<01 - AWS and Cloud Fundamentals Networking and delivery.md#aws-007>) · [AWS-008](<01 - AWS and Cloud Fundamentals Networking and delivery.md#aws-008>)

**Compute and scaling** · [AWS-009](<02 - AWS and Cloud Fundamentals Compute and scaling.md#aws-009>) · [AWS-010](<02 - AWS and Cloud Fundamentals Compute and scaling.md#aws-010>) · [AWS-011](<02 - AWS and Cloud Fundamentals Compute and scaling.md#aws-011>) · [AWS-012](<02 - AWS and Cloud Fundamentals Compute and scaling.md#aws-012>) · [AWS-013](<02 - AWS and Cloud Fundamentals Compute and scaling.md#aws-013>) · [AWS-014](<02 - AWS and Cloud Fundamentals Compute and scaling.md#aws-014>) · [AWS-015](<02 - AWS and Cloud Fundamentals Compute and scaling.md#aws-015>) · [AWS-016](<02 - AWS and Cloud Fundamentals Compute and scaling.md#aws-016>)

**Identity and security** · [AWS-017](<03 - AWS and Cloud Fundamentals Identity and security.md#aws-017>) · [AWS-018](<03 - AWS and Cloud Fundamentals Identity and security.md#aws-018>) · [AWS-019](<03 - AWS and Cloud Fundamentals Identity and security.md#aws-019>) · [AWS-020](<03 - AWS and Cloud Fundamentals Identity and security.md#aws-020>) · [AWS-021](<03 - AWS and Cloud Fundamentals Identity and security.md#aws-021>) · [AWS-022](<03 - AWS and Cloud Fundamentals Identity and security.md#aws-022>) · [AWS-023](<03 - AWS and Cloud Fundamentals Identity and security.md#aws-023>)

**Storage and databases** · [AWS-024](<04 - AWS and Cloud Fundamentals Storage and databases.md#aws-024>) · [AWS-025](<04 - AWS and Cloud Fundamentals Storage and databases.md#aws-025>) · [AWS-026](<04 - AWS and Cloud Fundamentals Storage and databases.md#aws-026>) · [AWS-027](<04 - AWS and Cloud Fundamentals Storage and databases.md#aws-027>) · [AWS-028](<04 - AWS and Cloud Fundamentals Storage and databases.md#aws-028>) · [AWS-029](<04 - AWS and Cloud Fundamentals Storage and databases.md#aws-029>) · [AWS-030](<04 - AWS and Cloud Fundamentals Storage and databases.md#aws-030>) · [AWS-031](<04 - AWS and Cloud Fundamentals Storage and databases.md#aws-031>)

**Resilience and recovery** · [AWS-038](<06 - AWS and Cloud Fundamentals Resilience and recovery.md#aws-038>) · [AWS-039](<06 - AWS and Cloud Fundamentals Resilience and recovery.md#aws-039>) · [AWS-040](<06 - AWS and Cloud Fundamentals Resilience and recovery.md#aws-040>) · [AWS-041](<06 - AWS and Cloud Fundamentals Resilience and recovery.md#aws-041>) · [AWS-042](<06 - AWS and Cloud Fundamentals Resilience and recovery.md#aws-042>) · [AWS-043](<06 - AWS and Cloud Fundamentals Resilience and recovery.md#aws-043>) · [AWS-044](<06 - AWS and Cloud Fundamentals Resilience and recovery.md#aws-044>)

**Messaging and events** · [AWS-032](<05 - AWS and Cloud Fundamentals Messaging and events.md#aws-032>) · [AWS-033](<05 - AWS and Cloud Fundamentals Messaging and events.md#aws-033>) · [AWS-034](<05 - AWS and Cloud Fundamentals Messaging and events.md#aws-034>) · [AWS-035](<05 - AWS and Cloud Fundamentals Messaging and events.md#aws-035>) · [AWS-036](<05 - AWS and Cloud Fundamentals Messaging and events.md#aws-036>) · [AWS-037](<05 - AWS and Cloud Fundamentals Messaging and events.md#aws-037>)

**Operations and cost** · [AWS-045](<07 - AWS and Cloud Fundamentals Operations and cost.md#aws-045>) · [AWS-046](<07 - AWS and Cloud Fundamentals Operations and cost.md#aws-046>) · [AWS-047](<07 - AWS and Cloud Fundamentals Operations and cost.md#aws-047>) · [AWS-048](<07 - AWS and Cloud Fundamentals Operations and cost.md#aws-048>) · [AWS-049](<07 - AWS and Cloud Fundamentals Operations and cost.md#aws-049>) · [AWS-050](<07 - AWS and Cloud Fundamentals Operations and cost.md#aws-050>)

## By exercise

**Trace** · [AWS-001](<01 - AWS and Cloud Fundamentals Networking and delivery.md#aws-001>) · [AWS-033](<05 - AWS and Cloud Fundamentals Messaging and events.md#aws-033>) · [AWS-021](<03 - AWS and Cloud Fundamentals Identity and security.md#aws-021>) · [AWS-036](<05 - AWS and Cloud Fundamentals Messaging and events.md#aws-036>) · [AWS-043](<06 - AWS and Cloud Fundamentals Resilience and recovery.md#aws-043>)

**Choose** · [AWS-009](<02 - AWS and Cloud Fundamentals Compute and scaling.md#aws-009>) · [AWS-032](<05 - AWS and Cloud Fundamentals Messaging and events.md#aws-032>) · [AWS-025](<04 - AWS and Cloud Fundamentals Storage and databases.md#aws-025>) · [AWS-006](<01 - AWS and Cloud Fundamentals Networking and delivery.md#aws-006>) · [AWS-030](<04 - AWS and Cloud Fundamentals Storage and databases.md#aws-030>) · [AWS-016](<02 - AWS and Cloud Fundamentals Compute and scaling.md#aws-016>)

**Diagnose** · [AWS-002](<01 - AWS and Cloud Fundamentals Networking and delivery.md#aws-002>) · [AWS-018](<03 - AWS and Cloud Fundamentals Identity and security.md#aws-018>) · [AWS-045](<07 - AWS and Cloud Fundamentals Operations and cost.md#aws-045>) · [AWS-027](<04 - AWS and Cloud Fundamentals Storage and databases.md#aws-027>) · [AWS-013](<02 - AWS and Cloud Fundamentals Compute and scaling.md#aws-013>) · [AWS-041](<06 - AWS and Cloud Fundamentals Resilience and recovery.md#aws-041>) · [AWS-048](<07 - AWS and Cloud Fundamentals Operations and cost.md#aws-048>) · [AWS-008](<01 - AWS and Cloud Fundamentals Networking and delivery.md#aws-008>)

**Design** · [AWS-017](<03 - AWS and Cloud Fundamentals Identity and security.md#aws-017>) · [AWS-011](<02 - AWS and Cloud Fundamentals Compute and scaling.md#aws-011>) · [AWS-026](<04 - AWS and Cloud Fundamentals Storage and databases.md#aws-026>) · [AWS-005](<01 - AWS and Cloud Fundamentals Networking and delivery.md#aws-005>) · [AWS-020](<03 - AWS and Cloud Fundamentals Identity and security.md#aws-020>) · [AWS-040](<06 - AWS and Cloud Fundamentals Resilience and recovery.md#aws-040>) · [AWS-047](<07 - AWS and Cloud Fundamentals Operations and cost.md#aws-047>) · [AWS-035](<05 - AWS and Cloud Fundamentals Messaging and events.md#aws-035>) · [AWS-029](<04 - AWS and Cloud Fundamentals Storage and databases.md#aws-029>) · [AWS-022](<03 - AWS and Cloud Fundamentals Identity and security.md#aws-022>) · [AWS-042](<06 - AWS and Cloud Fundamentals Resilience and recovery.md#aws-042>) · [AWS-037](<05 - AWS and Cloud Fundamentals Messaging and events.md#aws-037>) · [AWS-049](<07 - AWS and Cloud Fundamentals Operations and cost.md#aws-049>) · [AWS-044](<06 - AWS and Cloud Fundamentals Resilience and recovery.md#aws-044>)

**Compare** · [AWS-024](<04 - AWS and Cloud Fundamentals Storage and databases.md#aws-024>) · [AWS-038](<06 - AWS and Cloud Fundamentals Resilience and recovery.md#aws-038>) · [AWS-010](<02 - AWS and Cloud Fundamentals Compute and scaling.md#aws-010>) · [AWS-004](<01 - AWS and Cloud Fundamentals Networking and delivery.md#aws-004>) · [AWS-046](<07 - AWS and Cloud Fundamentals Operations and cost.md#aws-046>) · [AWS-034](<05 - AWS and Cloud Fundamentals Messaging and events.md#aws-034>) · [AWS-014](<02 - AWS and Cloud Fundamentals Compute and scaling.md#aws-014>) · [AWS-007](<01 - AWS and Cloud Fundamentals Networking and delivery.md#aws-007>) · [AWS-031](<04 - AWS and Cloud Fundamentals Storage and databases.md#aws-031>)

**Explain** · [AWS-003](<01 - AWS and Cloud Fundamentals Networking and delivery.md#aws-003>) · [AWS-039](<06 - AWS and Cloud Fundamentals Resilience and recovery.md#aws-039>) · [AWS-019](<03 - AWS and Cloud Fundamentals Identity and security.md#aws-019>) · [AWS-023](<03 - AWS and Cloud Fundamentals Identity and security.md#aws-023>)

**Evaluate** · [AWS-012](<02 - AWS and Cloud Fundamentals Compute and scaling.md#aws-012>) · [AWS-028](<04 - AWS and Cloud Fundamentals Storage and databases.md#aws-028>) · [AWS-015](<02 - AWS and Cloud Fundamentals Compute and scaling.md#aws-015>) · [AWS-050](<07 - AWS and Cloud Fundamentals Operations and cost.md#aws-050>)
