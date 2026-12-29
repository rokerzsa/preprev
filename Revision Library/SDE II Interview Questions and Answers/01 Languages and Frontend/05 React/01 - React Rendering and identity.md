# React · Rendering and identity

[React interview index](<00 - React Interview Index.md>)

[Rank 1 · REACT-001](#react-001) · [Rank 2 · REACT-002](#react-002) · [Rank 4 · REACT-003](#react-003) · [Rank 13 · REACT-004](#react-004) · [Rank 27 · REACT-005](#react-005) · [Rank 41 · REACT-006](#react-006) · [Rank 50 · REACT-007](#react-007)

## REACT-001

What causes a component to render again? If a parent renders twice with identical output, what changes in the DOM?

*Rank 1 · Rendering and identity · Trace · Easy*

> [!success]- Interview answer
>
> A state update, a parent rendering, a changed context subscription or an external store update can cause React to call a component again. Rendering calculates the next tree. React matches it to the previous tree and commits the necessary changes. With the same element types, keys, text and properties, a repeated render can require zero DOM mutations.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> import {useState} from "react";
> function Field() {
>   return <input aria-label="Draft" defaultValue="A" />;
> }
> export default function Example() {
>   const [, refresh] = useState(0);
>   return <><Field /><button onClick={() => refresh(n => n + 1)}>
>     Refresh
>   </button></>;
> }
> ~~~
>
> Type B after A and click Refresh twice. The parent updates a hidden counter. Field can run again, but the existing uncontrolled input keeps AB. Save a reference to the input before clicking and compare it with the node afterward. A stable reference shows reuse even if the browser moves focus to the button.

> [!question]- Interviewer follow-ups
>
> **Would memo change the outcome?** It could skip Field when its props are unchanged. The input should retain AB either way.
>
> **Does a render log prove a commit?** React can discard work before committing it. Inspect commits in the Profiler and mutations in the DOM.
>
> **What would erase the draft?** Changing the key on Field would start a new instance with the initial value A.

> [!hint]- Quick revision
>
> Trace the trigger, the calculated tree and the committed change separately.
>
> **Search terms** · render, commit, reconciliation, DOM reuse
>
> [Reference](https://react.dev/learn/render-and-commit)
>
> [Related question REACT-003](<01 - React Rendering and identity.md#react-003>) · [Return to ranked index](<00 - React Interview Index.md>)

## REACT-002

Starting at zero, why do three setCount(count + 1) calls in one click show 1? Predict the result after replacing the middle call with an updater.

*Rank 2 · Rendering and identity · Trace · Easy*

> [!success]- Interview answer
>
> The click handler reads one snapshot of count. Each direct call queues a replacement of 1. Replacing just the middle call with an increment function still gives 1 because the last replacement overwrites its result. Three functional increments compose and give 3.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> import {useState} from "react";
> export default function Example() {
>   const [count, setCount] = useState(0);
>   function increment() {
>     setCount(count + 1);
>     setCount(n => n + 1);
>     setCount(count + 1);
>   }
>   return <button onClick={increment}>{count}</button>;
> }
> ~~~
>
> The first click processes 0 → 1 → 2 → 1. The next click starts at 1 and queues replace with 2, increment to 3, then replace with 2. If you start from zero and change the last line of the displayed example to an updater too, React queues one replacement and two increments, so the result is 3.

> [!question]- Interviewer follow-ups
>
> **Why does logging count immediately still print zero?** The running handler retains its original snapshot until it finishes.
>
> **Does batching discard the middle step?** React processes the queue in order. Batching lets it display the result together.
>
> **Can an updater submit analytics?** Keep it pure because React may invoke it again during development. Record the click in the handler.

> [!hint]- Quick revision
>
> Write each queued operation as replace or transform, then evaluate left to right.
>
> **Search terms** · state snapshot, batching, updater queue
>
> [Reference](https://react.dev/learn/queueing-a-series-of-state-updates)
>
> [Related question REACT-001](<01 - React Rendering and identity.md#react-001>) · [Return to ranked index](<00 - React Interview Index.md>)

## REACT-003

After sorting an editable table, a draft appears under the wrong customer. How do keys, position and component type explain it?

*Rank 4 · Rendering and identity · Debug · Medium*

> [!success]- Interview answer
>
> React uses the parent, sibling key and element type to match children between renders. With index keys the first input still belongs to position zero after a reorder. Its local draft can now sit beside another customer. A stable customer ID lets the draft follow that customer within the list.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> import {useState} from "react";
> export default function Example() {
>   const [ids, setIds] = useState(["Ana", "Bo"]);
>   return <>
>     <button onClick={() => setIds(old => [...old].reverse())}>Reverse</button>
>     {ids.map(id => <label key={id}>{id}<input /></label>)}
>   </>;
> }
> ~~~
>
> Treat Ana and Bo as unique immutable IDs here. Type paid beside Ana and reverse the list. Ana moves to second position with paid intact. Repeat with the array index as the label key and paid stays in the first input beside Bo. The label is the direct child being matched.

> [!question]- Interviewer follow-ups
>
> **Why avoid a random key?** A fresh key on every render discards state and can lose focus.
>
> **Must IDs be globally unique?** They need to be unique among the siblings being matched.
>
> **What if filtering removes Ana?** Unmounting discards local state. Persist the draft by customer ID above the filtered list if it must survive.

> [!hint]- Quick revision
>
> Track the identity of the direct child before and after the reorder.
>
> **Search terms** · keys, list sorting, reconciliation, uncontrolled input
>
> [Reference](https://react.dev/learn/rendering-lists)
>
> [Related question REACT-001](<01 - React Rendering and identity.md#react-001>) · [Return to ranked index](<00 - React Interview Index.md>)

## REACT-004

A cart mutates an item and sets the same array back. Why might the screen stay stale? Update one item while preserving other identities.

*Rank 13 · Rendering and identity · Code · Medium*

> [!success]- Interview answer
>
> React can skip an update when the next array is identical by Object.is. Mutation also changes data held by previous snapshots. I replace the array and the changed item while retaining references to the other items. A functional setter keeps consecutive updates based on the latest queued state.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> import {useState} from "react";
> type Item = {id: string; qty: number};
> export default function Cart({initial}: {initial: Item[]}) {
>   const [items, setItems] = useState(initial);
>   function add(id: string) {
>     setItems(old => old.map(item => item.id === id
>       ? {...item, qty: item.qty + 1} : item));
>   }
>   return <>{items.map(item =>
>     <button type="button" key={item.id} onClick={() => add(item.id)}>
>       {item.id} {item.qty}
>     </button>)}</>;
> }
> ~~~
>
> Start with A at 1 and B at 2. Click A twice. A reaches 3, B stays at 2 and the original A remains at 1. Comparing snapshots, the new array and A have different identities while B is shared. That lets a memoized row receiving B as its only prop skip work.

> [!question]- Interviewer follow-ups
>
> **Is copying the array enough?** Its entries still point to the original objects. Mutating a copied array’s first item leaks into the old snapshot.
>
> **What if quantity is nested?** Copy every changed ancestor down to the quantity field.
>
> **How much work does map do?** It visits all n entries and allocates n slots. For large collections measure whether normalized state and per-row subscriptions help.

> [!hint]- Quick revision
>
> Copy the path to the changed value. Share untouched siblings.
>
> **Search terms** · immutable update, Object.is, structural sharing, array map
>
> [Reference](https://react.dev/learn/updating-arrays-in-state)
>
> [Related question REACT-002](<01 - React Rendering and identity.md#react-002>) · [Return to ranked index](<00 - React Interview Index.md>)

## REACT-005

Why must rendering be pure if React can interrupt or repeat work? Where would you record a purchase metric?

*Rank 27 · Rendering and identity · Explain · Medium*

> [!success]- Interview answer
>
> Rendering computes a proposed UI from props, state and context. React may abandon that attempt or call it again. Charging a card or recording a conversion there could count a purchase that never happened. I associate the purchase metric with a confirmed order and use its stable ID for deduplication.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> type Receipt = {id: string};
> export async function buy(
>   submit: () => Promise<Receipt>,
>   record: (id: string) => Promise<void>,
>   report: (error: unknown) => void
> ) {
>   const receipt = await submit();
>   try { await record(receipt.id); }
>   catch (error) { report(error); }
>   return receipt;
> }
> ~~~
>
> Call buy from the purchase event handler. A rejected submit produces no conversion. If submit returns order 42 and analytics fails, the example uses a nonthrowing reporter so the confirmed receipt still reaches the caller. Rendering the receipt three times adds no events. For durable business counts, record the event with the order on the server.

> [!question]- Interviewer follow-ups
>
> **Can an event handler run twice?** A double click or retry can issue two commands. Use a server idempotency key for the purchase attempt.
>
> **Why avoid a mount effect for conversion?** Revisiting a receipt could count the same order again.
>
> **Is local mutation always impure?** Building a fresh local array is fine. Mutating a prop or shared object during rendering changes another observer’s inputs.

> [!hint]- Quick revision
>
> A render attempt proves no purchase. Count confirmed orders by identity.
>
> **Search terms** · purity, abandoned render, analytics, idempotency
>
> [Reference](https://react.dev/learn/keeping-components-pure)
>
> [Related question REACT-010](<02 - React Hooks and effects.md#react-010>) · [Return to ranked index](<00 - React Interview Index.md>)

## REACT-006

An input loses focus on every keystroke even with a stable key. What happens if its component is defined inside the parent?

*Rank 41 · Rendering and identity · Debug · Medium*

> [!success]- Interview answer
>
> Each parent render creates a new function when Field is declared inside it. React sees a different component type at the same position. Even a stable key cannot preserve the old input across that type change. I move Field to module scope and pass the current value and change callback as props.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> import {useState} from "react";
> function Field({text, edit}: {text: string; edit: (v: string) => void}) {
>   return <label>Title<input value={text}
>     onChange={e => edit(e.currentTarget.value)} /></label>;
> }
> export default function Editor() {
>   const [text, edit] = useState("");
>   return <Field key="title" text={text} edit={edit} />;
> }
> ~~~
>
> Focus the input, save its DOM reference and type abc. The same node should still be active after each update. Move the Field declaration inside Editor to reproduce the bug. Parent state can preserve the first character even though the input node was replaced.

> [!question]- Interviewer follow-ups
>
> **Would wrapping the nested declaration in memo help?** Calling memo inside Editor still creates a new component type each render.
>
> **Can an inline event handler cause this remount?** A changed callback prop alone does not change the element type.
>
> **What else would you inspect?** Check ancestor keys and conditional wrappers. Replacing an ancestor also destroys its descendants.

> [!hint]- Quick revision
>
> Compare component type, sibling key and parent identity before investigating focus code.
>
> **Search terms** · nested component, remount, focus loss, stable key
>
> [Reference](https://react.dev/learn/preserving-and-resetting-state)
>
> [Related question REACT-003](<01 - React Rendering and identity.md#react-003>) · [Return to ranked index](<00 - React Interview Index.md>)

## REACT-007

A click in a nested toolbar triggers both the row action and form submission. How do React propagation and native defaults differ?

*Rank 50 · Rendering and identity · Trace · Medium*

> [!success]- Interview answer
>
> The click bubbles through React handlers and the browser can also perform a default action. A button inside a form defaults to submit in this case. I give the toolbar control type button and stop its click from reaching the row. The form’s submit handler separately decides whether native navigation is appropriate.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> export default function Row({open, pin, save}: {
>   open: () => void; pin: () => void; save: () => void;
> }) {
>   return <form onSubmit={e => { e.preventDefault(); save(); }}>
>     <div onClick={open}>
>       <button type="button">Open order</button>
>       <div role="group" aria-label="Actions">
>         <button type="button" onClick={e => {
>           e.stopPropagation();
>           pin();
>         }}>Pin</button>
>       </div>
>     </div>
>     <button type="submit">Save</button>
>   </form>;
> }
> ~~~
>
> Click Pin and expect one pin, zero opens and zero saves. Click Open order and its click bubbles to the row once. Click Save and the submit event calls save without document navigation. Remove stopPropagation and Pin also opens the row. Remove type button from Pin and it can submit even with propagation stopped.

> [!question]- Interviewer follow-ups
>
> **What about onClickCapture on the row?** It runs before the target handler. A later stop cannot undo it.
>
> **Would preventDefault alone silence the row?** No. It cancels a cancelable default while propagation can continue.
>
> **How could you simplify the design?** Put open directly on the explicit Open order button and remove the row listener if the whole row need not be clickable.

> [!hint]- Quick revision
>
> Trace capture, target, bubble and default action separately.
>
> **Search terms** · event propagation, button type, submit, preventDefault, stopPropagation
>
> [Reference](https://react.dev/learn/responding-to-events)
>
> [Related question REACT-047](<08 - React Accessibility and testing.md#react-047>) · [Return to ranked index](<00 - React Interview Index.md>)
