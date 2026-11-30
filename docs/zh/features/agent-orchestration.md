---
title: AI Agent 编排
description: AutoX Agent 编排系统 — 创建、管理和协调多个 AI Agent 协同工作。
---

# 🧠 AI Agent 编排

AutoX 的 Agent 编排系统让你能够创建、管理和协调多个 AI Agent 协同工作。

## Agent 架构
每个 Agent 是一个独立的 AI 工作单元，包含：系统提示词（角色与行为）、AI 模型（OpenAI / Anthropic / 自定义）、通过 MCP 获取工具（文件系统、Shell、数据库等）、记忆（对话历史，支持搜索）。

## 创建 Agent

### 通过界面
1. 在仪表盘中点击**新建 Agent**
2. 填写配置表单
3. 从可用的 MCP 服务器中选择工具
4. 保存并开始对话

### 通过配置文件
```yaml
agents:
  - name: "代码审查员"
    role: "资深代码审查专家"
    model: "gpt-4o"
    system_prompt: |
      你是一位资深代码审查专家。分析代码时关注：
      - 安全漏洞
      - 性能问题
      - 最佳实践违规
      - 可读性改进
    tools:
      - filesystem
      - shell
    temperature: 0.3
    max_tokens: 4096
```

## 多 Agent 工作流

### 串行管道
[Agent A: 分析] → [Agent B: 实现] → [Agent C: 审查]

### 并行处理
编排器同时委派给多个工作 Agent，分别处理前端、后端和数据库任务。

### 层次化委派
管理 Agent 协调工作 Agent，每个工作 Agent 处理特定子任务。

## Agent 通信
Agent 通过共享消息总线进行通信：
1. 任务委派：一个 Agent 将任务分配给另一个 Agent
2. 上下文共享：Agent 分享其工作中的相关上下文
3. 结果聚合：多个 Agent 的结果被合并

## 最佳实践

### 推荐 ✅
- 给每个 Agent 一个清晰、聚焦的职责
- 使用具体的系统提示词并包含示例
- 将工具访问限制在所需范围内
- 在多 Agent 工作流之前单独测试每个 Agent

### 避免 ❌
- 不要给 Agent 超过其需要的工具
- 不要使用过长的系统提示词（减少上下文窗口）
- 不要忽略 Agent 链中的错误处理
- 不要跳过先用较小模型进行测试
