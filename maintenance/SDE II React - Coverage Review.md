# React coverage and prompt review

[Ranked questions](<SDE II React - Ranked Questions.md>) · [Tracker](<SDE II Interview Revision - Progress.md>)

React owns component behavior. JavaScript covers scheduling and TypeScript covers assignability. Include HTML and CSS where a working interface depends on them. Separate wrong row identity from deliberate reset and changing component type. Test cleanup through live resources, request ordering through controlled completions and accessibility through actual keyboard behavior. Label simulated profiles and network traces.

| ID | Rank | Topic | Required demonstration |
| --- | ---: | --- | --- |
| [REACT-001](<SDE II React - Ranked Questions.md#react-001>) | 1 | Rendering and identity | Separate render, reconciliation and commit using an unchanged input. |
| [REACT-002](<SDE II React - Ranked Questions.md#react-002>) | 2 | Rendering and identity | Trace replacements and functions in queue order. |
| [REACT-008](<SDE II React - Ranked Questions.md#react-008>) | 3 | Hooks and effects | Pair setup and cleanup across Strict Mode and changed dependencies. |
| [REACT-003](<SDE II React - Ranked Questions.md#react-003>) | 4 | Rendering and identity | Trace an index key versus a stable row ID. |
| [REACT-016](<SDE II React - Ranked Questions.md#react-016>) | 5 | State ownership and distribution | Assign one owner to each value and derive the count. |
| [REACT-017](<SDE II React - Ranked Questions.md#react-017>) | 6 | State ownership and distribution | Trace provider identity and split subscriptions. |
| [REACT-009](<SDE II React - Ranked Questions.md#react-009>) | 7 | Hooks and effects | Compare updater, dependencies and latest-value ref. |
| [REACT-023](<SDE II React - Ranked Questions.md#react-023>) | 8 | Requests and server state | Reverse completion order and unmount during a request. |
| [REACT-029](<SDE II React - Ranked Questions.md#react-029>) | 9 | Performance and layout | Identify the expensive work and measure skipped renders. |
| [REACT-035](<SDE II React - Ranked Questions.md#react-035>) | 10 | Forms and input | Separate value, defaultValue and change notification. |
| [REACT-018](<SDE II React - Ranked Questions.md#react-018>) | 11 | State ownership and distribution | Separate transition complexity from distribution and selective reads. |
| [REACT-010](<SDE II React - Ranked Questions.md#react-010>) | 12 | Hooks and effects | Remove derived state and move submission to the user action. |
| [REACT-004](<SDE II React - Ranked Questions.md#react-004>) | 13 | Rendering and identity | Copy the changed path and compare unaffected references. |
| [REACT-011](<SDE II React - Ranked Questions.md#react-011>) | 14 | Hooks and effects | Keep ordinary hooks in stable order and gate the subscription. |
| [REACT-030](<SDE II React - Ranked Questions.md#react-030>) | 15 | Performance and layout | Use profiler and browser traces to choose a fix. |
| [REACT-012](<SDE II React - Ranked Questions.md#react-012>) | 16 | Hooks and effects | Separate imperative handles from visible state. |
| [REACT-024](<SDE II React - Ranked Questions.md#react-024>) | 17 | Requests and server state | Define identity, freshness, deduplication and invalidation. |
| [REACT-036](<SDE II React - Ranked Questions.md#react-036>) | 18 | Forms and input | Trace arrows, Enter, Escape and accessible option announcements. |
| [REACT-040](<SDE II React - Ranked Questions.md#react-040>) | 19 | Routing and rendering strategies | Place fallback boundaries and handle events explicitly. |
| [REACT-019](<SDE II React - Ranked Questions.md#react-019>) | 20 | State ownership and distribution | Lift shared identity to the nearest common owner. |
| [REACT-013](<SDE II React - Ranked Questions.md#react-013>) | 21 | Hooks and effects | Build configuration inside the effect from primitive inputs. |
| [REACT-025](<SDE II React - Ranked Questions.md#react-025>) | 22 | Requests and server state | Track mutation identity and reconcile with server versions. |
| [REACT-041](<SDE II React - Ranked Questions.md#react-041>) | 23 | Routing and rendering strategies | Compare initial markup and defer client-specific formatting. |
| [REACT-046](<SDE II React - Ranked Questions.md#react-046>) | 24 | Accessibility and testing | Drive accessible controls and settle controlled promises. |
| [REACT-014](<SDE II React - Ranked Questions.md#react-014>) | 25 | Hooks and effects | Separate reusable logic, per-call state and a shared store. |
| [REACT-031](<SDE II React - Ranked Questions.md#react-031>) | 26 | Performance and layout | Separate controlled input, deferred rendering and debouncing. |
| [REACT-005](<SDE II React - Ranked Questions.md#react-005>) | 27 | Rendering and identity | Show why abandoned renders cannot imply completed sales. |
| [REACT-020](<SDE II React - Ranked Questions.md#react-020>) | 28 | State ownership and distribution | Trace actions and keep network writes outside the reducer. |
| [REACT-042](<SDE II React - Ranked Questions.md#react-042>) | 29 | Routing and rendering strategies | Keep the shell visible and distinguish code loading from data loading. |
| [REACT-037](<SDE II React - Ranked Questions.md#react-037>) | 30 | Forms and input | Choose reset scope and retain drafts by ID when required. |
| [REACT-026](<SDE II React - Ranked Questions.md#react-026>) | 31 | Requests and server state | Guard in-flight requests and release the observer. |
| [REACT-032](<SDE II React - Ranked Questions.md#react-032>) | 32 | Performance and layout | Measure heights and preserve offscreen state and keyboard access. |
| [REACT-021](<SDE II React - Ranked Questions.md#react-021>) | 33 | State ownership and distribution | Pass slots through intermediate components and compare Context. |
| [REACT-015](<SDE II React - Ranked Questions.md#react-015>) | 34 | Hooks and effects | Relate measurement to paint and blocking work. |
| [REACT-038](<SDE II React - Ranked Questions.md#react-038>) | 35 | Forms and input | Use labels, button types, focus and pending state. |
| [REACT-043](<SDE II React - Ranked Questions.md#react-043>) | 36 | Routing and rendering strategies | Trace deep links, session restoration and backend enforcement. |
| [REACT-047](<SDE II React - Ranked Questions.md#react-047>) | 37 | Accessibility and testing | Test Enter, Space, navigation and accessible names. |
| [REACT-033](<SDE II React - Ranked Questions.md#react-033>) | 38 | Performance and layout | Inspect automatic minimum size, wrapping and box sizing. |
| [REACT-048](<SDE II React - Ranked Questions.md#react-048>) | 39 | Accessibility and testing | Use roving tab index, ARIA relationships and manual activation. |
| [REACT-027](<SDE II React - Ranked Questions.md#react-027>) | 40 | Requests and server state | Draw dependencies and isolate optional failures. |
| [REACT-006](<SDE II React - Ranked Questions.md#react-006>) | 41 | Rendering and identity | Trace changing component type and remounts. |
| [REACT-022](<SDE II React - Ranked Questions.md#react-022>) | 42 | State ownership and distribution | Use stable snapshots and compare selected results. |
| [REACT-044](<SDE II React - Ranked Questions.md#react-044>) | 43 | Routing and rendering strategies | Compare cacheability, freshness, interactivity and first load. |
| [REACT-049](<SDE II React - Ranked Questions.md#react-049>) | 44 | Accessibility and testing | Trace clipping, DOM placement, propagation and focus restoration. |
| [REACT-034](<SDE II React - Ranked Questions.md#react-034>) | 45 | Performance and layout | Separate two-dimensional layout from row alignment and test narrow widths. |
| [REACT-039](<SDE II React - Ranked Questions.md#react-039>) | 46 | Forms and input | Scope subscriptions and bind validation results to field versions. |
| [REACT-028](<SDE II React - Ranked Questions.md#react-028>) | 47 | Requests and server state | Schedule after settlement and prevent restart after disposal. |
| [REACT-045](<SDE II React - Ranked Questions.md#react-045>) | 48 | Routing and rendering strategies | Distinguish server execution, serialization and hydration. |
| [REACT-050](<SDE II React - Ranked Questions.md#react-050>) | 49 | Accessibility and testing | Assert active resources across mount, rerender and teardown. |
| [REACT-007](<SDE II React - Ranked Questions.md#react-007>) | 50 | Rendering and identity | Separate capture, bubbling, default actions and button semantics. |
