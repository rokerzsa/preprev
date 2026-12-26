# Perceptrons to LLMs — Fundamentals and coverage review

[Reading index](<../Revision Library/Perceptrons to LLMs/00.00 - Perceptrons to LLMs - Reading Index.md>) · [All 85 lesson reviews and 18 step examples](<Perceptrons to LLMs - Lesson by Lesson Review.md>) · [Advanced topics and proposed exercises](<Perceptrons to LLMs - Advanced Topics Review.md>)

## What changed after the review

The [reading index](<../Revision Library/Perceptrons to LLMs/00.00 - Perceptrons to LLMs - Reading Index.md>) now covers **104 lessons in 24 steps**. The original 18 steps still lead to the [GPT project walkthrough](<../Revision Library/Perceptrons to LLMs/00.03 - Perceptrons to LLMs - Implementation Roadmap.md>). The final six steps are optional. You can take any new chapter after the main path. Each step has a question you can try on paper and a worked answer in the chapter overview.

| Earlier gap | Where to check the fix | What to try |
| --- | --- | --- |
| Rules, training and prediction | [Parcel dispatch](<../Revision Library/Perceptrons to LLMs/01 Neural Networks/01.01 - Perceptrons to LLMs - Examples and features.md>) and [Urgent ticket cutoffs](<../Revision Library/Perceptrons to LLMs/01 Neural Networks/01.06 - Perceptrons to LLMs - Differentiable classifiers.md>) | Explain why a model that gets 99 in 100 right could still miss every urgent ticket. |
| Missing maths and data preparation | [Three-class gradient](<../Revision Library/Perceptrons to LLMs/02 Deep Learning/02.01 - Perceptrons to LLMs - Loss and reduction.md>), [Scaling](<../Revision Library/Perceptrons to LLMs/02 Deep Learning/02.07 - Perceptrons to LLMs - Normalization.md>) and [Held-out digits](<../Revision Library/Perceptrons to LLMs/02 Deep Learning/02.10 - Perceptrons to LLMs - Training diagnostics.md>) | Check the three slopes sum to zero. Distinguish an unrecorded wait from zero minutes. Read an entry in the digit error table. |
| Meaning of a target | [Next token](<../Revision Library/Perceptrons to LLMs/03 Natural Language Processing/03.04 - Perceptrons to LLMs - Language modelling datasets.md>), [Two prompts](<../Revision Library/Perceptrons to LLMs/06 Transformers/06.10 - Perceptrons to LLMs - Architecture families.md>) and [Assistant training](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.09 - Perceptrons to LLMs - Supervised fine-tuning.md>) | Say who supplied the answer and whether any model weights changed. |
| Calculations between lessons | [Memory gate](<../Revision Library/Perceptrons to LLMs/04 Sequence Models/04.06 - Perceptrons to LLMs - LSTM.md>), [NumPy attention](<../Revision Library/Perceptrons to LLMs/05 Attention Mechanisms/05.99 - Perceptrons to LLMs - Attention Mechanisms - Mixed Practice.md>), [PyTorch head](<../Revision Library/Perceptrons to LLMs/06 Transformers/06.03 - Perceptrons to LLMs - Multi-head module.md>) and [Recovery](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.04 - Perceptrons to LLMs - Optimization and recovery.md>) | Compare masked rows before combining heads. Verify the first optimizer step after a reload. |
| Training and evidence | [Engineering cases](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.99 - Perceptrons to LLMs - Modern LLM Architecture and Engineering - Mixed Practice.md>) | Count memory before activations and trace a stock claim back to the exact part and store. |
| Multimodality | [Steps 19–20](<../Revision Library/Perceptrons to LLMs/09 Multimodal Models/09.00 - Perceptrons to LLMs - Multimodal Models.md>) | Match a caption in both directions. Change a label, call transcript or video frame and predict what the answer should do. |
| Diffusion | [Steps 21–22](<../Revision Library/Perceptrons to LLMs/10 Diffusion Models/10.00 - Perceptrons to LLMs - Diffusion Models.md>) | Compute a noise target, loss and reverse step. Score a catalogue brief across seeds. |
| Further language model work | [Steps 23–24](<../Revision Library/Perceptrons to LLMs/11 Advanced Language Model Experiments/11.00 - Perceptrons to LLMs - Advanced Language Model Experiments.md>) | Test longer inputs, selective memory, student models, answer checking, relative rewards and tool failures. |

The AI course has 317 answered lesson questions, 26 mixed cases and 16 diagrams. The new exercises use small arrays, transcripts and invented records. The CPU project scores six complete suggestions as well as 108 individual targets. The [follow-up review](<Perceptrons to LLMs - Post Revision Review.md>) records the last corrections and how to repeat the checks.

## Original findings

**Reviewed 24 December 2026 at `23480ed`.** The remaining findings, line numbers and counts describe the course before these changes.

## What to fix first

A reader can follow a parcel through a perceptron, train an XOR network, trace one attention head and reload a small decoder. The course gives much less help with three questions a beginner is likely to ask.

1. **What did the model actually learn?** The learner sees weights, settings, a hand-written rule and a threshold before seeing them compared in one place.
2. **Did the prediction help anyone?** The first chapter warns that accuracy can mislead, then asks a team to choose a cutoff without teaching how to count false alerts and missed cases.
3. **How does a wrong word change a weight?** The course derives the error for a yes/no answer. The decoder later uses the formula for many possible answers without working through that change.

**Diffusion is absent. Multimodality is introduced but compressed.** [08.13](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.13 - Perceptrons to LLMs - Multimodal models and tools.md>) gives a useful start on image patches, connecting vision to language and checking live stock. It shares one lesson with tool calls and agents. Teach how a model learns to match an image with text, then how it answers from that evidence. Give diffusion its own optional path after Transformers. The [advanced review](<Perceptrons to LLMs - Advanced Topics Review.md>) includes worked examples for both.

## Priorities for the next revision

“First” means a gap affects a decision or calculation already expected of the reader. “Next” adds explanations or practice for the existing path. “Extension” expands the subject. These are recommendations for writing order.

| Order | Where | What to add | Evidence that the reader understands |
| --- | --- | --- | --- |
| First | [Index](<../Revision Library/Perceptrons to LLMs/00.00 - Perceptrons to LLMs - Reading Index.md>) and [01.01](<../Revision Library/Perceptrons to LLMs/01 Neural Networks/01.01 - Perceptrons to LLMs - Examples and features.md>)–[01.04](<../Revision Library/Perceptrons to LLMs/01 Neural Networks/01.04 - Perceptrons to LLMs - Perceptron learning rule.md>) | One page on a rule, a learned model, a baseline, training, inference, parameters and hyperparameters | Given a new parcel with no label, identify what the model can use, what changes during training and what stays fixed when predicting. |
| First | [01.06](<../Revision Library/Perceptrons to LLMs/01 Neural Networks/01.06 - Perceptrons to LLMs - Differentiable classifiers.md>) and [01.99](<../Revision Library/Perceptrons to LLMs/01 Neural Networks/01.99 - Perceptrons to LLMs - Neural Networks - Mixed Practice.md>) | A confusion matrix, precision, recall, F1, imbalance, calibration and the cost of mistakes | Pick a cutoff for an urgent queue and explain why higher accuracy can still give a worse result. |
| First | [01.10](<../Revision Library/Perceptrons to LLMs/01 Neural Networks/01.10 - Perceptrons to LLMs - Output heads and objectives.md>), [02.01](<../Revision Library/Perceptrons to LLMs/02 Deep Learning/02.01 - Perceptrons to LLMs - Loss and reduction.md>) and [06.11](<../Revision Library/Perceptrons to LLMs/06 Transformers/06.11 - Perceptrons to LLMs - Decoder-only language model.md>) | Derive the multiclass logit gradient and revisit it in [07.03](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.03 - Perceptrons to LLMs - Next-token objective.md>) | Compute three derivatives, check their sum and predict which score rises. |
| First | [03.04](<../Revision Library/Perceptrons to LLMs/03 Natural Language Processing/03.04 - Perceptrons to LLMs - Language modelling datasets.md>), [06.10](<../Revision Library/Perceptrons to LLMs/06 Transformers/06.10 - Perceptrons to LLMs - Architecture families.md>) and [07.09](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.09 - Perceptrons to LLMs - Supervised fine-tuning.md>) | Show who supplies each target. Define the base model, self-supervision and the difference between an example in a prompt and a training example. | Trace the same message through prediction, prompting, fine-tuning and a lookup. Point out exactly when weights change. |
| Next | [01.08](<../Revision Library/Perceptrons to LLMs/01 Neural Networks/01.08 - Perceptrons to LLMs - Dense layers and batches.md>), [02.07](<../Revision Library/Perceptrons to LLMs/02 Deep Learning/02.07 - Perceptrons to LLMs - Normalization.md>) and [02.10](<../Revision Library/Perceptrons to LLMs/02 Deep Learning/02.10 - Perceptrons to LLMs - Training diagnostics.md>) | Prepare one raw record, fit scaling on training data, handle a missing value and name tensor axes | Convert one new record using saved statistics. Identify which axis is averaged and which rows are ignored. |
| Next | [04.06](<../Revision Library/Perceptrons to LLMs/04 Sequence Models/04.06 - Perceptrons to LLMs - LSTM.md>), [05.99](<../Revision Library/Perceptrons to LLMs/05 Attention Mechanisms/05.99 - Perceptrons to LLMs - Attention Mechanisms - Mixed Practice.md>), [06.03](<../Revision Library/Perceptrons to LLMs/06 Transformers/06.03 - Perceptrons to LLMs - Multi-head module.md>) and [07.04](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.04 - Perceptrons to LLMs - Optimization and recovery.md>) | Supply one missing intermediate calculation at each handoff | Derive a forget gate, match a NumPy head to PyTorch and reproduce the first update after a restart. |
| Next | [Step 18](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.00 - Perceptrons to LLMs - Modern LLM Architecture and Engineering.md>), [08.99](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.99 - Perceptrons to LLMs - Modern LLM Architecture and Engineering - Mixed Practice.md>) and [the roadmap](<../Revision Library/Perceptrons to LLMs/00.03 - Perceptrons to LLMs - Implementation Roadmap.md>) | Give training, retrieval, vision and tool use their own checks | Identify where a wrong answer came from even when the model is fast and the cache is correct. |
| Extension | After [architecture families](<../Revision Library/Perceptrons to LLMs/06 Transformers/06.10 - Perceptrons to LLMs - Architecture families.md>) and [the photo example](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.13 - Perceptrons to LLMs - Multimodal models and tools.md>) | Image features, vision transformers, image–text learning, diffusion and other modalities | Match two photos to captions, separate an observed fact from a generated detail, and work one denoising example. |

## Give learners a map before the maths

The [reading index](<../Revision Library/Perceptrons to LLMs/00.00 - Perceptrons to LLMs - Reading Index.md>) opens with three maths checks, and [the first lesson](<../Revision Library/Perceptrons to LLMs/01 Neural Networks/01.01 - Perceptrons to LLMs - Examples and features.md>) starts with supervised examples. Add the following short introduction so the reader knows where the course is going.

> Artificial intelligence is the broad field of building systems that perform tasks such as recognizing objects or answering questions. Machine learning is one way to do that. We give a system examples and let it learn a rule. A neural network learns by combining many small calculations. Deep learning uses several layers so that later calculations can use features learned by earlier ones.
>
> A language model assigns probabilities to language. For autocomplete it asks what could come next. A large language model (LLM) does this at a much larger scale than the character model in this course. A Transformer is a design that can process relationships between parts of the input. It can also work with pictures. GPT stands for generative pre-trained Transformer. A base model learns from text before further training can teach it to follow instructions.

Follow one application across chapters. A help desk might start by predicting a queue, then suggest the next word, then draft a reply from an article. Each change gives a reason to introduce the next model. Keep the small hand calculations, including XOR and “cats!”, where they let the learner check every number.

## Four examples ready to use

### 1. Does the warehouse need a model?

If the rule is “send a parcel only when it is packed and labelled”, two checks are enough. Use that simple rule as a baseline. Now change the question to “Will the parcel miss today’s van?” There is no complete rule in the two checkboxes. Historical dispatch records can supply the answers for training.

In this example, a model is a rule with adjustable numbers. **Training** uses past answers to adjust those numbers. **Inference** uses the current numbers to predict an outcome for a new parcel. A weight and a bias are learned **parameters**. The learning rate is a **hyperparameter**, a setting for how training runs. A team can also change its alert cutoff after training.

**Try it.** The van has not left yet. Can we use the actual departure time as a feature? No. That would reveal information that will be unavailable when the prediction is needed. Use the scheduled time and the queue length observed now. Compare against a simple baseline such as always predicting “on time”.

Place this after the parcel table in [01.01, lines 13–40](<../Revision Library/Perceptrons to LLMs/01 Neural Networks/01.01 - Perceptrons to LLMs - Examples and features.md>). It explains why the toy AND rule is useful for learning the mechanics and why a real prediction problem needs unseen examples.

### 2. Which urgent tickets will the team miss?

[01.06, line 41](<../Revision Library/Perceptrons to LLMs/01 Neural Networks/01.06 - Perceptrons to LLMs - Differentiable classifiers.md>) suggests moving the cutoff from 0.5 to 0.8. Use these eight fictional validation tickets. Alert on a score greater than or equal to the cutoff.

| Ticket | A | B | C | D | E | F | G | H |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Estimated urgency | 0.95 | 0.85 | 0.70 | 0.60 | 0.55 | 0.35 | 0.20 | 0.10 |
| Actually urgent | Yes | Yes | No | Yes | No | Yes | No | No |

| Cutoff | Correct alerts | False alerts | Missed urgent | Correctly left alone | Accuracy | Precision | Recall | F1 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.50 | 3 | 2 | 1 | 2 | 5/8 | 3/5 | 3/4 | 2/3 |
| 0.80 | 2 | 0 | 2 | 4 | 6/8 | 2/2 | 2/4 | 2/3 |

Those four counts are the **confusion matrix** written as a row. Precision asks how many alerts were right. Recall asks how many urgent tickets we caught. F1 combines them as `2 × correct alerts / (2 × correct alerts + false alerts + misses)`. [Google’s classification guide](https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall) explains the denominators.

Suppose a missed urgent ticket costs five points and a false alert costs one. The lower cutoff costs `1 × 5 + 2 = 7`. The higher cutoff costs `2 × 5 + 0 = 10`. **Choose 0.50 under this rule**, even though 0.80 is more accurate. Change the costs and reconsider. Choose on validation data and keep the final test set untouched.

**Two separate questions.** If only one in 100 tickets is urgent, a system that never alerts gets 99 right and misses every urgent case. For calibration, collect many comparable tickets scored near 0.8 and check whether roughly eight in ten are actually urgent. Eight tickets do not establish calibration.

### 3. How does the model learn which word to raise?

In [02.02, lines 19–35](<../Revision Library/Perceptrons to LLMs/02 Deep Learning/02.02 - Perceptrons to LLMs - Backpropagation through one neuron.md>) the answer is yes or no. In [06.11, line 91](<../Revision Library/Perceptrons to LLMs/06 Transformers/06.11 - Perceptrons to LLMs - Decoder-only language model.md>) and [the final walkthrough, line 124](<../Revision Library/Perceptrons to LLMs/00.03 - Perceptrons to LLMs - Implementation Roadmap.md>) the answer is one item in a vocabulary. The missing step is differentiating the categorical loss already given in [02.01, line 17](<../Revision Library/Perceptrons to LLMs/02 Deep Learning/02.01 - Perceptrons to LLMs - Loss and reduction.md>).

A keyboard has three possible endings, “day”, “night” and “week”. The writer typed “night”. Borrow the scores from [07.03, lines 9–11](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.03 - Perceptrons to LLMs - Next-token objective.md>).

| Ending | Raw score | Probability | Target | Probability minus target |
| --- | ---: | ---: | ---: | ---: |
| day | 0 | 0.25 | 0 | +0.25 |
| night | ln 2 | 0.50 | 1 | −0.50 |
| week | 0 | 0.25 | 0 | +0.25 |

The target column puts a single 1 beside the observed word. The loss is `−ln 0.5 ≈ 0.6931`. Write it as `ln(sum of exp(scores)) − score of the correct word`. The slope of the first term with respect to score j is `exp(score j) / sum of exp(scores)`, its probability. The second term subtracts 1 only for the correct word. That gives the last column.

**Check the direction.** The three gradients sum to zero. As a teaching experiment, subtract 0.1 times each gradient directly from the three scores. The probability of “night” rises from 0.5000 to about 0.5187. In the network, backpropagation carries these gradients to the shared weights. For a mean over four valid predictions, divide each row’s contribution by four. An ignored row contributes zero directly.

### 4. Who supplied the answer?

Use one short support message, “I was charged twice”. Each task below has a different source of information.

| Task | What the learner sees | What can change |
| --- | --- | --- |
| Supervised classification | A staff member labelled the ticket “billing”. | Training updates the classifier. |
| Unsupervised grouping | Similar messages are grouped without queue labels. A person still needs to interpret the groups. | The fitted groups or representations can change. |
| Self-supervised pretraining | The text supplies “twice” after “I was charged”, assuming word tokens. | Training updates the next-token model. |
| Prompting | Ask for one queue name. Try again with two labelled examples in the prompt. | The input and prediction can change. Model weights stay fixed. |
| Supervised fine-tuning | Train on examples of support requests paired with desired replies. | Selected weights or adapters change. |
| Preference training | A reviewer prefers “I’ll check both entries” to an unsupported promise of a refund. | A training method can use the comparison to change response preferences. |
| Retrieval and tools | Find the current refund policy. Use an authorized account lookup to check the actual charges. | The evidence available for this reply changes. These calls require no model update. |

Ask which action can confirm that money moved. A verified record of a settled charge can establish that fact. A fluent completion cannot. Use the exercise before [the two-turn chat](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.09 - Perceptrons to LLMs - Supervised fine-tuning.md>) and revisit it after [retrieval](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.12 - Perceptrons to LLMs - Retrieval-augmented generation.md>). The library already has practice on [rules, classifiers and evaluation](<../Revision Library/SDE II Interview Questions and Answers/03 AI/10 GenAI and LLM fundamentals/06 - GenAI and LLM fundamentals ML foundations.md>) and [prompting with and without examples](<../Revision Library/SDE II Interview Questions and Answers/03 AI/10 GenAI and LLM fundamentals/05 - GenAI and LLM fundamentals Prompting and application design.md>). The original [few-shot study](https://arxiv.org/abs/2005.14165) gives a useful reference for learning from examples in the input.

## Where the course assumes too much

| First use | What already exists | Smallest useful change |
| --- | --- | --- |
| [01.05, line 31](<../Revision Library/Perceptrons to LLMs/01 Neural Networks/01.05 - Perceptrons to LLMs - The XOR limit.md>) uses “affine” | [Maths 01.04](<../Revision Library/Mathematics for ML/01 Linear Algebra/01.04 - Mathematics for ML - Matrices as Transformations.md>) and [the courier regression example](<../Revision Library/Mathematics for ML/02 Calculus and Optimization/02.01 - Mathematics for ML - Functions and graphs.md>) explain it. | Say “a weighted sum plus a bias” here and link back. Ask why two such layers collapse if the activation is removed. |
| [01.06, lines 11–35](<../Revision Library/Perceptrons to LLMs/01 Neural Networks/01.06 - Perceptrons to LLMs - Differentiable classifiers.md>) uses logs and the chain rule | [Maths 02.04](<../Revision Library/Mathematics for ML/02 Calculus and Optimization/02.04 - Mathematics for ML - Chain rule.md>), [03.06](<../Revision Library/Mathematics for ML/03 Probability and Statistics/03.06 - Mathematics for ML - Logits and softmax.md>) and [03.07](<../Revision Library/Mathematics for ML/03 Probability and Statistics/03.07 - Mathematics for ML - Likelihood and log loss.md>) cover those operations. | The three readiness questions can be passed by recall. Add a nearby link and ask why assigning 0.2 to the right answer costs more than 0.8. |
| [02.06, line 42](<../Revision Library/Perceptrons to LLMs/02 Deep Learning/02.06 - Perceptrons to LLMs - Gradient flow and initialization.md>) asks about a detached graph. [02.07, line 22](<../Revision Library/Perceptrons to LLMs/02 Deep Learning/02.07 - Perceptrons to LLMs - Normalization.md>) uses [B,T,D]. | [Maths 03.04](<../Revision Library/Mathematics for ML/03 Probability and Statistics/03.04 - Mathematics for ML - Statistics for tensors.md>) explains axes. [02.09](<../Revision Library/Perceptrons to LLMs/02 Deep Learning/02.09 - Perceptrons to LLMs - PyTorch and automatic differentiation.md>) introduces gradient recording. [04.03](<../Revision Library/Perceptrons to LLMs/04 Sequence Models/04.03 - Perceptrons to LLMs - Backpropagation through time.md>) demonstrates detaching. | Show two requests with three tokens each and four numbers per token. That is 24 values and six separate feature means. Define a broken gradient path before asking about it. |
| [02.08, line 9](<../Revision Library/Perceptrons to LLMs/02 Deep Learning/02.08 - Perceptrons to LLMs - Generalization and regularization.md>) tells readers to fit preprocessing only on training data | [02.10, lines 20–37](<../Revision Library/Perceptrons to LLMs/02 Deep Learning/02.10 - Perceptrons to LLMs - Training diagnostics.md>) uses a known pixel range. LayerNorm and BatchNorm are already taught. | Use training wait times 10 and 30 minutes. Their mean is 20 and population standard deviation is 10. Map a new wait of 40 to (40−20)/10 = 2 using the saved values. Keep a missing wait distinct from a recorded zero. |
| [06.02, lines 25–40](<../Revision Library/Perceptrons to LLMs/06 Transformers/06.02 - Perceptrons to LLMs - Position representations.md>) and [08.06](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.06 - Perceptrons to LLMs - RoPE and position handling.md>) use angles and rotations | The repeated “retry” example and the quarter-turn table are useful. | Put the quarter-turn before the formula. Show that a quarter-turn is π/2 radians, then rotate [1,0] to [0,1]. |
| [07.08, lines 9–15](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.08 - Perceptrons to LLMs - Training at scale.md>) and [07.10, line 27](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.10 - Perceptrons to LLMs - Parameter-efficient adaptation.md>) assume terms explained in chapter 08 | [Memory](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.10 - Perceptrons to LLMs - Memory during training.md>), [distributed training](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.11 - Perceptrons to LLMs - Distributed training.md>) and [quantization](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.04 - Perceptrons to LLMs - Numerical precision and quantization.md>) have worked examples. | Introduce one worker’s small batch before multiplying by worker count. Explain low-bit storage with one rounding example. Keep the existing maths links for rank and SVD. |

Keep [Mathematics for ML](<../Revision Library/Mathematics for ML/00.00 - Mathematics for ML - Reading Index.md>) as the home for full derivations. Calculus, probability, entropy, KL divergence, softmax, perplexity and gradient checking are already covered there. The direct route needs short reminders where those ideas first become necessary.

**One more distinction for model evaluation.** [02.08](<../Revision Library/Perceptrons to LLMs/02 Deep Learning/02.08 - Perceptrons to LLMs - Generalization and regularization.md>) teaches underfitting and overfitting. [07.06](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.06 - Perceptrons to LLMs - Evaluation and failure analysis.md>) compares seeds. Neither gives a worked example of statistical bias and variance. Imagine a route whose average travel time is 30 minutes. On three separate training samples, one model predicts 24, 24 and 24. A second predicts 20, 30 and 40. The first is consistently low. The second averages 30 but varies widely. These toy predictions illustrate two possible sources of error. They also show why the bias added to a neuron is a different use of the word. Changing only the random seed on a fixed dataset tests a different source of variation.

## Checks that exposed a mismatch or an unfinished exercise

- **An attention result a learner can compare.** [05.99, lines 9–27](<../Revision Library/Perceptrons to LLMs/05 Attention Mechanisms/05.99 - Perceptrons to LLMs - Attention Mechanisms - Mixed Practice.md>) asks for both a loop and a matrix calculation. [06.99, line 25](<../Revision Library/Perceptrons to LLMs/06 Transformers/06.99 - Perceptrons to LLMs - Transformers - Mixed Practice.md>) asks for a PyTorch comparison. Use the same projected queries, keys and values before combining heads. With the causal mask the three outputs are approximately `[[2,0],[0.6605,1.3395],[1.5035,1.5035]]`. Without it the first row becomes `[1.6044,1.1978]` and the last row is unchanged. The unscaled two-row example in 05.05 has different inputs.
- **Starting weights.** [07.02, line 38](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.02 - Perceptrons to LLMs - Model assembly.md>) recommends zero biases. [06.11, lines 33–72](<../Revision Library/Perceptrons to LLMs/06 Transformers/06.11 - Perceptrons to LLMs - Decoder-only language model.md>) uses the default linear-layer initialization. In the seed-8 example all 24 entries in the first combined query, key and value bias were nonzero. Present zero biases as a separate experiment. Changing the reference model would also change the final gradient trace.
- **Restarting training.** [07.04, lines 59–77](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.04 - Perceptrons to LLMs - Optimization and recovery.md>) saves the optimizer but reloads only the weights for generation. In a separate check, I attached a new AdamW optimizer to the restored model, loaded the saved optimizer state and repeated the same next update on both copies. Maximum logit difference was zero on this run. Include that comparison for the outage story. The current generation check is valid for its narrower purpose.
- **The last checkpoint.** [08.00, lines 44–55](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.00 - Perceptrons to LLMs - Modern LLM Architecture and Engineering.md>) promises a training sketch and a clear boundary between model, retrieval and tools. [08.99, lines 9–29](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.99 - Perceptrons to LLMs - Modern LLM Architecture and Engineering - Mixed Practice.md>) checks inference and the position experiment. [00.03, lines 95–101](<../Revision Library/Perceptrons to LLMs/00.03 - Perceptrons to LLMs - Implementation Roadmap.md>) returns to the cache. Add the [two short cases in the advanced review](<Perceptrons to LLMs - Advanced Topics Review.md>) before finishing.

## A writing standard for every step

Start with a decision a reader can picture. Define each new term beside its first use. Work a small example with units, show the intermediate result and say what it means. Change one detail, invite a prediction, then reveal the answer and explain the likely mistake. Use a small invented vector for the arithmetic when a real measurement would be misleading. Put the longer derivation and code after that first example.

For instance, [05.05, line 20](<../Revision Library/Perceptrons to LLMs/05 Attention Mechanisms/05.05 - Perceptrons to LLMs - Matrix form.md>) can say “First add over the features to get one score for each pair. Then add the weighted descriptions to get one result for each query.” The equations can follow. The [lesson review](<Perceptrons to LLMs - Lesson by Lesson Review.md>) gives an example and a suggested check for every step.

## Scope and verification

The current AI course has **103 Markdown pages**. I reviewed its reading index, 85 lessons across 18 steps, eight chapter overviews, eight mixed-practice pages and the implementation roadmap. The review includes the 252 answered lesson questions, 16 mixed cases, the labels and descriptions of 12 diagrams, and [the CPU project](<../Revision Library/Perceptrons to LLMs/autocomplete.py>). I checked the linked maths prerequisites and relevant interview exercises separately. The [earlier closure review](<Perceptrons to LLMs - Gap Closure Review.md>) uses the numbering before the [maths split](<Mathematics for ML and Perceptrons to LLMs - Hierarchy Fix Plan.md>).

From the repository root, `python maintenance/check-perceptrons-course.py --examples --lab` passed. Across both courses the checker covered 139 pages, 114 lessons, 25 steps and 924 wiki links. All 46 Python blocks ran in order, including the 41 in the AI course. The project ran in separate processes using a temporary folder. All six configurations scored 108 held-out positions per split. The answer-only update scored 12 tokens. The largest difference between cached and full logits was about 0.00000382.

I also checked the ticket counts, three-class derivative, attention outputs, initial biases, next optimizer update and diffusion arithmetic independently. These checks support the numerical examples. Readability judgments are editorial. This review did not test learner comprehension with students, benchmark a production model, inspect rendered layouts or revalidate every external reference.
