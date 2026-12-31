# High-Level Design · Media and discovery

[High-Level Design interview index](<00 - High-Level Design Interview Index.md>)

[Rank 8 · HLD-029](#hld-029) · [Rank 13 · HLD-030](#hld-030) · [Rank 16 · HLD-031](#hld-031) · [Rank 24 · HLD-032](#hld-032) · [Rank 30 · HLD-033](#hld-033) · [Rank 41 · HLD-034](#hld-034) · [Rank 48 · HLD-035](#hld-035)

## HLD-029

Design a social feed. How does the design change when one author has millions of followers?

*Rank 8 · Media and discovery · Design · Medium*

> [!success]- Interview answer
>
> I’d store posts once, maintain a follow graph and serve a ranked page of post IDs. Push ordinary posts into active follower inboxes asynchronously. For very large authors, pull recent candidates at read time and merge them with the inbox. Hydrate the final set in a batch and enforce current visibility before returning content.

> [!example]- Reasoning and worked example
>
> ~~~text
> Post → author log → fan-out → follower inbox
> Reader → merge inbox + high-fanout authors → rank → hydrate
> ~~~
>
> At 1,000 ordinary posts per second and 200 eligible followers each, push costs 200,000 inbox inserts per second. If measured capacity is also 200,000 inserts/s, one celebrity post to ten million followers represents 50 seconds of exclusive work. With ordinary arrivals continuing, there is no spare capacity to clear the extra backlog. At 250,000 inserts/s, the spare 50,000/s clears it in 200 seconds. Pulling that author avoids the burst but adds read work. Choose the cutoff from measured active readership and freshness targets.

> [!question]- Interviewer follow-ups
>
> **What if a user unfollows before fan-out catches up?** Recheck the current relationship at read time and clean old entries asynchronously.
>
> **How do you prevent duplicates during a policy switch?** Merge by post ID and include a stable sort tie-breaker.
>
> **Why store IDs instead of complete posts?** A single authoritative edit or deletion can be reflected without rewriting every inbox.

> [!hint]- Quick revision
>
> Compare follower writes with active reader cost. Recheck visibility during hydration.
>
> **Search terms** · news feed fanout on write read celebrity ranking
>
> [Reference](https://aws.amazon.com/builders-library/avoiding-insurmountable-queue-backlogs/) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-023](<04 - High-Level Design Messaging and collaboration.md#hld-023>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-030

Design a video streaming service from upload to playback.

*Rank 13 · Media and discovery · Design · Medium*

> [!success]- Interview answer
>
> I’d upload the original directly to object storage using a scoped upload session. A durable job generates several bitrate renditions, segments and a manifest. Publish a version only after the required outputs are complete. Players fetch the manifest and choose segments based on bandwidth and buffer health. Edge caches serve the bulk of the bytes.

> [!example]- Reasoning and worked example
>
> ~~~text
> Uploader → object store → transcode queue → renditions + manifest
> Player → CDN → origin storage on miss
> ~~~
>
> With 100,000 viewers averaging 4 Mb/s, delivery needs 400 Gb/s. At a 95% byte hit rate the origin still supplies about 20 Gb/s, ignoring overhead. If a required rendition fails halfway, leave the previous version active or show processing on a first upload. An optional incomplete rendition may be omitted. Verify every referenced segment, then switch the manifest pointer only if the source version is still current. Finish an older retry last and check that playback stays on the newer version.
>
> For short internal clips on reliable links, start with one compatible file if startup and buffering meet targets. Add adaptive renditions when slower clients stall, and edge delivery when origin traffic becomes limiting. Pilot the new manifest with a viewer cohort and compare rebuffering and startup delay. Keep the previous playable version available for rollback under the same access rules.

> [!question]- Interviewer follow-ups
>
> **Why multiple bitrates?** Clients can reduce quality before a slow link empties the playback buffer.
>
> **What if everyone starts the same new video?** Prewarm opening segments and coalesce simultaneous origin misses.
>
> **Which metric matters beyond request latency?** Startup delay, playback failures and time spent rebuffering directly describe viewer experience.

> [!hint]- Quick revision
>
> Publish complete manifests, adapt quality and size the origin from byte misses.
>
> **Search terms** · video streaming HLS CDN bitrate transcode manifest
>
> [Reference](https://www.rfc-editor.org/rfc/rfc8216.html) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-002](<01 - High-Level Design Requirements and capacity.md#hld-002>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-031

Design low-latency search autocomplete with frequent popularity updates.

*Rank 16 · Media and discovery · Design · Medium*

> [!success]- Interview answer
>
> I’d normalize query text by language and serve a small ranked list per popular prefix from memory. Generate a base index from approved terms and update a small overlay from recent aggregate activity. Merge and filter at query time. For less common prefixes, traverse a compact prefix index. Allow a slightly stale ranking but enforce removals promptly.

> [!example]- Reasoning and worked example
>
> ~~~text
> Query events → counts → base prefix index + recent changes
> Keystroke → debounce → prefix lookup → filter and rank
> ~~~
>
> Two million popular prefixes with ten eight-byte candidate IDs each need 160 MB for IDs alone. Scores, strings, index nodes and replicas add overhead. If updates arrive faster than rebuilding the base, refresh the overlay every minute and publish a new consistent base periodically. For cumulative scores, publish a base and matching overlay as one generation. Base score 10 through position 100 plus one hit each at 101 and 102 gives 12. A new base through 102 already contains both hits. Apply only deltas after its cutoff and verify the score stays 12. Ignore older replies when the user has already typed more.

> [!question]- Interviewer follow-ups
>
> **Why not scan every matching term?** Short prefixes can match millions of candidates and exceed the keystroke budget.
>
> **What if a term must disappear now?** Apply a current suppression filter at serving time before the next rebuild.
>
> **What if the overlay fails?** Serve the last known base ranking under the same safety filters.
>
> **Can old autocomplete entries leak a removed phrase when the overlay fails?** Keep mandatory suppressions separate from optional rankings. Simulate loss of the overlay after removal and verify the old prefix cannot return the phrase. Withhold affected suggestions if suppression cannot be verified.

> [!hint]- Quick revision
>
> Precompute popular candidates, merge recent signals and discard outdated replies.
>
> **Search terms** · autocomplete prefix trie ranking overlay latency
>
> [Reference](https://aws.amazon.com/builders-library/caching-challenges-and-strategies/) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-003](<01 - High-Level Design Requirements and capacity.md#hld-003>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-032

Design product search and rebuild the index while live updates continue.

*Rank 24 · Media and discovery · Design · Hard*

> [!success]- Interview answer
>
> I’d keep product records authoritative and serve full-text queries from a versioned search projection. For a rebuild, establish a consistent snapshot and corresponding change-log position. Build the next index while retaining later events, replay through a known checkpoint and compare counts, deletions, relevance and lag. For the comparison, pause both indexers at a shared contiguous barrier while the log retains new writes. Refresh both indexes and verify searchable IDs and revisions against the same source cut. Replace one expected ID with an unrelated ID in a test. Equal counts must still block promotion. Switch the read alias as one operation after validation, inspect the actual target on a lost reply and resume both feeds.

> [!example]- Reasoning and worked example
>
> ~~~text
> Catalogue snapshot → index v2 ← ordered changes
> Queries → read alias → v1, then v2
> Validation → shadow comparison → cutover or rollback
> ~~~
>
> At 10,000 documents per second, 100 million products take 10,000 seconds to index. If 2,000 changes per second accumulate during the build, there are 20 million changes to catch up. A replay path consuming 7,000 per second has 5,000 per second net capacity, requiring another 4,000 seconds under steady load.
>
> An indexed SKU lookup can stay on the product store. Add a projection if measured ranking quality or query isolation requires it. Before rebuilding, check replay capacity under dual indexing. At 2,000 changes/s applied, this backlog never shrinks. Postpone the switch. After cutover, if v1 falls behind, catch it up and repeat the shared comparison before reversing the alias.

> [!question]- Interviewer follow-ups
>
> **How do you stop a stale backfill overwriting a newer update?** Compare source versions for both updates and deletion markers.
>
> **What if the old index must support rollback?** Keep its change feed current until the rollback window closes.
>
> **What if the log expires before replay?** Extend retention before starting or create a fresh consistent snapshot and restart from its checkpoint.

> [!hint]- Quick revision
>
> Pair snapshot and log position. Check net catch-up capacity and keep rollback current.
>
> **Search terms** · search reindex alias CDC snapshot catch up
>
> [Reference](https://www.elastic.co/guide/en/elasticsearch/reference/current/aliases.html) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-003](<01 - High-Level Design Requirements and capacity.md#hld-003>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-033

Design a video conferencing service for small meetings and large classrooms.

*Rank 30 · Media and discovery · Design · Hard*

> [!success]- Interview answer
>
> I’d separate signaling and room membership from media transport. A small peer mesh is simple but each sender uploads a copy per peer. A selective forwarding unit receives streams and forwards chosen layers to subscribers. For classrooms, cap active publishers and let viewers subscribe to the teacher and selected speakers. For one-way broadcasts with relaxed latency, consider segmented streaming.

> [!example]- Reasoning and worked example
>
> ~~~text
> Clients → signaling → room membership
> Publishers → regional media forwarder → selected subscriber layers
> ~~~
>
> At 2 Mb/s per video, an eight-person full mesh requires each sender to upload 14 Mb/s. A forwarder receiving one layer per publisher reduces that upload to about 2 Mb/s, but forwarding every stream to seven peers costs the server 112 Mb/s in outbound video before overhead. A classroom of 500 viewing one 2 Mb/s presenter instead needs roughly 1 Gb/s outbound.

> [!question]- Interviewer follow-ups
>
> **Does a forwarder remove receiver bandwidth limits?** No. Limit subscriptions, choose lower layers and prioritize audio.
>
> **Why avoid mixing all streams by default?** Server-side mixing can reduce client work at the cost of processing and layout flexibility.
>
> **What if the media node fails?** Reassign the room, reconnect participants and republish tracks while preserving room identity.

> [!hint]- Quick revision
>
> Count sender copies and server egress. Match topology to who actually speaks.
>
> **Search terms** · video conferencing mesh SFU classroom bandwidth
>
> [Reference](https://www.rfc-editor.org/rfc/rfc7667.html) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-030](<05 - High-Level Design Media and discovery.md#hld-030>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-034

A viral video overwhelms the origin despite a CDN. What would you change?

*Rank 41 · Media and discovery · Evaluate · Medium*

> [!success]- Interview answer
>
> I’d measure byte hit rate by rendition, segment and edge region, then inspect how the cache key varies. Per-user query fields can split identical public bytes across millions of keys. Separate access checks from reusable segment identity only when authorization remains enforced. Use immutable versioned segments, regional shielding and request coalescing for simultaneous cold misses.

> [!example]- Reasoning and worked example
>
> ~~~text
> Player → authorized edge → regional shield → object origin
>                  ↘ cache key by asset, version, rendition and segment
> ~~~
>
> One million viewers at 3 Mb/s demand 3 Tb/s. A 98% byte hit rate still leaves 60 Gb/s for the origin before shielding. Raising it to 99.8% cuts that to about 6 Gb/s. For byte ranges, cache the whole object and slice correctly or include the range in the identity. Verify segments 7 and 8 never alias and an expired token cannot read a warm segment. Compare misses for identical bytes across tokens and monitor origin traffic when a new rendition first publishes.

> [!question]- Interviewer follow-ups
>
> **Why can request hit rate look better?** Many tiny manifest hits can conceal misses on large media segments.
>
> **Can I ignore all query parameters?** Only remove fields proven irrelevant to representation selection after access checks.
>
> **What if the shield fails?** Bound direct origin traffic and degrade quality or stagger startup to avoid a stampede.

> [!hint]- Quick revision
>
> Measure bytes and key cardinality before expanding origin capacity.
>
> **Search terms** · viral video CDN origin shielding cache fragmentation
>
> [Reference](https://www.rfc-editor.org/rfc/rfc9111.html) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-030](<05 - High-Level Design Media and discovery.md#hld-030>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-035

How would you launch a recommendation system before you have much interaction data?

*Rank 48 · Media and discovery · Choose · Medium*

> [!success]- Interview answer
>
> I’d start with a measurable baseline such as recent popular items within an eligible category and use product metadata for new items. Separate candidate retrieval from ranking and final availability or policy checks. Record impressions as well as actions so evaluation has a denominator. Add behavior-based ranking only after the data supports a reliable comparison.

> [!example]- Reasoning and worked example
>
> ~~~text
> Catalogue and events → candidate sources → ranking → eligibility filter
> Impressions and actions → evaluation → next ranking version
> ~~~
>
> Retrieve 200 candidates, score them and return 20 available items. At 1,000 requests per second that means 200,000 candidate scores per second before reuse. If ranking exceeds its time budget, serve a cached category list with the same final filters. Evaluate conversion, variety and latency against the baseline.

> [!question]- Interviewer follow-ups
>
> **How does a new user get recommendations?** Use current context or explicit preferences with a general fallback.
>
> **Why track impressions?** An unclicked item may simply have never been shown.
>
> **How do you avoid a popularity loop?** Reserve controlled exploration and monitor exposure across item groups alongside user outcomes.

> [!hint]- Quick revision
>
> Start with a baseline, measure exposure and keep eligibility checks on the fallback path.
>
> **Search terms** · recommendation cold start candidate generation ranking evaluation
>
> [Reference](https://developers.google.com/machine-learning/recommendation/overview/types) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-029](<05 - High-Level Design Media and discovery.md#hld-029>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)
