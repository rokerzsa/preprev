# GenAI and LLM fundamentals coverage and prompt review

[Ranked questions](<SDE II GenAI and LLM fundamentals - Ranked Questions.md>) · [Progress](<SDE II Interview Revision - Progress.md>)

## Selection decisions

Explain each mechanism through its effect on application behavior. Include ML fundamentals where they change how an engineer trains, evaluates or deploys a model. Reserve index design and retrieval pipelines for RAG, and orchestration and MCP for the agent bank.

## Verification strategy

Use deterministic calculations for numerical examples and trace inputs, evidence and expected decisions for application scenarios. Treat generated strings as illustrations. Check each permanent ID against its ranked prompt and rendered destination.

| ID | Rank | Topic | Required demonstration |
| --- | ---: | --- | --- |
| [GENAI-001](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-001>) | 1 | Models and tokens | Connect token IDs, representations, next-token scores, decoding and stopping. |
| [GENAI-006](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-006>) | 2 | Embeddings and attention | Distinguish learned coordinates, semantic similarity and relevance. |
| [GENAI-007](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-007>) | 3 | Embeddings and attention | Follow a context-dependent weighted combination and distinguish external search. |
| [GENAI-025](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-025>) | 4 | Prompting and application design | Separate behavior, changing evidence and authoritative data. |
| [GENAI-038](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-038>) | 5 | Evaluation and reliability | Distinguish unsupported generation, stale evidence and applicability. |
| [GENAI-002](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-002>) | 6 | Models and tokens | Compare segmentation, vocabulary and budgeting. |
| [GENAI-008](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-008>) | 7 | Embeddings and attention | Trace token mixing and per-position processing. |
| [GENAI-021](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-021>) | 8 | Generation and sampling | Use a small probability distribution and separate decoding from truth. |
| [GENAI-015](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-015>) | 9 | Training and adaptation | Map each stage to its signal and persistence. |
| [GENAI-026](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-026>) | 10 | Prompting and application design | Require evidence and semantic checks beyond schema validation. |
| [GENAI-039](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-039>) | 11 | Evaluation and reliability | Define a paired evaluation, slices and critical regressions. |
| [GENAI-045](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-045>) | 12 | Inference and cost | Decompose timing and cost per successful task. |
| [GENAI-009](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-009>) | 13 | Embeddings and attention | Mask before normalization and compute the weighted value. |
| [GENAI-003](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-003>) | 14 | Models and tokens | Compute overflow and preserve essential context. |
| [GENAI-031](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-031>) | 15 | ML foundations | Define features, labels, supervision and a baseline. |
| [GENAI-010](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-010>) | 16 | Embeddings and attention | Test scale invariance and a magnitude-sensitive counterexample. |
| [GENAI-032](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-032>) | 17 | ML foundations | Build a confusion matrix and vary false-positive cost. |
| [GENAI-016](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-016>) | 18 | Training and adaptation | Shift targets and compare negative log likelihood. |
| [GENAI-011](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-011>) | 19 | Embeddings and attention | Separate lookup, contextualization, pooling and task-specific training. |
| [GENAI-033](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-033>) | 20 | ML foundations | Choose temporal and group boundaries and preserve an untouched test. |
| [GENAI-027](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-027>) | 21 | Prompting and application design | Specify labels, ambiguous cases and a fair comparison. |
| [GENAI-012](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-012>) | 22 | Embeddings and attention | Connect visibility patterns and training objectives to roles. |
| [GENAI-046](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-046>) | 23 | Inference and cost | Explain reuse, sequential dependency and memory growth. |
| [GENAI-040](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-040>) | 24 | Evaluation and reliability | Check claim-level support and missing evidence. |
| [GENAI-017](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-017>) | 25 | Training and adaptation | Compare full weights with a low-rank update and state exclusions. |
| [GENAI-034](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-034>) | 26 | ML foundations | Inspect learning curves, leakage and distribution changes. |
| [GENAI-013](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-013>) | 27 | Embeddings and attention | Separate ordering from visibility and training leakage. |
| [GENAI-022](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-022>) | 28 | Generation and sampling | Compute stable softmax and identify what changes. |
| [GENAI-028](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-028>) | 29 | Prompting and application design | Keep content separate from authority and enforce application controls. |
| [GENAI-047](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-047>) | 30 | Inference and cost | Compute input, output and retry costs with explicit assumptions. |
| [GENAI-035](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-035>) | 31 | ML foundations | Trace one gradient step and separate gradient calculation from optimization. |
| [GENAI-014](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-014>) | 32 | Embeddings and attention | Explain learned subspaces, saturation and interpretability limits. |
| [GENAI-041](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-041>) | 33 | Evaluation and reliability | Match evaluation methods to output type and check bias. |
| [GENAI-048](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-048>) | 34 | Inference and cost | Define escalation signals, fallback ceilings and slice metrics. |
| [GENAI-023](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-023>) | 35 | Generation and sampling | Inspect termination signals, decoding and client handling. |
| [GENAI-018](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-018>) | 36 | Training and adaptation | Compare demonstrations and preference pairs without optimizer derivations. |
| [GENAI-004](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-004>) | 37 | Models and tokens | Separate learned parameters, request context, application state and search. |
| [GENAI-036](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-036>) | 38 | ML foundations | Compare composed linear transformations with nonlinear decisions. |
| [GENAI-042](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-042>) | 39 | Evaluation and reliability | Compare empirical correctness with expressed confidence and coverage. |
| [GENAI-029](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-029>) | 40 | Prompting and application design | Test placement effects and maintain explicit verified state. |
| [GENAI-049](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-049>) | 41 | Inference and cost | Separate throughput, perceived latency and freshness. |
| [GENAI-019](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-019>) | 42 | Training and adaptation | Separate precision, smaller students and trainable adapters. |
| [GENAI-037](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-037>) | 43 | ML foundations | Expose class imbalance and compare false-positive budgets. |
| [GENAI-005](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-005>) | 44 | Models and tokens | Trace visual representations, OCR alternatives and evidence checks. |
| [GENAI-043](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-043>) | 45 | Evaluation and reliability | Check selection bias, production drift and release confounders. |
| [GENAI-050](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-050>) | 46 | Inference and cost | Count causal pairs and isolate attention from other runtime costs. |
| [GENAI-024](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-024>) | 47 | Generation and sampling | Trace competing short paths and length bias. |
| [GENAI-030](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-030>) | 48 | Prompting and application design | Delegate deterministic operations and validate returned values. |
| [GENAI-020](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-020>) | 49 | Training and adaptation | Compute partial batches and gradient accumulation. |
| [GENAI-044](<SDE II GenAI and LLM fundamentals - Ranked Questions.md#genai-044>) | 50 | Evaluation and reliability | Specify versioned evaluation fixtures, privacy boundaries and controlled comparisons. |
