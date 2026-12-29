# React · Forms and input

[React interview index](<00 - React Interview Index.md>)

[Rank 10 · REACT-035](#react-035) · [Rank 18 · REACT-036](#react-036) · [Rank 30 · REACT-037](#react-037) · [Rank 35 · REACT-038](#react-038) · [Rank 46 · REACT-039](#react-039)

## REACT-035

Build a reusable text input that supports controlled and uncontrolled use. Who owns its value and what happens on reset?

*Rank 10 · Forms and input · Compare · Medium*

> [!success]- Interview answer
>
> A controlled field displays the value its parent supplies and reports edits synchronously. An uncontrolled field lets the browser own the current text after initialization. I make those modes mutually exclusive and keep the same mode throughout a mount. Reset must update whichever owner holds the value.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> import {useState} from "react";
> type FieldProps =
>   | {value: string; onEdit: (s: string) => void; defaultValue?: never}
>   | {defaultValue: string; value?: never; onEdit?: never};
> function Field(p: FieldProps) {
>   return p.value !== undefined
>     ? <input value={p.value} onChange={e => p.onEdit(e.currentTarget.value)} />
>     : <input defaultValue={p.defaultValue} />;
> }
> export default function Form() {
>   const [city, setCity] = useState("Pune");
>   return <form onReset={() => setCity("Pune")}>
>     <label>City<Field value={city} onEdit={setCity} /></label>
>     <label>Note<Field defaultValue="Home" /></label>
>     <button type="reset">Reset</button>
>   </form>;
> }
> ~~~
>
> Change City to Delhi and Note to Work. Reset restores Pune through the parent and Home through native form reset. Without the reset handler, the parent would still hold Delhi and could reassert it on the next render.

> [!question]- Interviewer follow-ups
>
> **Why check against undefined?** An empty string is a legitimate controlled value. A truthiness test would switch modes on clear.
>
> **Can I debounce onEdit?** Update the displayed value immediately. Debounce expensive downstream work such as suggestions.
>
> **How do I read the uncontrolled field on submit?** Give the input a name and use FormData on the form, or read a ref if the integration requires it.

> [!hint]- Quick revision
>
> Identify the owner, then trace typing, clearing and reset.
>
> **Search terms** · controlled input, defaultValue, reset, onChange
>
> [Reference](https://react.dev/reference/react-dom/components/input)
>
> [Related question REACT-016](<03 - React State ownership and distribution.md#react-016>) · [Return to ranked index](<00 - React Interview Index.md>)

## REACT-036

Design a keyboard-accessible autocomplete. How do focus, highlighted option, selected value and the submitted ID interact?

*Rank 18 · Forms and input · Code · Hard*

> [!success]- Interview answer
>
> I keep DOM focus on the combobox while aria-activedescendant points to the highlighted option. Arrow keys move the highlight. Enter commits a record, Escape closes the popup and typing clears a prior selection. Only a committed ID belongs in the submission.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> import {useId, useState} from "react";
> type City = {id: string; name: string};
> export default function Cities({cities}: {cities: City[]}) {
>   const uid = useId();
>   const [text, edit] = useState("");
>   const [chosen, select] = useState("");
>   const [open, show] = useState(false);
>   const [activeId, highlight] = useState<string | null>(null);
>   const hits = cities.filter(c => c.name.startsWith(text));
>   const active = open ? hits.find(c => c.id === activeId) : undefined;
>   const optionId = (city: City) => uid + "-" + encodeURIComponent(city.id);
>   function close() { show(false); highlight(null); }
>   function choose(c: City) { edit(c.name); select(c.id); close(); }
>   return <>
>     <label htmlFor={uid}>City</label>
>     <input id={uid} role="combobox" value={text} aria-autocomplete="list"
>       aria-expanded={open} aria-controls={uid+"-list"} onBlur={close}
>       aria-activedescendant={active ? optionId(active) : undefined}
>       onChange={e => { edit(e.target.value); select(""); show(true); highlight(null); }}
>       onKeyDown={e => {
>         if (e.nativeEvent.isComposing) return;
>         if (e.key === "Escape") close();
>         if (e.key === "Enter" && active) { e.preventDefault(); choose(active); }
>         if (hits.length && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
>           e.preventDefault(); show(true);
>           const pos = hits.findIndex(c => c.id === active?.id);
>           const next = e.key === "ArrowDown" ? (pos + 1) % hits.length :
>             pos <= 0 ? hits.length - 1 : pos - 1;
>           highlight(hits[next]?.id ?? null);
>         }
>       }} />
>     <input type="hidden" name="cityId" value={chosen} disabled={!chosen} />
>     <ul role="listbox" aria-label="Cities" id={uid+"-list"} hidden={!open}>
>       {hits.map(c => <li key={c.id} id={optionId(c)} role="option"
>         aria-selected={c.id === active?.id}
>         style={c.id === active?.id ? {outline: "2px solid currentColor"} : undefined}
>         onMouseDown={e => e.preventDefault()}
>         onClick={() => choose(c)}>{c.name}</li>)}
>     </ul>
>   </>;
> }
> ~~~
>
> Use Pune and Paris with distinct nonempty IDs. Type P and press Down twice. Paris is highlighted, focus stays on the input and FormData has no cityId. Reversing the supplied list leaves Paris highlighted while it remains a match. Enter selects Paris without submitting the form. Editing back to P removes its ID. Escape closes the suggestions without selecting Pune.

> [!question]- Interviewer follow-ups
>
> **Why prevent mouse down?** It keeps the input from blurring and hiding the option before click. Test touch separately.
>
> **What if results change asynchronously?** Reject stale responses and clear or remap the active ID when replacing results.
>
> **How do long lists change this?** Keep the active option mounted and scroll it into view. Test keyboard behavior and announcements with a screen reader.

> [!hint]- Quick revision
>
> Track typed text, active option and committed ID separately.
>
> **Search terms** · combobox, listbox, active descendant, keyboard, FormData
>
> [Reference](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/)
>
> [Related question REACT-035](<06 - React Forms and input.md#react-035>) · [Return to ranked index](<00 - React Interview Index.md>)

## REACT-037

Switching customers retains the previous profile draft. When should you reset with a key and when should drafts survive navigation?

*Rank 30 · Forms and input · Debug · Medium*

> [!success]- Interview answer
>
> React preserves state when the same component remains at the same position and key. Changing the customer prop alone does not reinitialize a draft. If the product discards edits when switching, key the editor by customer ID. If users switch back and forth while comparing customers, keep drafts above the editor by ID.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> import {useState} from "react";
> type Customer = {id: string; name: string};
> function Editor({initial}: {initial: string}) {
>   const [name, set] = useState(initial);
>   return <label>Name<input value={name}
>     onChange={e => set(e.target.value)} /></label>;
> }
> export default function Profile({customer}: {customer: Customer}) {
>   return <Editor key={customer.id} initial={customer.name} />;
> }
> ~~~
>
> Open A named Ana and edit it to Ann. Switch to B named Bo. The new editor starts with Bo. Return to A and it starts with Ana because the old instance was removed. Confirm discard before switching if unsaved edits are valuable. Keep navigation outside the keyed subtree.

> [!question]- Interviewer follow-ups
>
> **Why avoid a key based on name?** A rename could reset an in-progress edit. Stable ID represents the intended identity.
>
> **What if the same customer refreshes?** The existing draft survives. Compare server revisions and offer a conflict decision if the draft is dirty.
>
> **Will returning to an old key resurrect its state?** React does not archive unmounted instances. Save drafts explicitly if that is required.

> [!hint]- Quick revision
>
> Choose a draft retention policy and key the smallest subtree that should reset.
>
> **Search terms** · key, remount, form reset, draft retention
>
> [Reference](https://react.dev/learn/preserving-and-resetting-state)
>
> [Related question REACT-019](<03 - React State ownership and distribution.md#react-019>) · [Return to ranked index](<00 - React Interview Index.md>)

## REACT-038

Build a form with accessible validation and submit handling. How do you prevent accidental submissions and duplicate saves?

*Rank 35 · Forms and input · Code · Medium*

> [!success]- Interview answer
>
> I use a real form so Enter and the submit button share one validation path. I label fields, associate errors with their inputs and explicitly mark secondary buttons as type button. I guard the request synchronously and show pending state. The backend also needs idempotency for retries beyond this component.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> import {useId, useRef, useState} from "react";
> export default function Invite({save}: {save: (email: string) => Promise<void>}) {
>   const input = useRef<HTMLInputElement>(null);
>   const lock = useRef(false);
>   const [pending, wait] = useState(false);
>   const [invalid, flag] = useState(false);
>   const [message, say] = useState("");
>   const id = useId();
>   return <form noValidate onSubmit={async e => {
>     e.preventDefault();
>     if (lock.current) return;
>     const field = input.current!;
>     flag(!field.validity.valid);
>     if (!field.validity.valid) {
>       say("Enter a valid email"); field.focus(); return;
>     }
>     lock.current = true; wait(true); say("Sending");
>     try { await save(field.value); say("Sent"); }
>     catch { say("Could not confirm. Check the invitation before retrying."); }
>     finally { lock.current = false; wait(false); }
>   }}>
>     <label>Email<input type="email" required ref={input} readOnly={pending}
>       aria-invalid={invalid} aria-describedby={id} /></label>
>     <p role="status" id={id}>{message}</p>
>     <button type="button" onClick={() => input.current?.focus()}>Edit</button>
>     <button type="submit" disabled={pending}>Invite</button>
>   </form>;
> }
> ~~~
>
> Click Edit and verify zero saves. Submit an empty address and expect focus on Email plus an error. Enter ana@example.test and submit twice before the promise settles. Expect one pending request. Resolve it and check Sent and an enabled Invite button.

> [!question]- Interviewer follow-ups
>
> **Why use noValidate?** It lets the handler present consistent messages while retaining the browser validity API.
>
> **Why keep both lock and pending?** The ref changes immediately during dispatch. State makes the pending UI visible.
>
> **Does client validation suffice?** Validate on the server and bind a retry key to the intended invitation so a lost response cannot duplicate it.

> [!hint]- Quick revision
>
> Unify submission paths and protect both the UI and the server operation.
>
> **Search terms** · form submit, aria-invalid, validity, duplicate save
>
> [Reference](https://react.dev/reference/react-dom/components/input)
>
> [Related question REACT-035](<06 - React Forms and input.md#react-035>) · [Return to ranked index](<00 - React Interview Index.md>)

## REACT-039

A form contains hundreds of fields with async validation. How would you avoid rerendering the whole form and showing stale errors?

*Rank 46 · Forms and input · Design · Hard*

> [!success]- Interview answer
>
> I keep typing and validation state local to the field or subscribe to a field slice in a form store. The form reads values on submit and subscribes only to needed summaries. I debounce expensive validation and retire previous work on change. A result belongs to a particular value and request generation.

> [!example]- Reasoning and worked example
>
> ~~~tsx
> import {useEffect, useState} from "react";
> type Check = (s: string, signal: AbortSignal) => Promise<boolean>;
> export default function Handle({check}: {check: Check}) {
>   const [{value, revision}, edit] = useState({value: "", revision: 0});
>   const [result, setResult] = useState<{revision: number; status: string}>();
>   useEffect(() => {
>     if (!value) return;
>     const ctl = new AbortController();
>     const timer = setTimeout(async () => {
>       try {
>         const ok = await check(value, ctl.signal);
>         if (!ctl.signal.aborted) setResult({revision, status: ok ? "Available" : "Taken"});
>       } catch {
>         if (!ctl.signal.aborted) setResult({revision, status: "Unable to verify"});
>       }
>     }, 250);
>     return () => { clearTimeout(timer); ctl.abort(); };
>   }, [value, revision, check]);
>   const status = !value ? "" : result?.revision === revision ? result.status : "Checking";
>   return <><label>Handle<input name="handle" value={value} onChange={e => {
>     const value = e.currentTarget.value;
>     edit(previous => ({value, revision: previous.revision + 1}));
>   }} /></label><span role="status">{status}</span></>;
> }
> ~~~
>
> Use a stable check callback. Type al, wait for its request, then type ali. Resolve ali as available and al as taken afterward. Available stays visible. Now type al again and confirm it shows Checking until the new request settles. The revision prevents an old result from appearing when the user returns to the same text. Clearing the field clears its status.

> [!question]- Interviewer follow-ups
>
> **What about cross-field checks?** Subscribe to just the relevant pair and validate a snapshot of both values.
>
> **Why validate again on submit?** Availability can change between the browser check and the write. Enforce uniqueness on the server.
>
> **Does debounce guarantee ordering?** It reduces starts. Cancellation and checking the operation’s signal handle requests already started.

> [!hint]- Quick revision
>
> Localize subscriptions and bind validation results to their originating request.
>
> **Search terms** · field subscription, debounce, AbortController, async validation
>
> [Reference](https://react.dev/reference/react/useEffect)
>
> [Related question REACT-023](<04 - React Requests and server state.md#react-023>) · [Return to ranked index](<00 - React Interview Index.md>)
