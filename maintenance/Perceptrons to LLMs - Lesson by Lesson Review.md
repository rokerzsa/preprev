# Perceptrons to LLMs — Lesson by lesson review

[Main findings and worked fixes](<Perceptrons to LLMs - Fundamentals and Coverage Review.md>) · [Diffusion, multimodality and other advanced topics](<Perceptrons to LLMs - Advanced Topics Review.md>) · [Course index](<../Revision Library/Perceptrons to LLMs/00.00 - Perceptrons to LLMs - Reading Index.md>)

Reviewed at `23480ed` · 24 December 2026

**Follow-up.** This review describes the earlier course. See [what changed after the review](<Perceptrons to LLMs - Fundamentals and Coverage Review.md#what-changed-after-the-review>) and the [updated reading index](<../Revision Library/Perceptrons to LLMs/00.00 - Perceptrons to LLMs - Reading Index.md>).

Each step below has a suggested way to explain it aloud, a practice check and an assessment of every lesson. The scenarios are teaching examples. Numbers taken from an experiment belong to that run. Line numbers refer to the linked source files at the reviewed revision.

| Recommendation | Lessons | Meaning |
| --- | ---: | --- |
| Keep | 33 | The example, explanation and check already work together. Preserve them. |
| Explain | 39 | The idea is present. Change the order, define a term or clarify what the numbers mean. |
| Add | 12 | An extra calculation, decision or test would fill a material gap. |
| Align | 1 | The advice and the runnable example give different starting conditions. |

These are editorial judgments about the most useful action for each lesson. A recommendation to add an example does not mean the entire topic is absent. Topics that have no lesson of their own are assessed in the two linked reviews.

## Where to start by chapter

| Chapter | Keep | Explain | Add | Align | First change to consider |
| --- | ---: | ---: | ---: | ---: | --- |
| 01 · Neural Networks | 3 | 5 | 2 | 0 | Count the urgent tickets missed at each cutoff. |
| 02 · Deep Learning | 2 | 6 | 2 | 0 | Carry one raw record from preparation to a test prediction. |
| 03 · Natural Language Processing | 3 | 5 | 1 | 0 | Make the text itself visibly supply the training target. |
| 04 · Sequence Models | 5 | 3 | 1 | 0 | Calculate one memory gate from the previous state and new input. |
| 05 · Attention Mechanisms | 6 | 5 | 0 | 0 | Define one head and keep the same example through the first comparison. |
| 06 · Transformers | 5 | 4 | 2 | 0 | Show why the correct word gets a negative logit gradient. |
| 07 · Large Language Models | 4 | 5 | 2 | 1 | Compare changing the prompt with actually changing weights. |
| 08 · Modern LLM Architecture and Engineering | 5 | 6 | 2 | 0 | Test image understanding separately from executing a lookup. |

## Entry and prerequisites

[00.00 · Reading index](<../Revision Library/Perceptrons to LLMs/00.00 - Perceptrons to LLMs - Reading Index.md>) lines 7–20, 37–51 and 121–125 give the learner three maths checks, the two project paths and a final destination. Keep that structure. Before the checks, give a first-time reader a one-paragraph explanation of learning from examples, making a prediction, and grading it. Add a choice between a paper review and the CPU project so that the first programming setup can wait until needed.

## 01 · Neural Networks

[Chapter overview](<../Revision Library/Perceptrons to LLMs/01 Neural Networks/01.00 - Perceptrons to LLMs - Neural Networks.md>) · 10 lessons · 30 answered questions

### Step 01 · One neuron

Ask a new warehouse worker whether a packed parcel with no shipping label can leave. With one point for each check and a 1.5-point cutoff, it scores 1 and stays.

**Practice check.** The two labelled squares show when a straight line works. Add a rule that checks only packing so that swapping the input columns actually changes a prediction.

| Lesson | Lines | Action | What the learner can do or where they may get stuck |
| --- | --- | --- | --- |
| [01.01 · Examples and features](<../Revision Library/Perceptrons to LLMs/01 Neural Networks/01.01 - Perceptrons to LLMs - Examples and features.md>) | 7–11, 34–40 | Add | The parcel table explains inputs, labels and leakage. Follow it with one new parcel whose outcome is unknown. Name the model, training, prediction and the baseline that always says hold. |
| [01.02 · Perceptron forward pass](<../Revision Library/Perceptrons to LLMs/01 Neural Networks/01.02 - Perceptrons to LLMs - Perceptron forward pass.md>) | 7–15, 28–34 | Explain | Keep the point system and tie test. Say “0.5 means half a point above the cutoff” before discussing score units. Call weights and bias the numbers training can change. |
| [01.03 · Decision boundaries](<../Revision Library/Perceptrons to LLMs/01 Neural Networks/01.03 - Perceptrons to LLMs - Decision boundaries.md>) | 7–25 | Keep | A ticket with one missed reply and four hours waiting sits exactly on the line. This gives the geometry a decision and the tie rule a consequence. |
| [01.04 · Perceptron learning rule](<../Revision Library/Perceptrons to LLMs/01 Neural Networks/01.04 - Perceptrons to LLMs - Perceptron learning rule.md>) | 7–26, 55–57 | Explain | The two mistakes are traceable. Name the learning rate as a setting the learner chooses. Explain a strict margin as a line with a little space on either side before discussing convergence. |
| [01.05 · The XOR limit](<../Revision Library/Perceptrons to LLMs/01 Neural Networks/01.05 - Perceptrons to LLMs - The XOR limit.md>) | 7–18, 29–44 | Explain | Disagreeing shipment records make XOR tangible. Gloss “affine” as weighted sum plus bias at its first use on the direct route. Let the reader test the extra product column. |

### Step 02 · From thresholds to hidden features

A support ticket has an estimated 60% chance of being urgent. Should staff see an alert if they raise the cutoff from 0.5 to 0.8? The alert disappears. The estimate stays at 60%.

**Practice check.** Keep the XOR trace. Add a decision with a cost for missing urgent tickets so an unchanged score can lead to two different actions.

| Lesson | Lines | Action | What the learner can do or where they may get stuck |
| --- | --- | --- | --- |
| [01.06 · Differentiable classifiers](<../Revision Library/Perceptrons to LLMs/01 Neural Networks/01.06 - Perceptrons to LLMs - Differentiable classifiers.md>) | 19–41 | Add | The urgent ticket has a probability and two possible cutoffs. Supply a labelled set and calculate misses, false alerts, precision and recall at each cutoff. Show how to check what a quoted 80% means over many similar tickets. |
| [01.07 · Activation functions](<../Revision Library/Perceptrons to LLMs/01 Neural Networks/01.07 - Perceptrons to LLMs - Activation functions.md>) | 7–33, 51–53 | Explain | The workload story stops at the table. First trace one spare-capacity score through ReLU and leaky ReLU, including what comes back during training. Leave the Gaussian calculation as a second pass. |
| [01.08 · Dense layers and batches](<../Revision Library/Perceptrons to LLMs/01 Neural Networks/01.08 - Perceptrons to LLMs - Dense layers and batches.md>) | 7–30, 47 | Keep | Three parcel checks use the same input row. The worked table clearly separates 12 outputs from nine parameters and explains why a rectangular test helps. |
| [01.09 · Multilayer perceptrons](<../Revision Library/Perceptrons to LLMs/01 Neural Networks/01.09 - Perceptrons to LLMs - Multilayer perceptrons.md>) | 7–26, 41–49 | Keep | The shipment example shows how two hidden answers make disagreement easy to detect. Removing the activation gives a useful failure case. |
| [01.10 · Output heads and objectives](<../Revision Library/Perceptrons to LLMs/01 Neural Networks/01.10 - Perceptrons to LLMs - Output heads and objectives.md>) | 7–32 | Explain | Use three named store categories and three tags for the same shirt through both calculations. The current examples jump between a shop and digits. Point to the maths softmax example before the log scores. |

**[01.99 · Mixed practice](<../Revision Library/Perceptrons to LLMs/01 Neural Networks/01.99 - Perceptrons to LLMs - Neural Networks - Mixed Practice.md>)** (lines 7–29). The XOR construction, identical-unit failure and bias change are well tested. Both cases use gates. Add a third case about missed urgent messages to check whether a learner can choose a cutoff.

## 02 · Deep Learning

[Chapter overview](<../Revision Library/Perceptrons to LLMs/02 Deep Learning/02.00 - Perceptrons to LLMs - Deep Learning.md>) · 10 lessons · 29 answered questions

### Step 03 · Learning the weights

The queue holds 20 parcels. We count in tens, so x = 2. One late parcel changes the weight from 0.5 to 0.6 and the bias from −1 to −0.95. The new score is 0.25.

**Practice check.** Ask which number is a setting and which two were learned. Then run the hidden-weight check and the full XOR loop.

| Lesson | Lines | Action | What the learner can do or where they may get stuck |
| --- | --- | --- | --- |
| [02.01 · Loss and reduction](<../Revision Library/Perceptrons to LLMs/02 Deep Learning/02.01 - Perceptrons to LLMs - Loss and reduction.md>) | 5–27, 31–42 | Explain | The parcel losses work. Before “padded minibatch”, say that three parcels fill four slots and one slot is empty. Name what logsumexp adds up before using it. |
| [02.02 · Backpropagation through one neuron](<../Revision Library/Perceptrons to LLMs/02 Deep Learning/02.02 - Perceptrons to LLMs - Backpropagation through one neuron.md>) | 5–35, 37–51 | Keep | The queue of 20 parcels gives x = 2 a unit. One update raises the predicted chance of delay, lowers loss and is checked independently. |
| [02.03 · Backpropagation through layers](<../Revision Library/Perceptrons to LLMs/02 Deep Learning/02.03 - Perceptrons to LLMs - Backpropagation through layers.md>) | 9–31, 35–45, 57 | Explain | Move the single weight calculation 2 × 6 + 1 × 0 = 12 ahead of the gradient table. Name the two sensors and show which parcel contributes. Then generalize to the matrix. |
| [02.04 · Training loop](<../Revision Library/Perceptrons to LLMs/02 Deep Learning/02.04 - Perceptrons to LLMs - Training loop.md>) | 7–20, 33–54 | Explain | The two-update illustration changes to full-batch code. Add an explicit tally of batches, backward calls and updates in each version. Point out that the loop changes weights after computing all gradients. |
| [02.05 · Optimization algorithms](<../Revision Library/Perceptrons to LLMs/02 Deep Learning/02.05 - Perceptrons to LLMs - Optimization algorithms.md>) | 5–20, 24–41 | Explain | The two stores give momentum a purpose. Keep one sentence beside each optimizer about what it remembers. Show the next learning rate for a schedule tied to updates. |

### Step 04 · Keeping training stable

Ten scans of one form look almost identical. If we expect new writers tomorrow, where should today’s ten scans go? Keep all scans from that writer together.

**Practice check.** Retain the digit experiment. Have the reader name the best validation epoch, restore it, and count one type of mistake on untouched images.

| Lesson | Lines | Action | What the learner can do or where they may get stuck |
| --- | --- | --- | --- |
| [02.06 · Gradient flow and initialization](<../Revision Library/Perceptrons to LLMs/02 Deep Learning/02.06 - Perceptrons to LLMs - Gradient flow and initialization.md>) | 7–21, 25–36, 42–48 | Explain | The repeated products and clipping example work. Define fan-in as inputs to one unit. Explain “detached” as a broken path back to a weight or defer that question to 02.09. |
| [02.07 · Normalization](<../Revision Library/Perceptrons to LLMs/02 Deep Learning/02.07 - Perceptrons to LLMs - Normalization.md>) | 7–30 | Add | The row and column arithmetic is good. Name batch, time and feature axes before [B,T,D]. Contrast normalizing hidden values with scaling raw measurements using only training records. |
| [02.08 · Generalization and regularization](<../Revision Library/Perceptrons to LLMs/02 Deep Learning/02.08 - Perceptrons to LLMs - Generalization and regularization.md>) | 5–23, 25–35 | Keep | Holding out writers makes leakage concrete. The reader must choose epoch 10, explain why, and distinguish underfitting from a bad update. |
| [02.09 · PyTorch and automatic differentiation](<../Revision Library/Perceptrons to LLMs/02 Deep Learning/02.09 - Perceptrons to LLMs - PyTorch and automatic differentiation.md>) | 5–17, 36–56 | Explain | The gradient check is strong but the first PyTorch example introduces many operations. Add a tiny trace showing the value, its gradient buffer after backward, and its value after a step. Explain a leaf parameter in that trace. |
| [02.10 · Training diagnostics](<../Revision Library/Perceptrons to LLMs/02 Deep Learning/02.10 - Perceptrons to LLMs - Training diagnostics.md>) | 9–20, 32–38, 59–73 | Add | The diagnostic table works. The code reserves test indices and the text asks for test loss and accuracy. Show one final evaluation of the selected model, including one error by digit and what stratifying a split does. |

**[02.99 · Mixed practice](<../Revision Library/Perceptrons to LLMs/02 Deep Learning/02.99 - Perceptrons to LLMs - Deep Learning - Mixed Practice.md>)** (lines 7–29). The dead ReLU, repeated batch, gradient check and digit plot cover different failures. Include a single final test report and an example of a misread digit after the checkpoint is chosen.

## 03 · Natural Language Processing

[Chapter overview](<../Revision Library/Perceptrons to LLMs/03 Natural Language Processing/03.00 - Perceptrons to LLMs - Natural Language Processing.md>) · 9 lessons · 26 answered questions

### Step 05 · From text to integers

A keyboard sees “ca” in “cat”. The text itself tells us what should come next. Hide “t” from the model and use it to grade the prediction.

**Practice check.** Add the term self-supervised learning to the shift check. Ask what breaks if the model can already read “t”.

| Lesson | Lines | Action | What the learner can do or where they may get stuck |
| --- | --- | --- | --- |
| [03.01 · Text and vocabulary](<../Revision Library/Perceptrons to LLMs/03 Natural Language Processing/03.01 - Perceptrons to LLMs - Text and vocabulary.md>) | 5–20, 34–42 | Explain | The café and indentation examples are useful. Define a token as one piece the model processes, then count words, visible letters, code points and bytes. Explain why the model must see the same preparation at prediction time. |
| [03.02 · Token IDs and special tokens](<../Revision Library/Perceptrons to LLMs/03 Natural Language Processing/03.02 - Perceptrons to LLMs - Token IDs and special tokens.md>) | 5–23, 41–45 | Explain | The restarted vocabulary and unknown character show the risk. Call an embedding table a list of learned number rows here. Flag that c = 6 belongs only to this nine-symbol example. |
| [03.03 · Subword tokenization](<../Revision Library/Perceptrons to LLMs/03 Natural Language Processing/03.03 - Perceptrons to LLMs - Subword tokenization.md>) | 5–21, 43–45 | Keep | The two merges reduce 14 pieces to eight, then work on “slower”. This clearly distinguishes learning a rule from applying it to new text. |
| [03.04 · Language modelling datasets](<../Revision Library/Perceptrons to LLMs/03 Natural Language Processing/03.04 - Perceptrons to LLMs - Language modelling datasets.md>) | 5–20, 38–42 | Add | The labels and visibility are explicit. Name self-supervision here. Ask who supplied the label after “ca” and what text the model may read. Use a support reply as the second example. |
| [03.05 · N-gram models](<../Revision Library/Perceptrons to LLMs/03 Natural Language Processing/03.05 - Perceptrons to LLMs - N-gram models.md>) | 5–26, 43–47 | Keep | The keyboard makes the benefit and cost of a longer history clear. The counts, smoothing and unseen-history rule let readers check more than one prediction. |

### Step 06 · From integers to learned features

A keyboard that sees only “a” gives the same suggestions for “ca” and “ba”. With “cat” and “bag”, the extra letter separates the answers. With “cat” and “bat”, it adds no clue about the last letter.

**Practice check.** Keep the controlled count comparison separate from the ticket project. Ask how to tell whether a lower loss produces more useful suggestions.

| Lesson | Lines | Action | What the learner can do or where they may get stuck |
| --- | --- | --- | --- |
| [03.06 · One-hot vectors and embeddings](<../Revision Library/Perceptrons to LLMs/03 Natural Language Processing/03.06 - Perceptrons to LLMs - One-hot vectors and embeddings.md>) | 5–23, 36–40 | Keep | Books, bags and shoes make the ID lookup concrete. A repeated ID receives two gradient contributions. The two meanings of “bank” prepare readers for context. |
| [03.07 · Word2Vec and similarity](<../Revision Library/Perceptrons to LLMs/03 Natural Language Processing/03.07 - Perceptrons to LLMs - Word2Vec and similarity.md>) | 5–28, 30–34 | Explain | The bike search example motivates similarity. Add one sentence about moving an observed pair closer in score after a training update. Spell out what a sampled alternative tests. |
| [03.08 · Neural language models](<../Revision Library/Perceptrons to LLMs/03 Natural Language Processing/03.08 - Perceptrons to LLMs - Neural language models.md>) | 7–24, 28–38, 70–78 | Explain | The controlled comparison and real project have different vocabularies. Label the nine-symbol, five-letter and 27-symbol exercises by purpose and tell the reader exactly which files to carry forward. |
| [03.09 · Evaluating language models](<../Revision Library/Perceptrons to LLMs/03 Natural Language Processing/03.09 - Perceptrons to LLMs - Evaluating language models.md>) | 9–24, 28–33 | Explain | The unequal batches and two tokenizers are well chosen. Explain perplexity 4 as the loss of a predictor giving the correct token 1/4 every time. Ask if that guarantees a useful completion. |

**[03.99 · Mixed practice](<../Revision Library/Perceptrons to LLMs/03 Natural Language Processing/03.99 - Perceptrons to LLMs - Natural Language Processing - Mixed Practice.md>)** (lines 7–29). The two meanings of bank and smoothed counts test different parts of the chapter. The 108-target handoff is explicit. Ask why making a new ID map would break a saved model.

## 04 · Sequence Models

[Chapter overview](<../Revision Library/Perceptrons to LLMs/04 Sequence Models/04.00 - Perceptrons to LLMs - Sequence Models.md>) · 9 lessons · 26 answered questions

### Step 07 · State and time

Two customers type “cancel” and “renew”, then fill the same form. If the rows swap in the next batch, carry each customer’s history by customer ID. A new customer starts with an empty state.

**Practice check.** Use one pair of messages to test state reset as well as the existing three-step gradient calculation.

| Lesson | Lines | Action | What the learner can do or where they may get stuck |
| --- | --- | --- | --- |
| [04.01 · Sequence tasks](<../Revision Library/Perceptrons to LLMs/04 Sequence Models/04.01 - Perceptrons to LLMs - Sequence tasks.md>) | 5–18, 33–39 | Keep | One lamp request supports routing, tagging and translation. The timelines show when later words are available and why counting labels depends on the task. |
| [04.02 · Vanilla RNN](<../Revision Library/Perceptrons to LLMs/04 Sequence Models/04.02 - Perceptrons to LLMs - Vanilla RNN.md>) | 5–23, 27–47 | Keep | Two identical temperature readings produce different scores. The example distinguishes changing memory from shared weights, then makes the link to language. |
| [04.03 · Backpropagation through time](<../Revision Library/Perceptrons to LLMs/04 Sequence Models/04.03 - Perceptrons to LLMs - Backpropagation through time.md>) | 7–27, 30–42 | Explain | State stays at 1 while the weight gradient falls from 3 to 2. Put “carry the value but stop this error travelling further back” before the term detach. Show the reset result alongside it. |
| [04.04 · Long-range dependencies](<../Revision Library/Perceptrons to LLMs/04 Sequence Models/04.04 - Perceptrons to LLMs - Long-range dependencies.md>) | 5–30 | Keep | Renew versus cancel motivates controlled copying. The 50% baseline and alternative explanations protect against diagnosing lost memory from accuracy alone. |
| [04.05 · Sequence batching](<../Revision Library/Perceptrons to LLMs/04 Sequence Models/04.05 - Perceptrons to LLMs - Sequence batching.md>) | 9–20, 34–45 | Keep | Padding changes a hidden value even with zero input. Swapping two customer streams makes a different failure visible. Both come with practical tests. |

### Step 08 · Memory and translation

An order starts with “deliver tomorrow”. At the product name, keep the date in memory without saying it. If the cell holds 0.8 and the output gate is closed, the exposed value is zero while the cell can still hold 0.8.

**Practice check.** Use the date to explain the gates. Then ask why a model that reverses both labels in a pair still remembers something.

| Lesson | Lines | Action | What the learner can do or where they may get stuck |
| --- | --- | --- | --- |
| [04.06 · LSTM](<../Revision Library/Perceptrons to LLMs/04 Sequence Models/04.06 - Perceptrons to LLMs - LSTM.md>) | 9–34, 40–44 | Add | Gate outputs are supplied. Compute one from an input and previous hidden value before the idealized zero and one cases. For example, a forget score of zero keeps half of the old cell. |
| [04.07 · GRU and bidirectionality](<../Revision Library/Perceptrons to LLMs/04 Sequence Models/04.07 - Perceptrons to LLMs - GRU and bidirectionality.md>) | 5–23, 29–42 | Explain | The gate arithmetic works. Break before the transcription example and ask which later word a live caption can use. Make explicit that direction and gate choice are independent. |
| [04.08 · Encoder-decoder models](<../Revision Library/Perceptrons to LLMs/04 Sequence Models/04.08 - Perceptrons to LLMs - Encoder-decoder models.md>) | 5–21, 25–39 | Keep | The three Spanish targets include the stop marker. The alternate first word shows why the probability in the next row changes during generation. |
| [04.09 · The fixed-context bottleneck](<../Revision Library/Perceptrons to LLMs/04 Sequence Models/04.09 - Perceptrons to LLMs - The fixed-context bottleneck.md>) | 5–28, 78–116 | Explain | The copy test is useful and separate from autocomplete. Put the expected pairs [0,1], [1,0] and [0,0] with their accuracies above the long cell so readers know what to look for. |

**[04.99 · Mixed practice](<../Revision Library/Perceptrons to LLMs/04 Sequence Models/04.99 - Perceptrons to LLMs - Sequence Models - Mixed Practice.md>)** (lines 7–29). The copy and state-leakage cases are strong. Preserve the distinction between the binary copy experiment and the ticket task. Ask the reader to decode a reversed pair before reading the plots.

## 05 · Attention Mechanisms

[Chapter overview](<../Revision Library/Perceptrons to LLMs/05 Attention Mechanisms/05.00 - Perceptrons to LLMs - Attention Mechanisms.md>) · 11 lessons · 33 answered questions

### Step 09 · From alignment to a weighted sum

A station board looks up a train by its number and returns its platform. Change the second platform from 7 to 11. At weight 0.269 the mixture rises by about 1.076, with the match scores unchanged.

**Practice check.** Ask which part finds a row, which part carries the information, and why a passenger still needs a verified platform number.

| Lesson | Lines | Action | What the learner can do or where they may get stuck |
| --- | --- | --- | --- |
| [05.01 · Encoder-decoder attention](<../Revision Library/Perceptrons to LLMs/05 Attention Mechanisms/05.01 - Perceptrons to LLMs - Encoder-decoder attention.md>) | 7–28 | Keep | “Red shoes” becomes “chaussures rouges”. Two different requests over the same source explain why one permanent summary can be limiting. Keep the uniform-average comparison. |
| [05.02 · Scoring functions](<../Revision Library/Perceptrons to LLMs/05 Attention Mechanisms/05.02 - Perceptrons to LLMs - Scoring functions.md>) | 7–31, 35–37 | Explain | Give timestamp, service and urgency their column labels beside the matrix. Say “put service first and time second” before calling the score bilinear. Keep the example where the query cancels. |
| [05.03 · Weights and values](<../Revision Library/Perceptrons to LLMs/05 Attention Mechanisms/05.03 - Perceptrons to LLMs - Weights and values.md>) | 7–22, 39 | Keep | The delivery change from Tuesday to Thursday gives the competing scores a purpose. The calculation shows why the blended vector alone cannot tell a customer the delivery day. |
| [05.04 · Queries, keys and values](<../Revision Library/Perceptrons to LLMs/05 Attention Mechanisms/05.04 - Perceptrons to LLMs - Queries, keys and values.md>) | 7–17, 30–44 | Explain | The train number and platform separate matching from reading. Define one attention head as one set of these projections and one weighted read before using “head” repeatedly. Distinguish it from the output head in 01.10. |

### Step 10 · Deriving scaled dot-product attention

While typing “cats”, the first row sees only “c”. If changing the last letter changes the first prediction, information travelled backwards through the model.

**Practice check.** Keep the future-value test. Also show that the last row may use every letter and that ignored labels do not hide future inputs.

| Lesson | Lines | Action | What the learner can do or where they may get stuck |
| --- | --- | --- | --- |
| [05.05 · Matrix form](<../Revision Library/Perceptrons to LLMs/05 Attention Mechanisms/05.05 - Perceptrons to LLMs - Matrix form.md>) | 7–24, 31–55 | Explain | The rectangular calculation catches axis errors. Replace “contracts a different axis” with “first add over features, then add over source positions”. Say why the calculation changes from five descriptions to three. |
| [05.06 · Scaling by the key width](<../Revision Library/Perceptrons to LLMs/05 Attention Mechanisms/05.06 - Perceptrons to LLMs - Scaling by the key width.md>) | 7–20, 26–30 | Explain | Show the two search choices first. A score gap of eight makes one choice nearly certain. Divide by eight and compare the weights. Then use the variance argument to justify that divisor. |
| [05.07 · Self-attention and cross-attention](<../Revision Library/Perceptrons to LLMs/05 Attention Mechanisms/05.07 - Perceptrons to LLMs - Self-attention and cross-attention.md>) | 7–17, 30–38 | Keep | The two meanings of bank return. Asking where the query came from distinguishes self-attention and cross-attention even when their matrices have identical shapes. |
| [05.08 · Masks and visibility](<../Revision Library/Perceptrons to LLMs/05 Attention Mechanisms/05.08 - Perceptrons to LLMs - Masks and visibility.md>) | 7–26, 33–59 | Keep | The “cats” example shows the leaked answer, separates padding from visibility, and tests the effect of changing a future value. Keep the warning about rows with no valid key. |
| [05.09 · Gradients through attention](<../Revision Library/Perceptrons to LLMs/05 Attention Mechanisms/05.09 - Perceptrons to LLMs - Gradients through attention.md>) | 7–35, 51–59 | Explain | First ask which sensor should get less weight when the readout is 5 and the target is 4. Use that prediction to check the signs before presenting the general derivative. |

### Step 11 · From one head to many

A traveller moves a Pune booking from Friday to Monday. Two heads could use the same sentence differently. Two toy results, 4 and 6, stay separate as [4,6] before mixing.

**Practice check.** Ask what would be lost by averaging first. Repeat the loop and matrix check on unequal lengths, then merge the heads in the original token order.

| Lesson | Lines | Action | What the learner can do or where they may get stuck |
| --- | --- | --- | --- |
| [05.10 · Multi-head attention](<../Revision Library/Perceptrons to LLMs/05 Attention Mechanisms/05.10 - Perceptrons to LLMs - Multi-head attention.md>) | 7–24, 37–55 | Keep | The Pune booking motivates two different mixtures. The worked merge, deliberate wrong reshape and warning against assigning a fixed job to a head are valuable. |
| [05.11 · Cost and interpretation](<../Revision Library/Perceptrons to LLMs/05 Attention Mechanisms/05.11 - Perceptrons to LLMs - Cost and interpretation.md>) | 7–24, 28–40 | Keep | Doubling ticket length shows the memory cost. The largest attention weight multiplies a zero value, a particularly useful counterexample to reading a heat map as an explanation. |

**[05.99 · Mixed practice](<../Revision Library/Perceptrons to LLMs/05 Attention Mechanisms/05.99 - Perceptrons to LLMs - Attention Mechanisms - Mixed Practice.md>)** (lines 7–29). The symbolic answer is sound. The provided loop uses raw scores in 05.05, while 05.08 implements the scaled mask with a matrix. Supply numerical outputs for both versions of the same three-row exercise before students carry it to PyTorch.

## 06 · Transformers

[Chapter overview](<../Revision Library/Perceptrons to LLMs/06 Transformers/06.00 - Perceptrons to LLMs - Transformers.md>) · 11 lessons · 33 answered questions

### Step 12 · Inside a block

In “Order 41 is delayed. Refund it.” attention can bring the order number to “it”. A feed-forward layer can then change that row’s features. A residual addition changes [2,−1] to [3,1] when it adds [1,2].

**Practice check.** On the block sketch, circle the operation that reads another word and the two places where the widths must match.

| Lesson | Lines | Action | What the learner can do or where they may get stuck |
| --- | --- | --- | --- |
| [06.01 · Token embeddings and order](<../Revision Library/Perceptrons to LLMs/06 Transformers/06.01 - Perceptrons to LLMs - Token embeddings and order.md>) | 7–30, 34–42 | Explain | Start with who owes whom. Show that swapping the words moves the rows and leaves the average unchanged. Name this property and introduce the permutation matrix after the demonstration. |
| [06.02 · Position representations](<../Revision Library/Perceptrons to LLMs/06 Transformers/06.02 - Perceptrons to LLMs - Position representations.md>) | 7–23, 25–42 | Explain | The repeated retry event is clear. Before the frequency formula, give a short quarter-turn example and label degrees versus radians. Reuse it when introducing RoPE. |
| [06.03 · Multi-head module](<../Revision Library/Perceptrons to LLMs/06 Transformers/06.03 - Perceptrons to LLMs - Multi-head module.md>) | 7–25, 42–69 | Add | The code tests independence between captions and between past and future. Add the numerical comparison requested by 05.99 using the same projected inputs before merging heads. Show the expected three-position result. |
| [06.04 · Position-wise feed-forward network](<../Revision Library/Perceptrons to LLMs/06 Transformers/06.04 - Perceptrons to LLMs - Position-wise feed-forward network.md>) | 7–39, 54 | Keep | A pending transfer and long wait activate a third feature together. Changing one row tests exactly what the feed-forward layer can mix. |
| [06.05 · Residual paths and normalization](<../Revision Library/Perceptrons to LLMs/06 Transformers/06.05 - Perceptrons to LLMs - Residual paths and normalization.md>) | 7–19, 23–40 | Explain | The duplicate-charge correction is clear. Move the zero-branch example before the Jacobians and trace where an error can pass straight back. Link the maths note on vector derivatives. |
| [06.06 · Stacking blocks](<../Revision Library/Perceptrons to LLMs/06 Transformers/06.06 - Perceptrons to LLMs - Stacking blocks.md>) | 7–28, 33–51 | Keep | The refund request makes “it” meaningful. The running vector, local-window example and parameter-sharing check distinguish reach, depth and number of weights. |

### Step 13 · Whole architectures

“Charge cable” and “charge disputed” begin with the same word. An inbox classifier can read the next word. An autocomplete model predicting that word sees only “charge”.

**Practice check.** Keep the causal test. Ask the same question for a completed source sentence in translation to check cross-attention.

| Lesson | Lines | Action | What the learner can do or where they may get stuck |
| --- | --- | --- | --- |
| [06.07 · Encoder stack](<../Revision Library/Perceptrons to LLMs/06 Transformers/06.07 - Perceptrons to LLMs - Encoder stack.md>) | 7–39, 52 | Keep | “Charge disputed” and “charge cable” show why a later word can matter. A padded value of 100 exposes a mistake in both attention and pooling. |
| [06.08 · Original Transformer decoder](<../Revision Library/Perceptrons to LLMs/06 Transformers/06.08 - Perceptrons to LLMs - Original Transformer decoder.md>) | 7–27, 31–42 | Keep | The shoe translation connects to 05.01. Three visibility maps and the double-shift mistake explain the purpose of each mask. |
| [06.09 · Training and generation](<../Revision Library/Perceptrons to LLMs/06 Transformers/06.09 - Perceptrons to LLMs - Training and generation.md>) | 7–26, 42–50 | Keep | The local five-symbol alphabet is stated. Changing the first sampled letter shows why the precomputed probabilities apply only to the original prefix. |
| [06.10 · Architecture families](<../Revision Library/Perceptrons to LLMs/06 Transformers/06.10 - Perceptrons to LLMs - Architecture families.md>) | 7–25, 29–39 | Explain | The same cable request works across all three model families. Expand GPT at first use and describe a base model before showing how a prompt can turn continuation into a task. |
| [06.11 · Decoder-only language model](<../Revision Library/Perceptrons to LLMs/06 Transformers/06.11 - Perceptrons to LLMs - Decoder-only language model.md>) | 21–27, 71–95 | Add | The backward trace assumes the reader can get the five logit gradients from the probabilities. Teach the three-class version before this point, then show why the correct logit has a negative gradient and the row sums to zero. |

**[06.99 · Mixed practice](<../Revision Library/Perceptrons to LLMs/06 Transformers/06.99 - Perceptrons to LLMs - Transformers - Mixed Practice.md>)** (lines 7–29). Keep the architecture drawing and unequal-length check. Show how to compare the raw projected head with chapter 05 before concatenation. The existing module returns an already projected result.

## 07 · Large Language Models

[Chapter overview](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.00 - Perceptrons to LLMs - Large Language Models.md>) · 12 lessons · 36 answered questions

### Step 14 · Build a small GPT

The ticket model gives lower training loss after 100 updates, yet its validation loss has risen from 0.1753 at update 30 to 0.4290. Which snapshot is worth testing for early stopping? Try 30 in a separate run.

**Practice check.** Combine the two versions of the step check. Confirm reload, compare the same 108 targets and explain why the fixed-budget table keeps update 100.

| Lesson | Lines | Action | What the learner can do or where they may get stuck |
| --- | --- | --- | --- |
| [07.01 · Training examples](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.01 - Perceptrons to LLMs - Training examples.md>) | 5–18, 39–49 | Keep | The paper trace uses four labels. The ticket project deliberately starts grading at target index 2 for a fair comparison. The document-boundary warning makes a realistic failure test. |
| [07.02 · Model assembly](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.02 - Perceptrons to LLMs - Model assembly.md>) | 9–38 | Align | The tied and untied counts match the toy design. The zero-bias advice differs from the supplied 06.11 linear layers. Label it an alternative experiment so readers can reproduce the seeded trace. |
| [07.03 · Next-token objective](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.03 - Perceptrons to LLMs - Next-token objective.md>) | 9–31, 35 | Explain | Connect the three suffix probabilities to the earlier multiclass gradient. Explicitly flag that the prose uses two strings of length four, while the code uses two of length two with one ignored label. |
| [07.04 · Optimization and recovery](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.04 - Perceptrons to LLMs - Optimization and recovery.md>) | 21–29, 59–85 | Add | The outage story raises optimizer recovery. The example saves its state but checks restored predictions only. Add one more identical update on both copies and compare the results. |
| [07.05 · Autoregressive sampling](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.05 - Perceptrons to LLMs - Autoregressive sampling.md>) | 5–20, 25–40, 52 | Explain | Put four possible words beside the probabilities. After the top-p filter, sample one, append it and repeat. Use the last recall question for an optional two-path search exercise. |
| [07.06 · Evaluation and failure analysis](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.06 - Perceptrons to LLMs - Evaluation and failure analysis.md>) | 23–55 | Keep | The fixed-budget comparison exposes the GPT validation reversal and shared template. Keep the warning that the prompt alone cannot identify the held-out action. |

### Step 15 · From pretraining to an assistant

An assistant sees “The lab opens Monday.” Ask for the room. A useful answer says the notice gives no room. Add “Room 4” and the answer should change.

**Practice check.** Before comparing training methods, let the reader change only the prompt. Then ask which method changes weights and which evidence supports the answer.

| Lesson | Lines | Action | What the learner can do or where they may get stuck |
| --- | --- | --- | --- |
| [07.07 · Pretraining data](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.07 - Perceptrons to LLMs - Pretraining data.md>) | 5–28 | Keep | A manual, translated editions and a quoted forum passage make data leakage tangible. The English and Bengali example separates repeated exposure from new material. |
| [07.08 · Training at scale](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.08 - Perceptrons to LLMs - Training at scale.md>) | 9–19, 26–30 | Explain | Start with two workers reading different tickets and two workers splitting one calculation. Then count the examples. Data replicas, microbatches and tensor parallelism otherwise arrive before 08.10–08.11. |
| [07.09 · Supervised fine-tuning](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.09 - Perceptrons to LLMs - Supervised fine-tuning.md>) | 5–32, 36–52 | Add | The masking example and one update are clear. First compare an instruction alone, a prompt with two examples and an actual weight update. Separate a real assistant evaluation from what the one-character ticket codes can demonstrate. |
| [07.10 · Parameter-efficient adaptation](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.10 - Perceptrons to LLMs - Parameter-efficient adaptation.md>) | 9–29 | Explain | Keep the rank-one calculation and maths links. Expand LoRA and give a one-weight rounding example before “dequantized” in QLoRA. The full numerical example comes later in 08.04. |
| [07.11 · Preference optimization](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.11 - Perceptrons to LLMs - Preference optimization.md>) | 5–21, 25–37 | Explain | The package example introduces reward, policy and advantage well. Label the reply written by the model, the human choice and the saved reference separately. Trace one probability ratio before describing PPO clipping. |
| [07.12 · Assistant evaluation](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.12 - Perceptrons to LLMs - Assistant evaluation.md>) | 5–30 | Keep | The lab notice gives a verifiable source. The paired results expose two regressions despite a higher average. The missing-room test is a good pattern for evaluating unsupported claims. |

**[07.99 · Mixed practice](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.99 - Perceptrons to LLMs - Large Language Models - Mixed Practice.md>)** (lines 7–29). The lab notice and ticket project test the stages of training. Add a case with two examples supplied only in the prompt. The learner should identify the unchanged parameters and the evidence needed to judge the reply.

## 08 · Modern LLM Architecture and Engineering

[Chapter overview](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.00 - Perceptrons to LLMs - Modern LLM Architecture and Engineering.md>) · 13 lessons · 39 answered questions

### Step 16 · Measure and improve inference

One reader waits 160 ms for the first token. Four more arrive by 320 ms. Those four gaps average 40 ms. A longer wait for the first token and slow later tokens call for different measurements.

**Practice check.** Keep the cache equality test first. Ask whether a timing includes the queue, model execution or both.

| Lesson | Lines | Action | What the learner can do or where they may get stuck |
| --- | --- | --- | --- |
| [08.01 · Prefill and decode](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.01 - Perceptrons to LLMs - Prefill and decode.md>) | 5–32 | Keep | Two complaints about speed require different clocks. The five-token timeline separates waiting for the first token, the gap between tokens and total throughput. |
| [08.02 · KV caching](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.02 - Perceptrons to LLMs - KV caching.md>) | 9–21, 31–45, 77–94 | Explain | Label the capacity and batch beside each result. The six-slot sketch, four-slot notebook and 32-slot ticket project answer different questions. State that the space in the sketch also needs a matching vocabulary. |
| [08.03 · Serving batches](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.03 - Perceptrons to LLMs - Serving batches.md>) | 5–32 | Keep | Requests A, B and C show who actually finishes sooner. The storage example explains how one extra token can need a whole new page. |
| [08.04 · Numerical precision and quantization](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.04 - Perceptrons to LLMs - Numerical precision and quantization.md>) | 7–30 | Explain | Start with rounding −0.33 to −0.40. Define an exponent as the part that sets the range and precision as how finely values can be distinguished. Then compare formats and overhead. |
| [08.05 · Efficient attention and decoding](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.05 - Perceptrons to LLMs - Efficient attention and decoding.md>) | 5–27 | Explain | Keep the worked tile calculation and the two candidate probabilities. Separate the two problems visually. Ask whether the user is waiting for a long report to be read or a long answer to be written. |

### Step 17 · Architecture variants

A support service runs out of cache space. With 24 layers and the assumptions in 08.08, sharing two key/value heads among eight query heads cuts one sequence’s cache from 192 MiB to 48 MiB.

**Practice check.** Require a quality check along with the memory estimate. Measure speed separately.

| Lesson | Lines | Action | What the learner can do or where they may get stuck |
| --- | --- | --- | --- |
| [08.06 · RoPE and position handling](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.06 - Perceptrons to LLMs - RoPE and position handling.md>) | 5–34 | Add | The quarter-turn example establishes relative offset. Add a real retrieval check with the same reference code near the start, middle and end of a long report. Record missed codes separately from indexing failures. |
| [08.07 · RMSNorm and SwiGLU](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.07 - Perceptrons to LLMs - RMSNorm and SwiGLU.md>) | 5–28 | Explain | Expand root mean square and show how a gate changes one feature from the pending-transfer example in 06.04. The equal-budget comparison makes the three projections worth counting. |
| [08.08 · Multi-query and grouped-query attention](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.08 - Perceptrons to LLMs - Multi-query and grouped-query attention.md>) | 5–35 | Keep | The support-chat memory problem, head grouping and cache sizes belong together. The different queries over identical keys show why sharing need not give identical answers. |
| [08.09 · Mixture of experts](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.09 - Perceptrons to LLMs - Mixture of experts.md>) | 5–28 | Keep | The overloaded expert makes the spare slot on another worker meaningful. Follow “blue” through one named overflow policy and preserve the stored versus active parameter distinction. |

### Step 18 · Training infrastructure and extensions

A customer sends a photo that might say R18 or R1B. The manual identifies a part, and a stock service reports current availability. If the photo is unclear, ask for a clearer label before querying stock.

**Practice check.** Split the check. First estimate the memory for a training run. Then trace visual evidence, retrieved evidence and a live lookup separately. Repeat with a timeout and with the wrong part number.

| Lesson | Lines | Action | What the learner can do or where they may get stuck |
| --- | --- | --- | --- |
| [08.10 · Memory during training](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.10 - Perceptrons to LLMs - Memory during training.md>) | 5–34 | Explain | The first-step memory failure and byte counts work. Add a four-row update timeline so readers can see which gradients persist and which saved values are rebuilt. Tie this back to 07.08. |
| [08.11 · Distributed training](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.11 - Perceptrons to LLMs - Distributed training.md>) | 5–35 | Explain | The matrix split and idle slots are concrete. Explain “collective” as an operation a group of workers performs together and show where they share a sum. Relate sharding to one buffer in 08.10. |
| [08.12 · Retrieval-augmented generation](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.12 - Perceptrons to LLMs - Retrieval-augmented generation.md>) | 5–31 | Keep | Outdated library hours beat the current notice on similarity. The exact counts distinguish missing evidence from a wrong answer. Extend with the existing search exercises for readers implementing retrieval. |
| [08.13 · Multimodal models and tools](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.13 - Perceptrons to LLMs - Multimodal models and tools.md>) | 5–31, 35–43 | Add | The part-label example covers patch counts and a bounded lookup. Split learning image–text matches, answering from visual evidence, and executing a tool. Add a worked matching example and a conflicting image test. |

**[08.99 · Mixed practice](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.99 - Perceptrons to LLMs - Modern LLM Architecture and Engineering - Mixed Practice.md>)** (lines 7–29). Both cases concern inference speed and correctness. The practical work measures caching and bypasses positions. It never checks whether the reader can diagnose a training-memory, retrieval, vision or tool failure. Add one training case and one part-lookup case that can fail at different points.

## Project and final check

[00.03 · Implementation roadmap](<../Revision Library/Perceptrons to LLMs/00.03 - Perceptrons to LLMs - Implementation Roadmap.md>) lines 22–52 connect XOR, the ticket baselines and recurrent models. Lines 54–101 check attention, the decoder and the cache. Lines 103–178 walk back from the predicted character to a weight. Retain this progression. Before the final walkthrough add the three-class gradient example from the main review. Under steps 16–18 add a memory calculation and a question on the source of a claim. The current ending tests cache performance but leaves the application topics behind.

The companion [autocomplete.py](<../Revision Library/Perceptrons to LLMs/autocomplete.py>) builds a 24/6/6 split in lines 32–54, counts the same targets in lines 57–68 and 160–163, saves and reloads models in lines 197–244, supervises 12 answer tokens in lines 246–288 and compares cached and full outputs in lines 291–349. Its fixed ticket format makes numerical comparisons repeatable. Use separate examples when judging new wording, images or tools. The script supplies no evidence of performance on those tasks.
