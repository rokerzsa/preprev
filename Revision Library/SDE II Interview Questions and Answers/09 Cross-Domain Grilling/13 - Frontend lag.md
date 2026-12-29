# Frontend lag

[All connected interviews](<00 - Connected Interview Index.md>) · [Start here](<../00.00 - Start Here.md>) · [Round index](<../00.03 - Interview Round Index.md>)

A React page filters 20,000 records and also requests server suggestions. Typing stalls even on a fast connection.

## Turn 1 · Where do you measure first?

> [!example]- Evidence and worked response
>
> **Evidence** · Compare input events, render commits, long tasks and network timing.
>
> **Decision** · I would reproduce with saved responses and with the large list removed. If typing recovers only without the list, inspect filtering and rendering before tuning the endpoint.
>
> **Go deeper** · [REACT-030](<../01 Languages and Frontend/05 React/05 - React Performance and layout.md#react-030>)

## Turn 2 · Would debouncing the input help?

> [!example]- Evidence and worked response
>
> **Evidence** · Count expensive work and network calls separately.
>
> **Decision** · Keep the input value immediate. Debounce the suggestion request and cancel pending timers on cleanup. This reduces calls but leaves synchronous list work to address separately.
>
> **Go deeper** · [JS-033](<../01 Languages and Frontend/03 JavaScript/07 - JavaScript Timers and cancellation.md#js-033>)

## Turn 3 · Old suggestions overwrite newer ones. How do you prevent that?

> [!example]- Evidence and worked response
>
> **Evidence** · Force response completion in reverse order.
>
> **Decision** · Invalidate the previous suggestion identity as soon as the input changes, even before the next debounced request starts. Guard results, errors and loading transitions with that identity. Test a slow reply that finishes during the debounce delay and one that finishes after the newer reply.
>
> **Go deeper** · [REACT-023](<../01 Languages and Frontend/05 React/04 - React Requests and server state.md#react-023>)

## Turn 4 · A faster version hides failed responses. Ship it?

> [!example]- Evidence and worked response
>
> **Evidence** · Compare all input attempts, successful updates and failure rates.
>
> **Decision** · I would require responsive typing and correct visible results on the same workload. A success-only latency chart can improve by excluding failures.
>
> **Go deeper** · [PROJECT-015](<../07 Experience and Ownership/25 Project Deep Dive and Resume Defence/02 - Project Deep Dive and Resume Defence Measurement and impact.md#project-015>)

[Return to all interviews](<00 - Connected Interview Index.md>) · Next → [Authentication](<14 - Authentication.md>)
