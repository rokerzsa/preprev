const { preprocessMarkdown } = require('./src/remark/obsidian-compatibility');
const { parseNoteFrontMatter, vaultPath } = require('./src/remark/public-notes');

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'preprev',
  favicon: 'mark.svg',
  tagline: 'Study computing, mathematics, AI, marketing, sales and interview preparation.',
  url: 'https://rokerzsa.github.io',
  baseUrl: '/preprev/',
  organizationName: 'rokerzsa',
  projectName: 'preprev',
  trailingSlash: false,
  clientModules: [require.resolve('./src/course-bookmarks.js')],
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
      },
    ],
  ],
  presets: ['./src/remark/library-preset.js'],
  plugins: ['./src/problem-progress-plugin.js', './src/sales-progress-plugin.js'],
  themeConfig: {
    navbar: {
      title: 'preprev',
      logo: {alt: '', src: 'mark.svg', width: 34, height: 34},
      items: [
        {to: '/', label: 'Library', exact: true, position: 'left'},
        {type: 'custom-goals', label: 'Goals', position: 'left'},
        {type: 'custom-subjects', label: 'Subjects', position: 'left'},
      ],
    },
    docs: {sidebar: {autoCollapseCategories: true, hideable: true}},
  },
};

module.exports = config;
