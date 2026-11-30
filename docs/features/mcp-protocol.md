# MCP Protocol

AutoX implements the Model Context Protocol (MCP) specification to provide agents with secure, extensible tool access.

## Protocol Overview
MCP follows a client-server architecture using JSON-RPC 2.0 over stdio or HTTP/SSE transport.

### Transport Layer
| Transport | Use Case |
|-----------|----------|
| **stdio** | Local processes (default) |
| **HTTP/SSE** | Remote servers |

### Message Format
```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "read_file",
    "arguments": { "path": "/home/user/document.txt" }
  }
}
```

## Server Lifecycle

### Initialization
Host → Server: `initialize`
Server → Host: `capabilities` (tools, resources, prompts)
Host → Server: `initialized`

### Tool Discovery
Host → Server: `tools/list`
Server → Host: Array of tool definitions with names, descriptions, and input schemas

### Tool Execution
Host → Server: `tools/call { name, arguments }`
Server → Host: `{ content: [{ type: "text", text: "..." }] }`

## Building a Custom MCP Server

### Python Example
```python
from mcp.server import Server, Tool
from mcp.types import TextContent

server = Server("my-server")

@server.tool()
async def greet(name: str) -> list[TextContent]:
    """Greet someone by name"""
    return [TextContent(type="text", text=f"Hello, {name}!")]

if __name__ == "__main__":
    server.run()
```

### Node.js Example
Uses `@modelcontextprotocol/sdk` with `StdioServerTransport`. Define tools with names, descriptions, and input schemas. Handle `tools/list` and `tools/call` requests.

## Security Model
1. Process Isolation: Each MCP server runs in its own process
2. Workspace Restrictions: Filesystem access limited to configured directories
3. Command Whitelisting: Shell commands can be restricted
4. Resource Limits: Memory and CPU limits per server
5. Audit Logging: All tool calls are logged

## Resources
- [MCP Specification](https://spec.modelcontextprotocol.io/)
- [MCP TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk)
- [MCP Python SDK](https://github.com/modelcontextprotocol/python-sdk)
