# Quick Start

This 5-minute guide will walk you through creating your first AI agent in AutoX.

## Prerequisites
- AutoX installed and running
- An API key for at least one AI provider (OpenAI, Anthropic, or compatible)

## Step 1: Configure Your AI Provider
1. Open AutoX and navigate to **Settings → AI Providers**
2. Click **Add Provider**
3. Fill in your API details: Name, Provider (OpenAI/Anthropic/Custom), API Key, Model
4. Click **Test Connection** to verify
5. Click **Save**

## Step 2: Create Your First Agent
1. Navigate to **Agents** in the sidebar
2. Click **New Agent**
3. Configure your agent:

```yaml
Name: Code Assistant
Role: Senior Software Engineer
Model: gpt-4o
System Prompt: You are an expert software engineer.
Tools:
  - filesystem
  - shell
  - databases
```

4. Click **Create Agent**

## Step 3: Start a Conversation
1. Click on your newly created agent
2. Type a message: "Write a Python script that reads all CSV files and merges them"
3. Watch the agent reason, write code, and execute it!

## Step 4: Explore MCP Servers
AutoX comes with 5 built-in MCP servers:

| Server | Description |
|--------|-------------|
| **filesystem** | File operations (read, write, list, delete) |
| **process** | Process management (start, stop, monitor) |
| **databases** | Database queries (SQL execution) |
| **sh** | Shell commands |
| **embedding** | Vector embeddings and search |

## Step 5: Build a Knowledge Base
1. Go to **Knowledge Base**
2. Create a new collection
3. Upload documents (PDF, Markdown, TXT, etc.)
4. Wait for local embedding processing
5. Enable the knowledge base in any agent conversation

## What's Next?
- [Learn about MCP Protocol](/features/mcp-protocol)
- [Explore Multi-Agent workflows](/features/agent-orchestration)
- [Download more MCP servers](https://github.com/modelcontextprotocol/servers)
