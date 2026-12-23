# Perceptrons to LLMs — gap closure review

[Original findings at ddda8db](<Perceptrons to LLMs - Final Learning Review.md>) · [Reading index](<../Revision Library/Perceptrons to LLMs/00.00 - Perceptrons to LLMs - Reading Index.md>) · [CPU project](<../Revision Library/Perceptrons to LLMs/autocomplete.py>) · [Final walkthrough](<../Revision Library/Perceptrons to LLMs/00.03 - Perceptrons to LLMs - Implementation Roadmap.md>)

## What a learner can now do

| Priority | Changes and evidence |
| --- | --- |
| P0 · Finish one project | 05.08 → 06.09 → 09.04 → 09.06 uses one training vocabulary, split, prompt and target range. The bigram, MLP, RNN, LSTM, GPT and position ablation each score 108 targets per held-out split. The 27-symbol, 32-position checkpoint supports the two-turn update in 09.09. A separate five-symbol example runs through 08.11 → 09.04 → 10.02 → 00.03, including a numerical check of one shared query weight. |
| P1 · Work through correct examples | 01–03 distinguish signed error from weight, smooth counts before normalization, explain zero support and distinguish an affine boundary from XOR with a product feature. 04–06 show an AdamW update, select a validation checkpoint, isolate the benefit of context, check delayed copy by gap and consume BOS before predicting. 07–09 connect attention to its projection weights, add position vectors after lookup, sample within the vocabulary and check shifted labels directly. |
| P2 · Trace the computation | Ten new diagrams cover backpropagation, recurrent state, LSTM and GRU gates, Q/K/V projections, matrix attention, split and merged heads, encoder–decoder flow, a complete decoder block and cache appends. Early lessons define unfamiliar symbols. Later lessons connect RLHF terminology to a delivery example and demonstrate both tile orders for online softmax. |
| P3 · Know what to do next | The index includes the optional matrix return, CPU setup, session dependencies and stage commands. Each mixed-practice checkpoint identifies evidence to retain. 10.02 compares matched prefill and decode work at two prompt lengths, including cache copies, memory and a numerical equivalence check. |

## Independent review and rerun

Three reviewers checked the foundations, Transformer material and project separately. Their findings led to corrections to diagram order, the first lesson link, environment reactivation, unknown-character handling, the interpretation of repeated local contexts, checkpoint and copy-task output, label alignment and online softmax. A follow-up review confirmed the corrections. No material finding remained open.

- **Training and evaluation.** Fresh Python processes used 24 training, six validation and six test tickets. The held-out topic–action combinations still share local patterns with training. Bigram and two-character MLP losses repeat across splits by design. These results cannot establish performance on new wording.
- **Supervision.** Three chats contributed 12 targets. Ignored output rows had zero direct gradient. Changing the topic changed answer logits. One update changed the loss from 11.244 to 10.159 nats and left the original checkpoint byte-for-byte intact.
- **Attention.** The last-target loss for the seeded trace was 8.04624285 nats. Autograd and central difference gave −0.000639855896 and −0.000639855813. Full and cached logits differed by at most 0.00000382. The two cache sizes were 3,840 and 6,912 bytes. Timings are machine-dependent.
- **Source.** 125 pages across 22 steps, 103 lessons, 799 internal wiki links, 306 answered recall questions, 20 mixed cases and 14 SVGs. All 46 Python blocks ran in reading order with Python 3.10.8, PyTorch 2.4.0 CPU, NumPy 1.26.4, Matplotlib 3.10.1 and scikit-learn 1.6.1. The checks use a noninteractive plotting backend.
- **Website.** All four course discovery and sidebar tests passed. The production build preserved all 799 wiki link destinations, including the route into the optional matrix review. All four matrix pages led back to the course in sequence. The generated pages contained 124 Next buttons in order, a final endpoint, 125 step links and 124 answer panels. All 14 rendered diagrams and the project downloads across 11 pages matched their source files.

## Repeat the checks

Use the study environment from the index and the website's installed Node dependencies. From the repository root run

```powershell
python maintenance/check-perceptrons-course.py --examples --lab
node --test website/tests/perceptrons-course.test.js
npm --prefix website run build
python maintenance/check-perceptrons-course.py --site
```

The lab check works in a temporary folder. Site checks cover the local build. Live deployment, phone layouts and availability of all 90 external references were outside this review.
