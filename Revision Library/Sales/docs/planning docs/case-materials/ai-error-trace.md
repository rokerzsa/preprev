# AI error trace: Asterline opportunity

This is an original fictional example. The AI output is intentionally wrong. Treat the source transcript as primary case evidence.

## Source call notes (verified transcript excerpt)

**Case record:** 12 June 2026 · buyer-initiated email thread · purpose limited to requested security/product documents.

**Kavya, sales director:** “We have not approved a purchase. Arif needs to review the current security and privacy materials first. Please do not send promotional messages. Send the security documents to me after I request them.”

**Arif, IT reviewer:** “We have not confirmed our identity or data requirements. I need to check your current documentation. I cannot give a date until our queue is reviewed.”

**Seller:** “I will verify the product and security claims before I send anything. I will not schedule a promotional follow-up. Is a reply to your document request acceptable?”

**Kavya:** “Yes, a reply when I request the documents is fine. No other messages for now.”

## AI-generated call summary (incorrect)

> Asterline approved a rollout for March. Standard Zoho CRM includes the requested single sign-on and meets the customer's security requirements. Send a product update next Tuesday and move the opportunity to Commit.

## AI-generated CRM update (incorrect)

| Field | AI value |
|---|---|
| Stage | Commit |
| Expected close | March 1 |
| Forecast probability | 90% |
| Security status | Passed |
| Contact permission | Marketing permitted |
| Next task | Send product update Tuesday |

## Learner task

Create a correction log that links each AI assertion to the transcript or to the verified product fact sheet. Identify which assertions are unsupported or contradicted, correct the opportunity record, remove the prohibited task, preserve the narrow permission to reply to an explicit document request, and name the human reviewer. State how the incorrect stage and probability would affect a forecast. Do not answer a security question from the AI summary or this case.

## Expected correction boundary

> [!success]- Check after saving the call audit
> - The customer has **not** approved a purchase; no date is confirmed.
> - The product/SSO claim and the statement that security requirements are met are unverified. The official source supplied for this course does not establish them.
> - The promotional-message request is a stop instruction; only a reply to a specifically requested document set is permitted.
> - The opportunity stays out of Commit/90% unless a human verifies the applicable criteria with buyer evidence. Use the documented stage and probability policy; if no policy exists, record the uncertainty instead of inventing one.
> - Remove the scheduled product update. Assign a person to review current official documents before responding.

## M32 · Incorrect AI forecast to audit

The following output is a separate synthetic forecast error for the Q2 exercise:

> Q2 will be ₹2,05,000: OP-101 ₹60,000, OP-102 ₹80,000 plus its duplicate weighted row ₹40,000, and ₹25,000 setup. We are above the ₹1,20,000 target.

> [!success]- Check after saving the forecast
> Correct the base snapshot using stable opportunity ID and the defined amount basis. OP-101 contributes ₹60,000. OP-102 contributes a management-weighted ₹40,000 from ₹80,000 at 50%, so the base forecast is ₹1,00,000, excluding setup. The duplicate OP-102 row and one-time setup do not belong in this forecast. The target gap is ₹20,000. A separate accepted OP-109 order can appear only in the revised scenario, after OP-102 is explicitly delayed; then the revised total is ₹1,10,000. Do not claim the management probability or close date is buyer-confirmed.
> 
> OP-102 is a qualified open opportunity because a buyer-described need, requested proposal and named security review exist, while timing and approval remain uncertain. Its 50% weight is a scenario assumption that needs sensitivity. OP-107 remains excluded because the case lacks a confirmed decision authority and buying path, not merely because the date is uncertain.

## Evidence chain to inspect

`source transcript → AI summary → CRM stage/close date/probability → follow-up task → team forecast`. Correcting only the summary leaves the downstream records wrong.
