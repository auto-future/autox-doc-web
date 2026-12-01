---
title: 桌面应用
description: AutoX 桌面应用 — 使用 Wails v2 和 Vue 3 构建的原生 Windows 桌面应用。
---

# 🖥️ 桌面应用

AutoX 提供使用 **Wails v2** 和 **Vue 3** 构建的原生 Windows 桌面应用。

## 技术架构

桌面应用通过 Wails 运行时将 Go 后端和 Vue 3 前端嵌入到单个可执行文件中。

| 组件 | 技术选型 |
|------|---------|
| 前端 | Vue 3 + TypeScript + Vite + Ant Design Vue |
| 后端 | Go 1.26+（嵌入式） |
| 桌面运行时 | Wails v2 |
| 数据库 | SQLite（嵌入式，零依赖） |
| 代码编辑器 | Monaco Editor |
| 终端模拟 | XTerm.js |

## 构建与运行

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

**产物路径**：`go-server/desktop/build/bin/AutoX.exe`（约 31MB）

## 数据目录

AutoX 的配置和数据存储在：

| 平台 | 路径 |
|------|------|
| Windows | `%APPDATA%\auto-code-manager` |

该目录在**首次启动时自动创建**。

## 开发模式

使用热重载进行开发：

```bash
# 终端 1：前端开发服务器
cd frontend
npm install
npm run dev

# 终端 2：Wails 开发模式
cd go-server/desktop
wails dev
```

## 配置

### AI 提供商
通过**设置 → AI 配置**界面配置，或通过环境变量：

```bash
OPENAI_API_KEY=sk-xxx
OPENAI_API_BASE=https://api.deepseek.com/v1
OPENAI_MODEL=deepseek-chat
```

### 服务端口（Web 模式）
在 Web 服务端模式下，默认端口为 `3200`：

```powershell
go run . -port 3200
```

## 平台支持

| 平台 | 状态 | 说明 |
|------|------|------|
| Windows 10/11 | ✅ 已支持 | 原生 Wails 桌面应用 |
| Linux 服务器 | ✅ 已支持 | 交叉编译 Go 二进制文件 |
| Web 浏览器 | ✅ 已支持 | Web 服务端模式 |
| macOS 桌面端 | ❌ 暂不支持 | 欢迎贡献 |
