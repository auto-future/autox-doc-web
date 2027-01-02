---
title: AutoX 功能特性
description: 探索 AutoX 功能 — 一句话运维、一句话数据库查询、MCP 协议和进程管理。
head:
  - - meta
    - name: "keywords"
      content: "AutoX 功能, 一句话运维, 自然语言数据库查询, MCP 协议, 进程管理, 桌面 AI"
  - - meta
    - property: "og:title"
      content: "AutoX 功能特性 — 完整的 AI 自动化"
  - - meta
    - property: "og:description"
      content: "功能齐全的 AI 自动化平台：一句话运维、自然语言数据库查询、MCP 协议。"
  - - meta
    - property: "og:locale"
      content: "zh_CN"
  - - script
    - type: "application/ld+json"
    - |
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "什么是 AutoX？",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "AutoX 是一个开源、本地优先的 AI 自动化平台，运行在你的桌面上。你可以用一句话描述运维操作或数据查询，它通过 Model Context Protocol（MCP）自动规划并执行，内置文件系统访问、数据库查询、进程管理等工具。"
            }
          },
          {
            "@type": "Question",
            "name": "AutoX 会将数据发送到云端吗？",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "不会。AutoX 完全本地优先。所有数据、嵌入向量和处理都在你的机器上进行。无遥测，无云端依赖。"
            }
          },
          {
            "@type": "Question",
            "name": "AutoX 是免费的吗？",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "是的，AutoX 基于 MIT 许可证免费开源。你可以免费用于个人或商业项目。"
            }
          },
          {
            "@type": "Question",
            "name": "AutoX 支持哪些 AI 模型？",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "AutoX 支持 OpenAI 模型（GPT-4o、GPT-4 等）、Anthropic Claude 模型以及任何兼容 OpenAI API 的端点。"
            }
          }
        ]
      }
---

# ✨ 功能特性

AutoX 拥有强大的 AI 自动化功能。每一项功能都以**隐私、可扩展性和开发者体验**为设计核心。

## 🛠️ 一句话运维
用大白话描述需求，AutoX 端到端替你执行到位。
- 自然语言规划：一句话变成有序、可校验的操作计划
- 受控执行：高风险步骤需二次确认，每条命令全程审计留痕
- 健康校验：变更后自动健康检查，内置回滚钩子

[了解更多 →](/zh/features/process-management)

## 🗄️ 一句话数据库查询
用大白话问数据 —— AutoX 负责生成、校验并执行 SQL。
- 结构感知：理解你的表、字段与关联关系
- 默认安全：只读 SQL，执行前自动校验
- 结果解释：查询结果用人话总结

[了解更多 →](/zh/features/mcp-protocol)

## 🔌 MCP 协议支持
完整实现 Model Context Protocol，实现无缝工具集成。
- 5 个内置服务器：文件系统、进程管理、数据库、Shell、嵌入向量
- 自定义服务器支持：连接任何 MCP 兼容的服务器
- 双传输模式：本地 stdio、远程 HTTP/SSE
- 多层安全：进程隔离、工作区限制、审计日志

[了解更多 →](/zh/features/mcp-protocol)

## ⚙️ 企业级进程管理
对所有自动化进程的全生命周期管理。
- 健康监控：可配置的健康检查，自动恢复
- 资源追踪：每个进程的 CPU 和内存监控
- 优雅关闭：SIGTERM 带可配置超时
- 重启策略：总是重启、失败时重启、永不重启，带频率限制

[了解更多 →](/zh/features/process-management)


## 🖱️ 操控电脑与识别屏幕
AutoX 可以操控你的电脑，并看懂屏幕上的内容 —— v4.0.0 新增能力。
- 鼠标控制：移动、点击（左/右/中键）、滚动滚轮，定位桌面任意位置
- 键盘输入：输入文本（支持中文等 Unicode）与组合快捷键
- 截屏识别：整屏或指定区域截图，交给多模态模型理解
- 复合工具：mouse_click_recognize / mouse_move_recognize / mouse_scroll_recognize 一步完成「操作 → 等待 → 截屏 → 识别」
- 视觉闭环：模型看屏幕、决定下一步动作、再确认结果，实现端到端桌面自动化

[了解更多 →](/zh/features/)

## ⚡ TOON 输出格式
Token-Oriented Object Notation（TOON）—— v3.0.0 引入的精简、省 Token 的输出格式。
- 更省 Token：紧凑的记法大幅降低提示词 Token 消耗
- 运行更快：更轻量的解析开销，加速 Agent 执行
- 流式更清晰：结构化、按行输出，易于解析与调试

[了解更多 →](/zh/features/)

## 🔒 安全与隐私
- 全本地 — 无云端，无第三方服务器
- API 密钥在本地配置中加密存储
- 每个 MCP 服务器进程隔离
- 文件系统访问的工作区限制
- 所有工具调用的审计日志
- 无遥测 — 零数据离开你的机器

## 📊 对比

| | AutoX | 云端 AI 平台 |
|---|-------|-------------------|
| **数据位置** | 本地 | 云端服务器 |
| **隐私** | 完全掌控 | 共享基础设施 |
| **费用** | 免费（MIT） | 订阅费用 |
| **离线使用** | 支持 | 不支持 |
| **定制化** | 完整源码访问 | 有限 |
| **MCP 支持** | 内置 | 极少/无 |