# Revision Library website

The Markdown files in [Revision Library](../Revision%20Library/) are the source for both Obsidian and Docusaurus. Edit the notes there. Docusaurus reads them directly, processes Obsidian syntax during the build, and publishes the included courses as [Revision Library on GitHub Pages](https://rokerzsa.github.io/preprev/).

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

Add an entry to [courses.json](src/courses.json) with the exact vault directory name, entry filename, display label and a short description. Its position controls the order on the homepage and in the sidebar. The entry opens from the course heading. Each ordinary chapter lists every note, including its first lesson.

The build reports unregistered course folders and missing public Markdown files. Keep private material out of both the docs preset and the Obsidian link resolver. The Sales authoring folder and the interview facilitator guide are already excluded. Review the generated homepage counts and search results with the production preview before pushing to `master`.
