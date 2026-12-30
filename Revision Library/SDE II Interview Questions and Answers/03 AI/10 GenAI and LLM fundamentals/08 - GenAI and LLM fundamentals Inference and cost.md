# GenAI and LLM fundamentals · Inference and cost

[GenAI and LLM fundamentals interview index](<00 - GenAI and LLM fundamentals Interview Index.md>)

[Rank 12 · GENAI-045](#genai-045) · [Rank 23 · GENAI-046](#genai-046) · [Rank 30 · GENAI-047](#genai-047) · [Rank 34 · GENAI-048](#genai-048) · [Rank 41 · GENAI-049](#genai-049) · [Rank 46 · GENAI-050](#genai-050)

## GENAI-045

A chatbot became slower and more expensive. Which measurements separate retrieval, prompt processing and generation?

*Rank 12 · Inference and cost · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d trace one request across the application and model boundary. Measure retrieval, prompt assembly, queue time where observable, time to first token and time from first to last token. Prompt processing is often called prefill. I’d compare similar requests by input length, output length, retries and model version. I’d divide total spend including failed attempts by successful resolutions so shorter but less useful replies don’t look cheaper.

> [!example]- Reasoning and worked example
>
> Suppose retrieval takes 200 ms, assembly 50 ms, the model call takes 750 ms to first token and streaming takes another 2 seconds. With sequential work that’s 3 seconds total. If retrieval stays flat while model time to first token doubles, replay identical prompts under comparable load before blaming longer context. Spending £12 on 80 resolutions costs £0.15 each.

> [!question]- Interviewer follow-ups
>
> **Does first-token time isolate prefill?** It can include network transit, queueing and the first decode step.
>
> **Can streaming reduce total cost?** It improves perceived responsiveness. Savings require less billed work, for example cancellation that stops generation.
>
> **Why inspect p95?** A small fraction of very long requests may dominate user complaints while the median stays flat.

> [!hint]- Quick revision
>
> Trace each stage, compare like workloads, price a resolved task.
>
> **Search terms** · TTFT, prefill, decode throughput, cost per resolution
>
> [Reference](https://arxiv.org/abs/2401.08671)
>
> [Related question GENAI-039](<07 - GenAI and LLM fundamentals Evaluation and reliability.md#genai-039>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)

## GENAI-046

What happens during prefill and decoding? How does a key-value cache speed up generation and what does it cost?

*Rank 23 · Inference and cost · Explain · Hard*

> [!success]- Interview answer
>
> Prefill processes the prompt, computes per-layer keys and values and produces scores for the first output token. During decoding each new token attends to earlier positions. In a causal model adding a suffix cannot change the earlier positions, so the server can reuse their keys and values. That saves repeated computation, but the cache grows with sequence length and concurrent requests. Reading the accumulated cache still takes time.

> [!example]- Reasoning and worked example
>
> Assume 12 layers, 4 key-value heads per layer, 64 numbers per head and two bytes per number. Storing both keys and values takes 12 × 4 × 64 × 2 × 2 = 12,288 bytes per token. At 2,048 positions that’s 24 MiB for one sequence before allocator overhead. Ten independent sequences need 240 MiB under these assumptions.

> [!question]- Interviewer follow-ups
>
> **Why not cache every old query?** A new position uses its own query against earlier keys and values.
>
> **Does decoding become constant time?** With full attention each new query still reads a growing prefix.
>
> **Can two requests share a prefix?** Reuse requires compatible model state and identical prefix processing, with isolation rules enforced by the serving system.

> [!hint]- Quick revision
>
> Prefill builds state. Decode appends to it. Budget keys and values per position and layer.
>
> **Search terms** · KV cache, prefill, decode, memory footprint
>
> [Reference](https://arxiv.org/abs/2309.06180)
>
> [Related question GENAI-045](<08 - GenAI and LLM fundamentals Inference and cost.md#genai-045>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)

## GENAI-047

A request uses 2,000 input and 500 output tokens at hypothetical prices of $2 and $8 per million respectively. What do 10,000 requests cost, and how do retries affect the estimate?

*Rank 30 · Inference and cost · Calculate · Easy*

> [!success]- Interview answer
>
> Each request costs 2,000 times two dollars per million for input and 500 times eight dollars per million for output. That’s 0.004 dollars on each side, or 0.008 dollars per request. Ten thousand requests cost 80 dollars. I’d count billed attempts separately from user requests because a timeout can occur after the provider has already generated tokens.

> [!example]- Reasoning and worked example
>
> If 5% of the 10,000 requests each incur one additional full billed attempt, that’s 500 extra attempts at 0.008 dollars. Total cost rises to 84 dollars. If those extra attempts only consume input, the added cost is two dollars instead. Use usage records to reconcile partial responses.

> [!question]- Interviewer follow-ups
>
> **Does a 5% failure chance always mean 500 retries?** Only under that one-retry assumption in expectation. Repeated retries can add more.
>
> **Which tokens would you reduce first?** Here each output token costs four times an input token. Test shorter responses against task quality.
>
> **What about other costs?** Add retrieval, external services and infrastructure separately.

> [!hint]- Quick revision
>
> Price each token class, then count billed attempts and successful outcomes.
>
> **Search terms** · token pricing, retry cost, usage accounting
>
> [Reference](https://arxiv.org/abs/2211.09110)
>
> **After your attempt** · [Reconcile the bill after a retry](<../../../AI Engineering/03 Model Gateway/03.04 - AI Engineering - Prefix reuse.md#reconcile-reasoning-charges>) · [AI 2.13](<../../../AI Engineering/00.01 - AI Engineering - Topic directory.md#llm>)
>
> [Related question GENAI-045](<08 - GenAI and LLM fundamentals Inference and cost.md#genai-045>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)

## GENAI-048

How would you route requests between a small and a large model without sacrificing difficult cases?

*Rank 34 · Inference and cost · Design · Medium*

> [!success]- Interview answer
>
> I’d label a representative sample with outcomes from both models. Route clear low-risk cases to the smaller model and send ambiguous or high-impact cases directly to the stronger path when evaluation supports that choice. Add checks for invalid output or missing evidence and escalate failures. I’d also audit a random sample of apparently successful small-model answers because silent mistakes never trigger fallback.

> [!example]- Reasoning and worked example
>
> Suppose 80 of 100 requests go to a small model costing one unit, 20 go directly to a larger model costing five and 10 small requests need a second call to the larger one. Total cost is 80 + 100 + 50 = 230 units versus 500 for all-large. Compare difficult-case accuracy and the latency of those ten double calls.

> [!question]- Interviewer follow-ups
>
> **What if both models fail?** Provide a review path or request missing information.
>
> **Why not use self-reported certainty?** It can be poorly calibrated on unfamiliar inputs.
>
> **How do you detect routing drift?** Compare route mix and independently graded outcomes by task and language over time.

> [!hint]- Quick revision
>
> Measure both paths, route by risk, audit silent errors, count fallback twice.
>
> **Search terms** · model cascade, selective routing, fallback cost
>
> [Reference](https://arxiv.org/abs/2305.05176)
>
> [Related question GENAI-039](<07 - GenAI and LLM fundamentals Evaluation and reliability.md#genai-039>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)

## GENAI-049

When do batching, streaming and response caching improve user experience? Which can increase waiting time or return stale data?

*Rank 41 · Inference and cost · Compare · Medium*

> [!success]- Interview answer
>
> Batching combines requests to use hardware more efficiently, but waiting to fill a batch can increase latency at low traffic. Streaming displays tokens as they arrive, which helps users start reading before completion. A response cache can skip generation entirely when the same answer remains valid for the caller. I’d measure queue time, time to first useful output, completion latency and the correctness of cache hits.

> [!example]- Reasoning and worked example
>
> At midnight a single request waits 100 ms for a batch that never fills. Shorten the wait when traffic is sparse. Stream a long tutorial, but buffer structured output until validation finishes. Cache a public help answer by language and policy version. A personalized balance needs a fresh authorized read.
>
> Time a read-only policy reply from 0 ms. Event 1 at 120 ms says “Hello”. Event 2 at 380 ms gives the 14-day window. The connection drops at 410 ms before the exception arrives. Mark the attempt interrupted and the reply incomplete. First useful output took 380 ms and there is no completion time. On reconnect, resume after event 2 if the stream is durable. If the user explicitly cancels at 450 ms instead, propagate cancellation, suppress late events and keep the partial reply out of the completed-answer cache.

> [!question]- Interviewer follow-ups
>
> **Can a cache key be just the question?** Identical text can refer to different users, evidence or model settings.
>
> **How do you handle an urgent policy correction?** Change the version used in the key and invalidate affected entries.
>
> **Does streaming improve throughput?** It changes delivery timing. Measure model throughput separately.

> [!hint]- Quick revision
>
> Batch for utilization, stream for early reading, reuse only valid responses.
>
> **Search terms** · batching, streaming, cache invalidation
>
> [Reference](https://arxiv.org/abs/2309.06180)
>
> [Related question GENAI-045](<08 - GenAI and LLM fundamentals Inference and cost.md#genai-045>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)

## GENAI-050

Why can doubling prompt length cost more than twice the work for full attention? Does that mean end-to-end latency quadruples?

*Rank 46 · Inference and cost · Calculate · Hard*

> [!success]- Interview answer
>
> In full self-attention each query compares with keys across the sequence. With fixed head dimensions, doubling both axes of the score matrix gives four times as many entries. Causal attention uses a triangle of visible pairs and still grows quadratically. That describes one part of prompt processing. Feed-forward work, memory traffic, scheduling and generating the reply all affect observed latency.

> [!example]- Reasoning and worked example
>
> At 100 positions there are 5,050 visible causal pairs including the diagonal. At 200 there are 20,100. If attention originally took 10 ms and other linear work took 30 ms, an illustrative fourfold and twofold increase respectively gives about 100 ms versus 40 ms. That’s a 2.5 times increase overall.

> [!question]- Interviewer follow-ups
>
> **Does optimized attention have to store every score?** Tiled algorithms can avoid materializing the full matrix while computing exact attention.
>
> **What about one cached decode step?** One new query attends over the stored prefix, so its attention work grows linearly with prefix length.
>
> **How would you benchmark?** Vary input length while holding output length, batch size and hardware fixed.

> [!hint]- Quick revision
>
> Count query-key pairs, then separate prefill work from observed latency.
>
> **Search terms** · quadratic attention, prefill, FlashAttention
>
> [Reference](https://arxiv.org/abs/2205.14135)
>
> [Related question GENAI-046](<08 - GenAI and LLM fundamentals Inference and cost.md#genai-046>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)
