# Hallucination

[All connected interviews](<00 - Connected Interview Index.md>) · [Start here](<../00.00 - Start Here.md>) · [Round index](<../00.03 - Interview Round Index.md>)

A support assistant tells a customer the return window is 30 days. The current approved policy says 14 days. Record the request reference and evidence version, then reproduce the case with permitted or synthetic input.

## Turn 1 · Can you blame the model yet?

> [!example]- Evidence and worked response
>
> **Evidence** · Compare the source, retrieved passages, final prompt and output.
>
> **Decision** · I would first determine whether the prompt contained the obsolete rule, the current rule or neither. A wrong answer alone cannot locate the failure.
>
> **Go deeper** · [GENAI-038](<../03 AI/10 GenAI and LLM fundamentals/07 - GenAI and LLM fundamentals Evaluation and reliability.md#genai-038>)

## Turn 2 · The prompt contained only the 14-day rule. Lower temperature?

> [!example]- Evidence and worked response
>
> **Evidence** · Compare repeated outputs on an unchanged context.
>
> **Decision** · Lower randomness may make the same error repeat. I would require a supported answer tied to the policy and test whether unsupported claims are rejected.
>
> **Go deeper** · [GENAI-021](<../03 AI/10 GenAI and LLM fundamentals/04 - GenAI and LLM fundamentals Generation and sampling.md#genai-021>)

## Turn 3 · What if the rule is missing next time?

> [!example]- Evidence and worked response
>
> **Evidence** · Verify source coverage and citation support.
>
> **Decision** · I would decline to state a window, ask for missing context or direct the user to the approved support path. A confident unsupported number is unsafe.
>
> **Go deeper** · [RAG-001](<../03 AI/11 RAG and vector databases/01 - RAG and vector databases Pipeline and evidence.md#rag-001>)

## Turn 4 · What is your release gate?

> [!example]- Evidence and worked response
>
> **Evidence** · Check current, expired, ambiguous and unanswerable examples.
>
> **Decision** · Compare factual accuracy, support from cited passages and appropriate abstentions separately. Review critical wrong answers even if the average score rises.
>
> **Go deeper** · [GENAI-039](<../03 AI/10 GenAI and LLM fundamentals/07 - GenAI and LLM fundamentals Evaluation and reliability.md#genai-039>)

[Return to all interviews](<00 - Connected Interview Index.md>) · Next → [Retrieval failure](<17 - Retrieval failure.md>)
