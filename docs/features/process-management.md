# Process Management

AutoX provides enterprise-grade process management for long-running automation tasks.

## Overview
Every AI agent and MCP server in AutoX runs as a managed process with: lifecycle control, automatic health checks, auto-recovery on failure, and resource monitoring.

## Process States
Starting → Running → Stopped / Error (with auto-recovery loop from Error back to Starting)

## Configuration

### Process Settings
```yaml
process_manager:
  health_check_interval: 10s
  restart_policy: always  # always | on-failure | never
  max_restarts: 5
  restart_window: 60s
  graceful_timeout: 30s
```

### Per-Process Settings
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

## API Reference

### Start a Process
```http
POST /api/processes
{ "name": "my-agent", "command": "node", "args": ["agent.js"] }
```

### Stop a Process
```http
DELETE /api/processes/{pid}
```

### List Processes
```http
GET /api/processes
```
Response:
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

## Monitoring Dashboard
The AutoX desktop app includes a real-time process monitor: live CPU/Memory graphs, streaming log viewer, alert configuration, and process tree visualization.

## Best Practices
- Enable auto-recovery for production agents
- Set reasonable resource limits
- Use graceful shutdown signals (SIGTERM)
- Health checks are lightweight (uses `tasklist` on Windows, `ps` on Unix)
- Window-based restarts prevent restart storms
- Commands are exec'd directly (no shell injection)
- Process output truncated at 10MB
