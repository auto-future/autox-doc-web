---
layout: home
title: AutoX - AI Automation Platform
hero:
  name: "AutoX"
  text: "Your AI Automation Platform"
  tagline: "Open source, local-first, desktop-native. Build, deploy, and orchestrate AI agents — all on your machine."
  image:
    src: /logo.svg
    alt: AutoX Logo
  actions:
    - theme: brand
      text: Get Started Free
      link: /docs/getting-started
    - theme: alt
      text: Download v1.0.0
      link: /download/
    - theme: alt
      text: ⭐ Star on GitHub
      link: https://github.com/auto-future/AutoX

features:
  - icon: 🧠
    title: AI Agent Orchestration
    details: Create multiple AI agents with specialized roles, models, and tools. Agents collaborate, delegate tasks, and share context in real time.
    link: /features/agent-orchestration
  
  - icon: 🔌
    title: MCP Protocol — Full Support
    details: Complete Model Context Protocol implementation. Connect to filesystems, databases, processes, and shell tools. Extend with any MCP-compatible server.
    link: /features/mcp-protocol
  
  - icon: 🖥️
    title: Desktop App — Windows, macOS, Linux
    details: Native desktop experience built with Wails + Vue 3. One-click installation, zero cloud dependencies. All your data stays local.
    link: /docs/desktop-app
  
  - icon: 🔒
    title: Privacy-First Architecture
    details: SQLite local storage, local embedding service, no telemetry. Your API keys, documents, and data never leave your machine.
    link: /features/
  
  - icon: 📚
    title: Knowledge Base with RAG
    details: Built-in local vector storage with retrieval-augmented generation. Upload documents, let agents answer based on your actual data.
    link: /features/knowledge-base
  
  - icon: ⚙️
    title: Enterprise Process Management
    details: Full lifecycle management with health checks, auto-recovery, and resource monitoring. Perfect for production automation workflows.
    link: /features/process-management
---

<div class="home-content">

## 🚀 Why AutoX?

<div class="why-section">

<div class="why-card">
<h3>🔐 Privacy First</h3>
<ul>
<li>All data stored locally in SQLite</li>
<li>No telemetry, no cloud dependencies</li>
<li>Your API keys stay on your machine</li>
<li>Local embedding service for documents</li>
</ul>
</div>

<div class="why-card">
<h3>🧩 Extensible by Design</h3>
<ul>
<li>MCP Protocol: Connect any compatible server</li>
<li>Plugin System: Add custom tools and integrations</li>
<li>Multi-Agent: Agents communicate and delegate tasks</li>
<li>REST API for headless automation</li>
</ul>
</div>

<div class="why-card">
<h3>🛠️ Made for Developers</h3>
<ul>
<li>Built with Go + Vue 3 + TypeScript</li>
<li>Wails desktop framework for native performance</li>
<li>5 built-in MCP servers out of the box</li>
<li>Open source under MIT License</li>
</ul>
</div>

</div>

## 🎯 Ready to Automate?

<div class="cta-section">

[Get Started in 5 Minutes →](/docs/quick-start)

</div>

</div>

<style>
.home-content {
  max-width: 960px;
  margin: 0 auto;
  padding: 0 24px;
}

.why-section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
  margin: 32px 0;
}

.why-card {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  padding: 24px;
}

.why-card h3 {
  margin-top: 0;
  font-size: 1.2em;
  color: var(--vp-c-brand);
}

.why-card ul {
  padding-left: 20px;
  margin-bottom: 0;
}

.why-card li {
  margin: 6px 0;
  color: var(--vp-c-text-2);
}

.cta-section {
  margin: 48px 0 64px 0;
  text-align: center;
}

.cta-section a {
  display: inline-block;
  padding: 14px 40px;
  background: var(--vp-c-brand);
  color: #ffffff !important;
  border-radius: 8px;
  font-size: 1.2em;
  font-weight: 600;
  text-decoration: none;
  transition: background 0.3s, opacity 0.3s;
}

.cta-section a:hover {
  background: var(--vp-c-brand-dark);
  text-decoration: none;
}
</style>