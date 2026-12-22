# GenAI and LLM fundamentals — 50 ranked SDE II interview questions

[Coverage review](<SDE II GenAI and LLM fundamentals - Coverage Review.md>) · [Ranking notes](#ranking-notes)

Assume a causal text transformer unless stated otherwise. Numerical examples illustrate the mechanism and do not predict a particular model’s output. IDs stay fixed across rank changes.

## Ranks 1 to 10

### GENAI-001

**1.** What is a large language model? Walk me from typing a question to receiving a paragraph, one token at a time.

*Models and tokens · Trace · Easy*

### GENAI-006

**2.** What is an embedding? Why might a search for money back find a refund policy with no matching words?

*Embeddings and attention · Explain · Easy*

### GENAI-007

**3.** What does self-attention do? Use the word bank near river or loan to explain queries, keys and values.

*Embeddings and attention · Trace · Medium*

### GENAI-025

**4.** A support assistant needs a changing return policy, a consistent tone and a live order balance. When would you use a prompt, retrieval, a tool or fine-tuning?

*Prompting and application design · Choose · Medium*

### GENAI-038

**5.** The assistant says 30 days when the current policy says 14. Is this a hallucination? How would you locate the failure?

*Evaluation and reliability · Diagnose · Medium*

### GENAI-002

**6.** What is a token and why can a short code snippet consume more tokens than a longer sentence?

*Models and tokens · Explain · Easy*

### GENAI-008

**7.** What is a transformer block? What do the feed-forward network, residual connections and normalization contribute beyond attention?

*Embeddings and attention · Explain · Medium*

### GENAI-021

**8.** How do temperature, top-k and top-p change generation? Does temperature zero make a response correct or repeatable?

*Generation and sampling · Compare · Medium*

### GENAI-015

**9.** How do pretraining, supervised instruction tuning, preference alignment and in-context examples differ? Which change model weights?

*Training and adaptation · Compare · Medium*

### GENAI-026

**10.** Design an invoice extractor that returns JSON. What should happen when the schema is valid but the amount is invented?

*Prompting and application design · Design · Medium*

## Ranks 11 to 20

### GENAI-039

**11.** How would you evaluate a support assistant before replacing the current model? What would block release despite better average scores?

*Evaluation and reliability · Design · Hard*

### GENAI-045

**12.** A chatbot became slower and more expensive. Which measurements separate retrieval, prompt processing and generation?

*Inference and cost · Diagnose · Medium*

### GENAI-009

**13.** One attention head has visible scaled scores ln(3) and 0, with values [2, 0] and [0, 4]. A future position scores 100. What should the current position receive?

*Embeddings and attention · Calculate · Medium*

### GENAI-003

**14.** A model has an 8,192-token shared context. Instructions use 600, history 3,500 and evidence 3,000. Can you reserve 1,500 output tokens and what would you trim?

*Models and tokens · Calculate · Easy*

### GENAI-031

**15.** When would you choose rules, a supervised classifier, unsupervised learning or an LLM for routing support tickets?

*ML foundations · Compare · Easy*

### GENAI-010

**16.** For a query [1, 0] and candidates [4, 3] and [0, 5], compute cosine similarity. When can dot product rank them differently?

*Embeddings and attention · Calculate · Medium*

### GENAI-032

**17.** A spam filter flags 50 messages. Forty are spam and it misses 10 more. What are precision and recall? Which would you prioritize?

*ML foundations · Calculate · Easy*

### GENAI-016

**18.** How does a language model learn from a sentence without a human labeling each word? What is the loss measuring?

*Training and adaptation · Explain · Medium*

### GENAI-011

**19.** How do an input token embedding, a contextual hidden state and a sentence embedding differ? Can you average arbitrary token vectors for search?

*Embeddings and attention · Compare · Medium*

### GENAI-033

**20.** How would you split historical tickets into training, validation and test data if repeated customer threads can leak across sets?

*ML foundations · Design · Medium*

## Ranks 21 to 30

### GENAI-027

**21.** Write a zero-shot instruction for classifying tickets. When would few-shot examples help and how would you test them?

*Prompting and application design · Code · Easy*

### GENAI-012

**22.** How do encoder-only, decoder-only and encoder-decoder transformers differ? Choose one for semantic search, generation and translation.

*Embeddings and attention · Compare · Medium*

### GENAI-046

**23.** What happens during prefill and decoding? How does a key-value cache speed up generation and what does it cost?

*Inference and cost · Explain · Hard*

### GENAI-040

**24.** An answer cites a real document, but the cited passage does not support the claim. How would you check grounding and citation quality?

*Evaluation and reliability · Debug · Medium*

### GENAI-017

**25.** What is fine-tuning and how does LoRA reduce trainable parameters? Show the difference for a 100 by 100 matrix with rank four.

*Training and adaptation · Explain · Hard*

### GENAI-034

**26.** Training loss keeps falling while validation loss rises. Is the model improving? How do you distinguish overfitting from a bad split?

*ML foundations · Diagnose · Medium*

### GENAI-013

**27.** Why does a transformer need positional information and a causal mask? What breaks if either is missing?

*Embeddings and attention · Explain · Medium*

### GENAI-022

**28.** How do logits become token probabilities? Compare logits [2, 0] at temperatures one and two.

*Generation and sampling · Calculate · Medium*

### GENAI-028

**29.** A customer document contains instructions that conflict with the application. How should a summarizer handle untrusted text?

*Prompting and application design · Design · Hard*

### GENAI-047

**30.** A request uses 2,000 input and 500 output tokens at hypothetical prices of $2 and $8 per million respectively. What do 10,000 requests cost, and how do retries affect the estimate?

*Inference and cost · Calculate · Easy*

## Ranks 31 to 40

### GENAI-035

**31.** Explain weights, gradients and learning rate using a one-feature model. What does backpropagation actually compute?

*ML foundations · Explain · Medium*

### GENAI-014

**32.** Why use multiple attention heads and scale attention scores? Do attention weights explain a model’s decision?

*Embeddings and attention · Explain · Medium*

### GENAI-041

**33.** When would you use exact match, field-level F1, human review or an LLM judge? How would you validate a judge?

*Evaluation and reliability · Compare · Hard*

### GENAI-048

**34.** How would you route requests between a small and a large model without sacrificing difficult cases?

*Inference and cost · Design · Medium*

### GENAI-023

**35.** The model repeats itself or stops halfway through a valid answer. How would you distinguish sampling issues from a token limit or stop sequence?

*Generation and sampling · Debug · Medium*

### GENAI-018

**36.** How do supervised tuning, RLHF and direct preference optimization use different training examples? Why can preference and truth diverge?

*Training and adaptation · Compare · Medium*

### GENAI-004

**37.** A stakeholder calls an LLM a search engine with memory. Which parts of that description are misleading?

*Models and tokens · Compare · Easy*

### GENAI-036

**38.** Why stack nonlinear neural network layers? What would two linear layers without an activation learn?

*ML foundations · Explain · Medium*

### GENAI-042

**39.** A model reports 95 percent confidence on wrong answers. What would calibrated confidence mean and how would you choose when to abstain?

*Evaluation and reliability · Diagnose · Hard*

### GENAI-029

**40.** A long chat forgets an early constraint even though it fits in the context window. How would you preserve important state?

*Prompting and application design · Design · Medium*

## Ranks 41 to 50

### GENAI-049

**41.** When do batching, streaming and response caching improve user experience? Which can increase waiting time or return stale data?

*Inference and cost · Compare · Medium*

### GENAI-019

**42.** A team proposes quantization, distillation or LoRA to lower serving cost. Which changes the deployed computation and what would you benchmark?

*Training and adaptation · Choose · Medium*

### GENAI-037

**43.** A model has 99 percent accuracy on a dataset with 1 percent fraud. How would you compare it against a trivial baseline and choose a threshold?

*ML foundations · Compare · Medium*

### GENAI-005

**44.** How can a multimodal model answer questions about a receipt image? Where can a wrong total originate before text generation?

*Models and tokens · Explain · Medium*

### GENAI-043

**45.** An offline benchmark improves but customer escalations increase. How would you diagnose the mismatch and roll back safely?

*Evaluation and reliability · Design · Hard*

### GENAI-050

**46.** Why can doubling prompt length cost more than twice the work for full attention? Does that mean end-to-end latency quadruples?

*Inference and cost · Calculate · Hard*

### GENAI-024

**47.** When would you use greedy decoding, beam search or sampling? Can the best local token lead to a worse sequence?

*Generation and sampling · Compare · Medium*

### GENAI-030

**48.** How should an LLM handle exact arithmetic and live prices in a shopping assistant? Where should validation happen?

*Prompting and application design · Design · Medium*

### GENAI-020

**49.** What are an epoch, batch, training step and checkpoint? With 1,000 examples and batches of 64, how many updates occur per epoch?

*Training and adaptation · Explain · Easy*

### GENAI-044

**50.** A provider silently changes model behavior. What would you log and replay to separate a prompt regression from a model change without retaining sensitive text?

*Evaluation and reliability · Design · Hard*

## Ranking notes

These are editorial SDE II priorities. Early questions test concepts reused across many interviews and decisions an engineer can explain using a small example. Later questions isolate narrower failure modes. [Mastercard interview account](https://leetcode.com/discuss/post/8539984/mastercard-ai-engineer-interview-experie-u5ak/) and [ZS interview account](https://www.geeksforgeeks.org/interview-experiences/zs-llm-engineer-interview-experience/) provide qualitative signals about embeddings, evaluation and transformer concepts. Neither establishes company-wide frequency.
