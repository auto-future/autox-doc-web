---
title: 桌面应用
description: AutoX 桌面应用 — 使用 Wails 和 Vue 3 构建的全功能桌面应用，支持 Windows、macOS、Linux。
---

# 🖥️ 桌面应用

AutoX 提供基于 Wails 和 Vue 3 构建的全功能桌面应用。

## 功能特色

### 系统托盘集成
- 最小化到托盘：让 AutoX 在后台持续运行
- 快捷操作：右键托盘图标快速执行常用任务
- 状态指示：一键查看 Agent 状态

### 键盘快捷键
| 快捷键 | 操作 |
|--------|------|
| `Ctrl+N` | 新建 Agent |
| `Ctrl+K` | 命令面板 |
| `Ctrl+,` | 设置 |
| `Ctrl+Shift+I` | 开发者工具 |
| `F11` | 全屏 |

### 开机自启
在**设置 → 常规**中启用开机自启，登录时自动启动 AutoX。

### 进程监控
所有 Agent 进程均被自动监控：
- 每 10 秒执行健康检查
- 崩溃后自动恢复
- 每个 Agent 可配置资源限制

## 开发模式
```bash
git clone https://github.com/auto-future/AutoX.git
cd AutoX/frontend && npm install && npm run dev
cd ../go-server/desktop
wails dev    # 热重载模式
wails build  # 生产构建
```

## 配置文件

| 平台 | 路径 |
|------|------|
| Windows | `%APPDATA%\AutoX\config.yml` |
| macOS | `~/Library/Application Support/AutoX/config.yml` |
| Linux | `~/.config/AutoX/config.yml` |

```yaml
server:
  port: 8099
  host: localhost

mcp_servers:
  - name: filesystem
    enabled: true
  - name: process
    enabled: true
  - name: databases
    enabled: true
  - name: sh
    enabled: true
  - name: embedding
    enabled: true

embedding:
  model: all-MiniLM-L6-v2
  storage: ./data/embeddings
```
