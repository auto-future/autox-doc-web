---
title: 快速上手
description: 5 分钟快速上手指南，启动 AutoX 并开始你的第一个 AI 驱动任务。
---

# ⚡ 快速上手

这份 5 分钟指南将帮助你启动 AutoX 并开始第一个 AI 驱动的开发任务。

## 准备工作

- AutoX 已[安装](/zh/docs/installation)并运行
- 至少有一个 AI 提供商的 API 密钥（OpenAI、DeepSeek 或任何兼容 OpenAI 接口的服务）

## 第 1 步：配置 AI 提供商

1. 启动 AutoX
2. 导航到**设置 → AI 配置**
3. 点击**添加**，填写提供商信息：

| 字段 | 示例 |
|------|------|
| 名称 | DeepSeek |
| API 地址 | `https://api.deepseek.com/v1` |
| API Key | `sk-xxxxxxxx` |
| 模型 | `deepseek-chat` |

4. 点击**保存**

> 💡 也可以通过环境变量 `OPENAI_API_KEY`、`OPENAI_API_BASE`、`OPENAI_MODEL` 兜底配置。

## 第 2 步：打开工作区

1. 在 AutoX 界面中，导航到**工作区**
2. 打开一个本地项目目录——AutoX 将展示文件树
3. 你可以浏览文件、高亮阅读代码，并使用内置的 Monaco Editor 编辑代码

## 第 3 步：开始 AI Agent 对话

1. 导航到**对话**或 **Agent** 区域
2. 输入一个任务让 AI Agent 执行。例如：
   - `"帮我梳理这个项目的代码结构"`
   - `"给登录函数加上异常处理"`
   - `"为用户服务模块写单元测试"`

3. Agent 会在 ReAct 决策循环中自主思考、读取需要的文件、编写代码并汇报结果。

## 第 4 步：探索核心模块

AutoX 提供丰富的开发工具集：

| 模块 | 能力描述 |
|------|--------|
| 🤖 **AI Agent 对话** | 发起对话、分配任务、查看 SSE 流式响应 |
| 📁 **工作区** | 浏览和编辑项目文件（Monaco Editor） |
| 🔍 **代码检索** | 对代码块、对话历史、变更记录进行语义搜索 |
| 🗄️ **数据库** | 连接并管理 MySQL、PostgreSQL、SQLite、达梦等 |
| 🖥️ **服务器 & SSH** | 管理服务器并打开 Web SSH 终端 |
| 🔌 **MCP Server** | 接入外部 MCP 工具，扩展 Agent 能力 |
| ⚙️ **进程管理** | 监控和管理本地/远程进程 |
| 📝 **变更追踪** | 追踪代码变更，支持 diff 对比 |
| 🧩 **Skills 技能** | 自定义 AI 技能，打造个性化工作流 |

## 第 5 步：体验多任务调度

AutoX 的一大亮点是智能任务调度。尝试同时发送多个任务：

```
任务 ①："帮我重构项目 A 的登录模块"
任务 ②："给项目 B 加一个支付功能"
任务 ③："把项目 A 的登录接口加上单元测试"
```

AutoX 会自动：
- **并行**运行任务 ①（项目 A）和任务 ②（项目 B）
- 将任务 ③ **排队**到任务 ① 后面（同项目，避免冲突）
- 任务 ① 完成后自动启动任务 ③，并继承上下文

## 下一步做什么？

- [了解智能体架构](/zh/docs/getting-started#-智能体架构)
- [探索 MCP 协议](/zh/features/mcp-protocol)
- [桌面应用指南](/zh/docs/desktop-app)
- [访问 GitHub 仓库](https://github.com/auto-future/AutoX)
