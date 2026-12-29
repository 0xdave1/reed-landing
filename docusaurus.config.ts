import type {PrismTheme} from 'prism-react-renderer';
import type {Config, ThemeConfig} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

/**
 * Prism colours are expressed as CSS custom properties so the same theme
 * adapts to light and dark mode (see src/css/tokens.css → "Code").
 */
const reedPrismTheme: PrismTheme = {
  plain: {
    color: 'var(--code-fg)',
    backgroundColor: 'transparent',
  },
  styles: [
    {types: ['comment', 'prolog', 'doctype', 'cdata'], style: {color: 'var(--code-comment)', fontStyle: 'italic'}},
    {types: ['punctuation'], style: {color: 'var(--code-punct)'}},
    {types: ['property', 'tag', 'constant', 'symbol', 'deleted'], style: {color: 'var(--code-keyword)'}},
    {types: ['boolean', 'number'], style: {color: 'var(--code-number)'}},
    {types: ['selector', 'attr-name', 'char', 'builtin', 'inserted'], style: {color: 'var(--code-string)'}},
    {types: ['string'], style: {color: 'var(--code-string)'}},
    {types: ['operator', 'entity', 'url'], style: {color: 'var(--code-punct)'}},
    {types: ['atrule', 'attr-value', 'keyword'], style: {color: 'var(--code-keyword)'}},
    {types: ['function', 'class-name'], style: {color: 'var(--code-fn)'}},
    {types: ['regex', 'important', 'variable'], style: {color: 'var(--code-number)'}},
  ],
};

const config: Config = {
  title: 'REED',
  tagline: 'Your words. Your camera. Your flow.',
  favicon: 'img/favicon.svg',

  url: 'https://reed.app',
  baseUrl: '/',

  organizationName: 'reed',
  projectName: 'reed-docs',

  onBrokenLinks: 'throw',
  markdown: {
    format: 'mdx',
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  clientModules: [require.resolve('./src/clientModules/fonts.ts')],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: '/docs',
          breadcrumbs: true,
          showLastUpdateTime: false,
          showLastUpdateAuthor: false,
        },
        blog: false,
        theme: {
          customCss: ['./src/css/tokens.css', './src/css/custom.css'],
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'developers',
        path: 'developers',
        routeBasePath: 'developers',
        sidebarPath: './sidebars.developers.ts',
        breadcrumbs: true,
        showLastUpdateTime: false,
      },
    ],
  ],

  themeConfig: {
    // Default social share card (1200 × 630) — rendered from the site's own
    // tokens, fonts and authentic frames (see developers/media.mdx).
    image: 'img/social-card.png',
    metadata: [
      {name: 'theme-color', content: '#f7f8f4', media: '(prefers-color-scheme: light)'},
      {name: 'theme-color', content: '#0e110e', media: '(prefers-color-scheme: dark)'},
      {name: 'apple-mobile-web-app-title', content: 'REED Docs'},
      {property: 'og:image:width', content: '1200'},
      {property: 'og:image:height', content: '630'},
      {property: 'og:image:alt', content: 'REED Docs — Prepare. Position. Perform.'},
    ],
    colorMode: {
      defaultMode: 'light',
      respectPrefersColorScheme: true,
      disableSwitch: false,
    },
    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: false,
      },
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 3,
    },
    navbar: {
      hideOnScroll: false,
      title: 'REED',
      logo: {
        alt: '',
        src: 'img/logo-mark.svg',
        width: 28,
        height: 28,
      },
      items: [
        {
          to: '/docs/',
          label: 'Guide',
          position: 'left',
          activeBaseRegex: '^/docs(/|$)',
        },
        {
          to: '/developers',
          label: 'Developers',
          position: 'left',
          activeBaseRegex: '^/developers(/|$)',
        },
        // Custom navbar item registered in src/theme/NavbarItem/ComponentTypes.tsx
        {type: 'custom-search', position: 'right'},
        {
          to: '/docs/getting-started/install',
          label: 'Get REED',
          position: 'right',
          className: 'navbar__cta',
          activeBaseRegex: 'never-matches',
        },
      ],
    } as unknown as ThemeConfig['navbar'],
    footer: {
      logo: {
        alt: 'REED',
        src: 'img/logo-mark.svg',
        href: '/',
        width: 30,
        height: 30,
      },
      links: [
        {
          title: 'Guide',
          items: [
            {label: 'Welcome to REED', to: '/docs/'},
            {label: 'Install & first launch', to: '/docs/getting-started/install'},
            {label: 'A tour of REED', to: '/docs/getting-started/tour'},
            {label: 'Your first take', to: '/docs/getting-started/first-take'},
          ],
        },
        {
          title: 'Studio',
          items: [
            {label: 'Teleprompter setup', to: '/docs/studio/setup'},
            {label: 'Reading Studio', to: '/docs/studio/reading-studio'},
            {label: 'Android overlay', to: '/docs/studio/android-overlay'},
            {label: 'Camera Studio', to: '/docs/studio/camera-studio'},
            {label: 'Review take', to: '/docs/studio/review'},
          ],
        },
        {
          title: 'Reference',
          items: [
            {label: 'Design reference', to: '/docs/reference/design-reference'},
            {label: 'Settings reference', to: '/docs/settings/reference'},
            {label: 'FAQ', to: '/docs/reference/faq'},
            {label: 'Glossary', to: '/docs/reference/glossary'},
          ],
        },
        {
          title: 'Developers',
          items: [
            {label: 'Overview', to: '/developers/'},
            {label: 'Architecture', to: '/developers/architecture'},
            {label: 'Design system', to: '/developers/design-system'},
            {label: 'Media & screenshots', to: '/developers/media'},
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} REED · Official documentation for REED — built from the V1 Figma reference`,
    },
    prism: {
      theme: reedPrismTheme,
      darkTheme: reedPrismTheme,
      additionalLanguages: ['bash', 'json', 'diff', 'yaml', 'tsx', 'typescript'],
    },
  } satisfies Config['themeConfig'],
};

export default config;
