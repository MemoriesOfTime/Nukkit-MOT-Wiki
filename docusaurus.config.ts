import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import prismLight from './src/utils/prismLight';
import prismDark from './src/utils/prismDark';
import {languageRedirects} from './src/redirects';

// 首绘前完成语言跳转，省掉「先加载英文首页、hydration 后再整页跳转」的一轮。
// 只跳英文首页 '/'；语言首页仅写会话标记，每会话一次。
const homepagePaths = ['/', ...Object.values(languageRedirects)];
const languageRedirectScript = `(function () {
  var path = location.pathname;
  if (${JSON.stringify(homepagePaths)}.indexOf(path) === -1) return;
  try {
    if (sessionStorage.getItem('notFirstOpen') === 'true') return;
    sessionStorage.setItem('notFirstOpen', 'true');
  } catch (e) {}
  if (path !== '/') return;
  var lang = navigator.language || '';
  var map = ${JSON.stringify(languageRedirects)};
  for (var key in map) {
    if (lang.indexOf(key) === 0) {
      location.replace(map[key]);
      return;
    }
  }
})();`;

const config: Config = {
  title: 'Nukkit-MOT',
  tagline: 'A Minecraft server with multiple versions, built-in AI entities, and extensive plugin compatibility.',
  favicon: 'images/favicon-4daa08d1.png',

  // Set the production url of your site here
  url: 'https://www.nukkit-mot.com',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'MemoriesOfTime', // Usually your GitHub org/user name.
  projectName: 'Nukkit-MOT-Wiki', // Usually your repo name.

  onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'zh', 'ru'],// https://zh.wikipedia.org/wiki/ISO_639-1%E4%BB%A3%E7%A0%81%E5%88%97%E8%A1%A8
    localeConfigs: {
      en: {
        label: 'English',
        htmlLang: 'en-US',
      },
      zh: {
        label: '简体中文',
        htmlLang: 'zh-CN',
      },
      ru: {
        label: 'Русский',
        htmlLang: 'ru-RU',
      },
    },
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/MemoriesOfTime/Nukkit-MOT-Wiki/tree/master/',
          editLocalizedFiles: true
        },
        blog: false,
        gtag: {
          trackingID: 'G-R952KXK2JY',
          anonymizeIP: true,
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },
  themes: ['@docusaurus/theme-mermaid'],

  scripts: [
    // AdSense 暂时关闭（减少第三方脚本对首屏性能的影响），恢复时取消下方注释即可
    // {
    //   src: 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5055484352057693',
    //   async: true,
    //   crossorigin: 'anonymous',
    // },
  ],

  // 预连接第三方域名，减少首次请求的 DNS/TLS 握手延迟
  headTags: [
    // 仅生产构建注入：dev 服务器的 locale 没有路径前缀，跳转会 404
    ...(process.env.NODE_ENV === 'production'
      ? [{tagName: 'script', attributes: {}, innerHTML: languageRedirectScript}]
      : []),
    // JS 可用标记：首绘前给 <html> 加 .js，供 CSS 做 JS 门控（如首页滚动入场）
    {tagName: 'script', attributes: {}, innerHTML: `document.documentElement.classList.add('js');`},
    {tagName: 'link', attributes: {rel: 'preconnect', href: 'https://giscus.app'}},
    {tagName: 'link', attributes: {rel: 'preconnect', href: 'https://www.googletagmanager.com'}},
    {tagName: 'link', attributes: {rel: 'preconnect', href: 'https://gh-info-api.nkmot.com'}},
  ],

  themeConfig: {
    // 三态切换：跟随系统（实时响应系统亮暗变化、不持久化）→ 浅色 → 暗黑，循环
    colorMode: {
      defaultMode: 'light',
      respectPrefersColorScheme: true,
    },
    // Replace with your project's social card
    image: 'images/banner.png',
    metadata: [
      {
        name: 'keywords',
        content: 'Nukkit-MOT, Nukkit, Minecraft Bedrock server, Minecraft Bedrock Edition server, Bedrock dedicated server, Nukkit plugin development, Nukkit API, Minecraft server configuration, multi-version Minecraft server, NetEase Minecraft server, 我的世界基岩版服务器, 基岩版开服, Nukkit 插件开发, 我的世界网易版服务器',
      },
    ],
    navbar: {
      title: 'Nukkit-MOT',
      logo: {
        alt: 'Memories Of Time Logo',
        src: 'images/logo-bcc30d3c.webp',
        width: 32,
        height: 32,
      },
      items: [
        {
          to: '/activity',
          position: 'right',
          label: 'Activity',
        },
        {
          to: '/sponsor',
          position: 'right',
          label: 'Sponsor',
        },
        {
          type: 'localeDropdown',
          position: 'right',
          // queryString: '?lang=en' //TODO: This configuration does not get the locale. 此配置暂时无法获取 locale
        }
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {
              label: 'Overview',
              to: '/docs/intro',
            },
            {
              label: 'Start from Scratch',
              to: '/docs/user-guide/starting_from_scratch',
            },
            {
              label: 'Server Config',
              to: '/docs/user-guide/server-config/server-properties',
            },
            {
              label: 'Plugin Dev',
              to: '/docs/developer-guide/tutorial-basics/frist_java_plugin',
            },
          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'Discord',
              href: 'https://discord.gg/pJjQDQC',
            },
            {
              label: 'QQ Group',
              href: 'https://qm.qq.com/q/FKyS4IT9As',
            }
          ],
        },
        {
          title: 'More',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/MemoriesOfTime/Nukkit-MOT',
            },
            {
              label: 'Plugins',
              href: 'https://plugins.nukkit-mot.com/',
            },
            {
              label: 'Forums',
              href: 'https://bbs.nukkit-mot.com/',
            },
            {
              label: 'Sponsor',
              to: '/sponsor',
            },
          ],
        },
      ],
      copyright: `<a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">京ICP备2024044839号-17</a><br/>Copyright © ${new Date().getFullYear()} <a href="https://mot.dev/" target="_blank" rel="noopener noreferrer">Memories Of Time</a>`,
    },
    docs: {
      sidebar: {
        hideable: true,
        //autoCollapseCategories: true,
      },
    },
    prism: {
      additionalLanguages: ['java', 'yaml', 'json', 'log', 'ini'],
      magicComments: [
        {
          className: 'theme-code-block-highlighted-line',
          line: 'highlight-next-line',
          block: {start: 'highlight-start', end: 'highlight-end'},
        },
        {
          className: 'code-block-error-line',
          line: 'This will error',
        },
      ],
      theme: prismLight,
      darkTheme: prismDark,
    },
    mermaid: {
      theme: { light: 'neutral', dark: 'dark' },
    },
    algolia: {
      // The application ID provided by Algolia
      appId: '5X0VFG8RCG',

      // Public API key: it is safe to commit it
      apiKey: '4fcf7e81c052c0dab7ac1710b228c6ce',

      indexName: 'nukkit-mot',

      // Optional: see doc section below
      contextualSearch: true,

      // Optional: Specify domains where the navigation should occur through window.location instead on history.push. Useful when our Algolia config crawls multiple documentation sites and we want to navigate with window.location.href to them.
      externalUrlRegex: 'nukkit-mot\\.com|www\\.nukkit-mot\\.com',

      // Optional: Replace parts of the item URLs from Algolia. Useful when using the same search index for multiple deployments using a different baseUrl. You can use regexp or string in the `from` param. For example: localhost:3000 vs myCompany.com/docs
      replaceSearchResultPathname: {
        from: '/docs/', // or as RegExp: /\/docs\//
        to: '/',
      },

      // Optional: Algolia search parameters
      searchParameters: {},

      // Optional: path for search page that enabled by default (`false` to disable it)
      searchPagePath: 'search',
    },
  } satisfies Preset.ThemeConfig,
  plugins: [
    // 本地 TS 插件需指向具体文件，目录形式（index.ts）无法被 Node require.resolve 解析
    './src/plugins/github-activity/index.ts',
    [
      '@docusaurus/plugin-ideal-image',
      {
        quality: 70,
        max: 1030, // max resized image's size.
        min: 640, // min resized image's size. if original is lower, use that size.
        steps: 2, // the max number of images generated between min and max (inclusive)
        disableInDev: false,
      },
    ],
  ]
};

export default config;
