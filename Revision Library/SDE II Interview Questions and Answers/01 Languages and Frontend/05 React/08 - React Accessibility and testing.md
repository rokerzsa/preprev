# React · Accessibility and testing

[React interview index](<00 - React Interview Index.md>)

[Rank 24 · REACT-046](#react-046) · [Rank 37 · REACT-047](#react-047) · [Rank 39 · REACT-048](#react-048) · [Rank 44 · REACT-049](#react-049) · [Rank 49 · REACT-050](#react-050)

## REACT-046

How would you test loading, empty results, failure and retry for a search page without inspecting its hooks?

*Rank 24 · Accessibility and testing · Code · Medium*

> [!success]- Interview answer
>
> I control the request at the page boundary and interact with the rendered search box and buttons. A pending promise lets me observe loading before choosing a result. I assert visible outcomes, including removal of obsolete errors after retry. A test that resolves every request immediately can miss the loading state entirely.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> type Page = {
>   search: (term: string) => Promise<void>;
>   click: (label: string) => Promise<void>;
>   respond: (result: string[] | Error) => Promise<void>;
>   expectStatus: (text: string) => Promise<void>;
> };
> export async function exercise(ui: Page) {
>   await ui.search("tea");
>   await ui.expectStatus("Loading");
>   await ui.respond([]);
>   await ui.expectStatus("No matches");
>   await ui.search("coffee");
>   await ui.respond(new Error("offline"));
>   await ui.expectStatus("Search failed");
>   await ui.click("Retry");
>   await ui.expectStatus("Loading");
>   await ui.respond(["Coffee beans"]);
>   await ui.expectStatus("Coffee beans");
> }
> ~~~
>
> This is a test contract. Implement search by typing in the labeled field and submitting, click by accessible button name and respond by settling the oldest pending fake request. Actions finish after dispatch, before network settlement. The status assertion waits for exact text in the page’s single status region. Retry must request coffee again, so record and compare the submitted terms too.

> [!question]- Interviewer follow-ups
>
> **Why avoid fixed sleeps?** Scheduler timing varies. Wait for the expected DOM condition with a bounded timeout.
>
> **What if the route changes?** Unmount the page, reject the outstanding request and check the new route has no stale error or unhandled rejection.
>
> **What would make the test brittle?** Counting component renders or inspecting internal state ties the test to implementation choices.

> [!hint]- Quick revision
>
> Control request completion and assert what a user can observe at each step.
>
> **Search terms** · async UI test, loading, empty state, retry, accessible query
>
> [Reference](https://react.dev/reference/react/act)
>
> [Related question REACT-023](<04 - React Requests and server state.md#react-023>) · [Return to ranked index](<00 - React Interview Index.md>)

## REACT-047

A clickable div works with a mouse but fails keyboard testing. How do you choose between a button and an anchor and preserve visible focus?

*Rank 37 · Accessibility and testing · Debug · Easy*

> [!success]- Interview answer
>
> I use an anchor with an href for navigation and a native button for an action. Both supply focus and keyboard behavior. An anchor supports opening a new tab and copying its destination. A button activates with Enter or Space. I preserve visible focus so keyboard users can track their position.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> export default function Actions({id, pin}: {id: string; pin: () => void}) {
>   return <div className="actions">
>     <style>{".actions :focus-visible {outline: 3px solid currentColor; outline-offset: 3px}"}</style>
>     <a href={"/orders/" + encodeURIComponent(id)}>View order</a>
>     <button type="button" onClick={pin}>Pin order</button>
>   </div>;
> }
> ~~~
>
> Tab to View order and inspect the outline. Enter follows its URL. Return, tab to Pin order and press Space. The pin callback runs once and a surrounding form stays unsubmitted. Repeat with Enter. Check that the focus ring contrasts with the actual page background.

> [!question]- Interviewer follow-ups
>
> **Why avoid adding a key handler to the button?** Native activation already dispatches a click. A second handler can duplicate the action.
>
> **Does role button make a div equivalent?** It announces semantics but leaves focusability and keyboard behavior to the author.
>
> **How should a toggle announce its state?** Use aria-pressed on a consistently labeled toggle button.

> [!hint]- Quick revision
>
> Choose by action versus destination. Verify focus and activation from the keyboard.
>
> **Search terms** · semantic HTML, button, anchor, focus-visible
>
> [Reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button)
>
> [Related question REACT-038](<06 - React Forms and input.md#react-038>) · [Return to ranked index](<00 - React Interview Index.md>)

## REACT-048

Implement accessible tabs with typed props. How do you separate keyboard focus from activation when panels load slowly?

*Rank 39 · Accessibility and testing · Design · Hard*

> [!success]- Interview answer
>
> For slow panels I choose manual activation. Arrow keys move focus between tabs without loading content. Enter or Space activates the focused native button. The selected tab identifies the visible panel. I connect tabs and panels with unique IDs and keep one tab in the normal Tab sequence.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> import {useId, useRef, useState, type ReactNode} from "react";
> type Tab = {id: string; label: string; content: ReactNode};
> export default function Tabs({tabs}: {tabs: readonly [Tab, ...Tab[]]}) {
>   const uid = useId();
>   const [selected, select] = useState(tabs[0].id);
>   const refs = useRef<Array<HTMLButtonElement | null>>([]);
>   const n = tabs.length;
>   return <>
>     <div role="tablist" aria-label="Reports">
>       {tabs.map((t,i) => <button key={t.id} type="button" role="tab"
>         id={uid+"t"+i} aria-controls={uid+"p"+i}
>         aria-selected={selected === t.id} tabIndex={selected === t.id ? 0 : -1}
>         ref={el => { refs.current[i] = el; }}
>         onClick={() => select(t.id)}
>         onKeyDown={e => {
>           const next = {ArrowRight: (i+1)%n, ArrowLeft: (i+n-1)%n,
>             Home: 0, End: n-1};
>           const j = new Map(Object.entries(next)).get(e.key);
>           if (j !== undefined) { e.preventDefault(); refs.current[j]?.focus(); }
>         }}>{t.label}</button>)}
>     </div>
>     {tabs.map((t,i) => <section role="tabpanel" tabIndex={0} key={t.id}
>       id={uid+"p"+i} aria-labelledby={uid+"t"+i} hidden={selected !== t.id}>
>       {selected === t.id && t.content}
>     </section>)}
>   </>;
> }
> ~~~
>
> With a fixed Overview, Orders, Returns list, focus Overview and press Left. Focus wraps to Returns while Overview remains displayed. Press Space to activate Returns and mount its content. Tab should move to the active panel. Confirm the tab’s accessible name labels that panel.

> [!question]- Interviewer follow-ups
>
> **Why mount only selected content?** Hidden mounted components may still fetch. Unmounting also drops local state, so retain important drafts above the panels.
>
> **What if a selected tab disappears?** Choose a remaining neighbor, repair focus and update selection together. The example assumes a fixed list.
>
> **When is automatic activation appropriate?** When content is ready with negligible delay and arrow navigation stays responsive.

> [!hint]- Quick revision
>
> Focus navigates. Activation selects. Connect each tab and panel in both directions.
>
> **Search terms** · ARIA tabs, manual activation, keyboard, tabIndex
>
> [Reference](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/)
>
> [Related question REACT-036](<06 - React Forms and input.md#react-036>) · [Return to ranked index](<00 - React Interview Index.md>)

## REACT-049

A modal is hidden behind a header despite a huge z-index. How do stacking contexts, portals and React event bubbling interact?

*Rank 44 · Accessibility and testing · Debug · Medium*

> [!success]- Interview answer
>
> A descendant’s z-index competes inside its stacking context. An ancestor below the header can trap the entire subtree. Overflow clipping is another possible cause. A portal moves the DOM to an overlay host while preserving React ancestry, so a click can still reach a React parent. A native modal dialog can also enter the browser top layer.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> import {useRef} from "react";
> export default function Confirm() {
>   const dialog = useRef<HTMLDialogElement>(null);
>   return <div>
>     <button type="button" onClick={() => dialog.current?.showModal()}>
>       Review changes
>     </button>
>     <dialog ref={dialog} aria-label="Review changes" onClick={e => e.stopPropagation()}>
>       <p>Review your edits before saving.</p>
>       <button type="button" onClick={() => dialog.current?.close()}>Close</button>
>     </dialog>
>   </div>;
> }
> ~~~
>
> Place Confirm under a transformed container behind a fixed header. Open it with the keyboard. The modal should appear above the header, keep background controls inert and return focus to the trigger on close if it remains available. The propagation guard applies to clicks inside the dialog. If a containing row also handles the opening click, handle that trigger’s propagation separately. With a custom portal, use a body-level host and provide equivalent focus and dismissal behavior.

> [!question]- Interviewer follow-ups
>
> **Why might z-index 999999 fail?** A parent stacking context is ordered as one unit against its siblings.
>
> **Does a portal fix row clicks?** React events still bubble through the logical parent. Move the handler or stop propagation at the overlay.
>
> **Does stopPropagation cancel form submission?** No. Give non-submit controls type button or prevent the relevant default separately.

> [!hint]- Quick revision
>
> Inspect stacking and clipping in the DOM, then trace handlers through React ancestry.
>
> **Search terms** · portal, stacking context, dialog, top layer, focus restoration
>
> [Reference](https://react.dev/reference/react-dom/createPortal)
>
> [Related question REACT-047](<08 - React Accessibility and testing.md#react-047>) · [Return to ranked index](<00 - React Interview Index.md>)

## REACT-050

How would you prove a subscription releases the old room on prop changes and leaves no listeners after unmount under Strict Mode?

*Rank 49 · Accessibility and testing · Code · Medium*

> [!success]- Interview answer
>
> I inject a connection factory that records every live subscription using a unique token. I mount the actual component under root Strict Mode, check the live set after effects settle, switch rooms and unmount. Counting total setup calls would confuse a development cleanup probe with a leak.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> type Connect = (room: string) => () => void;
> export async function verify(
>   renderRoom: (room: string, connect: Connect) => Promise<void>,
>   unmount: () => Promise<void>
> ) {
>   const live = new Map<symbol, string>();
>   const connect: Connect = room => {
>     const token = Symbol();
>     live.set(token, room);
>     return () => { live.delete(token); };
>   };
>   function expectRooms(...rooms: string[]) {
>     if (JSON.stringify([...live.values()]) !== JSON.stringify(rooms))
>       throw Error("Unexpected live rooms");
>   }
>   await renderRoom("A", connect);
>   expectRooms("A");
>   await renderRoom("B", connect);
>   expectRooms("B");
>   await unmount();
>   expectRooms();
> }
> ~~~
>
> Use the [Chat subscription example](<02 - React Hooks and effects.md#react-008>). Have renderRoom update the same root inside React act with StrictMode surrounding Chat. Wrap root.unmount in act too. If cleanup is omitted, the map can contain two A tokens after the development probe or retain A alongside B. Either violates the assertion.

> [!question]- Interviewer follow-ups
>
> **Why use symbols instead of room names as keys?** Two leaked listeners for A must occupy separate entries.
>
> **Would remounting on every update test the same thing?** It could hide a missing room dependency. Keep the same component identity for the switch.
>
> **How would you verify message delivery?** Retain callbacks in the fake and emit in both rooms after switching. Only B should update the screen.

> [!hint]- Quick revision
>
> Check live resources after each committed transition and after disposal.
>
> **Search terms** · StrictMode, act, cleanup test, subscription leak
>
> [Reference](https://react.dev/reference/react/act)
>
> [Related question REACT-008](<02 - React Hooks and effects.md#react-008>) · [Return to ranked index](<00 - React Interview Index.md>)
