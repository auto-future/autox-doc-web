# MCP Servers

AutoX integrates with the **Model Context Protocol (MCP)** ecosystem to extend AI agent capabilities.

## What is MCP?

The [Model Context Protocol](https://modelcontextprotocol.io/) is an open standard developed by Anthropic that enables AI models to securely connect with external tools and data sources. It provides a unified interface for AI agents to interact with various services — think of it as "USB-C for AI agents".

## MCP in AutoX

AutoX's Go backend includes **MCP SDK support**, allowing you to connect external MCP-compatible servers to your agents. This means your AI agents can leverage tools from any MCP server in the ecosystem.

### Architecture

```
┌──────────────┐     MCP Protocol     ┌──────────────────┐
│  AutoX Agent │ ◄──────────────────► │  MCP Server      │
│  (Go Backend)│                      │  (filesystem,     │
└──────────────┘                      │   database,       │
                                      │   custom tools)   │
                                      └──────────────────┘
```

## Community MCP Servers

You can connect AutoX to any MCP-compatible server. Here are some popular community servers:

| Server | Description |
|--------|-------------|
| **Filesystem** | Secure file operations with configurable access controls |
| **GitHub** | Repository management, issues, PRs, and code search |
| **PostgreSQL / SQLite** | Database schema inspection and query execution |
| **Slack** | Channel management and messaging |
| **Puppeteer** | Browser automation and web scraping |
| **Brave Search** | Web and local search capabilities |

> 📚 Browse more at [github.com/modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers)

## Adding MCP Servers to AutoX

1. Navigate to **Settings → MCP** in AutoX
2. Add an MCP server with its connection details (command, args, environment variables)
3. The server will appear as available tools for your agents

## Related Resources

- [MCP Specification](https://spec.modelcontextprotocol.io/)
- [MCP Servers Repository](https://github.com/modelcontextprotocol/servers)
- [Awesome MCP Servers](https://github.com/punkpeye/awesome-mcp-servers)
- [AutoX Features - MCP Protocol](/features/mcp-protocol)
