# React · Routing and rendering strategies

[React interview index](<00 - React Interview Index.md>)

[Rank 19 · REACT-040](#react-040) · [Rank 23 · REACT-041](#react-041) · [Rank 29 · REACT-042](#react-042) · [Rank 36 · REACT-043](#react-043) · [Rank 43 · REACT-044](#react-044) · [Rank 48 · REACT-045](#react-045)

## REACT-040

Which failures can a React error boundary catch? How do you recover from a render crash versus a rejected save in a click handler?

*Rank 19 · Routing and rendering strategies · Explain · Medium*

> [!success]- Interview answer
>
> A boundary can replace a failed descendant subtree when a component throws during rendering. I put it around a recoverable panel so navigation still works. An ordinary rejected promise in a click handler needs explicit handling. I keep the form mounted so the user can retry with their original input.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> import {Component, useState, type ReactNode} from "react";
> export class Panel extends Component<{children: ReactNode}> {
>   state = {failed: false};
>   static getDerivedStateFromError() { return {failed: true}; }
>   render() {
>     return this.state.failed ? <p role="alert">Panel unavailable</p>
>       : this.props.children;
>   }
> }
> export function Save({save}: {save: () => Promise<void>}) {
>   const [message, set] = useState("");
>   return <><button type="button" onClick={async () => {
>     try { await save(); set("Saved"); }
>     catch { set("Save failed. Try again."); }
>   }}>Save</button><output>{message}</output></>;
> }
> ~~~
>
> Mount Save inside Panel and reject save. The button remains with a retry message. Resolve a second attempt and expect Saved. Now replace the child with a component that throws during render. The panel displays its fallback while a sibling outside Panel stays usable.

> [!question]- Interviewer follow-ups
>
> **Can the boundary catch its own fallback crashing?** Only an ancestor boundary can handle that failure.
>
> **How do you retry a broken render?** Repair or refetch the bad data and change the boundary key to reset it. Repeating identical broken input will fail again.
>
> **Where should diagnostics go?** Log the error and component stack in componentDidCatch. Keep fallback rendering pure.

> [!hint]- Quick revision
>
> Locate the throw. Protect the subtree and handle failed user actions locally.
>
> **Search terms** · error boundary, componentDidCatch, retry, rejected promise
>
> [Reference](https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary)
>
> [Related question REACT-023](<04 - React Requests and server state.md#react-023>) · [Return to ranked index](<00 - React Interview Index.md>)

## REACT-041

A server-rendered timestamp produces a hydration warning on another machine. What needs to match and when can localization happen?

*Rank 23 · Routing and rendering strategies · Debug · Medium*

> [!success]- Interview answer
>
> Hydration attaches React behavior to existing HTML. The initial client output should match what the server emitted. The same instant can produce different text across locales or time zones. I send one canonical instant and display identical initial text, then localize after hydration.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> import {useEffect, useState} from "react";
> export default function Timestamp({iso}: {iso: string}) {
>   const [ready, setReady] = useState(false);
>   useEffect(() => setReady(true), []);
>   return <time dateTime={iso}>{ready
>     ? new Intl.DateTimeFormat(undefined, {
>         dateStyle: "medium", timeStyle: "short"
>       }).format(new Date(iso))
>     : iso}</time>;
> }
> ~~~
>
> Supply a valid UTC string such as 2026-01-01T00:30:00Z. Server markup and the first browser render show that string. After the effect, a browser in Los Angeles shows December 31 while a browser in London shows January 1. The machine-readable instant remains unchanged.

> [!question]- Interviewer follow-ups
>
> **Can I avoid the second render?** If the desired locale and zone are known, serialize the exact formatted label for both initial renders.
>
> **Why avoid Date.now during render?** The two environments can read different instants even in the same zone.
>
> **Does suppressHydrationWarning fix it?** It silences a limited mismatch warning. React may leave mismatched text unpatched, so reserve it for unavoidable cases.

> [!hint]- Quick revision
>
> Match initial markup using shared inputs. Localize after commit when browser settings matter.
>
> **Search terms** · SSR, hydration, time zone, Intl, deterministic markup
>
> [Reference](https://react.dev/reference/react-dom/client/hydrateRoot)
>
> [Related question REACT-001](<01 - React Rendering and identity.md#react-001>) · [Return to ranked index](<00 - React Interview Index.md>)

## REACT-042

A dashboard waits for a rarely opened chart bundle. Where would you put lazy, Suspense and retry boundaries?

*Rank 29 · Routing and rendering strategies · Choose · Medium*

> [!success]- Interview answer
>
> I keep the dashboard shell and navigation outside a small Suspense boundary. I declare lazy at module scope and render the chart only when opened. Suspense supplies a loading placeholder. A nearby error boundary handles rejection. Because lazy caches the loader promise, resetting only the error boundary can repeat the same failure.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> import {Component, lazy, Suspense, useState, type ReactNode} from "react";
> class ChartFailure extends Component<{children: ReactNode}> {
>   state = {failed: false};
>   static getDerivedStateFromError() { return {failed: true}; }
>   render() {
>     return this.state.failed
>       ? <button type="button" onClick={() => location.reload()}>Reload dashboard</button>
>       : this.props.children;
>   }
> }
> export function createDashboard(load: () => Promise<{default: () => ReactNode}>) {
>   const Chart = lazy(load);
>   return function Dashboard() {
>     const [open, show] = useState(false);
>     return <><button type="button" onClick={() => show(true)}>Open chart</button>
>       <ChartFailure><Suspense fallback={<p>Loading chart</p>}>
>         {open && <Chart />}
>       </Suspense></ChartFailure></>;
>   };
> }
> ~~~
>
> Call createDashboard once at module initialization with a dynamic import of the chart. With a controlled loader, check zero calls before opening and one while pending. Resolve with a chart component to replace the placeholder. In a separate run reject the load. The shell survives and offers an explicit reload for a stale deployment.

> [!question]- Interviewer follow-ups
>
> **Why avoid automatic reload?** A persistent failure could loop and unsaved state could be lost. Offer recovery and preserve drafts first.
>
> **Does Suspense see a fetch started inside an effect?** Ordinary effect requests need explicit loading state. Suspense needs a compatible source.
>
> **Can I retry without reloading?** For transient failures, use bounded retries in the loader before its promise rejects, provided the underlying module loader can retry.

> [!hint]- Quick revision
>
> Split code at the interaction. Separate pending, rejected and stale-deployment recovery.
>
> **Search terms** · lazy, Suspense, error boundary, chunk failure
>
> [Reference](https://react.dev/reference/react/lazy)
>
> [Related question REACT-040](<07 - React Routing and rendering strategies.md#react-040>) · [Return to ranked index](<00 - React Interview Index.md>)

## REACT-043

A protected detail route works through links but fails on refresh. How do history, hosting rewrites, authentication and authorization interact?

*Rank 36 · Routing and rendering strategies · Design · Medium*

> [!success]- Interview answer
>
> I inspect the first document response on refresh. Client navigation can update history without requesting a new document. A direct visit requests the entire path from the host. A static SPA needs an app-shell fallback for valid client routes, with API and asset paths excluded. Once the app loads, restore the session before redirecting and enforce access to each record on the server.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> type Session = "restoring" | "anonymous" | "signedIn";
> export default function Detail({session, id}: {session: Session; id: string}) {
>   const path = "/orders/" + encodeURIComponent(id);
>   if (session === "restoring") return <p>Checking session</p>;
>   if (session === "anonymous")
>     return <a href={"/login?next=" + encodeURIComponent(path)}>Sign in</a>;
>   return <a href={"/api" + path}>Open authorized order response</a>;
> }
> ~~~
>
> Refresh /orders/42. A document 404 before scripts load points to hosting. A 200 document followed by a login flash suggests premature session handling. A successful shell followed by a forbidden API response means the UI must handle denied access. This component illustrates only the session decision.

> [!question]- Interviewer follow-ups
>
> **Why exempt assets from fallback?** A missing script served as HTML can fail module loading and hide a release mismatch.
>
> **Can a user edit the order ID?** Yes. The server must check the caller’s permission on each requested order.
>
> **How should login return work?** Accept only validated local destinations and replace the temporary login entry when appropriate.

> [!hint]- Quick revision
>
> Inspect document, router, session and resource response in that order.
>
> **Search terms** · history, deep link, SPA rewrite, session restoration
>
> [Reference](https://developer.mozilla.org/en-US/docs/Web/API/History_API)
>
> [Related question REACT-041](<07 - React Routing and rendering strategies.md#react-041>) · [Return to ranked index](<00 - React Interview Index.md>)

## REACT-044

How would you choose client rendering, server rendering or static generation for a catalog and an authenticated dashboard?

*Rank 43 · Routing and rendering strategies · Compare · Medium*

> [!success]- Interview answer
>
> I choose per route based on freshness, personalization and time to useful content. A public catalog can be generated ahead of time and refreshed on publication. Request-time rendering can deliver current personalized data when the server has the session. Client rendering suits a private interactive view when a loading shell is acceptable. For either dashboard strategy, authenticate and authorize private reads on the server and prevent shared caches from serving one account’s data to another.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> type Route = "catalog" | "account";
> export function policy(route: Route, liveStock: boolean) {
>   if (route === "account")
>     return {render: "request", cache: "private, no-store"};
>   if (liveStock)
>     return {render: "request", cache: "no-store"};
>   return {render: "static", cache: "public, max-age=300"};
> }
> ~~~
>
> This helper describes a deployment decision. The framework and response headers must implement it. A public description cached for five minutes can still be old if its static artifact is never regenerated. Trigger regeneration on edits. For inventory, recheck availability at checkout. Open two customer sessions to verify that personalized HTML never crosses accounts.

> [!question]- Interviewer follow-ups
>
> **When would you choose client rendering for the dashboard?** If the shell loads cheaply and most useful data depends on interactions after login.
>
> **Does server HTML mean immediate interactivity?** Event handlers still need client code and hydration for interactive regions.
>
> **How do you compare approaches?** Measure first useful content, interaction latency, JavaScript bytes, server time and stale-data incidents.

> [!hint]- Quick revision
>
> Choose by audience, freshness and delivery cost. Verify who can reuse each response.
>
> **Search terms** · CSR, SSR, static generation, cache isolation, hydration
>
> [Reference](https://react.dev/reference/react-dom/server)
>
> [Related question REACT-041](<07 - React Routing and rendering strategies.md#react-041>) · [Return to ranked index](<00 - React Interview Index.md>)

## REACT-045

In a framework supporting Server Components, where should a database read, an interactive filter and their shared data boundary live?

*Rank 48 · Routing and rendering strategies · Explain · Hard*

> [!success]- Interview answer
>
> I put authentication, authorization and the database read in a Server Component or its server-only data layer. A small Client Component owns the interactive filter. I pass only the serializable fields that the authorized viewer can see. For large datasets I move filtering and pagination to the server and let the URL represent the query.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> "use client";
> import {useState} from "react";
> type Product = {id: string; label: string};
> export default function Filter({rows}: {rows: Product[]}) {
>   const [q, set] = useState("");
>   return <>
>     <label>Search<input value={q} onChange={e => set(e.target.value)} /></label>
>     <ul>{rows.filter(r => r.label.includes(q))
>       .map(r => <li key={r.id}>{r.label}</li>)}</ul>
>   </>;
> }
> ~~~
>
> In a separate server module, resolve the viewer, query permitted products and project each to id and label before passing rows to Filter. For Pen and Paper, typing Pe leaves Pen without another request. Inspect the serialized response to confirm that internal cost and supplier data never crossed the boundary.

> [!question]- Interviewer follow-ups
>
> **Is this the same as server-rendered HTML?** Server Components produce a component payload. A framework can also render initial HTML, including output from client components.
>
> **Can the server pass an ordinary database callback?** Arbitrary functions cannot cross as serializable props. Use an authorized endpoint or a framework-supported server function.
>
> **Why avoid sending the entire catalog?** Client filtering transfers every row and exposes every field sent. Narrow the query before serialization.

> [!hint]- Quick revision
>
> Read privileged data on the server. Ship a minimal view model and put interaction in the client.
>
> **Search terms** · Server Components, use client, serialization, hydration
>
> [Reference](https://react.dev/reference/rsc/server-components)
>
> [Related question REACT-044](<07 - React Routing and rendering strategies.md#react-044>) · [Return to ranked index](<00 - React Interview Index.md>)
