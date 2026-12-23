// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

// A clean checkout also supports Docusaurus's direct CLI/deploy path.
if (!require('node:fs').existsSync(require('node:path').join(__dirname,'src/discovery/generated.json'))) {
  require('./scripts/discovery.cjs').generate();
}
const lightCodeTheme = require('prism-react-renderer').themes.github;
const darkCodeTheme = require('prism-react-renderer').themes.dracula;

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Airframes Docs',
  tagline: 'Feed the network, explore the sky.',
  url: 'https://docs.airframes.io',
  baseUrl: '/',
  onBrokenLinks: 'throw',
  favicon: 'img/favicon.ico',

  stylesheets: [
    {
      href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;650;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap',
      type: 'text/css',
    },
  ],
  organizationName: 'airframesio', // Usually your GitHub org/user name.
  projectName: 'docs', // Usually your repo name.

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  future: {
    faster: true,
    v4: {
      removeLegacyPostBuildHeadAttribute: true,
    },
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve('./sidebarDocs.js'),
          editUrl: 'https://github.com/airframesio/docs/tree/main/',
        },
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      }),
    ],
  ],

  plugins: [
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'api',
        path: 'api',
        routeBasePath: 'api',
        sidebarPath: require.resolve('./sidebarAPI.js'),
        editUrl: 'https://github.com/airframesio/docs/tree/main/',
      },
    ]
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: require('./src/discovery/generated.json').home,
      metadata: [{name: 'twitter:card', content: 'summary_large_image'}],
      colorMode: {
        defaultMode: 'dark',
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'Airframes',
        logo: {
          alt: 'Airframes',
          src: 'img/logo.svg',
        },
        items: [
          {to: '/docs/getting_started', label: 'Get started', position: 'left'},
          {to: '/docs/feeding/how', label: 'Feeding', position: 'left'},
          {to: '/docs/xng', label: 'xng', position: 'left'},
          {to: '/docs/aros/introduction', label: 'Airwaves OS', position: 'left'},
          {to: '/docs/platform', label: 'Using Airframes', position: 'left'},
          {to: '/api', label: 'API', position: 'left'},
          {
            href: 'https://app.airframes.io',
            label: 'Open Airframes',
            position: 'right',
            className: 'af-nav-cta',
          },
          {
            href: 'https://discord.gg/airframes',
            position: 'right',
            className: 'header-discord-link',
            'aria-label': 'Airframes Discord',
          },
          {
            href: 'https://github.com/airframesio',
            position: 'right',
            className: 'header-github-link',
            'aria-label': 'Airframes on GitHub',
          },
        ],
      },
      footer: {
        style: 'dark',
        logo: {
          alt: 'Airframes',
          src: 'img/logo.svg',
          href: '/',
          width: 32,
          height: 32,
        },
        links: [
          {
            title: 'Feed',
            items: [
              {label: 'Get started', to: '/docs/getting_started'},
              {label: 'Ways to feed', to: '/docs/feeding/how'},
              {label: 'Feeding by mode', to: '/docs/feeding/modes'},
              {label: 'xng', to: '/docs/xng'},
              {label: 'Airwaves OS', to: '/docs/aros/introduction'},
              {label: 'Airwaves Flasher', href: 'https://flasher.airwavesos.com/'},
              {label: 'ADSB.world', href: 'https://adsb.world/'},
            ],
          },
          {
            title: 'Use',
            items: [
              {label: 'Web app', to: '/docs/using-airframes'},
              {label: 'ATC', to: '/docs/platform/atc'},
              {label: 'Desktop & Mobile', to: '/docs/platform/desktop-mobile'},
              {label: 'Globe', to: '/docs/platform/globe'},
              {label: 'Airport Board', to: '/docs/platform/board'},
              {label: 'Radiosondes', to: '/docs/platform/sondes'},
            ],
          },
          {
            title: 'Build',
            items: [
              {label: 'API overview', to: '/api'},
              {label: 'API reference', to: '/api-reference'},
              {label: 'Streaming', to: '/api/streaming'},
              {label: 'GitHub', href: 'https://github.com/airframesio'},
            ],
          },
          {
            title: 'Community',
            items: [
              {label: 'Discord', href: 'https://discord.gg/airframes'},
              {label: 'Forum', href: 'https://community.airframes.io'},
              {label: 'Blog', href: 'https://blog.airframes.io'},
              {label: 'Shop', href: 'https://shop.airframes.io'},
            ],
          },
        ],
        copyright: `Run with and for the people who feed it. © ${new Date().getFullYear()} Airframes.io`,
      },
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
      },
    }),
};

module.exports = config;
