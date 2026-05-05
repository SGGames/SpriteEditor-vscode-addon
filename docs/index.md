---
layout: home
title: Home
nav_order: 1
---

<div align="center">

<img src="icons/logo.svg" width="96" height="96" alt="Sgg-SpriteEditor logo" />

# Sgg-SpriteEditor

**Visual sprite atlas editor for Visual Studio Code**

[![VS Code Marketplace](https://img.shields.io/visual-studio-marketplace/v/sggames.sggspriteeditor?style=for-the-badge&label=Marketplace&logo=visual-studio-code&logoColor=white&color=7c3aed)](https://marketplace.visualstudio.com/items?itemName=sggames.sggspriteeditor)
[![License: MIT](https://img.shields.io/github/license/SGGames/SpriteEditor-vscode-addon?style=for-the-badge&color=22c55e)](https://github.com/SGGames/SpriteEditor-vscode-addon/blob/master/LICENSE)
[![GitHub Stars](https://img.shields.io/github/stars/SGGames/SpriteEditor-vscode-addon?style=for-the-badge&color=f59e0b&logo=github)](https://github.com/SGGames/SpriteEditor-vscode-addon)

</div>

---

## About

**Sgg-SpriteEditor** is a free, open-source VS Code extension that brings a full sprite atlas editing workflow directly into your code editor. Load any atlas, manipulate frames on a live canvas, run batch image operations, and export to JSON, Plist, LibGDX, or any custom format — without switching tools.

It is built and maintained by **[SGGames](https://sggame.us)**, an independent game development studio focused on crafting tools and games that empower developers.

> **[→ Visit SGGames at sggame.us](https://sggame.us)**

---

## Screenshots

![Sgg-SpriteEditor editor](screenshots/Screenshot-01.png)

---

## Key Features

| Feature | What You Can Do |
|---|---|
| **Visual Canvas** | See your entire atlas and all frames overlaid on the source image |
| **Frame Editing** | Move, resize, rotate, duplicate, delete, and rename frames |
| **Transform Tools** | Hand, Transform, Rectangle Select, and Create (draw) modes |
| **Frames Outline** | Sidebar list with lock, visibility, inline rename, keyboard navigation |
| **Multi-Format Export** | JSON, Plist, LibGDX Atlas, or any custom Handlebars template |
| **Batch Image Process** | Convert and resize whole folders of images in one step |
| **Atlas from Image** | Right-click a PNG to bootstrap a new atlas automatically |
| **Split / Grid** | Fill an atlas region with uniform cells using configurable name patterns |
| **Chroma Key Removal** | Remove solid-colour backgrounds with threshold and feather controls |
| **Undo / Redo** | Configurable stack depth; keyboard shortcuts work inside the webview |

---

## Get Started in 30 Seconds

```
1.  Install Sgg-SpriteEditor from the VS Code Marketplace.
2.  Open a *.atlas.json file — the custom editor opens automatically.
3.  Click a frame on the canvas to select it.
4.  Drag to move, pull handles to resize.
5.  Press Ctrl+S to save, then Export to your engine format.
```

[Read the full User Guide →](README.md)

---

## Documentation

| | Guide | Description |
|---|---|---|
| 📖 | [User Guide](README.md) | Task-by-task walkthrough of every feature |
| 🧩 | [Full Feature List](Features.md) | Complete catalogue of implemented capabilities |
| 🔧 | [Development Guide](DEVELOPMENT.md) | Build, test, and contribute to the extension |
| 📋 | [API Reference](API.md) | Types, interfaces, and webview message protocol |
| 📝 | [Changelog](CHANGELOG.md) | Version history and release notes |

---

## Install

**VS Code Marketplace**

[![Install from Marketplace](https://img.shields.io/badge/Install-VS%20Code%20Marketplace-7c3aed?style=for-the-badge&logo=visual-studio-code)](https://marketplace.visualstudio.com/items?itemName=sggames.sggspriteeditor)

**Or from source**

```bash
git clone https://github.com/SGGames/SpriteEditor-vscode-addon.git
cd SpriteEditor-vscode-addon
npm install && npm run compile
# Press F5 in VS Code to launch Extension Development Host
```

---

## About SGGames

[SGGames](https://sggame.us) is an independent game development studio building games, tools, and open-source extensions for developers.

- Website: [https://sggame.us](https://sggame.us)
- GitHub: [https://github.com/SGGames](https://github.com/SGGames)

---

<div align="center">

MIT License · © 2026 [SGGames](https://sggame.us)

</div>