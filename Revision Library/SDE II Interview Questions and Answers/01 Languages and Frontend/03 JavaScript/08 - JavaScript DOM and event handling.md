# JavaScript · DOM and event handling

[JavaScript interview index](<00 - JavaScript Interview Index.md>)

[Rank 12 · JS-038](#js-038) · [Rank 24 · JS-039](#js-039) · [Rank 35 · JS-040](#js-040) · [Rank 43 · JS-041](#js-041) · [Rank 49 · JS-042](#js-042)

## JS-038

A list gains rows after page load. How can one click listener handle every delete button, including clicks on a nested icon, without acting outside the list?

*Rank 12 · DOM and event handling · Code · Medium*

> [!success]- Interview answer
>
> I’d attach a single click listener to the stable list. A click on a nested icon bubbles through its button to the list. I’d use event.target to find the nearest matching button and event.currentTarget as the boundary. I’d also verify that the button belongs to this list, because a nested list could have its own actions. Resolve the row ID at click time and remove the handler when the list is disposed.

> [!example]- Reasoning and worked example
>
> **Browser fixture.** Register before inserting the row. Click a nested list’s button first, then click the span inside the parent list’s own button.
>
> ~~~html
> <ul id="items"></ul>
> <script>
> const list = document.querySelector("#items");
> function handle(event) {
>   const root = event.currentTarget;
>   if (!(event.target instanceof Element)) return;
>   const button = event.target.closest('button[data-action="remove"]');
>   if (!button || !root.contains(button) || button.closest("ul") !== root) return;
>   const row = button.closest("li[data-id]");
>   if (!row || row.parentElement !== root) return;
>   console.log(row.dataset.id);
>   row.remove();
> }
> list.addEventListener("click", handle);
> list.innerHTML = `
>   <li data-id="7">
>     <button type="button" data-action="remove"><span>Remove item 7</span></button>
>     <ul><li data-id="8"><button type="button" data-action="remove">Remove item 8</button></li></ul>
>   </li>`;
> list.querySelector(":scope > li > ul button").click();
> console.log(list.children.length);
> list.querySelector(":scope > li > button > span").click();
> console.log(list.children.length);
> list.removeEventListener("click", handle);
> </script>
> ~~~
>
> **Expected:** `1`, `7`, then `0`. The first button belongs to the nested list, so the outer row stays in place. The span click finds the parent row’s button and removes row 7. This example uses fixed markup. For dynamic user data create nodes and set textContent. In an application update the source of truth as well as the visible row.

> [!question]- Interviewer follow-ups
>
> **Why are both containment checks useful?** Closest can walk above the list. Contains rules that out. A nested list is still contained, so nearest-list ownership needs a separate check.
>
> **What if a child stops propagation?** A bubbling listener may never receive that event. Revisit the event contract before choosing a capture listener, which changes the point at which code runs.
>
> **Why set type to button?** A button associated with a form could otherwise submit it. A delete control should have its intended behavior and an accessible name.

> [!hint]- Quick revision
>
> Delegate from a stable owner. Find the action, verify the boundary and dispose of the listener.
>
> **Search terms** · event delegation, closest, target, currentTarget, nested list
>
> [MDN closest](https://developer.mozilla.org/en-US/docs/Web/API/Element/closest) · [Event currentTarget](https://developer.mozilla.org/en-US/docs/Web/API/Event/currentTarget)
>
> [Related question JS-001](<01 - JavaScript Bindings and closures.md#js-001>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)

## JS-039

A button inside a form has listeners on the document, form and button. Trace capture and bubbling. How do `preventDefault`, `stopPropagation` and `stopImmediatePropagation` differ?

*Rank 24 · DOM and event handling · Trace · Medium*

> [!success]- Interview answer
>
> For a click that reaches a button inside a form, capture listeners on the document and form run on the way down. At the button its capture listeners run before its ordinary listeners. Then a bubbling click reaches the form and document on the way back up. PreventDefault requests cancellation of the default action. StopPropagation stops further propagation. StopImmediatePropagation also blocks remaining listeners in the current listener group. None of those propagation methods automatically cancels submission.

> [!example]- Reasoning and worked example
>
> **Browser fixture.** The first button listener cancels its default action. Observe that the second button listener and both bubbling ancestors still run.
>
> ~~~html
> <form id="demo"><button type="submit">Send</button></form>
> <script>
> const form = document.querySelector("#demo");
> const button = form.querySelector("button");
> const order = [];
> const session = new AbortController();
> for (const [node, name] of [[document, "doc"], [form, "form"]]) {
>   node.addEventListener("click", () => order.push(name + " down"),
>     {capture: true, signal: session.signal});
>   node.addEventListener("click", () => order.push(name + " up"),
>     {signal: session.signal});
> }
> button.addEventListener("click", e => {
>   order.push("one");
>   e.preventDefault();
> });
> button.addEventListener("click", e => order.push("two " + e.defaultPrevented));
> button.click();
> session.abort();
> console.log(order.join("|"));
> </script>
> ~~~
>
> **Expected:** `doc down|form down|one|two true|form up|doc up`. Add stopPropagation after preventDefault in the first button listener and the second button listener still runs while the two upward entries disappear. Replace that with stopImmediatePropagation and the second entry disappears too. Ancestor capture has already happened in both variants.

> [!question]- Interviewer follow-ups
>
> **Can preventDefault always work?** The event must be cancelable and the listener must not be passive. A passive listener cannot cancel the default action.
>
> **Where would you intercept a form submission regardless of how it started?** Listen to the form’s submit event for ordinary user submissions, including keyboard submission, and validate on the server too.
>
> **Why did a document-level analytics listener miss a click?** It may be listening in the bubbling phase below a propagation stop. Revisit ownership of the event and avoid suppressing unrelated listeners unnecessarily.

> [!hint]- Quick revision
>
> Trace the path and the listener order. Treat default behavior and propagation as separate decisions.
>
> **Search terms** · capture, target, bubble, preventDefault, stopPropagation, stopImmediatePropagation
>
> [Event propagation](https://developer.mozilla.org/en-US/docs/Web/API/Event/stopImmediatePropagation) · [Default actions](https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault)
>
> [Related question JS-038](<08 - JavaScript DOM and event handling.md#js-038>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)

## JS-040

A component installs a resize listener on every mount. Why can `removeEventListener` with a fresh arrow fail? Show a reliable teardown pattern.

*Rank 35 · DOM and event handling · Design · Medium*

> [!success]- Interview answer
>
> A new arrow is a new function object even if its source text looks identical. Listener removal needs the matching event type, callback identity and capture setting on the same target. I’d either retain the registered function and return a cleanup closure, or give one component lifetime its own AbortController and use the signal for all its listeners. I’d also cancel any pending timers or requests those callbacks created.

> [!example]- Reasoning and worked example
>
> **Rehearse a mount and teardown in a browser.** A synthetic resize event exercises listener ownership without requiring a window resize.
>
> ~~~html
> <script>
> let calls = 0;
> function mount() {
>   const owner = new AbortController();
>   const onResize = () => { calls++; };
>   window.addEventListener("resize", onResize, {signal: owner.signal});
>   return () => owner.abort();
> }
> const dispose = mount();
> window.dispatchEvent(new Event("resize"));
> console.log(calls);
> dispose();
> dispose();
> window.dispatchEvent(new Event("resize"));
> console.log(calls);
> const again = mount();
> window.dispatchEvent(new Event("resize"));
> console.log(calls);
> again();
> </script>
> ~~~
>
> **Expected:** `1`, `1`, `2`. Double cleanup is harmless. The second dispatch finds no active handler. A fresh controller for the next mount permits exactly one new call. For direct removal keep the original onResize reference and match the capture flag.

> [!question]- Interviewer follow-ups
>
> **Do I need to reuse the options object?** No. Capture must match. The identity of the options object and the passive or once values are not the matching criteria for removal.
>
> **Would once solve a component leak?** Only if the event eventually happens. A handler waiting for an event that never comes can still retain a disposed component.
>
> **Can I reuse an aborted controller?** Its signal stays aborted. Create a fresh lifetime for a new mount. Abort only the listeners and operations that have the same owner.

> [!hint]- Quick revision
>
> Retain the function or its lifetime signal. Test mount, dispose twice, dispatch and remount.
>
> **Search terms** · removeEventListener, callback identity, capture, AbortController, teardown
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/removeEventListener)
>
> [Related question JS-038](<08 - JavaScript DOM and event handling.md#js-038>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)

## JS-041

A script sometimes queries the DOM before its target exists. Compare ordinary, async, defer and module scripts, and explain when DOMContentLoaded is enough.

*Rank 43 · DOM and event handling · Choose · Medium*

> [!success]- Interview answer
>
> A classic external script without async or defer can pause parsing and execute before later markup exists. Async downloads independently and runs when ready, so it can also execute too early. Deferred classic scripts run after parsing in document order, before DOMContentLoaded. Parser-inserted module scripts normally defer too, unless made async. I’d decide whether I need parsed markup, a particular dependency or data that arrives later. Those are different readiness conditions.

> [!example]- Reasoning and worked example
>
> **Browser fixture.** The script appears before its target in a fresh document. Run it as parser-inserted markup. A dynamically injected copy might run after the event has already fired.
>
> ~~~html
> <script>
> function initialize() {
>   const target = document.getElementById("result");
>   console.log(target.textContent);
> }
> console.log(document.getElementById("result") === null);
> if (document.readyState === "loading") {
>   document.addEventListener("DOMContentLoaded", initialize, {once: true});
> } else {
>   initialize();
> }
> </script>
> <p id="result">ready</p>
> ~~~
>
> **Expected:** `true` then `ready`. The first read happens before parsing the paragraph. The listener sees it after parsing. The readyState branch also covers a script loaded after the event. A page might still be awaiting data, images or code loaded separately.

> [!question]- Interviewer follow-ups
>
> **Can two async scripts depend on their document order?** No. Use explicit module imports or an ordered loading scheme such as deferred classic scripts with appropriate dependencies.
>
> **Does DOMContentLoaded guarantee that a fetched record has been rendered?** No. Track the fetch and render completion explicitly. The parsed document may contain only the placeholder.
>
> **Will defer work on an inline classic script?** It has no effect there. Move the classic script after the markup or use a readiness guard.

> [!hint]- Quick revision
>
> Identify the dependency. Parsing, script order, resources and application data have different completion signals.
>
> **Search terms** · script loading, async, defer, module, DOMContentLoaded, readyState
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/API/Document/DOMContentLoaded_event)
>
> [Related question JS-038](<08 - JavaScript DOM and event handling.md#js-038>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)

## JS-042

Render a list of user-provided labels and links in the DOM. How would you preserve plain text, validate destinations and avoid repeated per-row listeners?

*Rank 49 · DOM and event handling · Code · Medium*

> [!success]- Interview answer
>
> I’d create elements and assign labels through textContent so the browser treats each label as text. I’d parse each destination using URL with a trusted base and apply an explicit scheme and origin policy. Invalid destinations can render as plain text. I’d assemble the rows in a fragment and use one listener on the list for shared actions. A text-safe label alone tells me nothing about where a link points.

> [!example]- Reasoning and worked example
>
> **Browser fixture.** The product permits only same-origin HTTPS report links under a known path. A label containing angle brackets should remain literal text. External destinations become ordinary text.
>
> ~~~html
> <ul id="reports"></ul>
> <script>
> const base = new URL("https://reports.example/");
> const root = document.querySelector("#reports");
> const fragment = document.createDocumentFragment();
> for (const [label, raw] of [["<b>Q1</b>", "/reports/1"],
>                             ["Other", "https://other.example/"]]) {
>   const row = document.createElement("li");
>   row.textContent = label;
>   let url;
>   try { url = new URL(raw, base); } catch {}
>   if (url && url.protocol === "https:" && url.origin === base.origin &&
>       !url.username && !url.password && url.pathname.startsWith("/reports/")) {
>     const link = document.createElement("a");
>     link.textContent = label;
>     link.href = url.href;
>     row.replaceChildren(link);
>   }
>   fragment.append(row);
> }
> root.replaceChildren(fragment);
> root.addEventListener("click", event => {
>   if (!(event.target instanceof Element)) return;
>   const link = event.target.closest("a");
>   if (!link || !root.contains(link)) return;
>   event.preventDefault();
>   console.log(link.pathname);
> }, {once: true});
> console.log(root.querySelectorAll("a").length, root.querySelectorAll("b").length);
> root.querySelector("a").click();
> </script>
> ~~~
>
> **Expected:** `1 0` then `/reports/1`. The label never creates a bold element. Only the permitted destination becomes a link. The one-shot listener prevents real navigation for this test. In the application use a lifetime-scoped listener and preserve ordinary keyboard and link behavior unless there is a specific reason to intercept it.

> [!question]- Interviewer follow-ups
>
> **Why not validate using only a string prefix?** A parsed URL lets the code inspect protocol, exact origin and normalized path independently. The receiving service must also enforce authorization and any redirect policy.
>
> **When would you permit formatted labels?** Only with a documented markup policy and a maintained sanitizer. Plain text is sufficient for this requirement.
>
> **Does a document fragment guarantee faster rendering?** No. It makes it convenient to build a detached group and replace the existing list once. Measure large-list rendering and consider pagination or virtualization if necessary.

> [!hint]- Quick revision
>
> Treat label text and destinations as separate inputs. Build nodes, restrict navigation and attach behavior to an owner.
>
> **Search terms** · textContent, URL validation, DOM creation, fragment, event delegation
>
> [Node textContent](https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent) · [URL constructor](https://developer.mozilla.org/en-US/docs/Web/API/URL/URL)
>
> [Related question JS-038](<08 - JavaScript DOM and event handling.md#js-038>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)
