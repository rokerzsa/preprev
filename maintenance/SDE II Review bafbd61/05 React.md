# 05 React · review of bafbd61

State ownership, context fan-out, updates, effect cleanup and stale responses appear in the first ten. The cart reducer and optimistic edit examples separate local state transitions from persistence and conflict policy. The applied HTML and CSS cases cover forms, keyboard interaction, overflow, stacking and responsive layout. The asynchronous search test addresses both late success and failure.

## Findings

### Low · Non-submit dashboard buttons depend on being outside a form

[REACT-042 · rank 29 · line 130](<../../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/05 React/07 - React Routing and rendering strategies.md#react-042>)

The chart opener and retry action omit type. Embedding the reusable dashboard inside a form can trigger a submit on Open chart, bypassing the intended lazy-loading interaction. Set type="button" on both controls and add a host-form test that records zero submissions. This also makes the example consistent with rank 50.

## Verification and limits

Surveyed 50 prompts and answer openings and read selected worked cases covering search, accessibility, optimistic updates, hydration, stores, lazy loading, infinite scroll, validation and polling. All 50 examples passed strict TSX compilation and the bundled headless Chrome assertions via `npx --offline --package typescript@5.9.3 -- node maintenance/check-sde-react.cjs --browser`. These tests do not simulate a real assistive technology session or a deployed Server Component framework.
