---
title: AutoX Features
description: Explore AutoX features — one-sentence ops, one-sentence database queries, MCP protocol, and process management.
head:
  - - meta
    - name: "keywords"
      content: "AutoX features, one-sentence ops, natural language database query, MCP protocol, process management, desktop AI"
  - - meta
    - property: "og:title"
      content: "AutoX Features — Complete AI Automation"
  - - meta
    - property: "og:description"
      content: "Full-featured AI automation platform: one-sentence ops, natural language database queries, MCP protocol."
  - - script
    - type: "application/ld+json"
    - |
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What is AutoX?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "AutoX is an open-source, local-first AI automation platform that runs on your desktop. It lets you describe operations or data questions in one sentence and then executes them using the Model Context Protocol (MCP), with built-in tools for filesystem access, database queries, process management, and more."
            }
          },
          {
            "@type": "Question",
            "name": "Does AutoX send data to the cloud?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No. AutoX is completely local-first. All data, embeddings, and processing happen on your machine. No telemetry, no cloud dependencies."
            }
          },
          {
            "@type": "Question",
            "name": "Is AutoX free?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, AutoX is free and open source under the MIT License. You can use it for personal or commercial projects without any cost."
            }
          },
          {
            "@type": "Question",
            "name": "What AI models does AutoX support?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "AutoX supports OpenAI models (GPT-4o, GPT-4, etc.), Anthropic Claude models, and any OpenAI-compatible API endpoint."
            }
          }
        ]
      }
---

# ✨ Features

AutoX is packed with powerful features for AI-powered automation. Every feature is designed with **privacy, extensibility, and developer experience** in mind.

## 🛠️ One-Sentence Ops
Describe the operation in plain language and let AutoX carry it out end to end.
- Natural Language Planning: one sentence becomes an ordered, verifiable action plan
- Guarded Execution: risky steps require confirmation, every command is audit-logged
- Health Verification: automatic post-change health checks with rollback hooks

[Learn more →](/features/process-management)

## 🗄️ One-Sentence Database Query
Ask your data in plain language — AutoX writes, validates and runs the SQL.
- Schema-Aware Generation: understands your tables, columns and relationships
- Safe by Default: read-only SQL with validation before execution
- Explained Results: query output summarized in plain language

[Learn more →](/features/mcp-protocol)

## 🔌 MCP Protocol Support
Full implementation of the Model Context Protocol for seamless tool integration.
- 5 Built-in Servers: filesystem, process, databases, sh, embedding
- Custom Server Support: Connect any MCP-compatible server
- Dual Transport: stdio for local, HTTP/SSE for remote
- Multi-Layer Security: Process isolation, workspace restrictions, audit logging

[Learn more →](/features/mcp-protocol)

## ⚙️ Enterprise Process Management
Full lifecycle management for all automation processes.
- Health Monitoring: Configurable health checks with auto-recovery
- Resource Tracking: CPU and memory monitoring per process
- Graceful Shutdown: SIGTERM with configurable timeout
- Restart Policies: Always, on-failure, never with rate limiting

[Learn more →](/features/process-management)


## 🖱️ Computer Control & Screen Recognition
AutoX can operate your computer and see what is on the screen — introduced in v4.0.0.
- Mouse Control: move, click (left/right/middle), scroll anywhere on the desktop
- Keyboard Input: type text (Unicode, Chinese supported) and press key combinations
- Screen Capture: screenshot the full screen or a region for the model to read
- Composite Tools: mouse_click_recognize / mouse_move_recognize / mouse_scroll_recognize perform action → wait → screenshot → vision recognition in one step
- Vision Loop: the model looks at the screen, decides the next action, and verifies the result — true end-to-end desktop automation

[Learn more →](/features/)

## ⚡ TOON Output Format
Token-Oriented Object Notation (TOON) — the lean, token-efficient output format introduced in v3.0.0.
- Fewer Tokens: compact notation slashes prompt-token consumption
- Faster Runs: lighter parsing overhead accelerates agent execution
- Cleaner Streaming: structured, line-oriented output that is easy to parse and debug

[Learn more →](/features/)

## 🔒 Security & Privacy
- All local — No cloud, no third-party servers
- API keys encrypted in local config
- Process isolation per MCP server
- Workspace restrictions for filesystem access
- Audit logging of all tool calls
- No telemetry — Zero data leaves your machine

## 📊 Comparison

| | AutoX | Cloud AI Platforms |
|---|-------|-------------------|
| **Data Location** | Local | Cloud servers |
| **Privacy** | Full control | Shared infrastructure |
| **Cost** | Free (MIT) | Subscription fees |
| **Offline** | Yes | No |
| **Customization** | Full source access | Limited |
| **MCP Support** | Built-in | Rare/None |