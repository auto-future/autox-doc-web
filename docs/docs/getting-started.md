# Getting Started

Welcome to AutoX! This guide will help you understand what AutoX is and how to get started.

## What is AutoX?

AutoX is an **AI-powered autonomous code management platform** designed for developers. It deeply integrates Agent capabilities into the code development and DevOps workflow. The project features a decoupled frontend/backend architecture and supports three deployment modes: **Windows Desktop** (Wails), **Web**, and **Linux Server**.

## Core Features

### 🚀 Multi-Task Parallel Scheduling

AutoX intelligently schedules multiple AI tasks — different projects run in parallel, same-project tasks are automatically queued to avoid file conflicts.

| Capability | Description |
|-----------|-------------|
| 🔄 **Multi-Project Parallelism** | Tasks for different projects run simultaneously without interference |
| 🧠 **LLM-Powered Evaluation** | AI automatically analyzes whether a new task conflicts with running tasks |
| 🚦 **Conflict-Avoidance Queuing** | Same-project tasks are automatically queued to prevent file conflicts |
| 🔗 **Auto Dependency Resolution** | Queued tasks start automatically when their dependencies complete |
| 📝 **Context Passing** | Evaluation summaries are injected into new tasks for immediate context awareness |

### 🛠️ Full-Stack Development Capabilities

| Module | Description |
|--------|-------------|
| 🤖 **AI Agent Chat** | ReAct decision loop, Function Calling tool invocation, SSE streaming output, with automatic context archival |
| 📁 **Workspace Management** | Local project directory browsing, file read/write, code editing (Monaco Editor), semantic search |
| 🔍 **Code Semantic Search** | BGE vector model powered multi-dimensional search across code blocks, chat history, and change records |
| 🗄️ **Database Management** | Visual management of MySQL, PostgreSQL, SQLite, Dameng, and more |
| 🖥️ **Server & SSH** | Server asset management, Web SSH terminal, remote command execution with history tracking |
| 🔌 **MCP Server** | Integrate with the Model Context Protocol ecosystem to extend AI tool capabilities |
| ⚙️ **Process Management** | Local and remote process monitoring, start/stop, and log tracing |
| 📝 **Change Tracking** | Auto-record code changes (add/modify/delete) with diff comparison and rollback support |
| 🧩 **Skills** | Define custom AI Skills to build personalized intelligent workflows |
| 📊 **Logging & Audit** | Full execution log recording, tool usage statistics, and anomaly analysis |

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Frontend                             │
│  Vue 3 · TypeScript · Vite · Ant Design Vue · Pinia · G6   │
│        Monaco Editor · XTerm.js · Mermaid                   │
└──────────────────────────┬──────────────────────────────────┘
                           │ HTTP / WebSocket
┌──────────────────────────▼──────────────────────────────────┐
│                        Backend (Go)                          │
│  net/http · SQLite · WebSocket · SSH · BGE Embedding        │
│        MCP SDK · Wails Runtime (Desktop Mode)               │
└─────────────────────────────────────────────────────────────┘
```

| Layer | Technology |
|-------|-----------|
| Frontend Framework | Vue 3 + Vite |
| UI Components | Ant Design Vue 4 |
| Code Editor | Monaco Editor |
| Terminal | XTerm.js |
| Backend | Go 1.26+ |
| Database | SQLite (embedded) |
| Desktop | Wails v2 |
| Vector Search | BGE (multilingual-e5-small / bge-m3) |
| Protocol | MCP (Model Context Protocol) |

## 🧠 Agent Architecture

The core of AutoX is a **general-purpose autonomous agent** that adopts the ReAct (Reasoning + Acting) decision loop. It achieves model-agnostic tool invocation through Markdown Step code blocks.

| Design Point | Implementation | Advantage |
|--------------|----------------|-----------|
| Tool Invocation | Markdown ` ```step ` JSON blocks | Model-agnostic, debuggable, extensible |
| Loop Control | LLM self-decision + `finish_task` termination | No hardcoded round limits |
| Error Handling | Parse error feedback + LLM self-correction | No need for perfect model output |
| Context Management | Pre-request 4-level compression + semantic retrieval | Supports 100+ round conversations |
| Memory Retrieval | Vector semantic search + multi-scope isolation | Precise historical recall |
| Async Waiting | `wait_for` + mailbox mechanism | Avoids polling overhead |

## Next Steps

- [Install AutoX](/docs/installation) on your machine
- Follow the [Quick Start](/docs/quick-start) guide
- Learn about [MCP Servers](/docs/mcp-servers)
- Explore [Features](/features/)
