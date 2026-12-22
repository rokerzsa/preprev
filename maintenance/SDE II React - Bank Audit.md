# React bank audit

[Ranked questions](<SDE II React - Ranked Questions.md>) · [Coverage review](<SDE II React - Coverage Review.md>) · [Tracker](<SDE II Interview Revision - Progress.md>)

## Example verification

Run `npx --offline --package typescript@5.9.3 -- node maintenance/check-sde-react.cjs --browser` with the compiler cached and website dependencies installed. The runner extracts one TSX module per question, type-checks the modules, bundles them with the local React installation and runs selected assertions for all 50 ranks in headless Chrome. The run passed, including the revised form-based retry exercise.

- Ranks 3 and 49 share a Strict Mode mount, room change and teardown. The listener registry tracks duplicate connections independently.
- Ranks 8 and 24 cover obsolete success and rejection, a cleared field and a separate form fixture with empty results, failure and retry. The fake transport records tea, coffee, coffee.
- Rank 31 uses simulated intersections and controlled page responses. Rank 35 dispatches two submissions before resolving the save. Rank 47 advances browser time through a slow request and unmount.
- Keyboard checks use synthetic events for navigation and explicit activation for tabs. The native modal opens, closes and restores focus. These checks do not establish screen-reader announcements or physical device behavior.
- Cache operations, delivery strategies and server responses use local stand-ins. The time-zone exercise checks client formatting only. The server component exercise runs its client filter. Performance numbers are illustrative. No production latency, live service or framework deployment was measured.

## Navigation

The source audit found 250 prompts in both rank orders and checked 2,454 local links across 55 notes. React uses temporary L05–L54 preview keys in memory. The existing website suite passed 25 of 25 tests. Production build and postbuild passed. The rendered audit checked 2,867 navigation targets, 250 exact prompts, their return links and 1,000 collapsed answer panels across five banks.
