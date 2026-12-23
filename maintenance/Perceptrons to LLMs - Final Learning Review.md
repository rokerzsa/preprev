# Perceptrons to LLMs — final learning review

These findings describe the original revision. The [gap closure review](<Perceptrons to LLMs - Gap Closure Review.md>) records the fixes and independent verification.

**Reviewed revision** `ddda8db` · [Reading index](<../Revision Library/Perceptrons to LLMs/00.00 - Perceptrons to LLMs - Reading Index.md>) · [Final project](<../Revision Library/Perceptrons to LLMs/00.03 - Perceptrons to LLMs - Implementation Roadmap.md>) · [Delivery checks](<Perceptrons to LLMs - Course Review.md>)

## Verdict

**Strong for revision. A first-time learner still needs help completing the project independently.** The lessons usually make one idea concrete, work through the arithmetic and ask the reader to apply it in a different case. The main problems occur when the reader must connect working examples across chapters. Keep the short lessons and fix those transitions first.

The intended reader can program and follow basic algebra but has never trained a neural network. The test was whether that reader could explain an operation, reproduce it, change an assumption, interpret the outcome and carry the result to the next step. A code block running successfully covers only part of this test.

## 1. Fix the project handoffs first

### The training examples cannot be compared as supplied

**Evidence.** [05.08](<../Revision Library/Perceptrons to LLMs/05 Natural Language Processing/05.08 - Perceptrons to LLMs - Neural language models.md>) lines 28–69 and [06.09](<../Revision Library/Perceptrons to LLMs/06 Sequence Models/06.09 - Perceptrons to LLMs - The fixed-context bottleneck.md>) lines 22–53 use the four characters in `catbat`. Their validation stream repeats `batcat`. [08.11](<../Revision Library/Perceptrons to LLMs/08 Transformers/08.11 - Perceptrons to LLMs - Decoder-only language model.md>) lines 36–75 builds a five-character model for `cats!` with four input positions. [09.04](<../Revision Library/Perceptrons to LLMs/09 Large Language Models/09.04 - Perceptrons to LLMs - Optimization and recovery.md>) lines 40–77 fits one example. [09.06](<../Revision Library/Perceptrons to LLMs/09 Large Language Models/09.06 - Perceptrons to LLMs - Evaluation and failure analysis.md>) line 53 then asks the reader to compare validation loss with the earlier models.

The early code is clearly labeled as a toy check. The gap is the missing transition from those checks to the comparable run requested in [00.03](<../Revision Library/Perceptrons to LLMs/00.03 - Perceptrons to LLMs - Implementation Roadmap.md>) lines 35–52 and 87–93. The earlier alphabet contains **b**, which the later model cannot encode. Reusing integer IDs silently changes their meaning. Comparing per-token losses across these outputs would be misleading.

**Reproduction.** All 22 scored two-character contexts with their targets in the toy validation stream occur in training. “ca” and “ba” both lead to “t”. The ambiguous suffix “at” leads to either “b” or “c”. Giving the model two letters instead of one cannot resolve that ambiguity here.

| Predictor on the same 22 targets | Mean loss in nats |
| --- | ---: |
| Add-one bigram in the lesson | 0.306204 |
| Two-character MLP, local run | 0.222151 |
| Unsmoothed one-character counts | 0.221817 |
| Unsmoothed two-character counts | 0.221817 |

The unsmoothed counts are a diagnostic on this particular stream. Unseen transitions would give infinite loss. The apparent MLP gain over the smoothed bigram does not establish that a longer context helped.

**Smallest useful change.** Keep the five-character wiring check. Add one shared experiment starting in 05.08. Use a support-ticket or autocomplete corpus with distinct training, validation and test examples. Fit one vocabulary on training text. Reserve a rule for unknowns. Save the tokenizer, split, target indices, boundary rules and one prompt. Let the model accept vocabulary size and context length. In 09.06, fill a single table for the bigram, MLP, RNN, LSTM and GPT on those same positions.

**Check.** First use “cat” and “bag” as a controlled contrast. After “a”, either “t” or “g” could follow. “ca” and “ba” resolve it. Then demonstrate a held-out example on the shared corpus. The reader should be able to distinguish learning a useful context from memorizing a repeating stream.

### The fine-tuning exercise exceeds the saved model’s capacity

[09.99](<../Revision Library/Perceptrons to LLMs/09 Large Language Models/09.99 - Perceptrons to LLMs - Large Language Models - Mixed Practice.md>) line 25 asks for a supervised update using the saved model. [09.09](<../Revision Library/Perceptrons to LLMs/09 Large Language Models/09.09 - Perceptrons to LLMs - Supervised fine-tuning.md>) lines 9–26 uses eight distinct token symbols in eleven slots. Even after dropping padding there are ten positions. The supplied checkpoint knows five character IDs and has four learned position rows. The example code correctly constructs a list of labels but never feeds that chat to the model. The two examples therefore run individually while the handoff remains unresolved.

**Repair.** Either reserve chat markers and sufficient context when building the shared model, or give a separate, explicitly labeled fine-tuning exercise with compatible data and a checkpoint. Show one masked loss and optimizer step. For the current two-turn example, only label positions 3, 4, 8 and 9 count. Their predicting rows are 2, 3, 7 and 8. Verify that prompt targets contribute no direct loss, while visible prompt content still influences the response.

### The final question needs a worked answer a learner can check

[07.09](<../Revision Library/Perceptrons to LLMs/07 Attention Mechanisms/07.09 - Perceptrons to LLMs - Gradients through attention.md>) lines 26–48 traces gradients into a query vector. [00.03](<../Revision Library/Perceptrons to LLMs/00.03 - Perceptrons to LLMs - Implementation Roadmap.md>) lines 105–112 asks how a particular character prediction reaches a **query projection weight**. The pieces are present, but no one example follows the same numbers through that chain. The roadmap currently sends a stuck reader back to the index.

**Proposed solution panel.** Use [08.11](<../Revision Library/Perceptrons to LLMs/08 Transformers/08.11 - Perceptrons to LLMs - Decoder-only language model.md>) exactly as seeded, before training, converted to double precision. For `cats`, inspect block 0, head 0, query row 3. The following independent CPU calculation illustrates a checkable answer. Values can change with library versions and initialization.

| Quantity | Observed value |
| --- | --- |
| IDs and next target | [0, 1, 2, 3] → 4 |
| Attention weights on c, a, t, s | [0.15989, 0.20099, 0.25841, 0.38071] |
| That head’s value mixture | [0.49005, −0.23544, −0.03828, −0.14894] |
| Probability of ! after the remaining layers and head | 0.0003203 |
| Loss for the **last target only** | 8.04624 nats |
| Gradient of block 0’s fused QKV weight [0,0] | −0.0006398559 by autograd |
| Central difference at h = 0.00001 | −0.0006398558 |

The head output is only an intermediate result. Trace the other heads, output projection, residual branches, second block, final normalization and vocabulary projection before using the final probability. On the return path, use `dL/dlogits = p − one_hot(target)`. For the row convention `Q = X Wq`, the weight gradient is `Xᵀ(dL/dQ)`. PyTorch stores this linear weight transposed. The first eight rows of this model’s fused projection are the query rows. A shared weight receives contributions from every position on a path to the selected loss. Contrast the untrained result with the memorized continuation in 09.04.

## 2. Correct specific explanations and recall prompts

The first three changes below address instructions or examples a reader can follow incorrectly. The remaining changes make the short explanations self-contained.

| Where | What the reader encounters | Suggested correction |
| --- | --- | --- |
| [02.99](<../Revision Library/Perceptrons to LLMs/02 Probability and Statistics/02.99 - Perceptrons to LLMs - Probability and Statistics - Mixed Practice.md>) lines 17, 25 | The exercise normalizes before adding smoothing. Its earlier wording can also suggest one distribution with 99 probabilities of 0.9. | Follow [02.09](<../Revision Library/Perceptrons to LLMs/02 Probability and Statistics/02.09 - Perceptrons to LLMs - Perplexity and baselines.md>) lines 13–21. Add one to **each count**, then divide by the new row total. For “banana”, [0,0,2] → [1,1,3] → [0.2,0.2,0.6]. Say “at 99 of 100 separate prediction positions” for the zero-probability case. |
| [08.09](<../Revision Library/Perceptrons to LLMs/08 Transformers/08.09 - Perceptrons to LLMs - Training and generation.md>) lines 32, 42, 48 | The model can emit only c, a, t, s and !, yet the example samples “o”. | Sample “t” and continue from “ct”. Explain why the reference probabilities from “ca” no longer apply. |
| [06.08](<../Revision Library/Perceptrons to LLMs/06 Sequence Models/06.08 - Perceptrons to LLMs - Encoder-decoder models.md>) lines 9–20 | The context arrow points into the decoder timeline and the wording puts emission before the update. | Draw the context initializing the decoder state. Use one explicit convention, “consume BOS → update state → predict tengo → consume tengo → predict hambre”. |
| [01.08](<../Revision Library/Perceptrons to LLMs/01 Calculus and Optimization/01.08 - Perceptrons to LLMs - Gradient descent.md>) lines 26–34, 46, 52 | With rate 1.5, weights 3, 1.5 and 2.25 remain positive. The question asks if the weight changes sign. | Ask about the signed error w − 2. Its sign alternates while its magnitude halves. |
| [01.09](<../Revision Library/Perceptrons to LLMs/01 Calculus and Optimization/01.09 - Perceptrons to LLMs - Gradient checking.md>) lines 13, 53, 59 | ε, ReLU and dropout masks appear before a beginner can identify all three. | Define ε as a small positive denominator guard. Connect ReLU to max(0,x) in [01.03](<../Revision Library/Perceptrons to LLMs/01 Calculus and Optimization/01.03 - Perceptrons to LLMs - Derivative rules.md>). Use “the same random choices” or explain what a dropout mask disables. |
| [02.08](<../Revision Library/Perceptrons to LLMs/02 Probability and Statistics/02.08 - Perceptrons to LLMs - Entropy and cross-entropy.md>) line 34 | The KL example includes a zero entry without showing how the zero terms are handled. | A source event with probability zero contributes zero by convention. Positive source mass where the model assigns zero gives infinite loss. |
| [03.05](<../Revision Library/Perceptrons to LLMs/03 Neural Networks/03.05 - Perceptrons to LLMs - The XOR limit.md>) line 44, [03.06](<../Revision Library/Perceptrons to LLMs/03 Neural Networks/03.06 - Perceptrons to LLMs - Differentiable classifiers.md>) line 11, [03.07](<../Revision Library/Perceptrons to LLMs/03 Neural Networks/03.07 - Perceptrons to LLMs - Activation functions.md>) lines 11–33 | Sigmoid arrives before it is named alongside its formula. GELU’s numeric slope needs two unexplained normal-distribution values. | Label the sigmoid when first used. For standard normal Z, explain Φ(z) = P(Z ≤ z) and φ = Φ′. After `import statistics`, show how `statistics.NormalDist().cdf(-2)` and `statistics.NormalDist().pdf(-2)` give 0.02275 and 0.05399. |
| [04.05](<../Revision Library/Perceptrons to LLMs/04 Deep Learning/04.05 - Perceptrons to LLMs - Optimization algorithms.md>) lines 24–28 | Adam’s moment values are given, but the transformation into a parameter update requires inference. | Show `w_new = (1−ηλ)w − η m̂/(√v̂ + ε)` for the stated AdamW convention. Identify both corrected moments, decay, learning rate and numerical guard. |
| [04.08](<../Revision Library/Perceptrons to LLMs/04 Deep Learning/04.08 - Perceptrons to LLMs - Generalization and regularization.md>) lines 21–33 | The curves show overfitting, yet the term is left implicit before [04.99](<../Revision Library/Perceptrons to LLMs/04 Deep Learning/04.99 - Perceptrons to LLMs - Deep Learning - Mixed Practice.md>) asks about it. | Label the widening training/validation gap. Contrast it with persistent high losses on both splits after checking the update path. |
| [06.07](<../Revision Library/Perceptrons to LLMs/06 Sequence Models/06.07 - Perceptrons to LLMs - GRU and bidirectionality.md>) lines 9–15 | The GRU combines gates but a learner cannot reproduce their values from the input. | Show one sigmoid gate from input and previous state, then compute one numerical update using the existing retention convention. |
| [06.09](<../Revision Library/Perceptrons to LLMs/06 Sequence Models/06.09 - Perceptrons to LLMs - The fixed-context bottleneck.md>) lines 58–91 and [06.99](<../Revision Library/Perceptrons to LLMs/06 Sequence Models/06.99 - Perceptrons to LLMs - Sequence Models - Mixed Practice.md>) line 25 | The code plots stream loss against update and copy accuracy against gap. The checkpoint can be read as requesting both metrics against gap. | Name the two existing plots separately or add copy loss by gap. In the reviewed run the RNN got every binary answer wrong at gap 32 after perfect shorter-gap scores. Inspect paired outputs for inversion before diagnosing forgotten state. The LSTM stayed correct in that run. |
| [08.01](<../Revision Library/Perceptrons to LLMs/08 Transformers/08.01 - Perceptrons to LLMs - Token embeddings and order.md>) line 17 and [08.07](<../Revision Library/Perceptrons to LLMs/08 Transformers/08.07 - Perceptrons to LLMs - Encoder stack.md>) line 12 | “Neither lookup records which token appeared first” obscures that row order survives. “IDs + positions” suggests adding integers directly. | Say “the rows retain order, but the embedding of a token carries no position feature.” Draw token IDs → embedding lookup → add position vectors. |
| [09.11](<../Revision Library/Perceptrons to LLMs/09 Large Language Models/09.11 - Perceptrons to LLMs - Preference optimization.md>) lines 9–19 | The comparison assumes “policy”, “rollout” and “advantage” are familiar. | Introduce reinforcement learning from human feedback (RLHF). Use the package-tracking answer to distinguish the model’s response distribution, a sampled reply, a reward and a reward relative to a baseline. Keep the existing DPO arithmetic. |
| [10.02](<../Revision Library/Perceptrons to LLMs/10 Modern LLM Architecture and Engineering/10.02 - Perceptrons to LLMs - KV caching.md>) lines 41–73 and [10.99](<../Revision Library/Perceptrons to LLMs/10 Modern LLM Architecture and Engineering/10.99 - Perceptrons to LLMs - Modern LLM Architecture and Engineering - Mixed Practice.md>) line 25 | The cache exercise proves numerical agreement. The checkpoint also requests a benchmark and variant comparison. | Give a small timing harness or a filled measurement sheet. Use identical prefixes, timed steps, warmup, model state, device and batch. Report prefill and decode separately. Label the four-position CPU run as a correctness check. |

## 3. Diagrams and reading order

**The four SVGs are correct at their original sizes.** The secant and tangent slopes in 01.02, the three bigram tables in 02.09, the AND/XOR separation in 03.05 and the 4/6/6 visible pairs in 08.08 agree with the examples. All four have alternative text. The rendered pages contain the same SVG data as the local files. The high-value addition is a visual connection between existing calculations.

| Priority | Where to add a figure | What the reader should be able to trace |
| --- | --- | --- |
| First | [07.05](<../Revision Library/Perceptrons to LLMs/07 Attention Mechanisms/07.05 - Perceptrons to LLMs - Matrix form.md>) lines 24–31 | Put Q, Kᵀ, the 2×3 score and weight grids, V and the 2×1 output together. Highlight one row and its weighted sum. Keep this example unscaled as written. |
| First | [08.11](<../Revision Library/Perceptrons to LLMs/08 Transformers/08.11 - Perceptrons to LLMs - Decoder-only language model.md>) and [00.03](<../Revision Library/Perceptrons to LLMs/00.03 - Perceptrons to LLMs - Implementation Roadmap.md>) | Show one token through an entire pre-norm decoder block, including both residual additions. Use one color for operations mixing positions and another for operations mixing features. Trace the gradient back to a query weight. |
| Next | [04.03](<../Revision Library/Perceptrons to LLMs/04 Deep Learning/04.03 - Perceptrons to LLMs - Backpropagation through layers.md>) | Draw the forward activations and backward gradients on the same two-layer example, with dimensions and the bias reduction. |
| Next | [10.02](<../Revision Library/Perceptrons to LLMs/10 Modern LLM Architecture and Engineering/10.02 - Perceptrons to LLMs - KV caching.md>) | Compare full recomputation with appending one cache entry. Mark absolute position, cached keys, new query and the context limit. |

**The main route is mechanically sound.** All 22 step links lead to their lesson groups. All 124 website Next buttons follow the 125-page course sequence. The final project stops there. All 123 answer panels are present. The website’s 22 checklist controls are disabled, as anticipated in the index’s bookmarking instructions. For Obsidian, the task list in the Markdown is editable.

**One detour has conflicting directions.** In the fourth optional matrix lesson, the in-text course footer correctly returns to calculus. The website’s standard Next button continues to Systems of Linear Equations. Keep that button for matrix readers. Label the course footer “Return to Perceptrons to LLMs” prominently, and warn about the fork at [00.00](<../Revision Library/Perceptrons to LLMs/00.00 - Perceptrons to LLMs - Reading Index.md>) line 16.

**Put setup and saved work at the point of use.** The detailed evidence checklist lives in the final roadmap. At the reading index, give a short CPU setup, required packages and a note about which cells share state. At each relevant checkpoint, say exactly what to retain. The critical dependency is 08.11 → 09.04 → 10.02 in one session. The in-memory buffer in 09.04 will not survive closing the notebook. Include one persistent save and reload example or tell the reader which cells to replay.

## 4. What to retain and how to verify a revision

The concise format works. Across the 103 lessons the median was about 460 whitespace-separated words after excluding code fences, headings, navigation and reference bullets. The courier estimate, conflicting dispatch records, “red shoes” translation and stock lookup give the math a concrete purpose. Keep the existing courses’ short progression, failure cases and hidden answers. A single continuing autocomplete project will add more value than another standalone example in every lesson.

**Review coverage.** The review included 103 lessons, ten group overviews, ten mixed-practice pages, the reading index and the final roadmap. The source checker counted 306 answered recall questions, 20 mixed cases and 770 internal wiki links. All 44 Python blocks ran sequentially on Python 3.10.8, NumPy 1.26.4, PyTorch 2.4.0 CPU, Matplotlib 3.10.1 and scikit-learn 1.6.1. Charts ran on a noninteractive backend. SVGs were inspected separately with Segoe UI. The sidebar test and built-site audit passed. Navigation refers to the local generated HTML. Live deployment, phone layouts and the availability of every external reference were outside this check.

**Acceptance test for the next revision.** Start a fresh session using only the index. Train two baselines and a GPT on identical held-out positions, reload the model after closing the session, follow one answer-only update with compatible IDs, reproduce one attention row and projection gradient, then compare cache output and cost on identical input. The learner should know what evidence would make each result wrong.
