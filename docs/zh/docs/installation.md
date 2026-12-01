---
title: 安装指南
description: 在 Windows、Web、Linux 上安装和部署 AutoX 的详细指南。
---

# 📥 安装指南

AutoX 支持三种部署形态：**Windows 桌面端**、**Web 服务端**和 **Linux 服务端**。

## Windows 桌面端（推荐）

使用 Wails v2 构建原生 Windows 桌面应用。

### 环境要求

- **Go** 1.26+（[下载](https://go.dev/dl/)）
- **Node.js** 18+（[下载](https://nodejs.org/)）
- **Wails CLI** v2.10.2

安装 Wails CLI：
```powershell
go install github.com/wailsapp/wails/v2/cmd/wails@v2.10.2
```

### 构建

```powershell
# 克隆仓库
git clone https://github.com/auto-future/AutoX.git
cd AutoX/go-server

# 构建桌面端（包含前端资源）
.\build-desktop.ps1

# 运行
cd desktop\build\bin
.\AutoX.exe
```

**产物路径**：`go-server/desktop/build/bin/AutoX.exe`（约 31MB，单文件双击即运行）

**数据目录**：`%APPDATA%\auto-code-manager`（首次启动自动创建）

## Web 服务端

将 AutoX 部署为 Web 服务，通过浏览器访问。

### 环境要求

- **Go** 1.26+
- **Node.js** 18+

### 构建与运行

```powershell
# 克隆仓库
git clone https://github.com/auto-future/AutoX.git
cd AutoX

# 构建前端
cd frontend
npm install
npm run build

# 构建并运行后端
cd ../go-server
go run . -port 3200
```

浏览器访问 **`http://localhost:3200`**。

## Linux 服务端

交叉编译 AutoX 服务端并部署到 Linux 服务器。

### 构建与部署

```bash
# 克隆仓库
git clone https://github.com/auto-future/AutoX.git
cd AutoX

# 构建前端
cd frontend && npm install && npm run build

# 交叉编译后端（Linux）
cd ../go-server
GOOS=linux GOARCH=amd64 go build -o acm-server -ldflags "-s -w" .

# 上传至服务器并运行
scp acm-server root@your-server:/opt/acm/
ssh root@your-server
cd /opt/acm && chmod +x acm-server
./acm-server -port 3200
```

## 验证安装

启动 AutoX 后，你应该看到：
1. AutoX 主界面，包含 AI 智能体对话功能
2. 工作区管理，可管理本地项目
3. 可在设置中配置 AI 提供商

## 配置 AI 提供商

首次启动后，在「设置 → AI 配置」中添加：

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

## 问题排查

### PowerShell 执行策略

如果 `build-desktop.ps1` 被阻止：
```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

### 端口冲突

AutoX Web 服务端默认使用端口 `3200`。如果其他应用占用了该端口，可指定其他端口：

```powershell
go run . -port 8080
```