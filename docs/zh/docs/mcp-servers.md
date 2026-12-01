---
title: MCP 服务器
description: AutoX 集成 Model Context Protocol（MCP）生态，扩展 AI Agent 工具能力。
---

# 🔌 MCP 服务器

AutoX 集成 **Model Context Protocol（MCP）** 生态，扩展 AI Agent 的工具能力边界。

## 什么是 MCP？

[Model Context Protocol](https://modelcontextprotocol.io/) 是由 Anthropic 开发的开放标准，使 AI 模型能够安全地连接外部工具和数据源。它为 AI Agent 提供了与各种服务交互的统一接口——可以理解为"AI Agent 的 USB-C"。

## AutoX 中的 MCP

AutoX 的 Go 后端内置了 **MCP SDK 支持**，允许你将外部兼容 MCP 的服务器连接到你的 Agent。这意味着你的 AI Agent 可以使用 MCP 生态系统中的任何工具。

### 架构

```
┌──────────────┐     MCP 协议         ┌──────────────────┐
│  AutoX Agent │ ◄──────────────────► │  MCP Server      │
│  (Go 后端)   │                      │  (文件系统、      │
└──────────────┘                      │   数据库、        │
                                      │   自定义工具)     │
                                      └──────────────────┘
```

## 社区 MCP 服务器

你可以将 AutoX 连接到任何兼容 MCP 的服务器。以下是一些热门的社区服务器：

| 服务器 | 描述 |
|--------|------|
| **Filesystem** | 安全的文件操作，可配置访问控制 |
| **GitHub** | 仓库管理、Issues、PR 和代码搜索 |
| **PostgreSQL / SQLite** | 数据库结构检查与查询执行 |
| **Slack** | 频道管理和消息发送 |
| **Puppeteer** | 浏览器自动化和网页抓取 |
| **Brave Search** | 网页和本地搜索能力 |

> 📚 更多服务器请访问 [github.com/modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers)

## 在 AutoX 中添加 MCP 服务器

1. 在 AutoX 中导航到**设置 → MCP**
2. 添加 MCP 服务器，填入连接信息（命令、参数、环境变量）
3. 服务器将作为可用工具出现在你的 Agent 中

## 相关资源

- [MCP 规范](https://spec.modelcontextprotocol.io/)
- [MCP 服务器仓库](https://github.com/modelcontextprotocol/servers)
- [Awesome MCP Servers](https://github.com/punkpeye/awesome-mcp-servers)
- [AutoX 功能 - MCP 协议](/zh/features/mcp-protocol)
