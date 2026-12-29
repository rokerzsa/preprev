# GenAI and LLM fundamentals · Embeddings and attention

[GenAI and LLM fundamentals interview index](<00 - GenAI and LLM fundamentals Interview Index.md>)

[Rank 2 · GENAI-006](#genai-006) · [Rank 3 · GENAI-007](#genai-007) · [Rank 7 · GENAI-008](#genai-008) · [Rank 13 · GENAI-009](#genai-009) · [Rank 16 · GENAI-010](#genai-010) · [Rank 19 · GENAI-011](#genai-011) · [Rank 22 · GENAI-012](#genai-012) · [Rank 27 · GENAI-013](#genai-013) · [Rank 32 · GENAI-014](#genai-014)

## GENAI-006

What is an embedding? Why might a search for money back find a refund policy with no matching words?

*Rank 2 · Embeddings and attention · Explain · Easy*

> [!success]- Interview answer
>
> An embedding represents an item as a vector of numbers learned for a task. A search encoder can learn from pairs of queries and relevant documents, so phrases with different words end up close under its similarity measure. I’d encode the query and policy passages in compatible spaces, compare their vectors and inspect the highest-scoring passages. Similarity is a useful way to find candidates. Whether the policy applies depends on details like region and effective date.

> [!example]- Reasoning and worked example
>
> Suppose “money back” maps to [1, 0], a refund passage to [4, 3] and a shipping passage to [0, 5]. Cosine divides the dot product by the product of lengths. Refund scores 4/5 and shipping scores 0/5. Refund ranks first, but an expired refund policy could also score highly.

> [!question]- Interviewer follow-ups
>
> **Does 0.8 mean 80% relevant?** It measures direction agreement. Estimating relevance probability requires calibration against labels.
>
> **Can I swap encoders if dimensions match?** Equal length does not guarantee aligned coordinates. Re-encode or verify compatibility.
>
> **Where could keyword search win?** Exact SKUs differing by one digit can have near-identical semantic representations.

> [!hint]- Quick revision
>
> Learned space, compatible encoders, similarity, applicability.
>
> **Search terms** · semantic search, dense vectors, cosine similarity
>
> [Reference](https://developers.google.com/machine-learning/crash-course/embeddings/embedding-space)
>
> [Related question GENAI-007](<02 - GenAI and LLM fundamentals Embeddings and attention.md#genai-007>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)

## GENAI-007

What does self-attention do? Use the word bank near river or loan to explain queries, keys and values.

*Rank 3 · Embeddings and attention · Trace · Medium*

> [!success]- Interview answer
>
> Self-attention lets a position combine information from other visible positions in the same sequence. A learned projection produces its query. Each position also supplies a key for matching and a value carrying information. We score the query against keys, scale the scores, mask forbidden positions and apply softmax. The weighted sum of values gives that head’s output. This helps the same word take on different meanings in different contexts.

> [!example]- Reasoning and worked example
>
> Compare “By the river bank” with “Ask the loan bank”. At bank, one head might give river a high weight in the first sentence and loan a high weight in the second. Change the order to “bank by the river” and a causal decoder cannot use the later word river at the bank position. Later positions can combine both clues.

> [!question]- Interviewer follow-ups
>
> **Why scale scores?** Dividing by the square root of key dimension helps prevent large dot products from saturating softmax.
>
> **Does attention fetch a policy?** Self-attention works over visible representations. External retrieval must supply missing documents.
>
> **Can a weight prove why a word appeared?** One weight omits value content, other heads and later transformations.

> [!hint]- Quick revision
>
> Query matches keys. Weights mix values within the mask.
>
> **Search terms** · QKV, causal mask, contextualization, self-attention
>
> [Reference](https://arxiv.org/abs/1706.03762)
>
> [Related question GENAI-006](<02 - GenAI and LLM fundamentals Embeddings and attention.md#genai-006>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)

## GENAI-008

What is a transformer block? What do the feed-forward network, residual connections and normalization contribute beyond attention?

*Rank 7 · Embeddings and attention · Explain · Medium*

> [!success]- Interview answer
>
> A transformer block updates the vector at each position. Attention brings in information from visible positions. A feed-forward network applies the same learned nonlinear transformation independently to each position, so it can combine features gathered there. Residual connections add each update to the existing representation, giving information and gradients a direct path. Normalization controls feature scale. Stack blocks and each layer can work with increasingly contextual inputs.

> [!example]- Reasoning and worked example
>
> In a pre-normalization block, start with x, then compute y = x + attention(norm(x)). Next compute z = y + feedForward(norm(y)). If both branches return zero, z equals x. For “red delivery van”, attention might carry red to van, then the feed-forward layer can respond to the combination of vehicle and color features.

> [!question]- Interviewer follow-ups
>
> **Does the feed-forward layer see neighboring tokens directly?** It only sees its own position’s vector, which can already contain context.
>
> **What must match for residual addition?** The branch output must have the same shape as the residual stream.
>
> **Is normalization always first?** The original transformer normalized after addition. Pre-normalization is another common design.

> [!hint]- Quick revision
>
> Attention exchanges information, feed-forward layers transform it, residuals preserve a path and normalization controls scale.
>
> **Search terms** · MLP, residual stream, pre-norm, transformer layers
>
> [Reference](https://arxiv.org/abs/1706.03762)
>
> [Related question GENAI-007](<02 - GenAI and LLM fundamentals Embeddings and attention.md#genai-007>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)

## GENAI-009

One attention head has visible scaled scores ln(3) and 0, with values [2, 0] and [0, 4]. A future position scores 100. What should the current position receive?

*Rank 13 · Embeddings and attention · Calculate · Medium*

> [!success]- Interview answer
>
> I’d mask the future position before softmax. Its score becomes negative infinity, so its exponential is zero. The two visible scores are already scaled. Their exponentials are three and one, giving normalized weights of three quarters and one quarter. I multiply each value vector by its weight and add coordinate by coordinate. This head returns [1.5, 1].

> [!example]- Reasoning and worked example
>
> The weighted contributions are [1.5, 0] and [0, 1]. Even if the future value is [999, 999], its contribution is [0, 0]. Without the mask, exp(100) dominates the denominator. Simply zeroing its weight afterward would leave almost no mass on the visible tokens.

> [!question]- Interviewer follow-ups
>
> **Why not mask with a score of zero?** Its exponential would be one, giving the future token a vote.
>
> **Should we divide by the square root of dimension again?** No. The stated scores already include that scaling.
>
> **Is this the block output?** It is a single head’s mixture before multi-head projection and the rest of the block.

> [!hint]- Quick revision
>
> Mask → exponentiate → normalize → mix values.
>
> **Search terms** · causal attention, scaled scores, softmax, weighted sum
>
> [Reference](https://arxiv.org/abs/1706.03762)
>
> [Related question GENAI-007](<02 - GenAI and LLM fundamentals Embeddings and attention.md#genai-007>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)

## GENAI-010

For a query [1, 0] and candidates [4, 3] and [0, 5], compute cosine similarity. When can dot product rank them differently?

*Rank 16 · Embeddings and attention · Calculate · Medium*

> [!success]- Interview answer
>
> Cosine similarity divides the dot product by both vector lengths. The query has length one. Each candidate has length five, so the scores are four fifths and zero. The first candidate wins under both measures here. In fact, positive rescaling alone can never make the orthogonal candidate beat a positive dot product. To reverse the ranking I need a different pair with a trade-off between length and alignment.

> [!example]- Reasoning and worked example
>
> Keep [4, 3] and replace [0, 5] with [1, 0]. Raw dot products favor [4, 3] by 4 to 1, but cosines favor [1, 0] by 1 to 0.8. Scaling [4, 3] to [40, 30] multiplies its dot product by ten while its direction stays fixed.

> [!question]- Interviewer follow-ups
>
> **When are the rankings identical?** For a fixed nonzero query and equal nonzero candidate lengths, the denominator is constant.
>
> **What about a zero vector?** Its direction is undefined. Reject it or handle it separately.
>
> **Should we always normalize?** Check which scoring function the encoder was trained for. Magnitude can carry useful signal.

> [!hint]- Quick revision
>
> Dot product includes length. Cosine compares direction. Orthogonal stays zero.
>
> **Search terms** · cosine, inner product, normalization, vector norm
>
> [Reference](https://developers.google.com/machine-learning/crash-course/embeddings/embedding-space)
>
> [Related question GENAI-006](<02 - GenAI and LLM fundamentals Embeddings and attention.md#genai-006>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)

## GENAI-011

How do an input token embedding, a contextual hidden state and a sentence embedding differ? Can you average arbitrary token vectors for search?

*Rank 19 · Embeddings and attention · Compare · Medium*

> [!success]- Interview answer
>
> A token embedding is the learned lookup vector for an ID before context is mixed in. A hidden state is the representation at a particular position and layer after processing visible context. A sentence embedding compresses a whole sequence into a vector for comparisons. Pooling can be as simple as averaging selected hidden states, but I’d use the pooling method the encoder was trained with and check retrieval quality on labeled examples.

> [!example]- Reasoning and worked example
>
> Compare “dogs chase cats” and “cats chase dogs”. Given the same three token IDs in a different order, averaging their raw lookups gives the same result. Contextual representations can encode who chased whom. Test whether the chosen sentence encoder ranks the correct paraphrase above the reversed statement.

> [!question]- Interviewer follow-ups
>
> **Why exclude padding?** Its contributions can make the result depend on how long other examples in the batch are.
>
> **Can I just take the first token?** Only if it represents the sequence well. In a causal model it cannot see later input.
>
> **How would you check negation?** Pair a true passage with a near-copy containing “never” and inspect the ranking.

> [!hint]- Quick revision
>
> Lookup identifies a token, hidden state reflects context, pooling represents a sequence.
>
> **Search terms** · pooling, hidden states, sentence embeddings, word order
>
> [Reference](https://arxiv.org/abs/1908.10084)
>
> [Related question GENAI-006](<02 - GenAI and LLM fundamentals Embeddings and attention.md#genai-006>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)

## GENAI-012

How do encoder-only, decoder-only and encoder-decoder transformers differ? Choose one for semantic search, generation and translation.

*Rank 22 · Embeddings and attention · Compare · Medium*

> [!success]- Interview answer
>
> An encoder can use context on both sides of each input token. I’d start with an encoder trained for similarity to embed search queries and documents. A causal decoder predicts continuations using the available prefix, which suits open-ended generation. An encoder-decoder reads the source passage in the encoder and generates target tokens in a decoder that can attend to the encoded source. That’s a natural fit for translation.

> [!example]- Reasoning and worked example
>
> Translate “I sat by the bank of the river”. The encoder can use river to represent bank. As the decoder writes the translation, it can consult those source representations through cross-attention while seeing only earlier target words. A decoder-only model could also translate by placing the entire source before the requested continuation.

> [!question]- Interviewer follow-ups
>
> **What makes attention cross-attention?** Queries come from the decoder and keys and values come from the encoded source.
>
> **Why precompute search vectors?** With independent document encoding the corpus can be embedded before the query arrives.
>
> **Does any encoder make a good search model?** Test relevance. The training objective and pooling strategy matter.

> [!hint]- Quick revision
>
> Encoder reads both ways, decoder continues a prefix, encoder-decoder conditions on a source.
>
> **Search terms** · bidirectional context, causal decoder, cross-attention, translation
>
> [Reference](https://arxiv.org/abs/1706.03762)
>
> [Related question GENAI-007](<02 - GenAI and LLM fundamentals Embeddings and attention.md#genai-007>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)

## GENAI-013

Why does a transformer need positional information and a causal mask? What breaks if either is missing?

*Rank 27 · Embeddings and attention · Explain · Medium*

> [!success]- Interview answer
>
> Position information lets attention distinguish where tokens occur. A causal mask controls which positions are visible when predicting the next token. Without position signals, unrestricted self-attention treats a reordered input as a corresponding reordering of its outputs. A causal mask introduces some ordering structure but gives no explicit distance. Without the mask in ordinary next-token training, a position could read the very token it should predict.

> [!example]- Reasoning and worked example
>
> Append the same summary token to “A pays B” and “B pays A”. In a single unrestricted attention layer with no position signals, its query stays the same. Swapping A and B just reorders the same key-value pairs, so the weighted sum stays the same. Position-dependent representations can distinguish the payer. During next-token training, causal masking also prevents the position at “pays” from reading the recipient to its right.

> [!question]- Interviewer follow-ups
>
> **Can an encoder see future words?** Yes when its task permits using the full input.
>
> **Does a mask remove the current token?** Standard causal attention includes it because the target is the next token.
>
> **Does position have to be added to embeddings?** No. Some methods modify queries and keys according to position.

> [!hint]- Quick revision
>
> Position expresses order and distance. Masking limits visibility.
>
> **Search terms** · positional encoding, causal mask, leakage
>
> [Reference](https://arxiv.org/abs/1706.03762)
>
> [Related question GENAI-009](<02 - GenAI and LLM fundamentals Embeddings and attention.md#genai-009>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)

## GENAI-014

Why use multiple attention heads and scale attention scores? Do attention weights explain a model’s decision?

*Rank 32 · Embeddings and attention · Explain · Medium*

> [!success]- Interview answer
>
> Multiple heads project the same input into different query, key and value spaces. Each computes a separate weighted mixture, then the layer combines their outputs. That allows several relationships to contribute at once. Under roughly independent unit-variance components a dot product’s variance grows with key dimension. Dividing by its square root keeps score magnitudes manageable before softmax. Attention weights alone leave out the values and the rest of the network.

> [!example]- Reasoning and worked example
>
> In “the blue parcel arrived late”, one head at late might draw information from arrived and another from parcel. Even a weight of 0.9 contributes a zero vector if its value is zero. Another position with weight 0.1 and value [20, 0] contributes [2, 0]. Ranking weights alone misses that difference.

> [!question]- Interviewer follow-ups
>
> **Are head roles predefined?** The projections are learned and heads can overlap.
>
> **Why avoid saturated softmax?** Tiny changes in very separated scores may produce almost no change in weights or useful gradients.
>
> **How could you investigate a dependency?** Compare controlled input edits and measure output changes while accounting for alternative explanations.

> [!hint]- Quick revision
>
> Several mixtures, scaled scores, inspect contributions beyond weights.
>
> **Search terms** · multi-head attention, variance scaling, interpretability
>
> [Reference](https://arxiv.org/abs/1706.03762)
>
> [Related question GENAI-009](<02 - GenAI and LLM fundamentals Embeddings and attention.md#genai-009>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)
