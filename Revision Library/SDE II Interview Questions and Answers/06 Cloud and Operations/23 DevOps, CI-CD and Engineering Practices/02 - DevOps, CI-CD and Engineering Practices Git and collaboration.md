# DevOps, CI-CD and Engineering Practices · Git and collaboration

[DevOps, CI-CD and Engineering Practices interview index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

[Rank 4 · DEVOPS-010](#devops-010) · [Rank 8 · DEVOPS-011](#devops-011) · [Rank 13 · DEVOPS-012](#devops-012) · [Rank 23 · DEVOPS-013](#devops-013) · [Rank 30 · DEVOPS-014](#devops-014) · [Rank 37 · DEVOPS-015](#devops-015) · [Rank 44 · DEVOPS-016](#devops-016)

## DEVOPS-010

A faulty change is already on a shared branch. How do you undo it without losing unrelated fixes?

*Rank 4 · Git and collaboration · Choose · Medium*

> [!success]- Interview answer
>
> On a shared branch I’d normally revert the faulty change with a new reviewed commit. That preserves other contributors’ history. First identify the particular behavior and later dependencies. If production is affected, mitigate exposure independently with a safe flag or compatible release. Reverting source does not alter the running artifact or repair already written data.

> [!example]- Reasoning and worked example
>
> ~~~sh
> git log --oneline --graph -n 12
> git show <faulty-commit>
> git revert <faulty-commit>
> ~~~
>
> History A → B → C contains a faulty pricing change in B and an unrelated receipt fix in C. Revert B on a clean review branch based on C, verify pricing and the receipt fix together and promote the new tested artifact. If C now relies on an API introduced by B, a focused corrective change may be safer than an exact inverse.

> [!question]- Interviewer follow-ups
>
> **What if B contains useful work too?** Prepare a targeted fix or review the inverse patch selectively so valid behavior survives.
>
> **Why avoid a shared history rewrite?** Existing clones and later commits refer to the published ancestry. A revert records the correction explicitly.
>
> **What about a merge commit?** Identify the parent representing the baseline before choosing a mainline. Review how the revert affects a future merge.

> [!hint]- Quick revision
>
> Preserve shared ancestry, isolate the bad behavior and track source, release and data recovery separately.
>
> **Search terms** · git revert shared branch regression hotfix history
>
> [Reference](https://git-scm.com/docs/git-revert) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-001](<01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-001>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-011

What is the difference between merging and rebasing? Which would you use on a team?

*Rank 8 · Git and collaboration · Compare · Easy*

> [!success]- Interview answer
>
> A merge combines histories and can create a commit with both branch tips as parents. A fast-forward is possible when one tip already contains the other. Rebase replays the selected changes on a new base, generally creating new commit identities. I’d rebase private work for clarity when useful and preserve published ancestry where others already depend on it.

> [!example]- Reasoning and worked example
>
> Main advances from A to B while a private feature contains F based on A. Merging B and F preserves both commits under a merge commit. Rebasing the feature onto B produces F-prime with B as parent. Even if the final files match, the ancestry differs. Retest the integrated result because conflict resolution or new assumptions can change behavior.

> [!question]- Interviewer follow-ups
>
> **Why can a rebase ask about similar conflicts several times?** It replays individual commits, each with its own context.
>
> **Is squash merging equivalent to a normal merge commit?** It records the combined change as a new commit without retaining the feature branch as a second parent.
>
> **What if both developers are using the branch?** Agree on a shared history policy before rewriting any published commits.

> [!hint]- Quick revision
>
> Draw the parent links. Compare integrated behavior as well as commit identity.
>
> **Search terms** · Git merge rebase fast forward ancestry squash
>
> [Reference](https://git-scm.com/docs/git-rebase) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-010](<02 - DevOps, CI-CD and Engineering Practices Git and collaboration.md#devops-010>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-012

What do you look for when reviewing a pull request that changes payment behavior?

*Rank 13 · Git and collaboration · Evaluate · Medium*

> [!success]- Interview answer
>
> I’d restate the financial invariant and review the change through success, duplicate input, partial failure and recovery. Check amount units, currency, rounding, allowed state transitions and where idempotency is enforced. Then inspect compatibility with existing data, observable signals, sensitive logging and a practical release and rollback plan. I’d separate blocking correctness issues from style suggestions.

> [!example]- Reasoning and worked example
>
> The diff retries a payment when the client receives a timeout. I’d ask whether a new provider key is generated inside the retry loop. If the first call succeeded remotely, a new key can create another charge. Request a test with a lost first reply and assert one provider effect, a stable attempt ID and one ledger outcome.

> [!question]- Interviewer follow-ups
>
> **What if the author says the provider handles duplicates?** Ask which key, scope and retention window apply and test the ambiguous response path.
>
> **How do you review a large refactor mixed with behavior changes?** Separate mechanical moves from the transaction change and require focused characterization tests.
>
> **What belongs in a blocking comment?** The exact failure scenario, consequence and evidence needed to resolve it.

> [!hint]- Quick revision
>
> Review the invariant and missing failure histories before polishing syntax.
>
> **Search terms** · code review payment idempotency compatibility failure mode
>
> [Reference](https://google.github.io/eng-practices/review/reviewer/looking-for.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-044](<07 - DevOps, CI-CD and Engineering Practices Verification and recovery.md#devops-044>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-013

How do git revert, reset and restore differ? What happens to staged and unstaged work?

*Rank 23 · Git and collaboration · Trace · Easy*

> [!success]- Interview answer
>
> Revert creates a new commit reversing a selected change. Reset can move the current branch tip and, depending on its mode, change the index and working tree. Restore copies selected paths into the working tree or index from a chosen source. Before choosing I’d inspect status and both staged and unstaged diffs, then clarify whether the history has been shared.

> [!example]- Reasoning and worked example
>
> ~~~sh
> git status --short
> git diff
> git diff --cached
> ~~~
>
> Suppose HEAD contains price 100, the index contains 110 and the working file contains 120. Unstaging the path with restore --staged normally resets the index to HEAD’s 100 and leaves 120 in the working file. Restoring the working path from the index instead would overwrite 120 with whatever is staged. Preserve wanted edits before changing either layer.

> [!question]- Interviewer follow-ups
>
> **What does a soft reset preserve?** It moves the branch tip while leaving index and working files as they were.
>
> **What makes a hard reset risky?** It replaces tracked state and can discard local work. It is inappropriate for casually undoing a shared change.
>
> **What if the faulty commit is already released?** Review a revert or corrective commit and separately decide how to recover the deployed service.

> [!hint]- Quick revision
>
> Draw HEAD, index and working file. Decide which layer must change and which edits must survive.
>
> **Search terms** · git restore reset revert staged unstaged working tree
>
> [Reference](https://git-scm.com/docs/git-reset) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-010](<02 - DevOps, CI-CD and Engineering Practices Git and collaboration.md#devops-010>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-014

When should you cherry-pick a hotfix instead of merging a branch?

*Rank 30 · Git and collaboration · Choose · Medium*

> [!success]- Interview answer
>
> I’d cherry-pick a narrow fix when a supported release line needs one change but merging the whole source branch would bring unrelated or unfinished work. Review its dependencies first. Cherry-picking replays the selected change onto the target history, normally creating a new commit. Build and verify that release line independently and keep the mainline fixed too.

> [!example]- Reasoning and worked example
>
> Main contains a schema migration, a pricing fix and a new checkout flow. The stable branch needs only the pricing correction. If the fix uses a helper added by the migration, don’t import the entire migration blindly. Adapt the correction to the stable API and run its pricing and compatibility tests. Record the original commit for traceability.

> [!question]- Interviewer follow-ups
>
> **What if the fix was made on the release branch first?** Bring the correction back to main and other supported lines so the next release does not regress.
>
> **Does a clean cherry-pick prove independence?** No. The patch can apply while relying on absent behavior or configuration.
>
> **When is a merge clearer?** When the complete change set belongs on the target branch and preserving its ancestry matters.

> [!hint]- Quick revision
>
> Choose the smallest compatible change and verify every supported release line.
>
> **Search terms** · git cherry-pick hotfix release branch backport
>
> [Reference](https://git-scm.com/docs/git-cherry-pick) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-011](<02 - DevOps, CI-CD and Engineering Practices Git and collaboration.md#devops-011>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-015

Two pull requests pass individually and break after merge. How would you prevent that?

*Rank 37 · Git and collaboration · Trace · Medium*

> [!success]- Interview answer
>
> Passing each branch against an old base does not prove their combination. I’d reproduce the integrated revision, write a regression test for the interaction and require checks against the actual candidate that would enter the protected branch. A merge queue can validate candidates with earlier queued changes and recompute affected checks when the base changes.

> [!example]- Reasoning and worked example
>
> PR A starts emitting status PENDING. PR B replaces a tolerant reader with a strict enum that only accepts PAID and FAILED. Both pass against the old base. A producer-to-consumer round-trip test on the combined revision fails. The fix needs compatible readers before the new writer is enabled.

> [!question]- Interviewer follow-ups
>
> **Would a merge queue catch it with no relevant test?** No. It selects a better revision to test, but the suite still needs the behavior assertion.
>
> **What if GitHub Actions never reports required queue checks?** Verify that the required workflows run for the merge group event as well as pull requests.
>
> **What if the queue becomes slow?** Reduce critical-path time and batch changes carefully while keeping failures attributable.

> [!hint]- Quick revision
>
> Validate the revision that will actually merge and test interactions across changes.
>
> **Search terms** · merge queue integration mainline GitHub merge group compatibility
>
> [Reference](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-a-merge-queue) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-027](<04 - DevOps, CI-CD and Engineering Practices Testing and quality.md#devops-027>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-016

How would you keep a long-running refactor releasable without a large integration branch?

*Rank 44 · Git and collaboration · Evaluate · Medium*

> [!success]- Interview answer
>
> I’d create a narrow seam around the behavior being replaced and first route through the existing implementation. Add characterization tests, introduce the new implementation in small changes and migrate callers gradually. Compare outputs where execution is safe. Keep exactly one owner of external side effects and remove the old implementation after the rollback window.

> [!example]- Reasoning and worked example
>
> A team replaces a pricing engine over six weeks. Introduce a quote interface, move existing callers behind it and evaluate the new pure calculator on a small sample. Compare amounts, discounts and rounding while the old engine still owns the customer quote. Switch a controlled cohort only after unexplained differences are resolved.

> [!question]- Interviewer follow-ups
>
> **Why avoid a long integration branch?** Conflicts and behavioral mismatches accumulate while other features evolve on main.
>
> **What if both paths would charge a card?** Shadow only side-effect-free decisions. Keep one active charge path and stable attempt identity.
>
> **How do you know the migration is finished?** No live callers or scheduled jobs use the old path, telemetry agrees and the compatibility layer is removed.

> [!hint]- Quick revision
>
> Integrate the seam early, compare pure behavior and retire the old path deliberately.
>
> **Search terms** · branch by abstraction incremental refactor shadow comparison
>
> [Reference](https://martinfowler.com/bliki/BranchByAbstraction.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-035](<05 - DevOps, CI-CD and Engineering Practices Release strategies.md#devops-035>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)
