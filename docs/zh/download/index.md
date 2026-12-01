---
layout: page
title: 下载 AutoX
description: 从源码构建 AutoX，支持 Windows 桌面端、Web 服务端和 Linux 服务端。基于 Apache 2.0 许可证开源。
---

# 📥 获取 AutoX

AutoX 以**源码**形式分发。选择你的平台，按照构建说明进行操作。

> ℹ️ **预编译安装包暂未提供**，所有部署均从源码构建。后续预编译包请关注 [GitHub Releases](https://github.com/auto-future/AutoX/releases)。

## 🪟 Windows 桌面端（推荐）

使用 Wails v2 构建原生 Windows 桌面应用。

### 环境要求

| 工具 | 版本 | 检查命令 |
|------|------|---------|
| **Go** | 1.26+ | `go version` |
| **Node.js** | 18+ | `node --version` |
| **Wails CLI** | v2.10.2 | `wails version` |

安装 Wails CLI：
```powershell
go install github.com/wailsapp/wails/v2/cmd/wails@v2.10.2
```

### 构建步骤

```powershell
# 1. 克隆仓库
git clone https://github.com/auto-future/AutoX.git
cd AutoX

# 2. 进入后端目录
cd go-server

# 3. 构建桌面端（包含前端资源）
.\build-desktop.ps1

# 4. 运行
cd desktop\build\bin
.\AutoX.exe
```

### 构建产物

| 文件 | 大小 | 路径 |
|------|------|------|
| `AutoX.exe` | ~31 MB | `go-server/desktop/build/bin/` |

数据目录：`%APPDATA%\auto-code-manager`（首次启动自动创建）

## 🌐 Web 服务端

将 AutoX 部署为 Web 服务，通过浏览器访问。

### 环境要求

| 工具 | 版本 |
|------|------|
| **Go** | 1.26+ |
| **Node.js** | 18+ |

### 构建步骤

```powershell
# 1. 克隆仓库
git clone https://github.com/auto-future/AutoX.git
cd AutoX

# 2. 构建前端
cd frontend
npm install
npm run build

# 3. 构建并运行后端
cd ../go-server
go run . -port 3200
```

浏览器访问 **`http://localhost:3200`**。

## 🐧 Linux 服务端

交叉编译 AutoX 服务端并部署到 Linux 服务器。

### 构建步骤

```bash
# 1. 克隆仓库
git clone https://github.com/auto-future/AutoX.git
cd AutoX

# 2. 构建前端
cd frontend && npm install && npm run build

# 3. 交叉编译后端（Linux）
cd ../go-server
GOOS=linux GOARCH=amd64 go build -o acm-server -ldflags "-s -w" .

# 4. 上传至服务器并运行
scp acm-server root@your-server:/opt/acm/
ssh root@your-server
cd /opt/acm && chmod +x acm-server
./acm-server -port 3200
```

> 💡 交叉编译也可在 Windows 或 macOS 上完成。

## 📋 仓库信息

| 项目 | 链接 |
|------|------|
| **源码仓库** | [github.com/auto-future/AutoX](https://github.com/auto-future/AutoX) |
| **许可证** | Apache 2.0 |
| **当前版本** | 2.0.0-desktop |

## ⚙️ 配置 AI 提供商

启动 AutoX 后，前往「设置 → AI 配置」添加 AI 提供商：

| 字段 | 示例 |
|------|------|
| 名称 | DeepSeek |
| API 地址 | `https://api.deepseek.com/v1` |
| API Key | `sk-xxxxxxxx` |
| 模型 | `deepseek-chat` |

或通过环境变量兜底：

```bash
OPENAI_API_KEY=sk-xxx
OPENAI_API_BASE=https://api.deepseek.com/v1
OPENAI_MODEL=deepseek-chat
```