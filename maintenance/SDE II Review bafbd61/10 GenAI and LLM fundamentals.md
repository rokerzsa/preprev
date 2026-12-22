# 10 GenAI and LLM fundamentals · review of bafbd61

The first three prompts teach language modeling, embeddings and attention before introducing product decisions. The sequence keeps ML basics close to real applications. The attention fixture masks before softmax, the KV-cache calculation includes both keys and values, and the LoRA comparison correctly limits its saving to trainable matrix entries. Evaluation probes include support for citations and disagreement between judges.

## Findings

### Low · Label the second operating point explicitly

[GENAI-037 · rank 43 · line 211](<../../Revision Library/SDE II Interview Questions and Answers/03 AI/10 GenAI and LLM fundamentals/06 - GenAI and LLM fundamentals ML foundations.md#genai-037>)

The prompt gives 99% accuracy but the worked counts yield 98.6%. The math is correct for the illustrated detector. Introduce those counts as an alternative threshold or a second model so a learner does not try to infer them from the original 99%. Show that many different confusion matrices yield the reported 99%.

## Verification and limits

Surveyed all 50 prompts and response openings. Checked selected calculations, examples and follow-ups on sampling, attention, precision/recall, memory, LoRA, F1, decoding, class imbalance and batching. All 12 tests passed with python maintenance/check-sde-genai.py. No provider traffic was used.
