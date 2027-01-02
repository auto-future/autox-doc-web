---
layout: home

title: AutoX - AI Automation Platform
hero:
  name: "AutoX"
  text: "One Sentence. Everything Done."
  tagline: "Say it in plain language — AutoX handles the ops and the data. Open source, local-first, desktop-native."
  image:
    src: /logo.svg
    alt: AutoX Logo
  actions:
    - theme: brand
      text: Get Started Free
      link: /docs/getting-started
    - theme: alt
      text: Download v4.0.0
      link: /download/
    - theme: alt
      text: ⭐ Star on GitHub
      link: https://github.com/auto-future/AutoX

features:
  - icon: 🛠️
    title: One-Sentence Ops
    details: Describe the operation in one sentence — deploy, restart, scale, roll back, check health. AutoX plans the steps, runs the commands, and reports back.
    link: /features/process-management

  - icon: 🗄️
    title: One-Sentence Database Query
    details: Ask your database in plain language. AutoX writes the SQL, validates it, runs it, and explains the result — no query syntax required.
    link: /features/mcp-protocol

  - icon: 🔌
    title: MCP Protocol — Full Support
    details: Complete Model Context Protocol implementation. Connect to filesystems, databases, processes, and shell tools. Extend with any MCP-compatible server.
    link: /features/mcp-protocol

  - icon: 🖥️
    title: Desktop App — Windows, macOS, Linux
    details: Native desktop experience built with Wails + Vue 3. One-click installation, zero cloud dependencies. All your data stays local.
    link: /docs/desktop-app

  - icon: 🖱️
    title: Computer Control — Mouse & Keyboard
    details: "AutoX can drive your desktop — move and click the mouse, scroll, and type text, then verify the result by looking at the screen."
    link: /features/

  - icon: 👁️
    title: Screen Recognition — Multimodal Vision
    details: "Capture the screen and let a vision model read it. Composite tools combine a mouse action with screenshot + recognition in one step."
    link: /features/

  - icon: 🔒
    title: Privacy-First Architecture
    details: SQLite local storage, local embedding service, no telemetry. Your API keys, documents, and data never leave your machine.
    link: /features/

  - icon: ⚡
    title: TOON Format — Less Tokens, Faster Runs
    details: Token-Oriented Object Notation output in v3.0.0, plus desktop control & screen recognition in v4.0.0. Slashes prompt tokens and accelerates agent execution with a lean, token-efficient protocol.
    link: /features/
---

<div class="home-content">

## 💡 Two Sentences, Two Superpowers

<div class="highlight-grid">

<div class="highlight-card">
<div class="highlight-icon">🛠️</div>
<h3>One-Sentence Ops</h3>
<p class="highlight-desc">Describe what you want done. AutoX turns it into a verified, executed, reported operation.</p>
<div class="highlight-code">
<div class="code-line">“Restart the order service on 10.0.0.12 and tell me if it's healthy.”</div>
<div class="code-line">“Roll back the payment service to the previous release.”</div>
<div class="code-line">“Which hosts have disk usage above 85%?”</div>
</div>
<ul class="highlight-points">
<li>Multi-step execution with approval gates</li>
<li>Health checks and automatic recovery</li>
<li>Full audit trail for every command</li>
</ul>
</div>

<div class="highlight-card">
<div class="highlight-icon">🗄️</div>
<h3>One-Sentence Database Query</h3>
<p class="highlight-desc">Ask your database like you'd ask a colleague. AutoX writes, checks, and runs the SQL.</p>
<div class="highlight-code">
<div class="code-line">“Show me last week's daily active users.”</div>
<div class="code-line">“Which tables grew the most in the past 7 days?”</div>
<div class="code-line">“Find orders stuck in pending for over 2 hours.”</div>
</div>
<ul class="highlight-points">
<li>Natural language → safe, read-only SQL</li>
<li>Schema-aware: understands your tables</li>
<li>Results explained in plain English</li>
</ul>
</div>

</div>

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
<li>REST API for headless automation</li>
<li>Bring your own models and endpoints</li>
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
/* ---------- Hero: compact banner instead of oversized block ---------- */
.VPHome .VPHero {
  padding: 40px 24px 24px !important;
}

.VPHome .VPHero .container {
  max-width: 1152px;
}

.VPHome .VPHero .main {
  max-width: 620px;
}

.VPHome .VPHero .image {
  min-height: 0;
  max-width: 200px;
  max-height: 200px;
}

.VPHome .VPHero .image-container {
  width: 200px;
  height: 200px;
  transform: none;
}

.VPHome .VPHero .name,
.VPHome .VPHero .text {
  line-height: 1.2;
}

.VPHome .VPHero .tagline {
  max-width: 560px;
  line-height: 1.5;
  padding-top: 8px;
}

.VPHome .VPHero .actions {
  padding-top: 16px;
}

/* Keep features close to the hero so the page reads as one block */
.VPHome .VPHomeFeatures {
  padding-top: 8px;
  padding-bottom: 8px;
}

.VPHome .VPFeature {
  padding: 20px;
}

/* ---------- Page body ---------- */
.home-content {
  max-width: 1100px;
  margin: 0 auto;
  padding: 8px 24px 0;
}

.home-content h2 {
  margin-top: 40px;
  margin-bottom: 16px;
  border-top: none;
  padding-top: 0;
}

/* ---------- Highlight (the two superpowers) ---------- */
.highlight-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
  gap: 20px;
  margin: 8px 0 24px;
}

.highlight-card {
  position: relative;
  background: linear-gradient(160deg, var(--vp-c-bg-soft), var(--vp-c-bg));
  border: 1px solid var(--vp-c-divider);
  border-left: 4px solid var(--vp-c-brand);
  border-radius: 14px;
  padding: 22px 24px 18px;
  transition: border-color 0.25s, transform 0.25s, box-shadow 0.25s;
}

.highlight-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
}

.highlight-icon {
  font-size: 1.5em;
  line-height: 1;
  margin-bottom: 6px;
}

.highlight-card h3 {
  margin: 0 0 6px;
  font-size: 1.25em;
  color: var(--vp-c-text-1);
}

.highlight-desc {
  margin: 0 0 12px;
  color: var(--vp-c-text-2);
  font-size: 0.95em;
  line-height: 1.6;
}

.highlight-code {
  background: var(--vp-code-block-bg);
  border-radius: 8px;
  padding: 10px 12px;
  margin-bottom: 12px;
}

.code-line {
  font-family: var(--vp-font-family-mono);
  font-size: 0.82em;
  line-height: 1.7;
  color: var(--vp-c-text-2);
  white-space: normal;
}

.highlight-points {
  list-style: none;
  padding: 0;
  margin: 0;
}

.highlight-points li {
  position: relative;
  padding-left: 18px;
  margin: 5px 0;
  color: var(--vp-c-text-2);
  font-size: 0.9em;
}

.highlight-points li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: var(--vp-c-brand);
  font-weight: 700;
}

/* ---------- Why cards ---------- */
.why-section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
  margin: 8px 0 24px;
}

.why-card {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  padding: 22px;
}

.why-card h3 {
  margin-top: 0;
  font-size: 1.15em;
  color: var(--vp-c-brand);
}

.why-card ul {
  padding-left: 20px;
  margin-bottom: 0;
}

.why-card li {
  margin: 6px 0;
  font-size: 0.93em;
  color: var(--vp-c-text-2);
}

/* ---------- CTA ---------- */
.cta-section {
  margin: 32px 0 56px;
  text-align: center;
}

.cta-section a {
  display: inline-block;
  padding: 14px 40px;
  background: var(--vp-c-brand);
  color: #ffffff !important;
  border-radius: 8px;
  font-size: 1.1em;
  font-weight: 600;
  text-decoration: none;
  transition: background 0.3s, opacity 0.3s;
}

.cta-section a:hover {
  background: var(--vp-c-brand-dark);
  text-decoration: none;
}

/* ---------- Responsive ---------- */
@media (max-width: 768px) {
  .VPHome .VPHero {
    padding: 28px 20px 16px !important;
  }

  .VPHome .VPHero .image {
    max-width: 140px;
    max-height: 140px;
  }

  .VPHome .VPHero .image-container {
    width: 140px;
    height: 140px;
  }

  .highlight-grid,
  .why-section {
    grid-template-columns: 1fr;
  }

  .home-content {
    padding: 8px 16px 0;
  }
}
</style>