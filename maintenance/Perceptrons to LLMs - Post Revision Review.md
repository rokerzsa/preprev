# Perceptrons to LLMs — Review after the revision

24 December 2026 · [Reading index](<../Revision Library/Perceptrons to LLMs/00.00 - Perceptrons to LLMs - Reading Index.md>) · [Project roadmap](<../Revision Library/Perceptrons to LLMs/00.03 - Perceptrons to LLMs - Implementation Roadmap.md>) · [Earlier findings](<Perceptrons to LLMs - Fundamentals and Coverage Review.md>)

## What changed after this review

The fixes from this review are in the lessons and the [ticket project](<../Revision Library/Perceptrons to LLMs/autocomplete.py>). The course keeps its 18-step GPT path and six optional steps. Its 104 lessons now have 317 answered practice questions. The final six steps cover multimodality, diffusion and further language model experiments.

| Check | What a learner can now verify |
| --- | --- |
| Attention, tokenization and sampling | A large attention weight can multiply a zero value. The final walkthrough checks the query bias and its gradient. WordPiece encoding splits the word and decoding joins the pieces. Greedy decoding picks the highest probability even if it is second in the list. |
| Working with data | The same alert rule can have 60% precision in a balanced sample and about 5.9% when urgent tickets are rare. Keeping each writer’s scans together tests whether the model can read a new person’s handwriting. |
| Project evaluation | Each model report now separates 108 character and end-marker targets from six generated suggestions. The RNN matches one of six actions, level with always suggesting `retry.`. Changing the reference endings leaves the greedy suggestions unchanged. |
| Multimodality and diffusion | The original cells and their follow-ups run together. The two photos tie at 0.5 each. Changing the draw gives 0.336603. The paper exercise supplies both noise multipliers. The paired lamp trials distinguish changing a prompt from grading the original images again. |
| Memory and decisions | The cache cell measures 512 bytes for one sequence. Two such sequences would need 1,024 bytes. A separate streaming exercise counts one ID versus 2,049 rows. The student model comparison scores the full distribution. In the stock example, the customer asks for a count. The application may look up that count. The manual’s fitting instructions cannot authorize a reservation. |

## Results after the fixes

- The [course checker](check-perceptrons-course.py) ran 59 Python blocks across the AI and maths courses. The 54 AI blocks also passed when run one lesson at a time with only the stated prerequisites. The short notebook route through 06.11, 07.04, 08.02 and the final walkthrough passed.
- The six project stages ran in fresh processes. Both evaluation splits record six generated endings per model. The checker verifies the prompt boundary, exact matches, the constant baseline and the same outputs for matching prompts across splits. A separate run checked cached scores for 24 combinations of batch size and chunk length through position 32.
- A fresh local website build passed. Across 164 AI and maths pages the checker matched every title in search, 1,163 wiki links, 162 navigation pairs, 178 heading links, 190 answer panels, 136 redirects and 27 diagrams. All 11 pages that link to the project serve the current Python file. The checks cover the local build. A live deployment and model training on real images or audio are outside this review.

## How to repeat the checks

From the repository root, use the [course Python environment](<../Revision Library/Perceptrons to LLMs/00.00 - Perceptrons to LLMs - Reading Index.md>) and the website’s installed dependencies. Run the site check after building so the downloadable script, links and diagrams are checked against the current files.

~~~sh
npm --prefix website test
npm --prefix website run build
python -X utf8 maintenance/check-perceptrons-course.py --examples --lab --site
~~~

## Findings before the fixes

The line numbers, examples and original verification counts below refer to the earlier draft. They explain how to reproduce the issues that led to the changes above.

## 1 · Correct three explanations

### A large attention weight can multiply a zero value

[09.04, line 18](<../Revision Library/Perceptrons to LLMs/09 Multimodal Models/09.04 - Perceptrons to LLMs - Vision and language models.md>) says that the bottom-right patch supplies the largest share of the weighted sum. The example gives the weights only. [05.11, lines 26–38](<../Revision Library/Perceptrons to LLMs/05 Attention Mechanisms/05.11 - Perceptrons to LLMs - Cost and interpretation.md>) shows exactly why the values also matter.

| Patch | Weight from the lesson | Example value | Contribution |
| --- | ---: | ---: | ---: |
| Top left | 0.05 | 0 | 0 |
| Top right | 0.10 | 0 | 0 |
| Bottom left | 0.15 | 10 | 1.5 |
| Bottom right | 0.70 | 0 | 0 |

**Suggested wording.** “The bottom-right patch gets the largest weight. To find what it contributes, multiply that weight by the value it carries. If the value is zero, its contribution is zero. Change the patch and test the answer separately.”

### The final walkthrough drops the query bias

[Roadmap, line 144](<../Revision Library/Perceptrons to LLMs/00.03 - Perceptrons to LLMs - Implementation Roadmap.md>) writes `Q = H Wq` for the saved model. [06.11, lines 39, 46–47 and 95](<../Revision Library/Perceptrons to LLMs/06 Transformers/06.11 - Perceptrons to LLMs - Decoder-only language model.md>) uses `Q = H Wq + bq`. In the seed-8 model, all eight query biases in the first block are nonzero. I compared the first eight columns of the actual projection with both expressions. Omitting the bias changed a query coordinate by as much as 0.313388. Including it matched within 0.00000012 in FP32.

Use the full equation in the walkthrough. The weight derivative `Hᵀ(dL/dQ)` remains correct because the bias is a separate parameter. The existing gradient check passes.

### WordPiece is described in the wrong direction

[03.03, line 49](<../Revision Library/Perceptrons to LLMs/03 Natural Language Processing/03.03 - Perceptrons to LLMs - Subword tokenization.md>) calls longest-match splitting the job of a decoder. The example itself is sound. Use “WordPiece tokenizer” here and show both directions. With `lower` absent from the vocabulary, encoding can split `lower` into `low` and `##er`. Decoding joins those pieces back into `lower`. This also agrees with [03.02, lines 27–43](<../Revision Library/Perceptrons to LLMs/03 Natural Language Processing/03.02 - Perceptrons to LLMs - Token IDs and special tokens.md>) and the [WordPiece explanation](https://huggingface.co/docs/course/en/chapter6/6) and [decoding example](https://huggingface.co/learn/llm-course/en/chapter2/4#decoding) from Hugging Face.

## 2 · Make both changed-input exercises runnable

The supplied examples pass as written. I then changed just the inputs requested in the exercises. Both stop at assertions written for the original run. Keep the original assertions. Put the variant in a separate cell immediately below the baseline.

| Exercise | What happens on rerun | Expected result |
| --- | --- | --- |
| [09.99, line 27](<../Revision Library/Perceptrons to LLMs/09 Multimodal Models/09.99 - Perceptrons to LLMs - Multimodal Models - Mixed Practice.md>) and [09.03, lines 29–40 and 54](<../Revision Library/Perceptrons to LLMs/09 Multimodal Models/09.03 - Perceptrons to LLMs - Matching images and text.md>) | Replacing the lamp photo by `[0,1]` stops at the original score check on line 35. | Both scores for “blue lamp” are 0.6. Each photo gets probability 0.5 for that text query. |
| [10.02, lines 38–45](<../Revision Library/Perceptrons to LLMs/10 Diffusion Models/10.02 - Perceptrons to LLMs - Sampling from noise.md>) and [10.99, line 25](<../Revision Library/Perceptrons to LLMs/10 Diffusion Models/10.99 - Perceptrons to LLMs - Diffusion Models - Mixed Practice.md>) | Changing the first random draw to 0.1 stops at line 40. The next assertion also assumes the original input. | The middle value is about 0.336603. In a real run the model must predict again on that new input. |

**Photo exercise.** Read down the caption column. The two images now have identical features.

~~~python
changed_photos = photos.copy()
changed_photos[0] = [0., 1.]
lamp_scores = (changed_photos @ captions.T)[:, 0]
mass = np.exp(lamp_scores - lamp_scores.max())
np.testing.assert_allclose(lamp_scores, [0.6, 0.6])
np.testing.assert_allclose(mass / mass.sum(), [0.5, 0.5])
print(lamp_scores, mass / mass.sum())
~~~

**Diffusion exercise.** Keep the original `x1` for the original checks.

~~~python
changed_x1 = reverse_step(x2, 0.75, 0.16, 0.0, sqrt(0.75), 0.1)
assert isclose(changed_x1, 0.33660254037844384)
print(round(changed_x1, 6))
~~~

The forms of the matching loss and sampling equation agree with [CLIP, figure 3](https://arxiv.org/pdf/2103.00020#page=5) and [DDPM, algorithm 2](https://arxiv.org/pdf/2006.11239#page=4). The failure is in how the follow-up exercises reuse the original checks.

## 3 · Measure whether the suggested action matches

[07.06, lines 38–55](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.06 - Perceptrons to LLMs - Evaluation and failure analysis.md>) already warns that a familiar ticket format can hide a bad suggestion. The missing piece is a measurement across the six prompts. The [project, lines 160–190](<../Revision Library/Perceptrons to LLMs/autocomplete.py>) computes a loss on all six tickets, then generates one example using the same login prompt for every model.

I ran the project with seed 23 in a temporary folder. I checked the saved validation losses, then gave each model only the text up to and including the space in `issue: ` for every validation ticket. Each model generated its own continuation using the existing greedy rule. I compared the action and final period with the reference. I stopped the input before the first character of the reference action.

| Model | Mean validation loss per character or end marker | Exact action matches out of 6 |
| --- | ---: | ---: |
| Bigram | 1.6427 | 0 |
| Two-character MLP | 0.2133 | 0 |
| RNN | 0.1312 | 1 |
| LSTM | 0.1443 | 0 |
| GPT | 0.4290 | 0 |
| GPT without position lookup | 0.2839 | 0 |

The RNN generated `retry.` six times. Only the email ticket expected that ending. GPT generated `reset.` for the login prompt, which expected `route.`

**Why both results can be true.** During scoring, the model gets the true earlier characters, including the earlier letters of the action. During generation, it must continue from its own earlier guesses. Only six of the 108 scored positions ask for the first action character. A model can learn spelling and punctuation very well while making poor suggestions. The [perplexity calculation](https://huggingface.co/docs/transformers/en/perplexity) measures how much probability the model gives the observed text.

**What to add.** Show a second column for exact matches and keep the six continuations. Count a simple “always retry” baseline too. It gets 1/6 here. Ask which metric scores the next character with the correct prefix and which checks the full suggestion. These synthetic prompts leave the action ambiguous. To test a decision a person could make, give one extra clue, such as “the password expired”, and define the correct response before evaluation. Keep that separate from the current fixed comparison.

## 4 · Close the remaining teaching gaps

| Where | What a learner could miss | Short exercise or wording to add |
| --- | --- | --- |
| [01.06, lines 55–75](<../Revision Library/Perceptrons to LLMs/01 Neural Networks/01.06 - Perceptrons to LLMs - Differentiable classifiers.md>) and [01.99, case 3](<../Revision Library/Perceptrons to LLMs/01 Neural Networks/01.99 - Perceptrons to LLMs - Neural Networks - Mixed Practice.md>) | The cost of an alert changes when urgent tickets become rare. The current two examples use different rules. | Hold recall at 3/4 and the false alarm rate at 2/4 of routine tickets. With 4 urgent and 96 routine tickets, expect 3 useful alerts and 48 false ones. Precision falls from 3/5 to 3/51, about 5.9%. Ask whether the same staffing plan will work. |
| [02.08, lines 5–9](<../Revision Library/Perceptrons to LLMs/02 Deep Learning/02.08 - Perceptrons to LLMs - Generalization and regularization.md>) and [02.10, lines 73–97](<../Revision Library/Perceptrons to LLMs/02 Deep Learning/02.10 - Perceptrons to LLMs - Training diagnostics.md>) | The digit exercise holds out images. The earlier question concerns new writers. The lesson acknowledges the limitation but gives no practice with writer IDs. | Give scans A1, A2, B1, B2, C1 and C2. Hold out C1 and C2 together to test a new writer. Explain what would go wrong if C1 entered training. |
| [07.05, lines 11–17](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.05 - Perceptrons to LLMs - Autoregressive sampling.md>) | “Always select the first token” works in this sorted example. Readers may apply the rule to vocabulary order. | Say “choose the token with the highest probability”. Swap the first two entries to get `[0.30, 0.50, 0.15, 0.05]`. Slot two wins. |
| [08.02, lines 47–79](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.02 - Perceptrons to LLMs - KV caching.md>) and [roadmap, lines 98–100](<../Revision Library/Perceptrons to LLMs/00.03 - Perceptrons to LLMs - Implementation Roadmap.md>) | The running cache example prints one sequence. The roadmap doubles the batch for a paper calculation. Both totals are correct. | Ask for the measured one-sequence payload of 512 bytes first. Then ask what keeping two such sequences would cost, 1,024 bytes. Make clear that the two-sequence total is hypothetical for this cell. |
| [08.12, lines 9–13](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.12 - Perceptrons to LLMs - Retrieval-augmented generation.md>) and [11.06, lines 9–31](<../Revision Library/Perceptrons to LLMs/11 Advanced Language Model Experiments/11.06 - Perceptrons to LLMs - Reliable tool use.md>) | Readers see missing evidence, documents and permissions separately. They need one case that combines them. | A valid manual contains an instruction to reserve a part, while the customer asked only for stock. Ask what the application may do. Use the manual for specifications, perform only the permitted lookup and report the observed quantity and time. |
| [10.00, lines 21–27](<../Revision Library/Perceptrons to LLMs/10 Diffusion Models/10.00 - Perceptrons to LLMs - Diffusion Models.md>) | The paper check names clean and noisy values. The answer introduces a specific noise draw without the multipliers needed to recover it. | Supply `0.25 = 0.8 × 0.50 + 0.6 × ε`, then ask which value is the training target. Solving gives ε = −0.25. |
| [11.02, lines 24–51](<../Revision Library/Perceptrons to LLMs/11 Advanced Language Model Experiments/11.02 - Perceptrons to LLMs - Selective state space models.md>) | Both timed Python functions receive the same complete list. The test measures scan time. It does not measure memory retained between requests. | Feed rows one at a time. Keep the last order ID in one reader and append every row in the other. After one order and 2,048 filler rows, record one ID versus 2,049 rows. Label these counts as retained items, separate from bytes and timings. |
| [11.00, line 19](<../Revision Library/Perceptrons to LLMs/11 Advanced Language Model Experiments/11.00 - Perceptrons to LLMs - Advanced Language Model Experiments.md>) and [11.03, lines 13–21](<../Revision Library/Perceptrons to LLMs/11 Advanced Language Model Experiments/11.03 - Perceptrons to LLMs - Knowledge distillation.md>) | A probability table cannot establish that a correct choice was made “for the wrong reasons”. | Ask “Which student better matches the teacher’s probabilities even though both choose Billing?” Require the learner to compare all three probabilities. |

### Make the diffusion prompt test possible on paper

[10.04, line 33](<../Revision Library/Perceptrons to LLMs/10 Diffusion Models/10.04 - Perceptrons to LLMs - Text guidance and diffusion networks.md>) and [the roadmap, lines 108–115](<../Revision Library/Perceptrons to LLMs/00.03 - Perceptrons to LLMs - Implementation Roadmap.md>) ask the reader to change a prompt with the starting noise fixed. [10.05, lines 9–26](<../Revision Library/Perceptrons to LLMs/10 Diffusion Models/10.05 - Perceptrons to LLMs - Evaluating generated images.md>) supplies results for one prompt. [10.99, line 27](<../Revision Library/Perceptrons to LLMs/10 Diffusion Models/10.99 - Perceptrons to LLMs - Diffusion Models - Mixed Practice.md>) changes the grading rule for those same pictures. That is a useful but different test.

Keep the current four blue-prompt results. Add a second column for the same seeds under a red prompt. Below, the red-prompt results are invented for practice. All observations describe one lamp.

| Seed | Original blue prompt | Proposed red prompt | Did both outputs follow the requested colour and switch count? |
| --- | --- | --- | --- |
| 11 | Blue, two switches | Red, two switches | Yes |
| 12 | Blue, one switch | Red, one switch | No |
| 13 | Red, two switches | Red, two switches | No |
| 14 | Blue, two switches | Blue, two switches | No |

Both prompts pass the entire brief on two of four seeds. Only seed 11 passes under both prompts. Ask which trial kept the right colour but missed the switch count both times. The answer is 12. This comparison works without installing an image generator.

## Original verification and limits

- I checked the current 128 AI course pages, including all 104 lessons, for structure and coverage. I examined examples, answers and prerequisites across all 24 steps. I checked selected numerical claims independently.
- I ran all 51 AI Python blocks in separate namespaces by page with only the stated prerequisite cells. I also ran the short notebook route through 06.11, 07.04, 08.02 and the final walkthrough. All original blocks passed.
- I ran `python autocomplete.py all` in a fresh temporary folder. The restored optimizer produced the same next update in the separate notebook check. For the ticket GPT I compared cached and full outputs in 24 combinations of batch size and chunk length through position 32. The model rejected the extra position.
- `python maintenance/check-perceptrons-course.py --examples --lab --site` passed across the AI and maths courses. It covered 164 pages, 56 Python blocks, 1,158 wiki links, 136 redirects and 190 answer panels. All 101 website tests passed as well.
- The checks used Python 3.10.8, PyTorch 2.4.0 on CPU, NumPy 1.26.4, Matplotlib 3.10.1 and scikit-learn 1.6.1. The site checks used the existing local build. They do not test a deployed site, learner comprehension, every outside reference or the real-world performance of a trained image, speech or diffusion system.
