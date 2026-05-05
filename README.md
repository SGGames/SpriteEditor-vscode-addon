# Sgg-SpriteEditor

Visual sprite atlas editor for VS Code with frame editing, image tooling, and multi-format export.

## What It Does

Sgg-SpriteEditor adds a custom editor for sprite atlas workflows directly in Visual Studio Code. You can load an atlas, manipulate frames visually, run batch image operations, and export atlas data in common formats.

## Key Features

- Custom editor for atlas files (`*.atlas.json`, `*.plist`, `*.atlas.plist`, `*.atlas`)
- Visual canvas editing with move/resize, multi-select, and transform tools
- Sidebar frame outline with rename, visibility, and lock controls
- Atlas structure view in the Explorer panel (`Sprite Atlas`)
- Batch image processing for folders (convert and resize)
- Generate or open atlas from image files (`.png`, `.jpg`, `.jpeg`)
- Export to JSON, Plist, LibGDX atlas, or custom template output
- Frame unpack to PNG files and scale-to-image utilities

## Commands

- `Sprite Editor: Open with Sprite Editor`
- `Sprite Editor: Batch Image Process`
- `Sprite Editor: Generate/Open with SpriteEditor`

These are also available from Explorer context menus depending on file/folder type.

## Quick Start

1. Open a sprite atlas file (`.atlas.json` recommended).
2. Right-click and choose `Open with Sprite Editor`.
3. Edit frames on the canvas or in the properties panel.
4. Save, then export in the format you need.

Tip: If opening from an image file via `Generate/Open with SpriteEditor`, the extension can create or locate a matching atlas and populate metadata from image dimensions.

## Atlas Data Example

```json
{
  "frames": {
    "hero_idle_00": {
      "frame": { "x": 0, "y": 0, "w": 64, "h": 64 }
    }
  },
  "meta": {
    "app": "sggspriteeditor",
    "image": "atlas.png",
    "size": { "w": 1024, "h": 1024 },
    "scale": "1"
  }
}
```

## Requirements

- VS Code `^1.105.0`
- Atlas image files stored alongside atlas metadata for best results

## Development

```bash
npm install
npm run compile
```

Watch mode:

```bash
npm run watch
```

Run tests:

```bash
npm test
```

Debug extension locally:

1. Open the workspace in VS Code.
2. Press `F5` to start an Extension Development Host.

## Documentation

- [Documentation Index](docs/index.md)
- [User Guide](docs/README.md)
- [Features](docs/Features.md)
- [Development Guide](docs/DEVELOPMENT.md)
- [API Reference](docs/API.md)
- [Changelog](docs/CHANGELOG.md)

## Publish To VS Code Marketplace

1. Install the publisher tool:

```bash
npm install -g @vscode/vsce
```

2. Create a publisher in Azure DevOps/Marketplace (one-time), then set `publisher` in `package.json`.

3. Build and package:

```bash
npm run package
vsce package
```

4. Publish:

```bash
vsce publish
```

If you use Personal Access Token auth, set `VSCE_PAT` first, then run `vsce publish`.

## License

See repository license terms.
