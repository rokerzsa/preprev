# GenAI and LLM fundamentals · Generation and sampling

[GenAI and LLM fundamentals interview index](<00 - GenAI and LLM fundamentals Interview Index.md>)

[Rank 8 · GENAI-021](#genai-021) · [Rank 28 · GENAI-022](#genai-022) · [Rank 35 · GENAI-023](#genai-023) · [Rank 47 · GENAI-024](#genai-024)

## GENAI-021

How do temperature, top-k and top-p change generation? Does temperature zero make a response correct or repeatable?

*Rank 8 · Generation and sampling · Compare · Medium*

> [!success]- Interview answer
>
> Temperature rescales logits before softmax. Lower positive temperatures concentrate probability on leading choices and higher ones flatten the distribution. Top-k keeps a fixed number of leading candidates. Top-p keeps the smallest leading set reaching a cumulative probability threshold. We renormalize the survivors before sampling. Zero temperature commonly requests greedy selection. That favors the highest score even when it’s wrong, and small numerical differences can change a close decision.

> [!example]- Reasoning and worked example
>
> Take probabilities 0.60, 0.25, 0.10 and 0.05. Top-k of two keeps the first two. Top-p of 0.9 needs three because two reach only 0.85. Under top-k the first token now has probability 0.60/0.85, approximately 0.706. For a different prefix with a 0.94 leader, the same top-p keeps only one.

> [!question]- Interviewer follow-ups
>
> **Why avoid dividing by zero?** Implement greedy selection directly with argmax.
>
> **Why can a tiny first difference matter?** The next step conditions on the selected token, changing the whole suffix.
>
> **How would you compare settings?** Freeze inputs and model version, repeat runs and measure task accuracy and variability separately.

> [!hint]- Quick revision
>
> Temperature changes concentration, k counts candidates, p counts mass. Test correctness independently.
>
> **Search terms** · sampling, nucleus, argmax, reproducibility
>
> [Reference](https://arxiv.org/abs/1904.09751)
>
> [Related question GENAI-001](<01 - GenAI and LLM fundamentals Models and tokens.md#genai-001>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)

## GENAI-022

How do logits become token probabilities? Compare logits [2, 0] at temperatures one and two.

*Rank 28 · Generation and sampling · Calculate · Medium*

> [!success]- Interview answer
>
> Logits are unnormalized scores. For a positive temperature I divide each score by the temperature, exponentiate and divide by the sum. At temperature one the first probability is exp(2) divided by exp(2) plus one, about 0.881. At temperature two the scaled scores are one and zero, so it falls to about 0.731. The leading token stays the same but sampling the alternative becomes more likely.

> [!example]- Reasoning and worked example
>
> The second token gets the remaining 0.119 or 0.269. A stable implementation subtracts the maximum scaled logit first. For [1001, 1000] this produces [0, −1], avoiding huge exponentials while preserving the same odds as [1, 0].

> [!question]- Interviewer follow-ups
>
> **Why does subtraction work?** The same exponential factor cancels from numerator and denominator.
>
> **Can a positive temperature reverse the ranking?** Division by a positive number preserves order.
>
> **Is 0.881 the probability a claim is true?** It describes a token choice under this decoding distribution.

> [!hint]- Quick revision
>
> Scale logits, subtract maximum, exponentiate and normalize.
>
> **Search terms** · logits, stable softmax, temperature
>
> [Reference](https://arxiv.org/abs/1706.03762)
>
> [Related question GENAI-021](<04 - GenAI and LLM fundamentals Generation and sampling.md#genai-021>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)

## GENAI-023

The model repeats itself or stops halfway through a valid answer. How would you distinguish sampling issues from a token limit or stop sequence?

*Rank 35 · Generation and sampling · Debug · Medium*

> [!success]- Interview answer
>
> I’d inspect the termination reason, actual token counts and the raw stream before touching sampling controls. A response ending at its output cap suggests a length issue. An early cut at a repeated delimiter suggests a configured stop string. If the provider returned a complete response, inspect transport and rendering. For loops, compare the repeated spans with examples and history in the prompt, then test decoding changes one at a time.

> [!example]- Reasoning and worked example
>
> A JSON array ends after item six every time at 256 generated tokens. Increase only the output allowance within the context budget and validate the entire array. If it still stops at the first blank line with varying token counts, inspect whether a blank line is configured as a stop sequence.

> [!question]- Interviewer follow-ups
>
> **Could greedy decoding loop?** Yes. A repeated prefix pattern can keep selecting the same continuation.
>
> **Why avoid blindly appending a retry?** It may repeat earlier items or corrupt structure. Validate and reconcile by item ID.
>
> **What if the client shows fewer tokens?** Compare received stream events with provider completion metadata and client cancellation logs.

> [!hint]- Quick revision
>
> Check termination evidence before changing decoding.
>
> **Search terms** · finish reason, repetition, truncation, stop sequence
>
> [Reference](https://arxiv.org/abs/1904.09751)
>
> [Related question GENAI-021](<04 - GenAI and LLM fundamentals Generation and sampling.md#genai-021>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)

## GENAI-024

When would you use greedy decoding, beam search or sampling? Can the best local token lead to a worse sequence?

*Rank 47 · Generation and sampling · Compare · Medium*

> [!success]- Interview answer
>
> Greedy decoding takes the highest-scoring next token at every step. Beam search keeps several promising prefixes and extends them, which can help in constrained sequence tasks like translation. Sampling draws from a distribution and is useful when several diverse outputs are welcome. A locally probable prefix can split into many weak continuations, so greedy choices can miss a more likely complete sequence.

> [!example]- Reasoning and worked example
>
> Assume exactly two tokens. A has probability 0.6 and B has 0.4. The best continuation after A has conditional probability 0.5, giving 0.30 jointly. After B the best continuation has probability 0.9, giving 0.36. Greedy picks A. A width-two beam retaining both prefixes can find the stronger B sequence.

> [!question]- Interviewer follow-ups
>
> **Does beam search guarantee the optimum?** A finite beam can prune the best eventual prefix.
>
> **Why add log probabilities?** Addition preserves product ranking for positive probabilities and avoids numerical underflow.
>
> **Does a more likely sequence mean a better answer?** Evaluate the task independently. Likelihood alone cannot verify a fact.

> [!hint]- Quick revision
>
> Greedy keeps one path, beam keeps several, sampling draws. Multiply conditional probabilities.
>
> **Search terms** · beam search, sequence likelihood, decoding
>
> [Reference](https://arxiv.org/abs/1904.09751)
>
> [Related question GENAI-021](<04 - GenAI and LLM fundamentals Generation and sampling.md#genai-021>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)
