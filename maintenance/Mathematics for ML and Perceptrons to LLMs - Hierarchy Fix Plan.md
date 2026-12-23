# Mathematics for ML and Perceptrons to LLMs — hierarchy fix plan

**Implemented and verified locally** · 23 December 2026

Open the [Mathematics for ML index](<../Revision Library/Mathematics for ML/00.00 - Mathematics for ML - Reading Index.md>) or the [Perceptrons to LLMs index](<../Revision Library/Perceptrons to LLMs/00.00 - Perceptrons to LLMs - Reading Index.md>). The original design and migration sequence follow this record.

## Verification record

| Check | Result |
| --- | --- |
| Obsidian vault | 139 notes, 114 lessons, 25 steps and 924 wiki links checked against filenames and headings. Both reading orders, the short route, the return links and the roadmap resolved. The installed Obsidian CLI was disabled, so validation used the vault files directly. |
| Other references | Scanned 1,815 Markdown files in the vault and maintenance folder. Repaired two incoming links from the Sales authoring plan and checked 70 course references in maintenance documents. Historical review text keeps the numbering used at the time. |
| Lesson material | Verified 354 answered lesson questions, 20 mixed cases and eight linear algebra problems. All 46 Python blocks and 23 SVGs match the originals. All blocks ran in reading order, and the five maths examples also ran independently. The ticket project passed all stages in fresh processes. |
| Website | 101 tests passed. The local production build passed. The rendered courses matched all 924 wiki links, 137 adjacent page pairs, 149 heading links, 137 answer panels, 23 diagrams and downloads on 11 pages. Search indexed every course page once, including determinants and gradient descent. |
| Bookmarks | All 136 moved URLs point to the new pages. The redirect test covered all 22 renumbered steps. Headless Chrome verified five old bookmarks on the rebuilt site at 390 or 1,280 pixels, including the index and roadmap. The public website has not been deployed. |

## Pre-commit review fixes

- Corrected ten mixed-practice headings. The checker compares all 11 chapter overviews and 11 practice titles with their folders, and all 139 page titles with the rendered headings and search results.
- Escaped nine aliases in the Linear Algebra review table. The raw Markdown test and Chrome both found six rows with three columns and all nine links in the review column.
- Linked both maths exit points, the Neural Networks overview and the first PyTorch example to the AI setup instructions. Chrome followed the links from the maths index, final probability practice and PyTorch example, then returned to Neural Networks at desktop or mobile widths.
- Restored direct links to the last lesson and reading index on the Linear Algebra practice page. Matched the SVD entry to the full lesson title. Chrome followed the old practice bookmark through the reading index and step 03 to SVD at 390 and 1,280 pixels. Automated checks cover all 114 overview labels and all 11 practice navigation rows.

## What a learner should see

| Website area | Course and matching vault folder | Starting point |
| --- | --- | --- |
| Mathematics | Graph Theory | Existing course, unchanged |
| Mathematics | Mathematics for ML | Linear Algebra → Calculus and Optimization → Probability and Statistics |
| Artificial Intelligence | Perceptrons to LLMs | Neural Networks → seven more chapters → Implementation Roadmap |

Give each topic one home. A reader revising determinants should find them under Linear Algebra without entering the AI course. A reader ready to train a neuron should reach **Examples and features** from the AI index in one click. Someone learning both subjects should have a clear path between them.

Before the split the AI index sent beginners through four external matrix notes, then counted calculus and probability as its first four steps. On the fourth matrix note, the in-note return link and website **Next** led to different subjects. Moving the full matrix course inside AI would put rank, eigenvalues and SVD ahead of the first neuron. The split keeps these topics easy to find and lets the AI course introduce them when needed.

## Numbering and ownership

Within each course use `00.00` for the reading index, `NN.00` for a chapter overview, `NN.01` onward for lessons and `NN.99` for mixed practice. Use the course name in filenames, for example `02.07 - Mathematics for ML - Vector derivatives.md`. Keep lesson suffixes and titles when moving chapters. Qualify cross-course references with the course or subject name because numbers repeat.

### Mathematics for ML

Create a new course index. Reuse the old matrix index as the Linear Algebra overview and retain its full reading list. Move each chapter's diagrams alongside its notes.

| Current source | New chapter | Lessons | Steps |
| --- | --- | ---: | --- |
| Matrix and Determinants | 01 Linear Algebra | 11 | 01 vectors and transformations (01.01–04), 02 systems through rank (01.05–08), 03 eigenvalues through SVD (01.09–11) |
| AI 01 Calculus and Optimization | 02 Calculus and Optimization | 9 | 04–05, formerly AI 01–02 |
| AI 02 Probability and Statistics | 03 Probability and Statistics | 9 | 06–07, formerly AI 03–04 |

Move the matrix revision sheet from `02.00` to `01.99`. Preserve its cross-topic questions and worked answers. Keep the ML examples, including gradient checking, softmax, cross-entropy and perplexity, with the maths they teach. Keep model-specific uses in AI. Make the maths examples runnable from the maths index with their own setup instructions.

### Perceptrons to LLMs

Keep the existing reading index. Start the checklist at step 01. Keep the project roadmap last in the sidebar and link to it after step 18. Retain its existing `00.03` filename as a project reference outside the chapter sequence. Leave `autocomplete.py` beside the index.

| Old chapter | New chapter | Old steps → new steps | New phase |
| --- | --- | --- | --- |
| 03 | 01 Neural Networks | 05–06 → 01–02 | 1 · Neural networks and learning |
| 04 | 02 Deep Learning | 07–08 → 03–04 | 1 |
| 05 | 03 Natural Language Processing | 09–10 → 05–06 | 2 · Language and sequence models |
| 06 | 04 Sequence Models | 11–12 → 07–08 | 2 |
| 07 | 05 Attention Mechanisms | 13–15 → 09–11 | 3 · Attention and Transformers |
| 08 | 06 Transformers | 16–17 → 12–13 | 3 |
| 09 | 07 Large Language Models | 18–19 → 14–15 | 4 · Building and running LLMs |
| 10 | 08 Modern LLM Architecture and Engineering | 20–22 → 16–18 | 4 |

## How the two courses connect

- **Ready for AI** — Make Neural Networks the first chapter and the default **Next** from the AI index. Offer three short self-checks with answers for matrix shapes, a gradient update and scoring a probability distribution. Link each missed check to the relevant maths lesson or practice.
- **Need the basics** — Offer a short route through maths 01.01–01.04, then 02 and 03, ending with an explicit link to AI 01.00. On 01.04 label the shortcut **Skip to Calculus and Optimization**. Keep ordinary **Next** going to 01.05 for the full maths course. Explain both choices in the note.
- **Revising one topic** — Provide a clear route back from each prerequisite checkpoint. Link AI 05.09 to maths 02.07 for vector derivatives and AI 07.10 to maths 01.08 and 01.11 for rank and SVD. Avoid requiring the advanced linear algebra lessons before AI 01.
- **Completing the project** — Turn the roadmap's old steps 01–04 into an unnumbered prerequisite check. Keep the worked gradient and uniform-logit checks available to readers who skipped maths. Link the saved gradient check to AI 02 and the probability counts to AI 03. Give readers a way to recreate missing notebook results there.

## Implementation sequence

1. **Inventory before moving files.** Record each old path, note name, heading, public URL and destination. Include SVGs, links from outside both courses, and numbered references in prose. Check for duplicate target paths and ambiguous note names across the vault. Use the full source path as the key. Matrix 01.01 and AI 01.01 currently mean different things.
2. **Move and reindex together.** Use the mapping above to move notes and assets, add the maths index and rebuild the two reading orders. Update titles, checklists, chapter tables, step anchors, practice links, previous/next links and saved-work instructions. Resolve links against the original inventory before rewriting. Avoid global number replacements in equations, examples, source URLs or code.
3. **Review the learning path.** Replace “from 01” and “from 02” in the opening neural network prerequisites with named links. Update the project command table and all walkthroughs. Replay the shared decoder example in AI 06.11 → 07.04 → 08.02 → roadmap order. Check the separate support-ticket project still runs in its original stage order.
4. **Update publication.** Replace Matrix and Determinants in `website/src/courses.json`, set the four AI phases and update the course icon in `website/src/pages/index.js`. Register maths as a numbered course in `website/src/course-sidebar.js`. Keep the two courses' pagination boundaries explicit. Map old published lesson URLs and changed step fragments to their new targets. Keep compatibility pages out of search and sidebars. Preserve historical review findings and repair their file links where needed.
5. **Update checks and ship together.** Extend `maintenance/check-perceptrons-course.py` and `website/tests/perceptrons-course.test.js` to cover both reading orders, cross-course destinations, the shortcut and the project endpoint. Preserve the existing content and execution checks. Publish only after the checks below pass. Keep moves, rewritten links and website changes together for rollback.

## Acceptance checks

At revision `7adf1d1`, the two folders contain 138 Markdown pages. The existing AI checker passes for 125 pages, 103 lessons and 22 steps. The split adds one new maths index and retains all 114 lessons.

| Expected after migration | Maths | AI |
| --- | ---: | ---: |
| Chapters / mixed-practice pages | 3 / 3 | 8 / 8 |
| Lessons / checklist steps | 29 / 7 | 85 / 18 |
| Markdown pages including indexes and project reference | 36 | 103 |
| SVG files | 11 | 12 |

- [x] Every original lesson and exercise has one destination. All 139 pages appear once in the two course trees. No retired matrix course card remains. Graph Theory is unchanged.
- [x] Against the Obsidian vault files and on the built website, walk the full maths path, the four-lesson shortcut, direct AI entry and the return from a missed check. Verify the last AI practice leads to the roadmap. Check old bookmarks, search results for “determinants” and “gradient descent”, diagrams, answer panels and project downloads.
- [x] Validate wiki links, heading fragments and prose references against the mapping. Preserve the original AI material's 306 answered lesson questions, 20 mixed cases and 46 Python blocks across the two courses. Check the linear algebra exercises separately.
- [x] Run the updated checker with `python maintenance/check-perceptrons-course.py --examples --lab` from the repository root. Run `npm test` and `npm run build` in `website`, then `python maintenance/check-perceptrons-course.py --site` from the root. Record results and any unresolved old links before release.
