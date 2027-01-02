---
layout: home

title: AutoX - AI 自动化平台
hero:
  name: "AutoX"
  text: "一句话，全搞定"
  tagline: "用自然语言说需求 —— 运维交给它，数据问它。开源、本地优先、桌面原生。"
  image:
    src: /logo.svg
    alt: AutoX Logo
  actions:
    - theme: brand
      text: 免费开始使用
      link: /zh/docs/getting-started
    - theme: alt
      text: 下载 v4.0.0
      link: /zh/download/
    - theme: alt
      text: ⭐ Star on GitHub
      link: https://github.com/auto-future/AutoX

features:
  - icon: 🛠️
    title: 一句话运维
    details: 用一句话描述要做什么 —— 部署、重启、扩容、回滚、健康检查。AutoX 自动规划步骤、执行命令，并回报结果。
    link: /zh/features/process-management

  - icon: 🗄️
    title: 一句话数据库查询
    details: 用大白话问数据库。AutoX 自动生成 SQL、校验安全性、执行查询，并把结果解释清楚 —— 不用记语法。
    link: /zh/features/mcp-protocol

  - icon: 🔌
    title: MCP 协议 — 全面支持
    details: 完整的 Model Context Protocol 实现。连接文件系统、数据库、进程和 Shell 工具。可扩展任何 MCP 兼容的服务器。
    link: /zh/features/mcp-protocol

  - icon: 🖥️
    title: 桌面应用 — Windows、macOS、Linux
    details: 使用 Wails + Vue 3 构建的原生桌面体验。一键安装，零云端依赖。所有数据留在本地。
    link: /zh/docs/desktop-app

  - icon: 🖱️
    title: 操控电脑 — 鼠标与键盘
    details: "AutoX 可以直接操控你的桌面 — 移动与点击鼠标、滚动滚轮、输入文字，并截屏确认结果。"
    link: /zh/features/

  - icon: 👁️
    title: 识别屏幕 — 多模态视觉
    details: "截取屏幕并交给视觉模型理解。复合工具把「鼠标操作 + 截屏 + 识别」合成一步完成。"
    link: /zh/features/

  - icon: 🔒
    title: 隐私优先架构
    details: SQLite 本地存储、本地嵌入服务、无遥测。你的 API 密钥、文档和数据永远不会离开你的机器。
    link: /zh/features/

  - icon: ⚡
    title: TOON 输出格式 — 更省 Token、运行更快
    details: v3.0.0 引入 Token-Oriented Object Notation（TOON）输出格式；v4.0.0 新增操控电脑与识别屏幕能力。极简、省 Token 的协议，显著降低提示词 Token 消耗，让 Agent 执行更快。
    link: /zh/features/
---

<div class="home-content">

## 💡 两句话，两种超能力

<div class="highlight-grid">

<div class="highlight-card">
<div class="highlight-icon">🛠️</div>
<h3>一句话运维</h3>
<p class="highlight-desc">说一句要做什么，AutoX 变成可校验、可执行、可追溯的运维操作。</p>
<div class="highlight-code">
<div class="code-line">“重启 10.0.0.12 上的订单服务，然后告诉我健不健康。”</div>
<div class="code-line">“把支付服务回滚到上一个版本。”</div>
<div class="code-line">“哪些机器磁盘使用率超过 85%？”</div>
</div>
<ul class="highlight-points">
<li>多步骤执行，关键操作需确认</li>
<li>健康检查与自动恢复</li>
<li>每条命令全程审计留痕</li>
</ul>
</div>

<div class="highlight-card">
<div class="highlight-icon">🗄️</div>
<h3>一句话数据库查询</h3>
<p class="highlight-desc">像问同事一样问数据库，AutoX 负责写 SQL、检查、执行。</p>
<div class="highlight-code">
<div class="code-line">“看看上周每天的活跃用户数。”</div>
<div class="code-line">“过去 7 天增长最快的表是哪几张？”</div>
<div class="code-line">“找出卡在 pending 状态超过 2 小时的订单。”</div>
</div>
<ul class="highlight-points">
<li>自然语言 → 安全只读 SQL</li>
<li>理解表结构，自动对齐字段</li>
<li>查询结果用人话解释</li>
</ul>
</div>

</div>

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
<li>REST API 支持无头自动化</li>
<li>自带模型与自定义端点</li>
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
/* ---------- Hero：从超大汉块收敛为紧凑横幅 ---------- */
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

/* 让 features 紧贴 hero，整页读起来是一个整体 */
.VPHome .VPHomeFeatures {
  padding-top: 8px;
  padding-bottom: 8px;
}

.VPHome .VPFeature {
  padding: 20px;
}

/* ---------- 正文 ---------- */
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

/* ---------- 两大亮点 ---------- */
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

/* ---------- 为什么选择 ---------- */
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

/* ---------- 响应式 ---------- */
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