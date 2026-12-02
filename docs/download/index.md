---
layout: page
title: Download AutoX
description: Download AutoX pre-built binaries for Windows and Linux. Choose your operating system and CPU architecture.
---

# 📥 Download AutoX

Choose your product, operating system, and CPU architecture to download the latest version of AutoX.

> 🎉 **Current Version: v1.0.0** — Released on 2026-11-30 | [Release Notes](https://github.com/auto-future/AutoX/releases/tag/v1.0.0)

---

## 🖥️ Desktop App

Native desktop application with full GUI. Available for Windows.

| OS | Architecture | Download | Size |
|---|:---:|---|---|
| 🪟 **Windows** | **amd64** (x86_64) | [AutoX-desktop-windows-amd64-1.0.0.exe](https://github.com/auto-future/AutoX/releases/download/v1.0.0/AutoX-desktop-windows-amd64-1.0.0.exe) | ~31 MB |

::: tip 💡 After Download
Run the `.exe` file directly — no installation required. Data is stored in `%APPDATA%\auto-code-manager`.

See [Installation Guide](/docs/installation) for detailed setup instructions.
:::

---

## 🖧 Server

Headless server for production deployment. Supports Windows and Linux.

| OS | Architecture | Download | Size |
|---|:---:|---|---|
| 🪟 **Windows** | **amd64** (x86_64) | [AutoX-server-windows-amd64.zip](https://github.com/auto-future/AutoX/releases/download/v1.0.0/AutoX-server-windows-amd64.zip) | ~10 MB |
| 🐧 **Linux** | **amd64** (x86_64) | [AutoX-server-linux-amd64.tar.gz](https://github.com/auto-future/AutoX/releases/download/v1.0.0/AutoX-server-linux-amd64.tar.gz) | ~10 MB |
| 🐧 **Linux** | **arm64** (aarch64) | [AutoX-server-linux-arm64.tar.gz](https://github.com/auto-future/AutoX/releases/download/v1.0.0/AutoX-server-linux-arm64.tar.gz) | ~9.5 MB |

### Server Usage

**Windows:**
```powershell
# Extract the zip, then run:
.\acm-server.exe -port 3200
```

**Linux:**
```bash
# Extract and run:
tar -xzf AutoX-server-linux-amd64.tar.gz
chmod +x acm-server
./acm-server -port 3200
```

Open **`http://localhost:3200`** in your browser after starting the server.

::: tip ⚙️ Configuration
Configure your AI provider via **Settings → AI Config** in the web UI, or set environment variables:

```bash
# AI Provider (optional, can also be configured in UI)
OPENAI_API_KEY=sk-xxx
OPENAI_API_BASE=https://api.deepseek.com/v1
OPENAI_MODEL=deepseek-chat
```
:::

---

## 🔨 Build from Source

Prefer building from source? See the [Installation Guide](/docs/installation) for instructions on building for your platform.

| Resource | Link |
|------|------|
| **Source Code** | [github.com/auto-future/AutoX](https://github.com/auto-future/AutoX) |
| **License** | Apache 2.0 |
| **All Releases** | [GitHub Releases](https://github.com/auto-future/AutoX/releases) |
