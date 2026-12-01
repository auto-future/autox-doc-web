# Quick Start

This 5-minute guide will help you get AutoX running and start your first AI-powered task.

## Prerequisites

- AutoX [installed](/docs/installation) and running
- An API key for an AI provider (OpenAI, DeepSeek, or any OpenAI-compatible API)

## Step 1: Configure AI Provider

1. Launch AutoX
2. Navigate to **Settings → AI Config**
3. Click **Add** and fill in your provider details:

| Field | Example |
|-------|---------|
| Name | DeepSeek |
| API URL | `https://api.deepseek.com/v1` |
| API Key | `sk-xxxxxxxx` |
| Model | `deepseek-chat` |

4. Click **Save**

> 💡 You can also set environment variables `OPENAI_API_KEY`, `OPENAI_API_BASE`, and `OPENAI_MODEL` as fallback.

## Step 2: Open a Workspace

1. In the AutoX interface, navigate to **Workspace**
2. Open a local project directory — AutoX will display the file tree
3. You can browse files, read code with syntax highlighting, and edit with the built-in Monaco Editor

## Step 3: Start an AI Agent Conversation

1. Navigate to the **Chat** or **Agent** section
2. Type a task for the AI agent. For example:
   - `"Explain the project structure of this repository"`
   - `"Add error handling to the login function"`
   - `"Write unit tests for the user service"`

3. The agent will think, read files as needed, write code, and report back — all within the ReAct decision loop.

## Step 4: Explore Key Modules

AutoX provides a rich set of development tools:

| Module | What You Can Do |
|--------|----------------|
| 🤖 **AI Agent Chat** | Start conversations, assign tasks, see SSE streaming responses |
| 📁 **Workspace** | Browse and edit project files with Monaco Editor |
| 🔍 **Code Search** | Semantic search across code blocks, chat history, and changes |
| 🗄️ **Databases** | Connect and manage MySQL, PostgreSQL, SQLite, Dameng |
| 🖥️ **Servers & SSH** | Manage servers and open Web SSH terminals |
| 🔌 **MCP Server** | Integrate external MCP tools to extend agent capabilities |
| ⚙️ **Processes** | Monitor and manage local/remote processes |
| 📝 **Changes** | Track code changes with diff comparison |
| 🧩 **Skills** | Define custom AI Skills for personalized workflows |

## Step 5: Try Multi-Task Scheduling

One of AutoX's standout features is intelligent task scheduling. Try sending multiple tasks:

```
Task 1: "Refactor the login module in Project A"
Task 2: "Add payment functionality to Project B"
Task 3: "Write unit tests for Project A's login API"
```

AutoX will automatically:
- Run Task 1 (Project A) and Task 2 (Project B) in **parallel**
- **Queue** Task 3 behind Task 1 (same project, avoids conflicts)
- Auto-start Task 3 when Task 1 completes, with inherited context

## What's Next?

- [Learn about Agent Architecture](/docs/getting-started#-agent-architecture)
- [Explore MCP Protocol](/features/mcp-protocol)
- [Desktop App Guide](/docs/desktop-app)
- [Visit GitHub Repository](https://github.com/auto-future/AutoX)
