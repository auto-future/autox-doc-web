---
layout: home
title: AutoX - AI 自动化平台
hero:
  name: "AutoX"
  text: "你的 AI 自动化平台"
  tagline: "开源、本地优先、桌面原生。在你的机器上构建、部署和编排 AI Agent。"
  image:
    src: /logo.svg
    alt: AutoX Logo
  actions:
    - theme: brand
      text: 免费开始使用
      link: /zh/docs/getting-started
    - theme: alt
      text: 下载 v1.0.0
      link: /zh/download/
    - theme: alt
      text: ⭐ Star on GitHub
      link: https://github.com/auto-future/AutoX

features:
  - icon: 🧠
    title: AI Agent 编排
    details: 创建多个具有不同角色、模型和工具的 AI Agent。Agent 之间可以协作、委派任务、实时共享上下文。
    link: /zh/features/agent-orchestration
  
  - icon: 🔌
    title: MCP 协议 — 全面支持
    details: 完整的 Model Context Protocol 实现。连接文件系统、数据库、进程和 Shell 工具。可扩展任何 MCP 兼容的服务器。
    link: /zh/features/mcp-protocol
  
  - icon: 🖥️
    title: 桌面应用 — Windows、macOS、Linux
    details: 使用 Wails + Vue 3 构建的原生桌面体验。一键安装，零云端依赖。所有数据留在本地。
    link: /zh/docs/desktop-app
  
  - icon: 🔒
    title: 隐私优先架构
    details: SQLite 本地存储、本地嵌入服务、无遥测。你的 API 密钥、文档和数据永远不会离开你的机器。
    link: /zh/features/
  
  - icon: 📚
    title: 知识库与 RAG
    details: 内置本地向量存储与检索增强生成。上传文档，让 Agent 基于你的实际数据回答问题。
    link: /zh/features/knowledge-base
  
  - icon: ⚙️
    title: 企业级进程管理
    details: 全生命周期管理，支持健康检查、自动恢复和资源监控。非常适合生产自动化工作流。
    link: /zh/features/process-management
---

<div class="home-content">

## 🚀 为什么选择 AutoX？

<div class="why-section">

<div class="why-card">
<h3>🔐 隐私优先</h3>
<ul>
<li>所有数据本地存储于 SQLite</li>
<li>无遥测，无云端依赖</li>
<li>你的 API 密钥留在你的机器上</li>
<li>文档使用本地嵌入服务处理</li>
</ul>
</div>

<div class="why-card">
<h3>🧩 可扩展设计</h3>
<ul>
<li>MCP 协议：连接任何兼容的服务器</li>
<li>插件系统：添加自定义工具和集成</li>
<li>多 Agent：Agent 间通信和委派任务</li>
<li>REST API 支持无头自动化</li>
</ul>
</div>

<div class="why-card">
<h3>🛠️ 为开发者打造</h3>
<ul>
<li>基于 Go + Vue 3 + TypeScript 构建</li>
<li>Wails 桌面框架，原生性能</li>
<li>开箱即用 5 个内置 MCP 服务器</li>
<li>MIT 许可证开源</li>
</ul>
</div>

</div>

## 🎯 准备好开始自动化了吗？

<div class="cta-section">

[5 分钟快速上手 →](/zh/docs/quick-start)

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