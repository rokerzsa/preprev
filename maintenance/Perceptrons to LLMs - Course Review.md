# Perceptrons to LLMs — course review

This is the original delivery record. See the [gap closure review](<Perceptrons to LLMs - Gap Closure Review.md>) for the revised project and verification results.

[Writing plan](<Perceptrons to LLMs - Writing and Review Plan.md>) · [Reading index](<../Revision Library/Perceptrons to LLMs/00.00 - Perceptrons to LLMs - Reading Index.md>) · [Repeatable checker](check-perceptrons-course.py)

## Scope and method

The ten group tables supply the lesson inventory. Each row links to a full note with a worked example, a problem to attempt and a collapsed answer. A second reading pass checked the material independently of its original author. The course ends each group with a separate pair of mixed problems and the original practical checkpoint. These ten practice pages sit outside the count of 103 lessons.

The library has 125 course pages in all. The remaining twelve are the ten group overviews, the central reading index and the implementation roadmap. The existing four-lesson matrix bridge stays in its own subject.

| Group | Lessons | Answered questions | Python blocks | Checks and corrections |
| --- | ---: | ---: | ---: | --- |
| [Calculus and Optimization](<../Revision Library/Perceptrons to LLMs/01 Calculus and Optimization/01.00 - Perceptrons to LLMs - Calculus and Optimization.md>) | 9 | 27 | 2 | Trace the sign of a weight update and compare it with central differences. The calculus example explicitly distinguishes squared loss from half-squared loss. |
| [Probability and Statistics](<../Revision Library/Perceptrons to LLMs/02 Probability and Statistics/02.00 - Perceptrons to LLMs - Probability and Statistics.md>) | 9 | 27 | 3 | Check row totals, smoothing and held-out log loss. Recomputed the toy bigram perplexity of about 2.887. |
| [Neural Networks](<../Revision Library/Perceptrons to LLMs/03 Neural Networks/03.00 - Perceptrons to LLMs - Neural Networks.md>) | 10 | 30 | 4 | Checked the threshold convention, the six-epoch AND mistake trace and all four XOR inputs. Reviewed the boundary diagram. |
| [Deep Learning](<../Revision Library/Perceptrons to LLMs/04 Deep Learning/04.00 - Perceptrons to LLMs - Deep Learning.md>) | 10 | 29 | 5 | Matched manual gradients to autograd and recovered the digit classifier checkpoint. Clarified the switch example so XOR means exactly one switch is on. |
| [Natural Language Processing](<../Revision Library/Perceptrons to LLMs/05 Natural Language Processing/05.00 - Perceptrons to LLMs - Natural Language Processing.md>) | 9 | 26 | 7 | Checked shifted examples and held-out bigram and MLP scores. Changed the embedding question to compare concatenation with summation. |
| [Sequence Models](<../Revision Library/Perceptrons to LLMs/06 Sequence Models/06.00 - Perceptrons to LLMs - Sequence Models.md>) | 9 | 26 | 4 | Ran recurrent baselines and checked sequence lengths, state resets, the hidden-state bottleneck and the handoff to attention. |
| [Attention Mechanisms](<../Revision Library/Perceptrons to LLMs/07 Attention Mechanisms/07.00 - Perceptrons to LLMs - Attention Mechanisms.md>) | 11 | 33 | 6 | Checked attention scores, masks, value paths and gradients. Compared loop and batched results and tested invariance to future changes. |
| [Transformers](<../Revision Library/Perceptrons to LLMs/08 Transformers/08.00 - Perceptrons to LLMs - Transformers.md>) | 11 | 33 | 7 | Checked residual shapes, the encoder/decoder visibility diagram and the 1,832-parameter tied decoder. Made the local five-character ID convention explicit. |
| [Large Language Models](<../Revision Library/Perceptrons to LLMs/09 Large Language Models/09.00 - Perceptrons to LLMs - Large Language Models.md>) | 12 | 36 | 5 | Verified reduction over valid labels, DPO log-odds, parameter counts and checkpoint recovery. Clarified shift positions, replacement sampling and the two policies involved in PPO. |
| [Modern LLM Architecture and Engineering](<../Revision Library/Perceptrons to LLMs/10 Modern LLM Architecture and Engineering/10.00 - Perceptrons to LLMs - Modern LLM Architecture and Engineering.md>) | 13 | 39 | 1 | Checked memory arithmetic, the decoding timeline, cache position offsets and FP16 scaling. Clarified the cache question, expert placement and the discrete rotation example. |
| **Total** | **103** | **306** | **44** | Plus 20 mixed cases with worked answers. |

## Project evidence

The authoring runs executed the Python examples locally. The related snippets in 08.11, 09.04 and 10.02 share a notebook state. Run them in that order. The later snippets explicitly identify the objects they use. The other lesson checks include stand-alone NumPy and PyTorch examples. Numeric results can vary with software versions and device.

- The forward pass in 08.11 returned two sequences of four positions and five character scores. It preserved earlier causal outputs when the last input changed.
- In 09.04 the small CPU run fit one example in 200 optimizer updates. Its loss immediately before the last update was about 0.00057. Checkpoint reload preserved logits and greedy generation produced “cats!” starting at “c”. This tests wiring and memorization. It cannot establish generalization.
- In 10.02 the cached decoder matched the full-prefix computation. A separate exhaustive comparison on the 625 possible four-character inputs checked 2,500 logit rows. The largest observed absolute difference was about 0.00000453. The one-sequence FP32 cache held 512 bytes, consistent with the two-sequence 1,024-byte project example.
- Three foundation diagrams and the decoder visibility diagram were checked against their numerical examples. Four SVG files are linked. The site also uses tables, text diagrams and Python plotting exercises.
- The training and serving cost examples are estimates under stated assumptions. Large-scale training, preference optimization, distributed serving and real-world retrieval remain study scenarios. No external systems or production benchmarks are required for their calculations.

## Navigation results

The source check resolved 770 wiki links and matched every lesson exactly once to the 22 steps. The built site contained all 125 expected pages. All 124 Next buttons followed the group and lesson order, and the project page had no outgoing Next button. The HTML check resolved 125 step links and found 123 answer panels, one for each lesson plus two on each mixed-practice page. All three course discovery tests passed.

## Maintenance

From the repository root, run `python maintenance/check-perceptrons-course.py` to check the order, lesson ranges, links, recall pairs, Python syntax and SVG files. This audit parses Python without executing it. The 90 distinct external references are counted separately from the internal link checks. The checker does not establish future URL availability.

Run `node --test website/tests/perceptrons-course.test.js` to verify the sidebar. From the website directory run `npm run build`. Then run `python maintenance/check-perceptrons-course.py --site` from the root to check all generated pages, answer panels, section links and the sequence of Next buttons.
