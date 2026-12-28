# preprev website

The Markdown files in [Revision Library](../Revision%20Library/) are the source for both Obsidian and Docusaurus. Edit the notes there. Docusaurus reads them directly, processes Obsidian syntax during the build, and publishes the included courses as [preprev on GitHub Pages](https://rokerzsa.github.io/preprev/).

## AI Engineering course checks

The standard test run checks chapter order, question links and practice callouts. Readers should be able to work through the scenarios on the page, so the checks reject code blocks and download links. After building, Pages CI checks the search index, reading routes, local links, fragments, folded answers, previous/next navigation and absence of the old archive. It also compares the invoice and release history across lessons and verifies the rendered Perceptrons course. Run the same checks from the repository root in PowerShell.

~~~powershell
npm --prefix website run build
python maintenance/check-ai-engineering.py --final
python maintenance/check-perceptrons-course.py --site
$env:AI_ENGINEERING_SITE = '1'
try {
    node --test website/tests/ai-engineering.test.js
} finally {
    Remove-Item Env:AI_ENGINEERING_SITE
}
~~~

For an optional offline browser check, run `node website/src/check-ai-layout.js`. Supply a Chrome or Chromium executable path as its first argument if needed. It loads the generated article HTML and CSS at 320 and 1,280 pixels, opens every answer and checks tables, page width and the absence of code blocks. This isolates the reading area and does not exercise the interactive site shell.

## Practice interviews

The [Practice Interview guide](<../Revision Library/Interview Preparation/02.03 - Interview Preparation - Practice Interview Skill.md>) covers Codex, Claude Code, Google Antigravity, Cursor and Kiro. All five use the [same skill folder](../skills/practice-interview/). The skill runs in the reader's agent and needs read-only online access to the public exercises. Readers can start a mock without running Docusaurus.

For compatibility tests, use Node.js 24 and run these commands from the repository root.

~~~sh
cd website
npm ci
npm test
~~~

The [automated tests](tests/) copy the skill into temporary client directories without optional UI metadata. They exercise the selection menus, reference paths, source extraction, workspace launch rules, checkpoint schema and example handoff. They run offline after dependency installation. Use the [client scenarios](tests/interview-scenarios.md) to check agent behavior in a real chat.

### Publishing interview exercises

`npm run build` runs [the interview page generator](src/interview-pages.js) after site search indexing. It writes short HTML files under `build/interview/` with neutral URLs, escaped prompt text and matching start and end markers. The GitHub Pages build on `rokerzsa/preprev` master stamps the commit. Other builds use `preview`, which the skill rejects as a live source.

Maintain the [source map](../skills/practice-interview/references/sources.json) when renaming a registered note. Keep existing keys stable for checkpoint recovery. If a note format changes, check the extraction boundaries and tests before publishing. Pages must exclude solution sections.

- Registered exercises start at their key, such as `C01.html`. Other exercises use their number. A known key skips the catalog.
- `catalog.html` lists chapter numbers and topic labels from the reading sequence. Each chapter, such as `catalog-03.html`, lists only matching **Cold attempt directory** rows. A known number can skip the topic index.
- The build caps each page at 6,000 UTF-8 bytes including escaped text, markup and markers. This leaves room within [Kiro's 8,000-character preview](https://kiro.dev/docs/tools/web/). Longer content continues at `<key>-p2.html`, then `<key>-p3.html` and so on. Catalog rows stay together. The [source policy](../skills/practice-interview/references/core/source-policy.md#page-checks) requires every part in order from the same commit.

## Local preview

Use Node.js 24 and npm. From the repository root, run:

~~~sh
cd website
npm ci
npm start
~~~

After adding or renaming a note, changing an alias, or editing a heading that other notes link to, stop the local preview and refresh its cross-note lookup:

~~~sh
npm run clear
npm start
~~~

To preview the production site locally, run:

~~~sh
npm run build
npm run serve
~~~

Open the URL printed by Docusaurus under the /preprev/ base path. The build clears the Docusaurus cache before compiling, and GitHub Pages serves the resulting files from website/build/.

## Adding a course

Add an entry to [courses.json](src/courses.json) with the exact vault directory name, entry filename, display label, subject `area` and a short description. Keep subjects in the same area together. Their order controls the homepage, Subjects menu and reading sidebar. A new area automatically gets a filter and group heading. The homepage stores the selected area and layout in the URL so readers can bookmark a filtered view. The entry opens from the course heading. Each ordinary chapter lists every note, including its first lesson.

The build reports unregistered course folders and missing public Markdown files. Keep editorial material out of both the docs preset and the Obsidian link resolver. The shared exclusions in [public-notes.js](src/remark/public-notes.js) cover Sales authoring notes, the interview facilitator guide, `Marketing/docs/revision plan/` and the named SQL planning and editorial records. Review the generated homepage counts and search results with the production preview before pushing to `master`.

## Marketing navigation

The Marketing course opens at **Start Here**. Each module ends with a **Continue** link to a decision heading in its subject overview. The website reads the link label (for example, `M01 decision`) and destination to build the same **Next** button. Keep the heading and link in sync when editing a module. Overviews have separate routes for each decision and the project checkpoint, so they use their own links. The reading index also offers several routes.

After changing this sequence, run `npm run build` to regenerate the pages and local search index. Check that **Next** after 01.02 opens the M01 decision and after 13.04 opens the M26 decision. The public practice record should appear in search. The editorial evidence register should stay out of the learner site.
