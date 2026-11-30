---
title: 进程管理
description: AutoX 企业级进程管理 — 为长期运行的自动化任务提供全生命周期管理。
---

# ⚙️ 进程管理

AutoX 为长期运行的自动化任务提供企业级进程管理。

## 概述
AutoX 中的每个 AI Agent 和 MCP 服务器都作为托管进程运行，具备：生命周期控制、自动健康检查、失败自动恢复和资源监控。

## 进程状态
启动中 → 运行中 → 已停止 / 错误（错误状态下自动恢复到启动中）

## 配置

### 进程管理器设置
```yaml
process_manager:
  health_check_interval: 10s
  restart_policy: always  # always | on-failure | never
  max_restarts: 5
  restart_window: 60s
  graceful_timeout: 30s
```

### 单个进程设置
```yaml
processes:
  - name: "my-agent"
    command: "node"
    args: ["agent.js"]
    env:
      NODE_ENV: production
    resource_limits:
      max_memory_mb: 512
      max_cpu_percent: 50
```

## API 参考

### 启动进程
```http
POST /api/processes
{ "name": "my-agent", "command": "node", "args": ["agent.js"] }
```

### 停止进程
```http
DELETE /api/processes/{pid}
```

### 列出进程
```http
GET /api/processes
```
响应：
```json
{
  "processes": [{
    "pid": 12345,
    "name": "my-agent",
    "status": "running",
    "uptime": "2h 34m",
    "cpu_percent": 2.5,
    "memory_mb": 128
  }]
}
```

## 监控仪表盘
AutoX 桌面应用包含实时进程监控：实时 CPU/内存图表、流式日志查看器、告警配置和进程树可视化。

## 最佳实践
- 为生产环境 Agent 启用自动恢复
- 设置合理的资源限制
- 使用优雅关闭信号（SIGTERM）
- 健康检查轻量化（Windows 使用 `tasklist`，Unix 使用 `ps`）
- 基于窗口的重启防止重启风暴
- 命令直接 exec（无 Shell 注入风险）
- 进程输出截断至 10MB
