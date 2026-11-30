---
title: MCP 协议
description: AutoX 完整实现 Model Context Protocol（MCP），为 Agent 提供安全、可扩展的工具访问。
---

# 🔌 MCP 协议

AutoX 实现了 Model Context Protocol（MCP）规范，为 Agent 提供安全、可扩展的工具访问。

## 协议概述
MCP 采用客户端-服务器架构，使用 JSON-RPC 2.0，通过 stdio 或 HTTP/SSE 传输。

### 传输层
| 传输方式 | 使用场景 |
|----------|----------|
| **stdio** | 本地进程（默认） |
| **HTTP/SSE** | 远程服务器 |

### 消息格式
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

## 服务器生命周期

### 初始化
Host → Server: `initialize`
Server → Host: `capabilities`（工具、资源、提示词）
Host → Server: `initialized`

### 工具发现
Host → Server: `tools/list`
Server → Host: 工具定义数组，包含名称、描述和输入 schema

### 工具执行
Host → Server: `tools/call { name, arguments }`
Server → Host: `{ content: [{ type: "text", text: "..." }] }`

## 构建自定义 MCP 服务器

### Python 示例
```python
from mcp.server import Server, Tool
from mcp.types import TextContent

server = Server("my-server")

@server.tool()
async def greet(name: str) -> list[TextContent]:
    """按姓名问候"""
    return [TextContent(type="text", text=f"你好, {name}!")]

if __name__ == "__main__":
    server.run()
```

### Node.js 示例
使用 `@modelcontextprotocol/sdk` 和 `StdioServerTransport`。定义工具的名称、描述和输入 schema。处理 `tools/list` 和 `tools/call` 请求。

## 安全模型
1. 进程隔离：每个 MCP 服务器在独立进程中运行
2. 工作区限制：文件系统访问限于配置的目录
3. 命令白名单：Shell 命令可以被限制
4. 资源限制：每个服务器的内存和 CPU 限制
5. 审计日志：所有工具调用都被记录

## 资源
- [MCP 规范](https://spec.modelcontextprotocol.io/)
- [MCP TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk)
- [MCP Python SDK](https://github.com/modelcontextprotocol/python-sdk)
