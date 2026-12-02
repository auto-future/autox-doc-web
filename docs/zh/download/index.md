---
layout: page
title: 下载 AutoX
description: 下载 AutoX 预编译安装包，支持 Windows 和 Linux。选择你的操作系统和 CPU 架构。
---

# 📥 下载 AutoX

选择你的产品类型、操作系统和 CPU 架构，下载最新版 AutoX。

> 🎉 **当前版本：v1.0.0** — 发布于 2026-11-30 | [更新日志](https://github.com/auto-future/AutoX/releases/tag/v1.0.0)

---

## 🖥️ 桌面端

带完整图形界面的原生桌面应用。目前支持 Windows。

| 操作系统 | 架构 | 下载 | 大小 |
|---|:---:|---|---|
| 🪟 **Windows** | **amd64**（x86_64） | [AutoX-desktop-windows-amd64-1.0.0.exe](https://github.com/auto-future/AutoX/releases/download/v1.0.0/AutoX-desktop-windows-amd64-1.0.0.exe) | ~31 MB |

::: tip 💡 下载后直接运行
无需安装，直接运行 `.exe` 文件即可。数据存储在 `%APPDATA%\auto-code-manager` 目录。

详细安装说明请参阅 [安装指南](/zh/docs/installation)。
:::

---

## 🖧 服务端

用于生产环境部署的无头服务端。支持 Windows 和 Linux。

| 操作系统 | 架构 | 下载 | 大小 |
|---|:---:|---|---|
| 🪟 **Windows** | **amd64**（x86_64） | [AutoX-server-windows-amd64.zip](https://github.com/auto-future/AutoX/releases/download/v1.0.0/AutoX-server-windows-amd64.zip) | ~10 MB |
| 🐧 **Linux** | **amd64**（x86_64） | [AutoX-server-linux-amd64.tar.gz](https://github.com/auto-future/AutoX/releases/download/v1.0.0/AutoX-server-linux-amd64.tar.gz) | ~10 MB |
| 🐧 **Linux** | **arm64**（aarch64） | [AutoX-server-linux-arm64.tar.gz](https://github.com/auto-future/AutoX/releases/download/v1.0.0/AutoX-server-linux-arm64.tar.gz) | ~9.5 MB |

### 服务端使用方法

**Windows：**
```powershell
# 解压后运行：
.\acm-server.exe -port 3200
```

**Linux：**
```bash
# 解压并运行：
tar -xzf AutoX-server-linux-amd64.tar.gz
chmod +x acm-server
./acm-server -port 3200
```

启动后在浏览器访问 **`http://localhost:3200`**。

::: tip ⚙️ 配置
在 Web 界面中通过 **设置 → AI 配置** 添加 AI 提供商，或通过环境变量兜底：

```bash
# AI 提供商（可选，也可在界面中配置）
OPENAI_API_KEY=sk-xxx
OPENAI_API_BASE=https://api.deepseek.com/v1
OPENAI_MODEL=deepseek-chat
```
:::

---

## 🔨 从源码构建

如果你想从源码构建，请参阅 [安装指南](/zh/docs/installation) 各平台的构建说明。

| 资源 | 链接 |
|------|------|
| **源码仓库** | [github.com/auto-future/AutoX](https://github.com/auto-future/AutoX) |
| **许可证** | Apache 2.0 |
| **所有版本** | [GitHub Releases](https://github.com/auto-future/AutoX/releases) |
