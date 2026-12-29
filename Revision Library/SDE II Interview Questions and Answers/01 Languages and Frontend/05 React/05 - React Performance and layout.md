# React · Performance and layout

[React interview index](<00 - React Interview Index.md>)

[Rank 9 · REACT-029](#react-029) · [Rank 15 · REACT-030](#react-030) · [Rank 26 · REACT-031](#react-031) · [Rank 32 · REACT-032](#react-032) · [Rank 38 · REACT-033](#react-033) · [Rank 45 · REACT-034](#react-034)

## REACT-029

When do memo, useMemo and useCallback help a filtered table? Show how one unstable prop can defeat the optimization.

*Rank 9 · Performance and layout · Choose · Medium*

> [!success]- Interview answer
>
> I profile a slow interaction first. Memo lets a child skip a parent-driven render when its props compare equal. useMemo can cache an expensive filter and preserve the result array. useCallback can keep a handler stable for that child. One fresh object or function can defeat the whole props comparison.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> import {memo, useCallback, useMemo, useState} from "react";
> type Props = {rows: readonly string[]; pick: (id: string) => void};
> const Table = memo(function Table({rows, pick}: Props) {
>   return <table><tbody>{rows.map(id =>
>     <tr key={id}><td><button onClick={() => pick(id)}>{id}</button></td></tr>
>   )}</tbody></table>;
> });
> export default function Page({rows, q}: {rows: string[]; q: string}) {
>   const [selected, select] = useState("");
>   const visible = useMemo(() => rows.filter(id => id.includes(q)), [rows, q]);
>   const pick = useCallback((id: string) => select(id), []);
>   return <><Table rows={visible} pick={pick} /><output>{selected}</output></>;
> }
> ~~~
>
> With unique IDs AB and AC and query A, click AB. The output changes while Table can reuse both props. Compare commits after passing a fresh inline wrapper as pick. In a build without automatic memoization that wrapper breaks equality. Change the query to C and expect only AC. Compare commit durations over repeated selections before keeping the caches.

> [!question]- Interviewer follow-ups
>
> **Can I simplify pick?** Yes. The setter itself has stable identity and can accept a string here.
>
> **Why are inline handlers inside Table fine?** They are created only when Table already renders. They do not participate in its incoming props comparison.
>
> **What if filtering dominates every keystroke?** Each changed query invalidates the cache. Measure indexing, deferral or moving filtering to a worker.

> [!hint]- Quick revision
>
> Find the expensive child and track exactly which reference changes.
>
> **Search terms** · memo, useMemo, useCallback, profiler, prop identity
>
> [Reference](https://react.dev/reference/react/memo)
>
> [Related question REACT-017](<03 - React State ownership and distribution.md#react-017>) · [Return to ranked index](<00 - React Interview Index.md>)

## REACT-030

Typing lags in a 20,000-row results page. How would you isolate network, render, layout and paint costs before changing code?

*Rank 15 · Performance and layout · Diagnose · Hard*

> [!success]- Interview answer
>
> I reproduce the same keystrokes against a fixed dataset and separate input feedback from time to fresh results. The Network panel shows latency and payloads. React Profiler identifies expensive component updates. A browser performance trace shows JavaScript, layout and paint. I vary one cost at a time before choosing an optimization.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> import {Profiler, type ProfilerOnRenderCallback} from "react";
> const record: ProfilerOnRenderCallback = (id, phase, ms) =>
>   console.log(id, phase, ms.toFixed(1));
> export default function Results({rows, query}: {
>   rows: readonly string[]; query: string;
> }) {
>   return <Profiler id="results" onRender={record}>
>     <List rows={rows} query={query} />
>   </Profiler>;
> }
> function List({rows, query}: {rows: readonly string[]; query: string}) {
>   return <ul>{rows.filter(id => id.includes(query))
>     .map(id => <li key={id}>{id}</li>)}</ul>;
> }
> ~~~
>
> Use unique strings for 20,000 IDs with a profiling-enabled build. For a simulated trace, suppose local rows still yield 85 ms of React render work and 42 ms of layout. Keep the full filter but render only the first 50 matches. If both costs fall sharply, investigate windowing. If render stays high, time the filter separately. The Profiler callback alone cannot measure paint or network latency.

> [!question]- Interviewer follow-ups
>
> **Would debouncing help?** It can reduce requests. It leaves the cost of rendering one large response intact.
>
> **Why profile inside List’s parent?** Work done before returning the Profiler element lies outside its subtree. Here List performs the filter inside it.
>
> **How would you verify improvement?** Replay the same queries on target hardware. Compare input-to-paint latency, result freshness and keyboard navigation before and after.

> [!hint]- Quick revision
>
> Separate waiting for bytes, calculating results, rendering nodes and painting pixels.
>
> **Search terms** · Profiler, actualDuration, layout, paint, virtualization
>
> [Reference](https://react.dev/reference/react/Profiler)
>
> [Related question REACT-029](<05 - React Performance and layout.md#react-029>) · [Return to ranked index](<00 - React Interview Index.md>)

## REACT-031

How do useTransition and useDeferredValue keep typing responsive? Which update must stay urgent and will either reduce request count?

*Rank 26 · Performance and layout · Compare · Medium*

> [!success]- Interview answer
>
> The controlled input must update immediately. With useDeferredValue I can let a slow subtree keep rendering an older query while React prepares the new one. With useTransition I explicitly mark a separate state update as interruptible and can show a pending indicator. Neither API guarantees fewer network requests.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> import {memo, useDeferredValue, useState} from "react";
> const Matches = memo(function Matches({q, rows}: {q: string; rows: string[]}) {
>   return <ul>{rows.filter(id => id.includes(q))
>     .map(id => <li key={id}>{id}</li>)}</ul>;
> });
> export default function Search({rows}: {rows: string[]}) {
>   const [text, set] = useState("");
>   const q = useDeferredValue(text);
>   return <>
>     <label>Find<input value={text} onChange={e => set(e.target.value)} /></label>
>     <section aria-busy={q !== text}><Matches q={q} rows={rows} /></section>
>   </>;
> }
> ~~~
>
> With a stable array of unique IDs, type ca then cat. The field should display cat immediately. While the deferred query is still ca, Matches can skip the urgent render because its props match. The list eventually shows cat matches. On a fast device the intermediate state may be too short to see.

> [!question]- Interviewer follow-ups
>
> **How would a transition differ?** Set the field immediately and call startTransition around a separate setQuery update.
>
> **Why memoize Matches?** Otherwise the parent’s urgent render can still run the expensive child with the old query.
>
> **Can this interrupt one huge synchronous filter?** React cannot preempt a single running JavaScript function. Index the data or use a worker for that bottleneck.

> [!hint]- Quick revision
>
> Keep typing urgent. Defer costly UI work and control network frequency independently.
>
> **Search terms** · useDeferredValue, useTransition, urgent input, scheduling
>
> [Reference](https://react.dev/reference/react/useDeferredValue)
>
> [Related question REACT-030](<05 - React Performance and layout.md#react-030>) · [Return to ranked index](<00 - React Interview Index.md>)

## REACT-032

How would you virtualize a table with variable row heights without breaking focus or losing edits?

*Rank 32 · Performance and layout · Design · Hard*

> [!success]- Interview answer
>
> I keep row data, edits and logical focus keyed by record ID outside recycled rows. I estimate heights, measure mounted rows with ResizeObserver and maintain cumulative offsets. The visible range comes from scroll position and viewport height plus overscan. If a measurement above the viewport changes, I compensate so the first visible record stays anchored.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> type Row = {id: string; height: number};
> export function windowIds(rows: Row[], top: number, height: number,
>   focused: string | null, overscan = 100) {
>   let y = 0;
>   return rows.flatMap(row => {
>     const start = y;
>     y += row.height;
>     return (start < top + height + overscan && y > top - overscan)
>       || row.id === focused ? [{id: row.id, start}] : [];
>   });
> }
> ~~~
>
> For A, B and C with heights 30, 70 and 40, viewport [40, 100) and zero overscan, only B intersects. If A has focus, retain it too. When A grows by 20, move scrollTop to 60 to preserve the offset within B. Position mounted rows at their starts inside a spacer representing the full height.

> [!question]- Interviewer follow-ups
>
> **Does this scan scale?** It is a linear reference implementation. Use binary search on cumulative offsets or a tree supporting prefix sums and height updates.
>
> **How does keyboard navigation cross a window?** Scroll the target into range, wait for mount, then focus it. Keep the previous focus target alive until transfer.
>
> **What about assistive technology?** Preserve table semantics and communicate logical row count and indices. Offer pagination if virtualization makes navigation unreliable.

> [!hint]- Quick revision
>
> Virtualize nodes while retaining identity, drafts, focus and scroll position.
>
> **Search terms** · windowing, overscan, ResizeObserver, scroll anchoring
>
> [Reference](https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserver)
>
> [Related question REACT-030](<05 - React Performance and layout.md#react-030>) · [Return to ranked index](<00 - React Interview Index.md>)

## REACT-033

A flex child with a long filename pushes the page wider than the viewport. How do you diagnose and fix it?

*Rank 38 · Performance and layout · Debug · Medium*

> [!success]- Interview answer
>
> I compare scrollWidth with clientWidth and inspect the flex item’s computed minimum size. With an unbroken filename, the automatic minimum can keep a flex item wider than the space available. I let the text item shrink with minWidth zero, then choose wrapping or truncation deliberately. I also inspect padding, borders and any fixed-width ancestors.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> export default function FileRow({name}: {name: string}) {
>   return <div style={{display: "flex", width: "100%", boxSizing: "border-box",
>     padding: 8, border: "1px solid", gap: 8}}>
>     <span style={{flex: "1 1 auto", minWidth: 0,
>       overflowWrap: "anywhere"}}>{name}</span>
>     <button type="button" style={{flex: "0 0 72px", boxSizing: "border-box"}}>Open</button>
>   </div>;
> }
> ~~~
>
> Inside 320 CSS pixels, padding and borders consume 18 pixels. Subtract the 8-pixel gap and a 72-pixel border-box button, leaving 222 for the name. Try 200 unbroken characters and verify wrapping, then zoom and check the control remains reachable.

> [!question]- Interviewer follow-ups
>
> **Why might flex-shrink alone fail?** Minimum size constraints still clamp the calculated width.
>
> **How would you keep one line?** Combine a shrinkable item with nowrap, hidden overflow and text-overflow ellipsis. Provide access to the full name.
>
> **Why avoid hiding overflow on the page?** It can conceal content or focus outlines while leaving the offending layout unchanged.

> [!hint]- Quick revision
>
> Find the overflowing element, calculate available space and inspect its minimum.
>
> **Search terms** · flexbox, min-width, box sizing, overflow-wrap
>
> [Reference](https://developer.mozilla.org/en-US/docs/Web/CSS/min-width)
>
> [Related question REACT-030](<05 - React Performance and layout.md#react-030>) · [Return to ranked index](<00 - React Interview Index.md>)

## REACT-034

Build a responsive card grid with aligned controls in each card. Where would you use CSS Grid, Flexbox and media queries?

*Rank 45 · Performance and layout · Choose · Medium*

> [!success]- Interview answer
>
> I use Grid for the card tracks because cards should line up across rows and columns. Inside each card a vertical flex layout pushes the action to the bottom, even with different title lengths. I let available width determine the column count and use a media query only for a separate design change.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> export default function Cards({titles}: {titles: string[]}) {
>   return <section className="cards">
>     <style>{`
>       .cards {display:grid; gap:16px;
>         grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr))}
>       .cards article {display:flex; flex-direction:column;
>         padding:12px; overflow-wrap:anywhere}
>       .cards a {margin-top:auto}
>       @media (max-width:480px) { .cards {gap:8px} }
>     `}</style>
>     {titles.map(title => <article key={title}>
>       <h2>{title}</h2><a href={"/items/"+encodeURIComponent(title)}>View {title}</a>
>     </article>)}
>   </section>;
> }
> ~~~
>
> Assume unique stable titles. At 800 pixels of container width, three 240-pixel tracks and two gaps fit. At 500 pixels, two fit with a 16-pixel gap. At 200 pixels the shared minimum shrinks to the available width. Check alignment within each grid row using a long title and a short one.

> [!question]- Interviewer follow-ups
>
> **Why auto-fit?** Unoccupied tracks collapse so existing cards can expand.
>
> **Why margin-top auto?** The link absorbs free space above it in the flex column.
>
> **When would you use a container query?** When the same grid appears in a sidebar and a full-width page and spacing should depend on its own width.

> [!hint]- Quick revision
>
> Grid aligns cards. Flex places actions. Test narrow containers and long content.
>
> **Search terms** · Grid, Flexbox, minmax, auto-fit, responsive layout
>
> [Reference](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout)
>
> [Related question REACT-033](<05 - React Performance and layout.md#react-033>) · [Return to ranked index](<00 - React Interview Index.md>)
