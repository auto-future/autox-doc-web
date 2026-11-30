# Desktop Application

AutoX provides a full-featured desktop application built with Wails and Vue 3.

## Features

### System Tray Integration
- Minimize to tray: Keep AutoX running in the background
- Quick actions: Right-click the tray icon for common tasks
- Status indicators: See agent status at a glance

### Keyboard Shortcuts
| Shortcut | Action |
|----------|--------|
| `Ctrl+N` | New Agent |
| `Ctrl+K` | Command Palette |
| `Ctrl+,` | Settings |
| `Ctrl+Shift+I` | Developer Tools |
| `F11` | Fullscreen |

### Auto-Start
Enable auto-start in **Settings → General** to have AutoX launch when you log in.

### Process Monitoring
All agent processes are automatically monitored:
- Health checks every 10 seconds
- Auto-recovery on crash
- Resource limits per agent

## Development Mode
```bash
git clone https://github.com/auto-future/AutoX.git
cd AutoX/frontend && npm install && npm run dev
cd ../go-server/desktop
wails dev    # Hot-reload mode
wails build  # Production build
```

## Configuration File

| Platform | Path |
|----------|------|
| Windows | `%APPDATA%\AutoX\config.yml` |
| macOS | `~/Library/Application Support/AutoX/config.yml` |
| Linux | `~/.config/AutoX/config.yml` |

```yaml
server:
  port: 8099
  host: localhost

mcp_servers:
  - name: filesystem
    enabled: true
  - name: process
    enabled: true
  - name: databases
    enabled: true
  - name: sh
    enabled: true
  - name: embedding
    enabled: true

embedding:
  model: all-MiniLM-L6-v2
  storage: ./data/embeddings
```
