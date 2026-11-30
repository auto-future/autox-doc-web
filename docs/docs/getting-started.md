# Getting Started

Welcome to AutoX! This guide will help you understand what AutoX is and how to get started.

## What is AutoX?

AutoX is a **local-first, open-source AI automation platform** that runs entirely on your desktop. It enables you to:

- Create and manage multiple AI agents with different roles
- Connect AI agents to real-world tools via MCP Protocol
- Build knowledge bases for retrieval-augmented generation (RAG)
- Manage long-running automation processes

## Core Concepts

### AI Agents
An agent is an AI-powered worker with a specific role, model, and set of tools. Agents can communicate, delegate tasks, and share context.

### MCP Servers
Model Context Protocol (MCP) servers provide agents with tools — filesystem access, database queries, shell commands, and more.

### Knowledge Base
Upload documents and let agents retrieve relevant information when answering questions.

### Process Manager
Every agent and MCP server runs as a managed process with health checks and auto-recovery.

## Architecture

```
┌─────────────────────────────────────┐
│           AutoX Desktop              │
│  ┌───────────┐  ┌────────────────┐  │
│  │ Vue 3 UI  │  │   Go Backend   │  │
│  └───────────┘  └───────┬────────┘  │
│                          │           │
│  ┌───────────────────────┼────────┐  │
│  │     MCP Servers       │        │  │
│  │  filesystem │ process │ sh    │  │
│  │  databases  │ embed   │       │  │
│  └───────────────────────┴────────┘  │
│                │                      │
│  ┌─────────────┴───────────────────┐ │
│  │         SQLite Database         │ │
│  └─────────────────────────────────┘ │
└─────────────────────────────────────┘
```

## Next Steps

- [Install AutoX](/docs/installation) on your machine
- Follow the [Quick Start](/docs/quick-start) guide
- Learn about [MCP Servers](/docs/mcp-servers)
- Explore [Features](/features/)
