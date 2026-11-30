# MCP Servers

Model Context Protocol (MCP) servers are the backbone of AutoX's tool ecosystem.

## What is MCP?
The [Model Context Protocol](https://modelcontextprotocol.io/) is an open standard that enables AI models to securely connect with external tools and data sources. Think of it as "USB-C for AI agents".

## Built-in MCP Servers
AutoX ships with 5 production-ready MCP servers:

### filesystem
Secure file operations within a configured workspace.
| Tool | Description |
|------|-------------|
| `read_file` | Read file contents |
| `write_file` | Create or overwrite files |
| `list_directory` | List directory contents |
| `delete_file` | Delete files or directories |

### process
Full process lifecycle management.
| Tool | Description |
|------|-------------|
| `start_process` | Launch a new process |
| `stop_process` | Terminate a running process |
| `list_processes` | List all managed processes |
| `monitor_process` | Get process status and metrics |

### databases
Query databases with natural language.
| Tool | Description |
|------|-------------|
| `query` | Execute SQL queries |
| `list_tables` | Show all tables |
| `describe_table` | Show table schema |

### sh
Execute shell commands in a sandboxed environment.
| Tool | Description |
|------|-------------|
| `execute_command` | Run a shell command |

### embedding
Local vector embedding service.
| Tool | Description |
|------|-------------|
| `embed_text` | Generate text embeddings |
| `search_similar` | Semantic search |
| `index_document` | Index a document |

## Adding Custom MCP Servers
1. Navigate to **Settings → MCP Servers**
2. Click **Add Server**
3. Configure:
```json
{
  "name": "my-custom-server",
  "type": "stdio",
  "command": "node",
  "args": ["/path/to/server/index.js"],
  "env": { "API_KEY": "your-key" }
}
```

## Community MCP Servers
- [MCP Servers Repository](https://github.com/modelcontextprotocol/servers)
- [Awesome MCP Servers](https://github.com/punkpeye/awesome-mcp-servers)

Popular examples: GitHub, Slack, PostgreSQL, Puppeteer, Brave Search
