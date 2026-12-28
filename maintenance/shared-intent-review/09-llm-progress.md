# 09 · Perceptrons to LLMs

[Inventory](09-llm.md) · [Goal](goal-review-plan.md) · [Manual checks](manual-checks.md)

Source findings follow the inventory order. All reader and diagram checks await manual verification.

| Order | Topic | Finding and disposition | Manual check |
|---:|---|---|---|
| 001 | 00.00 Reading Index | Retained paper readiness checks and separate project tracks. | Derive a 4 × 4 pairwise matrix, an updated weight of 1.6 and loss ln 4. |
| 002 | 01.00 Neural Networks | Retained the packing-only and ticket-cost checks. | Swap columns and distinguish one prediction from a policy decision. |
| 003 | 01.01 Examples and features | Retained the availability and leakage examples. | Compare always holding with the asymmetric packing rule and exclude later events. |
| 004 | 01.02 Perceptron forward pass | Retained the threshold convention. | Change bias to −1 and compare strict and inclusive cutoffs. |
| 005 | 01.03 Decision boundaries | Retained the scaled distance example. | Double the score and normal together and keep distance 1/√5. |
| 006 | 01.04 Perceptron learning rule | Retained immediate updates and margin caveat. | End the first AND pass at (1,1) with bias zero. Recheck 00. |
| 007 | 01.05 The XOR limit | Retained the midpoint contradiction and product feature. | Force opposite midpoint signs and then introduce the interaction. |
| 008 | 01.06 Differentiable classifiers | Folded the base-rate answer and specified the review capacity. | Predict 51 alerts, three useful and 31 above capacity. |
| 009 | 01.07 Activation functions | Retained saturation and the negative GELU slope. | Send gradient three through ReLU and leaky ReLU at −2. |
| 010 | 01.08 Dense layers and batches | Retained rectangular shape and parameter checks. | Separate 12 output scores from nine trainable slots. |
| 011 | 01.09 Multilayer perceptrons | Retained the affine collapse and hidden XOR construction. | Remove the activation and recover constant score −0.5. |
| 012 | 01.10 Output heads and objectives | Retained the comparison of a category and multiple tags. | Compare a top-score tie with two positive tags. |
| 013 | 01.99 Neural Networks - Mixed Practice | Supplied both populations and an independent paper checkpoint. Folded the bias result. | Trace 3, 3, 4 mistakes and predict 00 and 11 flipping under the new bias. |
| 014 | 02.00 Deep Learning | Clarified why smooth activations help and limited the two-parameter claim to one input. | Recompute the 0.25 score and keep writers together. |
| 015 | 02.01 Loss and reduction | Retained valid-count reductions and stable logits. | Combine unequal batches to obtain mean two. Reassign the day target. |
| 016 | 02.02 Backpropagation through one neuron | Retained the fixed-bias derivative check. | Recover weight slope −1 and post-update logit 0.25. |
| 017 | 02.03 Backpropagation through layers | Retained mask and transpose calculations. | Derive 12 for a sum and six for a mean. |
| 018 | 02.04 Training loop | Retained the two update schedules. | Count nine updates for three passes over twelve examples in groups of four. |
| 019 | 02.05 Optimization algorithms | Aligned the checkpoint with the single-input and optional training assumptions. | Compare SGD at 0.8 with momentum at 0.44. |
| 020 | 02.06 Gradient flow and initialization | Replaced the fixed-copy analogy with a detached branch and a direct branch. | Recompute both forward terms after changing w but propagate only one unit of sensitivity. |
| 021 | 02.07 Normalization | Retained cross-row and per-token normalization. | Change only the second row and check which first-row values change. |
| 022 | 02.08 Generalization and regularization | Retained the separate stopping and restoration epochs. | Stop at 20 and restore 10. Distinguish writer groups from scan groups. |
| 023 | 02.09 PyTorch and automatic differentiation | Retained common initial weights and mode distinctions. | Transpose the first gradient to 8 × 2 and count 33 parameters. |
| 024 | 02.10 Training diagnostics | Retained the image split caveat and error table. | Explain why the reported 342/360 cannot establish new-writer accuracy. |
| 025 | 02.99 Deep Learning - Mixed Practice | Moved starting values into case one and added a paper route for gradient and checkpoint comparisons. | Recover gradients zero and 12. Select epoch two and distinguish 50% of mistakes from 3% of images. |
| 026 | 03.00 Natural Language Processing | Retained the prefix comparison. | Predict the third letter after ca and ba for cat/bag and cat/bat. |
| 027 | 03.01 Text and vocabulary | Retained explicit text units and the order-free baseline. | Count four code points and five bytes for precomposed café. |
| 028 | 03.02 Token IDs and special tokens | Retained control symbols and vocabulary ordering. | Encode sat as 2,7,5,8,3,0 with boundaries and padding. |
| 029 | 03.03 Subword tokenization | Retained both merges and tie rule. | Segment slower as s, low, e, r and resolve the overlapping pair in aaa. |
| 030 | 03.04 Language modelling datasets | Retained the distinction between shifted labels and causal visibility. | Count six stride-one windows and two real targets in the padded case. |
| 031 | 03.05 N-gram models | Clarified the source of the entire probability for unseen t after ba. | Separate one pseudocount for t from six total pseudocounts out of seven. |
| 032 | 03.06 One-hot vectors and embeddings | Retained repeated lookup accumulation. | Sum the two contributions for row one and update to (−0.6,2.2). |
| 033 | 03.07 Word2Vec and similarity | Retained negative sampling and cosine boundaries. | Reverse the sampled score to +2 and recover loss about 2.127. |
| 034 | 03.08 Neural language models | Added a check on the ambiguous ticket prefix after reading the project split and scoring logic. | Compare the four training endings with the held-out route and explain why a match cannot establish routing quality. |
| 035 | 03.09 Evaluating language models | Retained matched scoring units and unequal batches. | Combine three valid targets for perplexity four and compare byte-level denominators. |
| 036 | 03.99 Natural Language Processing - Mixed Practice | Added a paper checkpoint and separated the optional project. | Recover o versus lo for target g and 108 targets overall. Explain the risk of a reordered vocabulary. |
| 037 | 04.00 Sequence Models | Separated paper prerequisites from project files and keyed state by conversation. | Start a second chat for the same customer without inheriting the first state. |
| 038 | 04.01 Sequence tasks | Retained the different scoring timelines. | Count eight valid tags versus two message labels. |
| 039 | 04.02 Vanilla RNN | Retained the one-bias recurrence. | Count 149 parameters and remove recurrence to equalize minutes one and three. |
| 040 | 04.03 Backpropagation through time | Clarified the two independent uses of the incoming derivative. | Compare weight gradients 3, 2 and 0 for full history, detach and reset. |
| 041 | 04.04 Long-range dependencies | Retained the paired-prefix memory experiment. | Compare long gaps and clip (30,40) to (6,8). |
| 042 | 04.05 Sequence batching | Retained separate state and target masks. | Recover token mean 1.5 versus message mean 1.75 and preserve final state four. |
| 043 | 04.06 LSTM | Retained the distinction between cell and hidden value. | Hide 0.8 for one step and expose tanh of 0.5 after the write. |
| 044 | 04.07 GRU and bidirectionality | Retained the explicit gate convention and source direction. | Lower the retention gate to 0.1 and recover about −0.28. |
| 045 | 04.08 Encoder-decoder models | Retained the teacher-forced prefix comparison. | Include EOS for likelihood 0.1 and reconsider the next probability after generating estoy. |
| 046 | 04.09 The fixed-context bottleneck | Placed delayed-copy outcomes behind the paper question. | Compare reversed and constant pairs before opening the table. |
| 047 | 04.99 Sequence Models - Mixed Practice | Added two equally accurate models with different paired behavior. | Count four correct answers each and distinguish reversal from constant output. |
| 048 | 05.00 Attention Mechanisms | Retained three paper checks for values, masks and head order. | Raise the platform readout by 1.076 without treating it as a verified platform. |
| 049 | 05.01 Encoder-decoder attention | Retained separate decoder alignments. | Recalculate both contexts and confirm the red column totals 1.05. |
| 050 | 05.02 Scoring functions | Retained the projection and cancellation contrast. | Remove tanh and explain why the common query term disappears. |
| 051 | 05.03 Weights and values | Retained convex combination and common shift. | Reject (2,4) as a mixture of the two given vectors. |
| 052 | 05.04 Queries, keys and values | Retained distinct key and payload interventions. | Restore payload seven and equalize keys to obtain five. |
| 053 | 05.05 Matrix form | Retained the rectangular unscaled product. | Compare a 3 × 5 score matrix with a 3 × 2 output. |
| 054 | 05.06 Scaling by the key width | Retained independent initialization assumptions. | Compare sensitivities 0.1966 and 0.0246 using the two gap definitions. |
| 055 | 05.07 Self-attention and cross-attention | Retained query origin and source reuse. | Distinguish 3 × 3 from 3 × 9 and identify which sequence owns the output. |
| 056 | 05.08 Masks and visibility | Retained the empty-row and shifted-label cases. | Mask the final score before normalization and obtain 0.25, 0.75, 0. |
| 057 | 05.09 Gradients through attention | Moved the predicted gradient signs behind a separate reveal. | Predict minus then plus and derive −0.75 and 0.75. |
| 058 | 05.10 Multi-head attention | Retained the token-order and projection checks. | Recover slots 4–7 for the second head and 576 weights overall. |
| 059 | 05.11 Cost and interpretation | Retained the storage and attribution contrasts. | Double length from 1,024 and compare 32 with 128 MiB. Change the zero value to five. |
| 060 | 05.99 Attention Mechanisms - Mixed Practice | Added a rectangular paper calculation and a future-value intervention before optional code. | Derive two scalar outputs and leave the first two causal rows unchanged. |
| 061 | 06.00 Transformers | Separated the paper prerequisites and step 13 prediction from the optional build. | Compare the visibility of “cable” in all three tasks. |
| 062 | 06.01 Token embeddings and order | Retained the proof and causal counterexample. | Swap customer and shop. Explain the tied last row and changed middle row. |
| 063 | 06.02 Position representations | Retained the position schedule and frequency examples. | Distinguish ID 4 after a cached prefix from ID 0 and explain the 128-row limit. |
| 064 | 06.03 Multi-head module | Retained independent batch and head axes. | At length three distinguish score width three from value width four. Count 288 parameters. |
| 065 | 06.04 Position-wise feed-forward network | Retained the nonlinear feature and shared weights. | Derive [1.3,0.2] and 384 hidden activations for twelve positions. |
| 066 | 06.05 Residual paths and normalization | Retained the two normalization layouts. | Compare zero branches and locate leakage when time enters the statistics. |
| 067 | 06.06 Stacking blocks | Retained the depth and parameter budgets. | Count 872 shared versus 1,744 independent parameters and trace eight positions back. |
| 068 | 06.07 Encoder stack | Retained separate key and pooling masks. | Obtain 4 versus −1 for the two messages and 36 with the stray padded key. |
| 069 | 06.08 Original Transformer decoder | Retained source and target visibility diagrams. | Trace START across both panels and count 25, 10 and 20 valid pairs for lengths five and four. |
| 070 | 06.09 Training and generation | Retained shifted labels and free-running prefix contrast. | Obtain probability 0.01 and perplexity 3.162. Replace ca with ct. |
| 071 | 06.10 Architecture families | Removed a duplicate paper citation. | Compare 34 and 28 visible pairs without inferring runtime. |
| 072 | 06.11 Decoder-only language model | Matched AI 2.02’s optional Python label and added a prefix prediction before the code. | Compare cats with cat! and preserve rows 0–2. Count 1,832 tied parameters. |
| 073 | 06.99 Transformers - Mixed Practice | Added a paper alternative to the implementation checkpoint. | Replace 9 with 0. Full averages fall from 5 to 2 while the first two causal averages stay 2 and 3. |
| 074 | 07.00 Large Language Models | Separated the optional project setup from the fixed-budget paper comparison. | Keep update 100 in the comparison and reserve early stopping for a separate study. |
| 075 | 07.01 Training examples | Retained split isolation and target windows. | Recover starts 0–6 for twelve IDs and six scored tickets of 18 targets each. |
| 076 | 07.02 Model assembly | Retained independent and tied counts. | Compare 1,872 with 1,832 and add 16 for two extra positions. |
| 077 | 07.03 Next-token objective | Retained separate attention and loss masks. | Recover mean 1.2 from unequal batches and spot a double shift at cat. |
| 078 | 07.04 Optimization and recovery | Qualified what a matching prefix proves about a reload. | Distinguish a matching forward pass from the next optimizer update and keep update 200 for caching. |
| 079 | 07.05 Autoregressive sampling | Added a folded nucleus sampling comparison for AI 2.06. | Hold the draw at 0.70. Change p from 0.90 to 0.50 and switch from late to ready. |
| 080 | 07.06 Evaluation and failure analysis | Made the recorded results usable without saved files. | Explain why predicting retry every time ties the RNN on complete endings at 1/6. |
| 081 | 07.07 Pretraining data | Retained family splits and passage overlap. | Explain why translation can evade exact matching and distinguish 2.5 average passes from unique coverage. |
| 082 | 07.08 Training at scale | Retained replica, accumulation and compute assumptions. | Count 32,768 positions per update and avoid counting tensor workers twice. |
| 083 | 07.09 Supervised fine-tuning | Clarified the optional project and kept replies paired when reordering topics. | Compare the target positions with rows 2, 3, 7 and 8. Swap pairs to get c, E, r, E. |
| 084 | 07.10 Parameter-efficient adaptation | Retained orientation, scale and frozen base. | Derive 5,120 factor weights and a vanishing correction for equal coordinates. |
| 085 | 07.11 Preference optimization | Retained the distinction between the rollout and frozen reference. | Contrast ratio 1.30 with the 1.20 clip and derive DPO loss near 0.474. |
| 086 | 07.12 Assistant evaluation | Separated refusal count from the quality of the explanation. | Bound supported successes by four and inspect refusals for missing evidence. |
| 087 | 07.99 Large Language Models - Mixed Practice | Added paper comparison of both-turn and last-turn objectives. | Use denominators 12 and 6 for three chats. Preserve the first reply as context. |
| 088 | 08.00 Modern LLM Architecture and Engineering | Separated paper inputs from the notebook and saved model setup. | Recover the 40 ms gap without inferring queue duration. |
| 089 | 08.01 Prefill and decode | Retained separate latency and throughput denominators. | Count ten gaps in eleven tokens and derive 50 ms. |
| 090 | 08.02 KV caching | Marked optional Python for AI 2.05 and folded the cache growth answer. | Compare all five then six visible keys and add 3,072 bytes for eight more ticket positions. |
| 091 | 08.03 Serving batches | Retained the admission timeline and release rule. | Finish C at 60 versus 30 ms and free cancelled pages only after readers finish. |
| 092 | 08.04 Numerical precision and quantization | Retained the outlier and metadata costs. | Derive 531,250 bytes including scales and check the change to scale 2. |
| 093 | 08.05 Efficient attention and decoding | Confirmed AI 8.12 targets question 2 and the separate draft example. | Compare the 27/7 tiled result with the 0.3 rejected mass in decoding. |
| 094 | 08.06 RoPE and position handling | Retained fixed-content rotation and offset diagnosis. | Shift both positions by seven and assign ID 100 after 100 stored keys. |
| 095 | 08.07 RMSNorm and SwiGLU | Retained separate centering and gating comparisons. | Compare outputs on [2,2] and use gated width 64 to match width 96. |
| 096 | 08.08 Multi-query and grouped-query attention | Retained distinct query and KV axes. | Derive 192, 48 and 24 MiB without shrinking the eight query maps. |
| 097 | 08.09 Mixture of experts | Retained uneven capacity and stored versus active counts. | Route blue third to A and explain overflow with a spare slot at B. |
| 098 | 08.10 Memory during training | Retained separate persistent and activation costs. | Compute 1,600 MB plus a 12 MiB tensor and weight unequal batches 1:3. |
| 099 | 08.11 Distributed training | Retained the collective, matrix split and pipeline timeline. | Recover [2,3,7,8], 25% idle slots and 200 MB of moments per worker. |
| 100 | 08.12 Retrieval-augmented generation | Corrected premature attribution of missing evidence to assembly. | Trace B through candidates, shortlist and serialized input before attributing the miss. |
| 101 | 08.13 Multimodal models and tools | Retained distinct proposed and executed calls. | Count 49 larger patches and leave availability unknown on timeout. |
| 102 | 08.99 Modern LLM Architecture and Engineering - Mixed Practice | Added a paper benchmark with a hidden valid key and a recorded ablation route. | Derive 3,840 and 6,912 bytes. Reject the invalid mask even with identical winning tokens. |
| 103 | 09.00 Multimodal Models | Made purchase authority explicit in the conflict check. | Hold the order, confirm the code and avoid inferring causation from two frames. |
| 104 | 09.01 Pixels and convolution | Retained the signed filter and pooling example. | Recover responses 0, 4, 1, 3 and explain why the maximum loses location. |
| 105 | 09.02 Vision Transformers | Retained patch and attention counts. | Locate (20,35) in patch (1,2) and count 2,401 pairs for 49 patches. |
| 106 | 09.03 Matching images and text | Made the vector swap independent of Python. | Compare 0.690 across the row with 0.550 down the column and force a tie. |
| 107 | 09.04 Vision and language models | Retained the AI 2.15 connector and value comparison. | Explain why weight 0.70 contributes zero while 0.15 contributes 1.5. |
| 108 | 09.05 Speech and transcripts | Separated the full call from the short window and revisited the receipt comparison linked from AI 2.15. | Count 48 windows, locate samples 19,200–24,799 and distinguish a missing row from a wrong selection. |
| 109 | 09.06 Video and event order | Retained single-change assumptions. | Remove the middle frame and withhold event order. Reverse the full clip. |
| 110 | 09.07 Testing multimodal answers | Retained evidence swaps and conditional denominators. | Trace 8/10, 7/8 and 6/10 separately from 3/4 requests for clarification. |
| 111 | 09.99 Multimodal Models - Mixed Practice | Specified how to score conflicts and folded both baseline outcomes. | Recover 1/5 for R18 and 2/5 for always requesting a clear label. |
| 112 | 10.00 Diffusion Models | Retained the noise and evidence checks. | Recover −0.25 and reject an invented extra switch. |
| 113 | 10.01 Adding noise and learning a target | Retained the distinction between label and noisy input. | Score a zero noise prediction at 0.0625. |
| 114 | 10.02 Sampling from noise | Specified both sampling scales in the paper calculation. | Change the first draw to 0.1 and obtain about 0.336603. |
| 115 | 10.03 Latent diffusion and autoencoders | Retained the reconstruction control. | Separate two resize losses from three reconstruction failures before denoising. |
| 116 | 10.04 Text guidance and diffusion networks | Retained the guidance convention and paired experiment. | Recover −0.10 at scale two and identify image queries with text keys. |
| 117 | 10.05 Evaluating generated images | Removed prefilled verdicts and folded both scoring comparisons. | Score colour and switches at 3/4 each but only 2/4 jointly. |
| 118 | 10.06 Other ways to generate data | Retained the separate objectives and schedules. | Identify velocity four at position two and time 0.75. |
| 119 | 10.99 Diffusion Models - Mixed Practice | Moved seed results into a separate reveal and supplied paper inputs. | Distinguish regrading seed 13 from regenerating 11 and 13. Only 11 passes both paired briefs. |
| 120 | 11.00 Advanced Language Model Experiments | Retained independent evidence for order arithmetic and availability. | Withhold a stock figure even when all candidates agree. |
| 121 | 11.01 Testing long contexts | Retained raw and conditional context outcomes. | Recover 1/3 overall and 1/2 when present. Free at least 52 tokens. |
| 122 | 11.02 Selective state space models | Added a paper memory comparison before the optional timing code. | Count one ID versus 129 rows and identify which can recover an old comment. |
| 123 | 11.03 Knowledge distillation | Retained the entropy and temperature comparison. | Choose A by lower soft loss and B by preserved runner-up. |
| 124 | 11.04 Candidate answers and verifiers | Retained the independent quantity check and sequential costs. | Compare 615 ms with 200 ms and reject a majority of sevens. |
| 125 | 11.05 Group relative rewards | Retained the population spread and zero-variance rule. | Recover 0.577 and −1.732 and reject ambiguous answers. |
| 126 | 11.06 Reliable tool use | Specified the inclusive observation window on a single clock. | At 10:03 accept 09:58, question future data and stop after two failures. |
| 127 | 11.99 Advanced Language Model Experiments - Mixed Practice | Supplied five orders, a selection rule, costs and a stale observation followed by timeout. | Recover 2/5 first, 4/5 available and 3/5 selected in 3,075 ms. Distinguish C from D. |
| 128 | 00.03 Implementation Roadmap | Folded the optional experiment results and supplied independent inputs for the final attention calculation. | Compute the paper readout of three and distinguish it from the four learned features. |
