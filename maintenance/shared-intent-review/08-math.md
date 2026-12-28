# 08 · Mathematics for ML

**Before the edits** · Evidence, line numbers and recommendations describe the original files. The links open today’s notes. See [changes and manual checks](manual-checks.md).

[Overview](README.md#file-review) · [Findings](findings.md) · [Previous course](07-graph.md) · [Next course](09-llm.md)

36 files reviewed · 36 site articles · 0 vault only · 0 used directly in the two directories

**Decision.** Preserve the seven-step route, three mixed-practice pages and diagram-backed arithmetic. All 32 lessons and mixed sets outside the four indexes contain folded practice. Keep numerical examples usable with pencil and paper.

**Fix the visible marker in 01.04.** The neural-network tip follows the transformation discussion. The website exposes the marker even though the surrounding worked arithmetic renders. Use the existing note callout format. Check that the statement about an eight-feature input and three outputs is still visible.

**Transfer.** A common shift of logits preserves their probabilities. Move from 03.06 to the masked attention example and change only which entries compete. Follow with 03.07 and ask what token loss measures. Keep setup outside this short route.

## Ordered file review

The first column gives review order. File numbers in the links remain unchanged. Each row shows a source line or question to inspect and the result of the applicable checks. A partial route can need another reference even when this file works well. See the [review method](verification.md) for scope.

### Course pages

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 001 | [00.00 - Reading Index](<../../Revision Library/Mathematics for ML/00.00 - Mathematics for ML - Reading Index.md>)<br>Index or route | L9 · Choose a route | 9 linked notes | Label setup as specific to implementation examples and offer a paper-only path into ranking. |

### 01 Linear Algebra

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 002 | [01.00 - Linear Algebra](<../../Revision Library/Mathematics for ML/01 Linear Algebra/01.00 - Mathematics for ML - Linear Algebra.md>)<br>Index or route | L5 · How does a matrix change a vector, and what information can that transformation lose? | 13 linked notes | Retain the entry path. |
| 003 | [01.01 - Vectors - Foundations](<../../Revision Library/Mathematics for ML/01 Linear Algebra/01.01 - Mathematics for ML - Vectors - Foundations.md>)<br>Lesson | L47 · A record has three features but a weight vector has two entries. Can their dot product be computed as defined above? | 1 folded · figure | Retain |
| 004 | [01.02 - Matrix - Basics](<../../Revision Library/Mathematics for ML/01 Linear Algebra/01.02 - Mathematics for ML - Matrix - Basics.md>)<br>Lesson | L64 · Is B=&#91;2 0; 0 2&#93; diagonal, identity, and symmetric? | 1 folded · 2 tables | Retain |
| 005 | [01.03 - Matrix - Operations](<../../Revision Library/Mathematics for ML/01 Linear Algebra/01.03 - Mathematics for ML - Matrix - Operations.md>)<br>Lesson | L121 · Can a 2 × 3 matrix be multiplied by a 3 × 4 matrix? Give the result shape. Can the reverse product be formed? | 1 folded | Retain |
| 006 | [01.04 - Matrices as Transformations](<../../Revision Library/Mathematics for ML/01 Linear Algebra/01.04 - Mathematics for ML - Matrices as Transformations.md>)<br>Lesson | L49 · If A is 3 × 2, what are the input and output dimensions of x ↦ Ax? | 1 folded · figure | Fix L63. The rendered article prints the callout marker literally. |
| 007 | [01.05 - Systems of Linear Equations](<../../Revision Library/Mathematics for ML/01 Linear Algebra/01.05 - Mathematics for ML - Systems of Linear Equations.md>)<br>Lesson | L86 · What does &#91;0 0 &#124; 1&#93; mean after elimination? | 1 folded · 1 table · figure | Retain |
| 008 | [01.06 - Determinants and Their Properties](<../../Revision Library/Mathematics for ML/01 Linear Algebra/01.06 - Mathematics for ML - Determinants and Their Properties.md>)<br>Lesson | L59 · What does determinant zero say about the image of the unit square under a 2 × 2 transformation? | 1 folded · figure | Retain |
| 009 | [01.07 - Inverse Matrices and Singularity](<../../Revision Library/Mathematics for ML/01 Linear Algebra/01.07 - Mathematics for ML - Inverse Matrices and Singularity.md>)<br>Lesson | L57 · What is the inverse of a product AB when both factors are invertible? | 1 folded · figure | Retain |
| 010 | [01.08 - Linear Independence and Rank](<../../Revision Library/Mathematics for ML/01 Linear Algebra/01.08 - Mathematics for ML - Linear Independence and Rank.md>)<br>Lesson | L56 · If a 5 × 3 matrix has rank 3, what is its nullity? | 1 folded · figure | Retain |
| 011 | [01.09 - Eigenvalues and Eigenvectors](<../../Revision Library/Mathematics for ML/01 Linear Algebra/01.09 - Mathematics for ML - Eigenvalues and Eigenvectors.md>)<br>Lesson | L48 · Is &#91;0;0&#93; an eigenvector of D? | 1 folded · figure | Retain |
| 012 | [01.10 - Symmetric and Positive Semidefinite Matrices](<../../Revision Library/Mathematics for ML/01 Linear Algebra/01.10 - Mathematics for ML - Symmetric and Positive Semidefinite Matrices.md>)<br>Lesson | L56 · Classify diag(2,0): symmetric, PSD, and/or PD? | 1 folded · figure | Retain |
| 013 | [01.11 - Singular Value Decomposition](<../../Revision Library/Mathematics for ML/01 Linear Algebra/01.11 - Mathematics for ML - Singular Value Decomposition.md>)<br>Lesson | L50 · Image example: what is kept and lost? | 1 folded · figure | Retain |
| 014 | [01.99 - Linear Algebra - Mixed Practice](<../../Revision Library/Mathematics for ML/01 Linear Algebra/01.99 - Mathematics for ML - Linear Algebra - Mixed Practice.md>)<br>Mixed practice | L24 · P is 2 × 3, Q is 3 × 4. What is the shape of (PQ)ᵀ, and how can it be written using Pᵀ and Qᵀ? | 1 folded · 1 table | Retain |

### 02 Calculus and Optimization

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 015 | [02.00 - Calculus and Optimization](<../../Revision Library/Mathematics for ML/02 Calculus and Optimization/02.00 - Mathematics for ML - Calculus and Optimization.md>)<br>Index or route | L13 · Step 04 · From a curve to a local change | 12 linked notes | Retain the entry path. |
| 016 | [02.01 - Functions and graphs](<../../Revision Library/Mathematics for ML/02 Calculus and Optimization/02.01 - Mathematics for ML - Functions and graphs.md>)<br>Lesson | L41 · A fare is 3x + 4. What changes if the base fare doubles? | 1 folded · 1 table | Retain |
| 017 | [02.02 - Derivatives](<../../Revision Library/Mathematics for ML/02 Calculus and Optimization/02.02 - Mathematics for ML - Derivatives.md>)<br>Lesson | L49 · Approximate 2.05² using that slope. What is missing? | 1 folded · 1 table · figure · python | Retain |
| 018 | [02.03 - Derivative rules](<../../Revision Library/Mathematics for ML/02 Calculus and Optimization/02.03 - Mathematics for ML - Derivative rules.md>)<br>Lesson | L42 · Why does multiplying the two derivatives fail for x × x? | 1 folded · 1 table | Retain |
| 019 | [02.04 - Chain rule](<../../Revision Library/Mathematics for ML/02 Calculus and Optimization/02.04 - Mathematics for ML - Chain rule.md>)<br>Lesson | L39 · If the residual changes from −3 to +3 at the same distance, what changes? | 1 folded · 1 table | Retain |
| 020 | [02.05 - Partial derivatives and gradients](<../../Revision Library/Mathematics for ML/02 Calculus and Optimization/02.05 - Mathematics for ML - Partial derivatives and gradients.md>)<br>Lesson | L34 · Does a zero gradient always prove a minimum? | 1 folded · 1 table | Retain |
| 021 | [02.06 - Computation graphs](<../../Revision Library/Mathematics for ML/02 Calculus and Optimization/02.06 - Mathematics for ML - Computation graphs.md>)<br>Lesson | L41 · If x is fixed data, must an optimizer update it when dz/dx exists? | 1 folded · 1 table | Retain |
| 022 | [02.07 - Vector derivatives](<../../Revision Library/Mathematics for ML/02 Calculus and Optimization/02.07 - Mathematics for ML - Vector derivatives.md>)<br>Lesson | L41 · If X is 5 × 4 and W is 4 × 3, what shapes do the three parameter and input gradients have? | 1 folded · 1 table | Retain |
| 023 | [02.08 - Gradient descent](<../../Revision Library/Mathematics for ML/02 Calculus and Optimization/02.08 - Mathematics for ML - Gradient descent.md>)<br>Lesson | L46 · At learning rate 1.5, can the signed error w − 2 change sign while the loss keeps falling? | 1 folded · 1 table | Retain |
| 024 | [02.09 - Gradient checking](<../../Revision Library/Mathematics for ML/02 Calculus and Optimization/02.09 - Mathematics for ML - Gradient checking.md>)<br>Lesson | L62 · Why keep the same random choices when comparing the two loss values? | 1 folded · python | Retain |
| 025 | [02.99 - Calculus and Optimization - Mixed Practice](<../../Revision Library/Mathematics for ML/02 Calculus and Optimization/02.99 - Mathematics for ML - Calculus and Optimization - Mixed Practice.md>)<br>Mixed practice | L9 · For x = 2, y = 5, w = 1 and b = 0, use half the squared error. Calculate the prediction, loss, both gradients and one update at… | 2 folded · 1 table | Retain |

### 03 Probability and Statistics

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 026 | [03.00 - Probability and Statistics](<../../Revision Library/Mathematics for ML/03 Probability and Statistics/03.00 - Mathematics for ML - Probability and Statistics.md>)<br>Index or route | L13 · Step 06 · Counting and uncertainty | 12 linked notes | Retain the entry path. |
| 027 | [03.01 - Events and probability](<../../Revision Library/Mathematics for ML/03 Probability and Statistics/03.01 - Mathematics for ML - Events and probability.md>)<br>Lesson | L5 · What exactly is being sampled? | 1 folded · 2 tables | Retain |
| 028 | [03.02 - Conditional probability](<../../Revision Library/Mathematics for ML/03 Probability and Statistics/03.02 - Mathematics for ML - Conditional probability.md>)<br>Lesson | L43 · If 20 queries contain a typo in total, what fraction of those came from mobile? | 1 folded · 1 table | Retain |
| 029 | [03.03 - Random variables and distributions](<../../Revision Library/Mathematics for ML/03 Probability and Statistics/03.03 - Mathematics for ML - Random variables and distributions.md>)<br>Lesson | L41 · What is the expected number of rejections among 50 suggestions when acceptance probability is 0.7? | 1 folded · 1 table | Retain |
| 030 | [03.04 - Statistics for tensors](<../../Revision Library/Mathematics for ML/03 Probability and Statistics/03.04 - Mathematics for ML - Statistics for tensors.md>)<br>Lesson | L23 · What if features move together? | 1 folded · 1 table · python | Retain |
| 031 | [03.05 - Estimation and generalization](<../../Revision Library/Mathematics for ML/03 Probability and Statistics/03.05 - Mathematics for ML - Estimation and generalization.md>)<br>Lesson | L5 · What should a held-out score predict? | 1 folded · 2 tables | Retain |
| 032 | [03.06 - Logits and softmax](<../../Revision Library/Mathematics for ML/03 Probability and Statistics/03.06 - Mathematics for ML - Logits and softmax.md>)<br>Lesson | L48 · Can adding a constant to just one candidate change the winner? | 1 folded · python | Connect the stable softmax calculation to the masked attention example in GENAI-009. |
| 033 | [03.07 - Likelihood and log loss](<../../Revision Library/Mathematics for ML/03 Probability and Statistics/03.07 - Mathematics for ML - Likelihood and log loss.md>)<br>Lesson | L42 · Does the probability of a three-character prefix include stopping after it? | 1 folded · 1 table | Connect one token loss to a model comparison with the same vocabulary. |
| 034 | [03.08 - Entropy and cross-entropy](<../../Revision Library/Mathematics for ML/03 Probability and Statistics/03.08 - Mathematics for ML - Entropy and cross-entropy.md>)<br>Lesson | L47 · What is the entropy of a certain outcome? | 1 folded · 1 table | Retain |
| 035 | [03.09 - Perplexity and baselines](<../../Revision Library/Mathematics for ML/03 Probability and Statistics/03.09 - Mathematics for ML - Perplexity and baselines.md>)<br>Lesson | L56 · What is perplexity for a uniform vocabulary of 100 symbols? | 1 folded · 1 table · figure · python | Retain |
| 036 | [03.99 - Probability and Statistics - Mixed Practice](<../../Revision Library/Mathematics for ML/03 Probability and Statistics/03.99 - Mathematics for ML - Probability and Statistics - Mixed Practice.md>)<br>Mixed practice | L13 · Assume two possible next tokens. Two models pick the same next token with probabilities 0.51 and 0.99. Compare their losses when… | 2 folded | Retain |
