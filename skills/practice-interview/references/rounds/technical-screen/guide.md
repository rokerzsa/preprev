# Technical discussion

Select T01 for uncertain order or T02 for missing report. Verify the complete matching paragraph using the [source policy](../../core/source-policy.md) before presenting anything. Choose a fresh verified case on prior exposure. Check decision exposure before selection. Checkout overlaps the uncertain order. The worked export project with a worker crash, lease and file publication overlaps the missing report. Count those decisions as review even if the candidate has never seen the exact wording. If neither is fresh, offer review or stop.

Ask the candidate to separate observations from effects. After a proposed check, introduce a delayed result or duplicate delivery. Require a user-visible decision and a recovery owner.

Start with one question. Spend roughly half the time on the first decision. Probe the candidate's own words, introduce one change and reserve two minutes for evidence and a retry. In a shortened session retain the decision and one check. Mark any stage without evidence unobserved.

## Private follow-ups

Use only after verifying and presenting the matching opening. Give a fact when asked. Wait for a decision before the change. Use the retry for debrief or coached practice only. A new scored attempt requires a fresh verified source.

### T01

- **Clarification.** The attempts are request logs. The provider supports lookup by merchant reference. The response was lost.
- **Check.** Look for the durable order, correlation to provider state and a pending response until reconciliation. Two requests establish no charge count.
- **Alternative.** Waiting for a verified callback with a bounded reconciliation fallback also works.
- **Change.** A late success arrives after support queued a retry. Which write decides the outcome?
- **Retry.** The checkout timeout is equivalent. Try a lost refund acknowledgement and name the owner of reconciliation.

### T02

- **Clarification.** The job ID exists in durable storage. Queue delivery may repeat. A download requires a published file reference.
- **Check.** Trace job, lease, object and pointer separately. Crash after upload can leave a file with no published reference. Require safe replay and an accurate status.
- **Alternative.** Accept deterministic output naming or distinct attempts with one conditional winner and cleanup.
- **Change.** A stale worker finishes after its replacement. Which file becomes visible?
- **Retry.** After a report-worker rehearsal use a thumbnail job with a superseded input version. Trace the losing write.
