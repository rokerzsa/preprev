# Production Engineering and Troubleshooting — 50 ranked SDE II interview questions

[Coverage review](<SDE II Production Engineering and Troubleshooting - Coverage Review.md>) · [Ranking notes](#ranking-notes)

For each symptom, predict what the next observation would distinguish before opening the worked evidence. All incident figures and excerpts are fictional. IDs stay fixed across rank changes.

## Ranks 1 to 10

### PROD-001

**1.** Customers report checkout failures after a deployment. What do you do in the first five minutes?

*Triage and telemetry · Diagnose · Medium*

### PROD-002

**2.** Average latency is stable but p99 doubled for one tenant. How do you isolate the cause?

*Triage and telemetry · Diagnose · Hard*

### PROD-021

**3.** Why did checkout start returning 503s?

*Traffic and releases · Diagnose · Hard*

### PROD-030

**4.** The database pool is exhausted and adding API replicas makes it worse. What next?

*Data and queues · Diagnose · Hard*

### PROD-011

**5.** A Java service is using several cores and requests are slow. How do you find the hot code?

*JVM and Linux · Diagnose · Medium*

### PROD-003

**6.** Where would you look for logs on AWS if a failing request ID is missing from the application logs?

*Triage and telemetry · Trace · Easy*

### PROD-012

**7.** A Java container is killed but its heap graph looks normal. How would you investigate?

*JVM and Linux · Diagnose · Hard*

### PROD-022

**8.** How would you distinguish a 500, 502, 503 and 504 in a multi-hop request path?

*Traffic and releases · Compare · Easy*

### PROD-013

**9.** Heap usage keeps climbing. What would convince you there is a memory leak?

*JVM and Linux · Diagnose · Medium*

### PROD-031

**10.** Kafka consumer lag is growing. Would you immediately add consumers?

*Data and queues · Diagnose · Hard*

## Ranks 11 to 20

### PROD-004

**11.** What should wake an on-call engineer, and how would you set an alert for low traffic?

*Triage and telemetry · Design · Medium*

### PROD-032

**12.** Redis fails during peak traffic. How do you protect the database and preserve checkout?

*Data and queues · Diagnose · Hard*

### PROD-023

**13.** A Pod repeatedly restarts after a release. How would you distinguish an application exit from a probe failure?

*Traffic and releases · Diagnose · Medium*

### PROD-014

**14.** Linux shows a high load average but CPU usage is modest. What does that suggest?

*JVM and Linux · Diagnose · Medium*

### PROD-015

**15.** A filesystem stays full after a large log was deleted. How do you explain and fix it?

*JVM and Linux · Diagnose · Medium*

### PROD-033

**16.** A database migration coincides with write timeouts. How would you restore service safely?

*Data and queues · Diagnose · Hard*

### PROD-005

**17.** How do metrics, logs and traces work together during an incident?

*Triage and telemetry · Explain · Easy*

### PROD-024

**18.** A dependency times out and retries multiply traffic. How do you contain the cascade?

*Traffic and releases · Diagnose · Hard*

### PROD-039

**19.** How would you load-test an API before a tenfold morning surge?

*Reliability and capacity · Design · Medium*

### PROD-045

**20.** The graphs are green again but orders remain pending. Can you close the incident?

*Recovery and ownership · Trace · Medium*

## Ranks 21 to 30

### PROD-016

**21.** A service reports too many open files. How do you distinguish leaks from legitimate concurrency?

*JVM and Linux · Diagnose · Medium*

### PROD-025

**22.** The process is alive but clients see connection refused or timeouts. How do you narrow it down?

*Traffic and releases · Trace · Easy*

### PROD-034

**23.** Database CPU is low but query latency is high. What evidence would you seek?

*Data and queues · Diagnose · Medium*

### PROD-040

**24.** How do you turn a 99.9% SLO into an error budget and a release decision?

*Reliability and capacity · Evaluate · Easy*

### PROD-006

**25.** Users say the page is slow but the API dashboard looks healthy. What could the dashboard miss?

*Triage and telemetry · Diagnose · Medium*

### PROD-026

**26.** A deployment succeeds but only some instances use the new configuration. How would you prove drift?

*Traffic and releases · Diagnose · Medium*

### PROD-027

**27.** Database authentication failures start after secret rotation. How do you recover without a restart storm?

*Traffic and releases · Diagnose · Medium*

### PROD-017

**28.** The disk has free bytes but the application cannot create files. What else can run out?

*JVM and Linux · Diagnose · Medium*

### PROD-018

**29.** A Linux service gets permission denied after deployment. How do you debug it without broadening access blindly?

*JVM and Linux · Trace · Medium*

### PROD-035

**30.** A payment timed out and the reconciliation job failed. How do you recover the actual outcomes?

*Data and queues · Trace · Hard*

## Ranks 31 to 40

### PROD-041

**31.** How would you estimate safe capacity from throughput, latency and concurrency?

*Reliability and capacity · Evaluate · Medium*

### PROD-046

**32.** How would you handle an Availability Zone outage when surviving capacity is insufficient?

*Recovery and ownership · Design · Hard*

### PROD-047

**33.** How would you meet a five-minute RPO and thirty-minute RTO after losing a Region?

*Recovery and ownership · Design · Hard*

### PROD-007

**34.** Logs disappear from CloudWatch while the service still handles requests. What do you inspect?

*Triage and telemetry · Diagnose · Medium*

### PROD-019

**35.** The Java service has low CPU and no throughput. How do you distinguish a deadlock from a saturated executor?

*JVM and Linux · Diagnose · Medium*

### PROD-036

**36.** How do you drain a large queue without causing a second incident?

*Data and queues · Design · Hard*

### PROD-042

**37.** Cloud spend spikes overnight without more successful requests. How do you triage it?

*Reliability and capacity · Diagnose · Medium*

### PROD-028

**38.** A release breaks old clients but server status codes look normal. How would you isolate and mitigate it?

*Traffic and releases · Diagnose · Medium*

### PROD-008

**39.** How do you lead a major incident and communicate while the cause is unknown?

*Triage and telemetry · Trace · Medium*

### PROD-020

**40.** How do you stop a Java process gracefully on Linux, and what if it will not exit?

*JVM and Linux · Explain · Easy*

## Ranks 41 to 50

### PROD-009

**41.** Two dashboards disagree about the error rate. Which would you trust?

*Triage and telemetry · Evaluate · Medium*

### PROD-037

**42.** Customers see stale data after a successful update. How do you find the stale layer?

*Data and queues · Diagnose · Medium*

### PROD-043

**43.** How do you distinguish a brief burst from sustained capacity exhaustion?

*Reliability and capacity · Compare · Medium*

### PROD-048

**44.** How would you restore accidentally deleted records without overwriting valid later orders?

*Recovery and ownership · Trace · Hard*

### PROD-029

**45.** One region sees intermittent TLS failures after a certificate renewal. How do you narrow the fault?

*Traffic and releases · Diagnose · Medium*

### PROD-010

**46.** What telemetry would you add when a single customer report cannot be reproduced?

*Triage and telemetry · Design · Medium*

### PROD-038

**47.** How would you detect and repair duplicate events after a consumer restart?

*Data and queues · Diagnose · Hard*

### PROD-044

**48.** A load test passed, but production saturated at half the tested throughput. Why?

*Reliability and capacity · Evaluate · Medium*

### PROD-049

**49.** What should a useful post-incident review contain, and how do you prove prevention work helped?

*Recovery and ownership · Design · Medium*

### PROD-050

**50.** An outage combines rising latency, retries, failed payments and a growing backlog. Walk through recovery in order.

*Recovery and ownership · Design · Hard*

## Ranking notes

The editorial ranking prioritizes common generalist on-call decisions and realistic cross-layer follow-ups. It is not a count of employer-specific appearances.
