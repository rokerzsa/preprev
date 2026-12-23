# Perceptrons to LLMs — writing and review plan

[Reading index](<../Revision Library/Perceptrons to LLMs/00.00 - Perceptrons to LLMs - Reading Index.md>) · [Project](<../Revision Library/Perceptrons to LLMs/00.03 - Perceptrons to LLMs - Implementation Roadmap.md>)

## What a reader should be able to do

Take a sentence, account for every number between its token IDs and a next-token probability, then trace the effect of a wrong prediction back to a parameter. Change one condition, predict the effect and check it on paper or in code. That is the test of understanding for this course.

## What to keep from the library

- [Vectors](<../Revision Library/Mathematics for ML/01 Linear Algebra/01.01 - Mathematics for ML - Vectors - Foundations.md>) introduces notation through a concrete record. The diagram, arithmetic and ML example agree. Keep explicit units and feature order, a worked example, a boundary case, practice before answers and a focused reference.
- [Matrix mixed practice](<../Revision Library/Mathematics for ML/01 Linear Algebra/01.99 - Mathematics for ML - Linear Algebra - Mixed Practice.md>) removes the topic hint. Give the reader a situation where they have to choose the operation before calculating it.
- [Distributed Systems course intent](<../Revision Library/Distributed Systems/00.02 - Distributed Systems - Course Intent.md>) asks readers to remove a rule, replay the trace and identify the evidence. For attention, let a future token leak. For serving, change the arrival time of a long request. Keep examples explicitly hypothetical.
- [Cloud reading index](<../Revision Library/Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>) connects a numbered destination to what the reader will do there. Keep the index concise and put working details on the lesson page.

## Production sequence

1. Freeze the 103 syllabus IDs and their order. Keep the four-note matrix bridge, five phases and 22 study steps. A group index owns the topic inventory and the practical checkpoint.
2. Write four independent batches in parallel, 01–03, 04–06, 07–08 and 09–10. Keep the teaching sequence independent of writing order. Each lesson covers one numbered row, including the smaller topics and a problem a reader can solve without the author present.
3. Review each batch against the handoffs below. Define symbols before use, show arithmetic or state changes, distinguish assumptions from observations, and verify the answer to a changed example. Use sources for named methods. Prefer a small trace, table or diagram when prose would hide the intermediate state.
4. Add previous, group, index and next links. At the end of each step, repeat its check before the next lesson. At group boundaries retain the mixed question and practical exercise. The final project combines evidence already produced.
5. Review all pages for coverage, numerical accuracy, code, references, dead ends and misplaced prerequisite explanations. Test the built site and compare the actual reading order with the index. Record corrections and limitations separately from the learner material.

## Domain acceptance checks

| Group | Steps | Lessons | Teaching progression | Evidence for the next group |
| --- | --- | ---: | --- | --- |
| [Calculus and Optimization](<../Revision Library/Mathematics for ML/02 Calculus and Optimization/02.00 - Mathematics for ML - Calculus and Optimization.md>) | 01–02 | 9 | Work one scalar prediction through a graph and back to its weights. | Compare analytical derivatives with central differences, then fit a line. Pass the update trace to 03–04. |
| [Probability and Statistics](<../Revision Library/Mathematics for ML/03 Probability and Statistics/03.00 - Mathematics for ML - Probability and Statistics.md>) | 03–04 | 9 | Use counts to build a probability distribution and score held-out text. | Check normalization, units of loss, smoothing and the uniform baseline before 05. |
| [Neural Networks](<../Revision Library/Perceptrons to LLMs/01 Neural Networks/01.00 - Perceptrons to LLMs - Neural Networks.md>) | 05–06 | 10 | Start with a threshold decision and expose the XOR limit. | Tabulate all four inputs before and after a hidden layer. Hand the network to 04. |
| [Deep Learning](<../Revision Library/Perceptrons to LLMs/02 Deep Learning/02.00 - Perceptrons to LLMs - Deep Learning.md>) | 07–08 | 10 | Train and debug that network from its loss. | Compare one manual gradient to autograd, then diagnose a generalization gap. |
| [Natural Language Processing](<../Revision Library/Perceptrons to LLMs/03 Natural Language Processing/03.00 - Perceptrons to LLMs - Natural Language Processing.md>) | 09–10 | 9 | Keep the text fixed while changing the representation. | Save vocabulary, split boundaries, shifted labels and a comparable count baseline. |
| [Sequence Models](<../Revision Library/Perceptrons to LLMs/04 Sequence Models/04.00 - Perceptrons to LLMs - Sequence Models.md>) | 11–12 | 9 | Carry information through a sequence and measure forgetting. | Trace a repeated parameter through time. Compare copying across gaps and identify which states attention could read. |
| [Attention Mechanisms](<../Revision Library/Perceptrons to LLMs/05 Attention Mechanisms/05.00 - Perceptrons to LLMs - Attention Mechanisms.md>) | 13–15 | 11 | Derive attention one row at a time, including masking and gradient paths. | Check a hand calculation, unequal lengths, a future perturbation and multi-head shape recovery. |
| [Transformers](<../Revision Library/Perceptrons to LLMs/06 Transformers/06.00 - Perceptrons to LLMs - Transformers.md>) | 16–17 | 11 | Assemble a block, compare architectures and remove the encoder for generation. | Track the residual width, causal visibility and vocabulary head. Pass the decoder to 09. |
| [Large Language Models](<../Revision Library/Perceptrons to LLMs/07 Large Language Models/07.00 - Perceptrons to LLMs - Large Language Models.md>) | 18–19 | 12 | Train a tiny generator, then distinguish its objective from instruction and preference training. | Reproduce a checkpoint, compare baselines and mark the supervised target positions. |
| [Modern LLM Architecture and Engineering](<../Revision Library/Perceptrons to LLMs/08 Modern LLM Architecture and Engineering/08.00 - Perceptrons to LLMs - Modern LLM Architecture and Engineering.md>) | 20–22 | 13 | Investigate inference, training cost and extensions of the same model. | Check cached logits before timing, budget memory and isolate a retrieval or tool failure. |

## Review discipline

- Compare shapes with unequal sequence length and head width. Check numerical examples under their stated rounding, mask conventions and log base.
- Check that the learner can answer each recall task from the material above it. Keep answers collapsed. Use fresh numbers or a different situation to test transfer.
- Execute self-contained code when the runtime is available. Keep partial snippets clearly scoped. Never describe an illustrative timing, distribution or toy training result as production evidence.
- When a lesson changes, recheck its incoming and outgoing links, shape conventions, group exit and any later project dependency.
