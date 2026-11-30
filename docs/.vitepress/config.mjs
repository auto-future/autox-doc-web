import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'AutoX - AI Automation Platform',
  description: 'AutoX is a local-first, open-source AI automation platform. Build, deploy, and manage AI agents with MCP protocol support. Desktop app for Windows, macOS, Linux.',
  lang: 'en-US',
  
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }],
    ['link', { rel: 'canonical', href: 'https://autox.io' }],
    ['meta', { name: 'theme-color', content: '#6366f1' }],
    ['meta', { name: 'robots', content: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1' }],
    ['meta', { name: 'author', content: 'AutoX Team' }],
    ['meta', { name: 'keywords', content: 'AutoX, AI automation, AI agent, MCP protocol, Model Context Protocol, AI platform, desktop automation, RAG, knowledge base, open source AI, local AI, AI orchestration, process management' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:url', content: 'https://autox.io' }],
    ['meta', { property: 'og:title', content: 'AutoX - AI-Powered Automation Platform' }],
    ['meta', { property: 'og:description', content: 'Open source, local-first AI automation platform. Build and deploy AI agents with MCP protocol support on your desktop.' }],
    ['meta', { property: 'og:image', content: 'https://autox.io/og-image.png' }],
    ['meta', { property: 'og:site_name', content: 'AutoX' }],
    ['meta', { property: 'og:locale', content: 'en_US' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:url', content: 'https://autox.io' }],
    ['meta', { name: 'twitter:title', content: 'AutoX - AI-Powered Automation Platform' }],
    ['meta', { name: 'twitter:description', content: 'Open source, local-first AI automation platform. Build and deploy AI agents with MCP protocol support.' }],
    ['meta', { name: 'twitter:image', content: 'https://autox.io/og-image.png' }],
    ['script', { type: 'application/ld+json' }, JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      'name': 'AutoX',
      'url': 'https://autox.io',
      'description': 'Open source, local-first AI automation platform with MCP protocol support',
      'potentialAction': {
        '@type': 'SearchAction',
        'target': { '@type': 'EntryPoint', 'urlTemplate': 'https://autox.io/search?q={search_term_string}' },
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
      'url': 'https://autox.io',
      'softwareVersion': '1.0.0',
      'author': { '@type': 'Organization', 'name': 'AutoX Contributors' }
    })]
  ],

  sitemap: { hostname: 'https://autox.io', lastmodDateOnly: false },

  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'AutoX',
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Features', link: '/features/' },
      { text: 'Documentation', items: [
          { text: 'Getting Started', link: '/docs/getting-started' },
          { text: 'Installation', link: '/docs/installation' },
          { text: 'Quick Start', link: '/docs/quick-start' },
          { text: 'MCP Servers', link: '/docs/mcp-servers' },
          { text: 'Desktop App', link: '/docs/desktop-app' },
      ]},
      { text: 'Download', link: '/download/' },
      { text: 'Contact', link: '/contact' },
      { text: 'v1.0.0', items: [
          { text: 'GitHub', link: 'https://github.com/auto-future/AutoX' },
          { text: 'Release Notes', link: 'https://github.com/auto-future/AutoX/releases' },
      ]}
    ],
    sidebar: {
      '/docs/': [{ text: 'Documentation', items: [
        { text: 'Getting Started', link: '/docs/getting-started' },
        { text: 'Installation', link: '/docs/installation' },
        { text: 'Quick Start', link: '/docs/quick-start' },
        { text: 'MCP Servers', link: '/docs/mcp-servers' },
        { text: 'Desktop App', link: '/docs/desktop-app' },
      ]}],
      '/features/': [{ text: 'Features', items: [
        { text: 'Overview', link: '/features/' },
        { text: 'AI Agent Orchestration', link: '/features/agent-orchestration' },
        { text: 'MCP Protocol', link: '/features/mcp-protocol' },
        { text: 'Process Management', link: '/features/process-management' },
        { text: 'Knowledge Base & RAG', link: '/features/knowledge-base' },
      ]}],
    },
    socialLinks: [{ icon: 'github', link: 'https://github.com/auto-future/AutoX' }],
    footer: { message: 'Released under the MIT License.', copyright: 'Copyright © 2025 AutoX Contributors' },
    search: { provider: 'local', options: { detailedView: true } },
    editLink: { pattern: 'https://github.com/auto-future/autox-doc-web/edit/main/docs/:path', text: 'Edit this page on GitHub' },
    lastUpdated: { text: 'Last updated', formatOptions: { dateStyle: 'long', timeStyle: 'short' } },
  },
  markdown: { theme: { light: 'github-light', dark: 'github-dark' } },
})
