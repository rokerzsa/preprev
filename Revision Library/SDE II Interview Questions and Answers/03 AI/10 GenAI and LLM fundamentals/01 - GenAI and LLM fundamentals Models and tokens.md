# GenAI and LLM fundamentals · Models and tokens

[GenAI and LLM fundamentals interview index](<00 - GenAI and LLM fundamentals Interview Index.md>)

[Rank 1 · GENAI-001](#genai-001) · [Rank 6 · GENAI-002](#genai-002) · [Rank 14 · GENAI-003](#genai-003) · [Rank 37 · GENAI-004](#genai-004) · [Rank 44 · GENAI-005](#genai-005)

## GENAI-001

What is a large language model? Walk me from typing a question to receiving a paragraph, one token at a time.

*Rank 1 · Models and tokens · Trace · Easy*

> [!success]- Interview answer
>
> A large language model is a neural network trained on large amounts of language data. In a typical chat model, a tokenizer converts the conversation into token IDs. The model looks up vectors for those IDs and uses position information and transformer layers to interpret the sequence. At the final position it produces a score for each possible next token. A decoding rule picks one, we append it and repeat until a stop condition. The interface can display pieces as they arrive.

> [!example]- Reasoning and worked example
>
> Imagine the prefix “The capital of France is”. Suppose the next-token distribution gives “ Paris” 0.8 and “ Lyon” 0.1, with the rest spread across other tokens. Greedy decoding chooses “ Paris”. The next distribution now conditions on Paris too. It might select a period and then an end token. A length limit could instead cut off the answer mid-sentence.

> [!question]- Interviewer follow-ups
>
> **What is a logit?** A raw score before softmax converts the scores into probabilities.
>
> **Does each reply train the model?** Ordinary inference uses fixed weights. The conversation changes the input.
>
> **Why can a fluent answer be false?** Next-token training fits patterns in the text the model saw. Check factual claims against a source that covers the case.

> [!hint]- Quick revision
>
> IDs → contextual vectors → logits → choose → append → stop.
>
> **Search terms** · autoregressive generation, inference, logits, decoding
>
> [Reference](https://arxiv.org/abs/1706.03762)
>
> [Related question GENAI-007](<02 - GenAI and LLM fundamentals Embeddings and attention.md#genai-007>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)

## GENAI-002

What is a token and why can a short code snippet consume more tokens than a longer sentence?

*Rank 6 · Models and tokens · Explain · Easy*

> [!success]- Interview answer
>
> A token is one unit in the sequence a tokenizer maps to IDs. It might be a common word with its leading space, a word fragment or punctuation. Many tokenizers learn frequent combinations from text. An unusual identifier with digits and separators may need several units even when a familiar phrase fits in a few. I’d count tokens with the model’s tokenizer on the complete formatted request and reserve space for the response.

> [!example]- Reasoning and worked example
>
> For an illustrative vocabulary, split “id_x9” into “id”, “_”, “x”, “9”, but “thank you” into “thank” and “ you”. The shorter input uses twice as many tokens. With a shared 8,000-token window and 1,000 reserved for output, a 6,900-token request leaves only 100 for additional framing.

> [!question]- Interviewer follow-ups
>
> **Is a character always one token?** A character can span multiple byte-based tokens, and one token can include many characters.
>
> **Why count the entire request?** History, tool descriptions and message formatting also use space.
>
> **Can I reuse counts across models?** Only if tokenization and formatting match. Otherwise measure again.

> [!hint]- Quick revision
>
> Count the serialized request with the target tokenizer and reserve output space.
>
> **Search terms** · tokenization, subwords, context budget, vocabulary
>
> [Reference](https://huggingface.co/learn/llm-course/chapter6/5)
>
> [Related question GENAI-001](<01 - GenAI and LLM fundamentals Models and tokens.md#genai-001>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)

## GENAI-003

A model has an 8,192-token shared context. Instructions use 600, history 3,500 and evidence 3,000. Can you reserve 1,500 output tokens and what would you trim?

*Rank 14 · Models and tokens · Calculate · Easy*

> [!success]- Interview answer
>
> The input uses 7,100 tokens, leaving 1,092. Reserving 1,500 would require 8,600 in total, so I need to free at least 408 tokens before accounting for any missing formatting overhead. I’d preserve the instructions, the latest request and evidence needed to answer it. I’d remove repeated passages and compress older dialogue while keeping exact constraints such as dates and order numbers.

> [!example]- Reasoning and worked example
>
> Trim 600 history tokens. Now 600 + 2,900 + 3,000 + 1,500 equals 8,000, leaving 192 tokens for any uncounted overhead. If message wrappers and tool definitions use 250 more, we’re still 58 over. Count the final serialized request before sending it.

> [!question]- Interviewer follow-ups
>
> **Can I lower the output cap?** Yes if the task still fits. Check for truncated answers or incomplete JSON.
>
> **What if the deleted turn contains a correction?** Preserve the latest confirmed fact with its source turn and test correction cases.
>
> **Does fitting guarantee the model uses every detail?** No. Move key evidence around in controlled tests and compare answer accuracy.

> [!hint]- Quick revision
>
> Budget input plus reserved output and overhead. Trim by information value.
>
> **Search terms** · context window, token budget, truncation, long context
>
> [Reference](https://arxiv.org/abs/2307.03172)
>
> [Related question GENAI-002](<01 - GenAI and LLM fundamentals Models and tokens.md#genai-002>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)

## GENAI-004

A stakeholder calls an LLM a search engine with memory. Which parts of that description are misleading?

*Rank 37 · Models and tokens · Compare · Easy*

> [!success]- Interview answer
>
> A language model generates a continuation from learned parameters and the supplied context. Its weights can encode patterns and sometimes memorized passages, but they provide no dependable lookup by source or update date. A search system locates records in an index. A chat product can connect both and add persistent storage for user preferences. I’d identify which component supplied a fact before making claims about freshness or memory.

> [!example]- Reasoning and worked example
>
> Ask for a ticket created five minutes ago. The model may invent a plausible status if it only sees the ticket number. An authorized lookup can supply the actual status. If a new session remembers a preferred language, check whether the application loaded a profile or previous messages into the request.

> [!question]- Interviewer follow-ups
>
> **Does retrieval update weights?** Supplying passages at inference changes the input.
>
> **Can the model quote a source accurately from memory?** Sometimes, but verify the passage before attributing it.
>
> **How would you diagnose stale answers?** Compare the record, retrieved version, final prompt and any cached response.

> [!hint]- Quick revision
>
> Weights encode patterns, context supplies immediate information, external systems store records.
>
> **Search terms** · parametric knowledge, retrieval, conversation memory
>
> [Reference](https://arxiv.org/abs/2005.11401)
>
> [Related question GENAI-025](<05 - GenAI and LLM fundamentals Prompting and application design.md#genai-025>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)

## GENAI-005

How can a multimodal model answer questions about a receipt image? Where can a wrong total originate before text generation?

*Rank 44 · Models and tokens · Explain · Medium*

> [!success]- Interview answer
>
> One common architecture converts image patches into visual features and projects those features into representations the language model can use alongside the question. Another pipeline first extracts text and coordinates with optical character recognition. A wrong total can originate in cropping, blur, downsampling, digit recognition or losing the connection between a label and its amount. I’d isolate those stages before changing generation settings.

> [!example]- Reasoning and worked example
>
> A receipt shows subtotal 18.00 and total 19.80 below it. Inspect the image after resizing. If the bottom row disappeared, fix preprocessing. If the row survives but OCR reads 1980, check decimal recognition. If clean text with row labels still yields 18.00, test whether the extraction instruction distinguishes subtotal from total.

> [!question]- Interviewer follow-ups
>
> **Does every vision-language model run separate OCR?** No. Some consume visual representations directly.
>
> **How can you test a black-box system?** Compare paired crops, resolutions and a verified transcription while keeping the question fixed.
>
> **What if the total is obscured?** Return an unreadable field and request a clearer image.

> [!hint]- Quick revision
>
> Trace pixels, representation, layout, field choice and validation.
>
> **Search terms** · multimodal model, vision encoder, OCR, receipt extraction
>
> [Reference](https://arxiv.org/abs/2304.08485)
>
> [Related question GENAI-026](<05 - GenAI and LLM fundamentals Prompting and application design.md#genai-026>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)
