# Goal navigation and study guides

## Reader contract

Start with six goals. Keep the grouped subject catalogue, list view and existing area bookmarks. A guide should help a learner decide where to start, practise a decision, compare the result against an observable standard and retry with a changed constraint. Topic links open the existing public notes. A shared lesson must be usable in multiple sequences. Keep all personal attempts outside the library.

## Implementation order

1. **Amazon SDE II** — Start with a coding baseline and an ownership story. Cover arrays, trees, heaps, graphs and dynamic programming before modelling a reservation. Trace an uncertain payment and use the leadership story bank. Finish with a coding, design and behavioral rehearsal. The guide links to Amazon's preparation material and asks the reader to check their invitation. [Guide data](../website/src/goals/amazon-sde-2.json)
2. **Google SDE II** — Use Two Sum to establish a shared entry point, then work through search boundaries, trees, graph states and recurrences. Practise changing constraints and explaining a disagreement. The drawing guide is relevant when a design discussion is scheduled. Finish with a timed grid problem. [Guide data](../website/src/goals/google-sde-2.json)
3. **AI engineer** — Review vectors, the chain rule, tokenization and attention. Follow a source through retrieval and evaluation, check access and size serving capacity. Finish with a release decision for an assistant after a permission change. [Guide data](../website/src/goals/ai-engineer.json)
4. **Backend engineering** — Follow one request through Java, resource ownership, concurrency, SQL and service boundaries. Rehearse a lost acknowledgement and trace the durable operation identity through recovery. Use the public SQL question bank. [Guide data](../website/src/goals/backend-engineering.json)
5. **System design** — State the user promise and estimate demand before choosing data ownership, caching and delivery. Change load or availability during a design, then defend a booking or feed design with a recovery plan. [Guide data](../website/src/goals/system-design.json)
6. **Sales and marketing** — Connect customer value, research, segmentation, pricing and channels to prospecting, discovery, negotiation and renewal. Keep the fictional repaint and Asterline cases separate. Finish with a launch plan and a discovery conversation. [Guide data](../website/src/goals/sales-marketing.json)

Each guide includes a starting diagnostic, stages with practice tasks and checks, 7-, 30-, 60- and 90-day options, supporting lessons and a final rehearsal. These routes are starting points. Readers should adjust them to their background, available time and role.

## Navigation and acceptance

- Give each goal its own shareable guide, a starting diagnostic, ordered lesson links, practice tasks, optional depth, time plans and a final rehearsal. Keep the course catalogue a single action away.
- Use the active goal in lesson URLs so refresh, Back and parallel tabs keep their own routes. Render only the selected steps in desktop and mobile navigation. Keep previous and next within that route. A supporting note should offer a direct way back.
- With no goal, show the current subject under its area. Keep subject chapter order and the Marketing module decisions. Prevent pagination across subject boundaries.
- Reuse published document IDs and deployment paths. Leave the vault structure, private content and search corpus intact. Defer saved progress, accounts and completion tracking.

## Manual verification

1. Start the website from the `website` directory with `npm start`. Open its displayed address and choose each of the six goal cards. Confirm that each guide has a diagnostic, stages, time plans, optional material and a final rehearsal.
2. In Amazon, open Two Sum. Open the same lesson from Google in another tab. Confirm each sidebar shows that goal's stages and the next arrow leads to a different next lesson. Refresh both tabs, then use Back and Forward.
3. In AI Engineering, follow an in-text lesson link and an in-page heading link. Confirm the active goal remains visible. Open an optional supporting lesson and use its return link to reach the guide.
4. In Google, confirm the sidebar does not contain Marketing, Sales or Amazon Leadership Principles. Repeat on a narrow screen using the mobile menu.
5. Choose Browse subjects, then Core Java. Confirm that only Core Java and its area appear in the sidebar. At its first and last pages, check that pagination does not move into another subject.
6. In Marketing subject mode, follow a lesson whose next arrow opens an M01 or M02 decision. Confirm the intended decision heading opens. Check that old area and list-view bookmarks still open the subject catalogue and stay there when filters change.
7. Open the Backend SQL links and a shared System Design lesson. Confirm the public question bank opens and no vault-only SQL page appears in the site navigation.
8. Check keyboard access, focus, dark mode, long titles and mobile layout. Review each guide's examples and time plans against the reader's circumstances.

Run `npm run build` from `website` before publishing. A missing public lesson stops guide generation. Use the manual checks above to review rendering and navigation.
