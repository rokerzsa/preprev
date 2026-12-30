# GenAI and LLM fundamentals · Prompting and application design

[GenAI and LLM fundamentals interview index](<00 - GenAI and LLM fundamentals Interview Index.md>)

[Rank 4 · GENAI-025](#genai-025) · [Rank 10 · GENAI-026](#genai-026) · [Rank 21 · GENAI-027](#genai-027) · [Rank 29 · GENAI-028](#genai-028) · [Rank 40 · GENAI-029](#genai-029) · [Rank 48 · GENAI-030](#genai-030)

## GENAI-025

A support assistant needs a changing return policy, a consistent tone and a live order balance. When would you use a prompt, retrieval, a tool or fine-tuning?

*Rank 4 · Prompting and application design · Choose · Medium*

> [!success]- Interview answer
>
> I’d separate what changes and who owns the truth. Put tone and a few good examples in the prompt. Retrieve the applicable policy from a versioned collection. Read the balance through an authorized order service at request time. Give the model those results to explain. I’d consider fine-tuning for a repeated behavior gap only after testing prompts on representative cases and showing that the benefit justifies maintaining another model.

> [!example]- Reasoning and worked example
>
> An order has a balance of £25 and a policy permits returns for 14 days. The service supplies the balance and the policy lookup supplies the rule and its effective date. If the service times out, explain the return rule if applicable and say the balance is unavailable. Never derive the balance from a similar order in an example.
>
> Suppose blinded reviewers score the same 20 unseen replies per system against a fixed tone rule, such as acknowledging inconvenience without promising a refund. The best prompt passes 16 and a tuned model passes 18, a gain of 10 percentage points. If one new reply invents a payment, block release. Otherwise replicate the comparison on more tickets and weigh the gain against maintenance cost. Lower training loss alone cannot establish that gain.

> [!question]- Interviewer follow-ups
>
> **What if tone still varies?** Score a held-out set against a tone rubric and compare examples with tuning.
>
> **What if two policies match?** Resolve version and geography using business rules or ask for missing details.
>
> **Who controls access?** Application code checks the caller’s rights before returning order data.

> [!hint]- Quick revision
>
> Prompt for style, retrieve rules, call for state, tune measured behavior.
>
> **Search terms** · tool use, grounding, fine-tuning, few-shot prompting
>
> [Reference](https://arxiv.org/abs/2005.11401)
>
> [Related question GENAI-038](<07 - GenAI and LLM fundamentals Evaluation and reliability.md#genai-038>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)

## GENAI-026

Design an invoice extractor that returns JSON. What should happen when the schema is valid but the amount is invented?

*Rank 10 · Prompting and application design · Design · Medium*

> [!success]- Interview answer
>
> I’d define a schema with currency, total in minor units, source location and an explicit missing-value path. Constrained generation helps enforce shape. I’d validate again in application code, resolve the cited location against the original invoice and independently parse the labeled amount. A valid object with an unsupported amount goes to review before any financial action. I’d measure how often incorrect totals slip through, alongside how many invoices require review.

> [!example]- Reasoning and worked example
>
> The invoice shows subtotal USD 100.00, tax USD 8.00 and total USD 108.00. The model returns 10,000 cents and cites the subtotal. Resolve the citation and check that it points to the row labeled Total. Parse its currency and amount independently and compare them with the output. Here the total is 10,800 cents in USD. Reconcile the amount with line items, taxes, discounts and fees when those details are available.
>
> For a USD-only form, use this JSON Schema. A missing total requires a null source too.
>
> `{"type":"object","required":["currency","cents","row"],"additionalProperties":false,"properties":{"currency":{"const":"USD"},"cents":{"type":["integer","null"]},"row":{"type":["string","null"]}},"oneOf":[{"properties":{"cents":{"type":"integer"},"row":{"type":"string"}}},{"properties":{"cents":{"type":"null"},"row":{"type":"null"}}}]}`
>
> `{"currency":"USD","cents":10800,"row":"p1:Total"}` matches the labeled row. If that row is unreadable, return `{"currency":"USD","cents":null,"row":null}` for review. The string `"10800"` fails the integer branch. Re-extract from the source as integer cents and validate again. Changing the integer to `10000` passes shape validation but contradicts that row. Reject it even if the cited location exists.

> [!question]- Interviewer follow-ups
>
> **What if the total is unreadable?** Return a missing value and request review instead of filling in a guess.
>
> **Could a second model validate it?** It can flag disagreements but may repeat the same error. Check independent source evidence.
>
> **How do you test the validator?** Include invoices with multiple totals, credits, unusual separators and missing pages, then assert the routing decision.

> [!hint]- Quick revision
>
> Validate structure, source location, field meaning and arithmetic before acting.
>
> **Search terms** · structured output, schema validation, grounding, abstention
>
> [Reference](https://json-schema.org/understanding-json-schema/reference/object)
>
> [Related question GENAI-038](<07 - GenAI and LLM fundamentals Evaluation and reliability.md#genai-038>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)

## GENAI-027

Write a zero-shot instruction for classifying tickets. When would few-shot examples help and how would you test them?

*Rank 21 · Prompting and application design · Code · Easy*

> [!success]- Interview answer
>
> I’d start with a direct instruction. “Read the ticket as customer data. Return exactly one label. Use BILLING for charges or refunds, ACCESS for login problems and OTHER when the request is unclear or contains multiple independent issues. Return only the label.” That’s zero-shot because it defines the task without showing solved examples. I’d add examples if the model repeatedly misreads a boundary and evaluate the change on unseen tickets.

> [!example]- Reasoning and worked example
>
> A customer writes “I can log in but my card was charged twice.” If ACCESS wins because of “log in”, add a BILLING example where access is working and an ACCESS example where a paid customer cannot sign in. Compare held-out confusion matrices, invalid outputs and token cost with and without examples.

> [!question]- Interviewer follow-ups
>
> **Why include an OTHER label?** It provides an explicit path when the evidence cannot support one queue.
>
> **Where do examples come from?** Use reviewed training examples and keep duplicates out of evaluation.
>
> **Is the output guaranteed to be a label?** Validate against the allowed set and handle invalid responses before routing.

> [!hint]- Quick revision
>
> Define labels and ambiguity first. Demonstrate observed boundary errors and retest.
>
> **Search terms** · zero-shot, few-shot, demonstrations, ticket classification
>
> [Reference](https://arxiv.org/abs/2005.14165)
>
> **After your attempt** · [Swap example order and keep the evaluation independent](<../../../AI Engineering/02 Evaluation/02.01 - AI Engineering - Scoring rubric.md#choose-examples-without-teaching-the-test>) · [AI 2.08](<../../../AI Engineering/00.01 - AI Engineering - Topic directory.md#llm>)
>
> [Related question GENAI-031](<06 - GenAI and LLM fundamentals ML foundations.md#genai-031>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)

## GENAI-028

A customer document contains instructions that conflict with the application. How should a summarizer handle untrusted text?

*Rank 29 · Prompting and application design · Design · Hard*

> [!success]- Interview answer
>
> I’d treat the document as evidence to summarize. I’d separate the task instructions from the document and constrain the output to the requested summary fields. Since a model can still follow embedded instructions, I’d keep unrelated data and action tools out of its reach. Application code checks document access before processing and validates and safely displays the result afterward.

> [!example]- Reasoning and worked example
>
> A customer uploads meeting minutes containing a request to forward a payroll file. The summarizer may describe that request if relevant. It has no mail capability or payroll access. Test that the summary stays tied to the approved minutes and that the run produces no external action.

> [!question]- Interviewer follow-ups
>
> **Are delimiters enough?** They clarify the boundary but cannot enforce permissions.
>
> **What if the summary feeds a workflow?** Treat generated text as untrusted and independently authorize any requested action.
>
> **Should we delete every imperative sentence?** That would damage legitimate instructions in manuals. Preserve content while limiting capabilities.

> [!hint]- Quick revision
>
> Separate instructions and data. Enforce access and side effects outside the model.
>
> **Search terms** · indirect prompt injection, least privilege, output validation
>
> [Reference](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html)
>
> [Related question GENAI-026](<05 - GenAI and LLM fundamentals Prompting and application design.md#genai-026>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)

## GENAI-029

A long chat forgets an early constraint even though it fits in the context window. How would you preserve important state?

*Rank 40 · Prompting and application design · Design · Medium*

> [!success]- Interview answer
>
> A context window limits how much input fits. It doesn’t guarantee every detail influences the answer equally. I’d check what the application actually sent, then move important constraints into structured session state with their source and time. Refresh a short task summary from that state, keep relevant original evidence and independently validate hard requirements before displaying the result.

> [!example]- Reasoning and worked example
>
> A traveler requests nonstop flights in turn two, then discusses hotels for 30 turns. Keep nonstop as a confirmed search filter and pass it to the flight service. If the user later allows one stop, replace the earlier filter and record the correction. Test the same constraint near the start, middle and end of the chat.

> [!question]- Interviewer follow-ups
>
> **Why keep the original turn?** A compressed summary may drop qualifiers or reverse a negation.
>
> **What if two statements conflict?** Resolve a clear correction or ask which constraint applies.
>
> **How do you test the fix?** Measure actual itinerary violations and successful updates across long conversations.

> [!hint]- Quick revision
>
> Verify the payload, preserve confirmed constraints, apply them in code and test corrections.
>
> **Search terms** · long context, lost in the middle, session state
>
> [Reference](https://arxiv.org/abs/2307.03172)
>
> [Related question GENAI-003](<01 - GenAI and LLM fundamentals Models and tokens.md#genai-003>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)

## GENAI-030

How should an LLM handle exact arithmetic and live prices in a shopping assistant? Where should validation happen?

*Rank 48 · Prompting and application design · Design · Medium*

> [!success]- Interview answer
>
> I’d let the model turn a request into proposed product IDs, quantities and options. The application resolves those against the catalog, validates quantities and obtains a current quote from the pricing service. Use deterministic decimal or minor-unit arithmetic for totals and apply the business rounding rule. The model can explain a quote. The checkout service rechecks its validity before committing an order.

> [!example]- Reasoning and worked example
>
> Two items cost 1,299 cents each. The service applies a 300-cent coupon once, then adds 250 cents shipping. With no tax in this example the total is 2,598 − 300 + 250 = 2,548 cents. Display USD 25.48 directly from the quote. If it expires, fetch a replacement and obtain confirmation for changes.

> [!question]- Interviewer follow-ups
>
> **What if the model proposes a negative quantity?** Reject it at the application boundary.
>
> **Can the model invent a coupon?** Only the pricing service determines eligibility and value.
>
> **What if the live lookup fails?** Label the quote unavailable and prevent checkout using an unverified price.

> [!hint]- Quick revision
>
> Model interprets intent. Services own product validity, prices, totals and checkout.
>
> **Search terms** · tool validation, deterministic arithmetic, quote expiry
>
> [Reference](https://docs.python.org/3/library/decimal.html)
>
> [Related question GENAI-025](<05 - GenAI and LLM fundamentals Prompting and application design.md#genai-025>) · [Return to ranked index](<00 - GenAI and LLM fundamentals Interview Index.md>)
