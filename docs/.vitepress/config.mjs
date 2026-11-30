import { defineConfig } from 'vitepress'

// ============================================================
// Shared head configuration (SEO meta tags for both languages)
// ============================================================
const sharedHead = [
  ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }],
  ['meta', { name: 'theme-color', content: '#6366f1' }],
  ['meta', { name: 'robots', content: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1' }],
  ['meta', { name: 'author', content: 'AutoX Team' }],
  ['meta', { name: 'keywords', content: 'AutoX, AI automation, AI agent, MCP protocol, Model Context Protocol, AI platform, desktop automation, RAG, knowledge base, open source AI, local AI, AI orchestration, process management' }],
  ['meta', { property: 'og:type', content: 'website' }],
  ['meta', { property: 'og:url', content: 'https://auto-future.github.io/autox-doc-web' }],
  ['meta', { property: 'og:image', content: 'https://auto-future.github.io/autox-doc-web/og-image.png' }],
  ['meta', { property: 'og:site_name', content: 'AutoX' }],
  ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
  ['meta', { name: 'twitter:url', content: 'https://auto-future.github.io/autox-doc-web' }],
  ['meta', { name: 'twitter:image', content: 'https://auto-future.github.io/autox-doc-web/og-image.png' }],
  // hreflang tags for multilingual SEO
  ['link', { rel: 'alternate', hreflang: 'en', href: 'https://auto-future.github.io/autox-doc-web/' }],
  ['link', { rel: 'alternate', hreflang: 'zh-CN', href: 'https://auto-future.github.io/autox-doc-web/zh/' }],
  ['link', { rel: 'alternate', hreflang: 'x-default', href: 'https://auto-future.github.io/autox-doc-web/' }],
  // Structured data
  ['script', { type: 'application/ld+json' }, JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    'name': 'AutoX',
    'url': 'https://auto-future.github.io/autox-doc-web',
    'description': 'Open source, local-first AI automation platform with MCP protocol support',
    'potentialAction': {
      '@type': 'SearchAction',
      'target': { '@type': 'EntryPoint', 'urlTemplate': 'https://auto-future.github.io/autox-doc-web/search?q={search_term_string}' },
      'query-input': 'required name=search_term_string'
    }
  })],
  ['script', { type: 'application/ld+json' }, JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    'name': 'AutoX',
    'applicationCategory': 'DeveloperApplication',
    'operatingSystem': 'Windows, macOS, Linux',
    'offers': { '@type': 'Offer', 'price': '0', 'priceCurrency': 'USD' },
    'description': 'Local-first AI automation platform with MCP protocol support',
    'url': 'https://auto-future.github.io/autox-doc-web',
    'softwareVersion': '1.0.0',
    'author': { '@type': 'Organization', 'name': 'AutoX Contributors' }
  })]
]

// ============================================================
// English navigation & sidebar
// ============================================================
const enNav = [
  { text: 'Home', link: '/' },
  { text: 'Features', link: '/features/' },
  {
    text: 'Documentation',
    items: [
      { text: 'Getting Started', link: '/docs/getting-started' },
      { text: 'Installation', link: '/docs/installation' },
      { text: 'Quick Start', link: '/docs/quick-start' },
      { text: 'MCP Servers', link: '/docs/mcp-servers' },
      { text: 'Desktop App', link: '/docs/desktop-app' },
    ]
  },
  { text: 'Download', link: '/download/' },
  { text: 'Contact', link: '/contact' },
  {
    text: 'v1.0.0',
    items: [
      { text: 'GitHub', link: 'https://github.com/auto-future/AutoX' },
      { text: 'Release Notes', link: 'https://github.com/auto-future/AutoX/releases' },
    ]
  }
]

const enSidebar = {
  '/docs/': [{
    text: 'Documentation',
    items: [
      { text: 'Getting Started', link: '/docs/getting-started' },
      { text: 'Installation', link: '/docs/installation' },
      { text: 'Quick Start', link: '/docs/quick-start' },
      { text: 'MCP Servers', link: '/docs/mcp-servers' },
      { text: 'Desktop App', link: '/docs/desktop-app' },
    ]
  }],
  '/features/': [{
    text: 'Features',
    items: [
      { text: 'Overview', link: '/features/' },
      { text: 'AI Agent Orchestration', link: '/features/agent-orchestration' },
      { text: 'MCP Protocol', link: '/features/mcp-protocol' },
      { text: 'Process Management', link: '/features/process-management' },
      { text: 'Knowledge Base & RAG', link: '/features/knowledge-base' },
    ]
  }]
}

// ============================================================
// Chinese navigation & sidebar
// ============================================================
const zhNav = [
  { text: '首页', link: '/zh/' },
  { text: '功能特�?, link: '/zh/features/' },
  {
    text: '文档',
    items: [
      { text: '快速入�?, link: '/zh/docs/getting-started' },
      { text: '安装指南', link: '/zh/docs/installation' },
      { text: '快速上�?, link: '/zh/docs/quick-start' },
      { text: 'MCP 服务�?, link: '/zh/docs/mcp-servers' },
      { text: '桌面应用', link: '/zh/docs/desktop-app' },
    ]
  },
  { text: '下载', link: '/zh/download/' },
  { text: '联系我们', link: '/zh/contact' },
  {
    text: 'v1.0.0',
    items: [
      { text: 'GitHub', link: 'https://github.com/auto-future/AutoX' },
      { text: '更新日志', link: 'https://github.com/auto-future/AutoX/releases' },
    ]
  }
]

const zhSidebar = {
  '/zh/docs/': [{
    text: '文档',
    items: [
      { text: '快速入�?, link: '/zh/docs/getting-started' },
      { text: '安装指南', link: '/zh/docs/installation' },
      { text: '快速上�?, link: '/zh/docs/quick-start' },
      { text: 'MCP 服务�?, link: '/zh/docs/mcp-servers' },
      { text: '桌面应用', link: '/zh/docs/desktop-app' },
    ]
  }],
  '/zh/features/': [{
    text: '功能特�?,
    items: [
      { text: '概览', link: '/zh/features/' },
      { text: 'AI Agent 编排', link: '/zh/features/agent-orchestration' },
      { text: 'MCP 协议', link: '/zh/features/mcp-protocol' },
      { text: '进程管理', link: '/zh/features/process-management' },
      { text: '知识�?& RAG', link: '/zh/features/knowledge-base' },
    ]
  }]
}

// ============================================================
// VitePress config with i18n
// ============================================================
export default defineConfig({
  // Root locale (English) - content in docs/ root
  locales: {
    root: {
      label: 'English',
      lang: 'en-US',
      title: 'AutoX - AI Automation Platform',
      description: 'AutoX is a local-first, open-source AI automation platform. Build, deploy, and manage AI agents with MCP protocol support. Desktop app for Windows, macOS, Linux.',
      themeConfig: {
        logo: '/logo.svg',
        siteTitle: 'AutoX',
        nav: enNav,
        sidebar: enSidebar,
        socialLinks: [{ icon: 'github', link: 'https://github.com/auto-future/AutoX' }],
        footer: {
          message: 'Released under the MIT License.',
          copyright: 'Copyright © 2025 AutoX Contributors'
        },
        search: { provider: 'local', options: { detailedView: true } },
        editLink: {
          pattern: 'https://github.com/auto-future/autox-doc-web/edit/main/docs/:path',
          text: 'Edit this page on GitHub'
        },
        lastUpdated: { text: 'Last updated', formatOptions: { dateStyle: 'long', timeStyle: 'short' } },
      }
    },
    zh: {
      label: '简体中�?,
      lang: 'zh-CN',
      title: 'AutoX - AI 自动化平�?,
      description: 'AutoX 是一个本地优先、开源的 AI 自动化平台。支�?MCP 协议，可在桌面端构建、部署和管理 AI Agent。支�?Windows、macOS、Linux�?,
      themeConfig: {
        logo: '/logo.svg',
        siteTitle: 'AutoX',
        nav: zhNav,
        sidebar: zhSidebar,
        socialLinks: [{ icon: 'github', link: 'https://github.com/auto-future/AutoX' }],
        footer: {
          message: '基于 MIT 许可证发布�?,
          copyright: 'Copyright © 2025 AutoX 贡献�?
        },
        search: { provider: 'local', options: { detailedView: true } },
        editLink: {
          pattern: 'https://github.com/auto-future/autox-doc-web/edit/main/docs/:path',
          text: '�?GitHub 上编辑此�?
        },
        lastUpdated: { text: '最后更�?, formatOptions: { dateStyle: 'long', timeStyle: 'short' } },
      }
    }
  },

  // Shared head across both locales
  head: [
    ...sharedHead,
    ['meta', { property: 'og:title', content: 'AutoX - AI-Powered Automation Platform' }],
    ['meta', { property: 'og:description', content: 'Open source, local-first AI automation platform. Build and deploy AI agents with MCP protocol support on your desktop.' }],
    ['meta', { property: 'og:locale', content: 'en_US' }],
    ['meta', { name: 'twitter:title', content: 'AutoX - AI-Powered Automation Platform' }],
    ['meta', { name: 'twitter:description', content: 'Open source, local-first AI automation platform. Build and deploy AI agents with MCP protocol support.' }],
  ],

  sitemap: { hostname: 'https://auto-future.github.io/autox-doc-web', lastmodDateOnly: false },

  markdown: { theme: { light: 'github-light', dark: 'github-dark' } },

  cleanUrls: true,
})
