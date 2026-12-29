# React · State ownership and distribution

[React interview index](<00 - React Interview Index.md>)

[Rank 5 · REACT-016](#react-016) · [Rank 6 · REACT-017](#react-017) · [Rank 11 · REACT-018](#react-018) · [Rank 20 · REACT-019](#react-019) · [Rank 28 · REACT-020](#react-020) · [Rank 33 · REACT-021](#react-021) · [Rank 42 · REACT-022](#react-022)

## REACT-016

Where would you store a search draft, applied filters, selected result, matching count and fetched rows if Back must restore the search?

*Rank 5 · State ownership and distribution · Design · Medium*

> [!success]- Interview answer
>
> I keep unfinished typing local. Applying a filter navigates to a URL that describes the committed search, sort, page and selected result if Back must restore it. The data cache owns results by query, and the visible count comes from the rows. For paginated data the server supplies the total.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> type Row = {id: string; title: string};
> export default function Results({search, rows}: {
>   search: string; rows: readonly Row[];
> }) {
>   const params = new URLSearchParams(search);
>   const selectedId = params.get("id");
>   const selected = rows.find(row => row.id === selectedId);
>   const selection = selectedId === null ? "No selection" :
>     selected?.title ?? `Selected result ${selectedId}`;
>   return <p>{rows.length} on page · {selection}</p>;
> }
> ~~~
>
> Start at `?q=tea&id=7` with row 7 titled Green. The summary reads 1 on page · Green. Apply coffee by pushing `?q=coffee` and resetting the page and selection. Back restores the tea URL. The router supplies the previous search and the cache supplies tea rows. While those rows reload or the selected result is on another page, the summary retains Selected result 7. Keep coffee rows out of the restored view.

> [!question]- Interviewer follow-ups
>
> **Should each keystroke push history?** Usually keep a draft until Apply. For live search, replace transient entries and push meaningful navigation steps.
>
> **How does Back update the field?** Read committed filters from the router and reset the draft on committed query changes, for example by keying the editor by query.
>
> **What if row 7 is on another page?** Fetch details by ID if selection spans pages. Absence from this page alone cannot establish deletion.

> [!hint]- Quick revision
>
> Assign one owner per value. Replay Apply, Back and a pasted URL.
>
> **Search terms** · URL state, local draft, query key, derived count
>
> [Reference](https://react.dev/learn/choosing-the-state-structure)
>
> [Related question REACT-002](<01 - React Rendering and identity.md#react-002>) · [Return to ranked index](<00 - React Interview Index.md>)

## REACT-017

A memoized avatar reads user from a context containing user and theme. Why does a theme change render it again?

*Rank 6 · State ownership and distribution · Debug · Medium*

> [!success]- Interview answer
>
> The avatar subscribes to the entire context value. React compares provider values with Object.is. A new object containing a different theme reaches consumers even when the user reference is unchanged. Memo can skip work for equal props, but a changed subscription still schedules work. I would separate providers when their consumers and update rates differ.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> import {createContext, memo, useContext} from "react";
> type User = {name: string};
> const Account = createContext<User | null>(null);
> const Theme = createContext("light");
> const Avatar = memo(function Avatar() {
>   return <span>{useContext(Account)?.name ?? "Guest"}</span>;
> });
> export default function Header({user, theme}: {user: User; theme: string}) {
>   return <Account.Provider value={user}>
>     <Theme.Provider value={theme}><Avatar /></Theme.Provider>
>   </Account.Provider>;
> }
> ~~~
>
> Render Header with Ana, then change only the theme while reusing the same user object. The avatar still displays Ana. Check the Profiler for skipped work. Now pass a new user named Bo. The account subscription updates the label even though Avatar has no props.

> [!question]- Interviewer follow-ups
>
> **Would memoizing the combined value solve it?** It avoids new objects on unrelated parent updates. Changing theme still creates a new combined value.
>
> **What if user is copied every render?** The new reference also changes the account context. Preserve identity when the record is unchanged.
>
> **Can I keep one provider?** Have a small consumer pass user into a memoized presentation component. Only the outer consumer needs to read the combined value.

> [!hint]- Quick revision
>
> Check which provider changed and what the component actually subscribes to.
>
> **Search terms** · Context, Object.is, memo, provider identity
>
> [Reference](https://react.dev/reference/react/useContext)
>
> [Related question REACT-001](<01 - React Rendering and identity.md#react-001>) · [Return to ranked index](<00 - React Interview Index.md>)

## REACT-018

A cart has discounts, pending edits and several consumers. When would you choose useState, useReducer, Context or Redux Toolkit?

*Rank 11 · State ownership and distribution · Choose · Medium*

> [!success]- Interview answer
>
> I start with local state for independent inputs. When one action changes several cart rules together, I use a pure reducer to keep those transitions consistent. Context distributes the state and dispatch through a subtree. If distant screens need frequent selective reads, coordinated async work and action history, I consider Redux Toolkit with selectors. The server still validates discounts and prices.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> import {useReducer} from "react";
> type Cart = {qty: number; confirmed: number; pending: boolean};
> type Action = "add" | "save" | "accepted" | "rejected";
> function reduce(c: Cart, a: Action): Cart {
>   switch (a) {
>     case "add": return c.pending ? c : {...c, qty: c.qty + 1};
>     case "save": return {...c, pending: true};
>     case "accepted": return {...c, confirmed: c.qty, pending: false};
>     case "rejected": return {...c, qty: c.confirmed, pending: false};
>   }
> }
> export default function CartEditor({save}: {save: (n: number) => Promise<void>}) {
>   const [c, dispatch] = useReducer(reduce, {qty: 1, confirmed: 1, pending: false});
>   async function submit() {
>     dispatch("save");
>     try { await save(c.qty); dispatch("accepted"); }
>     catch { dispatch("rejected"); }
>   }
>   return <fieldset disabled={c.pending}>
>     <button type="button" onClick={() => dispatch("add")}>Add</button>
>     <button type="button" onClick={submit}>Save</button>
>     <output>{c.qty} units · {c.qty >= 2 ? "discount" : "standard"}</output>
>   </fieldset>;
> }
> ~~~
>
> Add a second unit and the discount appears. Save locks the controls. Reject the request and the reducer restores one unit, removing the discount. This example serializes local edits. In production I’d also show why the save failed and provide retry.

> [!question]- Interviewer follow-ups
>
> **Why derive the discount?** The quantity determines eligibility here. Storing a second flag creates another value to keep synchronized.
>
> **Does Context replace the reducer?** Context carries the value. The reducer specifies how actions change it.
>
> **What if another tab edits the cart?** Check a server revision when saving and reconcile a conflict against the latest cart.

> [!hint]- Quick revision
>
> Choose update rules, ownership and subscription granularity separately.
>
> **Search terms** · useReducer, Context, Redux Toolkit, rollback, selector
>
> [Reference](https://react.dev/learn/scaling-up-with-reducer-and-context)
>
> [Related question REACT-017](<03 - React State ownership and distribution.md#react-017>) · [Return to ranked index](<00 - React Interview Index.md>)

## REACT-019

Two sibling panels should share the selected account while keeping independent drafts. How would you wire props and callbacks?

*Rank 20 · State ownership and distribution · Code · Easy*

> [!success]- Interview answer
>
> I lift the selected account ID to the nearest common parent. Both panels receive that ID and a callback for requesting a change. Each panel owns its draft. I would clarify whether switching accounts should discard drafts, then encode that policy explicitly so one account never inherits another’s text.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> import {useState} from "react";
> type Props = {id: string; title: string; choose: (id: string) => void};
> function Panel({id, title, choose}: Props) {
>   const [drafts, set] = useState<Record<string, string>>({});
>   return <fieldset><legend>{title}</legend>
>     <label>Account<select value={id} onChange={e => choose(e.target.value)}>
>       <option>A</option><option>B</option>
>     </select></label>
>     <label>Draft<input value={drafts[id] ?? ""} onChange={e => {
>       const text = e.currentTarget.value;
>       set(old => ({...old, [id]: text}));
>     }} /></label>
>   </fieldset>;
> }
> export default function Workspace() {
>   const [id, choose] = useState("A");
>   return <>{["Billing", "Support"].map(title =>
>     <Panel key={title} title={title} id={id} choose={choose} />)}</>;
> }
> ~~~
>
> Type invoice in Billing and call in Support for A. Switch Support to B. Both selectors show B and both drafts are empty. Switch Billing back to A and verify that invoice and call return in their respective panels. Each mounted panel has its own account-indexed map.

> [!question]- Interviewer follow-ups
>
> **Why avoid two selected IDs synchronized with effects?** A single source removes intermediate mismatches and circular updates.
>
> **How could switching discard drafts?** Key each editor by the account ID and keep a single draft in it. Remounting resets that local state.
>
> **What if panels unmount on tab switches?** Lift drafts above the tab boundary and key them by both panel and account if they must survive.

> [!hint]- Quick revision
>
> Lift the shared selection. Scope each draft by panel and account.
>
> **Search terms** · lifting state, sibling communication, props, draft ownership
>
> [Reference](https://react.dev/learn/sharing-state-between-components)
>
> [Related question REACT-016](<03 - React State ownership and distribution.md#react-016>) · [Return to ranked index](<00 - React Interview Index.md>)

## REACT-020

Implement a pure reducer for adding, removing and changing quantities. Where should persistence and validation happen?

*Rank 28 · State ownership and distribution · Design · Medium*

> [!success]- Interview answer
>
> I define the cart invariant first. Each product occurs once and quantities are positive safe integers. Add increments or inserts, set changes an existing line and remove deletes it. The reducer computes the next value synchronously. A handler or middleware persists the change and the server rechecks inventory and pricing.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> type Line = {id: string; qty: number};
> type Action = {type: "add" | "remove"; id: string}
>   | {type: "set"; id: string; qty: number};
> export function cart(lines: readonly Line[], a: Action): readonly Line[] {
>   if (a.type === "remove") return lines.filter(x => x.id !== a.id);
>   const line = lines.find(x => x.id === a.id);
>   if (!line) return a.type === "add" ? [...lines, {id: a.id, qty: 1}] : lines;
>   const qty = a.type === "set" ? a.qty : line.qty + 1;
>   if (!Number.isSafeInteger(qty) || qty < 1 || qty === line.qty) return lines;
>   return lines.map(x => x === line ? {...x, qty} : x);
> }
> ~~~
>
> From an empty cart, add A twice, set A to 4, attempt 0 and remove A. The quantities are 1, 2, 4, 4 and absent. Zero is rejected because deletion requires an explicit action. Replay the same actions against the same starting snapshot to verify deterministic output.

> [!question]- Interviewer follow-ups
>
> **Where should users see invalid input?** Validate the draft before dispatch and show a field error. The reducer also protects the invariant.
>
> **Why avoid generating IDs inside the reducer?** Random output breaks reproducible replay. Supply IDs on the action.
>
> **What happens on a failed save?** Track pending revisions separately and restore or reconcile only the failed edit.

> [!hint]- Quick revision
>
> Define legal states before actions. Keep I/O outside the transition function.
>
> **Search terms** · pure reducer, action, cart invariant, replay
>
> [Reference](https://react.dev/reference/react/useReducer)
>
> [Related question REACT-018](<03 - React State ownership and distribution.md#react-018>) · [Return to ranked index](<00 - React Interview Index.md>)

## REACT-021

When can component composition replace prop drilling? Design a reusable layout that does not need to know the current user.

*Rank 33 · State ownership and distribution · Explain · Medium*

> [!success]- Interview answer
>
> When an intermediate component only forwards user data so a descendant can render it, I can pass the already configured descendant as a slot. The owner supplies the data and the layout controls placement. This keeps the layout reusable for signed-in and anonymous pages.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> import type {ReactNode} from "react";
> function Layout({account, children}: {account: ReactNode; children: ReactNode}) {
>   return <><header>{account}</header><main>{children}</main></>;
> }
> export default function Page({name}: {name?: string}) {
>   return <Layout account={name ? <span>{name}</span> : <a href="/login">Sign in</a>}>
>     <h1>Orders</h1>
>   </Layout>;
> }
> ~~~
>
> Render with Ana, then without a name. The header changes from Ana to a sign-in link and the order heading stays in main. Layout has no dependency on the user model. A different page can supply an organization switcher in the same slot.

> [!question]- Interviewer follow-ups
>
> **When would you prefer Context?** When many distant consumers need the same value independently and slots would become cumbersome.
>
> **Does composition guarantee fewer renders?** No. Measure actual updates. Its primary benefit here is separating responsibilities.
>
> **What if the layout must supply a collapsed flag?** Accept a typed render callback that receives that flag and returns the desired content.

> [!hint]- Quick revision
>
> Pass content through containers that only decide placement.
>
> **Search terms** · composition, children, slots, prop drilling
>
> [Reference](https://react.dev/learn/passing-props-to-a-component)
>
> [Related question REACT-017](<03 - React State ownership and distribution.md#react-017>) · [Return to ranked index](<00 - React Interview Index.md>)

## REACT-022

Every store subscriber renders when an unrelated item changes. How would you fix selector and snapshot identity?

*Rank 42 · State ownership and distribution · Debug · Hard*

> [!success]- Interview answer
>
> I inspect what each subscriber returns when the store publishes. A fresh wrapper object fails an identity comparison even when its contents match. With useSyncExternalStore the snapshot must stay equal between unchanged reads. I preserve unchanged record references in the store and select the smallest value the component displays.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> import {useSyncExternalStore} from "react";
> type Store = {
>   subscribe: (notify: () => void) => () => void;
>   read: (id: string) => {title: string} | undefined;
> };
> export default function Title({store, id}: {store: Store; id: string}) {
>   const title = useSyncExternalStore(store.subscribe, () => store.read(id)?.title);
>   return <span>{title ?? "Missing"}</span>;
> }
> ~~~
>
> Mount separate subscribers for A and B with a stable store and bound subscribe function. Rename B. Both listeners may be notified, but A’s selected string still compares equal, so the notification alone should not trigger an A commit. Rename A and its label updates. Profile without unrelated parent updates.

> [!question]- Interviewer follow-ups
>
> **What if I need several fields?** Cache an immutable projection or use a selector API with an appropriate equality check.
>
> **Why avoid mutating a selected record?** Returning the same object after mutation can hide a real change and corrupt previous snapshots.
>
> **What about server rendering?** Supply a server snapshot consistent with hydration. This snippet assumes a client-only store.

> [!hint]- Quick revision
>
> Distinguish notifications from changed snapshots and committed renders.
>
> **Search terms** · selector, snapshot identity, useSyncExternalStore, structural sharing
>
> [Reference](https://react.dev/reference/react/useSyncExternalStore)
>
> [Related question REACT-014](<02 - React Hooks and effects.md#react-014>) · [Return to ranked index](<00 - React Interview Index.md>)
