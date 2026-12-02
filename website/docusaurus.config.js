const { preprocessMarkdown } = require('./src/remark/obsidian-compatibility');
const { parseNoteFrontMatter, vaultPath } = require('./src/remark/public-notes');

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Revision Library',
  tagline: 'A structured library for technical interview preparation.',
  url: 'https://rokerzsa.github.io',
  baseUrl: '/preprev/',
  organizationName: 'rokerzsa',
  projectName: 'preprev',
  trailingSlash: false,
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  onDuplicateRoutes: 'throw',
  markdown: {
    format: 'detect',
    mermaid: true,
    parseFrontMatter: parseNoteFrontMatter,
    preprocessor: preprocessMarkdown,
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },
  themes: [
    '@docusaurus/theme-mermaid',
    [
      '@easyops-cn/docusaurus-search-local',
      {
        docsDir: vaultPath,
        docsRouteBasePath: 'docs',
        indexDocs: true,
        indexBlog: false,
        indexPages: false,
        hashed: 'filename',
        ignoreCssSelectors: ['details.obsidian-callout .obsidian-callout-body'],
      },
    ],
  ],
  presets: ['./src/remark/library-preset.js'],
  themeConfig: {
    navbar: {
      title: 'Revision Library',
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'librarySidebar',
          position: 'left',
          label: 'Reading',
        },
      ],
    },
  },
};

module.exports = config;
