# High-Level Design — 50 ranked SDE II interview questions

[Coverage review](<SDE II High-Level Design - Coverage Review.md>) · [Ranking notes](#ranking-notes)

Draw the busiest path and name the write authority. All workload figures are illustrative interview assumptions. IDs stay fixed across rank changes.

## Ranks 1 to 10

### HLD-008

**1.** Design ticket sales for a popular show. How do you keep browsing fast without selling a seat twice?

*Commerce and booking · Design · Hard*

### HLD-015

**2.** Design a URL shortener for a billion redirects a day. How do you handle hot links and collisions?

*Storage and distribution · Design · Medium*

### HLD-001

**3.** How do you turn a vague system design prompt into a defensible architecture in 45 minutes?

*Requirements and capacity · Explain · Easy*

### HLD-016

**4.** How would you enforce per-customer API limits across a fleet of gateways?

*Storage and distribution · Design · Medium*

### HLD-023

**5.** Design a real-time chat service with offline delivery and ordered conversations.

*Messaging and collaboration · Design · Medium*

### HLD-002

**6.** How do you estimate peak QPS, bandwidth, storage and concurrent work from daily usage?

*Requirements and capacity · Evaluate · Easy*

### HLD-009

**7.** Design a payment service that survives timeouts and duplicate callbacks without charging twice.

*Commerce and booking · Design · Hard*

### HLD-029

**8.** Design a social feed. How does the design change when one author has millions of followers?

*Media and discovery · Design · Medium*

### HLD-024

**9.** Design a multi-channel notification platform for transactional alerts and bulk campaigns.

*Messaging and collaboration · Design · Medium*

### HLD-017

**10.** Design a distributed cache for a read-heavy product catalogue. How would it survive a shard failure?

*Storage and distribution · Design · Medium*

## Ranks 11 to 20

### HLD-010

**11.** How would you design e-commerce checkout across carts, inventory, payment and fulfillment?

*Commerce and booking · Design · Medium*

### HLD-003

**12.** How do you choose between a relational database, a key-value store and a search index for one product?

*Requirements and capacity · Choose · Easy*

### HLD-030

**13.** Design a video streaming service from upload to playback.

*Media and discovery · Design · Medium*

### HLD-025

**14.** Design a file synchronization service across laptops and phones.

*Messaging and collaboration · Design · Medium*

### HLD-018

**15.** How would you choose a partition key and handle a tenant that outgrows one shard?

*Storage and distribution · Choose · Hard*

### HLD-031

**16.** Design low-latency search autocomplete with frequent popularity updates.

*Media and discovery · Design · Medium*

### HLD-044

**17.** A dependency gets slow and retries take down the entire API. How would you contain the failure?

*Reliability and evolution · Diagnose · Hard*

### HLD-036

**18.** Design centralized logging for thousands of services. How do you control ingestion and query costs?

*Platforms and processing · Design · Medium*

### HLD-037

**19.** Design a distributed job scheduler for millions of reminders with retries and cancellation.

*Platforms and processing · Design · Medium*

### HLD-011

**20.** Design ride matching for a busy city. How do you prevent two riders getting the same driver?

*Commerce and booking · Design · Hard*

## Ranks 21 to 30

### HLD-004

**21.** When should an API return synchronously and when should it return an operation ID?

*Requirements and capacity · Compare · Easy*

### HLD-045

**22.** How would you keep a service available across regions without losing acknowledged writes?

*Reliability and evolution · Design · Hard*

### HLD-038

**23.** Design real-time analytics for a dashboard showing the last five minutes.

*Platforms and processing · Design · Medium*

### HLD-032

**24.** Design product search and rebuild the index while live updates continue.

*Media and discovery · Design · Hard*

### HLD-005

**25.** How would you design cursor pagination for a changing feed without skipping tied entries?

*Requirements and capacity · Trace · Medium*

### HLD-026

**26.** Design a collaborative document editor with offline edits and undo.

*Messaging and collaboration · Design · Hard*

### HLD-012

**27.** Design a food delivery platform from restaurant acceptance to live courier tracking.

*Commerce and booking · Design · Medium*

### HLD-019

**28.** How do you provide read-your-writes when routing reads to replicas?

*Storage and distribution · Evaluate · Medium*

### HLD-039

**29.** Design an online assessment platform for a synchronized exam start and submission deadline.

*Platforms and processing · Design · Hard*

### HLD-033

**30.** Design a video conferencing service for small meetings and large classrooms.

*Media and discovery · Design · Hard*

## Ranks 31 to 40

### HLD-046

**31.** What happens when a queue grows faster than workers can drain it?

*Reliability and evolution · Evaluate · Medium*

### HLD-040

**32.** Design an AI chatbot that streams replies under a latency and cost budget.

*Platforms and processing · Design · Medium*

### HLD-041

**33.** Design a document question-answering system that respects access changes and cites its sources.

*Platforms and processing · Design · Hard*

### HLD-042

**34.** Design a web crawler that stays within per-site budgets and avoids repeated work.

*Platforms and processing · Design · Medium*

### HLD-020

**35.** How would you allocate globally unique IDs without a central call for every write?

*Storage and distribution · Design · Medium*

### HLD-047

**36.** Average latency looks fine, but users complain about slow pages. How would you find the bottleneck?

*Reliability and evolution · Diagnose · Medium*

### HLD-006

**37.** How do you define availability and latency objectives that reflect real user actions?

*Requirements and capacity · Evaluate · Medium*

### HLD-027

**38.** How do you deliver live updates to a million connected clients during a reconnect storm?

*Messaging and collaboration · Trace · Medium*

### HLD-021

**39.** How would you migrate a large live table to a new partitioning scheme without losing writes?

*Storage and distribution · Design · Hard*

### HLD-048

**40.** How would you design and test disaster recovery for a regional outage?

*Reliability and evolution · Choose · Hard*

## Ranks 41 to 50

### HLD-034

**41.** A viral video overwhelms the origin despite a CDN. What would you change?

*Media and discovery · Evaluate · Medium*

### HLD-013

**42.** How would you reconcile an internal payment ledger against a provider settlement file?

*Commerce and booking · Trace · Medium*

### HLD-043

**43.** Design a webhook delivery platform for slow or unavailable customer endpoints.

*Platforms and processing · Design · Medium*

### HLD-007

**44.** Would you start with a modular monolith or microservices for a new product?

*Requirements and capacity · Choose · Easy*

### HLD-028

**45.** How would you implement deletion across primary records, replicas, caches, indexes and backups?

*Messaging and collaboration · Design · Hard*

### HLD-022

**46.** How would you decide whether to precompute a dashboard or calculate it on demand?

*Storage and distribution · Evaluate · Medium*

### HLD-049

**47.** A deployment is healthy in one zone but fails after losing a second zone. How would you size redundancy?

*Reliability and evolution · Diagnose · Medium*

### HLD-035

**48.** How would you launch a recommendation system before you have much interaction data?

*Media and discovery · Choose · Medium*

### HLD-050

**49.** Your cloud bill doubled with only modest traffic growth. How would you redesign for cost?

*Reliability and evolution · Evaluate · Medium*

### HLD-014

**50.** Revisit ticketing for a global sale. What changes when the write region becomes unreachable mid-payment?

*Commerce and booking · Design · Hard*

## Ranking notes

Priority reflects common generalist design conversations and the depth of follow-ups a case supports. This is an editorial ranking without measured company frequencies.
