---
title: MCP 服务器
description: Model Context Protocol（MCP）服务器是 AutoX 工具生态的骨干。了解内置服务器和如何添加自定义服务器。
---

# 🔌 MCP 服务器

Model Context Protocol（MCP）服务器是 AutoX 工具生态的骨干。

## 什么是 MCP？
[Model Context Protocol](https://modelcontextprotocol.io/) 是一个开放标准，使 AI 模型能够安全地连接外部工具和数据源。

## 内置 MCP 服务器
AutoX 预置了 5 个生产就绪的 MCP 服务器：

### filesystem（文件系统）
在配置的工作区内进行安全的文件操作。
| 工具 | 描述 |
|------|------|
| `read_file` | 读取文件内容 |
| `write_file` | 创建或覆盖文件 |
| `list_directory` | 列出目录内容 |
| `delete_file` | 删除文件或目录 |

### process（进程管理）
完整的进程生命周期管理。
| 工具 | 描述 |
|------|------|
| `start_process` | 启动新进程 |
| `stop_process` | 终止运行中的进程 |
| `list_processes` | 列出所有托管进程 |
| `monitor_process` | 获取进程状态和指标 |

### databases（数据库）
用自然语言查询数据库。
| 工具 | 描述 |
|------|------|
| `query` | 执行 SQL 查询 |
| `list_tables` | 显示所有表 |
| `describe_table` | 显示表结构 |

### sh（Shell）
在沙盒环境中执行 Shell 命令。
| 工具 | 描述 |
|------|------|
| `execute_command` | 运行 Shell 命令 |

### embedding（嵌入向量）
本地向量嵌入服务。
| 工具 | 描述 |
|------|------|
| `embed_text` | 生成文本嵌入向量 |
| `search_similar` | 语义搜索 |
| `index_document` | 索引文档 |

## 添加自定义 MCP 服务器
1. 导航到**设置 → MCP 服务器**
2. 点击**添加服务器**
3. 配置：
```json
{
  "name": "my-custom-server",
  "type": "stdio",
  "command": "node",
  "args": ["/path/to/server/index.js"],
  "env": { "API_KEY": "your-key" }
}
```

## 社区 MCP 服务器
- [MCP 服务器仓库](https://github.com/modelcontextprotocol/servers)
- [Awesome MCP Servers](https://github.com/punkpeye/awesome-mcp-servers)

热门示例：GitHub、Slack、PostgreSQL、Puppeteer、Brave Search
