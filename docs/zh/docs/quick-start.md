---
title: 快速上手
description: 5 分钟快速上手指南，创建你的第一个 AutoX AI Agent。
---

# ⚡ 快速上手

这份 5 分钟指南将带你创建 AutoX 中的第一个 AI Agent。

## 准备工作
- AutoX 已安装并运行
- 至少有一个 AI 提供商的 API 密钥（OpenAI、Anthropic 或兼容接口）

## 第 1 步：配置 AI 提供商
1. 打开 AutoX，导航到**设置 → AI 提供商**
2. 点击**添加提供商**
3. 填写 API 详情：名称、提供商（OpenAI/Anthropic/自定义）、API 密钥、模型
4. 点击**测试连接**验证
5. 点击**保存**

## 第 2 步：创建第一个 Agent
1. 在侧边栏导航到**Agent**
2. 点击**新建 Agent**
3. 配置你的 Agent：

```yaml
名称: 代码助手
角色: 高级软件工程师
模型: gpt-4o
系统提示词: 你是一位资深软件工程师。
工具:
  - filesystem
  - shell
  - databases
```

4. 点击**创建 Agent**

## 第 3 步：开始对话
1. 点击刚创建的 Agent
2. 输入消息："写一个读取所有 CSV 文件并合并的 Python 脚本"
3. 观察 Agent 推理、编写代码并执行！

## 第 4 步：探索 MCP 服务器
AutoX 预置了 5 个内置 MCP 服务器：

| 服务器 | 描述 |
|--------|------|
| **filesystem** | 文件操作（读、写、列表、删除） |
| **process** | 进程管理（启动、停止、监控） |
| **databases** | 数据库查询（SQL 执行） |
| **sh** | Shell 命令 |
| **embedding** | 向量嵌入与搜索 |

## 第 5 步：构建知识库
1. 前往**知识库**
2. 创建新集合
3. 上传文档（PDF、Markdown、TXT 等）
4. 等待本地嵌入处理完成
5. 在任意 Agent 对话中启用知识库

## 下一步做什么？
- [了解 MCP 协议](/zh/features/mcp-protocol)
- [探索多 Agent 工作流](/zh/features/agent-orchestration)
- [下载更多 MCP 服务器](https://github.com/modelcontextprotocol/servers)
