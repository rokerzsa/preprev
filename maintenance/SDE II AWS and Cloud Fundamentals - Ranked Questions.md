# AWS and Cloud Fundamentals — 50 ranked SDE II interview questions

[Coverage review](<SDE II AWS and Cloud Fundamentals - Coverage Review.md>) · [Ranking notes](#ranking-notes)

Trace the workload first, choose a service and identify the constraint that would change your choice. IDs stay fixed across rank changes.

## Ranks 1 to 10

### AWS-001

**1.** Walk me through a browser request to a Java API running in private AWS subnets. Where does TLS terminate?

*Networking and delivery · Trace · Medium*

### AWS-009

**2.** Where would you run a Java 21 API, a nightly import and a bursty webhook on AWS?

*Compute and scaling · Choose · Medium*

### AWS-002

**3.** A private service reaches S3 but times out calling a payment provider. How do you trace the network path?

*Networking and delivery · Diagnose · Hard*

### AWS-017

**4.** How should an application read objects from one S3 bucket without embedded access keys?

*Identity and security · Design · Medium*

### AWS-024

**5.** When would you use S3, EBS, EFS or a database? What survives replacing a container?

*Storage and databases · Compare · Easy*

### AWS-038

**6.** How do RDS Multi-AZ, read replicas and backups solve different problems?

*Resilience and recovery · Compare · Medium*

### AWS-003

**7.** What makes a subnet public or private, and why might a public subnet instance still be unreachable?

*Networking and delivery · Explain · Easy*

### AWS-032

**8.** How would you choose between SQS, SNS, EventBridge and Kafka for order events?

*Messaging and events · Choose · Medium*

### AWS-018

**9.** A deployment starts getting AccessDenied on S3. What evidence would you collect first?

*Identity and security · Diagnose · Hard*

### AWS-010

**10.** When would you choose an Application Load Balancer, Network Load Balancer or API Gateway?

*Compute and scaling · Compare · Medium*

## Ranks 11 to 20

### AWS-004

**11.** How are security groups different from network ACLs? Trace a database connection.

*Networking and delivery · Compare · Easy*

### AWS-025

**12.** Would you store orders in RDS or DynamoDB? What access patterns change the answer?

*Storage and databases · Choose · Medium*

### AWS-011

**13.** How would you scale a stateless API for a sudden traffic spike without overwhelming its database?

*Compute and scaling · Design · Hard*

### AWS-039

**14.** What is the difference between a Region, an Availability Zone and an edge location?

*Resilience and recovery · Explain · Easy*

### AWS-045

**15.** Cloud spend doubled while successful orders stayed flat. Where would you start?

*Operations and cost · Diagnose · Medium*

### AWS-033

**16.** A worker processes an SQS message twice. What caused it and how would you protect the business effect?

*Messaging and events · Trace · Medium*

### AWS-019

**17.** How do IAM users, roles, policies and temporary sessions fit together?

*Identity and security · Explain · Easy*

### AWS-012

**18.** When is Lambda a poor fit even if the workload is intermittent?

*Compute and scaling · Evaluate · Medium*

### AWS-026

**19.** Design direct browser uploads to S3 that survive an application restart.

*Storage and databases · Design · Medium*

### AWS-046

**20.** When would you use CloudWatch, CloudTrail and distributed tracing to investigate an outage?

*Operations and cost · Compare · Easy*

## Ranks 21 to 30

### AWS-005

**21.** How would you use Route 53 and CloudFront to serve a web application and keep personalized responses private?

*Networking and delivery · Design · Medium*

### AWS-027

**22.** A DynamoDB table is throttling despite spare aggregate capacity. What do you check?

*Storage and databases · Diagnose · Hard*

### AWS-020

**23.** How would you rotate a database credential without taking down the application?

*Identity and security · Design · Medium*

### AWS-034

**24.** When would you use an SQS FIFO queue instead of a standard queue?

*Messaging and events · Compare · Medium*

### AWS-040

**25.** An operator deleted production rows. How would you restore the missing data safely?

*Resilience and recovery · Design · Hard*

### AWS-013

**26.** An ECS task runs locally but cannot pull its image or start in a private subnet. How do you investigate?

*Compute and scaling · Diagnose · Medium*

### AWS-006

**27.** How do gateway endpoints and interface endpoints differ? When can they reduce NAT usage?

*Networking and delivery · Choose · Medium*

### AWS-028

**28.** What consistency can you expect after writing an S3 object? Why might users still see the old version?

*Storage and databases · Evaluate · Medium*

### AWS-021

**29.** A role can read an unencrypted object but fails on one encrypted with a customer managed KMS key. Why?

*Identity and security · Trace · Medium*

### AWS-041

**30.** Your API spans two zones but fails when one disappears. What was missing?

*Resilience and recovery · Diagnose · Hard*

## Ranks 31 to 40

### AWS-047

**31.** What alarms would you create for a customer-facing checkout service on AWS?

*Operations and cost · Design · Medium*

### AWS-035

**32.** How would you handle poison messages, retry storms and safe redrive from a dead-letter queue?

*Messaging and events · Design · Medium*

### AWS-014

**33.** How would you choose On-Demand, Spot and commitment-based compute pricing?

*Compute and scaling · Compare · Medium*

### AWS-029

**34.** How do you keep database connections under control when Lambda concurrency spikes?

*Storage and databases · Design · Hard*

### AWS-007

**35.** When would you use VPC peering, Transit Gateway or PrivateLink to connect services?

*Networking and delivery · Compare · Medium*

### AWS-022

**36.** How should a workload in one AWS account access a bucket in another account?

*Identity and security · Design · Hard*

### AWS-030

**37.** How would you choose S3 storage classes and lifecycle rules for rarely accessed files?

*Storage and databases · Choose · Medium*

### AWS-036

**38.** An S3 upload triggers a processing function twice and events arrive out of order. What should happen?

*Messaging and events · Trace · Hard*

### AWS-048

**39.** NAT gateway costs increased after moving workloads into private subnets. How would you reduce them?

*Operations and cost · Diagnose · Medium*

### AWS-042

**40.** How do RTO and RPO change your choice of backup, pilot light, warm standby or active-active?

*Resilience and recovery · Design · Hard*

## Ranks 41 to 50

### AWS-015

**41.** ECS has added tasks, but latency is unchanged. Which scaling signal would you change?

*Compute and scaling · Evaluate · Medium*

### AWS-023

**42.** What does the shared responsibility model mean for EC2, RDS and Lambda owners?

*Identity and security · Explain · Easy*

### AWS-037

**43.** Would you orchestrate an order workflow with Step Functions or let services react to events?

*Messaging and events · Design · Medium*

### AWS-008

**44.** DNS resolves and targets are healthy, yet clients see intermittent 502 and 504 responses. What would you inspect?

*Networking and delivery · Diagnose · Hard*

### AWS-031

**45.** When would you use ElastiCache instead of another database replica or CloudFront?

*Storage and databases · Compare · Medium*

### AWS-049

**46.** How would you separate development and production accounts while keeping deployments repeatable?

*Operations and cost · Design · Medium*

### AWS-043

**47.** What happens to a running application during an RDS failover, and how should it reconnect?

*Resilience and recovery · Trace · Hard*

### AWS-016

**48.** A nightly batch must finish before business hours. How would you design compute, checkpoints and recovery?

*Compute and scaling · Choose · Medium*

### AWS-050

**49.** How would you prove a managed service is worth its extra cost for a small team?

*Operations and cost · Evaluate · Medium*

### AWS-044

**50.** Design an AWS order service that remains safe through a zone outage and a delayed payment callback.

*Resilience and recovery · Design · Hard*

## Ranking notes

Priorities are editorial SDE II study recommendations. The examples use illustrative workloads and AWS documentation for service behavior. They do not claim measured interview frequencies.
