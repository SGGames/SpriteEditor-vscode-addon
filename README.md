<div align="center">

<img src="docs/icons/logo.svg" width="96" height="96" alt="Sgg-SpriteEditor logo" />

# Sgg-SpriteEditor

**Visual sprite atlas editor for Visual Studio Code**

[![VS Code Marketplace](https://img.shields.io/visual-studio-marketplace/v/sggames.sggspriteeditor?style=for-the-badge&label=Marketplace&logo=visual-studio-code&logoColor=white&color=7c3aed)](https://marketplace.visualstudio.com/items?itemName=sggames.sggspriteeditor)
[![Installs](https://img.shields.io/visual-studio-marketplace/i/sggames.sggspriteeditor?style=for-the-badge&color=4f46e5&label=Installs)](https://marketplace.visualstudio.com/items?itemName=sggames.sggspriteeditor)
[![License: MIT](https://img.shields.io/github/license/SGGames/SpriteEditor-vscode-addon?style=for-the-badge&color=22c55e)](LICENSE)
[![VS Code Engine](https://img.shields.io/badge/VS%20Code-%5E1.105.0-blue?style=for-the-badge&logo=visual-studio-code)](https://code.visualstudio.com)
[![GitHub Stars](https://img.shields.io/github/stars/SGGames/SpriteEditor-vscode-addon?style=for-the-badge&color=f59e0b&logo=github)](https://github.com/SGGames/SpriteEditor-vscode-addon)

</div>

---

## Overview

Sgg-SpriteEditor brings a full sprite atlas editing environment into VS Code. Open any atlas file, see your sprites on a live canvas, manipulate frames visually, and export in the format your engine expects — without leaving your editor.

![Sgg-SpriteEditor in action](docs/screenshots/Screenshot-01.png)

---

## Features

| | Feature | Description |
|:---:|---|---|
| <img src="docs/icons/icon-atlas.svg" width="22"/> | **Custom Editor** | Native editor for `*.atlas.json`, `*.plist`, `*.atlas.plist`, `*.atlas` |
| <img src="docs/icons/icon-frame.svg" width="22"/> | **Frame Editing** | Move, resize, rotate, duplicate, delete, and rename frames on the canvas |
| <img src="docs/icons/icon-transform.svg" width="22"/> | **Transform Tools** | Hand mode, Transform mode, Rectangle multi-select, Create mode |
| <img src="docs/icons/icon-outline.svg" width="22"/> | **Atlas Outline** | Sidebar tree with lock, visibility, inline rename, and keyboard navigation |
| <img src="docs/icons/icon-batch.svg" width="22"/> | **Batch Image Process** | Convert (PNG/JPG/WebP) or resize entire image folders in one step |
| <img src="docs/icons/icon-tools.svg" width="22"/> | **Image Tools** | Smart resize presets, chroma key removal, open external image editor |
| <img src="docs/icons/icon-export.svg" width="22"/> | **Multi-Format Export** | JSON, Plist, LibGDX Atlas, custom Handlebars templates, PNG unpack |

### Also included

- **Split / Grid generation** — fill an atlas with uniform cells from name patterns (`<index>`, `<row>`, `<col>`)
- **Batch alignment** — left / H-center / right / top / V-center / bottom across multi-selections
- **Generate atlas from image** — right-click any `.png`/`.jpg` to create or open a matching atlas
- **Settings system** — per-project `SpriteEditor.Settings.json` (grid, guidelines, undo depth)
- **Undo / Redo stack** — configurable depth, keyboard shortcuts work inside the webview

---

## Quick Start

1. **Install** from the [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=sggames.sggspriteeditor).
2. **Open** a sprite atlas file (`.atlas.json` recommended) or right-click any `.json` in Explorer.
3. **Choose** `Open with Sprite Editor` from the context menu.
4. **Edit** frames on the canvas — drag to move, pull handles to resize, use the toolbar for transforms.
5. **Save** (`Ctrl+S`) and **Export** to the format your game engine needs.

> **Tip:** Right-click a `.png` / `.jpg` and choose `Generate/Open with SpriteEditor` to auto-create an atlas pre-filled with the image dimensions.

---

## Atlas Format

```json
{
  "frames": {
    "hero_idle_00": { "frame": { "x": 0,   "y": 0,   "w": 64, "h": 64 } },
    "hero_idle_01": { "frame": { "x": 64,  "y": 0,   "w": 64, "h": 64 } },
    "hero_run_00":  { "frame": { "x": 128, "y": 0,   "w": 64, "h": 64 } }
  },
  "meta": {
    "app":   "sggspriteeditor",
    "image": "hero.png",
    "size":  { "w": 1024, "h": 1024 },
    "scale": "1"
  }
}
```

Supported input formats: **JSON** (Pixi/Phaser), **Plist** (Cocos2d), **LibGDX Atlas**.

---

## Explorer Commands

| Command | Trigger |
|---|---|
| `Sprite Editor: Open with Sprite Editor` | Right-click any `.json` file |
| `Sprite Editor: Batch Image Process` | Right-click any folder |
| `Sprite Editor: Generate/Open with SpriteEditor` | Right-click any `.png` / `.jpg` / `.jpeg` |

---

## Requirements

- VS Code `^1.105.0`
- Atlas PNG/image file alongside the atlas metadata file

---

## Development

```bash
git clone https://github.com/SGGames/SpriteEditor-vscode-addon.git
cd SpriteEditor-vscode-addon
npm install
npm run compile    # one-time build
npm run watch      # rebuild on change
```

Press `F5` in VS Code to start an Extension Development Host.

```bash
npm test           # run extension tests
npm run lint       # ESLint check
```

---

## Documentation

- [Documentation Index](docs/index.md)
- [User Guide](docs/README.md)
- [Full Feature List](docs/Features.md)
- [Development Guide](docs/DEVELOPMENT.md)
- [API Reference](docs/API.md)
- [Changelog](docs/CHANGELOG.md)

---

## License

[MIT](LICENSE) © 2026 SGGames
