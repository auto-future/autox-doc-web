# Installation

AutoX supports three deployment modes: **Windows Desktop**, **Web Server**, and **Linux Server**.

## Windows Desktop (Recommended)

Build a native Windows desktop application with Wails v2.

### Prerequisites

- **Go** 1.26+ ([download](https://go.dev/dl/))
- **Node.js** 18+ ([download](https://nodejs.org/))
- **Wails CLI** v2.10.2

Install Wails CLI:
```powershell
go install github.com/wailsapp/wails/v2/cmd/wails@v2.10.2
```

### Build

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

**Output**: `go-server/desktop/build/bin/AutoX.exe` (~31 MB, single file, double-click to run)

**Data directory**: `%APPDATA%\auto-code-manager` (auto-created on first launch)

## Web Server

Run AutoX as a web service accessible from any browser.

### Prerequisites

- **Go** 1.26+
- **Node.js** 18+

### Build & Run

```powershell
# Clone the repository
git clone https://github.com/auto-future/AutoX.git
cd AutoX

# Build frontend
cd frontend
npm install
npm run build

# Build and run backend
cd ../go-server
go run . -port 3200
```

Open **`http://localhost:3200`** in your browser.

## Linux Server

Cross-compile and deploy the AutoX server on Linux.

### Build & Deploy

```bash
# Clone the repository
git clone https://github.com/auto-future/AutoX.git
cd AutoX

# Build frontend
cd frontend && npm install && npm run build

# Cross-compile backend for Linux
cd ../go-server
GOOS=linux GOARCH=amd64 go build -o acm-server -ldflags "-s -w" .

# Upload to server and run
scp acm-server root@your-server:/opt/acm/
ssh root@your-server
cd /opt/acm && chmod +x acm-server
./acm-server -port 3200
```

## Verify Installation

After launching AutoX, you should see:
1. The AutoX interface with AI agent chat
2. Workspace management for your local projects
3. The ability to configure AI providers in Settings

## Configure AI Provider

After first launch, go to **Settings → AI Config** and add:

| Field | Example |
|-------|---------|
| Name | DeepSeek |
| API URL | `https://api.deepseek.com/v1` |
| API Key | `sk-xxxxxxxx` |
| Model | `deepseek-chat` |

Or use environment variables:

```bash
OPENAI_API_KEY=sk-xxx
OPENAI_API_BASE=https://api.deepseek.com/v1
OPENAI_MODEL=deepseek-chat
```

## Troubleshooting

### PowerShell Execution Policy

If `build-desktop.ps1` is blocked:
```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

### Port Conflicts

AutoX Web Server uses port `3200` by default. If another application is using this port, specify a different port:

```powershell
go run . -port 8080
```