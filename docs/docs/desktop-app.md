# Desktop Application

AutoX provides a native Windows desktop application built with **Wails v2** and **Vue 3**.

## Architecture

The desktop app embeds a Go backend and Vue 3 frontend into a single executable using the Wails runtime.

| Component | Technology |
|-----------|-----------|
| Frontend | Vue 3 + TypeScript + Vite + Ant Design Vue |
| Backend | Go 1.26+ (embedded) |
| Desktop Runtime | Wails v2 |
| Database | SQLite (embedded, zero dependency) |
| Code Editor | Monaco Editor |
| Terminal | XTerm.js |

## Build & Run

```powershell
# Clone the repository
git clone https://github.com/auto-future/AutoX.git
cd AutoX/go-server

# Build desktop app (includes frontend assets)
.\build-desktop.ps1

# Run
cd desktop\build\bin
.\AutoX.exe
```

**Output**: `go-server/desktop/build/bin/AutoX.exe` (~31 MB)

## Data Directory

AutoX stores configuration and data in:

| Platform | Path |
|----------|------|
| Windows | `%APPDATA%\auto-code-manager` |

The directory is **auto-created** on first launch.

## Development Mode

For development with hot-reload:

```bash
# Terminal 1: Frontend dev server
cd frontend
npm install
npm run dev

# Terminal 2: Wails dev mode
cd go-server/desktop
wails dev
```

## Configuration

### AI Provider
Configure AI providers via the **Settings → AI Config** UI, or use environment variables:

```bash
OPENAI_API_KEY=sk-xxx
OPENAI_API_BASE=https://api.deepseek.com/v1
OPENAI_MODEL=deepseek-chat
```

### Server Port (Web Mode)
When running in web server mode, the default port is `3200`:

```powershell
go run . -port 3200
```

## Platform Support

| Platform | Status | Notes |
|----------|--------|-------|
| Windows 10/11 | ✅ Supported | Native Wails desktop app |
| Linux Server | ✅ Supported | Cross-compiled Go binary |
| Web Browser | ✅ Supported | Web server mode |
| macOS Desktop | ❌ Not yet | Help wanted |
