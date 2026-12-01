---
layout: page
title: Download AutoX
description: Build AutoX from source for Windows Desktop, Web Server, or Linux Server. Open source under Apache 2.0 License.
---

# 📥 Get AutoX

AutoX is distributed as **source code**. Choose your platform below and follow the build instructions.

> ℹ️ **Pre-built binaries** are not yet available. All deployments are built from source. See [GitHub Releases](https://github.com/auto-future/AutoX/releases) for future pre-compiled packages.

## 🪟 Windows Desktop (Recommended)

Build a native Windows desktop application using Wails v2.

### Prerequisites

| Tool | Version | Check |
|------|---------|-------|
| **Go** | 1.26+ | `go version` |
| **Node.js** | 18+ | `node --version` |
| **Wails CLI** | v2.10.2 | `wails version` |

Install Wails CLI:
```powershell
go install github.com/wailsapp/wails/v2/cmd/wails@v2.10.2
```

### Build Steps

```powershell
# 1. Clone the repository
git clone https://github.com/auto-future/AutoX.git
cd AutoX

# 2. Enter backend directory
cd go-server

# 3. Build desktop app (includes frontend assets)
.\build-desktop.ps1

# 4. Run
cd desktop\build\bin
.\AutoX.exe
```

### Output

| File | Size | Location |
|------|------|----------|
| `AutoX.exe` | ~31 MB | `go-server/desktop/build/bin/` |

Data directory: `%APPDATA%\auto-code-manager` (auto-created on first launch)

## 🌐 Web Server

Deploy AutoX as a web service accessible from any browser.

### Prerequisites

| Tool | Version |
|------|---------|
| **Go** | 1.26+ |
| **Node.js** | 18+ |

### Build Steps

```powershell
# 1. Clone the repository
git clone https://github.com/auto-future/AutoX.git
cd AutoX

# 2. Build frontend
cd frontend
npm install
npm run build

# 3. Build and run backend
cd ../go-server
go run . -port 3200
```

Open **`http://localhost:3200`** in your browser.

## 🐧 Linux Server

Cross-compile and deploy AutoX server on Linux.

### Build Steps

```bash
# 1. Clone the repository
git clone https://github.com/auto-future/AutoX.git
cd AutoX

# 2. Build frontend
cd frontend && npm install && npm run build

# 3. Cross-compile backend for Linux
cd ../go-server
GOOS=linux GOARCH=amd64 go build -o acm-server -ldflags "-s -w" .

# 4. Upload to server and run
scp acm-server root@your-server:/opt/acm/
ssh root@your-server
cd /opt/acm && chmod +x acm-server
./acm-server -port 3200
```

> 💡 Cross-compilation can also be done from Windows or macOS.

## 📋 Repository

| Item | Link |
|------|------|
| **Source Code** | [github.com/auto-future/AutoX](https://github.com/auto-future/AutoX) |
| **License** | Apache 2.0 |
| **Current Version** | 2.0.0-desktop |

## ⚙️ Configure AI Provider

After launching AutoX, go to **Settings → AI Config** to add your AI provider:

| Field | Example |
|-------|---------|
| Name | DeepSeek |
| API URL | `https://api.deepseek.com/v1` |
| API Key | `sk-xxxxxxxx` |
| Model | `deepseek-chat` |

Or use environment variables:

```bash
OPENAI_API_KEY=sk-xxx
OPENAI_API_BASE=https://api.deepseek.com/v1
OPENAI_MODEL=deepseek-chat
```