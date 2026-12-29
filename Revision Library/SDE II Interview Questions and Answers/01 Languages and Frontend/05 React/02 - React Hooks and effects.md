# React · Hooks and effects

[React interview index](<00 - React Interview Index.md>)

[Rank 3 · REACT-008](#react-008) · [Rank 7 · REACT-009](#react-009) · [Rank 12 · REACT-010](#react-010) · [Rank 14 · REACT-011](#react-011) · [Rank 16 · REACT-012](#react-012) · [Rank 21 · REACT-013](#react-013) · [Rank 25 · REACT-014](#react-014) · [Rank 34 · REACT-015](#react-015)

## REACT-008

A chat opens duplicate connections in development and keeps receiving messages after a room change. How would you fix the effect?

*Rank 3 · Hooks and effects · Debug · Medium*

> [!success]- Interview answer
>
> I would make the effect own one connection for the current room and return cleanup for that exact connection. On a room change React cleans up the old effect before starting the new one. Development Strict Mode at the root can exercise an extra setup and cleanup cycle. Messages from the old room after switching suggest a real cleanup or delivery issue.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> import {useEffect} from "react";
> type Connect = (room: string) => () => void;
> export default function Chat({room, connect}: {
>   room: string; connect: Connect;
> }) {
>   useEffect(() => {
>     const disconnect = connect(room);
>     return disconnect;
>   }, [room, connect]);
>   return <h2>{room}</h2>;
> }
> ~~~
>
> Use a stable fake connect that records each open and returns a function recording its close. With root Strict Mode in development, expect open A → close A → open A. Switch to B and expect close A → open B. After unmount, close B should leave zero active connections.

> [!question]- Interviewer follow-ups
>
> **Why avoid a didRun ref?** It can suppress the second setup after cleanup and leave the component disconnected.
>
> **Why include connect?** A different function may select another transport. Stabilize it at the owner when its behavior has not changed.
>
> **Can a queued message still arrive?** Yes. Unsubscribe and guard delayed callbacks with an active flag or connection generation before applying them.

> [!hint]- Quick revision
>
> Count live resources after each transition. Every setup must own its cleanup.
>
> **Search terms** · useEffect, cleanup, StrictMode, subscription
>
> [Reference](https://react.dev/learn/synchronizing-with-effects)
>
> [Related question REACT-001](<01 - React Rendering and identity.md#react-001>) · [Return to ranked index](<00 - React Interview Index.md>)

## REACT-009

A timer always increments the counter to 1. How do you repair the stale closure without restarting the timer on every tick?

*Rank 7 · Hooks and effects · Debug · Medium*

> [!success]- Interview answer
>
> An interval created on mount captures that render’s count. If count was zero, every callback requests a replacement of one. A functional update lets React supply the pending count each time. I keep the interval lifetime tied to the delay and clear it on cleanup.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> import {useEffect, useState} from "react";
> export default function Counter({delay}: {delay: number}) {
>   const [count, setCount] = useState(0);
>   useEffect(() => {
>     const id = window.setInterval(() => setCount(n => n + 1), delay);
>     return () => window.clearInterval(id);
>   }, [delay]);
>   return <output>{count}</output>;
> }
> ~~~
>
> With delay 1000, advance a controlled clock through three callbacks. The updates transform 0 → 1 → 2 → 3. Change delay to 500 and advance another 500 ms. The count becomes 4 and only one timer should remain. Unmount and check that no timers remain.

> [!question]- Interviewer follow-ups
>
> **Why avoid count in the dependencies here?** It would tear down and restart the interval on every tick, shifting the schedule.
>
> **What if the increment depends on a changing step?** Include step in dependencies if restarting is acceptable. Otherwise read the latest committed step through a ref updated after commit.
>
> **Could I store count only in a ref?** Mutating it would not request the render needed to refresh the output.

> [!hint]- Quick revision
>
> Use an updater for prior state and a dependency for the timer lifetime.
>
> **Search terms** · interval, stale closure, updater, cleanup
>
> [Reference](https://react.dev/reference/react/useEffect)
>
> [Related question REACT-008](<02 - React Hooks and effects.md#react-008>) · [Return to ranked index](<00 - React Interview Index.md>)

## REACT-010

An effect copies filtered rows into state and causes a second render. Which work belongs in render, an event handler or an effect?

*Rank 12 · Hooks and effects · Debug · Medium*

> [!success]- Interview answer
>
> Filtered rows are determined by current inputs, so I compute them while rendering. Copying them in an effect first commits an old list and then schedules another render. Export belongs in the click handler because a user explicitly requested it. An effect is appropriate for synchronizing an external resource such as a subscription.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> type Props = {rows: string[]; query: string; download: (items: string[]) => void};
> export default function Matches({rows, query, download}: Props) {
>   const visible = rows.filter(name => name.includes(query));
>   return <>
>     <output>{visible.join(", ")}</output>
>     <button type="button" onClick={() => download(visible)}>Export</button>
>   </>;
> }
> ~~~
>
> With tea and toast, changing the query from t to ea immediately produces tea. No download runs until Export is clicked. The handler then sends the same filtered list the user saw. A later query change cannot trigger another export on its own.

> [!question]- Interviewer follow-ups
>
> **When would you cache the filter?** Profile with representative data. Memoize expensive work when the same rows and query recur across renders.
>
> **What if users can edit the filtered list?** Store their edits by row ID and derive the view from source plus edits.
>
> **Should a server search run during render?** Use a data loader or a managed request with cleanup. Starting a fresh fetch during each render risks duplicate work.

> [!hint]- Quick revision
>
> Calculate from inputs, act on intent and synchronize external systems.
>
> **Search terms** · derived state, redundant effect, event handler, filtering
>
> [Reference](https://react.dev/learn/you-might-not-need-an-effect)
>
> [Related question REACT-023](<04 - React Requests and server state.md#react-023>) · [Return to ranked index](<00 - React Interview Index.md>)

## REACT-011

Why does returning early before a hook sometimes break the next render? Refactor a conditional subscription.

*Rank 14 · Hooks and effects · Explain · Easy*

> [!success]- Interview answer
>
> React associates ordinary hook calls with their order in a component. If a render returns before an effect that ran previously, React can see fewer calls than expected. I keep the hook unconditional and decide inside its callback whether the subscription should exist.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> import {useEffect, useState} from "react";
> type Subscribe = (receive: (s: string) => void) => () => void;
> export default function Feed({enabled, subscribe}: {
>   enabled: boolean; subscribe: Subscribe;
> }) {
>   const [last, setLast] = useState("Waiting");
>   useEffect(() => {
>     if (!enabled) return;
>     return subscribe(setLast);
>   }, [enabled, subscribe]);
>   if (!enabled) return null;
>   return <output>{last}</output>;
> }
> ~~~
>
> Mount disabled and count zero listeners. Enable the feed, emit A and observe A. Disable it and confirm cleanup removes the listener. Re-enable and the previous A remains until another message arrives because Feed itself stayed mounted.

> [!question]- Interviewer follow-ups
>
> **Can I conditionally render a child instead?** Yes. A child can call its own hooks at the top level. Removing that child also discards its local state.
>
> **Why might a parent update reconnect the feed?** A newly allocated subscribe function changes the effect dependency. Keep it stable when its meaning is unchanged.
>
> **How would you catch this before runtime?** Enable the React Hooks rules in linting and exercise both transitions in a component test.

> [!hint]- Quick revision
>
> Call hooks consistently. Gate the resource inside the effect.
>
> **Search terms** · hook order, early return, conditional effect, cleanup
>
> [Reference](https://react.dev/reference/rules/rules-of-hooks)
>
> [Related question REACT-008](<02 - React Hooks and effects.md#react-008>) · [Return to ranked index](<00 - React Interview Index.md>)

## REACT-012

When should a value live in a ref instead of state? Implement focus after a validation failure and show an error message.

*Rank 16 · Hooks and effects · Compare · Easy*

> [!success]- Interview answer
>
> I use state for the error because displaying it requires a render. A ref keeps a stable handle to the input across renders. Updating current alone does not refresh the screen. Here the input already exists when validation fails, so the submit handler can focus it directly.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> import {useId, useRef, useState} from "react";
> export default function NameForm() {
>   const field = useRef<HTMLInputElement>(null);
>   const [error, setError] = useState("");
>   const errorId = useId();
>   return <form onSubmit={e => {
>     e.preventDefault();
>     if (!field.current?.value.trim()) {
>       setError("Enter your name");
>       field.current?.focus();
>     } else setError("");
>   }}>
>     <label>Name<input ref={field} aria-invalid={!!error}
>       aria-describedby={errorId} /></label>
>     <p id={errorId} role="alert">{error}</p>
>     <button>Check</button>
>   </form>;
> }
> ~~~
>
> Submit spaces. The input receives focus and the alert region displays Enter your name. Submit Ana and the alert clears. Mount two forms and submit the second one with spaces. Focus and the accessible description should point to the second form’s input and error.

> [!question]- Interviewer follow-ups
>
> **What if the field mounts only after failure?** Focus it through a callback ref or an effect after the commit that creates it.
>
> **Why use optional access?** The ref can be null before attachment or after removal.
>
> **Why use useId here?** Each form needs a distinct ID so its input refers to its own error. The wrapping label already associates itself with its own input.

> [!hint]- Quick revision
>
> Visible changes need state. DOM operations need a committed handle.
>
> **Search terms** · useRef, focus, aria-describedby, validation
>
> [Reference](https://react.dev/learn/manipulating-the-dom-with-refs)
>
> [Related question REACT-035](<06 - React Forms and input.md#react-035>) · [Return to ranked index](<00 - React Interview Index.md>)

## REACT-013

Adding an options object to an effect dependency array causes endless reconnects. How do you remove the instability while keeping dependencies honest?

*Rank 21 · Hooks and effects · Debug · Medium*

> [!success]- Interview answer
>
> React compares each dependency with Object.is. An object literal created in the component has a new identity on each render. A reconnect that updates state can then trigger a feedback loop. I build the options inside the effect and list the actual reactive inputs, including the connection factory if it comes from props.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> import {useEffect} from "react";
> type Open = (options: {host: string; room: string}) => () => void;
> export default function Room({host, room, open, draft}: {
>   host: string; room: string; open: Open; draft: string;
> }) {
>   useEffect(() => {
>     const options = {host, room};
>     return open(options);
>   }, [host, room, open]);
>   return <output>{draft}</output>;
> }
> ~~~
>
> Pass a stable open function that logs opens and closes. Type five characters into the parent draft. The output changes five times without any connection churn. Change room from A to B and expect close A before open B. Count active connections after setup to account for development checks.

> [!question]- Interviewer follow-ups
>
> **Why avoid an empty array?** The connection would keep the original host and room after navigation.
>
> **Would useMemo work?** It can stabilize an object, but creating it inside setup removes the need for a cache and keeps the resource inputs explicit.
>
> **What if open changes every render?** Move a stateless factory outside the parent or stabilize it with the dependencies it actually captures.

> [!hint]- Quick revision
>
> Track the identity of each dependency and the state update that closes the loop.
>
> **Search terms** · dependency array, Object.is, effect loop, connection churn
>
> [Reference](https://react.dev/learn/removing-effect-dependencies)
>
> [Related question REACT-008](<02 - React Hooks and effects.md#react-008>) · [Return to ranked index](<00 - React Interview Index.md>)

## REACT-014

Two components call useOnlineStatus. What do they share and how would you avoid opening duplicate external subscriptions?

*Rank 25 · Hooks and effects · Design · Medium*

> [!success]- Interview answer
>
> Calling the same custom hook shares its implementation. Each caller still gets separate hook state and effects. To share one browser subscription I put the listener registry outside the components, then use useSyncExternalStore to subscribe each caller to a stable snapshot.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> import {useSyncExternalStore} from "react";
> const listeners = new Set<() => void>();
> function notify() { listeners.forEach(fn => fn()); }
> function subscribe(fn: () => void) {
>   listeners.add(fn);
>   if (listeners.size === 1) {
>     window.addEventListener("online", notify);
>     window.addEventListener("offline", notify);
>   }
>   return () => {
>     listeners.delete(fn);
>     if (!listeners.size) {
>       window.removeEventListener("online", notify);
>       window.removeEventListener("offline", notify);
>     }
>   };
> }
> const read = () => navigator.onLine;
> export function useOnlineStatus() {
>   return useSyncExternalStore(subscribe, read, () => true);
> }
> ~~~
>
> Mount a header and a checkout banner. Two React listeners share one browser listener for each event. Remove the header and toggle offline. The banner still updates. Remove the banner and both browser listeners detach. The server and hydration pass assume online until the browser snapshot is read.

> [!question]- Interviewer follow-ups
>
> **Why return a boolean?** Equal primitive snapshots compare equal. A new object on every read could cause repeated renders.
>
> **Does online prove checkout works?** It is a connectivity hint. Handle a failed checkout request independently.
>
> **What about private server data?** Scope user-specific stores to a request. This registry subscribes only in the browser and contains no user records.

> [!hint]- Quick revision
>
> Share the external resource explicitly. Subscribe on first use and detach on last release.
>
> **Search terms** · custom hooks, useSyncExternalStore, snapshot, listener registry
>
> [Reference](https://react.dev/reference/react/useSyncExternalStore)
>
> [Related question REACT-008](<02 - React Hooks and effects.md#react-008>) · [Return to ranked index](<00 - React Interview Index.md>)

## REACT-015

A tooltip flashes at the wrong position before settling. When would you measure in useLayoutEffect instead of useEffect?

*Rank 34 · Hooks and effects · Choose · Medium*

> [!success]- Interview answer
>
> If a tooltip needs its own height to choose a side, I render it, measure the committed DOM in useLayoutEffect and update its position before paint. A passive effect can run after paint, exposing the first guess. Layout effects block painting, so I reserve them for visible corrections that cannot wait.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> import {useLayoutEffect, useRef, useState} from "react";
> export default function Tip({top, bottom, text}: {
>   top: number; bottom: number; text: string;
> }) {
>   const ref = useRef<HTMLDivElement>(null);
>   const [y, setY] = useState(bottom);
>   useLayoutEffect(() => {
>     const h = ref.current!.getBoundingClientRect().height;
>     setY(top >= h + 4 ? top - h - 4 : bottom + 4);
>   }, [top, bottom, text]);
>   return <div role="tooltip" ref={ref}
>     style={{position: "fixed", top: y, left: 8}}>{text}</div>;
> }
> ~~~
>
> Assume a client-only tooltip with sufficient room below and anchor coordinates relative to the viewport. At top 50 and measured height 30 it settles at 16. At top 10 and bottom 32 it moves below to 36. Inspect frames for a flash before the correction.

> [!question]- Interviewer follow-ups
>
> **What if the font loads later?** Observe size changes and recompute placement when height changes.
>
> **What if the user scrolls?** Refresh the anchor rectangle or dismiss the tip and remove any installed listeners.
>
> **Why avoid repeated measurements in a loop?** Alternating DOM writes and layout reads can force repeated synchronous layout. Batch the reads.

> [!hint]- Quick revision
>
> Measure after commit and before paint only when the first visible frame depends on it.
>
> **Search terms** · useLayoutEffect, tooltip, getBoundingClientRect, paint
>
> [Reference](https://react.dev/reference/react/useLayoutEffect)
>
> [Related question REACT-012](<02 - React Hooks and effects.md#react-012>) · [Return to ranked index](<00 - React Interview Index.md>)
