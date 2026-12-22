# GenAI and LLM fundamentals · Training and adaptation

[GenAI and LLM fundamentals interview index](<00 - GenAI and LLM fundamentals Interview Index.md>)

[Rank 9 · GENAI-015](#genai-015) · [Rank 18 · GENAI-016](#genai-016) · [Rank 25 · GENAI-017](#genai-017) · [Rank 36 · GENAI-018](#genai-018) · [Rank 42 · GENAI-019](#genai-019) · [Rank 49 · GENAI-020](#genai-020)

## GENAI-015

How do pretraining, supervised instruction tuning, preference alignment and in-context examples differ? Which change model weights?

*Rank 9 · Training and adaptation · Compare · Medium*

> [!success]- Interview answer
>
> In causal pretraining the model learns to predict subsequent tokens across a large corpus. Supervised instruction tuning uses demonstrations of desired responses to requests. Preference alignment uses judgments about which responses are better to steer behavior, for example through direct preference optimization. Those training stages update learned parameters, possibly just adapters. In-context examples instead show the model a pattern inside the current request. Ordinary inference leaves the learned parameters unchanged.

> [!example]- Reasoning and worked example
>
> For ticket routing, pretraining can supply the meaning of “charged twice”. Supervised pairs teach the output label BILLING. Reviewers may prefer a clarifying question over guessing for vague messages. To try a new label today, include examples in the prompt and measure performance on unseen tickets before deciding whether to train.

> [!question]- Interviewer follow-ups
>
> **Do I need a separate reward model?** Direct preference optimization can use chosen and rejected responses directly.
>
> **Will the label persist in a new session?** Prompt-only demonstrations must be provided again unless the application restores them.
>
> **Why split tickets by thread?** Replies can repeat the original text and inflate apparent generalization.

> [!hint]- Quick revision
>
> Predict text, imitate demonstrations, learn preferences, condition on examples.
>
> **Search terms** · pretraining, supervised fine-tuning, DPO, in-context learning
>
> [Reference](https://arxiv.org/abs/2305.18290)
>
> [Related question GENAI-025](<05 - GenAI and LLM fundamentals Prompting and application design.md#genai-025>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)

## GENAI-016

How does a language model learn from a sentence without a human labeling each word? What is the loss measuring?

*Rank 18 · Training and adaptation · Explain · Medium*

> [!success]- Interview answer
>
> The text supplies its own labels. In causal language modeling each position predicts the following token using only the prefix through that position. During training we know the actual next token and penalize the model by the negative logarithm of the probability it assigned to that token. We average over the scored positions and use gradients to adjust parameters. A confident mistake incurs a large penalty.

> [!example]- Reasoning and worked example
>
> Suppose the tokens are “we”, “ship”, “today”. The input positions “we” and “ship” target “ship” and “today”. If the correct token probabilities are 0.5 and 0.25, the losses are about 0.693 and 1.386 using natural logs. The mean is about 1.040. Raising the second probability to 0.5 reduces the mean to 0.693.

> [!question]- Interviewer follow-ups
>
> **Why can training score both positions in parallel?** The complete training sequence is available and a causal mask prevents looking ahead.
>
> **What is teacher forcing here?** Each prediction conditions on the real preceding tokens even when an earlier prediction was wrong.
>
> **Does lower loss prove better support answers?** It shows improved likelihood on the evaluated tokens. Test task success separately.

> [!hint]- Quick revision
>
> Shift targets by one, hide the future, minimize mean negative log probability.
>
> **Search terms** · self-supervision, cross-entropy, teacher forcing, next token
>
> [Reference](https://arxiv.org/abs/1706.03762)
>
> [Related question GENAI-015](<03 - GenAI and LLM fundamentals Training and adaptation.md#genai-015>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)

## GENAI-017

What is fine-tuning and how does LoRA reduce trainable parameters? Show the difference for a 100 by 100 matrix with rank four.

*Rank 25 · Training and adaptation · Explain · Hard*

> [!success]- Interview answer
>
> Fine-tuning continues training a pretrained model on examples for a specific behavior or task. A full update can change every entry of a selected weight matrix. LoRA freezes that matrix and learns a low-rank update represented by the product of two smaller matrices. With rank four, a 100 by 100 matrix needs a 100 by 4 factor and a 4 by 100 factor. That gives 800 trainable entries instead of 10,000 for this layer.

> [!example]- Reasoning and worked example
>
> For an input vector of length 100, project down to four coordinates and back up to 100. Add the scaled result to the frozen layer’s output. The update has rank at most four. The 92% reduction in trainable entries applies to this matrix. We still need the original weights to run the model.

> [!question]- Interviewer follow-ups
>
> **What does a higher rank buy?** More capacity for the update at the cost of more parameters and optimizer state.
>
> **Does the whole training run use 92% less memory?** No. Base weights, activations and other layers remain.
>
> **How do you choose rank?** Compare validation quality, general ability and training cost across a few settings.

> [!hint]- Quick revision
>
> Freeze W, train two factors, count r times the sum of dimensions.
>
> **Search terms** · LoRA, low rank adaptation, parameter-efficient fine-tuning
>
> [Reference](https://arxiv.org/abs/2106.09685)
>
> [Related question GENAI-015](<03 - GenAI and LLM fundamentals Training and adaptation.md#genai-015>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)

## GENAI-018

How do supervised tuning, RLHF and direct preference optimization use different training examples? Why can preference and truth diverge?

*Rank 36 · Training and adaptation · Compare · Medium*

> [!success]- Interview answer
>
> Supervised tuning learns to imitate a demonstration for a prompt. In a common reinforcement learning from human feedback pipeline, reviewers compare responses, those comparisons train a reward model and a policy is optimized against that reward while limiting drift from a reference. Direct preference optimization trains on chosen and rejected answers relative to a reference policy without a separate reward-model training stage. All depend on what reviewers actually reward.

> [!example]- Reasoning and worked example
>
> A reviewer prefers “Your refund will arrive tomorrow” over “The payment provider has not confirmed a date.” If the reviewer sees no transaction record, repeated preferences may reward confident guesses. Give reviewers the source record and score supported claims separately from helpfulness and tone.

> [!question]- Interviewer follow-ups
>
> **Is preference feedback always binary?** Rankings can also yield pairs of preferred and rejected responses.
>
> **What is the reference for?** It provides a baseline for how strongly training changes relative response probabilities.
>
> **How would you detect a truthfulness regression?** Evaluate cases with known evidence, including cases where the right response acknowledges missing data.

> [!hint]- Quick revision
>
> Demonstrate, learn a reward or optimize preferences directly. Verify facts separately.
>
> **Search terms** · RLHF, DPO, reward model, preference bias
>
> [Reference](https://arxiv.org/abs/2305.18290)
>
> [Related question GENAI-015](<03 - GenAI and LLM fundamentals Training and adaptation.md#genai-015>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)

## GENAI-019

A team proposes quantization, distillation or LoRA to lower serving cost. Which changes the deployed computation and what would you benchmark?

*Rank 42 · Training and adaptation · Choose · Medium*

> [!success]- Interview answer
>
> Quantization represents weights or activations at lower precision. It can reduce memory traffic and accelerate inference when the hardware and kernels support it. Distillation trains a student to reproduce a teacher’s behavior, often deploying a smaller network. LoRA trains small updates to a frozen base. Merging an adapter can avoid extra adapter operations, but the original dense model still runs. I’d benchmark each on target hardware under realistic load.

> [!example]- Reasoning and worked example
>
> One billion weights at 16 bits occupy about two decimal gigabytes. Four-bit storage needs about half a gigabyte before scales and metadata. The runtime still needs cache and activation memory. Compare peak memory, throughput, tail latency, cost per successful request and rare-task accuracy at the same prompt lengths.

> [!question]- Interviewer follow-ups
>
> **Does four-bit storage guarantee fourfold speed?** Conversion overhead and unsupported operations can erase gains.
>
> **What can a student lose?** Rare capabilities missing from its training examples. Test difficult slices separately.
>
> **When might LoRA save serving memory?** Multiple tasks can share one base with separate adapters instead of separate full model copies.

> [!hint]- Quick revision
>
> Shrink precision, train a student or share a base. Measure deployed behavior.
>
> **Search terms** · quantization, distillation, adapters, inference cost
>
> [Reference](https://arxiv.org/abs/2305.14314)
>
> [Related question GENAI-017](<03 - GenAI and LLM fundamentals Training and adaptation.md#genai-017>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)

## GENAI-020

What are an epoch, batch, training step and checkpoint? With 1,000 examples and batches of 64, how many updates occur per epoch?

*Rank 49 · Training and adaptation · Explain · Easy*

> [!success]- Interview answer
>
> An epoch is one pass through the training dataset. A batch is a group of examples processed together. I’d clarify whether step means a batch or an optimizer update because gradient accumulation can separate them. A checkpoint saves state at a training boundary. With one update per batch and the last partial batch retained, 1,000 examples at 64 per batch produce 16 updates.

> [!example]- Reasoning and worked example
>
> Fifteen full batches account for 960 examples and the final batch has 40. Dropping the remainder gives 15 updates and skips 40 examples that epoch. If we keep all 16 batches and accumulate gradients across four batches per update, we perform four optimizer updates.

> [!question]- Interviewer follow-ups
>
> **Does shuffling change this count?** Reordering the same examples leaves the count unchanged.
>
> **What should a resumable checkpoint contain?** Model and optimizer state, scheduler progress, training position and relevant random and sampler state.
>
> **Why care about the short batch?** Averaging batch means equally can overweight each example in the short batch.

> [!hint]- Quick revision
>
> Count batches, check the remainder, then account for accumulation.
>
> **Search terms** · epoch, optimizer step, gradient accumulation, checkpoint
>
> [Reference](https://docs.pytorch.org/tutorials/beginner/saving_loading_models.html)
>
> [Related question GENAI-035](<06 - GenAI and LLM fundamentals ML foundations.md#genai-035>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)
