# React interview index

[Master question index](<../../00.01 - Master Question Index.md>) · [All interview routes](<../../00.00 - Start Here.md>)

Use React 19 and strict TypeScript. Each TSX block is a separate module. Try the question before opening the answer. Ranks reflect study priority.

## Ranks 1 to 10

**1.** [REACT-001](<01 - React Rendering and identity.md#react-001>) · What causes a component to render again? If a parent renders twice with identical output, what changes in the DOM?

**2.** [REACT-002](<01 - React Rendering and identity.md#react-002>) · Starting at zero, why do three setCount(count + 1) calls in one click show 1? Predict the result after replacing the middle call with an updater.

**3.** [REACT-008](<02 - React Hooks and effects.md#react-008>) · A chat opens duplicate connections in development and keeps receiving messages after a room change. How would you fix the effect?

**4.** [REACT-003](<01 - React Rendering and identity.md#react-003>) · After sorting an editable table, a draft appears under the wrong customer. How do keys, position and component type explain it?

**5.** [REACT-016](<03 - React State ownership and distribution.md#react-016>) · Where would you store a search draft, applied filters, selected result, matching count and fetched rows if Back must restore the search?

**6.** [REACT-017](<03 - React State ownership and distribution.md#react-017>) · A memoized avatar reads user from a context containing user and theme. Why does a theme change render it again?

**7.** [REACT-009](<02 - React Hooks and effects.md#react-009>) · A timer always increments the counter to 1. How do you repair the stale closure without restarting the timer on every tick?

**8.** [REACT-023](<04 - React Requests and server state.md#react-023>) · A search for ca resolves after cat. Implement a typed search effect that ignores obsolete successes and failures even if cancellation is ignored.

**9.** [REACT-029](<05 - React Performance and layout.md#react-029>) · When do memo, useMemo and useCallback help a filtered table? Show how one unstable prop can defeat the optimization.

**10.** [REACT-035](<06 - React Forms and input.md#react-035>) · Build a reusable text input that supports controlled and uncontrolled use. Who owns its value and what happens on reset?

## Ranks 11 to 25

**11.** [REACT-018](<03 - React State ownership and distribution.md#react-018>) · A cart has discounts, pending edits and several consumers. When would you choose useState, useReducer, Context or Redux Toolkit?

**12.** [REACT-010](<02 - React Hooks and effects.md#react-010>) · An effect copies filtered rows into state and causes a second render. Which work belongs in render, an event handler or an effect?

**13.** [REACT-004](<01 - React Rendering and identity.md#react-004>) · A cart mutates an item and sets the same array back. Why might the screen stay stale? Update one item while preserving other identities.

**14.** [REACT-011](<02 - React Hooks and effects.md#react-011>) · Why does returning early before a hook sometimes break the next render? Refactor a conditional subscription.

**15.** [REACT-030](<05 - React Performance and layout.md#react-030>) · Typing lags in a 20,000-row results page. How would you isolate network, render, layout and paint costs before changing code?

**16.** [REACT-012](<02 - React Hooks and effects.md#react-012>) · When should a value live in a ref instead of state? Implement focus after a validation failure and show an error message.

**17.** [REACT-024](<04 - React Requests and server state.md#react-024>) · Two screens disagree after editing the same customer. What should a server-state cache own and how should it refresh affected queries?

**18.** [REACT-036](<06 - React Forms and input.md#react-036>) · Design a keyboard-accessible autocomplete. How do focus, highlighted option, selected value and the submitted ID interact?

**19.** [REACT-040](<07 - React Routing and rendering strategies.md#react-040>) · Which failures can a React error boundary catch? How do you recover from a render crash versus a rejected save in a click handler?

**20.** [REACT-019](<03 - React State ownership and distribution.md#react-019>) · Two sibling panels should share the selected account while keeping independent drafts. How would you wire props and callbacks?

**21.** [REACT-013](<02 - React Hooks and effects.md#react-013>) · Adding an options object to an effect dependency array causes endless reconnects. How do you remove the instability while keeping dependencies honest?

**22.** [REACT-025](<04 - React Requests and server state.md#react-025>) · Two optimistic edits overlap and the first fails after the second succeeds. How would you avoid rolling back the newer change?

**23.** [REACT-041](<07 - React Routing and rendering strategies.md#react-041>) · A server-rendered timestamp produces a hydration warning on another machine. What needs to match and when can localization happen?

**24.** [REACT-046](<08 - React Accessibility and testing.md#react-046>) · How would you test loading, empty results, failure and retry for a search page without inspecting its hooks?

**25.** [REACT-014](<02 - React Hooks and effects.md#react-014>) · Two components call useOnlineStatus. What do they share and how would you avoid opening duplicate external subscriptions?

## Ranks 26 to 50

**26.** [REACT-031](<05 - React Performance and layout.md#react-031>) · How do useTransition and useDeferredValue keep typing responsive? Which update must stay urgent and will either reduce request count?

**27.** [REACT-005](<01 - React Rendering and identity.md#react-005>) · Why must rendering be pure if React can interrupt or repeat work? Where would you record a purchase metric?

**28.** [REACT-020](<03 - React State ownership and distribution.md#react-020>) · Implement a pure reducer for adding, removing and changing quantities. Where should persistence and validation happen?

**29.** [REACT-042](<07 - React Routing and rendering strategies.md#react-042>) · A dashboard waits for a rarely opened chart bundle. Where would you put lazy, Suspense and retry boundaries?

**30.** [REACT-037](<06 - React Forms and input.md#react-037>) · Switching customers retains the previous profile draft. When should you reset with a key and when should drafts survive navigation?

**31.** [REACT-026](<04 - React Requests and server state.md#react-026>) · Build infinite scroll that prevents duplicate page loads, handles retries and stops after the last cursor.

**32.** [REACT-032](<05 - React Performance and layout.md#react-032>) · How would you virtualize a table with variable row heights without breaking focus or losing edits?

**33.** [REACT-021](<03 - React State ownership and distribution.md#react-021>) · When can component composition replace prop drilling? Design a reusable layout that does not need to know the current user.

**34.** [REACT-015](<02 - React Hooks and effects.md#react-015>) · A tooltip flashes at the wrong position before settling. When would you measure in useLayoutEffect instead of useEffect?

**35.** [REACT-038](<06 - React Forms and input.md#react-038>) · Build a form with accessible validation and submit handling. How do you prevent accidental submissions and duplicate saves?

**36.** [REACT-043](<07 - React Routing and rendering strategies.md#react-043>) · A protected detail route works through links but fails on refresh. How do history, hosting rewrites, authentication and authorization interact?

**37.** [REACT-047](<08 - React Accessibility and testing.md#react-047>) · A clickable div works with a mouse but fails keyboard testing. How do you choose between a button and an anchor and preserve visible focus?

**38.** [REACT-033](<05 - React Performance and layout.md#react-033>) · A flex child with a long filename pushes the page wider than the viewport. How do you diagnose and fix it?

**39.** [REACT-048](<08 - React Accessibility and testing.md#react-048>) · Implement accessible tabs with typed props. How do you separate keyboard focus from activation when panels load slowly?

**40.** [REACT-027](<04 - React Requests and server state.md#react-027>) · A dashboard fetches account, orders and notifications in a waterfall. Which requests can start together and how should partial failure appear?

**41.** [REACT-006](<01 - React Rendering and identity.md#react-006>) · An input loses focus on every keystroke even with a stable key. What happens if its component is defined inside the parent?

**42.** [REACT-022](<03 - React State ownership and distribution.md#react-022>) · Every store subscriber renders when an unrelated item changes. How would you fix selector and snapshot identity?

**43.** [REACT-044](<07 - React Routing and rendering strategies.md#react-044>) · How would you choose client rendering, server rendering or static generation for a catalog and an authenticated dashboard?

**44.** [REACT-049](<08 - React Accessibility and testing.md#react-049>) · A modal is hidden behind a header despite a huge z-index. How do stacking contexts, portals and React event bubbling interact?

**45.** [REACT-034](<05 - React Performance and layout.md#react-034>) · Build a responsive card grid with aligned controls in each card. Where would you use CSS Grid, Flexbox and media queries?

**46.** [REACT-039](<06 - React Forms and input.md#react-039>) · A form contains hundreds of fields with async validation. How would you avoid rerendering the whole form and showing stale errors?

**47.** [REACT-028](<04 - React Requests and server state.md#react-028>) · A polling widget keeps requesting data after navigation and overlaps slow calls. How would you schedule and clean up the work?

**48.** [REACT-045](<07 - React Routing and rendering strategies.md#react-045>) · In a framework supporting Server Components, where should a database read, an interactive filter and their shared data boundary live?

**49.** [REACT-050](<08 - React Accessibility and testing.md#react-050>) · How would you prove a subscription releases the old room on prop changes and leaves no listeners after unmount under Strict Mode?

**50.** [REACT-007](<01 - React Rendering and identity.md#react-007>) · A click in a nested toolbar triggers both the row action and form submission. How do React propagation and native defaults differ?

## By topic

**Rendering and identity** · [REACT-001](<01 - React Rendering and identity.md#react-001>) · [REACT-002](<01 - React Rendering and identity.md#react-002>) · [REACT-003](<01 - React Rendering and identity.md#react-003>) · [REACT-004](<01 - React Rendering and identity.md#react-004>) · [REACT-005](<01 - React Rendering and identity.md#react-005>) · [REACT-006](<01 - React Rendering and identity.md#react-006>) · [REACT-007](<01 - React Rendering and identity.md#react-007>)

**Hooks and effects** · [REACT-008](<02 - React Hooks and effects.md#react-008>) · [REACT-009](<02 - React Hooks and effects.md#react-009>) · [REACT-010](<02 - React Hooks and effects.md#react-010>) · [REACT-011](<02 - React Hooks and effects.md#react-011>) · [REACT-012](<02 - React Hooks and effects.md#react-012>) · [REACT-013](<02 - React Hooks and effects.md#react-013>) · [REACT-014](<02 - React Hooks and effects.md#react-014>) · [REACT-015](<02 - React Hooks and effects.md#react-015>)

**State ownership and distribution** · [REACT-016](<03 - React State ownership and distribution.md#react-016>) · [REACT-017](<03 - React State ownership and distribution.md#react-017>) · [REACT-018](<03 - React State ownership and distribution.md#react-018>) · [REACT-019](<03 - React State ownership and distribution.md#react-019>) · [REACT-020](<03 - React State ownership and distribution.md#react-020>) · [REACT-021](<03 - React State ownership and distribution.md#react-021>) · [REACT-022](<03 - React State ownership and distribution.md#react-022>)

**Requests and server state** · [REACT-023](<04 - React Requests and server state.md#react-023>) · [REACT-024](<04 - React Requests and server state.md#react-024>) · [REACT-025](<04 - React Requests and server state.md#react-025>) · [REACT-026](<04 - React Requests and server state.md#react-026>) · [REACT-027](<04 - React Requests and server state.md#react-027>) · [REACT-028](<04 - React Requests and server state.md#react-028>)

**Performance and layout** · [REACT-029](<05 - React Performance and layout.md#react-029>) · [REACT-030](<05 - React Performance and layout.md#react-030>) · [REACT-031](<05 - React Performance and layout.md#react-031>) · [REACT-032](<05 - React Performance and layout.md#react-032>) · [REACT-033](<05 - React Performance and layout.md#react-033>) · [REACT-034](<05 - React Performance and layout.md#react-034>)

**Forms and input** · [REACT-035](<06 - React Forms and input.md#react-035>) · [REACT-036](<06 - React Forms and input.md#react-036>) · [REACT-037](<06 - React Forms and input.md#react-037>) · [REACT-038](<06 - React Forms and input.md#react-038>) · [REACT-039](<06 - React Forms and input.md#react-039>)

**Routing and rendering strategies** · [REACT-040](<07 - React Routing and rendering strategies.md#react-040>) · [REACT-041](<07 - React Routing and rendering strategies.md#react-041>) · [REACT-042](<07 - React Routing and rendering strategies.md#react-042>) · [REACT-043](<07 - React Routing and rendering strategies.md#react-043>) · [REACT-044](<07 - React Routing and rendering strategies.md#react-044>) · [REACT-045](<07 - React Routing and rendering strategies.md#react-045>)

**Accessibility and testing** · [REACT-046](<08 - React Accessibility and testing.md#react-046>) · [REACT-047](<08 - React Accessibility and testing.md#react-047>) · [REACT-048](<08 - React Accessibility and testing.md#react-048>) · [REACT-049](<08 - React Accessibility and testing.md#react-049>) · [REACT-050](<08 - React Accessibility and testing.md#react-050>)

## By exercise

**Trace** · [REACT-001](<01 - React Rendering and identity.md#react-001>) · [REACT-002](<01 - React Rendering and identity.md#react-002>) · [REACT-007](<01 - React Rendering and identity.md#react-007>)

**Debug** · [REACT-008](<02 - React Hooks and effects.md#react-008>) · [REACT-003](<01 - React Rendering and identity.md#react-003>) · [REACT-017](<03 - React State ownership and distribution.md#react-017>) · [REACT-009](<02 - React Hooks and effects.md#react-009>) · [REACT-010](<02 - React Hooks and effects.md#react-010>) · [REACT-013](<02 - React Hooks and effects.md#react-013>) · [REACT-041](<07 - React Routing and rendering strategies.md#react-041>) · [REACT-037](<06 - React Forms and input.md#react-037>) · [REACT-047](<08 - React Accessibility and testing.md#react-047>) · [REACT-033](<05 - React Performance and layout.md#react-033>) · [REACT-006](<01 - React Rendering and identity.md#react-006>) · [REACT-022](<03 - React State ownership and distribution.md#react-022>) · [REACT-049](<08 - React Accessibility and testing.md#react-049>) · [REACT-028](<04 - React Requests and server state.md#react-028>)

**Design** · [REACT-016](<03 - React State ownership and distribution.md#react-016>) · [REACT-024](<04 - React Requests and server state.md#react-024>) · [REACT-025](<04 - React Requests and server state.md#react-025>) · [REACT-014](<02 - React Hooks and effects.md#react-014>) · [REACT-020](<03 - React State ownership and distribution.md#react-020>) · [REACT-032](<05 - React Performance and layout.md#react-032>) · [REACT-043](<07 - React Routing and rendering strategies.md#react-043>) · [REACT-048](<08 - React Accessibility and testing.md#react-048>) · [REACT-039](<06 - React Forms and input.md#react-039>)

**Code** · [REACT-023](<04 - React Requests and server state.md#react-023>) · [REACT-004](<01 - React Rendering and identity.md#react-004>) · [REACT-036](<06 - React Forms and input.md#react-036>) · [REACT-019](<03 - React State ownership and distribution.md#react-019>) · [REACT-046](<08 - React Accessibility and testing.md#react-046>) · [REACT-026](<04 - React Requests and server state.md#react-026>) · [REACT-038](<06 - React Forms and input.md#react-038>) · [REACT-050](<08 - React Accessibility and testing.md#react-050>)

**Choose** · [REACT-029](<05 - React Performance and layout.md#react-029>) · [REACT-018](<03 - React State ownership and distribution.md#react-018>) · [REACT-042](<07 - React Routing and rendering strategies.md#react-042>) · [REACT-015](<02 - React Hooks and effects.md#react-015>) · [REACT-034](<05 - React Performance and layout.md#react-034>)

**Compare** · [REACT-035](<06 - React Forms and input.md#react-035>) · [REACT-012](<02 - React Hooks and effects.md#react-012>) · [REACT-031](<05 - React Performance and layout.md#react-031>) · [REACT-044](<07 - React Routing and rendering strategies.md#react-044>)

**Explain** · [REACT-011](<02 - React Hooks and effects.md#react-011>) · [REACT-040](<07 - React Routing and rendering strategies.md#react-040>) · [REACT-005](<01 - React Rendering and identity.md#react-005>) · [REACT-021](<03 - React State ownership and distribution.md#react-021>) · [REACT-045](<07 - React Routing and rendering strategies.md#react-045>)

**Diagnose** · [REACT-030](<05 - React Performance and layout.md#react-030>) · [REACT-027](<04 - React Requests and server state.md#react-027>)
