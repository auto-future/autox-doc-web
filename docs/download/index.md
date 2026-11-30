---
layout: page
title: Download AutoX
description: Download AutoX AI automation platform for Windows, macOS, and Linux. Free and open source under MIT License.
---
<script setup>
import { ref } from 'vue'
const platform = ref('windows')
const downloads = {
  windows: [
    { name: 'AutoX Setup (Installer)', file: 'AutoX_Setup_1.0.0.exe', size: '~45 MB', type: 'Recommended' },
    { name: 'AutoX Portable', file: 'AutoX_portable_1.0.0.zip', size: '~40 MB', type: 'Portable' },
  ],
  macos: [
    { name: 'AutoX for macOS (DMG)', file: 'AutoX_1.0.0.dmg', size: '~50 MB', type: 'Coming Soon' },
  ],
  linux: [
    { name: 'AutoX AppImage', file: 'AutoX_1.0.0.AppImage', size: '~48 MB', type: 'Coming Soon' },
    { name: 'AutoX DEB Package', file: 'AutoX_1.0.0.deb', size: '~45 MB', type: 'Coming Soon' },
  ],
}
</script>

# 📥 Download AutoX

Choose your platform to download the latest version of AutoX.

<div class="platform-tabs">
  <button :class="{ active: platform === 'windows' }" @click="platform = 'windows'">🪟 Windows</button>
  <button :class="{ active: platform === 'macos' }" @click="platform = 'macos'">🍎 macOS</button>
  <button :class="{ active: platform === 'linux' }" @click="platform = 'linux'">🐧 Linux</button>
</div>

<div class="download-list">
  <div v-for="item in downloads[platform]" :key="item.file" class="download-item">
    <div class="download-info">
      <h3>{{ item.name }}</h3>
      <span class="badge" :class="item.type === 'Recommended' ? 'recommended' : item.type === 'Coming Soon' ? 'coming' : 'alt'">{{ item.type }}</span>
      <p>File: <code>{{ item.file }}</code> · Size: {{ item.size }}</p>
    </div>
    <a v-if="item.type !== 'Coming Soon'" :href="`https://github.com/auto-future/AutoX/releases/download/v1.0.0/${item.file}`" class="download-btn" target="_blank">Download</a>
    <button v-else class="download-btn disabled" disabled>Coming Soon</button>
  </div>
</div>

## 📦 Release Notes — v1.0.0

Released: 2025-12-01

### 🎉 Highlights
- **Desktop App**: Native Wails application for Windows
- **5 MCP Servers**: filesystem, process, databases, sh, embedding
- **Agent Orchestration**: Multi-agent with conversation history
- **Knowledge Base**: Local RAG with vector embeddings
- **Process Management**: Auto-recovery with health checks

## 🖥️ System Requirements

| | Minimum | Recommended |
|---|---------|-------------|
| **OS** | Windows 10+ | Windows 11 |
| **Memory** | 4GB RAM | 8GB+ RAM |
| **Storage** | 500MB | 2GB+ |

## 📖 Installation Guide

See the [Installation Guide](/docs/installation) for detailed instructions.

## 📋 All Releases

Visit the [GitHub Releases page](https://github.com/auto-future/AutoX/releases) for all versions.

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
