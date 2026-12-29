# React · Requests and server state

[React interview index](<00 - React Interview Index.md>)

[Rank 8 · REACT-023](#react-023) · [Rank 17 · REACT-024](#react-024) · [Rank 22 · REACT-025](#react-025) · [Rank 31 · REACT-026](#react-026) · [Rank 40 · REACT-027](#react-027) · [Rank 47 · REACT-028](#react-028)

## REACT-023

A search for ca resolves after cat. Implement a typed search effect that ignores obsolete successes and failures even if cancellation is ignored.

*Rank 8 · Requests and server state · Code · Hard*

> [!success]- Interview answer
>
> I give each effect run its own active flag and abort controller. Cleanup retires that run before requesting cancellation. Both success and failure must check ownership because a transport may ignore cancellation. I also tag displayed results with the query so a render for a new term cannot display the previous term’s results.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> import {useEffect, useState} from "react";
> type Search = (q: string, signal: AbortSignal) => Promise<string[]>;
> export default function Results({q, search}: {q: string; search: Search}) {
>   const [result, set] = useState<{q: string; text: string}>();
>   useEffect(() => {
>     if (!q) { set(undefined); return; }
>     let active = true;
>     const controller = new AbortController();
>     set(undefined);
>     async function load() {
>       try {
>         const rows = await search(q, controller.signal);
>         if (active) set({q, text: rows.join(", ") || "No matches"});
>       } catch {
>         if (active) set({q, text: "Search failed"});
>       }
>     }
>     void load();
>     return () => { active = false; controller.abort(); };
>   }, [q, search]);
>   return <output>{!q ? "Enter a term" :
>     result?.q === q ? result.text : "Loading"}</output>;
> }
> ~~~
>
> Pass a stable fake search that stores promise resolvers and ignores abort. Start ca, switch to cat, resolve cat with Catnip and then ca with Car. Catnip must remain. Repeat with ca rejecting late. Clear the field and expect Enter a term. Unmount during a pending request and verify its signal is aborted.

> [!question]- Interviewer follow-ups
>
> **Does debounce prevent this race?** It reduces starts. Two requests already in flight can still finish in reverse order.
>
> **Why guard errors too?** An obsolete rejection could replace current results with a failure banner.
>
> **Why avoid an unconditional finally?** An old request might clear a newer loading indicator. Guard every state transition belonging to the request.

> [!hint]- Quick revision
>
> Retire old work, abort if possible and gate every completion.
>
> **Search terms** · request race, useEffect, AbortController, stale response
>
> [Reference](https://react.dev/reference/react/useEffect#fetching-data-with-effects)
>
> [Related question REACT-008](<02 - React Hooks and effects.md#react-008>) · [Return to ranked index](<00 - React Interview Index.md>)

## REACT-024

Two screens disagree after editing the same customer. What should a server-state cache own and how should it refresh affected queries?

*Rank 17 · Requests and server state · Design · Medium*

> [!success]- Interview answer
>
> The cache owns remote snapshots, request status, freshness and in-flight sharing. Each query key includes the scope and variables that change its answer. After saving I use the canonical response for the detail record and invalidate affected list variants. A local unsaved draft remains separate from background refreshes.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> type Customer = {id: string; name: string};
> type Cache = {
>   put: (key: string[], value: Customer) => void;
>   invalidatePrefix: (prefix: string[]) => Promise<void>;
> };
> export async function commit(cache: Cache, tenant: string,
>   save: () => Promise<Customer>) {
>   const saved = await save();
>   cache.put([tenant, "customer", saved.id], saved);
>   try {
>     await cache.invalidatePrefix([tenant, "customers"]);
>     return {saved, listsRefreshed: true as const};
>   } catch (refreshError) {
>     return {saved, listsRefreshed: false as const, refreshError};
>   }
> }
> ~~~
>
> Assume invalidatePrefix marks matching keys stale and then refreshes active observers. Rename Ana to Zoe in tenant A. Detail 7 immediately receives Zoe. After refresh, the A list filtered by An drops the row and the Zo list may gain it. Tenant B remains untouched. If a refresh fails, the result still contains the saved customer. Offer a separate read retry instead of submitting the rename again.

> [!question]- Interviewer follow-ups
>
> **What if save fails?** Preserve the draft and report the failure. Neither cache call runs here.
>
> **What if only refetch fails?** The write already succeeded. Mark lists stale and retry the read separately to avoid resubmitting the mutation.
>
> **Can an earlier fetch overwrite the edit?** Cancel obsolete reads or compare request generations and server revisions before accepting their results.

> [!hint]- Quick revision
>
> Update known canonical data and invalidate every affected query family.
>
> **Search terms** · query key, cache invalidation, stale response, deduplication
>
> [Reference](https://react.dev/reference/react/useEffect#what-are-good-alternatives-to-data-fetching-in-effects)
>
> [Related question REACT-023](<04 - React Requests and server state.md#react-023>) · [Return to ranked index](<00 - React Interview Index.md>)

## REACT-025

Two optimistic edits overlap and the first fails after the second succeeds. How would you avoid rolling back the newer change?

*Rank 22 · Requests and server state · Design · Hard*

> [!success]- Interview answer
>
> I track each optimistic operation separately. A failure removes only its own operation. For absolute replacements, I can render the newest pending value over a confirmed base and retire superseded edits when a newer write is acknowledged. The server must enforce the same ordering or return a revision I can reconcile.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> type Edit = {seq: number; name: string};
> type Model = {base: Edit; pending: Edit[]};
> export function settle(m: Model, edit: Edit, success: boolean): Model {
>   const base = success && edit.seq > m.base.seq ? edit : m.base;
>   const pending = m.pending.filter(p => p.seq !== edit.seq && p.seq > base.seq);
>   return {base, pending};
> }
> export function visible(m: Model) {
>   return (m.pending.at(-1) ?? m.base).name;
> }
> ~~~
>
> Assume one writer, ascending pending sequence numbers and a server rejecting obsolete writes. Starting from Ana at 0, enqueue Ann at 1 and Annie at 2. Confirm 2 first. The base becomes Annie and both pending entries disappear. Rejecting 1 now leaves Annie visible. If 2 fails first, Ann remains pending.

> [!question]- Interviewer follow-ups
>
> **Would this work for increments?** Earlier increments may still contribute. Replay unconfirmed deltas over an authoritative snapshot that identifies applied operations.
>
> **What if a timeout leaves the outcome unknown?** Query the operation status or reconcile from a fresh read before treating it as rejected.
>
> **How do multiple devices affect this?** Local counters cannot order different writers. Use server versions, conditional writes and an explicit conflict policy.

> [!hint]- Quick revision
>
> Name the operation, its ordering guarantee and which updates a rollback may remove.
>
> **Search terms** · optimistic update, mutation sequence, rollback, revision
>
> [Reference](https://react.dev/reference/react/useOptimistic)
>
> [Related question REACT-024](<04 - React Requests and server state.md#react-024>) · [Return to ranked index](<00 - React Interview Index.md>)

## REACT-026

Build infinite scroll that prevents duplicate page loads, handles retries and stops after the last cursor.

*Rank 31 · Requests and server state · Code · Hard*

> [!success]- Interview answer
>
> I treat each cursor as a page request. A synchronous guard stops two observer callbacks starting the same request. Only a successful response advances the cursor. I stop observing after the terminal page and expose a manual button so keyboard users can load pages or retry.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> import {useEffect, useRef, useState} from "react";
> type Page = {ids: string[]; next: string | null};
> type FetchPage = (cursor: string, signal: AbortSignal) => Promise<Page>;
> export default function Feed({load}: {load: FetchPage}) {
>   const [ids, set] = useState<string[]>([]);
>   const [cursor, advance] = useState<string | null>("start");
>   const [phase, mark] = useState("idle");
>   const button = useRef<HTMLButtonElement>(null);
>   const run = useRef<() => void>(() => {});
>   useEffect(() => {
>     if (cursor === null || !button.current) return;
>     const ctl = new AbortController();
>     let busy = false;
>     const observer = new IntersectionObserver(entries => {
>       if (entries.some(e => e.isIntersecting)) void more();
>     });
>     async function more() {
>       if (busy || ctl.signal.aborted || cursor === null) return;
>       busy = true;
>       observer.disconnect();
>       mark("loading");
>       try {
>         const page = await load(cursor, ctl.signal);
>         if (ctl.signal.aborted) return;
>         if (page.next === cursor) throw Error("Repeated cursor");
>         set(old => [...new Set([...old, ...page.ids])]);
>         advance(page.next);
>         mark("idle");
>       } catch {
>         if (!ctl.signal.aborted) { busy = false; mark("retry"); }
>       }
>     }
>     run.current = more;
>     observer.observe(button.current);
>     return () => { ctl.abort(); observer.disconnect(); };
>   }, [cursor, load]);
>   return <><ul>{ids.map(id => <li key={id}>{id}</li>)}</ul>
>     {cursor !== null && <button type="button" ref={button}
>       disabled={phase === "loading"} onClick={() => run.current()}>
>       {phase === "retry" ? "Retry" : "Load more"}
>     </button>}</>;
> }
> ~~~
>
> Use a stable loader and a fresh keyed Feed per filter. Fire two intersections for start before resolving it. Expect one call. Return A and B with cursor c2. Fail c2 and click Retry. Return B and C with null. The final list has A, B, C once each and no load button.

> [!question]- Interviewer follow-ups
>
> **Why disconnect on failure?** Leaving an intersecting sentinel armed can cause repeated automatic retries. Here the user explicitly retries.
>
> **What if cursors cycle through several values?** Track successful cursors and reject a repeated token if the API promises forward progress.
>
> **Does limiting requests bound memory?** Rows still accumulate. Add windowing and a page retention policy for long sessions.

> [!hint]- Quick revision
>
> Lock before awaiting, advance on success and disconnect on disposal.
>
> **Search terms** · IntersectionObserver, cursor pagination, retry, deduplication
>
> [Reference](https://developer.mozilla.org/en-US/docs/Web/API/IntersectionObserver)
>
> [Related question REACT-023](<04 - React Requests and server state.md#react-023>) · [Return to ranked index](<00 - React Interview Index.md>)

## REACT-027

A dashboard fetches account, orders and notifications in a waterfall. Which requests can start together and how should partial failure appear?

*Rank 40 · Requests and server state · Diagnose · Medium*

> [!success]- Interview answer
>
> I draw the dependency graph before adding concurrency. With an authenticated session, account and notifications may start together. If orders needs the account ID, start it as soon as account resolves. I give optional notifications their own loading and error UI so a slow widget cannot block the required path.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> type Services = {
>   account: () => Promise<{id: string}>;
>   orders: (id: string) => Promise<string[]>;
>   notices: () => Promise<string[]>;
> };
> export function dashboard(api: Services) {
>   const account = api.account();
>   const notices = api.notices().then(
>     items => ({ok: true as const, items}),
>     () => ({ok: false as const})
>   );
>   const main = account.then(async user => ({
>     user, orders: await api.orders(user.id)
>   }));
>   return {main, notices};
> }
> ~~~
>
> With simulated latencies of 200 ms for account, 300 ms for orders and 900 ms for notices, serial loading takes 1,400 ms. Start account and notices at zero. Orders starts at 200 ms. Render main at 500 ms and settle the widget at 900 ms. Attach error handling to main immediately and consume the promises independently.

> [!question]- Interviewer follow-ups
>
> **What if orders can infer the account from the session?** Start all three together. The required path falls to 300 ms under the same assumptions.
>
> **Why avoid awaiting allSettled for the whole screen?** It waits for the slowest input even when the main panel is ready.
>
> **What happens on navigation?** Pass route cancellation signals into the clients and ignore results for obsolete route identities.

> [!hint]- Quick revision
>
> Start independent work immediately. Render each region when its prerequisites settle.
>
> **Search terms** · waterfall, parallel requests, critical path, partial failure
>
> [Reference](https://react.dev/learn/synchronizing-with-effects)
>
> [Related question REACT-023](<04 - React Requests and server state.md#react-023>) · [Return to ranked index](<00 - React Interview Index.md>)

## REACT-028

A polling widget keeps requesting data after navigation and overlaps slow calls. How would you schedule and clean up the work?

*Rank 47 · Requests and server state · Debug · Medium*

> [!success]- Interview answer
>
> I schedule the next poll after the current request settles. An interval can start another request while the previous one is pending. Cleanup cancels the timer, aborts the active request and prevents late completion from scheduling new work.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> import {useEffect, useState} from "react";
> export default function Poll({read}: {read: (s: AbortSignal) => Promise<string>}) {
>   const [text, show] = useState("Loading");
>   useEffect(() => {
>     const ctl = new AbortController();
>     let timer: number | undefined;
>     async function tick() {
>       try {
>         const result = await read(ctl.signal);
>         if (!ctl.signal.aborted) show(result);
>       } catch {
>         if (!ctl.signal.aborted) show("Retrying");
>       } finally {
>         if (!ctl.signal.aborted) timer = window.setTimeout(tick, 5000);
>       }
>     }
>     void tick();
>     return () => { ctl.abort(); window.clearTimeout(timer); };
>   }, [read]);
>   return <output>{text}</output>;
> }
> ~~~
>
> With stable read and a seven-second first response, the next request starts around second 12. Navigate away at second 3 and resolve the ignored abort at second 7. The finally guard prevents a timer at second 12. Separately unmount while waiting between requests to verify timer cleanup.

> [!question]- Interviewer follow-ups
>
> **What if the call never settles?** Add a per-request deadline with a separate controller and distinguish timeout from disposal.
>
> **How would you handle repeated failures?** Use bounded exponential backoff with jitter and respect server retry instructions.
>
> **What if multiple widgets poll the same key?** Share a query subscription and stop polling when the last subscriber leaves.

> [!hint]- Quick revision
>
> Schedule after settlement. Clean up both pending time and pending I/O.
>
> **Search terms** · polling, recursive timeout, cleanup, unmount, backoff
>
> [Reference](https://react.dev/learn/synchronizing-with-effects)
>
> [Related question REACT-008](<02 - React Hooks and effects.md#react-008>) · [Return to ranked index](<00 - React Interview Index.md>)
