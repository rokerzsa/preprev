const { default: classic } = require('@docusaurus/preset-classic');
const { courseSidebar } = require('../course-sidebar');
const { obsidianCompatibility } = require('./obsidian-compatibility');
const { authoringDirectories, courseDirectories, excludedNotes, vaultPath } = require('./public-notes');

// Docusaurus serializes site config options into the browser bundle. Keep
// note exclusions in server-side preset options so their names stay out of it.
module.exports = function libraryPreset(context) {
  return classic(context, {
    docs: {
      path: vaultPath,
      include: courseDirectories.map((directory) => directory + '/**/*.md'),
      exclude: [...excludedNotes, ...authoringDirectories.map((directory) => directory + '**')],
      beforeDefaultRemarkPlugins: [obsidianCompatibility],
      routeBasePath: 'docs',
      sidebarPath: './sidebars.js',
      sidebarItemsGenerator: courseSidebar,
    },
    blog: false,
    theme: {
      customCss: './src/css/custom.css',
    },
  });
};
