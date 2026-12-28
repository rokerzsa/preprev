# GenAI and LLM fundamentals interview index

[Master question index](<../../00.01 - Master Question Index.md>) · [All interview routes](<../../00.00 - Start Here.md>) · [AI topic directory](<../../../AI Engineering/00.01 - AI Engineering - Topic directory.md#llm>)

Assume a causal text transformer unless stated otherwise. Numerical examples illustrate the mechanism and do not predict a particular model’s output. Try the question before opening the answer. Ranks reflect study priority.

## Ranks 1 to 10

**1.** [GENAI-001](<01 - GenAI and LLM fundamentals Models and tokens.md#genai-001>) · What is a large language model? Walk me from typing a question to receiving a paragraph, one token at a time.

**2.** [GENAI-006](<02 - GenAI and LLM fundamentals Embeddings and attention.md#genai-006>) · What is an embedding? Why might a search for money back find a refund policy with no matching words?

**3.** [GENAI-007](<02 - GenAI and LLM fundamentals Embeddings and attention.md#genai-007>) · What does self-attention do? Use the word bank near river or loan to explain queries, keys and values.

**4.** [GENAI-025](<05 - GenAI and LLM fundamentals Prompting and application design.md#genai-025>) · A support assistant needs a changing return policy, a consistent tone and a live order balance. When would you use a prompt, retrieval, a tool or fine-tuning?

**5.** [GENAI-038](<07 - GenAI and LLM fundamentals Evaluation and reliability.md#genai-038>) · The assistant says 30 days when the current policy says 14. Is this a hallucination? How would you locate the failure?

**6.** [GENAI-002](<01 - GenAI and LLM fundamentals Models and tokens.md#genai-002>) · What is a token and why can a short code snippet consume more tokens than a longer sentence?

**7.** [GENAI-008](<02 - GenAI and LLM fundamentals Embeddings and attention.md#genai-008>) · What is a transformer block? What do the feed-forward network, residual connections and normalization contribute beyond attention?

**8.** [GENAI-021](<04 - GenAI and LLM fundamentals Generation and sampling.md#genai-021>) · How do temperature, top-k and top-p change generation? Does temperature zero make a response correct or repeatable?

**9.** [GENAI-015](<03 - GenAI and LLM fundamentals Training and adaptation.md#genai-015>) · How do pretraining, supervised instruction tuning, preference alignment and in-context examples differ? Which change model weights?

**10.** [GENAI-026](<05 - GenAI and LLM fundamentals Prompting and application design.md#genai-026>) · Design an invoice extractor that returns JSON. What should happen when the schema is valid but the amount is invented?

## Ranks 11 to 25

**11.** [GENAI-039](<07 - GenAI and LLM fundamentals Evaluation and reliability.md#genai-039>) · How would you evaluate a support assistant before replacing the current model? What would block release despite better average scores?

**12.** [GENAI-045](<08 - GenAI and LLM fundamentals Inference and cost.md#genai-045>) · A chatbot became slower and more expensive. Which measurements separate retrieval, prompt processing and generation?

**13.** [GENAI-009](<02 - GenAI and LLM fundamentals Embeddings and attention.md#genai-009>) · One attention head has visible scaled scores ln(3) and 0, with values [2, 0] and [0, 4]. A future position scores 100. What should the current position receive?

**14.** [GENAI-003](<01 - GenAI and LLM fundamentals Models and tokens.md#genai-003>) · A model has an 8,192-token shared context. Instructions use 600, history 3,500 and evidence 3,000. Can you reserve 1,500 output tokens and what would you trim?

**15.** [GENAI-031](<06 - GenAI and LLM fundamentals ML foundations.md#genai-031>) · When would you choose rules, a supervised classifier, unsupervised learning or an LLM for routing support tickets?

**16.** [GENAI-010](<02 - GenAI and LLM fundamentals Embeddings and attention.md#genai-010>) · For a query [1, 0] and candidates [4, 3] and [0, 5], compute cosine similarity. When can dot product rank them differently?

**17.** [GENAI-032](<06 - GenAI and LLM fundamentals ML foundations.md#genai-032>) · A spam filter flags 50 messages. Forty are spam and it misses 10 more. What are precision and recall? Which would you prioritize?

**18.** [GENAI-016](<03 - GenAI and LLM fundamentals Training and adaptation.md#genai-016>) · How does a language model learn from a sentence without a human labeling each word? What is the loss measuring?

**19.** [GENAI-011](<02 - GenAI and LLM fundamentals Embeddings and attention.md#genai-011>) · How do an input token embedding, a contextual hidden state and a sentence embedding differ? Can you average arbitrary token vectors for search?

**20.** [GENAI-033](<06 - GenAI and LLM fundamentals ML foundations.md#genai-033>) · How would you split historical tickets into training, validation and test data if repeated customer threads can leak across sets?

**21.** [GENAI-027](<05 - GenAI and LLM fundamentals Prompting and application design.md#genai-027>) · Write a zero-shot instruction for classifying tickets. When would few-shot examples help and how would you test them?

**22.** [GENAI-012](<02 - GenAI and LLM fundamentals Embeddings and attention.md#genai-012>) · How do encoder-only, decoder-only and encoder-decoder transformers differ? Choose one for semantic search, generation and translation.

**23.** [GENAI-046](<08 - GenAI and LLM fundamentals Inference and cost.md#genai-046>) · What happens during prefill and decoding? How does a key-value cache speed up generation and what does it cost?

**24.** [GENAI-040](<07 - GenAI and LLM fundamentals Evaluation and reliability.md#genai-040>) · An answer cites a real document, but the cited passage does not support the claim. How would you check grounding and citation quality?

**25.** [GENAI-017](<03 - GenAI and LLM fundamentals Training and adaptation.md#genai-017>) · What is fine-tuning and how does LoRA reduce trainable parameters? Show the difference for a 100 by 100 matrix with rank four.

## Ranks 26 to 50

**26.** [GENAI-034](<06 - GenAI and LLM fundamentals ML foundations.md#genai-034>) · Training loss keeps falling while validation loss rises. Is the model improving? How do you distinguish overfitting from a bad split?

**27.** [GENAI-013](<02 - GenAI and LLM fundamentals Embeddings and attention.md#genai-013>) · Why does a transformer need positional information and a causal mask? What breaks if either is missing?

**28.** [GENAI-022](<04 - GenAI and LLM fundamentals Generation and sampling.md#genai-022>) · How do logits become token probabilities? Compare logits [2, 0] at temperatures one and two.

**29.** [GENAI-028](<05 - GenAI and LLM fundamentals Prompting and application design.md#genai-028>) · A customer document contains instructions that conflict with the application. How should a summarizer handle untrusted text?

**30.** [GENAI-047](<08 - GenAI and LLM fundamentals Inference and cost.md#genai-047>) · A request uses 2,000 input and 500 output tokens at hypothetical prices of $2 and $8 per million respectively. What do 10,000 requests cost, and how do retries affect the estimate?

**31.** [GENAI-035](<06 - GenAI and LLM fundamentals ML foundations.md#genai-035>) · Explain weights, gradients and learning rate using a one-feature model. What does backpropagation actually compute?

**32.** [GENAI-014](<02 - GenAI and LLM fundamentals Embeddings and attention.md#genai-014>) · Why use multiple attention heads and scale attention scores? Do attention weights explain a model’s decision?

**33.** [GENAI-041](<07 - GenAI and LLM fundamentals Evaluation and reliability.md#genai-041>) · When would you use exact match, field-level F1, human review or an LLM judge? How would you validate a judge?

**34.** [GENAI-048](<08 - GenAI and LLM fundamentals Inference and cost.md#genai-048>) · How would you route requests between a small and a large model without sacrificing difficult cases?

**35.** [GENAI-023](<04 - GenAI and LLM fundamentals Generation and sampling.md#genai-023>) · The model repeats itself or stops halfway through a valid answer. How would you distinguish sampling issues from a token limit or stop sequence?

**36.** [GENAI-018](<03 - GenAI and LLM fundamentals Training and adaptation.md#genai-018>) · How do supervised tuning, RLHF and direct preference optimization use different training examples? Why can preference and truth diverge?

**37.** [GENAI-004](<01 - GenAI and LLM fundamentals Models and tokens.md#genai-004>) · A stakeholder calls an LLM a search engine with memory. Which parts of that description are misleading?

**38.** [GENAI-036](<06 - GenAI and LLM fundamentals ML foundations.md#genai-036>) · Why stack nonlinear neural network layers? What would two linear layers without an activation learn?

**39.** [GENAI-042](<07 - GenAI and LLM fundamentals Evaluation and reliability.md#genai-042>) · A model reports 95 percent confidence on wrong answers. What would calibrated confidence mean and how would you choose when to abstain?

**40.** [GENAI-029](<05 - GenAI and LLM fundamentals Prompting and application design.md#genai-029>) · A long chat forgets an early constraint even though it fits in the context window. How would you preserve important state?

**41.** [GENAI-049](<08 - GenAI and LLM fundamentals Inference and cost.md#genai-049>) · When do batching, streaming and response caching improve user experience? Which can increase waiting time or return stale data?

**42.** [GENAI-019](<03 - GenAI and LLM fundamentals Training and adaptation.md#genai-019>) · A team proposes quantization, distillation or LoRA to lower serving cost. Which changes the deployed computation and what would you benchmark?

**43.** [GENAI-037](<06 - GenAI and LLM fundamentals ML foundations.md#genai-037>) · A model has 99 percent accuracy on a dataset with 1 percent fraud. How would you compare it against a trivial baseline and choose a threshold?

**44.** [GENAI-005](<01 - GenAI and LLM fundamentals Models and tokens.md#genai-005>) · How can a multimodal model answer questions about a receipt image? Where can a wrong total originate before text generation?

**45.** [GENAI-043](<07 - GenAI and LLM fundamentals Evaluation and reliability.md#genai-043>) · An offline benchmark improves but customer escalations increase. How would you diagnose the mismatch and roll back safely?

**46.** [GENAI-050](<08 - GenAI and LLM fundamentals Inference and cost.md#genai-050>) · Why can doubling prompt length cost more than twice the work for full attention? Does that mean end-to-end latency quadruples?

**47.** [GENAI-024](<04 - GenAI and LLM fundamentals Generation and sampling.md#genai-024>) · When would you use greedy decoding, beam search or sampling? Can the best local token lead to a worse sequence?

**48.** [GENAI-030](<05 - GenAI and LLM fundamentals Prompting and application design.md#genai-030>) · How should an LLM handle exact arithmetic and live prices in a shopping assistant? Where should validation happen?

**49.** [GENAI-020](<03 - GenAI and LLM fundamentals Training and adaptation.md#genai-020>) · What are an epoch, batch, training step and checkpoint? With 1,000 examples and batches of 64, how many updates occur per epoch?

**50.** [GENAI-044](<07 - GenAI and LLM fundamentals Evaluation and reliability.md#genai-044>) · A provider silently changes model behavior. What would you log and replay to separate a prompt regression from a model change without retaining sensitive text?

## By topic

**Models and tokens** · [GENAI-001](<01 - GenAI and LLM fundamentals Models and tokens.md#genai-001>) · [GENAI-002](<01 - GenAI and LLM fundamentals Models and tokens.md#genai-002>) · [GENAI-003](<01 - GenAI and LLM fundamentals Models and tokens.md#genai-003>) · [GENAI-004](<01 - GenAI and LLM fundamentals Models and tokens.md#genai-004>) · [GENAI-005](<01 - GenAI and LLM fundamentals Models and tokens.md#genai-005>)

**Embeddings and attention** · [GENAI-006](<02 - GenAI and LLM fundamentals Embeddings and attention.md#genai-006>) · [GENAI-007](<02 - GenAI and LLM fundamentals Embeddings and attention.md#genai-007>) · [GENAI-008](<02 - GenAI and LLM fundamentals Embeddings and attention.md#genai-008>) · [GENAI-009](<02 - GenAI and LLM fundamentals Embeddings and attention.md#genai-009>) · [GENAI-010](<02 - GenAI and LLM fundamentals Embeddings and attention.md#genai-010>) · [GENAI-011](<02 - GenAI and LLM fundamentals Embeddings and attention.md#genai-011>) · [GENAI-012](<02 - GenAI and LLM fundamentals Embeddings and attention.md#genai-012>) · [GENAI-013](<02 - GenAI and LLM fundamentals Embeddings and attention.md#genai-013>) · [GENAI-014](<02 - GenAI and LLM fundamentals Embeddings and attention.md#genai-014>)

**Prompting and application design** · [GENAI-025](<05 - GenAI and LLM fundamentals Prompting and application design.md#genai-025>) · [GENAI-026](<05 - GenAI and LLM fundamentals Prompting and application design.md#genai-026>) · [GENAI-027](<05 - GenAI and LLM fundamentals Prompting and application design.md#genai-027>) · [GENAI-028](<05 - GenAI and LLM fundamentals Prompting and application design.md#genai-028>) · [GENAI-029](<05 - GenAI and LLM fundamentals Prompting and application design.md#genai-029>) · [GENAI-030](<05 - GenAI and LLM fundamentals Prompting and application design.md#genai-030>)

**Evaluation and reliability** · [GENAI-038](<07 - GenAI and LLM fundamentals Evaluation and reliability.md#genai-038>) · [GENAI-039](<07 - GenAI and LLM fundamentals Evaluation and reliability.md#genai-039>) · [GENAI-040](<07 - GenAI and LLM fundamentals Evaluation and reliability.md#genai-040>) · [GENAI-041](<07 - GenAI and LLM fundamentals Evaluation and reliability.md#genai-041>) · [GENAI-042](<07 - GenAI and LLM fundamentals Evaluation and reliability.md#genai-042>) · [GENAI-043](<07 - GenAI and LLM fundamentals Evaluation and reliability.md#genai-043>) · [GENAI-044](<07 - GenAI and LLM fundamentals Evaluation and reliability.md#genai-044>)

**Generation and sampling** · [GENAI-021](<04 - GenAI and LLM fundamentals Generation and sampling.md#genai-021>) · [GENAI-022](<04 - GenAI and LLM fundamentals Generation and sampling.md#genai-022>) · [GENAI-023](<04 - GenAI and LLM fundamentals Generation and sampling.md#genai-023>) · [GENAI-024](<04 - GenAI and LLM fundamentals Generation and sampling.md#genai-024>)

**Training and adaptation** · [GENAI-015](<03 - GenAI and LLM fundamentals Training and adaptation.md#genai-015>) · [GENAI-016](<03 - GenAI and LLM fundamentals Training and adaptation.md#genai-016>) · [GENAI-017](<03 - GenAI and LLM fundamentals Training and adaptation.md#genai-017>) · [GENAI-018](<03 - GenAI and LLM fundamentals Training and adaptation.md#genai-018>) · [GENAI-019](<03 - GenAI and LLM fundamentals Training and adaptation.md#genai-019>) · [GENAI-020](<03 - GenAI and LLM fundamentals Training and adaptation.md#genai-020>)

**Inference and cost** · [GENAI-045](<08 - GenAI and LLM fundamentals Inference and cost.md#genai-045>) · [GENAI-046](<08 - GenAI and LLM fundamentals Inference and cost.md#genai-046>) · [GENAI-047](<08 - GenAI and LLM fundamentals Inference and cost.md#genai-047>) · [GENAI-048](<08 - GenAI and LLM fundamentals Inference and cost.md#genai-048>) · [GENAI-049](<08 - GenAI and LLM fundamentals Inference and cost.md#genai-049>) · [GENAI-050](<08 - GenAI and LLM fundamentals Inference and cost.md#genai-050>)

**ML foundations** · [GENAI-031](<06 - GenAI and LLM fundamentals ML foundations.md#genai-031>) · [GENAI-032](<06 - GenAI and LLM fundamentals ML foundations.md#genai-032>) · [GENAI-033](<06 - GenAI and LLM fundamentals ML foundations.md#genai-033>) · [GENAI-034](<06 - GenAI and LLM fundamentals ML foundations.md#genai-034>) · [GENAI-035](<06 - GenAI and LLM fundamentals ML foundations.md#genai-035>) · [GENAI-036](<06 - GenAI and LLM fundamentals ML foundations.md#genai-036>) · [GENAI-037](<06 - GenAI and LLM fundamentals ML foundations.md#genai-037>)

## By exercise

**Trace** · [GENAI-001](<01 - GenAI and LLM fundamentals Models and tokens.md#genai-001>) · [GENAI-007](<02 - GenAI and LLM fundamentals Embeddings and attention.md#genai-007>)

**Explain** · [GENAI-006](<02 - GenAI and LLM fundamentals Embeddings and attention.md#genai-006>) · [GENAI-002](<01 - GenAI and LLM fundamentals Models and tokens.md#genai-002>) · [GENAI-008](<02 - GenAI and LLM fundamentals Embeddings and attention.md#genai-008>) · [GENAI-016](<03 - GenAI and LLM fundamentals Training and adaptation.md#genai-016>) · [GENAI-046](<08 - GenAI and LLM fundamentals Inference and cost.md#genai-046>) · [GENAI-017](<03 - GenAI and LLM fundamentals Training and adaptation.md#genai-017>) · [GENAI-013](<02 - GenAI and LLM fundamentals Embeddings and attention.md#genai-013>) · [GENAI-035](<06 - GenAI and LLM fundamentals ML foundations.md#genai-035>) · [GENAI-014](<02 - GenAI and LLM fundamentals Embeddings and attention.md#genai-014>) · [GENAI-036](<06 - GenAI and LLM fundamentals ML foundations.md#genai-036>) · [GENAI-005](<01 - GenAI and LLM fundamentals Models and tokens.md#genai-005>) · [GENAI-020](<03 - GenAI and LLM fundamentals Training and adaptation.md#genai-020>)

**Choose** · [GENAI-025](<05 - GenAI and LLM fundamentals Prompting and application design.md#genai-025>) · [GENAI-019](<03 - GenAI and LLM fundamentals Training and adaptation.md#genai-019>)

**Diagnose** · [GENAI-038](<07 - GenAI and LLM fundamentals Evaluation and reliability.md#genai-038>) · [GENAI-045](<08 - GenAI and LLM fundamentals Inference and cost.md#genai-045>) · [GENAI-034](<06 - GenAI and LLM fundamentals ML foundations.md#genai-034>) · [GENAI-042](<07 - GenAI and LLM fundamentals Evaluation and reliability.md#genai-042>)

**Compare** · [GENAI-021](<04 - GenAI and LLM fundamentals Generation and sampling.md#genai-021>) · [GENAI-015](<03 - GenAI and LLM fundamentals Training and adaptation.md#genai-015>) · [GENAI-031](<06 - GenAI and LLM fundamentals ML foundations.md#genai-031>) · [GENAI-011](<02 - GenAI and LLM fundamentals Embeddings and attention.md#genai-011>) · [GENAI-012](<02 - GenAI and LLM fundamentals Embeddings and attention.md#genai-012>) · [GENAI-041](<07 - GenAI and LLM fundamentals Evaluation and reliability.md#genai-041>) · [GENAI-018](<03 - GenAI and LLM fundamentals Training and adaptation.md#genai-018>) · [GENAI-004](<01 - GenAI and LLM fundamentals Models and tokens.md#genai-004>) · [GENAI-049](<08 - GenAI and LLM fundamentals Inference and cost.md#genai-049>) · [GENAI-037](<06 - GenAI and LLM fundamentals ML foundations.md#genai-037>) · [GENAI-024](<04 - GenAI and LLM fundamentals Generation and sampling.md#genai-024>)

**Design** · [GENAI-026](<05 - GenAI and LLM fundamentals Prompting and application design.md#genai-026>) · [GENAI-039](<07 - GenAI and LLM fundamentals Evaluation and reliability.md#genai-039>) · [GENAI-033](<06 - GenAI and LLM fundamentals ML foundations.md#genai-033>) · [GENAI-028](<05 - GenAI and LLM fundamentals Prompting and application design.md#genai-028>) · [GENAI-048](<08 - GenAI and LLM fundamentals Inference and cost.md#genai-048>) · [GENAI-029](<05 - GenAI and LLM fundamentals Prompting and application design.md#genai-029>) · [GENAI-043](<07 - GenAI and LLM fundamentals Evaluation and reliability.md#genai-043>) · [GENAI-030](<05 - GenAI and LLM fundamentals Prompting and application design.md#genai-030>) · [GENAI-044](<07 - GenAI and LLM fundamentals Evaluation and reliability.md#genai-044>)

**Calculate** · [GENAI-009](<02 - GenAI and LLM fundamentals Embeddings and attention.md#genai-009>) · [GENAI-003](<01 - GenAI and LLM fundamentals Models and tokens.md#genai-003>) · [GENAI-010](<02 - GenAI and LLM fundamentals Embeddings and attention.md#genai-010>) · [GENAI-032](<06 - GenAI and LLM fundamentals ML foundations.md#genai-032>) · [GENAI-022](<04 - GenAI and LLM fundamentals Generation and sampling.md#genai-022>) · [GENAI-047](<08 - GenAI and LLM fundamentals Inference and cost.md#genai-047>) · [GENAI-050](<08 - GenAI and LLM fundamentals Inference and cost.md#genai-050>)

**Code** · [GENAI-027](<05 - GenAI and LLM fundamentals Prompting and application design.md#genai-027>)

**Debug** · [GENAI-040](<07 - GenAI and LLM fundamentals Evaluation and reliability.md#genai-040>) · [GENAI-023](<04 - GenAI and LLM fundamentals Generation and sampling.md#genai-023>)
