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
  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },
  themes: ['@docusaurus/theme-mermaid'],
  presets: [
    [
      'classic',
      {
        docs: {
          path: '../Revision Library',
          include: [
            'Interview Preparation/01.01 - Interview Preparation - Behavioral Story Bank.md',
          ],
          routeBasePath: 'docs',
          sidebarPath: './sidebars.js',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      },
    ],
  ],
  themeConfig: {
    navbar: {
      title: 'Revision Library',
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Reading',
        },
      ],
    },
  },
};

module.exports = config;
