---
layout: page
title: 下载 AutoX
description: 下载 AutoX AI 自动化平台，支持 Windows、macOS 和 Linux。基于 MIT 许可证免费开源。
---
<script setup>
import { ref } from 'vue'
const platform = ref('windows')
const downloads = {
  windows: [
    { name: 'AutoX 安装程序 (Installer)', file: 'AutoX_Setup_1.0.0.exe', size: '~45 MB', type: '推荐' },
    { name: 'AutoX 便携版', file: 'AutoX_portable_1.0.0.zip', size: '~40 MB', type: '便携版' },
  ],
  macos: [
    { name: 'AutoX for macOS (DMG)', file: 'AutoX_1.0.0.dmg', size: '~50 MB', type: '即将推出' },
  ],
  linux: [
    { name: 'AutoX AppImage', file: 'AutoX_1.0.0.AppImage', size: '~48 MB', type: '即将推出' },
    { name: 'AutoX DEB 包', file: 'AutoX_1.0.0.deb', size: '~45 MB', type: '即将推出' },
  ],
}
</script>

# 📥 下载 AutoX

选择你的平台下载最新版 AutoX。

<div class="platform-tabs">
  <button :class="{ active: platform === 'windows' }" @click="platform = 'windows'">🪟 Windows</button>
  <button :class="{ active: platform === 'macos' }" @click="platform = 'macos'">🍎 macOS</button>
  <button :class="{ active: platform === 'linux' }" @click="platform = 'linux'">🐧 Linux</button>
</div>

<div class="download-list">
  <div v-for="item in downloads[platform]" :key="item.file" class="download-item">
    <div class="download-info">
      <h3>{{ item.name }}</h3>
      <span class="badge" :class="item.type === '推荐' ? 'recommended' : item.type === '即将推出' ? 'coming' : 'alt'">{{ item.type }}</span>
      <p>文件: <code>{{ item.file }}</code> · 大小: {{ item.size }}</p>
    </div>
    <a v-if="item.type !== '即将推出'" :href="`https://github.com/auto-future/AutoX/releases/download/v1.0.0/${item.file}`" class="download-btn" target="_blank">下载</a>
    <button v-else class="download-btn disabled" disabled>即将推出</button>
  </div>
</div>

## 📦 更新日志 — v1.0.0

发布日期：2025-12-01

### 🎉 亮点
- **桌面应用**：基于 Wails 的原生 Windows 应用
- **5 个 MCP 服务器**：文件系统、进程管理、数据库、Shell、嵌入向量
- **Agent 编排**：多 Agent 协同，对话历史
- **知识库**：本地 RAG，向量嵌入
- **进程管理**：自动恢复，健康检查

## 🖥️ 系统要求

| | 最低配置 | 推荐配置 |
|---|---------|----------|
| **操作系统** | Windows 10+ | Windows 11 |
| **内存** | 4GB RAM | 8GB+ RAM |
| **存储空间** | 500MB | 2GB+ |

## 📖 安装指南

查看[安装指南](/zh/docs/installation)获取详细说明。

## 📋 所有版本

访问 [GitHub Releases 页面](https://github.com/auto-future/AutoX/releases) 查看所有版本。

<style>
.platform-tabs { display: flex; gap: 12px; margin: 24px 0; flex-wrap: wrap; }
.platform-tabs button { padding: 10px 24px; border: 2px solid var(--vp-c-divider); border-radius: 8px; background: var(--vp-c-bg-soft); color: var(--vp-c-text-1); cursor: pointer; font-size: 16px; font-weight: 600; }
.platform-tabs button:hover { border-color: var(--vp-c-brand); }
.platform-tabs button.active { background: var(--vp-c-brand); color: var(--vp-c-white); border-color: var(--vp-c-brand); }
.download-list { display: flex; flex-direction: column; gap: 16px; margin: 24px 0; }
.download-item { display: flex; justify-content: space-between; align-items: center; padding: 20px; border: 1px solid var(--vp-c-divider); border-radius: 12px; background: var(--vp-c-bg-soft); flex-wrap: wrap; gap: 12px; }
.download-info h3 { margin: 0 0 8px 0; font-size: 18px; }
.download-info p { margin: 4px 0 0 0; color: var(--vp-c-text-2); font-size: 14px; }
.badge { display: inline-block; padding: 2px 10px; border-radius: 12px; font-size: 12px; font-weight: 600; margin-bottom: 4px; }
.badge.recommended { background: #22c55e20; color: #22c55e; }
.badge.alt { background: var(--vp-c-brand-light); color: var(--vp-c-brand); }
.badge.coming { background: #f59e0b20; color: #f59e0b; }
.download-btn { padding: 10px 28px; background: var(--vp-c-brand); color: var(--vp-c-white); border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 15px; border: none; cursor: pointer; }
.download-btn.disabled { background: var(--vp-c-divider); color: var(--vp-c-text-3); cursor: not-allowed; }
</style>
