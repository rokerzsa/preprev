# High-Level Design interview index

**Worked extension** · [Elasticsearch Catalog Search](<../../../Design Pattern and System Design/04 System Design Basics/04.22 - Design Pattern and System Design - Elasticsearch Catalog Search.md>)

[Master question index](<../../00.01 - Master Question Index.md>) · [All interview routes](<../../00.00 - Start Here.md>)

Treat numbers as illustrative workloads. State the consistency requirement and what evidence would change the design. Try the question before opening the answer. Ranks reflect study priority.

## Ranks 1 to 10

**1.** [HLD-008](<02 - High-Level Design Commerce and booking.md#hld-008>) · Design ticket sales for a popular show. How do you keep browsing fast without selling a seat twice?

**2.** [HLD-015](<03 - High-Level Design Storage and distribution.md#hld-015>) · Design a URL shortener for a billion redirects a day. How do you handle hot links and collisions?

**3.** [HLD-001](<01 - High-Level Design Requirements and capacity.md#hld-001>) · How do you turn a vague system design prompt into a defensible architecture in 45 minutes?

**4.** [HLD-016](<03 - High-Level Design Storage and distribution.md#hld-016>) · How would you enforce per-customer API limits across a fleet of gateways?

**5.** [HLD-023](<04 - High-Level Design Messaging and collaboration.md#hld-023>) · Design a real-time chat service with offline delivery and ordered conversations.

**6.** [HLD-002](<01 - High-Level Design Requirements and capacity.md#hld-002>) · How do you estimate peak QPS, bandwidth, storage and concurrent work from daily usage?

**7.** [HLD-009](<02 - High-Level Design Commerce and booking.md#hld-009>) · Design a payment service that survives timeouts and duplicate callbacks without charging twice.

**8.** [HLD-029](<05 - High-Level Design Media and discovery.md#hld-029>) · Design a social feed. How does the design change when one author has millions of followers?

**9.** [HLD-024](<04 - High-Level Design Messaging and collaboration.md#hld-024>) · Design a multi-channel notification platform for transactional alerts and bulk campaigns.

**10.** [HLD-017](<03 - High-Level Design Storage and distribution.md#hld-017>) · Design a distributed cache for a read-heavy product catalogue. How would it survive a shard failure?

## Ranks 11 to 25

**11.** [HLD-010](<02 - High-Level Design Commerce and booking.md#hld-010>) · How would you design e-commerce checkout across carts, inventory, payment and fulfillment?

**12.** [HLD-003](<01 - High-Level Design Requirements and capacity.md#hld-003>) · How do you choose between a relational database, a key-value store and a search index for one product?

**13.** [HLD-030](<05 - High-Level Design Media and discovery.md#hld-030>) · Design a video streaming service from upload to playback.

**14.** [HLD-025](<04 - High-Level Design Messaging and collaboration.md#hld-025>) · Design a file synchronization service across laptops and phones.

**15.** [HLD-018](<03 - High-Level Design Storage and distribution.md#hld-018>) · How would you choose a partition key and handle a tenant that outgrows one shard?

**16.** [HLD-031](<05 - High-Level Design Media and discovery.md#hld-031>) · Design low-latency search autocomplete with frequent popularity updates.

**17.** [HLD-044](<07 - High-Level Design Reliability and evolution.md#hld-044>) · A dependency gets slow and retries take down the entire API. How would you contain the failure?

**18.** [HLD-036](<06 - High-Level Design Platforms and processing.md#hld-036>) · Design centralized logging for thousands of services. How do you control ingestion and query costs?

**19.** [HLD-037](<06 - High-Level Design Platforms and processing.md#hld-037>) · Design a distributed job scheduler for millions of reminders with retries and cancellation.

**20.** [HLD-011](<02 - High-Level Design Commerce and booking.md#hld-011>) · Design ride matching for a busy city. How do you prevent two riders getting the same driver?

**21.** [HLD-004](<01 - High-Level Design Requirements and capacity.md#hld-004>) · When should an API return synchronously and when should it return an operation ID?

**22.** [HLD-045](<07 - High-Level Design Reliability and evolution.md#hld-045>) · How would you keep a service available across regions without losing acknowledged writes?

**23.** [HLD-038](<06 - High-Level Design Platforms and processing.md#hld-038>) · Design real-time analytics for a dashboard showing the last five minutes.

**24.** [HLD-032](<05 - High-Level Design Media and discovery.md#hld-032>) · Design product search and rebuild the index while live updates continue.

**25.** [HLD-005](<01 - High-Level Design Requirements and capacity.md#hld-005>) · How would you design cursor pagination for a changing feed without skipping tied entries?

## Ranks 26 to 50

**26.** [HLD-026](<04 - High-Level Design Messaging and collaboration.md#hld-026>) · Design a collaborative document editor with offline edits and undo.

**27.** [HLD-012](<02 - High-Level Design Commerce and booking.md#hld-012>) · Design a food delivery platform from restaurant acceptance to live courier tracking.

**28.** [HLD-019](<03 - High-Level Design Storage and distribution.md#hld-019>) · How do you provide read-your-writes when routing reads to replicas?

**29.** [HLD-039](<06 - High-Level Design Platforms and processing.md#hld-039>) · Design an online assessment platform for a synchronized exam start and submission deadline.

**30.** [HLD-033](<05 - High-Level Design Media and discovery.md#hld-033>) · Design a video conferencing service for small meetings and large classrooms.

**31.** [HLD-046](<07 - High-Level Design Reliability and evolution.md#hld-046>) · What happens when a queue grows faster than workers can drain it?

**32.** [HLD-040](<06 - High-Level Design Platforms and processing.md#hld-040>) · Design an AI chatbot that streams replies under a latency and cost budget.

**33.** [HLD-041](<06 - High-Level Design Platforms and processing.md#hld-041>) · Design a document question-answering system that respects access changes and cites its sources.

**34.** [HLD-042](<06 - High-Level Design Platforms and processing.md#hld-042>) · Design a web crawler that stays within per-site budgets and avoids repeated work.

**35.** [HLD-020](<03 - High-Level Design Storage and distribution.md#hld-020>) · How would you allocate globally unique IDs without a central call for every write?

**36.** [HLD-047](<07 - High-Level Design Reliability and evolution.md#hld-047>) · Average latency looks fine, but users complain about slow pages. How would you find the bottleneck?

**37.** [HLD-006](<01 - High-Level Design Requirements and capacity.md#hld-006>) · How do you define availability and latency objectives that reflect real user actions?

**38.** [HLD-027](<04 - High-Level Design Messaging and collaboration.md#hld-027>) · How do you deliver live updates to a million connected clients during a reconnect storm?

**39.** [HLD-021](<03 - High-Level Design Storage and distribution.md#hld-021>) · How would you migrate a large live table to a new partitioning scheme without losing writes?

**40.** [HLD-048](<07 - High-Level Design Reliability and evolution.md#hld-048>) · How would you design and test disaster recovery for a regional outage?

**41.** [HLD-034](<05 - High-Level Design Media and discovery.md#hld-034>) · A viral video overwhelms the origin despite a CDN. What would you change?

**42.** [HLD-013](<02 - High-Level Design Commerce and booking.md#hld-013>) · How would you reconcile an internal payment ledger against a provider settlement file?

**43.** [HLD-043](<06 - High-Level Design Platforms and processing.md#hld-043>) · Design a webhook delivery platform for slow or unavailable customer endpoints.

**44.** [HLD-007](<01 - High-Level Design Requirements and capacity.md#hld-007>) · Would you start with a modular monolith or microservices for a new product?

**45.** [HLD-028](<04 - High-Level Design Messaging and collaboration.md#hld-028>) · How would you implement deletion across primary records, replicas, caches, indexes and backups?

**46.** [HLD-022](<03 - High-Level Design Storage and distribution.md#hld-022>) · How would you decide whether to precompute a dashboard or calculate it on demand?

**47.** [HLD-049](<07 - High-Level Design Reliability and evolution.md#hld-049>) · A deployment is healthy in one zone but fails after losing a second zone. How would you size redundancy?

**48.** [HLD-035](<05 - High-Level Design Media and discovery.md#hld-035>) · How would you launch a recommendation system before you have much interaction data?

**49.** [HLD-050](<07 - High-Level Design Reliability and evolution.md#hld-050>) · Your cloud bill doubled with only modest traffic growth. How would you redesign for cost?

**50.** [HLD-014](<02 - High-Level Design Commerce and booking.md#hld-014>) · Revisit ticketing for a global sale. What changes when the write region becomes unreachable mid-payment?

## By topic

**Commerce and booking** · [HLD-008](<02 - High-Level Design Commerce and booking.md#hld-008>) · [HLD-009](<02 - High-Level Design Commerce and booking.md#hld-009>) · [HLD-010](<02 - High-Level Design Commerce and booking.md#hld-010>) · [HLD-011](<02 - High-Level Design Commerce and booking.md#hld-011>) · [HLD-012](<02 - High-Level Design Commerce and booking.md#hld-012>) · [HLD-013](<02 - High-Level Design Commerce and booking.md#hld-013>) · [HLD-014](<02 - High-Level Design Commerce and booking.md#hld-014>)

**Storage and distribution** · [HLD-015](<03 - High-Level Design Storage and distribution.md#hld-015>) · [HLD-016](<03 - High-Level Design Storage and distribution.md#hld-016>) · [HLD-017](<03 - High-Level Design Storage and distribution.md#hld-017>) · [HLD-018](<03 - High-Level Design Storage and distribution.md#hld-018>) · [HLD-019](<03 - High-Level Design Storage and distribution.md#hld-019>) · [HLD-020](<03 - High-Level Design Storage and distribution.md#hld-020>) · [HLD-021](<03 - High-Level Design Storage and distribution.md#hld-021>) · [HLD-022](<03 - High-Level Design Storage and distribution.md#hld-022>)

**Requirements and capacity** · [HLD-001](<01 - High-Level Design Requirements and capacity.md#hld-001>) · [HLD-002](<01 - High-Level Design Requirements and capacity.md#hld-002>) · [HLD-003](<01 - High-Level Design Requirements and capacity.md#hld-003>) · [HLD-004](<01 - High-Level Design Requirements and capacity.md#hld-004>) · [HLD-005](<01 - High-Level Design Requirements and capacity.md#hld-005>) · [HLD-006](<01 - High-Level Design Requirements and capacity.md#hld-006>) · [HLD-007](<01 - High-Level Design Requirements and capacity.md#hld-007>)

**Messaging and collaboration** · [HLD-023](<04 - High-Level Design Messaging and collaboration.md#hld-023>) · [HLD-024](<04 - High-Level Design Messaging and collaboration.md#hld-024>) · [HLD-025](<04 - High-Level Design Messaging and collaboration.md#hld-025>) · [HLD-026](<04 - High-Level Design Messaging and collaboration.md#hld-026>) · [HLD-027](<04 - High-Level Design Messaging and collaboration.md#hld-027>) · [HLD-028](<04 - High-Level Design Messaging and collaboration.md#hld-028>)

**Media and discovery** · [HLD-029](<05 - High-Level Design Media and discovery.md#hld-029>) · [HLD-030](<05 - High-Level Design Media and discovery.md#hld-030>) · [HLD-031](<05 - High-Level Design Media and discovery.md#hld-031>) · [HLD-032](<05 - High-Level Design Media and discovery.md#hld-032>) · [HLD-033](<05 - High-Level Design Media and discovery.md#hld-033>) · [HLD-034](<05 - High-Level Design Media and discovery.md#hld-034>) · [HLD-035](<05 - High-Level Design Media and discovery.md#hld-035>)

**Reliability and evolution** · [HLD-044](<07 - High-Level Design Reliability and evolution.md#hld-044>) · [HLD-045](<07 - High-Level Design Reliability and evolution.md#hld-045>) · [HLD-046](<07 - High-Level Design Reliability and evolution.md#hld-046>) · [HLD-047](<07 - High-Level Design Reliability and evolution.md#hld-047>) · [HLD-048](<07 - High-Level Design Reliability and evolution.md#hld-048>) · [HLD-049](<07 - High-Level Design Reliability and evolution.md#hld-049>) · [HLD-050](<07 - High-Level Design Reliability and evolution.md#hld-050>)

**Platforms and processing** · [HLD-036](<06 - High-Level Design Platforms and processing.md#hld-036>) · [HLD-037](<06 - High-Level Design Platforms and processing.md#hld-037>) · [HLD-038](<06 - High-Level Design Platforms and processing.md#hld-038>) · [HLD-039](<06 - High-Level Design Platforms and processing.md#hld-039>) · [HLD-040](<06 - High-Level Design Platforms and processing.md#hld-040>) · [HLD-041](<06 - High-Level Design Platforms and processing.md#hld-041>) · [HLD-042](<06 - High-Level Design Platforms and processing.md#hld-042>) · [HLD-043](<06 - High-Level Design Platforms and processing.md#hld-043>)

## By exercise

**Design** · [HLD-008](<02 - High-Level Design Commerce and booking.md#hld-008>) · [HLD-015](<03 - High-Level Design Storage and distribution.md#hld-015>) · [HLD-016](<03 - High-Level Design Storage and distribution.md#hld-016>) · [HLD-023](<04 - High-Level Design Messaging and collaboration.md#hld-023>) · [HLD-009](<02 - High-Level Design Commerce and booking.md#hld-009>) · [HLD-029](<05 - High-Level Design Media and discovery.md#hld-029>) · [HLD-024](<04 - High-Level Design Messaging and collaboration.md#hld-024>) · [HLD-017](<03 - High-Level Design Storage and distribution.md#hld-017>) · [HLD-010](<02 - High-Level Design Commerce and booking.md#hld-010>) · [HLD-030](<05 - High-Level Design Media and discovery.md#hld-030>) · [HLD-025](<04 - High-Level Design Messaging and collaboration.md#hld-025>) · [HLD-031](<05 - High-Level Design Media and discovery.md#hld-031>) · [HLD-036](<06 - High-Level Design Platforms and processing.md#hld-036>) · [HLD-037](<06 - High-Level Design Platforms and processing.md#hld-037>) · [HLD-011](<02 - High-Level Design Commerce and booking.md#hld-011>) · [HLD-045](<07 - High-Level Design Reliability and evolution.md#hld-045>) · [HLD-038](<06 - High-Level Design Platforms and processing.md#hld-038>) · [HLD-032](<05 - High-Level Design Media and discovery.md#hld-032>) · [HLD-026](<04 - High-Level Design Messaging and collaboration.md#hld-026>) · [HLD-012](<02 - High-Level Design Commerce and booking.md#hld-012>) · [HLD-039](<06 - High-Level Design Platforms and processing.md#hld-039>) · [HLD-033](<05 - High-Level Design Media and discovery.md#hld-033>) · [HLD-040](<06 - High-Level Design Platforms and processing.md#hld-040>) · [HLD-041](<06 - High-Level Design Platforms and processing.md#hld-041>) · [HLD-042](<06 - High-Level Design Platforms and processing.md#hld-042>) · [HLD-020](<03 - High-Level Design Storage and distribution.md#hld-020>) · [HLD-021](<03 - High-Level Design Storage and distribution.md#hld-021>) · [HLD-043](<06 - High-Level Design Platforms and processing.md#hld-043>) · [HLD-028](<04 - High-Level Design Messaging and collaboration.md#hld-028>) · [HLD-014](<02 - High-Level Design Commerce and booking.md#hld-014>)

**Explain** · [HLD-001](<01 - High-Level Design Requirements and capacity.md#hld-001>)

**Evaluate** · [HLD-002](<01 - High-Level Design Requirements and capacity.md#hld-002>) · [HLD-019](<03 - High-Level Design Storage and distribution.md#hld-019>) · [HLD-046](<07 - High-Level Design Reliability and evolution.md#hld-046>) · [HLD-006](<01 - High-Level Design Requirements and capacity.md#hld-006>) · [HLD-034](<05 - High-Level Design Media and discovery.md#hld-034>) · [HLD-022](<03 - High-Level Design Storage and distribution.md#hld-022>) · [HLD-050](<07 - High-Level Design Reliability and evolution.md#hld-050>)

**Choose** · [HLD-003](<01 - High-Level Design Requirements and capacity.md#hld-003>) · [HLD-018](<03 - High-Level Design Storage and distribution.md#hld-018>) · [HLD-048](<07 - High-Level Design Reliability and evolution.md#hld-048>) · [HLD-007](<01 - High-Level Design Requirements and capacity.md#hld-007>) · [HLD-035](<05 - High-Level Design Media and discovery.md#hld-035>)

**Diagnose** · [HLD-044](<07 - High-Level Design Reliability and evolution.md#hld-044>) · [HLD-047](<07 - High-Level Design Reliability and evolution.md#hld-047>) · [HLD-049](<07 - High-Level Design Reliability and evolution.md#hld-049>)

**Compare** · [HLD-004](<01 - High-Level Design Requirements and capacity.md#hld-004>)

**Trace** · [HLD-005](<01 - High-Level Design Requirements and capacity.md#hld-005>) · [HLD-027](<04 - High-Level Design Messaging and collaboration.md#hld-027>) · [HLD-013](<02 - High-Level Design Commerce and booking.md#hld-013>)
