# GenAI and LLM fundamentals · ML foundations

[GenAI and LLM fundamentals interview index](<00 - GenAI and LLM fundamentals Interview Index.md>)

[Rank 15 · GENAI-031](#genai-031) · [Rank 17 · GENAI-032](#genai-032) · [Rank 20 · GENAI-033](#genai-033) · [Rank 26 · GENAI-034](#genai-034) · [Rank 31 · GENAI-035](#genai-035) · [Rank 38 · GENAI-036](#genai-036) · [Rank 43 · GENAI-037](#genai-037)

## GENAI-031

When would you choose rules, a supervised classifier, unsupervised learning or an LLM for routing support tickets?

*Rank 15 · ML foundations · Compare · Easy*

> [!success]- Interview answer
>
> I’d start with the routing decision and the cost of sending a ticket to the wrong team. Rules handle explicit signals like a dedicated form. With reliable historical labels, I’d train a supervised classifier using features such as text and product area to predict the destination. Unsupervised clustering can reveal emerging themes without predefined labels. An LLM can interpret varied descriptions using a short taxonomy when examples are scarce. I’d compare each against a cheap baseline on the same tickets.

> [!example]- Reasoning and worked example
>
> Route an explicit cancellation form directly. For “charged twice after renewal”, compare a keyword rule, a classifier trained on resolved queues and a prompted model restricted to allowed queues. If similar tickets repeatedly fall into an unknown cluster, ask support staff to name it before creating a route.

> [!question]- Interviewer follow-ups
>
> **Is the original queue a good label?** It may encode earlier routing errors. Check transfers and final ownership.
>
> **Why not deploy cluster IDs?** Similar language can cross team boundaries and cluster IDs can change after retraining.
>
> **What if two teams are plausible?** Ask a discriminating question or abstain and measure the resulting review workload.

> [!hint]- Quick revision
>
> Rules use explicit signals, supervision needs labels, clustering discovers groups, an LLM can follow a taxonomy.
>
> **Search terms** · classification, clustering, features, labels, routing baseline
>
> [Reference](https://developers.google.com/machine-learning/intro-to-ml/what-is-ml)
>
> [Related question GENAI-039](<07 - GenAI and LLM fundamentals Evaluation and reliability.md#genai-039>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)

## GENAI-032

A spam filter flags 50 messages. Forty are spam and it misses 10 more. What are precision and recall? Which would you prioritize?

*Rank 17 · ML foundations · Calculate · Easy*

> [!success]- Interview answer
>
> Forty flagged messages are true positives and the remaining ten are false positives. Ten missed spam messages are false negatives. Precision asks how many flags were justified, so it’s 40 out of 50. Recall asks how much actual spam we caught, also 40 out of 50. Both are 80% here. I’d prioritize precision for permanent removal and consider higher recall for a reversible review queue.

> [!example]- Reasoning and worked example
>
> Lower the threshold and suppose we catch five additional spam messages but flag 15 more legitimate ones. Now precision is 45/70, about 64%, and recall is 45/50, or 90%. Whether this is worth it depends on the cost of those 15 interruptions versus five fewer missed messages.

> [!question]- Interviewer follow-ups
>
> **Can you give accuracy?** We lack the number of legitimate messages correctly left alone.
>
> **Why did the original metrics match?** False positives equaled false negatives, so the denominators matched.
>
> **What would you measure after launch?** Sample unflagged messages too, or missed spam will be invisible to the review team.

> [!hint]- Quick revision
>
> Precision divides by predicted positives. Recall divides by actual positives.
>
> **Search terms** · confusion matrix, threshold, false positives, recall
>
> [Reference](https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall)
>
> [Related question GENAI-031](<06 - GenAI and LLM fundamentals ML foundations.md#genai-031>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)

## GENAI-033

How would you split historical tickets into training, validation and test data if repeated customer threads can leak across sets?

*Rank 20 · ML foundations · Design · Medium*

> [!success]- Interview answer
>
> I’d first define whether we’re predicting future tickets from existing customers or generalizing to new customers. For future tickets I’d split chronologically, keep a conversation together and exclude threads spanning a cutoff from the clean benchmark. I’d fit preprocessing on training data, use validation to choose settings and open the final test only after freezing those choices. For unseen customers I’d also keep customer IDs disjoint.

> [!example]- Reasoning and worked example
>
> Train on January through March, validate on April and test on May. A March 31 complaint quoted again on April 2 could leak the answer across partitions. Quarantine that thread and count how many cases this removes. If long-running tickets are common, evaluate them separately using only information available at prediction time.

> [!question]- Interviewer follow-ups
>
> **What if the final owner is present in the features?** Remove it. A future outcome can be a label but cannot be an input at arrival.
>
> **Does grouping by thread catch copied tickets?** No. Check duplicate text and related case IDs across splits.
>
> **What if I keep tuning after seeing May results?** May has become development data. Reserve a fresh later period for final evaluation.

> [!hint]- Quick revision
>
> Match deployment time, isolate related examples, fit on train, tune on validation, test once.
>
> **Search terms** · data leakage, grouped split, temporal holdout, evaluation
>
> [Reference](https://scikit-learn.org/stable/common_pitfalls.html)
>
> [Related question GENAI-031](<06 - GenAI and LLM fundamentals ML foundations.md#genai-031>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)

## GENAI-034

Training loss keeps falling while validation loss rises. Is the model improving? How do you distinguish overfitting from a bad split?

*Rank 26 · ML foundations · Diagnose · Medium*

> [!success]- Interview answer
>
> The model is fitting the training examples better. The widening gap suggests overfitting if both losses measure the same objective on representative examples. I’d check preprocessing, timestamps, duplicated threads, label quality and the mix of cases in each split. Then I’d compare checkpoints on consistent validation slices. If performance worsens across comparable slices, I’d restore an earlier checkpoint and try early stopping or regularization.

> [!example]- Reasoning and worked example
>
> Training loss falls from 0.6 to 0.2 while validation drops from 0.7 to 0.5 then rises to 0.8. Keep the checkpoint at 0.5 for comparison. If only a new language deteriorates, inspect training coverage and labels for that language before assuming more regularization will help.

> [!question]- Interviewer follow-ups
>
> **Should we reshuffle away a time shift?** Preserve it if it represents deployment. Use a matched split as a diagnostic.
>
> **Why check evaluation mode?** Dropout during evaluation can add avoidable noise.
>
> **Can the test set choose the checkpoint?** Use validation for selection and reserve test data for final reporting.

> [!hint]- Quick revision
>
> Compare like losses, inspect slices, select on validation.
>
> **Search terms** · overfitting, early stopping, distribution shift
>
> [Reference](https://developers.google.com/machine-learning/crash-course/overfitting/overfitting)
>
> [Related question GENAI-033](<06 - GenAI and LLM fundamentals ML foundations.md#genai-033>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)

## GENAI-035

Explain weights, gradients and learning rate using a one-feature model. What does backpropagation actually compute?

*Rank 31 · ML foundations · Explain · Medium*

> [!success]- Interview answer
>
> A weight controls how an input influences a prediction. The gradient tells us how the loss changes locally as we change that weight. Backpropagation applies the chain rule backward through the computation to obtain those derivatives. An optimizer then uses them to update parameters. With plain gradient descent, the learning rate scales the step we take opposite the gradient.

> [!example]- Reasoning and worked example
>
> Let prediction equal w times x, with x = 2, w = 1 and target 6. Prediction is 2. Half the squared error is 8. Its derivative with respect to w is (2 − 6) × 2 = −8. At learning rate 0.1 the new weight is 1.8, prediction is 3.6 and loss falls to 2.88.

> [!question]- Interviewer follow-ups
>
> **Why half the squared error?** It cancels the factor of two in the derivative.
>
> **What if the rate is one?** The weight jumps to 9, prediction to 18 and loss to 72.
>
> **Does backpropagation select the rate?** It computes gradients. The optimizer and its configuration determine the step.

> [!hint]- Quick revision
>
> Forward prediction, scalar loss, backward derivatives, optimizer update.
>
> **Search terms** · chain rule, backpropagation, gradient descent
>
> [Reference](https://developers.google.com/machine-learning/crash-course/linear-regression/gradient-descent)
>
> [Related question GENAI-016](<03 - GenAI and LLM fundamentals Training and adaptation.md#genai-016>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)

## GENAI-036

Why stack nonlinear neural network layers? What would two linear layers without an activation learn?

*Rank 38 · ML foundations · Explain · Medium*

> [!success]- Interview answer
>
> Stacking linear transformations still yields a single linear transformation. Including biases makes the composition affine, which can still be collapsed into one affine layer. Nonlinear activations let intermediate features respond differently in different input regions. Depth can then build complex functions by composing simpler ones. A narrow linear bottleneck may restrict the result even further by limiting rank.

> [!example]- Reasoning and worked example
>
> Suppose layer one outputs 2x + 1 and layer two computes three times its input minus four. The result is 6x − 1. Insert a ReLU after layer one, which clips negative values to zero. Now the result is −4 for x at or below −0.5 and 6x − 1 above it. One straight line cannot fit both pieces.

> [!question]- Interviewer follow-ups
>
> **What changes for matrices?** Multiply the two weight matrices in application order and combine the biases.
>
> **Could a linear layer still be useful?** Yes, for projection or a final score over learned features.
>
> **Where does a transformer use nonlinearity?** Its feed-forward activation and attention softmax both introduce nonlinear behavior.

> [!hint]- Quick revision
>
> Compose two affine maps, then insert a threshold and compare slopes.
>
> **Search terms** · activation, ReLU, affine map, nonlinear features
>
> [Reference](https://developers.google.com/machine-learning/crash-course/neural-networks/activation-functions)
>
> [Related question GENAI-008](<02 - GenAI and LLM fundamentals Embeddings and attention.md#genai-008>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)

## GENAI-037

A model has 99 percent accuracy on a dataset with 1 percent fraud. How would you compare it against a trivial baseline and choose a threshold?

*Rank 43 · ML foundations · Compare · Medium*

> [!success]- Interview answer
>
> If only one percent of cases are fraud, predicting legitimate every time already gives 99% accuracy and catches no fraud. I’d inspect actual counts and compare precision and recall across thresholds at deployment prevalence. I’d choose a threshold using the costs of missed fraud and unnecessary review, subject to queue capacity, then evaluate on a later time period with mature labels.

> [!example]- Reasoning and worked example
>
> Among 10,000 cases, 100 are fraud. At 99% accuracy the 100 mistakes could be 100 misses or 50 misses and 50 false alarms. Now evaluate a different operating point. This detector catches 80 and incorrectly flags 120 legitimate cases. It misses 20, so accuracy is 98.6%, precision is 40% and recall is 80%. At one unit per review and 30 per missed fraud, perfect review of 200 flags plus 20 misses costs 800 versus 3,000 for the trivial baseline.

> [!question]- Interviewer follow-ups
>
> **What if reviewers can handle only 100 cases?** Measure fraud caught among the top 100 and account for the unreviewed remainder.
>
> **Why use later data?** Fraud patterns change and labels may arrive after a dispute window.
>
> **Why might precision fall after deployment?** Lower fraud prevalence can increase the share of false alarms even at unchanged class-specific error rates.

> [!hint]- Quick revision
>
> Establish the majority baseline, count errors, optimize cost under capacity.
>
> **Search terms** · class imbalance, precision recall, threshold selection
>
> [Reference](https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall)
>
> [Related question GENAI-032](<06 - GenAI and LLM fundamentals ML foundations.md#genai-032>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)
