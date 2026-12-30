# GenAI and LLM fundamentals · Evaluation and reliability

[GenAI and LLM fundamentals interview index](<00 - GenAI and LLM fundamentals Interview Index.md>)

[Rank 5 · GENAI-038](#genai-038) · [Rank 11 · GENAI-039](#genai-039) · [Rank 24 · GENAI-040](#genai-040) · [Rank 33 · GENAI-041](#genai-041) · [Rank 39 · GENAI-042](#genai-042) · [Rank 45 · GENAI-043](#genai-043) · [Rank 50 · GENAI-044](#genai-044)

## GENAI-038

The assistant says 30 days when the current policy says 14. Is this a hallucination? How would you locate the failure?

*Rank 5 · Evaluation and reliability · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d call it an incorrect answer and first check what the system actually showed the model. An answer can faithfully repeat stale evidence. I’d confirm which policy applies to this purchase, trace the selected document version, inspect the final context after truncation and compare the raw output with what the customer saw. If the only applicable evidence clearly says 14 and the model invents 30, that’s an unsupported generation.

> [!example]- Reasoning and worked example
>
> Replay the case with a fixed purchase date. If the index returned yesterday’s 30-day policy, fix freshness and rerun. If retrieval returned 14 but the prompt builder dropped that paragraph, fix context selection. If the raw reply said 14 and the UI showed 30, inspect the response cache. Test purchases on each side of the policy change.
>
> “Section 9 allows 30 days” adds a second claim. If the applicable document ends at section 6 and contains only a 14-day rule, flag both the invented citation and the unsupported duration. A real earlier section with a 30-day rule instead calls for a version check.

> [!question]- Interviewer follow-ups
>
> **What if 30 was correct on the purchase date?** Apply the business rule for grandfathered orders before grading.
>
> **Would lower temperature fix it?** It can repeatedly select the same wrong continuation.
>
> **What would you monitor?** Track applicable evidence present in context separately from answer agreement with that evidence.

> [!hint]- Quick revision
>
> Check applicability → retrieval → assembled prompt → generation → delivery.
>
> **Search terms** · hallucination, faithfulness, stale context, regression testing
>
> [Reference](https://arxiv.org/abs/2309.15217)
>
> [Related question GENAI-025](<05 - GenAI and LLM fundamentals Prompting and application design.md#genai-025>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)

## GENAI-039

How would you evaluate a support assistant before replacing the current model? What would block release despite better average scores?

*Rank 11 · Evaluation and reliability · Design · Hard*

> [!success]- Interview answer
>
> I’d compare both models on the same frozen tickets with the same evidence and tools. I’d define success per task, including when to ask for clarification, then blind reviewers to which model produced each answer. I’d separate factual accuracy, successful resolution, latency and cost. I’d set release criteria for high-impact mistakes and inspect disagreements by language and ticket type before a limited rollout.

> [!example]- Reasoning and worked example
>
> On 200 cases the candidate fixes 16 failures and breaks 6 previously correct answers. That adds five percentage points overall. If four regressions are invented refund commitments among 20 refund cases and no refund cases improved, that slice fell 20 points. I’d block rollout, reproduce those four cases and add regression tests.

> [!question]- Interviewer follow-ups
>
> **Why pair tickets?** It exposes exactly which wins and losses the average hides.
>
> **What if only two rare cases exist?** Add targeted cases and report the small sample separately from traffic-weighted quality.
>
> **Can an LLM grade replies?** Calibrate it against blinded human judgments and manually inspect high-impact disagreements.

> [!hint]- Quick revision
>
> Pair examples, inspect changed outcomes, gate critical slices, monitor rollout.
>
> **Search terms** · paired evaluation, release criteria, regression, rubric
>
> [Reference](https://arxiv.org/abs/2211.09110)
>
> [Related question GENAI-038](<07 - GenAI and LLM fundamentals Evaluation and reliability.md#genai-038>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)

## GENAI-040

An answer cites a real document, but the cited passage does not support the claim. How would you check grounding and citation quality?

*Rank 24 · Evaluation and reliability · Debug · Medium*

> [!success]- Interview answer
>
> I’d split the response into checkable claims and map each to the exact cited passage and version. For each claim I’d check whether the passage supports it, contradicts it or leaves it unresolved. Citation precision asks how many supplied citations actually support their assigned claims. Coverage asks how many claims requiring evidence have support. A real document can still be irrelevant or apply to another customer group.

> [!example]- Reasoning and worked example
>
> The reply says returns are free, allowed for 14 days and processed in two days. It cites the same paragraph twice, once for price and once for the deadline. The paragraph only says “Return within 14 days.” One of two citation links supports its claim. Only one of three claims has support. Remove or qualify the other two.

> [!question]- Interviewer follow-ups
>
> **What if two passages are needed?** Evaluate their combined evidence for the claim and check that each contributes.
>
> **Can a grounded answer be outdated?** Yes. Check version and effective date separately.
>
> **What if automated graders disagree?** Have reviewers label the disputed claim and evidence, then refine the rubric.

> [!hint]- Quick revision
>
> Resolve the passage, test claim support, count unsupported claims and check applicability.
>
> **Search terms** · citation precision, coverage, entailment, attribution
>
> [Reference](https://arxiv.org/abs/2305.14627)
>
> [Related question GENAI-038](<07 - GenAI and LLM fundamentals Evaluation and reliability.md#genai-038>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)

## GENAI-041

When would you use exact match, field-level F1, human review or an LLM judge? How would you validate a judge?

*Rank 33 · Evaluation and reliability · Compare · Hard*

> [!success]- Interview answer
>
> Use exact match for one canonical label or normalized ID. For extraction I’d compare predicted field-value pairs with a gold set and use F1 to combine precision and recall, reporting critical fields separately. For open-ended explanations I’d give humans a rubric with examples. A model judge can expand coverage once it agrees reliably with independent reviewers on the errors that matter.

> [!example]- Reasoning and worked example
>
> An extractor returns four pairs, three correct, against five required pairs. Precision is 3/4, recall is 3/5 and F1 is 6/9. A wrong invoice total could still block release. For a judge comparing two explanations, swap presentation order and check whether the winner changes when the text stays the same.

> [!question]- Interviewer follow-ups
>
> **Why normalize values?** Equivalent dates can use different formats. Preserve distinctions such as currency.
>
> **What if reviewers disagree?** Adjudicate ambiguous examples and revise the rubric before measuring judge agreement.
>
> **What would you track beyond agreement?** Count dangerous answers the judge accepts and break those misses down by task.

> [!hint]- Quick revision
>
> Match metric to output, isolate costly errors, calibrate the grader.
>
> **Search terms** · field F1, human evaluation, judge bias
>
> [Reference](https://arxiv.org/abs/2306.05685)
>
> [Related question GENAI-039](<07 - GenAI and LLM fundamentals Evaluation and reliability.md#genai-039>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)

## GENAI-042

A model reports 95 percent confidence on wrong answers. What would calibrated confidence mean and how would you choose when to abstain?

*Rank 39 · Evaluation and reliability · Diagnose · Hard*

> [!success]- Interview answer
>
> Calibration is a property of a collection of predictions. Among comparable answers assigned 95% confidence, roughly 95% should be correct. One wrong answer is compatible with that claim. I’d score labeled examples by confidence band and task, compare observed accuracy with reported confidence and choose an abstention threshold by balancing the cost of accepted mistakes against review capacity.

> [!example]- Reasoning and worked example
>
> Of 200 answers scored around 0.95, only 160 are correct. Accuracy is 80%, a 15 percentage point gap. If an accepted mistake costs 20 units and reliable review costs two, automatic acceptance is cheaper only when estimated error probability is below 10%. This group fails that rule despite the displayed score.

> [!question]- Interviewer follow-ups
>
> **Can I use a token probability?** A likely token need not imply a correct complete answer.
>
> **Where should calibration be fitted?** On separate development data, then verified on untouched cases.
>
> **Why measure coverage too?** Abstaining on nearly everything can make accepted answers look excellent while serving very few users.

> [!hint]- Quick revision
>
> Compare confidence with observed frequency. Report risk and coverage together.
>
> **Search terms** · calibration, selective prediction, abstention threshold
>
> [Reference](https://arxiv.org/abs/1706.04599)
>
> [Related question GENAI-048](<08 - GenAI and LLM fundamentals Inference and cost.md#genai-048>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)

## GENAI-043

An offline benchmark improves but customer escalations increase. How would you diagnose the mismatch and roll back safely?

*Rank 45 · Evaluation and reliability · Design · Hard*

> [!success]- Interview answer
>
> I’d verify escalation rates per eligible session and check whether the definition or traffic mix changed. Compare the candidate with a concurrent control by language, intent and release version. If a critical regression crosses the agreed limit, route affected traffic back to the known-good configuration and verify recovery. Then reproduce failed conversations and update the offline benchmark to capture the missing behavior.

> [!example]- Reasoning and worked example
>
> A candidate improves FAQ wording but loses an order reference during multi-turn returns. Returns represent 5% of benchmark cases and 40% of live sessions. Compare escalation rates within returns, replay complete conversations against both versions and add a test for preserving the reference through a correction.

> [!question]- Interviewer follow-ups
>
> **Why roll back the configuration?** Model, prompt, tools and retrieval settings can depend on each other.
>
> **Are fewer escalations always better?** No. Required handoffs should be measured separately from avoidable failures.
>
> **How would you reintroduce the fix?** Use a small controlled rollout with slice-level stop criteria and monitor actual resolutions.

> [!hint]- Quick revision
>
> Check denominators and mix, contain harm, replay the gap and verify recovery.
>
> **Search terms** · offline-online mismatch, canary, rollback, escalation
>
> [Reference](https://arxiv.org/abs/2211.09110)
>
> [Related question GENAI-039](<07 - GenAI and LLM fundamentals Evaluation and reliability.md#genai-039>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)

## GENAI-044

A provider silently changes model behavior. What would you log and replay to separate a prompt regression from a model change without retaining sensitive text?

*Rank 50 · Evaluation and reliability · Design · Hard*

> [!success]- Interview answer
>
> I’d record application and prompt-template versions, provider model identifiers when available, decoding settings, tool and retrieval versions, token counts and outcome categories. Keep raw customer prompts and responses out of routine telemetry. Maintain a synthetic replay suite with known expected behavior. Where both models remain accessible, cross old and new templates with old and new model versions while holding other inputs fixed.

> [!example]- Reasoning and worked example
>
> A synthetic cancellation ticket passes 19 of 20 trials with either template on the old model. On the new model the old template passes 18 times but the new one passes only 9. That suggests an interaction. Revert the template if it restores acceptable outcomes, then expand the sample before attributing cause.

> [!question]- Interviewer follow-ups
>
> **What if the old provider version is unavailable?** Compare prior synthetic run records and replay both templates now. State that model attribution remains uncertain.
>
> **Why not hash raw customer messages for replay?** A hash cannot reconstruct the case and predictable inputs may still be identifiable.
>
> **How do you detect silent changes?** Run scheduled synthetic probes and alert on sustained changes in task outcomes across repeated trials.

> [!hint]- Quick revision
>
> Version the components, replay synthetic cases, separate interactions and state uncertainty.
>
> **Search terms** · model drift, regression replay, privacy, observability
>
> [Reference](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html)
>
> [Related question GENAI-043](<07 - GenAI and LLM fundamentals Evaluation and reliability.md#genai-043>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)
