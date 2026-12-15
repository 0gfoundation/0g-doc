import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// Vercel sets VERCEL_ENV to 'production' only for the production environment;
// preview/staging/custom envs get a different value, and it's unset locally.
// Use this to gate analytics so they only fire from the live site.
const isProd = process.env.VERCEL_ENV === 'production';

// The approved one-line description of 0G. Used for llms.txt, llms-full.txt and
// site metadata so every machine-readable surface says the same thing.
const SITE_ONE_LINER =
  '0G is the frontier superintelligence lab solving AI privacy, safety, verifiability, and sovereignty. It combines private compute and encrypted storage in one stack where AI work, from inference to agent actions, is verified and audited.';

const config: Config = {
  title: '0G Documentation',
  tagline: 'The Next Generation Web3 Infrastructure',
  favicon: 'img/favicon.svg',

  url: 'https://docs.0gfoundation.ai',
  baseUrl: '/',

  // Build-time values exposed to the client. The Turnstile site key is public
  // (it ships in the page) and must match a widget whose hostnames include
  // docs.0gfoundation.ai. Set TURNSTILE_SITE_KEY in Vercel; the fallback is Cloudflare's
  // always-pass test key for local development only.
  customFields: {
    turnstileSiteKey: process.env.TURNSTILE_SITE_KEY ?? '1x00000000000000000000AA',
  },
  organizationName: '0G Labs',
  projectName: '0g-docs',

  trailingSlash: false,
  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  stylesheets: [
    {
      href: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/css/all.min.css',
      type: 'text/css',
    },
    {
      href: 'https://cdn.jsdelivr.net/npm/katex@0.13.24/dist/katex.min.css',
      type: 'text/css',
      integrity: 'sha384-odtC+0UGzzFL/6PNoE8rX/SPcQDXBJ+uRepguP4QkPCm2LBxH3FA3y+fKSiJ+AmM',
      crossorigin: 'anonymous',
    },
  ],
  clientModules: [
    // GA4 search-term tracking (no-op outside production, where gtag is absent)
    require.resolve('./src/clientModules/searchAnalytics.ts'),
  ],
  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: '/',
          remarkPlugins: [remarkMath],
          rehypePlugins: [rehypeKatex],
          // Visible "Last updated" from git, a freshness signal AI search engines use.
          showLastUpdateTime: true,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
        ...(isProd
          ? {
              gtag: {
                trackingID: 'G-2GB2FSF7Q7',
                anonymizeIP: true,
              },
            }
          : {}),
        sitemap: {
          // lastmod from git commit dates; changefreq and priority are ignored by Google.
          lastmod: 'date' as const,
          changefreq: null,
          priority: null,
          ignorePatterns: ['/search', '/search/**', '/archive', '/archive/**'],
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        language: ["en"],
        // Keep English stop words ("get", "how", "to", ...) in the index.
        // Without this, a search like "get 0g" can never match the
        // "How to Get 0G Token" page: "get" is stripped at index time, so
        // the query only matches pages whose prose contains "getting"/"gets",
        // and those fill the result limit before the fallback query runs.
        removeDefaultStopWordFilter: ["en"],
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
        searchBarPosition: 'right',
        docsRouteBasePath: "/",
        searchResultLimits: 8,
        searchResultContextMaxLength: 50,
        hideSearchBarWithNoSearchContext: false,
      },
    ],
    // Add security headers plugin
    require.resolve('./src/plugins/security-headers-plugin'),
    // AI-facing outputs (https://llmstxt.org/): llms.txt generated from the sidebar,
    // llms-full.txt and per-page .md files from docusaurus-plugin-llms (wrapped so it
    // runs first), Source lines in llms-full.txt, and rel="alternate" markdown links.
    [
      require.resolve('./src/plugins/llms-txt-plugin'),
      {
        title: '0G Documentation',
        description: SITE_ONE_LINER,
        rootContent: [
          'This is the index of the technical documentation for 0G at https://docs.0gfoundation.ai, following the llmstxt.org standard. Sections mirror the site navigation. Every link points at the markdown version of a page; append .md to any docs URL to get that page as markdown, and use https://docs.0gfoundation.ai/llms-full.txt for the whole corpus in one file.',
          '',
          'Not here: what 0G is as a project and company is at https://0g.ai/llms.txt; the builder-focused overview, tools and funding are at https://build.0g.ai/llms.txt; how to buy, bridge or withdraw the 0G token is at https://get.0g.ai/llms.txt.',
        ].join('\n'),
        optionalLinks: [
          { title: 'Full documentation corpus', url: 'https://docs.0gfoundation.ai/llms-full.txt', description: 'Every page in one markdown file with a Source line per page.' },
          { title: '0G project and company', url: 'https://0g.ai/llms.txt', description: 'What 0G is, who builds it, products, press and key links.' },
          { title: '0G Builder Hub', url: 'https://build.0g.ai/llms.txt', description: 'Builder-focused overview of the stack, tools, tutorials and funding.' },
          { title: 'Get 0G', url: 'https://get.0g.ai/llms.txt', description: 'How and where to buy, bridge or withdraw the 0G token.' },
        ],
        llms: {
          generateLLMsTxt: false,
          generateLLMsFullTxt: true,
          generateMarkdownFiles: true,
          addMdExtension: true,
          docsDir: 'docs',
          // archive/**: retired offerings stay out of llms-full.txt and the .md twins.
          ignoreFiles: ['src/**', 'archive/**'],
          title: '0G Documentation',
          description: SITE_ONE_LINER,
          fullRootContent:
            'This file contains the full text of every page on https://docs.0gfoundation.ai in one document, following the llmstxt.org standard. Each page starts with a heading and a Source line with its markdown URL. For a sectioned index of pages use https://docs.0gfoundation.ai/llms.txt; append .md to any docs URL for that single page as markdown.',
          llmsFullTxtFilename: 'llms-full.txt',
          excludeImports: true,
          removeDuplicateHeadings: true,
          rewriteImageUrls: true,
          pathTransformation: { ignorePaths: ['docs'] },
        },
      },
    ],
  ],

  headTags: [
    // Clarity user-session tracking — production only.
    ...(isProd
      ? [
          {
            tagName: 'script',
            attributes: {},
            innerHTML: `
        (function(c,l,a,r,i,t,y){
          c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
          t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
          y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
        })(window, document, "clarity", "script", "tr0w896qhb");
      `,
          },
        ]
      : []),
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: '0G Labs',
        url: 'https://0g.ai',
        logo: 'https://docs.0gfoundation.ai/img/0G-Logo-Light.svg',
        sameAs: [
          'https://x.com/0g_labs',
          'https://github.com/0gfoundation',
          'https://discord.gg/0glabs',
          'https://t.me/zgcommunity',
        ],
        description: `${SITE_ONE_LINER} The native token ticker is 0G.`,
      }),
    },
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: '0G Documentation',
        url: 'https://docs.0gfoundation.ai',
        publisher: {
          '@type': 'Organization',
          name: '0G Labs',
        },
      }),
    },
  ],

  themeConfig: {
    // Light is the default for every visitor; dark stays available from the header switch.
    colorMode: { defaultMode: 'light', respectPrefersColorScheme: false },
    metadata: [
      { name: 'twitter:site', content: '@0G_labs' },
      { name: 'twitter:creator', content: '@0G_labs' },
      { property: 'og:image', content: 'https://docs.0gfoundation.ai/img/og-image.png' },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: '0G Documentation' },
    ],
    navbar: {
      title: 'Foundation',
      logo: {
        alt: '0G Logo',
        src: 'img/0G-Foundation-Logo-Light.svg',
        srcDark: 'img/0G-Foundation-Logo-Dark.svg',
      },
      items: [
        // Second-row tabs. Each one opens its own sidebar (see sidebars.ts).
        { type: 'docSidebar', sidebarId: 'build', label: 'Build', position: 'left', className: 'nav-tab' },
        { type: 'docSidebar', sidebarId: 'chain', label: '0G Chain', position: 'left', className: 'nav-tab' },
        { type: 'docSidebar', sidebarId: 'nodes', label: 'Run a Node', position: 'left', className: 'nav-tab' },
        { type: 'docSidebar', sidebarId: 'resources', label: 'Resources', position: 'left', className: 'nav-tab' },
        {
          type: 'search',
          position: 'right',
        },
        {
          href: 'https://github.com/0gfoundation',
          position: 'right',
          className: 'header-github-link',
          'aria-label': 'GitHub repository',
        },
        {
          href: 'https://x.com/0g_labs',
          position: 'right',
          className: 'header-twitter-link',
          'aria-label': 'Twitter profile',
        },
        {
          href: 'https://build.0g.ai',
          label: 'Builder Hub',
          position: 'right',
          className: 'header-cta-link',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            { label: 'Build on 0G', to: '/developer-hub/building-on-0g/introduction' },
            { label: '0G Chain', to: '/developer-hub/mainnet/mainnet-overview' },
            { label: 'Run a Node', to: '/run-a-node/overview' },
          ],
        },
        {
          title: 'Network',
          items: [
            { label: 'ChainScan', href: 'https://chainscan.0g.ai' },
            { label: 'StorageScan', href: 'https://storagescan.0g.ai' },
            { label: 'Builder Hub', href: 'https://build.0g.ai' },
          ],
        },
        {
          title: 'Community',
          items: [
            { label: 'Discord', href: 'https://discord.gg/0glabs' },
            { label: 'Telegram', href: 'https://t.me/zgcommunity' },
            { label: 'X (Twitter)', href: 'https://x.com/0g_labs' },
            { label: 'GitHub', href: 'https://github.com/0gfoundation' },
          ],
        },
        {
          title: 'More',
          items: [
            { label: '0G Foundation', href: 'https://0gfoundation.ai' },
            { label: '0G Labs', href: 'https://0g.ai' },
            { label: 'Blog', href: 'https://0g.ai/blog' },
          ],
        },
      ],
      logo: {
        alt: '0G Labs Logo',
        src: 'img/0G-Logo-Dark.svg',
        href: 'https://0g.ai',
      },
      copyright: `Copyright © ${new Date().getFullYear()} 0G Labs, Built with Docusaurus.`,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
