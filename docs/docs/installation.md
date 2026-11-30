# Installation

## Windows

### Option 1: Installer (Recommended)
1. Download the latest `AutoX_Setup.exe` from the [Downloads page](/download/)
2. Run the installer and follow the wizard
3. Launch AutoX from the Start Menu or Desktop shortcut

### Option 2: Portable
1. Download `AutoX_portable.zip` from the [Downloads page](/download/)
2. Extract to your preferred location
3. Run `AutoX.exe`

## macOS
### Homebrew (Coming Soon)
```bash
brew install --cask autox
```

### Manual Install
1. Download `AutoX.dmg` from the [Downloads page](/download/)
2. Drag `AutoX.app` to your Applications folder
3. Right-click → Open (first launch only)

## Linux
### AppImage
```bash
chmod +x AutoX.AppImage
./AutoX.AppImage
```

### From Source
```bash
git clone https://github.com/auto-future/AutoX.git
cd AutoX/go-server/desktop
wails build
```

## Verify Installation
After launching AutoX, you should see:
1. The AutoX dashboard with agent management
2. 5 built-in MCP servers running locally
3. System tray icon (Windows/Linux)

## Troubleshooting

### Windows: "Windows protected your PC"
Click "More info" → "Run anyway". AutoX is safe but not yet code-signed.

### macOS: "Cannot be opened"
Go to System Preferences → Security & Privacy → Allow AutoX.

### Port Conflicts
AutoX uses port `8099` by default. If another application is using this port:
```bash
netstat -ano | findstr :8099
```
