# React — 50 ranked SDE II interview questions

[Coverage review](<SDE II React - Coverage Review.md>) · [Ranking notes](#ranking-notes)

Use typed React examples. Give the observable outcome before explaining the mechanism.

## Top 10

### REACT-001

**1.** What causes a component to render again? If a parent renders twice with identical output, what changes in the DOM?

*Rendering and identity · Trace · Easy*

### REACT-002

**2.** Starting at zero, why do three setCount(count + 1) calls in one click show 1? Predict the result after replacing the middle call with an updater.

*Rendering and identity · Trace · Easy*

### REACT-008

**3.** A chat opens duplicate connections in development and keeps receiving messages after a room change. How would you fix the effect?

*Hooks and effects · Debug · Medium*

### REACT-003

**4.** After sorting an editable table, a draft appears under the wrong customer. How do keys, position and component type explain it?

*Rendering and identity · Debug · Medium*

### REACT-016

**5.** Where would you store a search draft, applied filters, selected result, matching count and fetched rows if Back must restore the search?

*State ownership and distribution · Design · Medium*

### REACT-017

**6.** A memoized avatar reads user from a context containing user and theme. Why does a theme change render it again?

*State ownership and distribution · Debug · Medium*

### REACT-009

**7.** A timer always increments the counter to 1. How do you repair the stale closure without restarting the timer on every tick?

*Hooks and effects · Debug · Medium*

### REACT-023

**8.** A search for ca resolves after cat. Implement a typed search effect that ignores obsolete successes and failures even if cancellation is ignored.

*Requests and server state · Code · Hard*

### REACT-029

**9.** When do memo, useMemo and useCallback help a filtered table? Show how one unstable prop can defeat the optimization.

*Performance and layout · Choose · Medium*

### REACT-035

**10.** Build a reusable text input that supports controlled and uncontrolled use. Who owns its value and what happens on reset?

*Forms and input · Compare · Medium*

## Ranks 11 to 25

### REACT-018

**11.** A cart has discounts, pending edits and several consumers. When would you choose useState, useReducer, Context or Redux Toolkit?

*State ownership and distribution · Choose · Medium*

### REACT-010

**12.** An effect copies filtered rows into state and causes a second render. Which work belongs in render, an event handler or an effect?

*Hooks and effects · Debug · Medium*

### REACT-004

**13.** A cart mutates an item and sets the same array back. Why might the screen stay stale? Update one item while preserving other identities.

*Rendering and identity · Code · Medium*

### REACT-011

**14.** Why does returning early before a hook sometimes break the next render? Refactor a conditional subscription.

*Hooks and effects · Explain · Easy*

### REACT-030

**15.** Typing lags in a 20,000-row results page. How would you isolate network, render, layout and paint costs before changing code?

*Performance and layout · Diagnose · Hard*

### REACT-012

**16.** When should a value live in a ref instead of state? Implement focus after a validation failure and show an error message.

*Hooks and effects · Compare · Easy*

### REACT-024

**17.** Two screens disagree after editing the same customer. What should a server-state cache own and how should it refresh affected queries?

*Requests and server state · Design · Medium*

### REACT-036

**18.** Design a keyboard-accessible autocomplete. How do focus, highlighted option, selected value and the submitted ID interact?

*Forms and input · Code · Hard*

### REACT-040

**19.** Which failures can a React error boundary catch? How do you recover from a render crash versus a rejected save in a click handler?

*Routing and rendering strategies · Explain · Medium*

### REACT-019

**20.** Two sibling panels should share the selected account while keeping independent drafts. How would you wire props and callbacks?

*State ownership and distribution · Code · Easy*

### REACT-013

**21.** Adding an options object to an effect dependency array causes endless reconnects. How do you remove the instability while keeping dependencies honest?

*Hooks and effects · Debug · Medium*

### REACT-025

**22.** Two optimistic edits overlap and the first fails after the second succeeds. How would you avoid rolling back the newer change?

*Requests and server state · Design · Hard*

### REACT-041

**23.** A server-rendered timestamp produces a hydration warning on another machine. What needs to match and when can localization happen?

*Routing and rendering strategies · Debug · Medium*

### REACT-046

**24.** How would you test loading, empty results, failure and retry for a search page without inspecting its hooks?

*Accessibility and testing · Code · Medium*

### REACT-014

**25.** Two components call useOnlineStatus. What do they share and how would you avoid opening duplicate external subscriptions?

*Hooks and effects · Design · Medium*

## Ranks 26 to 50

### REACT-031

**26.** How do useTransition and useDeferredValue keep typing responsive? Which update must stay urgent and will either reduce request count?

*Performance and layout · Compare · Medium*

### REACT-005

**27.** Why must rendering be pure if React can interrupt or repeat work? Where would you record a purchase metric?

*Rendering and identity · Explain · Medium*

### REACT-020

**28.** Implement a pure reducer for adding, removing and changing quantities. Where should persistence and validation happen?

*State ownership and distribution · Design · Medium*

### REACT-042

**29.** A dashboard waits for a rarely opened chart bundle. Where would you put lazy, Suspense and retry boundaries?

*Routing and rendering strategies · Choose · Medium*

### REACT-037

**30.** Switching customers retains the previous profile draft. When should you reset with a key and when should drafts survive navigation?

*Forms and input · Debug · Medium*

### REACT-026

**31.** Build infinite scroll that prevents duplicate page loads, handles retries and stops after the last cursor.

*Requests and server state · Code · Hard*

### REACT-032

**32.** How would you virtualize a table with variable row heights without breaking focus or losing edits?

*Performance and layout · Design · Hard*

### REACT-021

**33.** When can component composition replace prop drilling? Design a reusable layout that does not need to know the current user.

*State ownership and distribution · Explain · Medium*

### REACT-015

**34.** A tooltip flashes at the wrong position before settling. When would you measure in useLayoutEffect instead of useEffect?

*Hooks and effects · Choose · Medium*

### REACT-038

**35.** Build a form with accessible validation and submit handling. How do you prevent accidental submissions and duplicate saves?

*Forms and input · Code · Medium*

### REACT-043

**36.** A protected detail route works through links but fails on refresh. How do history, hosting rewrites, authentication and authorization interact?

*Routing and rendering strategies · Design · Medium*

### REACT-047

**37.** A clickable div works with a mouse but fails keyboard testing. How do you choose between a button and an anchor and preserve visible focus?

*Accessibility and testing · Debug · Easy*

### REACT-033

**38.** A flex child with a long filename pushes the page wider than the viewport. How do you diagnose and fix it?

*Performance and layout · Debug · Medium*

### REACT-048

**39.** Implement accessible tabs with typed props. How do you separate keyboard focus from activation when panels load slowly?

*Accessibility and testing · Design · Hard*

### REACT-027

**40.** A dashboard fetches account, orders and notifications in a waterfall. Which requests can start together and how should partial failure appear?

*Requests and server state · Diagnose · Medium*

### REACT-006

**41.** An input loses focus on every keystroke even with a stable key. What happens if its component is defined inside the parent?

*Rendering and identity · Debug · Medium*

### REACT-022

**42.** Every store subscriber renders when an unrelated item changes. How would you fix selector and snapshot identity?

*State ownership and distribution · Debug · Hard*

### REACT-044

**43.** How would you choose client rendering, server rendering or static generation for a catalog and an authenticated dashboard?

*Routing and rendering strategies · Compare · Medium*

### REACT-049

**44.** A modal is hidden behind a header despite a huge z-index. How do stacking contexts, portals and React event bubbling interact?

*Accessibility and testing · Debug · Medium*

### REACT-034

**45.** Build a responsive card grid with aligned controls in each card. Where would you use CSS Grid, Flexbox and media queries?

*Performance and layout · Choose · Medium*

### REACT-039

**46.** A form contains hundreds of fields with async validation. How would you avoid rerendering the whole form and showing stale errors?

*Forms and input · Design · Hard*

### REACT-028

**47.** A polling widget keeps requesting data after navigation and overlaps slow calls. How would you schedule and clean up the work?

*Requests and server state · Debug · Medium*

### REACT-045

**48.** In a framework supporting Server Components, where should a database read, an interactive filter and their shared data boundary live?

*Routing and rendering strategies · Explain · Hard*

### REACT-050

**49.** How would you prove a subscription releases the old room on prop changes and leaves no listeners after unmount under Strict Mode?

*Accessibility and testing · Code · Medium*

### REACT-007

**50.** A click in a nested toolbar triggers both the row action and form submission. How do React propagation and native defaults differ?

*Rendering and identity · Trace · Medium*

## By topic

- **Rendering and identity** · [1](#react-001) · [2](#react-002) · [4](#react-003) · [13](#react-004) · [27](#react-005) · [41](#react-006) · [50](#react-007)
- **Hooks and effects** · [3](#react-008) · [7](#react-009) · [12](#react-010) · [14](#react-011) · [16](#react-012) · [21](#react-013) · [25](#react-014) · [34](#react-015)
- **State ownership and distribution** · [5](#react-016) · [6](#react-017) · [11](#react-018) · [20](#react-019) · [28](#react-020) · [33](#react-021) · [42](#react-022)
- **Requests and server state** · [8](#react-023) · [17](#react-024) · [22](#react-025) · [31](#react-026) · [40](#react-027) · [47](#react-028)
- **Performance and layout** · [9](#react-029) · [15](#react-030) · [26](#react-031) · [32](#react-032) · [38](#react-033) · [45](#react-034)
- **Forms and input** · [10](#react-035) · [18](#react-036) · [30](#react-037) · [35](#react-038) · [46](#react-039)
- **Routing and rendering strategies** · [19](#react-040) · [23](#react-041) · [29](#react-042) · [36](#react-043) · [43](#react-044) · [48](#react-045)
- **Accessibility and testing** · [24](#react-046) · [37](#react-047) · [39](#react-048) · [44](#react-049) · [49](#react-050)

## By exercise

- **Trace** · [1](#react-001) · [2](#react-002) · [50](#react-007)
- **Debug** · [3](#react-008) · [4](#react-003) · [6](#react-017) · [7](#react-009) · [12](#react-010) · [21](#react-013) · [23](#react-041) · [30](#react-037) · [37](#react-047) · [38](#react-033) · [41](#react-006) · [42](#react-022) · [44](#react-049) · [47](#react-028)
- **Design** · [5](#react-016) · [17](#react-024) · [22](#react-025) · [25](#react-014) · [28](#react-020) · [32](#react-032) · [36](#react-043) · [39](#react-048) · [46](#react-039)
- **Code** · [8](#react-023) · [13](#react-004) · [18](#react-036) · [20](#react-019) · [24](#react-046) · [31](#react-026) · [35](#react-038) · [49](#react-050)
- **Choose** · [9](#react-029) · [11](#react-018) · [29](#react-042) · [34](#react-015) · [45](#react-034)
- **Compare** · [10](#react-035) · [16](#react-012) · [26](#react-031) · [43](#react-044)
- **Explain** · [14](#react-011) · [19](#react-040) · [27](#react-005) · [33](#react-021) · [48](#react-045)
- **Diagnose** · [15](#react-030) · [40](#react-027)

## Ranking notes

Priority reflects prerequisite value, practical failure modes and scope for follow-up questions. The [Microsoft SDE II account](https://leetcode.com/discuss/post/5456468/Microsoft-Frontend-or-SDE-2/) describes React and grid design. The [Tekion account](https://leetcode.com/discuss/post/3709352/tekion-sde2-frontend-bangalore-offer/) describes machine coding and typeahead. These individual reports support scenario selection without establishing company-wide frequencies. The [React state guide](https://react.dev/learn/managing-state) and [effect guide](https://react.dev/learn/synchronizing-with-effects) inform the early emphasis on ownership and synchronization.
