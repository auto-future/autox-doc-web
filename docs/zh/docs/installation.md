---
title: 安装指南
description: 在 Windows、macOS、Linux 上安装 AutoX 的详细指南。
---

# 📥 安装指南

## Windows

### 方式 1：安装程序（推荐）
1. 从[下载页面](/zh/download/)下载最新版 `AutoX_Setup.exe`
2. 运行安装程序，按照向导操作
3. 从开始菜单或桌面快捷方式启动 AutoX

### 方式 2：便携版
1. 从[下载页面](/zh/download/)下载 `AutoX_portable.zip`
2. 解压到你喜欢的位置
3. 运行 `AutoX.exe`

## macOS
### Homebrew（即将推出）
```bash
brew install --cask autox
```

### 手动安装
1. 从[下载页面](/zh/download/)下载 `AutoX.dmg`
2. 将 `AutoX.app` 拖到应用程序文件夹
3. 右键 → 打开（仅首次启动需要）

## Linux
### AppImage
```bash
chmod +x AutoX.AppImage
./AutoX.AppImage
```

### 从源码构建
```bash
git clone https://github.com/auto-future/AutoX.git
cd AutoX/go-server/desktop
wails build
```

## 验证安装
启动 AutoX 后，你应该看到：
1. 带有 Agent 管理的 AutoX 仪表盘
2. 5 个内置 MCP 服务器在本地运行
3. 系统托盘图标（Windows/Linux）

## 问题排查

### Windows：「Windows 已保护你的电脑」
点击"更多信息"→"仍要运行"。AutoX 是安全的，但尚未进行代码签名。

### macOS：「无法打开」
前往系统偏好设置 → 安全性与隐私 → 允许 AutoX。

### 端口冲突
AutoX 默认使用端口 `8099`。如果其他应用正在使用此端口：
```bash
netstat -ano | findstr :8099
```
