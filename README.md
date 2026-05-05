# Sgg-SpriteEditor# Sgg-SpriteEditor# sggspriteeditor README



A Visual Studio Code extension for editing sprite atlas files with visual frame manipulation capabilities.



## Quick StartA Visual Studio Code extension for editing sprite atlas files with visual frame manipulation capabilities.This is the README for your extension "sggspriteeditor". After writing up a brief description, we recommend including the following sections.



1. Open a sprite atlas JSON file (`.atlas.json` works best)

2. Right-click and select "Open with Sprite Editor"

3. Use the visual editor to manipulate frames## Quick Start## Features

4. Export to JSON, plist, or custom formats



## Documentation

1. Open a sprite atlas JSON file (`.atlas.json` works best)Describe specific features of your extension including screenshots of your extension in action. Image paths are relative to this README file.

- [**📚 Documentation Index**](docs/index.md) - Complete documentation overview

- [**👤 User Guide**](docs/README.md) - Detailed usage instructions and features2. Right-click and select "Open with Sprite Editor"

- [**🔧 Development Guide**](docs/DEVELOPMENT.md) - Setup and development instructions

- [**📋 API Reference**](docs/API.md) - Types, interfaces, and technical reference3. Use the visual editor to manipulate frames# Sgg-SpriteEditor

- [**📝 Changelog**](docs/CHANGELOG.md) - Release notes and version history

4. Export to JSON, plist, or custom formats

## Features

A Visual Studio Code extension for editing sprite atlas files with visual frame manipulation capabilities.

✅ Visual sprite atlas editing  

✅ Frame manipulation (add/remove/resize/move)  ## Documentation

✅ Multiple export formats (JSON, Plist, Custom)  

✅ Real-time preview  ## Features

✅ PNG image support  
G:\GameDev\JME\Projects
- [**User Guide**](docs/README.md) - Detailed usage instructions and features

## Installation

- [**Development Guide**](docs/DEVELOPMENT.md) - Setup and development instructions- **Visual Editor**: Load and edit sprite atlas JSON files with associated PNG images

1. Press `F5` to run in Extension Development Host

2. Open a sprite atlas file to start editing- [**Changelog**](docs/CHANGELOG.md) - Release notes and version history- **Frame Manipulation**: Add, remove, move, resize, and scale sprite frames



For detailed information, see the [User Guide](docs/README.md).- [**VS Code Extension Guide**](docs/vsc-extension-quickstart.md) - Extension development quickstart- **Multiple Export Formats**: Export to JSON, plist, or custom formats using Handlebars templates

- **Real-time Preview**: See changes instantly in the visual editor

## Features- **Custom Editor Provider**: Seamlessly integrates with VS Code's editor system



✅ Visual sprite atlas editing  ## Usage

✅ Frame manipulation (add/remove/resize/move)  

✅ Multiple export formats (JSON, Plist, Custom)  ### Opening Sprite Atlas Files

✅ Real-time preview  

✅ PNG image support  1. Create or open a sprite atlas JSON file (works best with `.atlas.json` extension)

2. Right-click on any `.json` file and select "Open with Sprite Editor"

## Installation3. The visual editor will open showing your sprite atlas



1. Press `F5` to run in Extension Development Host### Sprite Atlas Format

2. Open a sprite atlas file to start editing

The extension supports the following JSON format:

For detailed information, see the [User Guide](docs/README.md).
```json
{
  "frames": {
    "frame_name": { 
      "frame": { "x": 0, "y": 0, "w": 100, "h": 100 } 
    }
  },
  "meta": {
    "app": "ui-atlas-generator",
    "image": "atlas.png",
    "size": { "w": 1024, "h": 512 },
    "scale": "1"
  }
}
```

### Visual Editor Features

- **Canvas**: Visual representation of your sprite atlas with frame overlays
- **Frame Selection**: Click on frames to select and edit them
- **Drawing**: Draw new frames by clicking and dragging on empty areas
- **Resize Handles**: Drag the corners and edges of selected frames to resize
- **Properties Panel**: Edit frame coordinates and dimensions precisely
- **Toolbar**: Quick access to add/delete frames and export functions

### Export Options

- **JSON**: Standard sprite atlas JSON format
- **Plist**: Apple property list format for iOS/macOS development
- **Custom**: Use Handlebars templates for custom export formats

### Template Variables

For custom exports, use these Handlebars variables:

- `{{meta.app}}` - Application name
- `{{meta.image}}` - Image filename
- `{{meta.size.w}}` - Atlas width
- `{{meta.size.h}}` - Atlas height
- `{{#each frames}}` - Loop through frames
  - `{{@key}}` - Frame name
  - `{{frame.x}}` - Frame X position
  - `{{frame.y}}` - Frame Y position
  - `{{frame.w}}` - Frame width
  - `{{frame.h}}` - Frame height

## Requirements

- Visual Studio Code 1.105.0 or higher
- PNG image file with the same name as your JSON atlas file

## Development

### Running the Extension

1. Open this folder in VS Code
2. Press `F5` to start debugging
3. In the new Extension Development Host window, open a sprite atlas file

### Building

```bash
npm run compile
```

### Testing

```bash
npm test
```

## Known Issues

- Image loading requires the PNG file to be in the same directory as the JSON file
- Large images may need manual zoom/pan controls (coming in future version)

## Release Notes

### 0.0.1

Initial release with basic sprite atlas editing functionality.

> Tip: Many popular extensions utilize animations. This is an excellent way to show off your extension! We recommend short, focused animations that are easy to follow.

## Requirements

If you have any requirements or dependencies, add a section describing those and how to install and configure them.

## Extension Settings

Include if your extension adds any VS Code settings through the `contributes.configuration` extension point.

For example:

This extension contributes the following settings:

* `myExtension.enable`: Enable/disable this extension.
* `myExtension.thing`: Set to `blah` to do something.

## Known Issues

Calling out known issues can help limit users opening duplicate issues against your extension.

## Release Notes

Users appreciate release notes as you update your extension.

### 1.0.0

Initial release of ...

### 1.0.1

Fixed issue #.

### 1.1.0

Added features X, Y, and Z.

---

## Following extension guidelines

Ensure that you've read through the extensions guidelines and follow the best practices for creating your extension.

* [Extension Guidelines](https://code.visualstudio.com/api/references/extension-guidelines)

## Working with Markdown

You can author your README using Visual Studio Code. Here are some useful editor keyboard shortcuts:

* Split the editor (`Cmd+\` on macOS or `Ctrl+\` on Windows and Linux).
* Toggle preview (`Shift+Cmd+V` on macOS or `Shift+Ctrl+V` on Windows and Linux).
* Press `Ctrl+Space` (Windows, Linux, macOS) to see a list of Markdown snippets.

## For more information

* [Visual Studio Code's Markdown Support](http://code.visualstudio.com/docs/languages/markdown)
* [Markdown Syntax Reference](https://help.github.com/articles/markdown-basics/)

**Enjoy!**
